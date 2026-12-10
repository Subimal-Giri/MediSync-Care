require('@nomicfoundation/hardhat-toolbox');
require('dotenv').config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: '0.8.24',
    settings: { optimizer: { enabled: true, runs: 200 } },
  },
  networks: {
    hardhat: {},
    localhost: { url: 'http://127.0.0.1:8545' },
    // Add a testnet/mainnet entry here and set BLOCKCHAIN_RPC_URL /
    // BLOCKCHAIN_PRIVATE_KEY in server/.env if you want the backend's
    // onChainAdapter to actually submit transactions (BLOCKCHAIN_MODE=onchain).
    sepolia: {
      url: process.env.BLOCKCHAIN_RPC_URL || '',
      accounts: process.env.BLOCKCHAIN_PRIVATE_KEY ? [process.env.BLOCKCHAIN_PRIVATE_KEY] : [],
    },
  },
};
