import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import { MetricsGrid } from './components/MetricsGrid';
import { fetchProtocolStats } from './services/web3';
import type { ProtocolStats } from './types';

export default function App() {
  const [stats, setStats] = useState<ProtocolStats | null>(null);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const refresh = useCallback(async () => {
    setLoading(true);
    try { const next = await fetchProtocolStats(); setStats(next); setOffset(next.timeOffset); setError(null); }
    catch { setError('Public RPC data is unavailable. No wallet action was attempted.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); const request = window.setInterval(() => void refresh(), 15_000); return () => window.clearInterval(request); }, [refresh]);
  useEffect(() => { const timer = window.setInterval(() => setOffset(value => (value + 1) % 600), 1_000); return () => window.clearInterval(timer); }, []);
  return <main className="app-container">
    <header className="site-header"><div className="header-brand"><div className="brand-icon"><ShieldCheck className="w-5 h-5 text-emerald-400" /></div><div className="brand-text"><span className="brand-title">Chain Protocol Observer</span><span className="brand-subtitle">Read-only research dashboard</span></div></div><button className="key-btn" onClick={() => void refresh()} disabled={loading}><RefreshCw className="w-4 h-4" /><span>{loading ? 'Refreshing' : 'Refresh'}</span></button></header>
    <section className="hero-panel"><p className="eyebrow">RESEARCH BUILD · NO WALLET ACCESS</p><h1>Public-chain data, shown without transaction controls.</h1><p>This page only makes read calls to publicly configured RPC endpoints. It does not connect wallets, collect private keys, submit transactions, deploy contracts, or provide financial advice.</p>{error && <p className="error-text">{error}</p>}</section>
    <MetricsGrid stats={stats} offsetSeconds={offset} />
    <section className="research-note"><h2>Scope and privacy</h2><p>RPC providers can see your network request metadata, such as IP address and request time. Data may be delayed, incomplete, or incorrect. Verify all contract addresses and data with independent sources before relying on them.</p></section>
  </main>;
}
