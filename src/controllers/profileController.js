const UsersService = require('../services/usersService');
const ApplicationsService = require('../services/applicationsService');
const BookmarksService = require('../services/bookmarksService');

const ProfileController = {
  async getProfile(req, res, next) {
    try {
      const userId = req.userId;
      const user = await UsersService.getUserById(userId);

      return res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      return next(error);
    }
  },

  async getMyApplications(req, res, next) {
    try {
      const userId = req.userId;
      const applications = await ApplicationsService.getApplicationsByUser(userId);

      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getMyBookmarks(req, res, next) {
    try {
      const userId = req.userId;
      const bookmarks = await BookmarksService.getBookmarksByUser(userId);

      return res.status(200).json({
        status: 'success',
        data: { bookmarks },
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = ProfileController;
