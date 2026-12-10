const mongoose = require('mongoose');
const { BED_REQUEST_STATUSES, URGENCY_LEVELS } = require('../constants/requestStatuses');
const { BED_TYPES } = require('../constants/bedStatuses');

const bedRequestSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bedType: { type: String, enum: BED_TYPES, required: true },
    urgency: { type: String, enum: URGENCY_LEVELS, default: 'MEDIUM' },
    reason: { type: String, required: true, trim: true },
    requiredFrom: { type: Date, required: true },
    status: { type: String, enum: BED_REQUEST_STATUSES, default: 'PENDING', index: true },
    allocatedBed: { type: mongoose.Schema.Types.ObjectId, ref: 'Bed', default: null },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    reviewNotes: { type: String },
    isEmergency: { type: Boolean, default: false },
    blockchainTransaction: { type: mongoose.Schema.Types.ObjectId, ref: 'BlockchainTransaction', default: null },
  },
  { timestamps: true }
);

bedRequestSchema.index({ createdAt: -1 });

module.exports = mongoose.model('BedRequest', bedRequestSchema);
