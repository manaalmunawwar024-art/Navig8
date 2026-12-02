import type { Request , Response} from 'express'
import { createUserService, findUserByEmailService , findPendingRegistrationsService , reviewPendingRegistrationService, findAllUsersForPlatformService } from '../services/user.service'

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

export async function getPlatformUsersController(
    _req: Request,
    res: Response
) {
    const users = await findAllUsersForPlatformService();
    return res.status(200).json({ users });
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
        typeof universityId !== 'number' ||
        !Number.isInteger(universityId) ||

        typeof facultyId !== 'number' ||
        !Number.isInteger(facultyId) ||

        (
            departmentId !== undefined &&
            departmentId !== null &&
            (
                typeof departmentId !== 'number' ||
                !Number.isInteger(departmentId)
            )
        )
    ) {
        return res.status(400).json({
            message: 'University ID and Faculty ID are required. Department ID must be an integer when provided.'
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

    if (!user) {
    return res.status(400).json({
        message: 'Invalid university, faculty, or department selection'
    });
}

    return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
    });

   
}

export async function getPendingRegistrationsController(
    req: Request,
    res: Response
) {
    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.role !== 'MAIN_PLATFORM_ADMIN' && user.universityId === null) {
        return res.status(403).json({
            message: 'University assignment is missing'
        });
    }

    const scope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const registrations = await findPendingRegistrationsService(scope);

    return res.status(200).json({
        count: registrations.length,
        registrations
    });
}

export async function approvePendingRegistrationController(
    req: Request,
    res: Response
) {
    const registrationId = Number(req.params.id);

    if (
        !Number.isInteger(registrationId) ||
        registrationId <= 0
    ) {
        return res.status(400).json({
            message: 'Invalid registration ID'
        });
    }

    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.role !== 'MAIN_PLATFORM_ADMIN' && user.universityId === null) {
        return res.status(403).json({
            message: 'University assignment is missing'
        });
    }

    const scope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const registration = await reviewPendingRegistrationService(
        registrationId,
        scope,
        user.id,
        'ACTIVE'
    );

    if (!registration) {
        return res.status(404).json({
            message: 'Pending registration not found'
        });
    }

    return res.status(200).json({
        message: 'Registration approved successfully',
        registration
    });
}

export async function rejectPendingRegistrationController(
    req: Request,
    res: Response
) {
    const registrationId = Number(req.params.id);

    if (
        !Number.isInteger(registrationId) ||
        registrationId <= 0
    ) {
        return res.status(400).json({
            message: 'Invalid registration ID'
        });
    }

    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.role !== 'MAIN_PLATFORM_ADMIN' && user.universityId === null) {
        return res.status(403).json({
            message: 'University assignment is missing'
        });
    }

    const scope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const registration = await reviewPendingRegistrationService(
        registrationId,
        scope,
        user.id,
        'REJECTED'
    );

    if (!registration) {
        return res.status(404).json({
            message: 'Pending registration not found'
        });
    }

    return res.status(200).json({
        message: 'Registration rejected successfully',
        registration
    });
}