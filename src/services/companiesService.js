const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError } = require('../utils/errors');

const CompaniesService = {
  async addCompany({ name, location = null, description = null, logo_url = null }) {
    const id = `company-${nanoid(16)}`;
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO companies (id, name, location, description, logo_url, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $6) RETURNING id`,
      values: [id, name, location, description, logo_url, createdAt],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  },

  async getCompanies() {
    const result = await pool.query('SELECT * FROM companies ORDER BY created_at DESC');
    return result.rows;
  },

  async getCompanyById(id) {
    const query = {
      text: 'SELECT * FROM companies WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Company not found');
    }

    return result.rows[0];
  },

  async updateCompany(id, payload) {
    const existingCompanyQuery = {
      text: 'SELECT * FROM companies WHERE id = $1',
      values: [id],
    };
    const existingResult = await pool.query(existingCompanyQuery);
    if (!existingResult.rowCount) {
      throw new NotFoundError('Company not found');
    }

    const company = existingResult.rows[0];
    const updatedAt = new Date().toISOString();

    const query = {
      text: `UPDATE companies SET name = $1, location = $2, description = $3, logo_url = $4, updated_at = $5
             WHERE id = $6 RETURNING id`,
      values: [
        payload.name !== undefined ? payload.name : company.name,
        payload.location !== undefined ? payload.location : company.location,
        payload.description !== undefined ? payload.description : company.description,
        payload.logo_url !== undefined ? payload.logo_url : company.logo_url,
        updatedAt,
        id,
      ],
    };

    await pool.query(query);
    return id;
  },

  async deleteCompany(id) {
    const query = {
      text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Company not found');
    }
  },
};

module.exports = CompaniesService;
