import { Wallet, ChevronDown, RefreshCw } from 'lucide-react';
import { useWalletStore } from '../stores/walletStore';
import { useWallet } from '../hooks/useWallet';
import { useGSM } from '../hooks/useGSM';
import { CHAINS } from '../data/mockData';

export default function Header() {
  const { isConnected, shortAddress, isConnecting, selectedNetwork } = useWalletStore();
  const { connect, disconnect } = useWallet();
  const switchNetwork = useWalletStore((s) => s.switchNetwork);
  const gsm = useGSM();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 24px',
        borderBottom: '2px solid var(--color-ink)',
        backgroundColor: 'var(--color-white)',
        gap: '16px',
        flexWrap: 'wrap',
      }}
    >
      {/* Left: Tagline */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--color-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          Unified Cross-Chain Lending — No Bridges
        </span>
      </div>

      {/* Right: Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        {/* GSM Status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            border: '2px solid var(--color-ink)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 600,
          }}
        >
          <span className={`gsm-dot ${gsm.dotClass}`} />
          GSM: {gsm.label}
          <button
            onClick={gsm.refresh}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              display: 'flex',
              color: 'var(--color-ink)',
            }}
          >
            <RefreshCw size={12} />
          </button>
        </div>

        {/* Network Switcher */}
        <select
          className="brutal-select"
          value={selectedNetwork}
          onChange={(e) => switchNetwork(e.target.value)}
          style={{ width: 'auto', fontSize: '12px', padding: '6px 32px 6px 10px', fontFamily: 'var(--font-mono)' }}
        >
          {Object.values(CHAINS).map((chain) => (
            <option key={chain.id} value={chain.id}>
              {chain.name}
            </option>
          ))}
        </select>

        {/* Wallet */}
        {isConnected ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                padding: '6px 12px',
                border: '2px solid var(--color-ink)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 600,
                backgroundColor: 'var(--color-surface)',
              }}
            >
              {shortAddress}
            </div>
            <button className="brutal-btn brutal-btn-sm" onClick={disconnect} style={{ fontSize: '11px' }}>
              Disconnect
            </button>
          </div>
        ) : (
          <button
            className="brutal-btn brutal-btn-primary brutal-btn-sm"
            onClick={connect}
            disabled={isConnecting}
            style={{ fontSize: '11px' }}
          >
            <Wallet size={14} />
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>
    </header>
  );
}
