const express = require('express');
const CategoriesController = require('../controllers/categoriesController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { createCategorySchema, updateCategorySchema } = require('../validators/categoriesValidator');

const router = express.Router();

// PUBLIC
router.get('/', CategoriesController.getAll);
router.get('/:id', CategoriesController.getById);

// PROTECTED
router.post('/', authMiddleware, validate(createCategorySchema), CategoriesController.create);
router.put('/:id', authMiddleware, validate(updateCategorySchema), CategoriesController.update);
router.delete('/:id', authMiddleware, CategoriesController.delete);

module.exports = router;
