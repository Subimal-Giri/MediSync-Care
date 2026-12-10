const mongoose = require('mongoose');

// Represents one entry in the hash-chain. Never stores patient/donor PII -
// only a SHA-256 hash of the event payload, so the chain is verifiable
// without becoming a second, un-erasable copy of medical data.
const blockchainTransactionSchema = new mongoose.Schema(
  {
    eventId: { type: String, required: true, unique: true },
    eventType: { type: String, required: true, index: true },
    dataHash: { type: String, required: true }, // SHA-256 of canonicalized event payload
    previousHash: { type: String, required: true }, // chains this block to the last one
    blockHash: { type: String, required: true, unique: true }, // hash(previousHash + dataHash + eventId + timestamp)
    onChainTxHash: { type: String, default: null }, // populated only when blockchain.mode === 'onchain'
    network: { type: String, default: 'simulated' },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BlockchainTransaction', blockchainTransactionSchema);
