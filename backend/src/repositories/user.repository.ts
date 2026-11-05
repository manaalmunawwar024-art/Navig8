import { prisma} from '../lib/prisma'
import type { Prisma, Role } from '../generated/prisma/client';

export function findUserByEmail (email: string) {
    return prisma.user.findUnique({
        where:{ email}
    })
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
    return prisma.user.create({
        data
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
        universityId: number;
        facultyId: number | null;
        departmentId: number | null;
    }
) {
    const where: Prisma.UserWhereInput = {
        status: 'PENDING',
        role: {
            in: ['STUDENT', 'LECTURER']
        },
        universityId: scope.universityId,

    };

    switch (scope.role) {


        case 'FACULTY_ADMIN':
            if (scope.facultyId === null) {
                return [];
            }

            where.facultyId = scope.facultyId;
            where.departmentId = null;
            break;

        case 'DEPARTMENT_ADMIN':
            if (
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return [];
            }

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
            createdAt: true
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
        universityId: number;
        facultyId: number | null;
        departmentId: number | null;
    },
    newStatus: 'ACTIVE' | 'REJECTED'
) {
    const where: Prisma.UserWhereInput = {
        id: registrationId,
        status: 'PENDING',
        role: {
            in: ['STUDENT', 'LECTURER']
        },
        universityId: scope.universityId
    };

    switch (scope.role) {

        case 'FACULTY_ADMIN':
            if (scope.facultyId === null) {
                return null;
            }

            where.facultyId = scope.facultyId;
            where.departmentId = null;
            break;

        case 'DEPARTMENT_ADMIN':
            if (
                scope.facultyId === null ||
                scope.departmentId === null
            ) {
                return null;
            }

            where.facultyId = scope.facultyId;
            where.departmentId = scope.departmentId;
            break;

        default:
            return null;
    }

    const updatedRegistrations =
        await prisma.user.updateManyAndReturn({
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

    return updatedRegistrations[0] ?? null;
}