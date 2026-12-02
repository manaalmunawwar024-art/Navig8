import { prisma} from '../lib/prisma'
import type { Prisma, Role } from '../generated/prisma/client';

export function findUserByEmail (email: string) {
    return prisma.user.findUnique({
        where:{ email}
    })
}

export function findAllUsersForPlatform() {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            status: true,
            universityId: true,
            facultyId: true,
            departmentId: true,
            createdAt: true,
            university: { select: { name: true } },
            faculty: { select: { name: true } },
            department: { select: { name: true } }
        },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }]
    });
}

export function createUser (data:{
    name: string,
    email: string,
    passwordHash: string,
    role : Role,
    universityId?: number,
    facultyId?: number,
    departmentId?: number
}){
    return prisma.$transaction(async (tx) => {
        const user = await tx.user.create({ data });
        await tx.auditEvent.create({
            data: {
                action: 'USER_REGISTERED',
                actorUserId: user.id,
                targetUserId: user.id,
                entityType: 'USER',
                entityId: user.id,
                details: {
                    previousStatus: null,
                    newStatus: user.status,
                    role: user.role
                }
            }
        });
        return user;
    })
}

export function findUserById(id: number) {
  return prisma.user.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      universityId: true,
      facultyId: true,
      departmentId: true,
    },
  });
}



export async function findPendingRegistrationsForScope(
    scope: {
        role: Role;
        universityId: number | null;
        facultyId: number | null;
        departmentId: number | null;
    }
) {
    const where: Prisma.UserWhereInput = {
        status: 'PENDING',
        role: {
            in: ['STUDENT', 'LECTURER']
        }
    };

    switch (scope.role) {
        case 'MAIN_PLATFORM_ADMIN':
            break;
        case 'UNIVERSITY_ADMIN':
            if (scope.universityId === null) {
                return [];
            }
            where.universityId = scope.universityId;
            break;

        case 'FACULTY_ADMIN':
            if (scope.universityId === null || scope.facultyId === null) {
                return [];
            }

            where.universityId = scope.universityId;
            where.facultyId = scope.facultyId;
            break;

        case 'DEPARTMENT_ADMIN':
            if (
                scope.universityId === null ||
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return [];
            }

            where.universityId = scope.universityId;
            where.facultyId = scope.facultyId;
            where.departmentId = scope.departmentId;
            break;

        default:
            return [];
    }

    return prisma.user.findMany({
        where: where,
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            status: true,
            universityId: true,
            facultyId: true,
            departmentId: true,
            createdAt: true,
            university: { select: { name: true } },
            faculty: { select: { name: true } },
            department: { select: { name: true } }
        },
        orderBy: {
            createdAt: 'asc'
        }
    });
}

export async function reviewPendingRegistration(
    registrationId: number,
    scope: {
        role: Role;
        universityId: number | null;
        facultyId: number | null;
        departmentId: number | null;
    },
    actorUserId: number,
    newStatus: 'ACTIVE' | 'REJECTED'
) {
    const where: Prisma.UserWhereInput = {
        id: registrationId,
        status: 'PENDING',
        role: {
            in: ['STUDENT', 'LECTURER']
        }
    };

    switch (scope.role) {
        case 'MAIN_PLATFORM_ADMIN':
            break;
        case 'UNIVERSITY_ADMIN':
            if (scope.universityId === null) {
                return null;
            }
            where.universityId = scope.universityId;
            break;
        case 'FACULTY_ADMIN':
            if (scope.universityId === null || scope.facultyId === null) {
                return null;
            }

            where.universityId = scope.universityId;
            where.facultyId = scope.facultyId;
            break;

        case 'DEPARTMENT_ADMIN':
            if (
                scope.universityId === null ||
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return null;
            }

            where.universityId = scope.universityId;
            where.facultyId = scope.facultyId;
            where.departmentId = scope.departmentId;
            break;

        default:
            return null;
    }

    return prisma.$transaction(async (tx) => {

        const updatedRegistrations =
            await tx.user.updateManyAndReturn({
                where,
                data: {
                    status: newStatus
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    status: true,
                    universityId: true,
                    facultyId: true,
                    departmentId: true
                }
            });

        const registration = updatedRegistrations[0];

        if (!registration) {
            return null;
        }

        await tx.auditEvent.create({
            data: {
                action: newStatus === 'ACTIVE'
                    ? 'USER_REGISTRATION_APPROVED'
                    : 'USER_REGISTRATION_REJECTED',

                actorUserId: actorUserId,
                targetUserId: registration.id,

                entityType: 'USER',
                entityId: registration.id,

                details: {
                    previousStatus: 'PENDING',
                    newStatus: newStatus
                }
            }
        });

        return registration;
    });
}