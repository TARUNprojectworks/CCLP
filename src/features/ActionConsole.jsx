import { useState, useEffect } from 'react';
import { useLendingStore } from '../stores/lendingStore';
import { useCCIPStore } from '../stores/ccipStore';
import { useUIStore } from '../stores/uiStore';
import { lendingService } from '../services/lendingService';
import { CHAINS, CHAIN_ASSETS, ASSETS } from '../data/mockData';
import { ArrowDownToLine, ArrowUpFromLine, Loader2 } from 'lucide-react';

function formatUSD(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(value);
}

function DepositTab() {
  const [chain, setChain] = useState('ethereum');
  const [asset, setAsset] = useState('');
  const [amount, setAmount] = useState('');
  const deposit = useLendingStore((s) => s.deposit);
  const txStatus = useLendingStore((s) => s.txStatus);
  const txMessage = useLendingStore((s) => s.txMessage);
  const clearTx = useLendingStore((s) => s.clearTxStatus);
  const simulateDeposit = useCCIPStore((s) => s.simulateDepositFlow);
  const addToast = useUIStore((s) => s.addToast);

  const assets = CHAIN_ASSETS[chain] || [];

  useEffect(() => {
    setAsset(assets[0] || '');
  }, [chain]);

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    try {
      await deposit(chain, asset, amount);
      simulateDeposit(chain, asset, amount);
      addToast('success', `Deposited ${amount} ${asset} on ${CHAINS[chain].name}`);
      setAmount('');
    } catch (err) {
      addToast('error', err.message);
    }
    setTimeout(clearTx, 3000);
  };

  const price = ASSETS[asset]?.price || 0;
  const estimatedValue = parseFloat(amount || 0) * price;

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Chain */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Select Chain
        </label>
        <select className="brutal-select" value={chain} onChange={(e) => setChain(e.target.value)}>
          {Object.values(CHAINS).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Asset */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Select Asset
        </label>
        <select className="brutal-select" value={asset} onChange={(e) => setAsset(e.target.value)}>
          {assets.map((a) => (
            <option key={a} value={a}>{a} — {ASSETS[a]?.name}</option>
          ))}
        </select>
      </div>

      {/* Amount */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Amount
        </label>
        <input
          className="brutal-input"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="any"
        />
        {amount && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginTop: '6px' }}>
            ≈ {formatUSD(estimatedValue)}
          </div>
        )}
      </div>

      {/* Deposit Button */}
      <button
        className="brutal-btn brutal-btn-primary"
        onClick={handleDeposit}
        disabled={!amount || parseFloat(amount) <= 0 || txStatus === 'pending'}
        style={{ width: '100%', padding: '14px' }}
      >
        {txStatus === 'pending' ? (
          <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</>
        ) : (
          <><ArrowDownToLine size={16} /> Deposit {asset}</>
        )}
      </button>

      {/* TX Status */}
      {txStatus && txStatus !== 'pending' && (
        <div style={{
          padding: '10px 14px',
          border: '2px solid var(--color-ink)',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          backgroundColor: txStatus === 'success' ? 'var(--color-safe)' : 'var(--color-danger)',
          color: 'var(--color-white)',
        }}>
          {txMessage}
        </div>
      )}
    </div>
  );
}

