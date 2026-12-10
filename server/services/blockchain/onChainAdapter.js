// Optional adapter used only when BLOCKCHAIN_MODE=onchain. Requires `ethers`
// (not installed by default - see /blockchain/package.json) and a deployed
// ResourceAudit contract (see /blockchain/contracts/ResourceAudit.sol).
// Kept isolated here so the core app has zero hard dependency on ethers.
const blockchainConfig = require('../../config/blockchain');

async function submit(blockHash /* , eventType */) {
  // eslint-disable-next-line global-require
  const { ethers } = require('ethers');
  const abi = ['function recordEvent(bytes32 hash) public', 'event EventRecorded(bytes32 hash, address sender, uint256 timestamp)'];

  const provider = new ethers.JsonRpcProvider(blockchainConfig.rpcUrl);
  const wallet = new ethers.Wallet(process.env.BLOCKCHAIN_PRIVATE_KEY, provider);
  const contract = new ethers.Contract(blockchainConfig.contractAddress, abi, wallet);

  const tx = await contract.recordEvent('0x' + blockHash);
  const receipt = await tx.wait();
  return receipt.hash;
}

module.exports = { submit };
