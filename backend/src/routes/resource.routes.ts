import { Router } from 'express'
import { getAllResourcesController,getAllResourceByIDController,createResourceController,updateResourceController, deletedResourceController } from '../controllers/resource.controller'
import { authenticateUser } from '../middleware/auth.middleware';
import { authorizeRoles } from '../middleware/authorize.middleware';

const router = Router();

router.get('/',
           authenticateUser,
           getAllResourcesController);
router.post('/',
            authenticateUser,
            authorizeRoles(
                'UNIVERSITY_ADMIN',
                'FACULTY_ADMIN',
                'DEPARTMENT_ADMIN'
             ),
            createResourceController);

router.get('/:id',
           authenticateUser,
           getAllResourceByIDController);
router.put('/:id',
                authenticateUser,
                authorizeRoles(
                    'UNIVERSITY_ADMIN',
                    'FACULTY_ADMIN',
                    'DEPARTMENT_ADMIN'
                ),
                updateResourceController
            );
router.delete('/:id',
                authenticateUser,
                authorizeRoles(
                    'UNIVERSITY_ADMIN',
                    'FACULTY_ADMIN',
                    'DEPARTMENT_ADMIN'
                ), 
                deletedResourceController);

export default router;