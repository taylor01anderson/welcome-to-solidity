const { ethers } = require('hardhat');

// This script retrieves the result from the WelcomeToSolidity contract and logs it to the console.
// Make sure to replace the contract address with the actual deployed address of your contract.

async function main() {
  const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
  const welcomeToSolidity = await ethers.getContractAt(
    'WelcomeToSolidity',
    contractAddress
  );
  const result = await welcomeToSolidity.getResult();
  console.log('Result from contract:', result.toString());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
