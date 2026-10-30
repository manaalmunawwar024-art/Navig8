import { createFaculty , getAllFaculties ,getFacultyById} from "../repositories/faculty.repository";

export function createFacultyService(data:{
    name:string,
    universityId:number
}) {
    return createFaculty(data);
}

export function getAllFacultiesService(universityId?: number){
    return getAllFaculties(universityId);
}

export function getFacultyByIdService(id : number) {
    return getFacultyById(id);
}
