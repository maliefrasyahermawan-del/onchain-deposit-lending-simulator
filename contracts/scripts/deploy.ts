import { ethers, network } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Network:", network.name);
  console.log("Deploying DepositToken with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Deployer balance:", ethers.formatEther(balance), "ETH");

  const DepositToken = await ethers.getContractFactory("DepositToken");
  const depositToken = await DepositToken.deploy();
  await depositToken.waitForDeployment();

  const address = await depositToken.getAddress();
  console.log("DepositToken (BDT) deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
