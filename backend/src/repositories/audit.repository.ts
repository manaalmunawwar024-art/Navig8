import { prisma } from '../lib/prisma';
import type { Prisma, Role } from '../generated/prisma/client';

export type AuditScope = {
    role: Role;
    universityId: number | null;
    facultyId: number | null;
    departmentId: number | null;
};

export async function findAuditEventsForScope(
    scope: AuditScope,
    page: number,
    limit: number
) {
    let resourceScope: Prisma.ResourceWhereInput;
    let targetUserScope: Prisma.UserWhereInput;

    switch (scope.role) {
        case 'MAIN_PLATFORM_ADMIN':
            resourceScope = {};
            targetUserScope = {};
            break;
        case 'UNIVERSITY_ADMIN':
            if (scope.universityId === null) {
                return {
                    events: [],
                    total: 0,
                    page,
                    limit,
                    totalPages: 0
                };
            }
            resourceScope = {
                universityId: scope.universityId,
                university: {
                    is: {
                        id: scope.universityId
                    }
                },
            };
            targetUserScope = {
                universityId: scope.universityId,
                university: {
                    is: {
                        id: scope.universityId
                    }
                },
            };
            break;
        case 'FACULTY_ADMIN':
            if (scope.universityId === null || scope.facultyId === null) {
                return {
                    events: [],
                    total: 0,
                    page,
                    limit,
                    totalPages: 0
                };
            }

            resourceScope = {
                universityId: scope.universityId,
                OR: [
                    {
                        facultyId: null,
                        departmentId: null
                    },
                    { facultyId: scope.facultyId }
                ]
            };
            targetUserScope = {
                universityId: scope.universityId,
                facultyId: scope.facultyId,
                faculty: {
                    is: {
                        id: scope.facultyId,
                        universityId: scope.universityId
                    }
                },
                OR: [
                    {
                        departmentId: null,
                        department: { is: null }
                    },
                    {
                        department: {
                            is: {
                                facultyId: scope.facultyId,
                                faculty: {
                                    is: {
                                        universityId: scope.universityId
                                    }
                                }
                            }
                        }
                    }
                ]
            };
            break;
        case 'DEPARTMENT_ADMIN':
            if (
                scope.universityId === null ||
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return {
                    events: [],
                    total: 0,
                    page,
                    limit,
                    totalPages: 0
                };
            }

            resourceScope = {
                universityId: scope.universityId,
                OR: [
                    { facultyId: null, departmentId: null },
                    { facultyId: scope.facultyId, departmentId: null },
                    { facultyId: scope.facultyId, departmentId: scope.departmentId }
                ]
            };
            targetUserScope = {
                universityId: scope.universityId,
                facultyId: scope.facultyId,
                departmentId: scope.departmentId,
                department: {
                    is: {
                        id: scope.departmentId,
                        facultyId: scope.facultyId,
                        faculty: {
                            is: {
                                universityId: scope.universityId
                            }
                        }
                    }
                }
            };
            break;
        default:
            return {
                events: [],
                total: 0,
                page,
                limit,
                totalPages: 0
            };
    }

    const skip = (page - 1) * limit;

    return prisma.$transaction(async (tx) => {
        const resources = await tx.resource.findMany({
            where: resourceScope,
            select: {
                id: true
            }
        });

        const where: Prisma.AuditEventWhereInput = {
            OR: [
                {
                    action: {
                        in: [
                            'USER_REGISTERED',
                            'USER_REGISTRATION_APPROVED',
                            'USER_REGISTRATION_REJECTED'
                        ]
                    },
                    entityType: 'USER',
                    targetUser: {
                        is: targetUserScope
                    }
                },
                {
                    action: {
                        in: [
                            'RESOURCE_CREATED',
                            'RESOURCE_UPDATED',
                            'RESOURCE_ARCHIVED'
                        ]
                    },
                    entityType: 'RESOURCE',
                    entityId: {
                        in: resources.map((resource) => resource.id)
                    }
                }
            ]
        };

        const events = await tx.auditEvent.findMany({
            where,
            select: {
                id: true,
                action: true,
                actorUserId: true,
                targetUserId: true,
                entityType: true,
                entityId: true,
                details: true,
                createdAt: true,
                actorUser: {
                    select: {
                        id: true,
                        name: true,
                        role: true
                    }
                },
                targetUser: {
                    select: {
                        id: true,
                        name: true,
                        role: true
                    }
                }
            },
            orderBy: [
                { createdAt: 'desc' },
                { id: 'desc' }
            ],
            skip,
            take: limit
        });

        const total = await tx.auditEvent.count({
            where
        });

        return {
            events,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    });
}