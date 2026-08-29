import React from 'react';
import { Activity, Clock3, Cpu, Layers, Percent, Target } from 'lucide-react';
import type { ProtocolStats } from '../types';
import { formatEth } from '../services/web3';

interface MetricsGridProps { stats: ProtocolStats | null; offsetSeconds: number; }

export const MetricsGrid: React.FC<MetricsGridProps> = ({ stats, offsetSeconds }) => {
  const offset = offsetSeconds % 600;
  const remain = 600 - offset;
  const progress = Math.min(100, Math.max(0, (offset / 600) * 100));
  const data = [
    ['Protocol block index', stats ? `#${stats.currentBlockIndex}` : '—', 'Public contract read', Layers],
    ['Chain block height', stats ? `#${stats.chainBlockNumber}` : '—', 'Latest RPC block', Activity],
    ['Epoch timer', `${offset}s / 600s`, `About ${remain}s to next epoch`, Clock3],
    ['Current work', stats ? formatEth(stats.totalWork) : '—', 'Public contract return value', Cpu],
    ['Target work', stats ? formatEth(stats.targetWork) : '—', 'Public contract return value', Target],
    ['Protocol rate', stats ? `${(stats.tollRateBps / 100).toFixed(2)}%` : '—', 'Public contract return value', Percent],
  ] as const;
  return <div className="metrics-grid">{data.map(([label, value, detail, Icon], index) => <div className="metric-card" key={label}>
    <div className="metric-card-header"><span className="metric-label">{label}</span><Icon className={index % 2 ? 'w-4 h-4 text-cyan-400' : 'w-4 h-4 text-amber-400'} /></div>
    <div className="metric-val-wrap"><span className="metric-val mono">{value}</span></div><span className="metric-sub">{detail}</span>
    {index === 2 && <div className="progress-bar-wrap"><div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${progress}%` }} /></div></div>}
  </div>)}</div>;
};
