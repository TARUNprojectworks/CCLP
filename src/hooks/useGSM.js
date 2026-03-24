import { useCCIPStore } from '../stores/ccipStore';

export function useGSM() {
  const gsmStatus = useCCIPStore((s) => s.gsmStatus);
  const updateGSMStatus = useCCIPStore((s) => s.updateGSMStatus);

  const getStatusLabel = () => {
    switch (gsmStatus) {
      case 'synced': return 'SYNCED';
      case 'syncing': return 'SYNCING';
      case 'error': return 'ERROR';
      default: return 'UNKNOWN';
    }
  };

  const getStatusClass = () => {
    switch (gsmStatus) {
      case 'synced': return 'gsm-synced';
      case 'syncing': return 'gsm-syncing';
      case 'error': return 'gsm-error';
      default: return '';
    }
  };

  return {
    status: gsmStatus,
    label: getStatusLabel(),
    dotClass: getStatusClass(),
    refresh: updateGSMStatus,
  };
}
