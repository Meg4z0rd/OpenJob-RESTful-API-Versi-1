const express = require('express');
const UsersController = require('../controllers/usersController');
const validate = require('../middleware/validationMiddleware');
const { registerUserSchema } = require('../validators/usersValidator');

const router = express.Router();

// PUBLIC
router.post('/', validate(registerUserSchema), UsersController.register);
router.get('/:id', UsersController.getUserById);

module.exports = router;
