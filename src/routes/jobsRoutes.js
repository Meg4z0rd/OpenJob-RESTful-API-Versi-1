const express = require('express');
const JobsController = require('../controllers/jobsController');
const BookmarksController = require('../controllers/bookmarksController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { createJobSchema, updateJobSchema } = require('../validators/jobsValidator');

const router = express.Router();

// PUBLIC — Jobs (specific paths MUST come before /:id)
router.get('/', JobsController.getAll);
router.get('/company/:companyId', JobsController.getByCompany);
router.get('/category/:categoryId', JobsController.getByCategory);
router.get('/:id', JobsController.getById);

// PROTECTED — Jobs
router.post('/', authMiddleware, validate(createJobSchema), JobsController.create);
router.put('/:id', authMiddleware, validate(updateJobSchema), JobsController.update);
router.delete('/:id', authMiddleware, JobsController.delete);

// PROTECTED — Bookmarks (nested under /jobs)
router.post('/:jobId/bookmark', authMiddleware, BookmarksController.create);
router.get('/:jobId/bookmark/:id', authMiddleware, BookmarksController.getById);
router.delete('/:jobId/bookmark', authMiddleware, BookmarksController.delete);

module.exports = router;
