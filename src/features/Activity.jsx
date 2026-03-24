import { useEffect, useRef } from 'react';
import { useCCIPStore } from '../stores/ccipStore';

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function getTypeClass(type) {
  switch (type) {
    case 'deposit': return 'log-type-deposit';
    case 'sync': return 'log-type-sync';
    case 'credit': return 'log-type-credit';
    case 'borrow': return 'log-type-borrow';
    case 'error': return 'log-type-error';
    default: return '';
  }
}

export default function Activity() {
  const logs = useCCIPStore((s) => s.logs);
  const isSimulating = useCCIPStore((s) => s.isSimulating);
  const logEndRef = useRef(null);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'auto' });
    }
  }, [logs]);

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <h1 style={{ fontSize: '24px' }}>CCIP TELEMETRY</h1>
        {isSimulating && (
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-accent)',
            border: '2px solid var(--color-accent)', padding: '2px 8px', fontWeight: 700,
          }}>
            ● LIVE
          </span>
        )}
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginBottom: '24px' }}>
        Cross-chain message relay log — Global State Manager
      </p>

      {/* Architecture Map */}
      <div className="brutal-card" style={{ marginBottom: '24px', padding: '24px' }}>
        <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '20px' }}>
          Architecture — Hub & Spoke Model
        </h3>
        <svg viewBox="0 0 600 250" style={{ width: '100%', maxWidth: '600px', margin: '0 auto', display: 'block' }}>
          {/* Connection Lines */}
          <line x1="300" y1="125" x2="100" y2="60" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8,4">
            <animate attributeName="stroke-dashoffset" from="24" to="0" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="300" y1="125" x2="100" y2="190" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8,4">
            <animate attributeName="stroke-dashoffset" from="24" to="0" dur="2s" repeatCount="indefinite" />
          </line>
          <line x1="300" y1="125" x2="500" y2="60" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8,4">
            <animate attributeName="stroke-dashoffset" from="24" to="0" dur="2.5s" repeatCount="indefinite" />
          </line>
          <line x1="300" y1="125" x2="500" y2="190" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8,4">
            <animate attributeName="stroke-dashoffset" from="24" to="0" dur="2.5s" repeatCount="indefinite" />
          </line>

          {/* Arrow markers */}
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <polygon points="0 0, 8 3, 0 6" fill="#FF4F00" />
            </marker>
          </defs>

          {/* Message flow arrows */}
          <line x1="260" y1="105" x2="140" y2="65" stroke="#FF4F00" strokeWidth="2" markerEnd="url(#arrow)" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="260" y1="145" x2="140" y2="185" stroke="#FF4F00" strokeWidth="2" markerEnd="url(#arrow)" opacity="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3.5s" repeatCount="indefinite" />
          </line>

          {/* Hub — Ethereum GSM */}
          <rect x="245" y="85" width="110" height="80" fill="#627EEA" stroke="#1A1A1A" strokeWidth="3" />
          <text x="300" y="115" textAnchor="middle" fill="white" fontFamily="Inter Tight" fontWeight="800" fontSize="14">ETHEREUM</text>
          <text x="300" y="135" textAnchor="middle" fill="white" fontFamily="IBM Plex Mono" fontWeight="600" fontSize="10">GSM HUB</text>
          <text x="300" y="155" textAnchor="middle" fill="white" fontFamily="IBM Plex Mono" fontSize="9" opacity="0.8">Global State</text>

          {/* Spoke — Avalanche */}
          <rect x="50" y="30" width="100" height="60" fill="#E84142" stroke="#1A1A1A" strokeWidth="2" />
          <text x="100" y="55" textAnchor="middle" fill="white" fontFamily="Inter Tight" fontWeight="700" fontSize="12">AVALANCHE</text>
          <text x="100" y="72" textAnchor="middle" fill="white" fontFamily="IBM Plex Mono" fontSize="9">Spoke</text>

          {/* Spoke — Polygon */}
          <rect x="50" y="160" width="100" height="60" fill="#8247E5" stroke="#1A1A1A" strokeWidth="2" />
          <text x="100" y="185" textAnchor="middle" fill="white" fontFamily="Inter Tight" fontWeight="700" fontSize="12">POLYGON</text>
          <text x="100" y="202" textAnchor="middle" fill="white" fontFamily="IBM Plex Mono" fontSize="9">Spoke</text>

          {/* CCIP Labels */}
          <rect x="430" y="35" width="140" height="50" fill="none" stroke="#1A1A1A" strokeWidth="1" strokeDasharray="4,2" />
          <text x="500" y="55" textAnchor="middle" fill="#1A1A1A" fontFamily="IBM Plex Mono" fontWeight="600" fontSize="10">CCIP MESSAGES</text>
          <text x="500" y="72" textAnchor="middle" fill="#888" fontFamily="IBM Plex Mono" fontSize="9">No Token Bridging</text>

          <rect x="430" y="165" width="140" height="50" fill="none" stroke="#1A1A1A" strokeWidth="1" strokeDasharray="4,2" />
          <text x="500" y="185" textAnchor="middle" fill="#1A1A1A" fontFamily="IBM Plex Mono" fontWeight="600" fontSize="10">STATE SYNC</text>
          <text x="500" y="202" textAnchor="middle" fill="#888" fontFamily="IBM Plex Mono" fontSize="9">Message-Based Only</text>
        </svg>
      </div>

      {/* Log Terminal */}
      <div className="brutal-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{
          padding: '10px 16px',
          borderBottom: '2px solid var(--color-ink)',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span>Message Relay Log</span>
          <span style={{ color: 'var(--color-muted)' }}>{logs.length} entries</span>
        </div>
        <div className="log-terminal" style={{ minHeight: '300px' }}>
          {logs.length === 0 ? (
            <div style={{ color: 'var(--color-muted)', textAlign: 'center', padding: '40px' }}>
              No log entries yet. Enable simulation or perform an action.
            </div>
          ) : (
            logs.map((entry) => (
              <div key={entry.id} className="log-entry">
                <span className="log-timestamp">[{formatTime(entry.timestamp)}]</span>
                <span className={getTypeClass(entry.type)} style={{ fontWeight: 600, minWidth: '200px' }}>
                  {entry.message}
                </span>
                <span style={{ color: '#aaa' }}>{entry.detail}</span>
              </div>
            ))
          )}
          <div ref={logEndRef} />
        </div>
      </div>
    </div>
  );
}
