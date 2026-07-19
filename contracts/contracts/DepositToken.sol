// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title DepositToken - Bank Deposit Token (BDT)
/// @notice ERC-20 token that represents a customer's on-chain bank deposit
///         balance. Minting simulates a deposit, burning simulates a withdrawal.
contract DepositToken is ERC20 {
    /// @notice Emitted whenever a user deposits funds and receives newly minted BDT.
    /// @param user The address that made the deposit.
    /// @param amount The amount of BDT minted, in wei (18 decimals).
    /// @param timestamp The block timestamp at which the deposit occurred.
    event Deposit(address indexed user, uint256 amount, uint256 timestamp);

    /// @notice Emitted whenever a user withdraws funds by burning their BDT.
    /// @param user The address that made the withdrawal.
    /// @param amount The amount of BDT burned, in wei (18 decimals).
    /// @param timestamp The block timestamp at which the withdrawal occurred.
    event Withdraw(address indexed user, uint256 amount, uint256 timestamp);

    constructor() ERC20("Bank Deposit Token", "BDT") {}

    /// @notice Simulates a bank deposit by minting `amount` BDT to the caller.
    /// @param amount The amount of tokens to mint, in wei (18 decimals).
    function deposit(uint256 amount) external {
        require(amount > 0, "DepositToken: amount must be greater than zero");

        _mint(msg.sender, amount);

        emit Deposit(msg.sender, amount, block.timestamp);
    }

    /// @notice Simulates a bank withdrawal by burning `amount` BDT from the caller's balance.
    /// @dev Balance is checked before burning, and burning has no external calls,
    ///      so this function has no reentrancy surface.
    /// @param amount The amount of tokens to burn, in wei (18 decimals).
    function withdraw(uint256 amount) external {
        require(amount > 0, "DepositToken: amount must be greater than zero");
        require(balanceOf(msg.sender) >= amount, "DepositToken: insufficient balance");

        _burn(msg.sender, amount);

        emit Withdraw(msg.sender, amount, block.timestamp);
    }
}
