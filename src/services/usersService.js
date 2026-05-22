const { nanoid } = require('nanoid');
const bcrypt = require('bcrypt');
const pool = require('../config/database');
const { InvariantError, NotFoundError, AuthenticationError } = require('../utils/errors');

const UsersService = {
  async addUser({ name, email, password, role = 'user', phone = null, bio = null }) {
    const id = `user-${nanoid(16)}`;
    const hashedPassword = await bcrypt.hash(password, 10);
    const createdAt = new Date().toISOString();

    const query = {
      text: `INSERT INTO users (id, name, email, password, role, phone, bio, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8) RETURNING id`,
      values: [id, name, email, hashedPassword, role, phone, bio, createdAt],
    };

    try {
      const result = await pool.query(query);
      return result.rows[0].id;
    } catch (error) {
      if (error.code === '23505') {
        throw new InvariantError('Email already registered');
      }
      throw error;
    }
  },

  async getUserById(id) {
    const query = {
      text: 'SELECT id, name, email, role, phone, bio, created_at, updated_at FROM users WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new NotFoundError('User not found');
    }

    return result.rows[0];
  },

  async verifyUserCredential(email, password) {
    const query = {
      text: 'SELECT id, password FROM users WHERE email = $1',
      values: [email],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new AuthenticationError('Invalid email or password');
    }

    const { id, password: hashedPassword } = result.rows[0];
    const match = await bcrypt.compare(password, hashedPassword);

    if (!match) {
      throw new AuthenticationError('Invalid email or password');
    }

    return id;
  },
};

module.exports = UsersService;
