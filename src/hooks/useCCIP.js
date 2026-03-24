import { useEffect } from 'react';
import { useCCIPStore } from '../stores/ccipStore';

export function useCCIP() {
  const store = useCCIPStore();

  useEffect(() => {
    store.initLogs();
    store.updateGSMStatus();
  }, []);

  return store;
}
