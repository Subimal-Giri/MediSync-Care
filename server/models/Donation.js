const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');
const { DONATION_STATUSES } = require('../constants/donationStatuses');

// This model intentionally stores a *preliminary screening* only.
// The system never decides medical fitness to donate - see screeningAnswers
// below - final eligibility is always a human (Blood Staff / medical
// professional) decision recorded in eligibilityStatus + staffNotes.
const donationSchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true },
    donationDate: { type: Date, required: true },
    donationType: { type: String, enum: ['WHOLE_BLOOD', 'PLASMA', 'PLATELETS'], default: 'WHOLE_BLOOD' },

    // Preliminary self-reported screening (system just collects this).
    screeningAnswers: {
      recentFever: { type: Boolean, default: false },
      recentSurgery: { type: Boolean, default: false },
      takingMedication: { type: Boolean, default: false },
      recentTattooOrPiercing: { type: Boolean, default: false },
      chronicCondition: { type: Boolean, default: false },
      weightKg: { type: Number },
      hemoglobinLevel: { type: Number },
    },
    declarationConfirmed: { type: Boolean, required: true },

    screeningStatus: { type: String, enum: ['PENDING', 'FLAGGED', 'CLEARED'], default: 'PENDING' },
    // Final decision - always made by a human, never auto-computed.
    eligibilityStatus: { type: String, enum: ['PENDING', 'ELIGIBLE', 'INELIGIBLE'], default: 'PENDING' },
    verificationStatus: { type: String, enum: DONATION_STATUSES, default: 'PENDING', index: true },

    bloodUnit: { type: mongoose.Schema.Types.ObjectId, ref: 'BloodUnit', default: null },
    staffNotes: { type: String },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    blockchainTransaction: { type: mongoose.Schema.Types.ObjectId, ref: 'BlockchainTransaction', default: null },
  },
  { timestamps: true }
);

donationSchema.index({ donor: 1, createdAt: -1 });
donationSchema.index({ hospital: 1, verificationStatus: 1 });

module.exports = mongoose.model('Donation', donationSchema);
