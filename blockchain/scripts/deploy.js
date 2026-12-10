const hre = require('hardhat');

async function main() {
  const ResourceAudit = await hre.ethers.getContractFactory('ResourceAudit');
  const contract = await ResourceAudit.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  // eslint-disable-next-line no-console
  console.log(`ResourceAudit deployed to: ${address}`);
  // eslint-disable-next-line no-console
  console.log('Set this as BLOCKCHAIN_CONTRACT_ADDRESS in server/.env, along with');
  console.log('BLOCKCHAIN_RPC_URL, BLOCKCHAIN_PRIVATE_KEY and BLOCKCHAIN_MODE=onchain');
  console.log('to have the backend submit hash-chain blocks on-chain.');
}

main().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exitCode = 1;
});
