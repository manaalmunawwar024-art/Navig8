import type { findUserByIdService } from '../services/user.service';

declare global {
  namespace Express {
    interface Request {
      authenticatedUser?: NonNullable<
        Awaited<ReturnType<typeof findUserByIdService>>
      >;
    }
  }
}

export {};