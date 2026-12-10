const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const receiverProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS },
    emergencyContact: { name: String, phone: String, relation: String },
    address: { type: String },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number] },
    },
  },
  { timestamps: true }
);

receiverProfileSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('ReceiverProfile', receiverProfileSchema);
