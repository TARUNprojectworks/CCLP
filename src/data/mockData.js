// ==========================================
// CORE-LINK Mock Data
// ==========================================

export const CHAINS = {
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    color: '#627EEA',
    badgeClass: 'chain-badge-eth',
    isHub: true,
  },
  avalanche: {
    id: 'avalanche',
    name: 'Avalanche',
    symbol: 'AVAX',
    color: '#E84142',
    badgeClass: 'chain-badge-avax',
    isHub: false,
  },
  polygon: {
    id: 'polygon',
    name: 'Polygon',
    symbol: 'MATIC',
    color: '#8247E5',
    badgeClass: 'chain-badge-polygon',
    isHub: false,
  },
};

export const ASSETS = {
  ETH: { symbol: 'ETH', name: 'Ethereum', decimals: 18, price: 3245.67 },
  USDC: { symbol: 'USDC', name: 'USD Coin', decimals: 6, price: 1.0 },
  WBTC: { symbol: 'WBTC', name: 'Wrapped Bitcoin', decimals: 8, price: 62150.0 },
  DAI: { symbol: 'DAI', name: 'Dai', decimals: 18, price: 1.0 },
  AVAX: { symbol: 'AVAX', name: 'Avalanche', decimals: 18, price: 35.42 },
  MATIC: { symbol: 'MATIC', name: 'Polygon', decimals: 18, price: 0.89 },
  LINK: { symbol: 'LINK', name: 'Chainlink', decimals: 18, price: 14.67 },
};

export const CHAIN_ASSETS = {
  ethereum: ['ETH', 'USDC', 'WBTC', 'DAI', 'LINK'],
  avalanche: ['AVAX', 'USDC', 'WBTC', 'DAI'],
  polygon: ['MATIC', 'USDC', 'DAI', 'LINK'],
};

export const USER_POSITIONS = [
  { asset: 'ETH', chain: 'ethereum', collateral: 4.5, borrowed: 0, collateralValue: 14605.52, borrowedValue: 0 },
  { asset: 'USDC', chain: 'ethereum', collateral: 12000, borrowed: 3500, collateralValue: 12000, borrowedValue: 3500 },
  { asset: 'WBTC', chain: 'ethereum', collateral: 0.15, borrowed: 0, collateralValue: 9322.5, borrowedValue: 0 },
  { asset: 'AVAX', chain: 'avalanche', collateral: 200, borrowed: 0, collateralValue: 7084, borrowedValue: 0 },
  { asset: 'USDC', chain: 'avalanche', collateral: 5000, borrowed: 2000, collateralValue: 5000, borrowedValue: 2000 },
  { asset: 'MATIC', chain: 'polygon', collateral: 8000, borrowed: 0, collateralValue: 7120, borrowedValue: 0 },
  { asset: 'DAI', chain: 'polygon', collateral: 3000, borrowed: 1500, collateralValue: 3000, borrowedValue: 1500 },
  { asset: 'LINK', chain: 'polygon', collateral: 500, borrowed: 0, collateralValue: 7335, borrowedValue: 0 },
];

