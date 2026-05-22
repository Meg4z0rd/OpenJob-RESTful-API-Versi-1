const BookmarksService = require('../services/bookmarksService');

const BookmarksController = {
  async create(req, res, next) {
    try {
      const user_id = req.userId;
      const { jobId } = req.params;

      const bookmarkId = await BookmarksService.addBookmark({ user_id, job_id: jobId });

      return res.status(201).json({
        status: 'success',
        message: 'Job bookmarked successfully',
        data: { id: bookmarkId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getByUser(req, res, next) {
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

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const bookmark = await BookmarksService.getBookmarkById(id);

      return res.status(200).json({
        status: 'success',
        data: bookmark,
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const userId = req.userId;
      const { jobId } = req.params;

      await BookmarksService.deleteBookmarkByUserAndJob(userId, jobId);

      return res.status(200).json({
        status: 'success',
        message: 'Bookmark removed successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = BookmarksController;
