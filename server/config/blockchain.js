// Thin wrapper so the rest of the app never cares whether the blockchain
// layer is "simulated" (default, zero external dependencies) or "onchain"
// (a real contract deployed via /blockchain using ethers.js + Hardhat).
const config = require('./env');

module.exports = {
  mode: config.blockchain.mode,
  rpcUrl: config.blockchain.rpcUrl,
  contractAddress: config.blockchain.contractAddress,
  isOnChain: config.blockchain.mode === 'onchain' && Boolean(config.blockchain.rpcUrl),
};
