const http = require('http');
const app = require('./app');
const config = require('./config/env');
const connectDB = require('./config/db');
const initSocket = require('./sockets/socket');
const logger = require('./utils/logger');

const scheduleBloodExpiryJob = require('./jobs/bloodExpiryJob');
const scheduleLowStockAlertJob = require('./jobs/notificationJob');
const scheduleCleanupJob = require('./jobs/cleanupJob');
const scheduleReportJob = require('./jobs/reportJob');

async function start() {
  await connectDB();

  const httpServer = http.createServer(app);
  const io = initSocket(httpServer);
  app.set('io', io);

  scheduleBloodExpiryJob();
  scheduleLowStockAlertJob();
  scheduleCleanupJob();
  scheduleReportJob();

  httpServer.listen(config.port, () => {
    logger.info(`MediSync Care API listening on port ${config.port} [${config.nodeEnv}]`);
  });

  process.on('unhandledRejection', (err) => {
    logger.error(`Unhandled rejection: ${err.message}`);
    httpServer.close(() => process.exit(1));
  });
}

start();
