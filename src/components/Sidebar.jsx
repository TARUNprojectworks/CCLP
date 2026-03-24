import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Activity,
  BarChart3,
  Radio,
} from 'lucide-react';
import { useUIStore } from '../stores/uiStore';
import { useCCIPStore } from '../stores/ccipStore';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/positions', label: 'Positions', icon: Layers },
  { to: '/activity', label: 'Activity', icon: Activity },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar() {
  const location = useLocation();
  const simulationMode = useUIStore((s) => s.simulationMode);
  const toggleSimulation = useUIStore((s) => s.toggleSimulationMode);
  const isSimulating = useCCIPStore((s) => s.isSimulating);
  const startSim = useCCIPStore((s) => s.startSimulation);
  const stopSim = useCCIPStore((s) => s.stopSimulation);

  const handleSimToggle = () => {
    toggleSimulation();
    if (!simulationMode) {
      startSim();
    } else {
      stopSim();
    }
  };

  return (
    <aside
      style={{
        width: '220px',
        minHeight: '100vh',
        borderRight: '2px solid var(--color-ink)',
        backgroundColor: 'var(--color-white)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}
    >
      <div>
        {/* Logo */}
        <div
          style={{
            padding: '20px',
            borderBottom: '2px solid var(--color-ink)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                backgroundColor: 'var(--color-accent)',
                border: '2px solid var(--color-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: 'var(--color-white)', fontWeight: 900, fontSize: '14px', fontFamily: 'var(--font-mono)' }}>CL</span>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '16px', letterSpacing: '-0.02em', lineHeight: 1 }}>
                CORE-LINK
              </div>
              <div style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Cross-Chain Protocol
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ padding: '12px 0' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '13px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: isActive ? 'var(--color-accent)' : 'var(--color-ink)',
                  backgroundColor: isActive ? 'var(--color-surface)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--color-accent)' : '3px solid transparent',
                }}
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Simulation Toggle */}
      <div style={{ padding: '16px 20px', borderTop: '2px solid var(--color-ink)' }}>
        <button
          onClick={handleSimToggle}
          className={`brutal-btn brutal-btn-sm ${simulationMode ? 'brutal-btn-primary' : ''}`}
          style={{ width: '100%', fontSize: '11px' }}
        >
          <Radio size={14} />
          {simulationMode ? 'LIVE SIM: ON' : 'SIMULATION'}
        </button>
      </div>
    </aside>
  );
}
