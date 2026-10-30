import { Router} from 'express';
import { findUserByEmailController , createUserController } from '../controllers/user.controller';

const router = Router();

router.post( '/register', createUserController);

export default router;