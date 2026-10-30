import type { Request , Response} from 'express'
import { createDepartmentService , getAllDepartmentsService, getDepartmentByIdService } from '../services/department.service'
import { deprecate } from 'node:util';

export async function createDepartmentController (
    req: Request,
    res: Response
){
    const { name , facultyId} = req.body;

      if (
            typeof name !== 'string' ||
            !name.trim() ||
            !Number.isInteger(facultyId) ||
            facultyId <= 0
        ) {
            return res.status(400).json({
                message: 'Valid department name and faculty ID are required',
                });
            }

    const department = await createDepartmentService({
        name: name.trim(),
        facultyId
    })

    return res.status(201).json(department);

}

export async function getAllDepartmentsController (
    req: Request,
    res: Response
){
    const facultyId = req.query.facultyId;

    const parsedFacultyId = facultyId === undefined ? undefined : Number( facultyId);

    if ( parsedFacultyId !== undefined && 
       (! Number.isInteger(parsedFacultyId) || parsedFacultyId <= 0) ){
         
        return res.status(400).json({
            message: 'Valid faculty ID is required'
        })
    }

    const department =  await getAllDepartmentsService(parsedFacultyId);

    if ( !department) {
        return res.status(404).json({
            message: 'department not found'
        })
    }

    return res.status(200).json( department);
     

}


export async function getFacultyByIdController (
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
             message: 'Valid department ID is required',
            });
    }

    const department = await getDepartmentByIdService(id);

    if (!department) {
        return res.status(404).json({
            message: 'Department not found',
            });
    }

    return res.status(200).json(department);
}


