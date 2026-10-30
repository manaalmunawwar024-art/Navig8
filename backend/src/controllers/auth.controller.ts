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

  return res.status(200).json({
    message: 'Credentials verified successfully',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
  });
}