import { createUniversity,getAllUniversities, getUniversitiesByID} from "../repositories/university.repository"

export function createUniversityService( data:{
    name: string,
    code: string
}){
    return createUniversity(data);
}

export function getAllUniversityService(){
    return getAllUniversities();
}

export function getUniversityByIDService(id:number){
    return getUniversitiesByID(id);

}
