import 'dotenv/config';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import { Pool } from 'pg';
import resourceRoutes from './routes/resource.routes';
import universityRoutes from './routes/university.routes'
import facultyRoutes from './routes/faculty.routes'
import departmentRoutes from './routes/department.routes';
import userRoutes from './routes/user.routes';
import authRoutes from './routes/auth.routes';
import auditRoutes from './routes/audit.routes';
import express from 'express';
import { errorHandler } from './middleware/error.middleware';
import { createFacultyController } from './controllers/faculty.controller';


const app = express();
// const PORT = 3000;

const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error('SESSION_SECRET is missing from .env');
}

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const PgSessionStore = connectPgSimple(session);

const sessionStore = new PgSessionStore({
  pool: pgPool,
  schemaName: 'app_sessions',
  createTableIfMissing: true,
});

app.use(
  session({
    store: sessionStore,
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    rolling: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
);

app.use(express.json());
app.use('/api/v1/resources', resourceRoutes);
app.use('/api/v1/universities', universityRoutes);
app.use('/api/v1/faculties', facultyRoutes);
app.use('/api/v1/departments', departmentRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/audit', auditRoutes);



app.use((req,res) => {
  res.status(404).json({
    message: 'Route not found'
  })
})

app.use (errorHandler);

app.listen(3000, function () {
  console.log(`Navig8 Core API running at http://localhost`);
});
