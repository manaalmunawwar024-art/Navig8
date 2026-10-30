import type { Request , Response} from 'express'
import { createUserService, findUserByEmailService } from '../services/user.service'

export async function findUserByEmailController(
    req: Request,
    res:Response
){
    const email = req.query.email;

    if ( typeof email !== 'string' || !email.trim()){
        return res.status(400).json({
            message: 'Valid email is required'
        })
    }

    const user = await findUserByEmailService( email.trim())

    if ( !user){
        return res.status(404).json({
            message: 'User not found'
        })
    }

    return res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
    })

}

export async function createUserController(
    req: Request,
    res: Response
){
   
    const { name , email , password, requestedRole , universityId , facultyId , departmentId} = req.body;

    if (
        requestedRole !== 'STUDENT' &&
        requestedRole !== 'LECTURER'
    ) {
        return res.status(400).json({
        message: 'Role must be STUDENT or LECTURER',
         })
    }

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof password !== 'string' ||
        password.length < 8
    ) {
    return res.status(400).json({
        message: 'Valid name, email, and password are required',
        });
    }
    if (
        universityId !== undefined && !Number.isInteger(universityId) ||
        facultyId !== undefined && !Number.isInteger(facultyId) ||
        departmentId !== undefined && !Number.isInteger(departmentId)
    ) {
        return res.status(400).json({
        message: 'Organizational IDs must be integers',
         });
    }

      const user = await createUserService({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        requestedRole,
        universityId,
        facultyId,
        departmentId,
    });

    return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
    });

   
}