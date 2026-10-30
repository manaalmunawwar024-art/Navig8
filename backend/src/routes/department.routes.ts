import { Router } from 'express'
import { createDepartmentController , getAllDepartmentsController , getFacultyByIdController } from '../controllers/department.controller'


const router = Router();

router.post ('/', createDepartmentController )
router.get( '/' , getAllDepartmentsController)
router.get('/:id' , getFacultyByIdController);

export default router;

