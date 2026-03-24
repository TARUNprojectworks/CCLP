import { useEffect } from 'react';
import { useLendingStore } from '../stores/lendingStore';
import ChainBadge from '../components/ChainBadge';
import Skeleton from '../components/Skeleton';

function formatUSD(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value);
}

export default function Positions() {
  const { positions, isLoading, loadPositions, stats } = useLendingStore();

  useEffect(() => {
    if (positions.length === 0) loadPositions();
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>GLOBAL POSITIONS</h1>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginBottom: '24px' }}>
        Unified multi-chain position table
      </p>

      {stats && (
        <div style={{ display: 'flex', gap: '24px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            <span style={{ color: 'var(--color-muted)' }}>NET WORTH: </span>
            <span style={{ fontWeight: 700 }}>{formatUSD(stats.netWorth)}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            <span style={{ color: 'var(--color-muted)' }}>POSITIONS: </span>
            <span style={{ fontWeight: 700 }}>{positions.length}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            <span style={{ color: 'var(--color-muted)' }}>CHAINS: </span>
            <span style={{ fontWeight: 700 }}>{stats.activeChains.length}</span>
          </div>
        </div>
      )}

      <div className="brutal-card" style={{ padding: 0, overflow: 'auto' }}>
        {isLoading ? (
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} height="40px" />)}
          </div>
        ) : (
          <table className="brutal-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Chain</th>
                <th style={{ textAlign: 'right' }}>Collateral</th>
                <th style={{ textAlign: 'right' }}>Coll. Value</th>
                <th style={{ textAlign: 'right' }}>Borrowed</th>
                <th style={{ textAlign: 'right' }}>Borr. Value</th>
                <th style={{ textAlign: 'right' }}>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos, i) => {
                const utilization = pos.collateralValue > 0
                  ? ((pos.borrowedValue / pos.collateralValue) * 100).toFixed(1)
                  : '0.0';
                const utilNum = parseFloat(utilization);
                let utilColor = 'var(--color-safe)';
                if (utilNum > 70) utilColor = 'var(--color-danger)';
                else if (utilNum > 40) utilColor = 'var(--color-risk)';

                return (
                  <tr key={`${pos.asset}-${pos.chain}-${i}`}>
                    <td style={{ fontWeight: 700 }}>{pos.asset}</td>
                    <td><ChainBadge chain={pos.chain} /></td>
                    <td style={{ textAlign: 'right' }}>{pos.collateral.toLocaleString()}</td>
                    <td style={{ textAlign: 'right' }}>{formatUSD(pos.collateralValue)}</td>
                    <td style={{ textAlign: 'right' }}>{pos.borrowed.toLocaleString()}</td>
                    <td style={{ textAlign: 'right' }}>{formatUSD(pos.borrowedValue)}</td>
                    <td style={{ textAlign: 'right' }}>
                      <span style={{ color: utilColor, fontWeight: 600 }}>
                        {utilization}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
