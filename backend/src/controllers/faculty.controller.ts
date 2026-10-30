import type {Request , Response} from 'express'
import { createFacultyService , getAllFacultiesService , getFacultyByIdService} from '../services/faculty.service'
import { getFacultyById } from '../repositories/faculty.repository';

export async function createFacultyController (
    req: Request,
    res: Response
){
    const { name , universityId } = req.body;

    if (
        typeof name !== 'string' || 
        !name.trim() || 
        !Number.isInteger(universityId) || 
        universityId <=0
    ){
        return res.status(400).json({
            message: 'Valid faculty name and university ID are required'
        })
    }


    const faculty = await createFacultyService({
        name: name.trim(),
        universityId
    })

    return res.status(201).json(faculty)

}

export async function getAllFacultiesController (
    req: Request,
    res: Response
){
    const universityId = req.query.universityId;

    const parsedUniversityId = universityId === undefined ? undefined : Number(universityId);

     if (
        parsedUniversityId !== undefined &&
        (!Number.isInteger(parsedUniversityId) || parsedUniversityId <= 0)
     ) {
        return res.status(400).json({
         message: 'Invalid university ID',
        });
     }

     const faculties = await getAllFacultiesService(parsedUniversityId);

     return res.status(200).json(faculties);
     

}

export async function  getFacultyByIdController(
    req: Request,
    res: Response

){
    const id = Number(req.params.id);

    if ( !Number.isInteger(id) || id<= 0 ) {
        return res.status(400).json({
            message: 'Invalide faculty ID'
        })
    }

    const faculty = await getFacultyByIdService(id);

    if ( !faculty) {
        return res.status(404).json({
            message: 'Faculty not found'
        })
    }

    return res.status(200).json(faculty)
}