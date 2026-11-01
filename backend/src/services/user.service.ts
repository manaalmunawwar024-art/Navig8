import bcrypt from 'bcrypt';
import { findUserByEmail , createUser , findUserById  } from "../repositories/user.repository";

export function findUserByEmailService(email: string) {
    return findUserByEmail(email)
}

type CreateUserInput ={
    name: string ,
    email: string,
    password: string,
    requestedRole: 'STUDENT' | 'LECTURER';
    universityId?: number,
    facultyId?: number,
    departmentId?: number
};

export async function createUserService(data:CreateUserInput) {
    if (
        data.requestedRole !== 'STUDENT' &&
        data.requestedRole !== 'LECTURER'
    ) {
        throw new Error('Invalid registration role');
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