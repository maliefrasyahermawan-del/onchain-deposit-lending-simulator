import { BdtBalanceCard } from "@/components/BdtBalanceCard";
import { ConnectWalletButton } from "@/components/ConnectWalletButton";
import { DepositWithdrawPanel } from "@/components/DepositWithdrawPanel";
import { NetworkStatus } from "@/components/NetworkStatus";
import { TransactionHistory } from "@/components/TransactionHistory";
import { WalletBalance } from "@/components/WalletBalance";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-900">
              Portofolio Demo &middot; Base Sepolia Testnet
            </p>
            <h1 className="text-lg font-bold text-slate-900">
              OnChain Deposit &amp; Lending Simulator
            </h1>
          </div>
          <ConnectWalletButton />
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Dashboard
        </h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <NetworkStatus />
          <WalletBalance />
          <BdtBalanceCard />
          <DepositWithdrawPanel />
          <TransactionHistory />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <p className="mx-auto max-w-5xl px-6 text-center text-xs text-slate-400">
          Berjalan di Base Sepolia Testnet untuk keperluan demo/portofolio &mdash;
          bukan produk perbankan nyata dan tidak menggunakan dana sungguhan.
        </p>
      </footer>
    </div>
  );
}
