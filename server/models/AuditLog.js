const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema(
  {
    eventType: { type: String, required: true, index: true },
    entityType: { type: String, required: true },
    entityId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
    performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    // Only non-identifying, non-PII summary fields ever go here - see docs/blockchain/BLOCKCHAIN_DESIGN.md.
    summary: { type: mongoose.Schema.Types.Mixed, default: {} },
    blockchainTransaction: { type: mongoose.Schema.Types.ObjectId, ref: 'BlockchainTransaction', default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AuditLog', auditLogSchema);
