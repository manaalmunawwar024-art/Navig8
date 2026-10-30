import { prisma} from '../lib/prisma'

export function createResource (data:{
    name: string;
    type:string;
    location: string;
}) {
    return prisma.resource.create({
        data: {
            name: data.name,
            type: data.type,
            location: data.location
        }
    })
}


export function getAllResources(type?: string){
    return prisma.resource.findMany({
        where: type? { type : type} :{ }
    })

}

export function getResourceById(id:number) {
    return prisma.resource.findUnique({
        where:{ id:id}
    })
}

export function updateResource ( id:number, 
    data:{
        name?:string;
        type?:string;
        location?:string;

}) {
    return prisma.resource.update({
        where: {id:id},
        data: data,
    })
}


export function deletedResource (id: number) {
    return prisma.resource.delete({
        where:{id:id}
    })
}