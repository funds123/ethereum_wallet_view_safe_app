import { configureChains, createConfig } from 'wagmi';
import { mainnet, goerli, polygon } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';

const { publicClient, chains } = configureChains(
  [mainnet, goerli, polygon],
  [publicProvider()]
);

export const wagmiConfig = createConfig({
  autoConnect: true,
  publicClient,
});

export { chains };
