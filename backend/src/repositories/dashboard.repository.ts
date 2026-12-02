import { prisma } from "../lib/prisma";
import { findAuditEventsForScope } from "./audit.repository";
import { buildResourceVisibilityFilter } from "./resource.repository";
import type { ResourceAccessScope } from "../types/resource.types";
import type { Prisma } from "../generated/prisma/client";

export async function getDashboardOverview(scope: ResourceAccessScope) {
  const { role, universityId, facultyId, departmentId } = scope;
  const resourceVisibility = buildResourceVisibilityFilter(scope) ?? { id: -1 };
  let userWhere: Prisma.UserWhereInput = {};
  let universityName: string | null = null;
  let facultyName: string | null = null;
  let departmentName: string | null = null;
  let universityCount = 0;
  let facultyCount = 0;
  let departmentCount = 0;

  if (role === "MAIN_PLATFORM_ADMIN") {
    [universityCount, facultyCount, departmentCount] = await Promise.all([
      prisma.university.count(),
      prisma.faculty.count(),
      prisma.department.count(),
    ]);
  } else if (universityId !== null) {
    const university = await prisma.university.findUnique({
      where: { id: universityId },
      select: { name: true },
    });
    universityName = university?.name ?? null;
    const [faculty, department] = await Promise.all([
      facultyId === null
        ? Promise.resolve(null)
        : prisma.faculty.findUnique({ where: { id: facultyId }, select: { name: true } }),
      departmentId === null
        ? Promise.resolve(null)
        : prisma.department.findUnique({ where: { id: departmentId }, select: { name: true } }),
    ]);
    facultyName = faculty?.name ?? null;
    departmentName = department?.name ?? null;

    if (role === "UNIVERSITY_ADMIN" || role === "LECTURER" || role === "STUDENT") {
      [facultyCount, departmentCount] = await Promise.all([
        prisma.faculty.count({ where: { universityId } }),
        prisma.department.count({ where: { faculty: { universityId } } }),
      ]);
      userWhere = { universityId };
    } else if (role === "FACULTY_ADMIN" && facultyId !== null) {
      facultyCount = 1;
      departmentCount = await prisma.department.count({ where: { facultyId } });
      userWhere = { facultyId };
    } else if (role === "DEPARTMENT_ADMIN" && facultyId !== null && departmentId !== null) {
      facultyCount = 1;
      departmentCount = department ? 1 : 0;
      userWhere = { departmentId };
    } else {
      userWhere = { universityId };
    }

  }

  const [userCount, pendingRegistrations, resourceCount] = await Promise.all([
    prisma.user.count({ where: userWhere }),
    prisma.user.count({ where: { ...userWhere, status: "PENDING" } }),
    prisma.resource.count({
      where: { ...resourceVisibility, status: { not: "ARCHIVED" } },
    }),
  ]);

  const recentActivity = role === "STUDENT" || role === "LECTURER"
    ? []
    : (await findAuditEventsForScope(scope, 1, 6)).events;

  return {
    role,
    organization: {
      university: universityName,
      faculty: facultyName,
      department: departmentName,
    },
    metrics: {
      universities: role === "MAIN_PLATFORM_ADMIN" ? universityCount : undefined,
      faculties: facultyCount,
      departments: departmentCount,
      users: userCount,
      resources: resourceCount,
      pendingRegistrations,
    },
    recentActivity,
  };
}
