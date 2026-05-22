const Joi = require('joi');

const createCompanySchema = Joi.object({
  name: Joi.string().min(1).max(200).required(),
  location: Joi.string().required(),
  description: Joi.string().allow('', null).optional(),
  logo_url: Joi.string().uri().allow('', null).optional(),
});

const updateCompanySchema = Joi.object({
  name: Joi.string().min(1).max(200).optional(),
  location: Joi.string().optional(),
  description: Joi.string().allow('', null).optional(),
  logo_url: Joi.string().uri().allow('', null).optional(),
});

module.exports = { createCompanySchema, updateCompanySchema };
