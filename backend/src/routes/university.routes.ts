import { Router} from 'express'
import {
    createUniversityController,
    getAllUniversitiesController,
    getAllUniversityByIDController
} from '../controllers/university.controller'
import { authenticateUser } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/authorize.middleware';

const router = Router();

router.get('/', getAllUniversitiesController);
router.get('/:id', getAllUniversityByIDController);
router.post('/',
             authenticateUser ,
             authorizeRoles('MAIN_PLATFORM_ADMIN'),
             createUniversityController);

export default router;
