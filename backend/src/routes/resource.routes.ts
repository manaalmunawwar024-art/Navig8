import { Router } from 'express'
import { getAllResourcesController,getAllResourceByIDController,createResourceController,updateResourceController, deletedResourceController } from '../controllers/resource.controller'

const router = Router();

router.get('/',getAllResourcesController);
router.post('/',createResourceController);
router.get('/:id',getAllResourceByIDController);
router.put('/:id',updateResourceController);
router.delete('/:id', deletedResourceController);

export default router;