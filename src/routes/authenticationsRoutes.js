const express = require('express');
const AuthenticationsController = require('../controllers/authenticationsController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { loginSchema, refreshTokenSchema, deleteAuthSchema } = require('../validators/authenticationsValidator');

const router = express.Router();

// PUBLIC
router.post('/', validate(loginSchema), AuthenticationsController.login);
router.put('/', validate(refreshTokenSchema), AuthenticationsController.refreshToken);

// PROTECTED
router.delete('/', authMiddleware, validate(deleteAuthSchema), AuthenticationsController.logout);

module.exports = router;
