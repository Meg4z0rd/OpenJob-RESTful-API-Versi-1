const express = require('express');
const BookmarksController = require('../controllers/bookmarksController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// ALL PROTECTED
router.use(authMiddleware);

// GET /bookmarks — get all bookmarks for logged-in user
router.get('/', BookmarksController.getByUser);

module.exports = router;
