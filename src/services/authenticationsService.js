const pool = require('../config/database');
const { InvariantError, NotFoundError } = require('../utils/errors');

const AuthenticationsService = {
  async addRefreshToken(token) {
    const query = {
      text: 'INSERT INTO authentications (token) VALUES ($1)',
      values: [token],
    };

    await pool.query(query);
  },

  async verifyRefreshToken(token) {
    const query = {
      text: 'SELECT token FROM authentications WHERE token = $1',
      values: [token],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError('Refresh token is not valid');
    }
  },

  async deleteRefreshToken(token) {
    const query = {
      text: 'DELETE FROM authentications WHERE token = $1',
      values: [token],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new InvariantError('Refresh token not found in database');
    }
  },
};

module.exports = AuthenticationsService;
