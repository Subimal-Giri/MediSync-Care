const ApiError = require('../utils/ApiError');

// validate(schema) - Zod schema validates req.body and replaces it with the
// parsed (and therefore type-coerced/trimmed) result.
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details = result.error.flatten();
      return next(ApiError.badRequest('Validation failed', details));
    }
    req.body = result.data;
    next();
  };
}

module.exports = validate;