function BorrowTab() {
  const [sourceChain, setSourceChain] = useState('ethereum');
  const [destChain, setDestChain] = useState('avalanche');
  const [asset, setAsset] = useState('');
  const [amount, setAmount] = useState('');
  const [creditAllowance, setCreditAllowance] = useState(0);
  const borrow = useLendingStore((s) => s.borrow);
  const getCreditAllowance = useLendingStore((s) => s.getCreditAllowance);
  const txStatus = useLendingStore((s) => s.txStatus);
  const txMessage = useLendingStore((s) => s.txMessage);
  const clearTx = useLendingStore((s) => s.clearTxStatus);
  const simulateBorrow = useCCIPStore((s) => s.simulateBorrowFlow);
  const addToast = useUIStore((s) => s.addToast);

  const destAssets = CHAIN_ASSETS[destChain] || [];

  useEffect(() => {
    setAsset(destAssets[0] || '');
  }, [destChain]);

  useEffect(() => {
    getCreditAllowance(destChain).then(setCreditAllowance);
  }, [destChain]);

  const handleBorrow = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    try {
      await borrow(sourceChain, destChain, asset, amount);
      simulateBorrow(sourceChain, destChain, asset, amount);
      addToast('success', `Borrowed ${amount} ${asset} on ${CHAINS[destChain].name}`);
      setAmount('');
    } catch (err) {
      addToast('error', err.message);
    }
    setTimeout(clearTx, 3000);
  };

  const price = ASSETS[asset]?.price || 0;
  const estimatedValue = parseFloat(amount || 0) * price;

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Credit Allowance */}
      <div style={{
        padding: '12px 16px',
        border: '2px solid var(--color-accent)',
        backgroundColor: 'var(--color-bg)',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '4px' }}>
          Cross-Chain Credit Allowance
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 700, color: 'var(--color-accent)' }}>
          {formatUSD(creditAllowance)}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-muted)', marginTop: '2px' }}>
          Based on collateral from other chains (65% LTV)
        </div>
      </div>

      {/* Source Chain (collateral chain) */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Collateral Chain
        </label>
        <select className="brutal-select" value={sourceChain} onChange={(e) => setSourceChain(e.target.value)}>
          {Object.values(CHAINS).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Dest Chain */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Borrow On Chain
        </label>
        <select className="brutal-select" value={destChain} onChange={(e) => setDestChain(e.target.value)}>
          {Object.values(CHAINS).filter((c) => c.id !== sourceChain).map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Asset */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Borrow Asset
        </label>
        <select className="brutal-select" value={asset} onChange={(e) => setAsset(e.target.value)}>
          {destAssets.map((a) => (
            <option key={a} value={a}>{a} — {ASSETS[a]?.name}</option>
          ))}
        </select>
      </div>

      {/* Amount */}
      <div>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '6px', display: 'block' }}>
          Amount
        </label>
        <input
          className="brutal-input"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="any"
        />
        {amount && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-muted)', marginTop: '6px' }}>
            ≈ {formatUSD(estimatedValue)}
          </div>
        )}
      </div>

      {/* Borrow Button */}
      <button
        className="brutal-btn brutal-btn-primary"
        onClick={handleBorrow}
        disabled={!amount || parseFloat(amount) <= 0 || txStatus === 'pending'}
        style={{ width: '100%', padding: '14px' }}
      >
        {txStatus === 'pending' ? (
          <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Processing...</>
        ) : (
          <><ArrowUpFromLine size={16} /> Borrow {asset}</>
        )}
      </button>

      {/* TX Status */}
      {txStatus && txStatus !== 'pending' && (
        <div style={{
          padding: '10px 14px',
          border: '2px solid var(--color-ink)',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          backgroundColor: txStatus === 'success' ? 'var(--color-safe)' : 'var(--color-danger)',
          color: 'var(--color-white)',
        }}>
          {txMessage}
        </div>
      )}
    </div>
  );
}

export default function ActionConsole() {
  const [activeTab, setActiveTab] = useState('deposit');

  return (
    <div className="brutal-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="brutal-tabs">
        <button
          className={`brutal-tab ${activeTab === 'deposit' ? 'brutal-tab-active' : ''}`}
          onClick={() => setActiveTab('deposit')}
        >
          <ArrowDownToLine size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Deposit
        </button>
        <button
          className={`brutal-tab ${activeTab === 'borrow' ? 'brutal-tab-active' : ''}`}
          onClick={() => setActiveTab('borrow')}
        >
          <ArrowUpFromLine size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Borrow
        </button>
      </div>
      {activeTab === 'deposit' ? <DepositTab /> : <BorrowTab />}
    </div>
  );
}
