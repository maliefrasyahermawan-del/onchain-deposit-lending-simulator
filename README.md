# OnChain Deposit & Lending Simulator

## Tentang Project

OnChain Deposit & Lending Simulator adalah project portofolio yang mensimulasikan
modul deposit dan lending ala perbankan, dengan smart contract di blockchain
sebagai "buku besar" (ledger) utama. Project ini dibuat untuk melamar posisi IT
di bank, jadi fokusnya adalah menunjukkan pemahaman praktis soal integrasi
Web3, keamanan smart contract, dan pola kerja yang biasa dipakai di industri
perbankan (validasi ketat, audit trail, dan transparansi transaksi).

Tidak ada database eksternal (seperti Supabase atau sejenisnya) yang dipakai.
Semua data inti (saldo, riwayat transaksi, status jaringan) dibaca langsung
dari blockchain. Jaringan yang dipakai adalah **Base Sepolia**, yaitu testnet
(jaringan uji coba), bukan mainnet, karena tujuannya murni demo dan portofolio,
bukan produk finansial yang sesungguhnya. Tidak ada dana asli yang terlibat
di mana pun dalam project ini.

## Fungsi Utama

1. **Koneksi Wallet.** Pengguna menghubungkan wallet MetaMask untuk
   berinteraksi dengan aplikasi, lengkap dengan deteksi jaringan aktif dan
   peringatan otomatis kalau wallet terhubung ke jaringan yang salah.
2. **Token Deposito (BDT).** Token ERC-20 bernama "Bank Deposit Token"
   merepresentasikan saldo deposito nasabah secara on-chain. Fungsi
   `deposit()` mencetak (mint) token baru, dan `withdraw()` membakar (burn)
   token dengan validasi saldo mencukupi sebelum diproses.
3. **Riwayat Transaksi.** Setiap deposit dan penarikan memancarkan event di
   blockchain (`Deposit` dan `Withdraw`), dan dashboard membaca event
   tersebut langsung untuk menampilkan riwayat transaksi, tanpa perlu
   database terpisah.

## Tech Stack

**Frontend**
- [Next.js 16](https://nextjs.org) (App Router) dengan TypeScript
- [TailwindCSS v4](https://tailwindcss.com) untuk styling
- [Wagmi](https://wagmi.sh) dan [Viem](https://viem.sh) untuk integrasi wallet
  dan pemanggilan smart contract
- [TanStack Query](https://tanstack.com/query) untuk state management data
  on-chain (dependensi Wagmi)

**Smart Contract**
- [Solidity](https://soliditylang.org) dengan [Hardhat](https://hardhat.org)
  sebagai environment development dan testing
- [OpenZeppelin Contracts](https://www.openzeppelin.com/contracts) sebagai
  fondasi standar ERC-20 yang sudah teraudit
- Unit test memakai Hardhat dan Chai

**Jaringan**
- Base Sepolia Testnet (target deployment utama)

## Struktur Project

```
.
├── src/                  Kode frontend Next.js
│   ├── app/              Halaman dan layout (App Router)
│   ├── components/       Komponen UI (wallet, dashboard, form, dll)
│   ├── hooks/            Custom hooks untuk memanggil smart contract
│   ├── lib/              Konfigurasi Wagmi, ABI, dan helper
│   └── providers/        Provider Wagmi dan React Query
└── contracts/            Project Hardhat terpisah untuk smart contract
    ├── contracts/        Kode Solidity (DepositToken.sol)
    ├── test/              Unit test
    └── scripts/           Script deployment
```

Folder `contracts/` sengaja dipisah dari project Next.js agar dependency dan
tooling smart contract (Hardhat, Solidity compiler) tidak bercampur dengan
dependency frontend.

## Cara Menjalankan Secara Lokal

**Frontend**

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Pastikan
ekstensi [MetaMask](https://metamask.io/download) sudah terpasang untuk bisa
menghubungkan wallet.

**Smart Contract**

Menjalankan unit test:

```bash
cd contracts
npm install
npx hardhat test
```

Deploy ulang ke Base Sepolia (butuh file `.env` berisi `BASE_SEPOLIA_RPC_URL`
dan `DEPLOYER_PRIVATE_KEY`, lihat contoh di `contracts/.env.example`):

```bash
cd contracts
npx hardhat run scripts/deploy.ts --network baseSepolia
```

**Alamat kontrak yang sudah dideploy di Base Sepolia:** belum ada, masih
menunggu deployment manual.

## Status Project

**Fase 1, Fondasi Frontend dan Wallet Connection: selesai.**
- Koneksi wallet MetaMask (connect/disconnect) dengan penanganan kondisi
  MetaMask belum terpasang
- Deteksi dan tampilan status jaringan aktif (nama chain dan chain ID)
- Peringatan visual dan tombol switch otomatis saat wallet terhubung ke
  jaringan selain Base Sepolia
- Tampilan saldo native ETH testnet milik wallet yang terhubung

**Fase 2, Smart Contract Token Deposito: kontrak, test, dan integrasi
frontend selesai, menunggu deployment ke Base Sepolia.**
- Smart contract `DepositToken.sol` (ERC-20 BDT) dengan `deposit()`,
  `withdraw()`, event `Deposit`/`Withdraw`, dan dokumentasi NatSpec
- 12 unit test (Hardhat dan Chai), semua lolos, mencakup penambahan dan
  pengurangan saldo, revert saat saldo tidak cukup, event terpancar dengan
  data yang benar, dan perubahan total supply
- Dashboard sudah terhubung ke smart contract: saldo BDT, form deposit,
  form penarikan, dan riwayat transaksi dari event blockchain
- Sudah diuji coba penuh di jaringan lokal (Hardhat local node); deployment
  ke Base Sepolia yang sesungguhnya masih menunggu langkah manual pemilik
  project (perlu private key wallet testnet)

## Catatan Keamanan

Project ini murni untuk keperluan portofolio dan demo, bukan produk
perbankan yang sesungguhnya. Semua transaksi berjalan di testnet, tidak
melibatkan dana asli sama sekali. Private key pengembang tidak pernah
disimpan di dalam kode maupun repository; semua kredensial diatur lewat
file `.env` yang sudah dikecualikan dari git (`.gitignore`).
