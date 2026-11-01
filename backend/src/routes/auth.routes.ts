import { Router } from 'express';
import {
  loginController,
  getCurrentUserController,
  logoutController
} from '../controllers/auth.controller';
import { authenticateUser } from '../middleware/auth.middleware';

const router = Router();

router.post('/login', loginController);

router.get(
  '/me',
  authenticateUser,
  getCurrentUserController
);
router.post('/logout', logoutController);

export default router;