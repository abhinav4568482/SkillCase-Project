const config = require('../src/config');
const { Pool } = require('pg');

async function run() {
  const sslOption = (config.PG_SSL || (config.DATABASE_URL && /neon|sslmode=require/i.test(config.DATABASE_URL)))
    ? { rejectUnauthorized: false }
    : undefined;
  const pool = new Pool({ connectionString: config.DATABASE_URL, ssl: sslOption });
  try {
    const r = await pool.query('SELECT id, title, description, category, file_path, like_count, created_at FROM videos ORDER BY created_at DESC');
    console.log('videos rows:', r.rows.length);
    console.table(r.rows);
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Error selecting videos:', err && err.stack ? err.stack : err);
    await pool.end();
    process.exit(1);
  }
}

run();
