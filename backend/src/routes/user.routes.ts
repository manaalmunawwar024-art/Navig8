import { Router} from 'express';
import { findUserByEmailController , createUserController, getPendingRegistrationsController, approvePendingRegistrationController,rejectPendingRegistrationController, getPlatformUsersController } from '../controllers/user.controller';
import { authenticateUser } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/authorize.middleware';


const router = Router();

router.post( '/register', createUserController);
router.get(
    '/',
    authenticateUser,
    authorizeRoles('MAIN_PLATFORM_ADMIN'),
    getPlatformUsersController
);
router.get(
    '/pending',
    authenticateUser,
    authorizeRoles(
        'MAIN_PLATFORM_ADMIN',
        'UNIVERSITY_ADMIN',
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    getPendingRegistrationsController
);

router.patch(
    '/:id/approve',
    authenticateUser,
    authorizeRoles(
        'MAIN_PLATFORM_ADMIN',
        'UNIVERSITY_ADMIN',
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    approvePendingRegistrationController
);

router.patch(
    '/:id/reject',
    authenticateUser,
    authorizeRoles(
        'MAIN_PLATFORM_ADMIN',
        'UNIVERSITY_ADMIN',
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    rejectPendingRegistrationController
);


export default router;