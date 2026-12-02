import { Router } from 'express';
import { getAuditEventsController } from '../controllers/audit.controller';

import { authenticateUser } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/authorize.middleware';

const router = Router();

router.get(
    '/',
    authenticateUser,
    authorizeRoles(
        'MAIN_PLATFORM_ADMIN',
        'UNIVERSITY_ADMIN',
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    getAuditEventsController
);

export default router;