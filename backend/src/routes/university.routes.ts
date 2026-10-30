import { Router} from 'express'
import {
    createUniversityController,
    getAllUniversitiesController,
    getAllUniversityByIDController
} from '../controllers/university.controller'

const router = Router();

router.get('/', getAllUniversitiesController);
router.get('/:id', getAllUniversityByIDController);
router.post('/',createUniversityController)

export default router;
