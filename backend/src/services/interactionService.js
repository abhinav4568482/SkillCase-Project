const { pool, query } = require('../config/db');

async function ensureVideoExists(videoId) {
  const res = await query('SELECT id FROM videos WHERE id = $1', [videoId]);
  if (!res.rows.length) {
    const err = new Error('Video not found');
    err.status = 404;
    throw err;
  }
}

async function addLike({ userId, videoId }) {
  await ensureVideoExists(videoId);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const existing = await client.query(
      'SELECT 1 FROM likes WHERE user_id = $1 AND video_id = $2',
      [userId, videoId]
    );
    if (existing.rows.length) {
      const err = new Error('Video already liked');
      err.status = 400;
      throw err;
    }

    await client.query(
      'INSERT INTO likes(user_id, video_id, created_at) VALUES ($1, $2, now())',
      [userId, videoId]
    );

    await client.query('UPDATE videos SET like_count = like_count + 1 WHERE id = $1', [videoId]);
    await client.query('COMMIT');

    return { success: true, liked: true };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function addComment({ userId, videoId, content }) {
  await ensureVideoExists(videoId);
  const res = await query(
    `INSERT INTO comments(user_id, video_id, content, created_at)
     VALUES ($1, $2, $3, now())
     RETURNING id, user_id, video_id, content, created_at`,
    [userId, videoId, content]
  );
  return res.rows[0];
}

async function getCommentsByVideo(videoId) {
  await ensureVideoExists(videoId);
  const res = await query(
    `SELECT id, user_id, video_id, content, created_at
     FROM comments
     WHERE video_id = $1
     ORDER BY created_at DESC`,
    [videoId]
  );
  return res.rows;
}

async function addBookmark({ userId, videoId }) {
  await ensureVideoExists(videoId);
  const existing = await query(
    'SELECT 1 FROM bookmarks WHERE user_id = $1 AND video_id = $2',
    [userId, videoId]
  );
  if (existing.rows.length) {
    const err = new Error('Video already bookmarked');
    err.status = 400;
    throw err;
  }

  await query('INSERT INTO bookmarks(user_id, video_id, created_at) VALUES ($1, $2, now())', [userId, videoId]);
  return { success: true, bookmarked: true };
}

module.exports = {
  addLike,
  addComment,
  getCommentsByVideo,
  addBookmark
};
