import { http, createConfig } from "wagmi";
import { baseSepolia, hardhat } from "wagmi/chains";
import { injected } from "wagmi/connectors";

/**
 * `hardhat` (local node, chain id 31337) is included only so the deposit/
 * withdraw flow can be previewed against a local blockchain before the
 * contract is deployed to Base Sepolia. Remove it once Base Sepolia is live.
 */
export const wagmiConfig = createConfig({
  chains: [baseSepolia, hardhat],
  connectors: [injected()],
  transports: {
    [baseSepolia.id]: http(),
    [hardhat.id]: http(),
  },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
