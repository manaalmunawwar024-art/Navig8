import type { Role } from '../generated/prisma/client';

export const RESOURCE_TYPES = [
    'Equipment',
    'Room',
    'Digital Resource'
] as const;

export type ResourceAccessScope = {
    role: Role;
    universityId: number;
    facultyId: number | null;
    departmentId: number | null;
};

export type ResourceType = (typeof RESOURCE_TYPES)[number];


