import { createDepartment, getAllDepartments , getDepartmentById } from "../repositories/department.repository";

export function createDepartmentService(data:{
    name: string,
    facultyId: number
}){
    return createDepartment(data);
}

export function getAllDepartmentsService (facultyId?: number) {
    return getAllDepartments(facultyId);
}

export function getDepartmentByIdService (id : number){
    return getDepartmentById(id);
}