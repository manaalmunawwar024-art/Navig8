import { Router} from 'express'
import { createFacultyController, getAllFacultiesController , getFacultyByIdController } from '../controllers/faculty.controller'
import { getAllFaculties } from '../repositories/faculty.repository';

const router = Router();

router.post('/',createFacultyController);
router.get('/', getAllFacultiesController);
router.get('/:id', getFacultyByIdController);

export default router;