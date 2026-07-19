"use client";

import { useAccount, useBalance } from "wagmi";
import { formatUnits } from "viem";

export function WalletBalance() {
  const { address, isConnected } = useAccount();
  const { data, isLoading } = useBalance({ address });

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5">
        <h2 className="text-sm font-semibold text-slate-500">Saldo ETH Testnet</h2>
        <p className="mt-2 text-sm text-slate-400">
          Hubungkan wallet untuk melihat saldo.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-500">Saldo ETH Testnet</h2>
      <p className="mt-2 text-2xl font-bold text-slate-900">
        {isLoading || !data
          ? "Memuat..."
          : `${Number(formatUnits(data.value, data.decimals)).toFixed(5)} ${data.symbol}`}
      </p>
    </div>
  );
}
