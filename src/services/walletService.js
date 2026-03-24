import { MOCK_WALLET } from '../data/mockData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const walletService = {
  async connect() {
    await delay(800);
    return {
      address: MOCK_WALLET.address,
      shortAddress: MOCK_WALLET.shortAddress,
      balance: MOCK_WALLET.balance,
    };
  },

  async disconnect() {
    await delay(300);
    return true;
  },

  async switchNetwork(networkId) {
    await delay(500);
    return networkId;
  },

  async getBalance(address, chain) {
    await delay(200);
    return MOCK_WALLET.balance;
  },
};
