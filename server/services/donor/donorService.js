const DonorProfile = require('../../models/DonorProfile');

async function upsertProfile(userId, payload) {
  const { longitude, latitude, ...rest } = payload;
  const update = { ...rest };
  if (longitude !== undefined && latitude !== undefined) {
    update.location = { type: 'Point', coordinates: [longitude, latitude] };
  }
  return DonorProfile.findOneAndUpdate({ user: userId }, update, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
}

async function getProfile(userId) {
  return DonorProfile.findOne({ user: userId });
}

async function findEligibleDonors({ bloodGroup, origin, maxDistanceKm = 25 }) {
  const filter = { bloodGroup, availabilityStatus: true };
  if (origin) {
    filter.location = {
      $near: { $geometry: { type: 'Point', coordinates: origin }, $maxDistance: maxDistanceKm * 1000 },
    };
  }
  return DonorProfile.find(filter).populate('user', 'name phone email');
}

module.exports = { upsertProfile, getProfile, findEligibleDonors };
