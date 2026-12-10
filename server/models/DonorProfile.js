const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

const donorProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true, index: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ['MALE', 'FEMALE', 'OTHER'], required: true },
    weight: { type: Number },
    lastDonationDate: { type: Date, default: null },
    totalDonations: { type: Number, default: 0 },
    address: { type: String },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number] },
    },
    availabilityStatus: { type: Boolean, default: true }, // false while temporarily ineligible
  },
  { timestamps: true }
);

donorProfileSchema.index({ location: '2dsphere' });

// A donor is generally advised to wait ~90 days between whole-blood donations.
donorProfileSchema.methods.nextEligibleDate = function nextEligibleDate() {
  if (!this.lastDonationDate) return new Date();
  const d = new Date(this.lastDonationDate);
  d.setDate(d.getDate() + 90);
  return d;
};

module.exports = mongoose.model('DonorProfile', donorProfileSchema);
