const UsersService = require('../services/usersService');
const AuthenticationsService = require('../services/authenticationsService');
const TokenManager = require('../utils/tokenManager');
const { InvariantError } = require('../utils/errors');

const AuthenticationsController = {
  // POST /authentications — Login
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const id = await UsersService.verifyUserCredential(email, password);

      const accessToken = TokenManager.generateAccessToken({ id });
      const refreshToken = TokenManager.generateRefreshToken({ id });

      await AuthenticationsService.addRefreshToken(refreshToken);

      return res.status(200).json({
        status: 'success',
        message: 'Authentication successful',
        data: { accessToken, refreshToken },
      });
    } catch (error) {
      return next(error);
    }
  },

  // PUT /authentications — Refresh access token
  async refreshToken(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await AuthenticationsService.verifyRefreshToken(refreshToken);

      const { id } = TokenManager.verifyRefreshToken(refreshToken);
      const accessToken = TokenManager.generateAccessToken({ id });

      return res.status(200).json({
        status: 'success',
        message: 'Access token refreshed',
        data: { accessToken },
      });
    } catch (error) {
      return next(error);
    }
  },

  // DELETE /authentications — Logout
  async logout(req, res, next) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        throw new InvariantError('Refresh token is required');
      }

      await AuthenticationsService.deleteRefreshToken(refreshToken);

      return res.status(200).json({
        status: 'success',
        message: 'Refresh token deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = AuthenticationsController;
