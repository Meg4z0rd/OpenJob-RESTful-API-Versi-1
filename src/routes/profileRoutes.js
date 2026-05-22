const express = require('express');
const ProfileController = require('../controllers/profileController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// ALL PROTECTED
router.use(authMiddleware);

router.get('/', ProfileController.getProfile);
router.get('/applications', ProfileController.getMyApplications);
router.get('/bookmarks', ProfileController.getMyBookmarks);

module.exports = router;
