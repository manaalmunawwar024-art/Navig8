import { prisma } from '../lib/prisma';


export async function validateOrganizationHierarchy(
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