const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');
const config = require('../config/env');

function notFoundMiddleware(req, res, next) {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
function errorMiddleware(err, req, res, next) {
  let error = err;

  if (error.name === 'ValidationError') {
    error = ApiError.badRequest('Validation failed', error.errors);
  } else if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0] || 'field';
    error = ApiError.conflict(`Duplicate value for ${field}`);
  } else if (error.name === 'CastError') {
    error = ApiError.badRequest(`Invalid ${error.path}: ${error.value}`);
  } else if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    error = ApiError.unauthorized('Invalid or expired token');
  } else if (!(error instanceof ApiError)) {
    logger.error(err.stack || err.message);
    error = ApiError.internal(config.nodeEnv === 'production' ? 'Something went wrong' : err.message);
  }

  res.status(error.statusCode).json({
    success: false,
    message: error.message,
    details: error.details || undefined,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
  });
}

module.exports = { notFoundMiddleware, errorMiddleware };
