import type { Request, Response } from 'express';
import { findAuditEventsService } from '../services/audit.service';

function parsePositiveInteger(
    value: unknown,
    defaultValue: number
): number | null {
    if (value === undefined) {
        return defaultValue;
    }

    if (typeof value !== 'string' || !/^\d+$/.test(value)) {
        return null;
    }

    const parsedValue = Number(value);

    return Number.isSafeInteger(parsedValue) && parsedValue > 0
        ? parsedValue
        : null;
}

export async function getAuditEventsController(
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

    const page = parsePositiveInteger(req.query.page, 1);
    const limit = parsePositiveInteger(req.query.limit, 20);

    if (page === null) {
        return res.status(400).json({
            message: 'Page must be a positive integer'
        });
    }

    if (limit === null || limit > 100) {
        return res.status(400).json({
            message: 'Limit must be between 1 and 100'
        });
    }

    if (!Number.isSafeInteger((page - 1) * limit)) {
        return res.status(400).json({
            message: 'Page is too large'
        });
    }

    const scope = {
        role: user.role,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId
    };

    const auditHistory = await findAuditEventsService(
        scope,
        page,
        limit
    );

    return res.status(200).json(auditHistory);
}