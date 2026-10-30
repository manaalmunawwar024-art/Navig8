import { getAllResources,createResource,getResourceById,updateResource , deletedResource } from "../repositories/resource.repository";


export function getAllResourcesService(type?: string){
    return getAllResources(type);
}


export function getAllResourceByIDService(id: number){
    return getResourceById(id);
}


export function createResourceService (data: {
    name:string;
    type:string;
    location:string;

}){
    return createResource(data)
}

export function updateResourceService(
    id : number,
    data :{
        name?: string;
        type?: string;
        location?:string;
    }
){
    return updateResource(id , data);
}

export function deletedResourceservice (id: number) {
    return deletedResource(id);
}



