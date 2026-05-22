const Joi = require('joi');

const registerUserSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin').default('user').optional(),
  phone: Joi.string().allow('', null).optional(),
  bio: Joi.string().allow('', null).optional(),
});

module.exports = { registerUserSchema };
