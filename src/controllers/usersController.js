const UsersService = require('../services/usersService');

const UsersController = {
  async register(req, res, next) {
    try {
      const { name, email, password, role, phone, bio } = req.body;
      const userId = await UsersService.addUser({ name, email, password, role, phone, bio });

      return res.status(201).json({
        status: 'success',
        message: 'User registered successfully',
        data: { id: userId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const user = await UsersService.getUserById(id);

      return res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = UsersController;
