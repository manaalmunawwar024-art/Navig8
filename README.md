
# Navig8 Core

**A Multi-University Resource Discovery and Asset Lifecycle Management Platform**

Navig8 Core is a configurable, API-first platform designed to help universities manage, discover, access, and maintain their resources through a centralized system.

The initial implementation targets the Faculty of Engineering, University of Sri Jayewardenepura, with an architecture designed to support multiple universities.

## 🎯 Project Objectives

- Centralize university resource discovery and management.
- Support hierarchical university, faculty, and department administration.
- Provide secure, role-based access to resources and platform features.
- Improve resource booking, access requests, and maintenance workflows.
- Support future integration with external applications through REST APIs.

## ✨ Core Features

### Organization Management
- University management.
- Faculty management.
- Department management.
- Hierarchical organizational relationships.

### User Management
- Student and lecturer self-registration.
- Administrator approval of registration requests.
- Role-based user management.
- Account status management.

### Resource Management
- Create, update, discover, and manage resources.
- Organize resources by university, faculty, and department.
- Support configurable resource categories and attributes.

### Resource Lifecycle Management
- Resource access requests and booking.
- Fault reporting.
- Maintenance tracking.
- Resource availability and usage history.

## 👥 User Roles

Navig8 supports the following roles:

1. Main Platform Administrator
2. University Administrator
3. Faculty Administrator
4. Department Administrator
5. Lecturer
6. Student

Access permissions are enforced by the backend according to user roles and organizational scope.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| API Testing | Postman |
| Version Control | Git and GitHub |

The frontend and backend are developed as separate applications and integrated through REST APIs.

## 🏗️ Project Structure

```text
Navig8-Core/
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── package.json
│   └── prisma.config.ts
│
├── frontend/                 # Frontend integration
│
├── postman/
│
├── .gitignore
├── README.md
└── package.json
```

## ⚙️ Backend Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/PK16-DEV/Navig8-Core.git
cd Navig8-Core
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory.

Add the following variables using your own local configuration:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/navig8_core?schema=public"
SESSION_SECRET="your-generated-session-secret"
NODE_ENV="development"
```

Never commit your actual `.env` file or share its secrets.

### 4. Set up the database

Create a PostgreSQL database named `navig8_core`.

Apply the committed Prisma migrations:

```bash
npx prisma migrate deploy
```

Generate the Prisma Client:

```bash
npx prisma generate
```

### 5. Start the backend server

```bash
npm run dev
```

## 🔌 API Structure

Backend APIs follow a versioned REST API structure.

```text
/api/v1/
```

Main API resource groups include:

- `/universities`
- `/faculties`
- `/departments`
- `/resources`
- `/users`
- `/auth`

## 🔐 Security and Authentication

The backend is designed to include:

- Password hashing using bcrypt.
- Server-side session management.
- Secure, HttpOnly session cookies.
- User authentication.
- Role-based authorization.
- Organizational access restrictions.
- Centralized error handling.

## 👩‍💻 Development Team

Developed collaboratively as a Computer Engineering software project at the University of Sri Jayewardenepura, Sri Lanka.

## 📌 Project Status

Navig8 Core is under active development. The backend foundation and organizational APIs have been implemented, while authentication, authorization, resource lifecycle workflows, and frontend integration are being developed and tested.

