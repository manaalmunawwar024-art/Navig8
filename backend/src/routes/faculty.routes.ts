import { Router} from 'express'
import { createFacultyController, getAllFacultiesController , getFacultyByIdController } from '../controllers/faculty.controller'
import { getAllFaculties } from '../repositories/faculty.repository';
import { authenticateUser } from '../middleware/auth.middleware';
import { enforceUniversityScope } from '../middleware/authorize.middleware';

const router = Router();

router.post('/',
            authenticateUser,
            enforceUniversityScope,
            createFacultyController);
router.get('/', getAllFacultiesController);
router.get('/:id', getFacultyByIdController);

export default router;