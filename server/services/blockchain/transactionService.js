const BlockchainTransaction = require('../../models/BlockchainTransaction');

async function getById(id) {
  return BlockchainTransaction.findById(id);
}

async function getByHash(blockHash) {
  return BlockchainTransaction.findOne({ blockHash });
}

async function list({ page, limit, skip }) {
  const [data, total] = await Promise.all([
    BlockchainTransaction.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    BlockchainTransaction.countDocuments(),
  ]);
  return { data, total };
}

module.exports = { getById, getByHash, list };
