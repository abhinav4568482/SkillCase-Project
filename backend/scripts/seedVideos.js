const config = require('../src/config');
const { Pool } = require('pg');

const videos = [
  {
    title: 'Introduction to German',
    description: 'Learn basic German greetings, pronunciation, and common phrases.',
    category: 'Language Learning',
    file_path: '/uploads/video1.mp4'
  },
  {
    title: 'Learning German',
    description: 'Build German vocabulary through practical examples and conversations.',
    category: 'Language Learning',
    file_path: '/uploads/video2.mp4'
  },
  {
    title: 'German Story Practice',
    description: 'Improve listening and comprehension through a short German story.',
    category: 'Language Learning',
    file_path: '/uploads/video3.mp4'
  }
];

async function run() {
  const sslOption = (config.PG_SSL || (config.DATABASE_URL && /neon|sslmode=require/i.test(config.DATABASE_URL)))
    ? { rejectUnauthorized: false }
    : undefined;
  const pool = new Pool({ connectionString: config.DATABASE_URL, ssl: sslOption });
  try {
    // Delete existing videos to start fresh
    await pool.query('DELETE FROM videos');
    console.log('Cleared existing videos');

    for (const v of videos) {
      const res = await pool.query(
        `INSERT INTO videos(user_id, title, description, category, file_path, like_count, created_at)
         VALUES (NULL, $1, $2, $3, $4, 0, now()) RETURNING id, title`,
        [v.title, v.description, v.category, v.file_path]
      );
      console.log('Inserted video:', res.rows[0]);
    }
    await pool.end();
    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding videos:', err && err.stack ? err.stack : err);
    await pool.end();
    process.exit(1);
  }
}

run();
