const Hospital = require('../models/Hospital');
const logger = require('../utils/logger');

// Sample hospitals around Mumbai for local demo/testing.
const SAMPLE_HOSPITALS = [
  { name: 'City Central Hospital', city: 'Mumbai', address: 'Marine Lines, Mumbai', coordinates: [72.8258, 18.9432], verified: true },
  { name: 'Sunrise Multispecialty Hospital', city: 'Mumbai', address: 'Andheri East, Mumbai', coordinates: [72.8697, 19.1197], verified: true },
  { name: 'Lakeside General Hospital', city: 'Mumbai', address: 'Powai, Mumbai', coordinates: [72.9051, 19.1176], verified: true },
];

async function seedHospitals(createdBy) {
  const count = await Hospital.countDocuments();
  if (count > 0) {
    logger.info('[seed] Hospitals already exist, skipping');
    return Hospital.find();
  }
  const hospitals = await Hospital.insertMany(
    SAMPLE_HOSPITALS.map((h) => ({
      name: h.name,
      city: h.city,
      address: h.address,
      verified: h.verified,
      location: { type: 'Point', coordinates: h.coordinates },
      createdBy,
    }))
  );
  logger.info(`[seed] Created ${hospitals.length} sample hospitals`);
  return hospitals;
}

module.exports = seedHospitals;
