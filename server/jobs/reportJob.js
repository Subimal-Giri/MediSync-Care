const cron = require('node-cron');
const reportService = require('../services/report/reportService');
const logger = require('../utils/logger');

// Runs nightly: warm/precompute the admin dashboard summary. In this scope
// reportService queries are cheap enough to compute on demand, but the hook
// is here so a larger deployment can cache the result (Redis, etc.) without
// touching the controller layer.
function scheduleReportJob() {
  cron.schedule('0 2 * * *', async () => {
    try {
      await reportService.dashboardSummary();
      logger.info('[job:report] Nightly dashboard summary refreshed');
    } catch (err) {
      logger.error(`[job:report] failed: ${err.message}`);
    }
  });
}

module.exports = scheduleReportJob;
