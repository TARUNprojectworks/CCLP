import { create } from 'zustand';

let toastId = 0;

export const useUIStore = create((set, get) => ({
  toasts: [],
  simulationMode: false,

  addToast: (type, message, duration = 4000) => {
    const id = ++toastId;
    set((state) => ({
      toasts: [...state.toasts, { id, type, message }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, duration);
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },

  toggleSimulationMode: () => {
    set((state) => ({ simulationMode: !state.simulationMode }));
  },
}));
