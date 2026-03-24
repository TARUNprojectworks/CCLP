import { useEffect } from 'react';
import { useLendingStore } from '../stores/lendingStore';
import { ShieldCheck, MessageSquare, Globe, Lock, TrendingUp, TrendingDown, Heart, Link2 } from 'lucide-react';
import Skeleton from '../components/Skeleton';
import { CHAINS, SECURITY_FEATURES } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const iconMap = { ShieldCheck, MessageSquare, Globe, Lock };

function formatUSD(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value);
}

function HealthIndicator({ factor }) {
  let color, label;
  if (factor >= 2) { color = 'var(--color-safe)'; label = 'SAFE'; }
  else if (factor >= 1.2) { color = 'var(--color-risk)'; label = 'AT RISK'; }
  else { color = 'var(--color-danger)'; label = 'DANGER'; }

  const percent = Math.min((factor / 4) * 100, 100);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 700, color }}>
          {factor.toFixed(2)}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700,
          color, padding: '2px 8px', border: `2px solid ${color}`, alignSelf: 'center',
        }}>
          {label}
        </span>
      </div>
      <div className="health-bar">
        <div className="health-bar-fill" style={{ width: `${percent}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { stats, isLoading, loadPositions, positions } = useLendingStore();

  useEffect(() => {
    loadPositions();
  }, []);

  // Collateral vs Borrowed by chain
  const chartData = Object.keys(CHAINS).map((chainId) => {
    const chainPositions = positions.filter((p) => p.chain === chainId);
    return {
      name: CHAINS[chainId].symbol,
      collateral: chainPositions.reduce((s, p) => s + p.collateralValue, 0),
      borrowed: chainPositions.reduce((s, p) => s + p.borrowedValue, 0),
      color: CHAINS[chainId].color,
    };
  });

  if (isLoading || !stats) {
    return (
      <div style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>GLOBAL LEDGER</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="brutal-card">
              <Skeleton height="14px" width="100px" />
              <div style={{ marginTop: '12px' }}><Skeleton height="32px" width="160px" /></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '4px' }}>GLOBAL LEDGER</h1>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginBottom: '24px' }}>
        Unified position across all connected chains
      </p>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="brutal-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <TrendingUp size={16} color="var(--color-safe)" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Total Collateral
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 700 }}>
            {formatUSD(stats.totalCollateral)}
          </div>
        </div>

        <div className="brutal-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <TrendingDown size={16} color="var(--color-accent)" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Total Borrowed
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 700 }}>
            {formatUSD(stats.totalBorrowed)}
          </div>
        </div>

        <div className="brutal-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Heart size={16} color="var(--color-ink)" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Health Factor
            </span>
          </div>
          <HealthIndicator factor={stats.healthFactor} />
        </div>

        <div className="brutal-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Link2 size={16} color="var(--color-ink)" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Active Chains
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
            {stats.activeChains.map((chain) => (
              <span key={chain} className={`chain-badge ${CHAINS[chain]?.badgeClass || ''}`}>
                {CHAINS[chain]?.name || chain}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Chart + Security */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Collateral vs Borrowed Chart */}
        <div className="brutal-card">
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
            Collateral vs Borrowed by Chain
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barGap={4}>
              <XAxis dataKey="name" tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} />
              <YAxis tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ border: '2px solid #1A1A1A', borderRadius: 0, fontFamily: 'IBM Plex Mono', fontSize: 12 }}
                formatter={(v) => formatUSD(v)}
              />
              <Bar dataKey="collateral" name="Collateral" fill="var(--color-ink)" />
              <Bar dataKey="borrowed" name="Borrowed" fill="var(--color-accent)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Security Indicators */}
        <div className="brutal-card">
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
            Security Protocol
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SECURITY_FEATURES.map((feat, i) => {
              const Icon = iconMap[feat.icon] || ShieldCheck;
              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 14px',
                    border: '2px solid var(--color-ink)',
                    backgroundColor: 'var(--color-surface)',
                  }}
                >
                  <Icon size={18} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px' }}>{feat.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-muted)' }}>
                      {feat.description}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
