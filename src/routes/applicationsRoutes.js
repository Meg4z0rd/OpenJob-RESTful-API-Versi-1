const express = require('express');
const ApplicationsController = require('../controllers/applicationsController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { applicationSchema, updateApplicationSchema } = require('../validators/applicationsValidator');

const router = express.Router();

// ALL PROTECTED
router.use(authMiddleware);

router.post('/', validate(applicationSchema), ApplicationsController.create);
router.get('/', ApplicationsController.getAll);
router.get('/user/:userId', ApplicationsController.getByUser);
router.get('/job/:jobId', ApplicationsController.getByJob);
router.get('/:id', ApplicationsController.getById);
router.put('/:id', validate(updateApplicationSchema), ApplicationsController.updateStatus);
router.delete('/:id', ApplicationsController.delete);

module.exports = router;
