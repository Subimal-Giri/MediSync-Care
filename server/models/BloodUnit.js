const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');
const { BLOOD_UNIT_STATUSES } = require('../constants/donationStatuses');
const generateId = require('../utils/generateId');

const bloodUnitSchema = new mongoose.Schema(
  {
    unitId: { type: String, unique: true, default: () => generateId('BU') },
    donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation', required: true },
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true, index: true },
    collectionDate: { type: Date, required: true },
    // Whole blood is typically stored ~35-42 days; default kept conservative.
    expiryDate: { type: Date, required: true, index: true },
    status: { type: String, enum: BLOOD_UNIT_STATUSES, default: 'AVAILABLE', index: true },
    storageLocation: { type: String, default: 'Main Blood Bank' },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

bloodUnitSchema.index({ hospital: 1, bloodGroup: 1, status: 1 });

module.exports = mongoose.model('BloodUnit', bloodUnitSchema);
