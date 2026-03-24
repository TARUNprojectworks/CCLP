import { USER_POSITIONS, ASSETS, CHAIN_ASSETS } from '../data/mockData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const lendingService = {
  async getUserPositions() {
    await delay(400);
    return [...USER_POSITIONS];
  },

  async getGlobalStats(positions) {
    const data = positions || USER_POSITIONS;
    const totalCollateral = data.reduce((sum, p) => sum + p.collateralValue, 0);
    const totalBorrowed = data.reduce((sum, p) => sum + p.borrowedValue, 0);
    const healthFactor = totalBorrowed > 0 ? (totalCollateral * 0.75) / totalBorrowed : 99;
    const activeChains = [...new Set(data.map((p) => p.chain))];

    return {
      totalCollateral,
      totalBorrowed,
      healthFactor: Math.min(healthFactor, 99),
      activeChains,
      netWorth: totalCollateral - totalBorrowed,
    };
  },

  async depositAsset(chain, asset, amount) {
    await delay(1500);
    if (Math.random() > 0.9) {
      throw new Error('Transaction failed: insufficient gas');
    }
    const price = ASSETS[asset]?.price || 0;
    return {
      success: true,
      txHash: '0x' + Math.random().toString(16).slice(2, 66),
      chain,
      asset,
      amount: parseFloat(amount),
      value: parseFloat(amount) * price,
    };
  },

  async borrowAsset(sourceChain, destChain, asset, amount) {
    await delay(2000);
    if (Math.random() > 0.9) {
      throw new Error('Transaction failed: credit limit exceeded');
    }
    const price = ASSETS[asset]?.price || 0;
    return {
      success: true,
      txHash: '0x' + Math.random().toString(16).slice(2, 66),
      sourceChain,
      destChain,
      asset,
      amount: parseFloat(amount),
      value: parseFloat(amount) * price,
    };
  },

  async getCreditAllowance(chain, positions) {
    await delay(300);
    const data = positions || USER_POSITIONS;
    const otherChainCollateral = data
      .filter((p) => p.chain !== chain)
      .reduce((sum, p) => sum + p.collateralValue, 0);
    return otherChainCollateral * 0.65;
  },

  getAssetsForChain(chain) {
    return (CHAIN_ASSETS[chain] || []).map((symbol) => ASSETS[symbol]);
  },

  getAssetPrice(symbol) {
    return ASSETS[symbol]?.price || 0;
  },
};
