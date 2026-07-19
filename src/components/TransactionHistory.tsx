"use client";

import { formatUnits } from "viem";
import { useAccount } from "wagmi";
import { useDepositTokenHistory } from "@/hooks/useDepositToken";
import { DEPOSIT_TOKEN_ADDRESS } from "@/lib/contracts";

export function TransactionHistory() {
  const { isConnected } = useAccount();
  const { activity, isLoading } = useDepositTokenHistory();

  if (!isConnected) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-5 sm:col-span-2">
        <h2 className="text-sm font-semibold text-slate-500">Riwayat Transaksi</h2>
        <p className="mt-2 text-sm text-slate-400">
          Hubungkan wallet untuk melihat riwayat transaksi.
        </p>
      </div>
    );
  }

  if (!DEPOSIT_TOKEN_ADDRESS) {
    return null;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2">
      <h2 className="text-sm font-semibold text-slate-500">Riwayat Transaksi</h2>

      {isLoading && (
        <p className="mt-2 text-sm text-slate-400">Memuat riwayat...</p>
      )}

      {!isLoading && activity.length === 0 && (
        <p className="mt-2 text-sm text-slate-400">
          Belum ada transaksi deposit atau penarikan.
        </p>
      )}

      {activity.length > 0 && (
        <ul className="mt-3 divide-y divide-slate-100">
          {activity.map((item) => (
            <li
              key={`${item.txHash}-${item.type}-${item.timestamp}`}
              className="flex items-center justify-between py-3 text-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.type === "deposit" ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                <div>
                  <p className="font-medium text-slate-900">
                    {item.type === "deposit" ? "Deposit" : "Penarikan"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(Number(item.timestamp) * 1000).toLocaleString(
                      "id-ID",
                    )}
                  </p>
                </div>
              </div>
              <p
                className={`font-semibold ${
                  item.type === "deposit" ? "text-emerald-600" : "text-slate-700"
                }`}
              >
                {item.type === "deposit" ? "+" : "-"}
                {Number(formatUnits(item.amount, 18)).toFixed(4)} BDT
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
