"use client";

import { useSyncExternalStore } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { shortenAddress } from "@/lib/utils";

function subscribeNoop() {
  return () => {};
}

/** Avoids SSR/CSR hydration mismatch when reading client-only globals like `window.ethereum`. */
function useHasMounted() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

export function ConnectWalletButton() {
  const mounted = useHasMounted();
  const hasInjectedWallet = mounted && typeof window !== "undefined" && "ethereum" in window;

  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();

  if (!mounted) {
    return (
      <button
        disabled
        className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-400"
      >
        Connect Wallet
      </button>
    );
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {shortenAddress(address)}
        </span>
        <button
          onClick={() => disconnect()}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          Disconnect
        </button>
      </div>
    );
  }

  if (!hasInjectedWallet) {
    return (
      <div className="flex flex-col items-end gap-1">
        <button
          disabled
          className="cursor-not-allowed rounded-lg bg-slate-300 px-4 py-2 text-sm font-medium text-slate-500"
        >
          Connect Wallet
        </button>
        <p className="text-xs text-slate-500">
          MetaMask tidak terdeteksi.{" "}
          <a
            href="https://metamask.io/download"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 underline hover:text-blue-800"
          >
            Install MetaMask
          </a>
        </p>
      </div>
    );
  }

  const injectedConnector = connectors[0];

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={() => connect({ connector: injectedConnector })}
        disabled={isPending}
        className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Menghubungkan..." : "Connect Wallet"}
      </button>
      {error && (
        <p className="max-w-xs text-right text-xs text-red-600">
          Gagal terhubung: {error.message}
        </p>
      )}
    </div>
  );
}
