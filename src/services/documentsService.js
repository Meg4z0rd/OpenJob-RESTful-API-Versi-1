const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError } = require('../utils/errors');

const DocumentsService = {
  async addDocument({ user_id, filename, file_url, mime_type, file_size }) {
    const id = `doc-${nanoid(16)}`;
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO documents (id, user_id, filename, file_url, mime_type, file_size, created_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      values: [id, user_id, filename, file_url, mime_type, file_size, createdAt],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  },

  async getDocuments() {
    const result = await pool.query('SELECT * FROM documents ORDER BY created_at DESC');
    return result.rows;
  },

  async getDocumentById(id) {
    const query = {
      text: 'SELECT * FROM documents WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Document not found');
    }

    return result.rows[0];
  },

  async deleteDocument(id) {
    const query = {
      text: 'DELETE FROM documents WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Document not found');
    }
  },
};

module.exports = DocumentsService;
