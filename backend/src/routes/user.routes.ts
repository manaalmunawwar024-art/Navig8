import { Router} from 'express';
import { findUserByEmailController , createUserController, getPendingRegistrationsController, approvePendingRegistrationController,rejectPendingRegistrationController } from '../controllers/user.controller';
import { authenticateUser } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/authorize.middleware';


const router = Router();

router.post( '/register', createUserController);
router.get(
    '/pending',
    authenticateUser,
    authorizeRoles(
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    getPendingRegistrationsController
);

router.patch(
    '/:id/approve',
    authenticateUser,
    authorizeRoles(
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    approvePendingRegistrationController
);

router.patch(
    '/:id/reject',
    authenticateUser,
    authorizeRoles(
        'FACULTY_ADMIN',
        'DEPARTMENT_ADMIN'
    ),
    rejectPendingRegistrationController
);


export default router;