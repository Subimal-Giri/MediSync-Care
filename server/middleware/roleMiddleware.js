const ApiError = require('../utils/ApiError');

// roleMiddleware('ADMIN', 'BLOOD_STAFF') - allow only listed roles.
function roleMiddleware(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden('You do not have permission to perform this action'));
    }
    next();
  };
}

module.exports = roleMiddleware;
