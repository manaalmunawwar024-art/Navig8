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
import dashboardRoutes from './routes/dashboard.routes';
import express from 'express';
import { errorHandler } from './middleware/error.middleware';


const app = express();
const PORT = Number(process.env.PORT || 3000);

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

app.use((req, res, next) => {
  const origin = req.headers.origin;
  const allowedOrigins = new Set([
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    process.env.FRONTEND_URL,
  ].filter((value): value is string => Boolean(value)));

  if (!origin || allowedOrigins.has(origin)) {
    if (origin) {
      res.header('Access-Control-Allow-Origin', origin);
      res.header('Vary', 'Origin');
    }
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(origin && !allowedOrigins.has(origin) ? 403 : 204);
  }

  return next();
});

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Navig8 Core API',
  });
});

app.use('/api/v1/resources', resourceRoutes);
app.use('/api/v1/universities', universityRoutes);
app.use('/api/v1/faculties', facultyRoutes);
app.use('/api/v1/departments', departmentRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/audit', auditRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);



app.use((req,res) => {
  res.status(404).json({
    message: 'Route not found'
  })
})

app.use (errorHandler);

app.listen(PORT, function () {
  console.log(`Navig8 Core API running at http://localhost:${PORT}`);
});

export default app;
