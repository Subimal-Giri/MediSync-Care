const cron = require('node-cron');
const { expireOverdueUnits } = require('../services/blood/bloodUnitService');
const logger = require('../utils/logger');

// Runs every hour: check blood expiry -> mark expired units -> update inventory.
function scheduleBloodExpiryJob() {
  cron.schedule('0 * * * *', async () => {
    try {
      const count = await expireOverdueUnits();
      if (count > 0) logger.info(`[job:bloodExpiry] Marked ${count} blood unit(s) as EXPIRED`);
    } catch (err) {
      logger.error(`[job:bloodExpiry] failed: ${err.message}`);
    }
  });
}

module.exports = scheduleBloodExpiryJob;
