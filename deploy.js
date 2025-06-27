const hre = require("hardhat");

async function main() {
  const MASTER_COPY = "0xYourMasterCopyAddressHere"; // Replace with actual address

  const Proxy = await hre.ethers.getContractFactory("Proxy");
  const proxy = await Proxy.deploy(MASTER_COPY);
  await proxy.deployed();

  console.log(`Proxy deployed to: ${proxy.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
