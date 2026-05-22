const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError } = require('../utils/errors');

const JobsService = {
  async addJob({ title, description = null, company_id, category_id = null, location = null, salary_range = null, job_type = null, deadline = null }) {
    const id = `job-${nanoid(16)}`;
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO jobs (id, title, description, company_id, category_id, location, salary_range, job_type, deadline, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $10) RETURNING id`,
      values: [id, title, description, company_id, category_id, location, salary_range, job_type, deadline, createdAt],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  },

  async getJobs({ title, companyName } = {}) {
    let queryText = `
      SELECT j.*, c.name AS company_name, cat.name AS category_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
    `;
    const conditions = [];
    const values = [];

    if (title) {
      values.push(`%${title}%`);
      conditions.push(`j.title ILIKE $${values.length}`);
    }

    if (companyName) {
      values.push(`%${companyName}%`);
      conditions.push(`c.name ILIKE $${values.length}`);
    }

    if (conditions.length > 0) {
      queryText += ` WHERE ${conditions.join(' AND ')}`;
    }

    queryText += ' ORDER BY j.created_at DESC';

    const result = await pool.query(queryText, values);
    return result.rows;
  },

  async getJobById(id) {
    const query = {
      text: `SELECT j.*, c.name AS company_name, cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies c ON j.company_id = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Job not found');
    }

    return result.rows[0];
  },

  async getJobsByCompany(companyId) {
    const query = {
      text: `SELECT j.*, c.name AS company_name, cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies c ON j.company_id = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.company_id = $1
             ORDER BY j.created_at DESC`,
      values: [companyId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  async getJobsByCategory(categoryId) {
    const query = {
      text: `SELECT j.*, c.name AS company_name, cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies c ON j.company_id = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.category_id = $1
             ORDER BY j.created_at DESC`,
      values: [categoryId],
    };

    const result = await pool.query(query);
    return result.rows;
  },

  async updateJob(id, payload) {
    // Fetch existing job first
    const existingJobQuery = {
      text: 'SELECT * FROM jobs WHERE id = $1',
      values: [id],
    };
    const existingJobResult = await pool.query(existingJobQuery);
    if (!existingJobResult.rowCount) {
      throw new NotFoundError('Job not found');
    }

    const job = existingJobResult.rows[0];
    const updatedAt = new Date().toISOString();

    const query = {
      text: `UPDATE jobs SET title = $1, description = $2, company_id = $3, category_id = $4,
             location = $5, salary_range = $6, job_type = $7, deadline = $8, updated_at = $9
             WHERE id = $10 RETURNING id`,
      values: [
        payload.title !== undefined ? payload.title : job.title,
        payload.description !== undefined ? payload.description : job.description,
        payload.company_id !== undefined ? payload.company_id : job.company_id,
        payload.category_id !== undefined ? payload.category_id : job.category_id,
        payload.location !== undefined ? payload.location : job.location,
        payload.salary_range !== undefined ? payload.salary_range : job.salary_range,
        payload.job_type !== undefined ? payload.job_type : job.job_type,
        payload.deadline !== undefined ? payload.deadline : job.deadline,
        updatedAt,
        id,
      ],
    };

    await pool.query(query);
    return id;
  },

  async deleteJob(id) {
    const query = {
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Job not found');
    }
  },
};

module.exports = JobsService;
