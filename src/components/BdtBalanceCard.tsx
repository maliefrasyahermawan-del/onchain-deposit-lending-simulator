"use client";

import { formatUnits } from "viem";
import { useAccount } from "wagmi";
import { useDepositTokenBalance } from "@/hooks/useDepositToken";
import { DEPOSIT_TOKEN_ADDRESS } from "@/lib/contracts";

export function BdtBalanceCard() {
  const { isConnected } = useAccount();
  const { data, isLoading } = useDepositTokenBalance();

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5">
        <h2 className="text-sm font-semibold text-slate-500">
          Saldo Token Deposito (BDT)
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Hubungkan wallet untuk melihat saldo BDT.
        </p>
      </div>
    );
  }

  if (!DEPOSIT_TOKEN_ADDRESS) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5">
        <h2 className="text-sm font-semibold text-slate-500">
          Saldo Token Deposito (BDT)
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Alamat kontrak DepositToken belum dikonfigurasi.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-500">
        Saldo Token Deposito (BDT)
      </h2>
      <p className="mt-2 text-2xl font-bold text-slate-900">
        {isLoading || data === undefined
          ? "Memuat..."
          : `${Number(formatUnits(data, 18)).toFixed(4)} BDT`}
      </p>
    </div>
  );
}
