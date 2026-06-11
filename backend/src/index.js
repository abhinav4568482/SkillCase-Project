const express = require('express');
const cors = require('cors');
const config = require('./config');
const { pool } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const videoRoutes = require('./routes/videoRoutes');
const interactionRoutes = require('./routes/interactionRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:4173';
const allowedOrigins = [FRONTEND_URL, 'http://localhost:5173'];

const corsOptions = {
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Enable preflight across the board
app.options('*', cors(corsOptions));
app.use(cors(corsOptions));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/db-health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ database: 'connected' });
  } catch (err) {
    console.error('db-health - error:', err && err.stack ? err.stack : err);
    res.status(500).json({ database: 'failed', error: err.message || String(err) });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/videos', interactionRoutes);
app.use('/api/videos', videoRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

app.use(errorHandler);

async function start() {
  try {
    await pool.query('SELECT 1');
    if (config.DATABASE_URL && /neon/i.test(config.DATABASE_URL)) {
      console.log('Connected to Neon PostgreSQL');
    } else {
      console.log('Database connection verified');
    }
    console.log('Database ready');
  } catch (err) {
    console.error('Database connection failed', err.message || err);
  }

  app.listen(config.PORT, () => {
    console.log(`Server listening on port ${config.PORT}`);
    console.log(`CORS allowed origins: ${allowedOrigins.join(', ')}`);
  });
}

start();
