/**
 * Integration test for the hash-chain: verifies that a sequence of recorded
 * events forms a verifiable chain, and that tampering with one record breaks
 * verification for everything after it.
 */
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;
let blockchainService;
let BlockchainTransaction;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  blockchainService = require('../../server/services/blockchain/blockchainService');
  BlockchainTransaction = require('../../server/models/BlockchainTransaction');
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

test('a sequence of recorded events verifies as an intact chain', async () => {
  await blockchainService.recordEvent('DONATION_CREATED', { donationId: 'abc' });
  await blockchainService.recordEvent('DONATION_APPROVED', { donationId: 'abc', unitId: 'BU-1' });
  await blockchainService.recordEvent('BLOOD_REQUEST_CREATED', { requestId: 'req-1' });

  const result = await blockchainService.verifyChain();
  expect(result.valid).toBe(true);
  expect(result.length).toBe(3);
});

test('tampering with a stored block is detected by verifyChain', async () => {
  const [first] = await BlockchainTransaction.find().sort({ createdAt: 1 }).limit(1);
  await BlockchainTransaction.updateOne({ _id: first._id }, { dataHash: 'tampered'.repeat(8) });

  const result = await blockchainService.verifyChain();
  expect(result.valid).toBe(false);
});
