const express = require('express');
const DocumentsController = require('../controllers/documentsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// PUBLIC
router.get('/', DocumentsController.getAll);
router.get('/:id', DocumentsController.getById);

// PROTECTED
router.post('/', authMiddleware, DocumentsController.uploadMiddleware, DocumentsController.create);
router.delete('/:id', authMiddleware, DocumentsController.delete);

module.exports = router;
