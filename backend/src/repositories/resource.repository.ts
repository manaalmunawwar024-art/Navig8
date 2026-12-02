import { prisma} from '../lib/prisma'
import type { ResourceAccessScope } from '../types/resource.types';
import type { Prisma } from '../generated/prisma/client';


export async function createResource(
    data: {
        name: string;
        type: string;
        location: string;
        universityId: number;
        facultyId?: number | null;
        departmentId?: number | null;
    },
    actorUserId: number
) {
    return prisma.$transaction(async (tx) => {

        const createdResource = await tx.resource.create({
            data: {
                name: data.name,
                type: data.type,
                location: data.location,
                universityId: data.universityId,
                facultyId: data.facultyId ?? null,
                departmentId: data.departmentId ?? null
            }
        });

        await tx.auditEvent.create({
            data: {
                action: 'RESOURCE_CREATED',
                actorUserId: actorUserId,
                targetUserId: null,
                entityType: 'RESOURCE',
                entityId: createdResource.id,
                details: {
                    name: createdResource.name,
                    type: createdResource.type,
                    location: createdResource.location,
                    universityId: createdResource.universityId,
                    facultyId: createdResource.facultyId,
                    departmentId: createdResource.departmentId
                }
            }
        });

        return createdResource;
    });
}

export function buildResourceVisibilityFilter(
    scope: ResourceAccessScope
): Prisma.ResourceWhereInput | null {

    switch (scope.role) {

        case 'MAIN_PLATFORM_ADMIN':
            return {};

        case 'UNIVERSITY_ADMIN':
        case 'LECTURER':
        case 'STUDENT':

            return {
                universityId: scope.universityId
            };

        case 'FACULTY_ADMIN':

            if (scope.facultyId === null) {
                return null;
            }

            return {
                universityId: scope.universityId,
                OR: [
                    {
                        facultyId: null,
                        departmentId: null
                    },
                    {
                        facultyId: scope.facultyId
                    }
                ]
            };

        case 'DEPARTMENT_ADMIN':

            if (
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return null;
            }

            return {
                universityId: scope.universityId,
                OR: [
                    {
                        facultyId: null,
                        departmentId: null
                    },
                    {
                        facultyId: scope.facultyId,
                        departmentId: null
                    },
                    {
                        facultyId: scope.facultyId,
                        departmentId: scope.departmentId
                    }
                ]
            };

    }
}

export function getAllResources(
    scope: ResourceAccessScope,
    type?: string
) {
    const visibilityFilter =
        buildResourceVisibilityFilter(scope);

    if (visibilityFilter === null) {
        return Promise.resolve([]);
    }

    return prisma.resource.findMany({
                where: {
                    ...visibilityFilter,
                    status: {
                        not: 'ARCHIVED'
                    },
                    ...(type ? { type } : {})
                },
                include: {
                    university: { select: { name: true } },
                    faculty: { select: { name: true } },
                    department: { select: { name: true } }
                }
                    });
}

export function getResourceById(
    id: number,
    scope: ResourceAccessScope
) {
    const visibilityFilter =
        buildResourceVisibilityFilter(scope);

    if (visibilityFilter === null) {
        return Promise.resolve(null);
    }

    return prisma.resource.findFirst({
        where: {
            AND: [
                { id },
                visibilityFilter,
                { status: { not: 'ARCHIVED' } }
            ]
        },
        include: {
            university: { select: { name: true } },
            faculty: { select: { name: true } },
            department: { select: { name: true } }
        }
    });
}

export async function updateResource(
    id: number,
    scope: ResourceAccessScope,
    actorUserId: number,
    data: {
        name?: string;
        type?: string;
        location?: string;
    }
) {
    const managementFilter =
        buildResourceManagementFilter(scope);

    if (managementFilter === null) {
        return null;
    }

    return prisma.$transaction(async (tx) => {
        const resource = await tx.resource.findFirst({
            where: {
                AND: [
                    { id },
                    managementFilter
                ]
            },
        });

        if (!resource) {
            return null;
        }

        const updatedResources =
            await tx.resource.updateManyAndReturn({
                where: {
                    AND: [
                        { id },
                        managementFilter
                    ]
                },
                data
            });

        const updatedResource = updatedResources[0];

        if (!updatedResource) {
            return null;
        }

        const changes = {
            ...(data.name !== undefined && {
                name: {
                    before: resource.name,
                    after: updatedResource.name
                }
            }),
            ...(data.type !== undefined && {
                type: {
                    before: resource.type,
                    after: updatedResource.type
                }
            }),
            ...(data.location !== undefined && {
                location: {
                    before: resource.location,
                    after: updatedResource.location
                }
            })
        };

        await tx.auditEvent.create({
            data: {
                action: 'RESOURCE_UPDATED',
                actorUserId,
                entityType: 'RESOURCE',
                entityId: updatedResource.id,
                details: { changes }
            }
        });

        return updatedResource;
    }, {
        isolationLevel: 'Serializable'
    });
}


export async function archiveResource(
    id: number,
    scope: ResourceAccessScope,
    actorUserId: number
) {
    const managementFilter =
        buildResourceManagementFilter(scope);

    if (managementFilter === null) {
        return null;
    }

    return prisma.$transaction(async (tx) => {
        const resource = await tx.resource.findFirst({
            where: {
                AND: [
                    { id },
                    managementFilter,
                    { status: { not: 'ARCHIVED' } }
                ]
            }
        });

        if (!resource) {
            return null;
        }

        const archivedResources =
            await tx.resource.updateManyAndReturn({
                where: {
                    AND: [
                        { id },
                        managementFilter,
                        { status: { not: 'ARCHIVED' } }
                    ]
                },
                data: {
                    status: 'ARCHIVED'
                }
            });

        const archivedResource = archivedResources[0];

        if (!archivedResource) {
            return null;
        }

        await tx.auditEvent.create({
            data: {
                action: 'RESOURCE_ARCHIVED',
                actorUserId,
                entityType: 'RESOURCE',
                entityId: archivedResource.id,
                details: {
                    previousStatus: resource.status,
                    newStatus: archivedResource.status
                }
            }
        });

        return archivedResource;
    }, {
        isolationLevel: 'Serializable'
    });
}

function buildResourceManagementFilter(
    scope: ResourceAccessScope
): Prisma.ResourceWhereInput | null {

    switch (scope.role) {

        case 'UNIVERSITY_ADMIN':
            return {
                universityId: scope.universityId,
                facultyId: null,
                departmentId: null
            };

        case 'FACULTY_ADMIN':

            if (scope.facultyId === null) {
                return null;
            }

            return {
                universityId: scope.universityId,
                facultyId: scope.facultyId,
                departmentId: null
            };

        case 'DEPARTMENT_ADMIN':

            if (
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return null;
            }

            return {
                universityId: scope.universityId,
                facultyId: scope.facultyId,
                departmentId: scope.departmentId
            };

        default:
            return null;
    }
}