// Re-exported standalone for routers that want a scoped 404 (e.g. /api/v1/*).
module.exports = require('./errorMiddleware').notFoundMiddleware;
