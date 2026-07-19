import { expect } from "chai";
import { ethers } from "hardhat";
import { loadFixture } from "@nomicfoundation/hardhat-network-helpers";

describe("DepositToken", () => {
  async function deployDepositTokenFixture() {
    const [owner, user] = await ethers.getSigners();
    const DepositToken = await ethers.getContractFactory("DepositToken");
    const depositToken = await DepositToken.deploy();
    return { depositToken, owner, user };
  }

  describe("Deployment", () => {
    it("sets the correct name and symbol", async () => {
      const { depositToken } = await loadFixture(deployDepositTokenFixture);
      expect(await depositToken.name()).to.equal("Bank Deposit Token");
      expect(await depositToken.symbol()).to.equal("BDT");
    });

    it("starts with zero total supply", async () => {
      const { depositToken } = await loadFixture(deployDepositTokenFixture);
      expect(await depositToken.totalSupply()).to.equal(0n);
    });
  });

  describe("deposit", () => {
    it("increases the caller's balance by the deposited amount", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const amount = ethers.parseEther("100");

      await depositToken.connect(user).deposit(amount);

      expect(await depositToken.balanceOf(user.address)).to.equal(amount);
    });

    it("increases total supply by the deposited amount", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const amount = ethers.parseEther("50");

      await depositToken.connect(user).deposit(amount);

      expect(await depositToken.totalSupply()).to.equal(amount);
    });

    it("emits a Deposit event with the correct user, amount, and timestamp", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const amount = ethers.parseEther("10");

      const tx = await depositToken.connect(user).deposit(amount);
      const receipt = await tx.wait();
      const block = await ethers.provider.getBlock(receipt!.blockNumber);

      await expect(tx)
        .to.emit(depositToken, "Deposit")
        .withArgs(user.address, amount, block!.timestamp);
    });

    it("reverts when depositing zero", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);

      await expect(depositToken.connect(user).deposit(0)).to.be.revertedWith(
        "DepositToken: amount must be greater than zero",
      );
    });
  });

  describe("withdraw", () => {
    it("decreases the caller's balance by the withdrawn amount", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const depositAmount = ethers.parseEther("100");
      const withdrawAmount = ethers.parseEther("40");

      await depositToken.connect(user).deposit(depositAmount);
      await depositToken.connect(user).withdraw(withdrawAmount);

      expect(await depositToken.balanceOf(user.address)).to.equal(
        depositAmount - withdrawAmount,
      );
    });

    it("decreases total supply by the withdrawn amount", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const depositAmount = ethers.parseEther("100");
      const withdrawAmount = ethers.parseEther("30");

      await depositToken.connect(user).deposit(depositAmount);
      await depositToken.connect(user).withdraw(withdrawAmount);

      expect(await depositToken.totalSupply()).to.equal(
        depositAmount - withdrawAmount,
      );
    });

    it("emits a Withdraw event with the correct user, amount, and timestamp", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const depositAmount = ethers.parseEther("20");
      const withdrawAmount = ethers.parseEther("5");

      await depositToken.connect(user).deposit(depositAmount);
      const tx = await depositToken.connect(user).withdraw(withdrawAmount);
      const receipt = await tx.wait();
      const block = await ethers.provider.getBlock(receipt!.blockNumber);

      await expect(tx)
        .to.emit(depositToken, "Withdraw")
        .withArgs(user.address, withdrawAmount, block!.timestamp);
    });

    it("reverts when withdrawing more than the caller's balance", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);
      const depositAmount = ethers.parseEther("10");
      const withdrawAmount = ethers.parseEther("20");

      await depositToken.connect(user).deposit(depositAmount);

      await expect(
        depositToken.connect(user).withdraw(withdrawAmount),
      ).to.be.revertedWith("DepositToken: insufficient balance");
    });

    it("reverts when withdrawing zero", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);

      await expect(depositToken.connect(user).withdraw(0)).to.be.revertedWith(
        "DepositToken: amount must be greater than zero",
      );
    });

    it("reverts when the caller has never deposited", async () => {
      const { depositToken, user } = await loadFixture(deployDepositTokenFixture);

      await expect(
        depositToken.connect(user).withdraw(ethers.parseEther("1")),
      ).to.be.revertedWith("DepositToken: insufficient balance");
    });
  });
});
