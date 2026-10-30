import { prisma } from '../lib/prisma'

export function createDepartment(data:{
    name:string,
    facultyId: number
}){
    return prisma.department.create({
        data
    })
}

export function getAllDepartments (facultyId?: number) {
    return prisma.department.findMany ({
        where: facultyId? {facultyId} : { },
        orderBy: {
            name: 'asc'
        }
    })
}

export function getDepartmentById (id: number) {
    return prisma.department.findUnique({
        where: {id}
    })
}

