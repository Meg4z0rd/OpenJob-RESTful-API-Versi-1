const { ClientError } = require('../utils/errors');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  // Joi validation error (direct, not through middleware)
  if (err.isJoi) {
    return res.status(400).json({
      status: 'failed',
      message: err.details.map((d) => d.message).join('; '),
    });
  }

  // Multer errors
  if (err.name === 'MulterError') {
    return res.status(400).json({
      status: 'failed',
      message: err.message,
    });
  }

  // PostgreSQL unique violation
  if (err.code === '23505') {
    return res.status(400).json({
      status: 'failed',
      message: 'Data already exists (unique constraint violation)',
    });
  }

  // PostgreSQL foreign key violation
  if (err.code === '23503') {
    return res.status(400).json({
      status: 'failed',
      message: 'Referenced data not found (foreign key violation)',
    });
  }

  console.error('Unexpected error:', err);
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
};

module.exports = errorHandler;
