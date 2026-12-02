import type { Request, Response, NextFunction } from 'express';
import { verifyLoginCredentialsService } from '../services/user.service';

export async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== 'string' ||
    !email.trim() ||
    typeof password !== 'string' ||
    !password
  ) {
    return res.status(400).json({
      message: 'Email and password are required',
    });
  }

  const user = await verifyLoginCredentialsService(email, password);

  if (!user) {
    return res.status(401).json({
      message: 'Invalid email or password, or account is not active',
    });
  }

  req.session.regenerate((error) => {
  if (error) {
    return next(error);
  }

  req.session.userId = user.id;

  req.session.save((saveError) => {
    if (saveError) {
      return next(saveError);
    }

    return res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        universityId: user.universityId,
        facultyId: user.facultyId,
        departmentId: user.departmentId,
      },
    });
  });
});;
}



export function getCurrentUserController(
  req: Request,
  res: Response
) {
  const user = req.authenticatedUser;

  if (!user) {
    return res.status(401).json({
      message: 'Authentication required',
    });
  }

  return res.status(200).json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      universityId: user.universityId,
      facultyId: user.facultyId,
      departmentId: user.departmentId,
    },
  });
}

export function logoutController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie('connect.sid', {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return res.status(200).json({
      message: 'Logout successful',
    });
  });
}