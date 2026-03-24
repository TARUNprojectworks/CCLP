import { create } from 'zustand';
import { walletService } from '../services/walletService';

export const useWalletStore = create((set, get) => ({
  address: null,
  shortAddress: null,
  balance: null,
  isConnected: false,
  isConnecting: false,
  selectedNetwork: 'ethereum',

  connect: async () => {
    set({ isConnecting: true });
    try {
      const wallet = await walletService.connect();
      set({
        address: wallet.address,
        shortAddress: wallet.shortAddress,
        balance: wallet.balance,
        isConnected: true,
        isConnecting: false,
      });
      return wallet;
    } catch (error) {
      set({ isConnecting: false });
      throw error;
    }
  },

  disconnect: async () => {
    await walletService.disconnect();
    set({
      address: null,
      shortAddress: null,
      balance: null,
      isConnected: false,
    });
  },

  switchNetwork: async (networkId) => {
    await walletService.switchNetwork(networkId);
    set({ selectedNetwork: networkId });
  },
}));
