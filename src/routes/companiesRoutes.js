const express = require('express');
const CompaniesController = require('../controllers/companiesController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { createCompanySchema, updateCompanySchema } = require('../validators/companiesValidator');

const router = express.Router();

// PUBLIC
router.get('/', CompaniesController.getAll);
router.get('/:id', CompaniesController.getById);

// PROTECTED
router.post('/', authMiddleware, validate(createCompanySchema), CompaniesController.create);
router.put('/:id', authMiddleware, validate(updateCompanySchema), CompaniesController.update);
router.delete('/:id', authMiddleware, CompaniesController.delete);

module.exports = router;