export const CCIP_LOG_TEMPLATES = [
  { type: 'deposit', message: 'ETH_DEPOSIT_CONFIRMED', chain: 'ethereum', detail: '4.50 ETH collateral locked' },
  { type: 'sync', message: 'GSM_SYNC_INITIATED', chain: 'ethereum', detail: 'Broadcasting state to spokes' },
  { type: 'sync', message: 'GSM_STATE_RECEIVED', chain: 'avalanche', detail: 'Global state updated' },
  { type: 'credit', message: 'AVAX_CREDIT_READY', chain: 'avalanche', detail: 'Cross-chain credit: $14,605 available' },
  { type: 'borrow', message: 'USDC_BORROW_EXECUTED', chain: 'avalanche', detail: '2,000 USDC borrowed against ETH collateral' },
  { type: 'sync', message: 'GSM_SYNC_COMPLETE', chain: 'ethereum', detail: 'All spoke states reconciled' },
  { type: 'deposit', message: 'AVAX_DEPOSIT_CONFIRMED', chain: 'avalanche', detail: '200 AVAX collateral locked' },
  { type: 'sync', message: 'GSM_SYNC_INITIATED', chain: 'ethereum', detail: 'Propagating AVAX deposit' },
  { type: 'credit', message: 'POLYGON_CREDIT_UPDATED', chain: 'polygon', detail: 'Cross-chain credit: $7,084 added' },
  { type: 'deposit', message: 'MATIC_DEPOSIT_CONFIRMED', chain: 'polygon', detail: '8,000 MATIC collateral locked' },
  { type: 'sync', message: 'GSM_SYNC_INITIATED', chain: 'ethereum', detail: 'Propagating MATIC deposit' },
  { type: 'sync', message: 'GSM_STATE_RECEIVED', chain: 'polygon', detail: 'Position synced across chains' },
  { type: 'borrow', message: 'DAI_BORROW_EXECUTED', chain: 'polygon', detail: '1,500 DAI borrowed against MATIC' },
  { type: 'sync', message: 'GSM_SYNC_COMPLETE', chain: 'ethereum', detail: 'All states reconciled ✓' },
  { type: 'credit', message: 'ETH_CREDIT_RECALCULATED', chain: 'ethereum', detail: 'Global credit limit: $65,467' },
];

export const ANALYTICS_DATA = {
  liquidityByChain: [
    { chain: 'Ethereum', value: 35927.52, color: '#627EEA' },
    { chain: 'Avalanche', value: 12084, color: '#E84142' },
    { chain: 'Polygon', value: 17455, color: '#8247E5' },
  ],
  borrowTrends: [
    { date: 'Jan', ethereum: 2800, avalanche: 1200, polygon: 800 },
    { date: 'Feb', ethereum: 3200, avalanche: 1400, polygon: 1000 },
    { date: 'Mar', ethereum: 3600, avalanche: 1800, polygon: 1200 },
    { date: 'Apr', ethereum: 3100, avalanche: 1600, polygon: 1100 },
    { date: 'May', ethereum: 3500, avalanche: 2000, polygon: 1500 },
    { date: 'Jun', ethereum: 4200, avalanche: 2200, polygon: 1700 },
    { date: 'Jul', ethereum: 3800, avalanche: 1900, polygon: 1400 },
    { date: 'Aug', ethereum: 4500, avalanche: 2500, polygon: 1800 },
    { date: 'Sep', ethereum: 5000, avalanche: 2800, polygon: 2100 },
    { date: 'Oct', ethereum: 4800, avalanche: 2600, polygon: 1900 },
    { date: 'Nov', ethereum: 5200, avalanche: 3000, polygon: 2200 },
    { date: 'Dec', ethereum: 5500, avalanche: 3200, polygon: 2400 },
  ],
  protocolStats: {
    totalValueLocked: 65466520,
    totalBorrowed: 7000000,
    uniqueUsers: 12847,
    crossChainTx: 48293,
    avgHealthFactor: 2.14,
  },
  utilizationRates: [
    { asset: 'ETH', rate: 45 },
    { asset: 'USDC', rate: 72 },
    { asset: 'WBTC', rate: 38 },
    { asset: 'DAI', rate: 61 },
    { asset: 'AVAX', rate: 55 },
    { asset: 'MATIC', rate: 42 },
  ],
};

export const SECURITY_FEATURES = [
  { label: 'No Token Bridging', description: 'Assets never leave their native chain', icon: 'ShieldCheck' },
  { label: 'Message-Based Protocol', description: 'CCIP-powered cross-chain communication', icon: 'MessageSquare' },
  { label: 'Global State Synced', description: 'Single source of truth via GSM', icon: 'Globe' },
  { label: 'ZKP Ready', description: 'Zero-knowledge proof infrastructure planned', icon: 'Lock' },
];

export const MOCK_WALLET = {
  address: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
  shortAddress: '0x742d...bD18',
  balance: { ETH: 12.45, USDC: 25000, AVAX: 500, MATIC: 15000 },
};
