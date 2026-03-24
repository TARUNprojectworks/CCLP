import { CHAINS } from '../data/mockData';

export default function ChainBadge({ chain }) {
  const config = CHAINS[chain];
  if (!config) return <span>{chain}</span>;

  return (
    <span className={`chain-badge ${config.badgeClass}`}>
      {config.symbol}
    </span>
  );
}
