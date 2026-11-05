import { getAllResources,createResource,getResourceById,updateResource , archiveResource } from "../repositories/resource.repository";
import {validateOrganizationHierarchy} from '../repositories/organization.repository';
import type { ResourceAccessScope } from '../types/resource.types';

export function getAllResourcesService(
    scope: ResourceAccessScope,
    type?: string
) {
    return getAllResources(scope, type);
}


export function getAllResourceByIDService(
    id: number,
    scope: ResourceAccessScope
) {
    return getResourceById(id, scope);
}


export async function createResourceService(data: {
    name: string;
    type: string;
    location: string;
    universityId: number;
    facultyId?: number | null;
    departmentId?: number | null;
}) {
    const ownershipIsValid = await validateOrganizationHierarchy(
        data.universityId,
        data.facultyId,
        data.departmentId
    );

    if (!ownershipIsValid) {
        return null;
    }

    return createResource(data);
}

export function updateResourceService(
    id : number,
    scope: ResourceAccessScope,
    data :{
        name?: string;
        type?: string;
        location?:string;
    }
){
    return updateResource(id ,scope,  data);
}

export function archiveResourceService(
    id: number,
    scope: ResourceAccessScope
) {
    return archiveResource(id, scope);
}



