const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError, InvariantError } = require('../utils/errors');

const BookmarksService = {
  async addBookmark({ user_id, job_id }) {
    // Check if bookmark already exists
    const checkQuery = {
      text: 'SELECT id FROM bookmarks WHERE user_id = $1 AND job_id = $2',
      values: [user_id, job_id],
    };
    const existing = await pool.query(checkQuery);

    if (existing.rowCount) {
      throw new InvariantError('Job already bookmarked');
    }

    const id = `bookmark-${nanoid(16)}`;
    const createdAt = new Date().toISOString();

    const query = {
      text: 'INSERT INTO bookmarks (id, user_id, job_id, created_at) VALUES ($1, $2, $3, $4) RETURNING id',
      values: [id, user_id, job_id, createdAt],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  },

  async getBookmarksByUser(userId) {
    const query = {
      text: `SELECT b.*, j.title AS job_title, c.name AS company_name
             FROM bookmarks b
             LEFT JOIN jobs j ON b.job_id = j.id
             LEFT JOIN companies c ON j.company_id = c.id
             WHERE b.user_id = $1
             ORDER BY b.created_at DESC`,
      values: [userId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  async getBookmarkById(id) {
    const query = {
      text: `SELECT b.*, j.title AS job_title
             FROM bookmarks b
             LEFT JOIN jobs j ON b.job_id = j.id
             WHERE b.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Bookmark not found');
    }

    return result.rows[0];
  },

  async deleteBookmarkByUserAndJob(userId, jobId) {
    const query = {
      text: 'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
      values: [userId, jobId],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Bookmark not found');
    }
  },
};

module.exports = BookmarksService;
