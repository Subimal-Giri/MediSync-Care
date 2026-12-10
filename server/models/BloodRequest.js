const mongoose = require('mongoose');
const { BLOOD_GROUPS } = require('../constants/bloodGroups');
const { BLOOD_REQUEST_STATUSES, URGENCY_LEVELS } = require('../constants/requestStatuses');

const bloodRequestSchema = new mongoose.Schema(
  {
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    bloodGroup: { type: String, enum: BLOOD_GROUPS, required: true },
    unitsRequired: { type: Number, required: true, min: 1 },
    unitsAllocated: { type: Number, default: 0 },
    urgency: { type: String, enum: URGENCY_LEVELS, default: 'MEDIUM' },
    reason: { type: String, required: true },
    requiredDate: { type: Date, required: true },
    doctorReference: { type: String },
    emergencyContact: { name: String, phone: String },
    status: { type: String, enum: BLOOD_REQUEST_STATUSES, default: 'PENDING', index: true },
    allocatedUnits: [{ type: mongoose.Schema.Types.ObjectId, ref: 'BloodUnit' }],
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    fulfilledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    blockchainTransaction: { type: mongoose.Schema.Types.ObjectId, ref: 'BlockchainTransaction', default: null },
  },
  { timestamps: true }
);

bloodRequestSchema.index({ createdAt: -1 });

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);
