const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');

// Denormalized per-hospital, per-blood-group stock counter kept in sync by
// bloodInventoryService whenever a BloodUnit changes status. Reads for
// availability/search hit this collection instead of aggregating BloodUnit
// on every request.
const bloodInventorySchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true },
    unitsAvailable: { type: Number, default: 0, min: 0 },
    unitsReserved: { type: Number, default: 0, min: 0 },
    minimumThreshold: { type: Number, default: 10 },
  },
  { timestamps: true }
);

bloodInventorySchema.index({ hospital: 1, bloodGroup: 1 }, { unique: true });

module.exports = mongoose.model('BloodInventory', bloodInventorySchema);
