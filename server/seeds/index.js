require('dotenv').config();
const connectDB = require('../config/db');
const mongoose = require('mongoose');
const seedAdmin = require('./adminSeeder');
const seedHospitals = require('./hospitalSeeder');
const seedBeds = require('./bedSeeder');
const seedBloodInventory = require('./bloodSeeder');
const logger = require('../utils/logger');

(async () => {
  await connectDB();
  const { admin } = await seedAdmin();
  const hospitals = await seedHospitals(admin._id);
  await seedBeds(hospitals);
  await seedBloodInventory(hospitals);
  logger.info('[seed] Done.');
  await mongoose.disconnect();
  process.exit(0);
})().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
