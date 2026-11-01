import type { Request, Response, NextFunction } from 'express';
import { findUserByIdService } from '../services/user.service';

export async function authenticateUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = req.session.userId;

    if (!userId) {
      return res.status(401).json({
        message: 'Authentication required',
      });
    }

    const user = await findUserByIdService(userId);

    if (!user || user.status !== 'ACTIVE') {
      return req.session.destroy((error) => {
        if (error) {
          return next(error);
        }

        return res.status(401).json({
          message: 'Your account is not active or no longer exists',
        });
      });
    }

    req.authenticatedUser = user;

    return next();

  } catch (error) {
    return next(error);
  }
}