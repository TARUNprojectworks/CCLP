import { ANALYTICS_DATA } from '../data/mockData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const analyticsService = {
  async getLiquidityByChain() {
    await delay(300);
    return ANALYTICS_DATA.liquidityByChain;
  },

  async getBorrowTrends() {
    await delay(300);
    return ANALYTICS_DATA.borrowTrends;
  },

  async getProtocolStats() {
    await delay(200);
    return ANALYTICS_DATA.protocolStats;
  },

  async getUtilizationRates() {
    await delay(200);
    return ANALYTICS_DATA.utilizationRates;
  },
};
