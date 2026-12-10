const ApiError = require('../utils/ApiError');
const { PERMISSIONS } = require('../constants/permissions');

function permissionMiddleware(permissionKey) {
  const allowedRoles = PERMISSIONS[permissionKey];
  if (!allowedRoles) {
    throw new Error(`Unknown permission key: ${permissionKey}`);
  }
  return (req, res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden('Insufficient permissions'));
    }
    next();
  };
}

module.exports = permissionMiddleware;
