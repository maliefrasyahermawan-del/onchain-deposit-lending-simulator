"use client";

import { useMemo } from "react";
import {
  useAccount,
  useContractEvents,
  useReadContract,
  useWaitForTransactionReceipt,
  useWatchContractEvent,
  useWriteContract,
} from "wagmi";
import { depositTokenAbi } from "@/lib/abi/depositToken";
import { DEPOSIT_TOKEN_ADDRESS } from "@/lib/contracts";

export function useDepositTokenBalance() {
  const { address } = useAccount();

  return useReadContract({
    address: DEPOSIT_TOKEN_ADDRESS,
    abi: depositTokenAbi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: Boolean(DEPOSIT_TOKEN_ADDRESS && address),
    },
  });
}

export function useDepositTokenActions() {
  const { writeContract, data: hash, isPending, error, reset } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  const deposit = (amount: bigint) => {
    if (!DEPOSIT_TOKEN_ADDRESS) return;
    writeContract({
      address: DEPOSIT_TOKEN_ADDRESS,
      abi: depositTokenAbi,
      functionName: "deposit",
      args: [amount],
    });
  };

  const withdraw = (amount: bigint) => {
    if (!DEPOSIT_TOKEN_ADDRESS) return;
    writeContract({
      address: DEPOSIT_TOKEN_ADDRESS,
      abi: depositTokenAbi,
      functionName: "withdraw",
      args: [amount],
    });
  };

  return { deposit, withdraw, hash, isPending, isConfirming, isConfirmed, error, reset };
}

export type DepositTokenActivity = {
  type: "deposit" | "withdraw";
  amount: bigint;
  timestamp: bigint;
  txHash: string;
};

export function useDepositTokenHistory() {
  const { address } = useAccount();
  const enabled = Boolean(DEPOSIT_TOKEN_ADDRESS && address);

  const deposits = useContractEvents({
    address: DEPOSIT_TOKEN_ADDRESS,
    abi: depositTokenAbi,
    eventName: "Deposit",
    args: address ? { user: address } : undefined,
    fromBlock: 0n,
    query: { enabled },
  });

  const withdraws = useContractEvents({
    address: DEPOSIT_TOKEN_ADDRESS,
    abi: depositTokenAbi,
    eventName: "Withdraw",
    args: address ? { user: address } : undefined,
    fromBlock: 0n,
    query: { enabled },
  });

  useWatchContractEvent({
    address: DEPOSIT_TOKEN_ADDRESS,
    abi: depositTokenAbi,
    eventName: "Deposit",
    onLogs: () => deposits.refetch(),
    enabled,
  });

  useWatchContractEvent({
    address: DEPOSIT_TOKEN_ADDRESS,
    abi: depositTokenAbi,
    eventName: "Withdraw",
    onLogs: () => withdraws.refetch(),
    enabled,
  });

  const activity = useMemo<DepositTokenActivity[]>(() => {
    const depositLogs = (deposits.data ?? []).map((log) => ({
      type: "deposit" as const,
      amount: log.args.amount as bigint,
      timestamp: log.args.timestamp as bigint,
      txHash: log.transactionHash ?? "",
    }));

    const withdrawLogs = (withdraws.data ?? []).map((log) => ({
      type: "withdraw" as const,
      amount: log.args.amount as bigint,
      timestamp: log.args.timestamp as bigint,
      txHash: log.transactionHash ?? "",
    }));

    return [...depositLogs, ...withdrawLogs].sort((a, b) =>
      Number(b.timestamp - a.timestamp),
    );
  }, [deposits.data, withdraws.data]);

  return {
    activity,
    isLoading: deposits.isLoading || withdraws.isLoading,
  };
}
