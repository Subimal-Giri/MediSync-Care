const cron = require('node-cron');
const { getLowStock } = require('../services/blood/bloodInventoryService');
const notificationService = require('../services/notification/notificationService');
const User = require('../models/User');
const { ROLES } = require('../constants/roles');
const logger = require('../utils/logger');

// Runs daily: check low blood stock -> generate alerts -> notify Blood Staff.
function scheduleLowStockAlertJob() {
  cron.schedule('0 8 * * *', async () => {
    try {
      const lowStock = await getLowStock();
      if (lowStock.length === 0) return;

      const staff = await User.find({ role: ROLES.BLOOD_STAFF, isActive: true });
      for (const item of lowStock) {
        // eslint-disable-next-line no-await-in-loop
        await Promise.all(
          staff.map((s) =>
            notificationService.notifyUser(s._id, {
              type: 'BLOOD_STOCK_ALERT',
              title: 'Blood stock alert',
              message: `${item.bloodGroup} inventory at ${item.hospital?.name || 'a hospital'} is below the minimum stock level (${item.unitsAvailable} units).`,
            })
          )
        );
      }
      logger.info(`[job:lowStockAlert] Sent alerts for ${lowStock.length} low-stock item(s)`);
    } catch (err) {
      logger.error(`[job:lowStockAlert] failed: ${err.message}`);
    }
  });
}

module.exports = scheduleLowStockAlertJob;
