import { Request , Response} from 'express';
import { createUniversityService,getAllUniversityService,getUniversityByIDService } from '../services/university.service';

export async function getAllUniversitiesController(
    req: Request,
    res: Response
){
    const university = await getAllUniversityService();

    if (!university) {
        return res.status(404).json({
            message: 'University not found'
        })
    }


    return res.status(200).json(university)

}

export async function getAllUniversityByIDController (
    req: Request,
    res: Response
){
    const id = Number( req.params.id);

    if ( !Number.isInteger(id) || id<= 0 ) {
        return res.status(400).json({
            message: 'Invalide resource ID'
        })
    }

    const university = await getUniversityByIDService(id);

    if (!university) {
        return res.status(404).json({
            message: 'University not found'
        })
    }

    return res.status(200).json(university);

}

export async function createUniversityController(
    req: Request,
    res: Response
){
    const {name , code} = req.body;
      // Validation happens here...  and if duplicate entry detected and error is throwed 

    if ( 
        typeof name!= 'string' || !name.trim() ||
        typeof code!= 'string' || !code.trim() 
    ){
        return res.status(400).json({
            message: 'Name and code are Required'
        })
    }

    const university = await createUniversityService({
        name : name.trim(),
        code: code.trim().toUpperCase(),
    });

    return res.status(201).json(university);



}