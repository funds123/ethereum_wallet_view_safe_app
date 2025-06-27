import { WagmiConfig } from 'wagmi';
import { wagmiConfig } from './wagmiClient';
import SafeOwnerManager from './SafeOwnerManager';

export default function App() {
  return (
    <WagmiConfig config={wagmiConfig}>
      <div className="min-h-screen bg-gray-50 p-6">
        <h1 className="text-2xl font-bold text-center mb-8">Safe Proxy Owner Manager</h1>
        <SafeOwnerManager />
      </div>
    </WagmiConfig>
  );
}
