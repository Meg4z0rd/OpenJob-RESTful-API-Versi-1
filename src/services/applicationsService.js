const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError } = require('../utils/errors');

const ApplicationsService = {
  async addApplication({ user_id, job_id, cover_letter = null }) {
    const id = `app-${nanoid(16)}`;
    const status = 'pending';
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO applications (id, user_id, job_id, status, cover_letter, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $6) RETURNING id`,
      values: [id, user_id, job_id, status, cover_letter, createdAt],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  },

  async getApplications() {
    const result = await pool.query(`
      SELECT a.*, u.name AS user_name, j.title AS job_title
      FROM applications a
      LEFT JOIN users u ON a.user_id = u.id
      LEFT JOIN jobs j ON a.job_id = j.id
      ORDER BY a.created_at DESC
    `);
    return result.rows;
  },

  async getApplicationById(id) {
    const query = {
      text: `SELECT a.*, u.name AS user_name, j.title AS job_title
             FROM applications a
             LEFT JOIN users u ON a.user_id = u.id
             LEFT JOIN jobs j ON a.job_id = j.id
             WHERE a.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }

    return result.rows[0];
  },

  async getApplicationsByUser(userId) {
    const query = {
      text: `SELECT a.*, j.title AS job_title, c.name AS company_name
             FROM applications a
             LEFT JOIN jobs j ON a.job_id = j.id
             LEFT JOIN companies c ON j.company_id = c.id
             WHERE a.user_id = $1
             ORDER BY a.created_at DESC`,
      values: [userId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  async getApplicationsByJob(jobId) {
    const query = {
      text: `SELECT a.*, u.name AS user_name, u.email AS user_email
             FROM applications a
             LEFT JOIN users u ON a.user_id = u.id
             WHERE a.job_id = $1
             ORDER BY a.created_at DESC`,
      values: [jobId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  async updateApplicationStatus(id, status) {
    const updatedAt = new Date().toISOString();

    const query = {
      text: 'UPDATE applications SET status = $1, updated_at = $2 WHERE id = $3 RETURNING id',
      values: [status, updatedAt, id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }

    return result.rows[0].id;
  },

  async deleteApplication(id) {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }
  },
};

module.exports = ApplicationsService;
