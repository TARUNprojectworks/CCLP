import { useState, useEffect } from 'react';
import { analyticsService } from '../services/analyticsService';
import Skeleton from '../components/Skeleton';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend,
  BarChart, Bar,
} from 'recharts';

function formatUSD(value) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
}

export default function Analytics() {
  const [liquidity, setLiquidity] = useState(null);
  const [trends, setTrends] = useState(null);
  const [protocolStats, setProtocolStats] = useState(null);
  const [utilization, setUtilization] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      analyticsService.getLiquidityByChain(),
      analyticsService.getBorrowTrends(),
      analyticsService.getProtocolStats(),
      analyticsService.getUtilizationRates(),
    ]).then(([liq, tr, ps, util]) => {
      setLiquidity(liq);
      setTrends(tr);
      setProtocolStats(ps);
      setUtilization(util);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>ANALYTICS</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="brutal-card"><Skeleton height="200px" /></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>ANALYTICS</h1>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginBottom: '24px' }}>
        Protocol-wide metrics and trends
      </p>

      {/* Protocol Stats */}
      {protocolStats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '24px' }}>
          {[
            { label: 'TVL', value: formatUSD(protocolStats.totalValueLocked) },
            { label: 'Total Borrowed', value: formatUSD(protocolStats.totalBorrowed) },
            { label: 'Unique Users', value: protocolStats.uniqueUsers.toLocaleString() },
            { label: 'Cross-Chain Tx', value: protocolStats.crossChainTx.toLocaleString() },
            { label: 'Avg Health Factor', value: protocolStats.avgHealthFactor.toFixed(2) },
          ].map((stat, i) => (
            <div key={i} style={{
              padding: '14px 16px',
              border: '2px solid var(--color-ink)',
              backgroundColor: 'var(--color-white)',
              boxShadow: 'var(--shadow-brutal-sm)',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                {stat.label}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700 }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Liquidity by Chain */}
        <div className="brutal-card">
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
            Liquidity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={liquidity}
                dataKey="value"
                nameKey="chain"
                cx="50%"
                cy="50%"
                outerRadius={90}
                strokeWidth={2}
                stroke="#1A1A1A"
              >
                {liquidity.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ border: '2px solid #1A1A1A', borderRadius: 0, fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                formatter={(v) => formatUSD(v)}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '8px' }}>
            {liquidity.map((entry, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                <div style={{ width: '10px', height: '10px', backgroundColor: entry.color, border: '1px solid var(--color-ink)' }} />
                {entry.chain}
              </div>
            ))}
          </div>
        </div>

        {/* Borrow Trends */}
        <div className="brutal-card">
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
            Borrow Trends (Monthly)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trends}>
              <CartesianGrid strokeDasharray="4 4" stroke="#E0E0E0" />
              <XAxis dataKey="date" tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} />
              <YAxis tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ border: '2px solid #1A1A1A', borderRadius: 0, fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                formatter={(v) => formatUSD(v)}
              />
              <Legend wrapperStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} />
              <Line type="stepAfter" dataKey="ethereum" stroke="#627EEA" strokeWidth={2} dot={false} />
              <Line type="stepAfter" dataKey="avalanche" stroke="#E84142" strokeWidth={2} dot={false} />
              <Line type="stepAfter" dataKey="polygon" stroke="#8247E5" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Utilization Rates */}
        <div className="brutal-card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
            Asset Utilization Rates
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={utilization} barSize={40}>
              <XAxis dataKey="asset" tick={{ fontFamily: 'IBM Plex Mono', fontSize: 12 }} />
              <YAxis tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{ border: '2px solid #1A1A1A', borderRadius: 0, fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                formatter={(v) => `${v}%`}
              />
              <Bar dataKey="rate" name="Utilization" fill="var(--color-ink)">
                {utilization.map((entry, i) => (
                  <Cell key={i} fill={entry.rate > 60 ? '#FF4F00' : '#1A1A1A'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
