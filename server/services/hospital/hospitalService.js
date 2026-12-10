const Hospital = require('../../models/Hospital');

async function createHospital(payload, createdBy) {
  const { longitude, latitude, ...rest } = payload;
  return Hospital.create({
    ...rest,
    location: { type: 'Point', coordinates: [longitude, latitude] },
    createdBy,
  });
}

async function findNearby({ longitude, latitude, maxDistanceKm = 25, limit = 20 }) {
  return Hospital.find({
    isActive: true,
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates: [longitude, latitude] },
        $maxDistance: maxDistanceKm * 1000,
      },
    },
  }).limit(limit);
}

function haversineKm([lng1, lat1], [lng2, lat2]) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

module.exports = { createHospital, findNearby, haversineKm };
