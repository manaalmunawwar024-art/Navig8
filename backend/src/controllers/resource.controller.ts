import type { Request , Response} from 'express';
import { getAllResourcesService , createResourceService, getAllResourceByIDService,updateResourceService , archiveResourceService} from '../services/resource.service';
import { RESOURCE_TYPES } from '../types/resource.types';
import type { ResourceAccessScope } from '../types/resource.types';

export async function getAllResourcesController(
    req: Request,
    res: Response
) {
    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.role === 'MAIN_PLATFORM_ADMIN') {
        const type = typeof req.query.type === 'string' ? req.query.type : undefined;
        return res.status(200).json(await getAllResourcesService({
            role: user.role,
            universityId: null,
            facultyId: null,
            departmentId: null
        }, type));
    }

    if (user.universityId === null) {
        return res.status(403).json({
            message: 'Your account is not assigned to a university'
        });
    }

    const scope: ResourceAccessScope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const type =
        typeof req.query.type === 'string'
            ? req.query.type
            : undefined;

    const resources = await getAllResourcesService(scope, type);

    return res.status(200).json(resources);
}

export async function getAllResourceByIDController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid resource ID'
        });
    }

    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.role === 'MAIN_PLATFORM_ADMIN') {
        const resource = await getAllResourceByIDService(id, {
            role: user.role,
            universityId: null,
            facultyId: null,
            departmentId: null
        });
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }
        return res.status(200).json(resource);
    }

    if (user.universityId === null) {
        return res.status(403).json({
            message: 'Your account is not assigned to a university'
        });
    }

    const scope: ResourceAccessScope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const resource = await getAllResourceByIDService(id, scope);

    if (!resource) {
        return res.status(404).json({
            message: 'Resource not found'
        });
    }

    return res.status(200).json(resource);
} 




export async function createResourceController(
    req: Request,
    res: Response
) {
    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    const { name, type, location } = req.body;

    if (
        typeof name !== 'string' || !name.trim() ||
        typeof type !== 'string' || !type.trim() ||
        typeof location !== 'string' || !location.trim()
    ) {
        return res.status(400).json({
            message: 'Name, type, and location are required'
        });
    }

    if (!RESOURCE_TYPES.includes(
        type.trim() as (typeof RESOURCE_TYPES)[number]
    )) {
        return res.status(400).json({
            message: 'Unsupported resource type'
        });
    }

    let ownership: {
        universityId: number;
        facultyId: number | null;
        departmentId: number | null;
    };

    switch (user.role) {
        case 'UNIVERSITY_ADMIN':
            if (user.universityId === null) {
                return res.status(403).json({
                    message: 'University assignment is missing'
                });
            }

            ownership = {
                universityId: user.universityId,
                facultyId: null,
                departmentId: null
            };
            break;

        case 'FACULTY_ADMIN':
            if (
                user.universityId === null ||
                user.facultyId === null
            ) {
                return res.status(403).json({
                    message: 'Faculty assignment is missing'
                });
            }

            ownership = {
                universityId: user.universityId,
                facultyId: user.facultyId,
                departmentId: null
            };
            break;

        case 'DEPARTMENT_ADMIN':
            if (
                user.universityId === null ||
                user.facultyId === null ||
                user.departmentId === null
            ) {
                return res.status(403).json({
                    message: 'Department assignment is missing'
                });
            }

            ownership = {
                universityId: user.universityId,
                facultyId: user.facultyId,
                departmentId: user.departmentId
            };
            break;

        default:
            return res.status(403).json({
                message: 'You are not permitted to create resources'
            });
    }

    const resource = await createResourceService({
        name: name.trim(),
        type: type.trim(),
        location: location.trim(),
        ...ownership
    }, user.id);

    if (!resource) {
    return res.status(400).json({
        message: 'Invalid resource ownership hierarchy'
    });
}

    return res.status(201).json(resource);
}


export async function updateResourceController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid resource ID'
        });
    }

    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.universityId === null) {
        return res.status(403).json({
            message: 'University assignment is missing'
        });
    }

    const scope: ResourceAccessScope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const { name, type, location } = req.body;

    if (
        name === undefined &&
        type === undefined &&
        location === undefined
    ) {
        return res.status(400).json({
            message: 'Provide at least one field to update'
        });
    }

    if (
        (name !== undefined &&
            (typeof name !== 'string' || !name.trim())) ||
        (type !== undefined &&
            (typeof type !== 'string' || !type.trim())) ||
        (location !== undefined &&
            (typeof location !== 'string' || !location.trim()))
    ) {
        return res.status(400).json({
            message: 'Provided fields must be non-empty strings'
        });
    }

    if (
        type !== undefined &&
        !RESOURCE_TYPES.includes(
            type.trim() as (typeof RESOURCE_TYPES)[number]
        )
    ) {
        return res.status(400).json({
            message: 'Unsupported resource type'
        });
    }

    const data = {
        ...(name !== undefined && { name: name.trim() }),
        ...(type !== undefined && { type: type.trim() }),
        ...(location !== undefined && { location: location.trim() })
    };

    const updatedResource = await updateResourceService(
        id,
        scope,
        user.id,
        data
    );

    if (!updatedResource) {
        return res.status(404).json({
            message: 'Resource not found'
        });
    }

    return res.status(200).json(updatedResource);
}




export async function deletedResourceController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid resource ID'
        });
    }

    const user = req.authenticatedUser;

    if (!user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (user.universityId === null) {
        return res.status(403).json({
            message: 'University assignment is missing'
        });
    }

    const scope: ResourceAccessScope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const archivedResource = await archiveResourceService(
        id,
        scope,
        user.id
    );

    if (!archivedResource) {
        return res.status(404).json({
            message: 'Resource not found'
        });
    }

    return res.status(200).json({
        message: 'Resource archived successfully',
        resource: archivedResource
    });
}