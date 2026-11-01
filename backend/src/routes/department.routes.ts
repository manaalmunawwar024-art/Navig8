import { Router } from 'express'
import { createDepartmentController , getAllDepartmentsController , getFacultyByIdController } from '../controllers/department.controller'
import { authenticateUser } from '../middleware/auth.middleware';
import { enforceFacultyScope } from '../middleware/authorize.middleware';

const router = Router();

router.post ('/',
             authenticateUser,
             enforceFacultyScope,
             createDepartmentController )
router.get( '/' , getAllDepartmentsController)
router.get('/:id' , getFacultyByIdController);

export default router;

