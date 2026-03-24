import { useWalletStore } from '../stores/walletStore';
import { useUIStore } from '../stores/uiStore';

export function useWallet() {
  const store = useWalletStore();
  const addToast = useUIStore((s) => s.addToast);

  const connect = async () => {
    try {
      await store.connect();
      addToast('success', 'Wallet connected');
    } catch (err) {
      addToast('error', 'Failed to connect wallet');
    }
  };

  const disconnect = async () => {
    await store.disconnect();
    addToast('info', 'Wallet disconnected');
  };

  return {
    ...store,
    connect,
    disconnect,
  };
}
