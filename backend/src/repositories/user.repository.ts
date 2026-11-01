import { prisma} from '../lib/prisma'
import type { Role } from '../generated/prisma/client';

export function findUserByEmail (email: string) {
    return prisma.user.findUnique({
        where:{ email}
    })
}

export function createUser (data:{
    name: string,
    email: string,
    passwordHash: string,
    role : Role,
    universityId?: number,
    facultyId?: number,
    departmentId?: number
}){
    return prisma.user.create({
        data
    })
}

export function findUserById(id: number) {
  return prisma.user.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      universityId: true,
      facultyId: true,
      departmentId: true,
    },
  });
}