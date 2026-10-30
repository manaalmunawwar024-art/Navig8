import { prisma } from '../lib/prisma'

export function createUniversity (data: {
    name: string ,
    code: string
}   
) {
    return prisma.university.create({
        data
    })
}


export function getAllUniversities() {
    return prisma.university.findMany({
        orderBy: {
            name: 'asc'
        }
    })
}

export function getUniversitiesByID(id:number){
    return prisma.university.findUnique({
        where:{
            id:id
        }
    })
}