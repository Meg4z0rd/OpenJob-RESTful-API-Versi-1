const Joi = require('joi');

const applicationSchema = Joi.object({
  job_id: Joi.string().required(),
  cover_letter: Joi.string().allow('', null).optional(),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid('pending', 'reviewed', 'accepted', 'rejected').required(),
});

module.exports = { applicationSchema, updateApplicationSchema };
