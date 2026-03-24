import { CCIP_LOG_TEMPLATES, CHAINS } from '../data/mockData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let logIndex = 0;

export const ccipService = {
  async getGSMStatus() {
    await delay(200);
    const statuses = ['synced', 'synced', 'synced', 'syncing'];
    return statuses[Math.floor(Math.random() * statuses.length)];
  },

  generateLogEntry() {
    const template = CCIP_LOG_TEMPLATES[logIndex % CCIP_LOG_TEMPLATES.length];
    logIndex++;
    return {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      type: template.type,
      message: template.message,
      chain: template.chain,
      detail: template.detail,
    };
  },

  generateBatchLogs(count = 5) {
    const logs = [];
    for (let i = 0; i < count; i++) {
      logs.push(this.generateLogEntry());
    }
    return logs;
  },

  async simulateDepositFlow(chain, asset, amount) {
    const logs = [
      {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        type: 'deposit',
        message: `${asset}_DEPOSIT_INITIATED`,
        chain,
        detail: `${amount} ${asset} deposit request`,
      },
      {
        id: Date.now() + 1,
        timestamp: new Date(Date.now() + 2000).toISOString(),
        type: 'deposit',
        message: `${asset}_DEPOSIT_CONFIRMED`,
        chain,
        detail: `${amount} ${asset} collateral locked`,
      },
      {
        id: Date.now() + 2,
        timestamp: new Date(Date.now() + 3000).toISOString(),
        type: 'sync',
        message: 'GSM_SYNC_INITIATED',
        chain: 'ethereum',
        detail: `Broadcasting ${chain} deposit to GSM`,
      },
      {
        id: Date.now() + 3,
        timestamp: new Date(Date.now() + 5000).toISOString(),
        type: 'sync',
        message: 'GSM_SYNC_COMPLETE',
        chain: 'ethereum',
        detail: 'All spoke states reconciled ✓',
      },
    ];
    return logs;
  },

  async simulateBorrowFlow(sourceChain, destChain, asset, amount) {
    const logs = [
      {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        type: 'credit',
        message: `CREDIT_CHECK_${destChain.toUpperCase()}`,
        chain: destChain,
        detail: `Verifying cross-chain credit from ${sourceChain}`,
      },
      {
        id: Date.now() + 1,
        timestamp: new Date(Date.now() + 1500).toISOString(),
        type: 'credit',
        message: `${destChain.toUpperCase()}_CREDIT_READY`,
        chain: destChain,
        detail: `Credit verified against ${sourceChain} collateral`,
      },
      {
        id: Date.now() + 2,
        timestamp: new Date(Date.now() + 3000).toISOString(),
        type: 'borrow',
        message: `${asset}_BORROW_EXECUTED`,
        chain: destChain,
        detail: `${amount} ${asset} borrowed on ${CHAINS[destChain]?.name || destChain}`,
      },
      {
        id: Date.now() + 3,
        timestamp: new Date(Date.now() + 5000).toISOString(),
        type: 'sync',
        message: 'GSM_SYNC_COMPLETE',
        chain: 'ethereum',
        detail: 'Borrow position synced globally ✓',
      },
    ];
    return logs;
  },
};
