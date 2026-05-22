const { nanoid } = require('nanoid');
const pool = require('../config/database');
const { NotFoundError, InvariantError } = require('../utils/errors');

const CategoriesService = {
  async addCategory({ name, description = null }) {
    const id = `category-${nanoid(16)}`;
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO categories (id, name, description, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $4) RETURNING id`,
      values: [id, name, description, createdAt],
    };

    try {
      const result = await pool.query(query);
      return result.rows[0].id;
    } catch (error) {
      if (error.code === '23505') {
        throw new InvariantError('Category name already exists');
      }
      throw error;
    }
  },

  async getCategories() {
    const result = await pool.query('SELECT * FROM categories ORDER BY created_at DESC');
    return result.rows;
  },

  async getCategoryById(id) {
    const query = {
      text: 'SELECT * FROM categories WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Category not found');
    }

    return result.rows[0];
  },

  async updateCategory(id, payload) {
    const existingCategoryQuery = {
      text: 'SELECT * FROM categories WHERE id = $1',
      values: [id],
    };
    const existingResult = await pool.query(existingCategoryQuery);
    if (!existingResult.rowCount) {
      throw new NotFoundError('Category not found');
    }

    const category = existingResult.rows[0];
    const updatedAt = new Date().toISOString();

    const query = {
      text: `UPDATE categories SET name = $1, description = $2, updated_at = $3
             WHERE id = $4 RETURNING id`,
      values: [
        payload.name !== undefined ? payload.name : category.name,
        payload.description !== undefined ? payload.description : category.description,
        updatedAt,
        id,
      ],
    };

    try {
      await pool.query(query);
      return id;
    } catch (error) {
      if (error.code === '23505') {
        throw new InvariantError('Category name already exists');
      }
      throw error;
    }
  },

  async deleteCategory(id) {
    const query = {
      text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('Category not found');
    }
  },
};

module.exports = CategoriesService;
