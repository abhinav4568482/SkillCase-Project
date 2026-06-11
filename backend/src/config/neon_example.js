// Neon / Serverless Postgres connection example using `pg` Pool
// Set `DATABASE_URL` in environment (Neon provides a connection string)

const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;
