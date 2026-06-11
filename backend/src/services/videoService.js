const { query } = require('../config/db');

async function createVideo({ userId, title, description, category, file_path }) {
  const res = await query(
    `INSERT INTO videos(user_id, title, description, category, file_path, like_count, created_at)
     VALUES ($1, $2, $3, $4, $5, 0, now())
     RETURNING id, user_id, title, description, category, file_path, like_count, created_at`,
    [userId, title, description, category, file_path]
  );
  return res.rows[0];
}

async function getAllVideos() {
  const res = await query(
    `SELECT id, user_id, title, description, category, file_path, like_count, created_at
     FROM videos
     ORDER BY created_at DESC`,
    []
  );
  return res.rows;
}

async function getVideoById(id) {
  const res = await query(
    `SELECT id, user_id, title, description, category, file_path, like_count, created_at
     FROM videos
     WHERE id = $1`,
    [id]
  );
  return res.rows[0];
}

module.exports = { createVideo, getAllVideos, getVideoById };
