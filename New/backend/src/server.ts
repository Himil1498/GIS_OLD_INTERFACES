import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/database';

// Routes
import authRoutes from './routes/auth';
import userRoutes from './routes/users';
import infrastructureRoutes from './routes/infrastructure';
import toolDataRoutes from './routes/toolData';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'healthy',
      timestamp: result.rows[0].now,
      database: 'connected',
      version: '1.0.0'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: 'Database connection failed'
    });
  }
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'OptiConnect Backend API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      users: '/api/users',
      infrastructure: '/api/infrastructure',
      toolData: '/api/tool-data'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/infrastructure', infrastructureRoutes);
app.use('/api/tool-data', toolDataRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('╔═══════════════════════════════════════════════════╗');
  console.log('║   🚀 OptiConnect Backend Server Started          ║');
  console.log('╚═══════════════════════════════════════════════════╝');
  console.log('');
  console.log(`📍 Server URL:     http://localhost:${PORT}`);
  console.log(`📊 Health Check:   http://localhost:${PORT}/health`);
  console.log(`📝 Environment:    ${process.env.NODE_ENV}`);
  console.log(`🔗 CORS Origin:    ${process.env.CORS_ORIGIN}`);
  console.log(`🗄️  Database:       ${process.env.DB_NAME}@${process.env.DB_HOST}:${process.env.DB_PORT}`);
  console.log('');
  console.log('📌 API Endpoints:');
  console.log(`   POST   /api/auth/login`);
  console.log(`   GET    /api/auth/profile`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   GET    /api/users`);
  console.log(`   GET    /api/infrastructure`);
  console.log(`   POST   /api/infrastructure`);
  console.log(`   GET    /api/tool-data`);
  console.log(`   POST   /api/tool-data`);
  console.log('');
  console.log('✨ Ready to accept connections!');
  console.log('');
});