const BloodInventory = require('../models/BloodInventory');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');
const logger = require('../utils/logger');

async function seedBloodInventory(hospitals) {
  const count = await BloodInventory.countDocuments();
  if (count > 0) {
    logger.info('[seed] Blood inventory already exists, skipping');
    return;
  }
  const rows = [];
  for (const hospital of hospitals) {
    BLOOD_GROUPS.forEach((bloodGroup) => {
      rows.push({
        hospital: hospital._id,
        bloodGroup,
        unitsAvailable: Math.floor(Math.random() * 40),
        minimumThreshold: 10,
      });
    });
  }
  await BloodInventory.insertMany(rows);
  logger.info(`[seed] Seeded blood inventory rows for ${hospitals.length} hospital(s)`);
}

module.exports = seedBloodInventory;
