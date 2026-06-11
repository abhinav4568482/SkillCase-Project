const config = require('../src/config');
const { Pool } = require('pg');

const requiredTables = ['users','videos','likes','comments','bookmarks'];

const requiredUserCols = ['id','full_name','email','password_hash','created_at'];
const requiredVideoCols = ['id','title','description','category','file_path','like_count','created_at'];

async function run() {
  const sslOption = (config.PG_SSL || (config.DATABASE_URL && /neon|sslmode=require/i.test(config.DATABASE_URL)))
    ? { rejectUnauthorized: false }
    : undefined;
  const pool = new Pool({ connectionString: config.DATABASE_URL, ssl: sslOption });
  try {
    console.log('Checking tables in public schema...');
    const res = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema='public'");
    const tables = res.rows.map(r => r.table_name);
    console.log('Found tables:', tables.join(', '));

    let pass = true;
    for (const t of requiredTables) {
      if (!tables.includes(t)) {
        console.error('MISSING TABLE:', t);
        pass = false;
      }
    }

    // check columns
    async function checkCols(table, cols) {
      const r = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_schema='public' AND table_name=$1", [table]);
      const existing = r.rows.map(x => x.column_name);
      const missing = cols.filter(c => !existing.includes(c));
      if (missing.length) {
        console.error(`Table ${table} is missing columns:`, missing.join(', '));
        return false;
      }
      return true;
    }

    const usersOk = await checkCols('users', requiredUserCols);
    const videosOk = await checkCols('videos', requiredVideoCols);
    pass = pass && usersOk && videosOk;

    // try selecting from users
    try {
      await pool.query('SELECT * FROM users LIMIT 1');
      console.log('SELECT * FROM users LIMIT 1 - OK');
    } catch (err) {
      console.error('SELECT from users failed:', err && err.stack ? err.stack : err);
      pass = false;
    }

    console.log('\nSummary:', pass ? 'PASS' : 'FAIL');
    await pool.end();
    process.exit(pass ? 0 : 2);
  } catch (err) {
    console.error('Error during checks:', err && err.stack ? err.stack : err);
    await pool.end();
    process.exit(1);
  }
}

run();
