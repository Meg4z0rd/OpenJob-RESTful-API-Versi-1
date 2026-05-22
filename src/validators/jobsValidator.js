const Joi = require('joi');

const createJobSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().allow('', null).optional(),
  company_id: Joi.string().required(),
  category_id: Joi.string().allow('', null).optional(),
  location: Joi.string().allow('', null).optional(),
  salary_range: Joi.string().allow('', null).optional(),
  job_type: Joi.string().valid('full-time', 'part-time', 'contract', 'internship', 'freelance').optional(),
  deadline: Joi.date().iso().allow(null).optional(),
});

const updateJobSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  description: Joi.string().allow('', null).optional(),
  company_id: Joi.string().optional(),
  category_id: Joi.string().allow('', null).optional(),
  location: Joi.string().allow('', null).optional(),
  salary_range: Joi.string().allow('', null).optional(),
  job_type: Joi.string().valid('full-time', 'part-time', 'contract', 'internship', 'freelance').optional(),
  deadline: Joi.date().iso().allow(null).optional(),
});

module.exports = { createJobSchema, updateJobSchema };
