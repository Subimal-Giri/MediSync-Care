// Strips keys starting with "$" or containing "." from req.body/query/params
// to defend against MongoDB operator injection, without the extra
// dependency of express-mongo-sanitize (kept dependency-light on purpose).
function stripDangerousKeys(obj) {
  if (Array.isArray(obj)) return obj.forEach(stripDangerousKeys);
  if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach((key) => {
      if (key.startsWith('$') || key.includes('.')) {
        delete obj[key];
      } else {
        stripDangerousKeys(obj[key]);
      }
    });
  }
}

function sanitizeMiddleware(req, res, next) {
  stripDangerousKeys(req.body);
  stripDangerousKeys(req.query);
  stripDangerousKeys(req.params);
  next();
}

module.exports = sanitizeMiddleware;
