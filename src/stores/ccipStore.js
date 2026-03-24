import { create } from 'zustand';
import { ccipService } from '../services/ccipService';

export const useCCIPStore = create((set, get) => ({
  logs: [],
  gsmStatus: 'synced', // 'synced' | 'syncing' | 'error'
  isSimulating: false,
  intervalId: null,

  initLogs: () => {
    const initialLogs = ccipService.generateBatchLogs(8);
    set({ logs: initialLogs });
  },

  addLog: (entry) => {
    set((state) => ({
      logs: [...state.logs.slice(-100), entry],
    }));
  },

  addLogs: (entries) => {
    set((state) => ({
      logs: [...state.logs.slice(-100), ...entries],
    }));
  },

  updateGSMStatus: async () => {
    const status = await ccipService.getGSMStatus();
    set({ gsmStatus: status });
  },

  startSimulation: () => {
    const { intervalId } = get();
    if (intervalId) return;

    const id = setInterval(() => {
      const entry = ccipService.generateLogEntry();
      get().addLog(entry);
      // Occasionally update GSM status
      if (Math.random() > 0.7) {
        get().updateGSMStatus();
      }
    }, 3000);

    set({ intervalId: id, isSimulating: true });
  },

  stopSimulation: () => {
    const { intervalId } = get();
    if (intervalId) {
      clearInterval(intervalId);
      set({ intervalId: null, isSimulating: false });
    }
  },

  simulateDepositFlow: async (chain, asset, amount) => {
    set({ gsmStatus: 'syncing' });
    const logs = await ccipService.simulateDepositFlow(chain, asset, amount);
    for (const log of logs) {
      await new Promise((r) => setTimeout(r, 1200));
      get().addLog(log);
    }
    set({ gsmStatus: 'synced' });
  },

  simulateBorrowFlow: async (sourceChain, destChain, asset, amount) => {
    set({ gsmStatus: 'syncing' });
    const logs = await ccipService.simulateBorrowFlow(sourceChain, destChain, asset, amount);
    for (const log of logs) {
      await new Promise((r) => setTimeout(r, 1200));
      get().addLog(log);
    }
    set({ gsmStatus: 'synced' });
  },
}));
