const { InvariantError } = require('../utils/errors');

/**
 * Generic Joi validation middleware factory.
 * @param {Object} schema - Joi schema object
 * @param {string} [property='body'] - Request property to validate ('body', 'params', 'query')
 * @returns {Function} Express middleware
 */
const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], { abortEarly: false, allowUnknown: true });

    if (error) {
      const message = error.details.map((detail) => detail.message).join('; ');
      return next(new InvariantError(message));
    }

    // Replace with validated/sanitized values
    req[property] = value;
    next();
  };
};

module.exports = validate;
