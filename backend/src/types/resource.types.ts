import type { Role } from '../generated/prisma/client';

export const RESOURCE_TYPES = [
    'Equipment',
    'Laboratory',
    'Lecture Hall',
    'Facility',
    'Room',
    'Digital Resource',
] as const;

export type ResourceAccessScope = {
    role: Role;
    universityId: number | null;
    facultyId: number | null;
    departmentId: number | null;
};

export type ResourceType = (typeof RESOURCE_TYPES)[number];


