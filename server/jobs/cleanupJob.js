const cron = require('node-cron');
const RefreshToken = require('../models/RefreshToken');
const logger = require('../utils/logger');

// Runs daily: purge revoked/expired refresh tokens (Mongo TTL index also
// handles expiry, this additionally sweeps revoked-but-not-yet-expired rows).
function scheduleCleanupJob() {
  cron.schedule('30 3 * * *', async () => {
    try {
      const result = await RefreshToken.deleteMany({ revoked: true });
      logger.info(`[job:cleanup] Removed ${result.deletedCount} revoked refresh token(s)`);
    } catch (err) {
      logger.error(`[job:cleanup] failed: ${err.message}`);
    }
  });
}

module.exports = scheduleCleanupJob;
