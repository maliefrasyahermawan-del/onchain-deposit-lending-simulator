"use client";

import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { baseSepolia, hardhat } from "wagmi/chains";

const KNOWN_CHAIN_NAMES: Record<number, string> = {
  1: "Ethereum Mainnet",
  137: "Polygon Mainnet",
  8453: "Base Mainnet",
  11155111: "Sepolia",
  [baseSepolia.id]: baseSepolia.name,
  [hardhat.id]: "Hardhat Local (Dev Preview)",
};

/** Base Sepolia is the real target network; local Hardhat is only accepted for dev preview. */
const ACCEPTED_CHAIN_IDS: number[] = [baseSepolia.id, hardhat.id];

export function NetworkStatus() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending, error } = useSwitchChain();

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5">
        <h2 className="text-sm font-semibold text-slate-500">Status Jaringan</h2>
        <p className="mt-2 text-sm text-slate-400">
          Hubungkan wallet untuk melihat status jaringan.
        </p>
      </div>
    );
  }

  const isCorrectNetwork = ACCEPTED_CHAIN_IDS.includes(chainId);
  const chainName = KNOWN_CHAIN_NAMES[chainId] ?? "Jaringan Tidak Dikenal";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-500">Status Jaringan</h2>
      <div className="mt-2 flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900">{chainName}</p>
          <p className="text-sm text-slate-500">Chain ID: {chainId}</p>
        </div>
        <span
          className={`h-3 w-3 shrink-0 rounded-full ${
            isCorrectNetwork ? "bg-emerald-500" : "bg-amber-500"
          }`}
        />
      </div>

      {!isCorrectNetwork && (
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-800">
            Anda terhubung ke jaringan yang salah. Aplikasi ini membutuhkan
            jaringan Base Sepolia testnet.
          </p>
          <button
            onClick={() => switchChain({ chainId: baseSepolia.id })}
            disabled={isPending}
            className="mt-3 rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Mengganti jaringan..." : "Switch ke Base Sepolia"}
          </button>
          {error && (
            <p className="mt-2 text-xs text-red-600">{error.message}</p>
          )}
        </div>
      )}
    </div>
  );
}
