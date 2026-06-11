const fs = require('fs');
const path = require('path');
const config = require('../src/config');
const { Pool } = require('pg');

async function run() {
  const sqlPath = path.join(__dirname, '..', 'schema.sql');
  if (!fs.existsSync(sqlPath)) {
    console.error('schema.sql not found at', sqlPath);
    process.exit(2);
  }

  const sql = fs.readFileSync(sqlPath, 'utf8');

  const sslOption = (config.PG_SSL || (config.DATABASE_URL && /neon|sslmode=require/i.test(config.DATABASE_URL)))
    ? { rejectUnauthorized: false }
    : undefined;

  const pool = new Pool({ connectionString: config.DATABASE_URL, ssl: sslOption });

  try {
    console.log('Applying schema.sql to', config.DATABASE_URL);
    await pool.query(sql);
    console.log('Schema applied successfully');
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Error applying schema:', err && err.stack ? err.stack : err);
    await pool.end();
    process.exit(1);
  }
}

run();
