const ReceiverProfile = require('../../models/ReceiverProfile');

async function upsertProfile(userId, payload) {
  const { longitude, latitude, ...rest } = payload;
  const update = { ...rest };
  if (longitude !== undefined && latitude !== undefined) {
    update.location = { type: 'Point', coordinates: [longitude, latitude] };
  }
  return ReceiverProfile.findOneAndUpdate({ user: userId }, update, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
}

async function getProfile(userId) {
  return ReceiverProfile.findOne({ user: userId });
}

module.exports = { upsertProfile, getProfile };
