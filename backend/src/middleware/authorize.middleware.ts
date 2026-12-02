import type { Request, Response, NextFunction } from 'express';
import type { Role } from '../generated/prisma/client';

export function authorizeRoles(...allowedRoles: Role[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const user = req.authenticatedUser;

    if (!user) {
      return res.status(401).json({
        message: 'Authentication required',
      });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        message: 'You do not have permission to perform this action',
      });
    }

    return next();
  };
}

export function enforceUniversityScope(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const user = req.authenticatedUser;

  if (!user) {
    return res.status(401).json({
      message: 'Authentication required'
    });
  }

  const universityId = Number(req.body?.universityId);

  if (!Number.isInteger(universityId) || universityId <= 0) {
    return res.status(400).json({
      message: 'A valid universityId is required'
    });
  }

  if (
    user.role !== 'MAIN_PLATFORM_ADMIN' &&
    (
      user.role !== 'UNIVERSITY_ADMIN' ||
      user.universityId !== universityId
    )
  ) {
    return res.status(403).json({
      message: 'You cannot manage this university'
    });
  }

  return next();
}

export function enforceFacultyScope(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const user = req.authenticatedUser;

  if (!user) {
    return res.status(401).json({
      message: 'Authentication required'
    });
  }

  const facultyId = Number(req.body?.facultyId);

  if (!Number.isInteger(facultyId) || facultyId <= 0) {
    return res.status(400).json({
      message: 'A valid facultyId is required'
    });
  }

  if (
    user.role !== 'MAIN_PLATFORM_ADMIN' &&
    (
      user.role !== 'FACULTY_ADMIN' ||
      user.facultyId !== facultyId
    )
  ) {
    return res.status(403).json({
      message: 'You cannot manage this faculty'
    });
  }

  return next();
}