// Dev-only utility: funds a wallet with local test ETH on the Hardhat node
// (`npx hardhat node`) so it can pay gas while testing deposit/withdraw
// locally. Has no effect on Base Sepolia or any real network.
import { ethers } from "hardhat";

const RECIPIENT = process.env.FUND_RECIPIENT ?? "";

async function main() {
  if (!RECIPIENT) {
    throw new Error("Set FUND_RECIPIENT to the address you want to fund.");
  }

  const [funder] = await ethers.getSigners();
  const tx = await funder.sendTransaction({
    to: RECIPIENT,
    value: ethers.parseEther("100"),
  });
  await tx.wait();

  console.log(`Sent 100 local test ETH to ${RECIPIENT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
