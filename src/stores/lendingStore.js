import { create } from 'zustand';
import { lendingService } from '../services/lendingService';

export const useLendingStore = create((set, get) => ({
  positions: [],
  stats: null,
  isLoading: false,
  error: null,
  txStatus: null, // null | 'pending' | 'success' | 'error'
  txMessage: '',

  loadPositions: async () => {
    set({ isLoading: true, error: null });
    try {
      const positions = await lendingService.getUserPositions();
      const stats = await lendingService.getGlobalStats(positions);
      set({ positions, stats, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  deposit: async (chain, asset, amount) => {
    set({ txStatus: 'pending', txMessage: `Depositing ${amount} ${asset}...` });
    try {
      const result = await lendingService.depositAsset(chain, asset, amount);
      const positions = get().positions;
      const existing = positions.find((p) => p.asset === asset && p.chain === chain);
      let newPositions;
      if (existing) {
        newPositions = positions.map((p) =>
          p.asset === asset && p.chain === chain
            ? {
                ...p,
                collateral: p.collateral + result.amount,
                collateralValue: p.collateralValue + result.value,
              }
            : p,
        );
      } else {
        newPositions = [
          ...positions,
          {
            asset,
            chain,
            collateral: result.amount,
            borrowed: 0,
            collateralValue: result.value,
            borrowedValue: 0,
          },
        ];
      }
      const stats = await lendingService.getGlobalStats(newPositions);
      set({
        positions: newPositions,
        stats,
        txStatus: 'success',
        txMessage: `Deposited ${amount} ${asset} on ${chain}`,
      });
      return result;
    } catch (error) {
      set({ txStatus: 'error', txMessage: error.message });
      throw error;
    }
  },

  borrow: async (sourceChain, destChain, asset, amount) => {
    set({ txStatus: 'pending', txMessage: `Borrowing ${amount} ${asset}...` });
    try {
      const result = await lendingService.borrowAsset(sourceChain, destChain, asset, amount);
      const positions = get().positions;
      const existing = positions.find((p) => p.asset === asset && p.chain === destChain);
      let newPositions;
      if (existing) {
        newPositions = positions.map((p) =>
          p.asset === asset && p.chain === destChain
            ? {
                ...p,
                borrowed: p.borrowed + result.amount,
                borrowedValue: p.borrowedValue + result.value,
              }
            : p,
        );
      } else {
        newPositions = [
          ...positions,
          {
            asset,
            chain: destChain,
            collateral: 0,
            borrowed: result.amount,
            collateralValue: 0,
            borrowedValue: result.value,
          },
        ];
      }
      const stats = await lendingService.getGlobalStats(newPositions);
      set({
        positions: newPositions,
        stats,
        txStatus: 'success',
        txMessage: `Borrowed ${amount} ${asset} on ${destChain}`,
      });
      return result;
    } catch (error) {
      set({ txStatus: 'error', txMessage: error.message });
      throw error;
    }
  },

  getCreditAllowance: async (chain) => {
    return lendingService.getCreditAllowance(chain, get().positions);
  },

  clearTxStatus: () => set({ txStatus: null, txMessage: '' }),
}));
