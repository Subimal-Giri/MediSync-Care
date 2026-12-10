// Minimal structured logger. Swap for pino/winston in a larger deployment;
// the call sites (logger.info/warn/error) won't need to change.
const level = (msg) => new Date().toISOString();

module.exports = {
  info: (msg) => console.log(`[INFO ${level()}] ${msg}`),
  warn: (msg) => console.warn(`[WARN ${level()}] ${msg}`),
  error: (msg) => console.error(`[ERROR ${level()}] ${msg}`),
};
