const mongoose = require('mongoose');
const { BED_TYPES, BED_STATUSES } = require('../constants/bedStatuses');

const bedSchema = new mongoose.Schema(
  {
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bedNumber: { type: String, required: true, trim: true },
    bedType: { type: String, enum: BED_TYPES, required: true, index: true },
    status: { type: String, enum: BED_STATUSES, default: 'AVAILABLE', index: true },
    floor: { type: String },
    ward: { type: String },
    dailyRate: { type: Number, default: 0 },
    currentPatient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    lastStatusChange: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

bedSchema.index({ hospital: 1, bedNumber: 1 }, { unique: true });

module.exports = mongoose.model('Bed', bedSchema);
