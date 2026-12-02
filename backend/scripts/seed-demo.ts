import "dotenv/config";
import bcrypt from "bcrypt";
import { randomBytes } from "node:crypto";
import { appendFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { prisma } from "../src/lib/prisma";
import type { Role } from "../src/generated/prisma/client";

const universityName = "University of Sri Jayewardenepura";
const credentialsPath = resolve(process.cwd(), "demo-credentials.local.md");

function newPassword() {
  return randomBytes(24).toString("base64url");
}

async function ensureUniversity() {
  const found = await prisma.university.findUnique({
    where: { code: "USJ" },
  });
  if (found) return found;
  return prisma.university.create({
    data: { name: universityName, code: "USJ" },
  });
}

async function ensureFaculty(universityId: number, name: string) {
  const found = await prisma.faculty.findFirst({ where: { universityId, name } });
  if (found) return found;
  return prisma.faculty.create({ data: { universityId, name } });
}

async function ensureDepartment(facultyId: number, name: string) {
  const found = await prisma.department.findFirst({ where: { facultyId, name } });
  if (found) return found;
  return prisma.department.create({ data: { facultyId, name } });
}

async function main() {
  const university = await ensureUniversity();
  const engineering = await ensureFaculty(university.id, "Faculty of Engineering");
  const management = await ensureFaculty(university.id, "Faculty of Management Studies and Commerce");
  const computer = await ensureDepartment(engineering.id, "Department of Computer Engineering");
  const civil = await ensureDepartment(engineering.id, "Department of Civil Engineering");
  const electrical = await ensureDepartment(engineering.id, "Department of Electrical and Electronic Engineering");
  const accounting = await ensureDepartment(management.id, "Department of Accounting");
  const business = await ensureDepartment(management.id, "Department of Business Administration");

  const accounts: Array<{
    label: string;
    name: string;
    email: string;
    role: Role;
    status?: "ACTIVE" | "PENDING";
    universityId?: number;
    facultyId?: number;
    departmentId?: number;
  }> = [
    { label: "Main Platform Admin", name: "Alex Morgan", email: "main.admin@navig8.demo", role: "MAIN_PLATFORM_ADMIN" },
    { label: "University Admin", name: "Nimali Perera", email: "university.admin@navig8.demo", role: "UNIVERSITY_ADMIN", universityId: university.id },
    { label: "Faculty Admin", name: "Kasun Silva", email: "faculty.admin@navig8.demo", role: "FACULTY_ADMIN", universityId: university.id, facultyId: engineering.id },
    { label: "Department Admin", name: "Ravindu Fernando", email: "department.admin@navig8.demo", role: "DEPARTMENT_ADMIN", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { label: "Lecturer", name: "Dr. Anjali Jayasinghe", email: "lecturer@navig8.demo", role: "LECTURER", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { label: "Student", name: "Mihiri Senanayake", email: "student@navig8.demo", role: "STUDENT", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { label: "Pending Student Applicant", name: "Demo Applicant Student", email: "student.applicant@navig8.demo", role: "STUDENT", status: "PENDING", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { label: "Pending Lecturer Applicant", name: "Demo Applicant Lecturer", email: "lecturer.applicant@navig8.demo", role: "LECTURER", status: "PENDING", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
  ];

  const newlyCreated: Array<{ label: string; email: string; password: string }> = [];
  for (const account of accounts) {
    const existing = await prisma.user.findUnique({
      where: { email: account.email },
      select: { role: true, status: true },
    });
    if (existing) {
      const expectedStatus = account.status ?? "ACTIVE";
      if (existing.role !== account.role || existing.status !== expectedStatus) {
        console.warn(`Existing account differs from demo role/status and was left unchanged: ${account.email}`);
      } else {
        console.log(`Skipped existing account: ${account.email}`);
      }
      continue;
    }

    const password = newPassword();
    await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          name: account.name,
          email: account.email,
          passwordHash: await bcrypt.hash(password, 12),
          role: account.role,
          status: account.status ?? "ACTIVE",
          universityId: account.universityId,
          facultyId: account.facultyId,
          departmentId: account.departmentId,
        },
      });
      if (account.status === "PENDING") {
        await tx.auditEvent.create({
          data: {
            action: "USER_REGISTERED",
            actorUserId: created.id,
            targetUserId: created.id,
            entityType: "USER",
            entityId: created.id,
            details: { demoSeed: true, role: created.role, newStatus: created.status },
          },
        });
      }
    });
    newlyCreated.push({ label: account.label, email: account.email, password });
  }

  const mainAdmin = await prisma.user.findUnique({
    where: { email: "main.admin@navig8.demo" },
    select: { id: true, role: true, status: true },
  });
  if (!mainAdmin || mainAdmin.role !== "MAIN_PLATFORM_ADMIN" || mainAdmin.status !== "ACTIVE") {
    throw new Error("An active main platform demo admin is unavailable; resource audit attribution cannot be created. Existing accounts were not modified.");
  }

  const resources = [
    { name: "University Lecture Hall 1", type: "Lecture Hall", location: "Main Campus - Block A", universityId: university.id },
    { name: "University Auditorium", type: "Facility", location: "Main Campus - Central", universityId: university.id },
    { name: "University Library Digital Collection", type: "Digital Resource", location: "Online", universityId: university.id },
    { name: "Engineering Faculty Meeting Room", type: "Room", location: "Engineering Building - Level 2", universityId: university.id, facultyId: engineering.id },
    { name: "Engineering Lecture Theatre", type: "Lecture Hall", location: "Engineering Building - Level 1", universityId: university.id, facultyId: engineering.id },
    { name: "Computer Engineering Networking Lab", type: "Laboratory", location: "Engineering Building - Lab 3", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { name: "Computer Engineering Desktop Workstations", type: "Equipment", location: "Networking Lab - Bench 1", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { name: "Computer Engineering Projector", type: "Equipment", location: "Engineering Building - Lecture Room 2", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { name: "Computer Engineering Laptop Pool", type: "Equipment", location: "Computer Engineering Office", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { name: "Computer Engineering Network Switches", type: "Equipment", location: "Networking Lab - Rack A", universityId: university.id, facultyId: engineering.id, departmentId: computer.id },
    { name: "Civil Engineering Materials Lab", type: "Laboratory", location: "Civil Engineering Building - Lab 1", universityId: university.id, facultyId: engineering.id, departmentId: civil.id },
    { name: "Civil Engineering Surveying Kit", type: "Equipment", location: "Civil Engineering Store", universityId: university.id, facultyId: engineering.id, departmentId: civil.id },
    { name: "Electrical Engineering Circuits Lab", type: "Laboratory", location: "Engineering Building - Lab 5", universityId: university.id, facultyId: engineering.id, departmentId: electrical.id },
    { name: "Electrical Engineering Oscilloscopes", type: "Equipment", location: "Circuits Lab - Bench 2", universityId: university.id, facultyId: engineering.id, departmentId: electrical.id },
    { name: "Management Faculty Seminar Room", type: "Room", location: "Management Building - Level 3", universityId: university.id, facultyId: management.id },
    { name: "Management Lecture Hall 2", type: "Lecture Hall", location: "Management Building - Level 1", universityId: university.id, facultyId: management.id },
    { name: "Accounting Computer Lab", type: "Laboratory", location: "Management Building - Lab 2", universityId: university.id, facultyId: management.id, departmentId: accounting.id },
    { name: "Business Administration Projector", type: "Equipment", location: "Management Building - Seminar Room", universityId: university.id, facultyId: management.id, departmentId: business.id },
  ];

  let resourceCount = 0;
  for (const resource of resources) {
    const exists = await prisma.resource.findFirst({
      where: {
        name: resource.name,
        universityId: resource.universityId,
        facultyId: resource.facultyId ?? null,
        departmentId: resource.departmentId ?? null,
      },
      select: { id: true },
    });
    if (exists) continue;

    await prisma.$transaction(async (tx) => {
      const created = await tx.resource.create({ data: resource });
      await tx.auditEvent.create({
        data: {
          action: "RESOURCE_CREATED",
          actorUserId: mainAdmin.id,
          entityType: "RESOURCE",
          entityId: created.id,
          details: {
            demoSeed: true,
            name: created.name,
            type: created.type,
            location: created.location,
            universityId: created.universityId,
            facultyId: created.facultyId,
            departmentId: created.departmentId,
          },
        },
      });
      resourceCount += 1;
    });
  }

  if (newlyCreated.length > 0) {
    const header = await access(credentialsPath).then(() => false).catch(() => true);
    const document = [
      header ? "# NAVIG8 local demo credentials\n\nGenerated by `npm run seed:demo`. This file is local-only; do not commit or share it.\n\n" : "",
      ...newlyCreated.map(({ label, email, password }) => `## ${label}\n- Email: \`${email}\`\n- Password: \`${password}\`\n`),
      "",
    ].join("\n");
    await appendFile(credentialsPath, document, { encoding: "utf8", mode: 0o600 });
    console.log(`New account credentials written to ${credentialsPath}`);
  } else {
    console.log("No new accounts were created; existing accounts and passwords were left unchanged.");
  }

  console.log(`Demo organization ready: ${university.name}`);
  console.log(`Added ${resourceCount} demo resources (existing matching resources were preserved).`);
}

main()
  .catch((error: unknown) => {
    console.error("Demo seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
