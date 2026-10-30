import { prisma} from '../lib/prisma';

export function createFaculty(data:{
    name: string;
    universityId: number;
}){
    return prisma.faculty.create({data})
}

export function getAllFaculties( universityId?: number){
    return prisma.faculty.findMany ({
        where: universityId? { universityId} : {},
        orderBy: {
            name: 'asc'
        }

    })
}

export function getFacultyById (id:number) {
    return prisma.faculty.findUnique({
        where: {id}
    })
}