const Bed = require('../models/Bed');
const { BED_TYPES } = require('../constants/bedStatuses');
const logger = require('../utils/logger');

async function seedBeds(hospitals) {
  const count = await Bed.countDocuments();
  if (count > 0) {
    logger.info('[seed] Beds already exist, skipping');
    return;
  }
  const beds = [];
  for (const hospital of hospitals) {
    BED_TYPES.forEach((bedType, typeIdx) => {
      const numBeds = bedType === 'ICU' || bedType === 'NICU' ? 5 : 10;
      for (let i = 1; i <= numBeds; i += 1) {
        beds.push({
          hospital: hospital._id,
          bedNumber: `${bedType.slice(0, 3)}-${typeIdx}${i}`,
          bedType,
          status: Math.random() > 0.3 ? 'AVAILABLE' : 'OCCUPIED',
        });
      }
    });
  }
  await Bed.insertMany(beds);
  logger.info(`[seed] Created ${beds.length} beds across ${hospitals.length} hospital(s)`);
}

module.exports = seedBeds;
