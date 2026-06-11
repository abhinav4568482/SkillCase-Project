const { Pool } = require('pg');
const config = require('./index');

// Configure Pool for Neon or any SSL-enabled Postgres
const sslOption = (config.PG_SSL || (config.DATABASE_URL && /neon|sslmode=require/i.test(config.DATABASE_URL)))
  ? { rejectUnauthorized: false }
  : undefined;

const pool = new Pool({
  connectionString: config.DATABASE_URL,
  ssl: sslOption
});

pool.on('error', (err) => {
  console.error('Unexpected idle client error', err);
});

async function query(text, params) {
  try {
    return await pool.query(text, params);
  } catch (err) {
    console.error('db.query - error', { text, error: err && err.stack ? err.stack : err });
    throw err;
  }
}

module.exports = { pool, query };
