import bcrypt from 'bcrypt';
import { findUserByEmail , createUser , findUserById , findPendingRegistrationsForScope , reviewPendingRegistration, findAllUsersForPlatform } from "../repositories/user.repository";
import {validateOrganizationHierarchy} from '../repositories/organization.repository';
import type { Role } from '../generated/prisma/client';

export function findUserByEmailService(email: string) {
    return findUserByEmail(email)
}

export function findAllUsersForPlatformService() {
    return findAllUsersForPlatform();
}

type CreateUserInput ={
    name: string ,
    email: string,
    password: string,
    requestedRole: 'STUDENT' | 'LECTURER';
    universityId: number,
    facultyId: number,
    departmentId?: number
};

export async function createUserService(data:CreateUserInput) {
    if (
        data.requestedRole !== 'STUDENT' &&
        data.requestedRole !== 'LECTURER'
    ) {
        throw new Error('Invalid registration role');
    }

    if (
    !Number.isInteger(data.universityId) ||
    !Number.isInteger(data.facultyId)
    ) {
        return null;
    }

    const organizationIsValid = await validateOrganizationHierarchy(
        data.universityId,
        data.facultyId,
        data.departmentId
    );

    if (!organizationIsValid) {
        return null;
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    return createUser({
        name: data.name,
        email: data.email,
        passwordHash ,
        role: data.requestedRole,
        universityId : data.universityId,
        facultyId: data.facultyId,
        departmentId: data.departmentId
    })
    
}

export async function verifyLoginCredentialsService(
  email: string,
  password: string
) {
    const user = await findUserByEmail(
        email.trim().toLowerCase()
    );

    if (!user) {
        return null;
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
    );

  if (!passwordMatches || user.status !== 'ACTIVE') {
    return null;
  }

  return user;
}

export function findUserByIdService ( id:number) {
    return findUserById(id);
}

type PendingRegistrationScope = {
    role: Role;
    universityId: number | null;
    facultyId: number | null;
    departmentId: number | null;
};

export function findPendingRegistrationsService(
    scope: PendingRegistrationScope
) {
    return findPendingRegistrationsForScope(scope);
}

export function reviewPendingRegistrationService(
    registrationId: number,
    scope: PendingRegistrationScope,
    actorUserId: number,
    newStatus: 'ACTIVE' | 'REJECTED'
) {
    return reviewPendingRegistration(
        registrationId,
        scope,
        actorUserId,
        newStatus
    );
}