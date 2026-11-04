import { prisma} from '../lib/prisma'
import type { ResourceAccessScope } from '../types/resource.types';
import type { Prisma } from '../generated/prisma/client';

export async function validateResourceOwnership(
    universityId: number,
    facultyId?: number | null,
    departmentId?: number | null
): Promise<boolean> {

    const university = await prisma.university.findUnique({
        where: { id: universityId },
        select: { id: true }
    });

    if (!university) {
        return false;
    }

    if (facultyId !== undefined && facultyId !== null) {
        const faculty = await prisma.faculty.findFirst({
            where: {
                id: facultyId,
                universityId: universityId
            },
            select: { id: true }
        });

        if (!faculty) {
            return false;
        }
    }

    if (departmentId !== undefined && departmentId !== null) {

        if (facultyId === undefined || facultyId === null) {
            return false;
        }

        const department = await prisma.department.findFirst({
            where: {
                id: departmentId,
                facultyId: facultyId
            },
            select: { id: true }
        });

        if (!department) {
            return false;
        }
    }

    return true;
}



export function createResource (data:{
    name: string;
    type:string;
    location: string;
    universityId: number;
    facultyId?: number | null;
    departmentId?: number | null;
}) {
    return prisma.resource.create({
        data: {
            name: data.name,
            type: data.type,
            location: data.location,
            universityId: data.universityId,
            facultyId: data.facultyId ?? null,
            departmentId: data.departmentId ?? null
        }
    })
}

function buildResourceVisibilityFilter(
    scope: ResourceAccessScope
): Prisma.ResourceWhereInput | null {

    switch (scope.role) {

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

        case 'MAIN_PLATFORM_ADMIN':
            return null;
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
        }
    });
}

export async function updateResource(
    id: number,
    scope: ResourceAccessScope,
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

    const updatedResources =
        await prisma.resource.updateManyAndReturn({
            where: {
                AND: [
                    { id },
                    managementFilter
                ]
            },
            data: data
        });

    return updatedResources[0] ?? null;
}


export async function archiveResource(
    id: number,
    scope: ResourceAccessScope
) {
    const managementFilter =
        buildResourceManagementFilter(scope);

    if (managementFilter === null) {
        return null;
    }

    const archivedResources =
        await prisma.resource.updateManyAndReturn({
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

    return archivedResources[0] ?? null;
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