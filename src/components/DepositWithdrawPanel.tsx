"use client";

import { useState } from "react";
import { parseUnits } from "viem";
import { useAccount } from "wagmi";
import { useDepositTokenActions } from "@/hooks/useDepositToken";
import { DEPOSIT_TOKEN_ADDRESS } from "@/lib/contracts";

export function DepositWithdrawPanel() {
  const { isConnected } = useAccount();
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const { deposit, withdraw, isPending, isConfirming, isConfirmed, error } =
    useDepositTokenActions();

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5 sm:col-span-2">
        <h2 className="text-sm font-semibold text-slate-500">
          Deposit &amp; Penarikan
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Hubungkan wallet untuk melakukan deposit atau penarikan.
        </p>
      </div>
    );
  }

  if (!DEPOSIT_TOKEN_ADDRESS) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5 sm:col-span-2">
        <h2 className="text-sm font-semibold text-slate-500">
          Deposit &amp; Penarikan
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Alamat kontrak DepositToken belum dikonfigurasi.
        </p>
      </div>
    );
  }

  const isBusy = isPending || isConfirming;

  const handleDeposit = () => {
    if (!depositAmount) return;
    deposit(parseUnits(depositAmount, 18));
    setDepositAmount("");
  };

  const handleWithdraw = () => {
    if (!withdrawAmount) return;
    withdraw(parseUnits(withdrawAmount, 18));
    setWithdrawAmount("");
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2">
      <h2 className="text-sm font-semibold text-slate-500">
        Deposit &amp; Penarikan (BDT)
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-slate-500">
            Jumlah Deposit
          </label>
          <div className="mt-1 flex gap-2">
            <input
              type="number"
              min="0"
              step="any"
              value={depositAmount}
              onChange={(event) => setDepositAmount(event.target.value)}
              placeholder="0.0"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-700 focus:outline-none"
            />
            <button
              onClick={handleDeposit}
              disabled={isBusy || !depositAmount}
              className="shrink-0 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Deposit
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500">
            Jumlah Tarik
          </label>
          <div className="mt-1 flex gap-2">
            <input
              type="number"
              min="0"
              step="any"
              value={withdrawAmount}
              onChange={(event) => setWithdrawAmount(event.target.value)}
              placeholder="0.0"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-700 focus:outline-none"
            />
            <button
              onClick={handleWithdraw}
              disabled={isBusy || !withdrawAmount}
              className="shrink-0 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Tarik
            </button>
          </div>
        </div>
      </div>

      {isBusy && (
        <p className="mt-3 text-xs text-slate-500">
          {isPending
            ? "Menunggu konfirmasi di wallet..."
            : "Menunggu transaksi dikonfirmasi di blockchain..."}
        </p>
      )}
      {isConfirmed && !isBusy && (
        <p className="mt-3 text-xs font-medium text-emerald-600">
          Transaksi berhasil.
        </p>
      )}
      {error && (
        <p className="mt-3 text-xs text-red-600">
          Transaksi gagal: {error.message}
        </p>
      )}
    </div>
  );
}
