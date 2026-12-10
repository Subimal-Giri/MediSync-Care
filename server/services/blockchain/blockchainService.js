const BlockchainTransaction = require('../../models/BlockchainTransaction');
const generateId = require('../../utils/generateId');
const { hashPayload, sha256 } = require('./hashService');
const blockchainConfig = require('../../config/blockchain');
const logger = require('../../utils/logger');

const GENESIS_HASH = sha256('MEDISYNC_CARE_GENESIS_BLOCK');

/**
 * Records one audit event as a link in a SHA-256 hash chain.
 *
 * Design (see docs/blockchain/BLOCKCHAIN_DESIGN.md):
 *  - We NEVER put patient/donor personal data on-chain or in the chain
 *    payload. `summary` should only ever contain non-identifying fields
 *    (status, blood group, hospital id, timestamps, counts).
 *  - `dataHash`     = hash(summary)
 *  - `previousHash` = blockHash of the last transaction (or GENESIS_HASH)
 *  - `blockHash`    = hash(previousHash + dataHash + eventId + timestamp)
 *
 * This gives tamper-evidence identical in spirit to a blockchain: changing
 * any past record changes its blockHash, which breaks every subsequent
 * link. When BLOCKCHAIN_MODE=onchain and RPC/contract config is present,
 * the same blockHash is additionally submitted to the deployed
 * ResourceAudit smart contract (see /blockchain) via recordEvent(); the
 * resulting transaction hash is stored in onChainTxHash. With no chain
 * configured, the system runs fully on the simulated hash-chain, which is
 * enough to demonstrate and verify tamper-evidence end-to-end.
 */
async function recordEvent(eventType, summary = {}) {
  const eventId = generateId('EVT');
  const timestamp = new Date();

  const last = await BlockchainTransaction.findOne().sort({ createdAt: -1 });
  const previousHash = last ? last.blockHash : GENESIS_HASH;

  const dataHash = hashPayload(summary);
  const blockHash = sha256(`${previousHash}:${dataHash}:${eventId}:${timestamp.toISOString()}`);

  let onChainTxHash = null;
  if (blockchainConfig.isOnChain) {
    try {
      // eslint-disable-next-line global-require
      onChainTxHash = await require('./onChainAdapter').submit(blockHash, eventType);
    } catch (err) {
      logger.warn(`On-chain submission failed, falling back to simulated chain only: ${err.message}`);
    }
  }

  const tx = await BlockchainTransaction.create({
    eventId,
    eventType,
    dataHash,
    previousHash,
    blockHash,
    onChainTxHash,
    network: blockchainConfig.isOnChain ? 'onchain' : 'simulated',
    timestamp,
  });

  return tx;
}

/** Re-walks the whole chain and confirms every blockHash still matches. */
async function verifyChain() {
  const all = await BlockchainTransaction.find().sort({ createdAt: 1 });
  let expectedPrevious = GENESIS_HASH;

  for (const tx of all) {
    const recomputed = sha256(`${expectedPrevious}:${tx.dataHash}:${tx.eventId}:${tx.timestamp.toISOString()}`);
    if (tx.previousHash !== expectedPrevious || recomputed !== tx.blockHash) {
      return { valid: false, brokenAt: tx.eventId };
    }
    expectedPrevious = tx.blockHash;
  }
  return { valid: true, length: all.length };
}

module.exports = { recordEvent, verifyChain };
