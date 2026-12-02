# Navig8 Core

Navig8 is a full-stack university resource and organizational management platform. It supports hierarchical universities, faculties, departments, session-authenticated users, role-based resource management, registration approval, resource lifecycle auditing, and administrative audit history.

## Technology

- Frontend: React 19, TypeScript, Vite, React Router
- Backend: Node.js, Express 5, TypeScript
- Database: PostgreSQL
- ORM: Prisma 6.19.3
- Authentication: HTTP-only Express sessions with `connect-pg-simple`
- Passwords: bcrypt

## Structure

```text
frontend/                 React application
backend/                  Express API
backend/prisma/           Prisma schema and migrations
backend/src/generated/    Generated Prisma Client
postman/                  API workspace collections
```

## Prerequisites

- Node.js 20 or newer
- npm
- PostgreSQL at `localhost:5432`
- A PostgreSQL database named `navig8_core`

## Installation

```powershell
cd frontend
npm install

cd ../backend
npm install
```

## Environment

Create `backend/.env` locally. Never commit this file.

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/navig8_core?schema=public"
SESSION_SECRET="replace-with-a-long-random-secret"
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
PORT=3000
```

Optional frontend environment file: `frontend/.env`.

```env
VITE_API_BASE_URL="http://localhost:3000"
```

## Database

The existing database and migration history must be preserved.

```powershell
cd backend
npx prisma migrate status
npx prisma migrate deploy
npx prisma generate
```

Do not run `prisma migrate reset`, and do not recreate or drop `navig8_core`.

## Prepare the Demo Environment

After confirming the database URL points to the intended local demo database:

```powershell
cd backend
npx prisma migrate status
npx prisma migrate deploy
npx prisma generate
npm run seed:demo
```

The demo seed is additive and idempotent. It creates the University of Sri
Jayewardenepura hierarchy, six active role-based demo accounts, and realistic
resources with university, faculty, and department ownership. Existing users,
organizations, and matching resources are never updated or deleted. New demo
account passwords are generated randomly, hashed with bcrypt in the database,
and written only to the ignored local file
`backend/demo-credentials.local.md`. The demo login emails are:

- `main.admin@navig8.demo`
- `university.admin@navig8.demo`
- `faculty.admin@navig8.demo`
- `department.admin@navig8.demo`
- `lecturer@navig8.demo`
- `student@navig8.demo`
- `student.applicant@navig8.demo` (pending student approval example)
- `lecturer.applicant@navig8.demo` (pending lecturer approval example)

Read the local credentials guide on the demo machine to obtain the generated
passwords. If one of these email addresses already exists, the seed leaves that
account unchanged and does not reveal or reset its password. Do not commit or
share the local credentials guide.

The hierarchy includes Faculty of Engineering (Computer, Civil, and Electrical
and Electronic Engineering departments) and Faculty of Management Studies and
Commerce (Accounting and Business Administration departments). Seeded resource
creation is written to the audit table with `demoSeed: true` in its details.

## Start

Terminal 1:

```powershell
cd backend
npm run dev
```

Terminal 2:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:5173`.

Health check:

```powershell
curl.exe http://localhost:3000/api/v1/health
```

## Checks

```powershell
cd backend
npm run typecheck
npx prisma migrate status

cd ../frontend
npm run build
```

## API Groups

- `GET /api/v1/health`
- `/api/v1/auth` - login, current user, logout
- `/api/v1/users` - registration and pending-request review
- `/api/v1/resources` - resource discovery and lifecycle management
- `/api/v1/universities`
- `/api/v1/faculties`
- `/api/v1/departments`
- `/api/v1/audit`
- `/api/v1/dashboard/overview` - role- and organizational-scope dashboard summary

The frontend uses credentialed session cookies; do not switch to token authentication.

## Demo Sequence

1. Start PostgreSQL, backend, and frontend.
2. Open the login page.
3. Register a student or lecturer with a valid organization hierarchy.
4. Log in with one of the generated administrator accounts listed in the local
   credentials guide and approve or reject the new registration.
5. Log in as the newly approved user and refresh to confirm session persistence.
6. Log in as each demo role to see its scoped dashboard and navigation.
7. As a resource administrator, create, edit, or archive a resource in your
   own scope; parent-scope resources remain visible but not editable.
8. Open Activity History to verify seed-marked resource events, registration,
   approval/rejection, and subsequent resource changes.
9. Open Settings to review the hierarchy and create organizations permitted
   for that role.
