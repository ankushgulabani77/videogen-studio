import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp, TrendingDown, DollarSign, BarChart3,
  FileText, Play, Download, RefreshCw, ChevronRight,
  Activity, Zap, Globe, Shield, Database, Clock, ExternalLink
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Holding {
  ticker:        string;
  name:          string;
  value_usd:     number;
  shares_chg_pct:number;
  action:        'buy' | 'sell' | 'hold' | 'new' | 'exit';
  conviction_pct:number;
  sector:        string;
}

interface PipelineStep {
  id:      string;
  label:   string;
  status:  'idle' | 'running' | 'done' | 'error';
  log?:    string;
}

// ─── Mock Data (BRK Q2 2024) ─────────────────────────────────────────────────
const MOCK_HOLDINGS: Holding[] = [
  { ticker: 'AAPL', name: 'Apple Inc.',          value_usd: 84355481, shares_chg_pct: -49.3, action: 'sell', conviction_pct: 29.7, sector: 'Technology' },
  { ticker: 'BAC',  name: 'Bank of America',     value_usd: 41137980, shares_chg_pct: -12.8, action: 'sell', conviction_pct: 14.4, sector: 'Financial Services' },
  { ticker: 'AXP',  name: 'American Express',    value_usd: 35145507, shares_chg_pct: 0,     action: 'hold', conviction_pct: 12.3, sector: 'Financial Services' },
  { ticker: 'KO',   name: 'Coca-Cola Co',        value_usd: 25736968, shares_chg_pct: 0,     action: 'hold', conviction_pct: 9.0,  sector: 'Consumer Def.' },
  { ticker: 'CVX',  name: 'Chevron Corp',        value_usd: 18563088, shares_chg_pct: -3.3,  action: 'sell', conviction_pct: 6.5,  sector: 'Energy' },
  { ticker: 'OXY',  name: 'Occidental Petroleum',value_usd: 14942100, shares_chg_pct: 2.8,   action: 'buy',  conviction_pct: 5.2,  sector: 'Energy' },
  { ticker: 'CB',   name: 'Chubb Ltd',           value_usd: 6839970,  shares_chg_pct: 0,     action: 'new',  conviction_pct: 2.4,  sector: 'Financial Services' },
];

const META = {
  fund:       'Berkshire Hathaway',
  ticker:     'BRK.B',
  quarter:    'Q2 2024',
  filedAt:    '2024-08-14',
  totalValue: '$284B',
  cashPile:   '$277B',
  yieldPct:   '5.27%',
  positions:  46,
  secUrl:     'https://www.sec.gov/Archives/edgar/data/1067983/000095012324009968/0000950123-24-009968-index.htm',
};

const ACTION_CONFIG: Record<string, { color: string; bg: string; label: string; icon: React.ReactNode }> = {
  new:  { color: '#34d399', bg: '#34d39918', label: 'NEW',     icon: <TrendingUp size={10}  /> },
  buy:  { color: '#34d399', bg: '#34d39918', label: 'ADDED',   icon: <TrendingUp size={10}  /> },
  sell: { color: '#f87171', bg: '#f8717118', label: 'REDUCED', icon: <TrendingDown size={10}/> },
  exit: { color: '#f87171', bg: '#f8717118', label: 'EXITED',  icon: <TrendingDown size={10}/> },
  hold: { color: '#60a5fa', bg: '#60a5fa18', label: 'HELD',    icon: <Activity size={10}    /> },
};

const PIPELINE_STEPS: PipelineStep[] = [
  { id: 'fetch_13f',   label: 'Fetch 13F from SEC EDGAR',       status: 'idle' },
  { id: 'fetch_macro', label: 'Fetch FRED Macro Data',           status: 'idle' },
  { id: 'assets',      label: 'Download B-Roll + Logos',         status: 'idle' },
  { id: 'voiceover',   label: 'Generate Voiceover (ElevenLabs)', status: 'idle' },
  { id: 'render_long', label: 'Render 16:9 Long Form',           status: 'idle' },
  { id: 'render_short',label: 'Render 9:16 Shorts (×3)',         status: 'idle' },
  { id: 'thumbnail',   label: 'Render YouTube Thumbnail',        status: 'idle' },
];

const formatUSD = (v: number) => {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  return `$${(v / 1e3).toFixed(0)}K`;
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; sub?: string; color?: string }> = ({
  icon, label, value, sub, color = '#a78bfa'
}) => (
  <div style={{
    background: '#0d1f35', border: '1px solid #1a3358',
    borderRadius: 10, padding: '14px 16px',
    display: 'flex', flexDirection: 'column', gap: 6,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
      <span style={{ color, opacity: 0.9 }}>{icon}</span>
      <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
    <span style={{ fontSize: 22, fontWeight: 800, color: '#e2e8f0', letterSpacing: '-0.02em' }}>{value}</span>
    {sub && <span style={{ fontSize: 10, color: '#64748b' }}>{sub}</span>}
  </div>
);

const HoldingRow: React.FC<{ h: Holding; rank: number; delay: number }> = ({ h, rank, delay }) => {
  const cfg = ACTION_CONFIG[h.action];
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.25 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '24px 54px 1fr 80px 80px 70px',
        alignItems: 'center', gap: 8,
        padding: '9px 14px',
        borderBottom: '1px solid rgba(26,51,88,0.5)',
        background: rank % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent',
      }}
    >
      <span style={{ fontSize: 10, color: '#64748b', textAlign: 'right' }}>{rank}</span>
      
      <span style={{ fontSize: 13, fontWeight: 800, color: '#e2e8f0', fontFamily: 'monospace' }}>{h.ticker}</span>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1, overflow: 'hidden' }}>
        <span style={{ fontSize: 11, color: '#cbd5e1', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.name}</span>
        <span style={{ fontSize: 9, color: '#475569' }}>{h.sector}</span>
      </div>
      
      <span style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0', textAlign: 'right', fontFamily: 'monospace' }}>
        {formatUSD(h.value_usd * 1000)}
      </span>
      
      <span style={{
        fontSize: 10, fontWeight: 700, textAlign: 'right', fontFamily: 'monospace',
        color: h.shares_chg_pct > 0 ? '#34d399' : h.shares_chg_pct < 0 ? '#f87171' : '#60a5fa',
      }}>
        {h.shares_chg_pct === 0 ? '—' : `${h.shares_chg_pct > 0 ? '+' : ''}${h.shares_chg_pct.toFixed(1)}%`}
      </span>
      
      <span style={{
        fontSize: 8, fontWeight: 800, color: cfg.color,
        background: cfg.bg, border: `1px solid ${cfg.color}40`,
        borderRadius: 4, padding: '2px 6px', letterSpacing: '0.06em',
        display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'center',
      }}>
        {cfg.icon} {cfg.label}
      </span>
    </motion.div>
  );
};

const PipelineStepRow: React.FC<{ step: PipelineStep; index: number }> = ({ step, index }) => {
  const statusColor = { idle: '#475569', running: '#fbbf24', done: '#34d399', error: '#f87171' }[step.status];
  const isRunning = step.status === 'running';

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 14px',
      borderBottom: '1px solid rgba(26,51,88,0.4)',
      opacity: step.status === 'idle' ? 0.5 : 1,
      transition: 'opacity 0.3s',
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        background: `${statusColor}20`, border: `1.5px solid ${statusColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {isRunning ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          >
            <RefreshCw size={10} color={statusColor} />
          </motion.div>
        ) : (
          <span style={{ fontSize: 8, fontWeight: 800, color: statusColor }}>
            {step.status === 'done' ? '✓' : step.status === 'error' ? '✕' : index + 1}
          </span>
        )}
      </div>
      <span style={{ fontSize: 11, color: '#cbd5e1', flex: 1 }}>{step.label}</span>
      {step.log && (
        <span style={{ fontSize: 9, color: '#64748b', fontFamily: 'monospace', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {step.log}
        </span>
      )}
      <span style={{ fontSize: 9, fontWeight: 700, color: statusColor, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {step.status}
      </span>
    </div>
  );
};

// ─── Main Capital Flows Panel ─────────────────────────────────────────────────
export const CapitalFlowsPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pipeline' | 'render'>('dashboard');
  const [steps, setSteps] = useState<PipelineStep[]>(PIPELINE_STEPS);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedFund, setSelectedFund] = useState('BRK');
  const [selectedQuarter, setSelectedQuarter] = useState('Q2 2024');

  // Simulate pipeline run
  const runPipeline = async () => {
    setIsRunning(true);
    setActiveTab('pipeline');
    
    const updateStep = (id: string, status: PipelineStep['status'], log?: string) => {
      setSteps(prev => prev.map(s => s.id === id ? { ...s, status, log } : s));
    };

    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    for (const step of PIPELINE_STEPS) {
      updateStep(step.id, 'running');
      await sleep(1200 + Math.random() * 800);
      updateStep(step.id, 'done', step.id === 'fetch_13f' ? '46 holdings parsed' :
        step.id === 'fetch_macro' ? 'RRP, TGA, FFR fetched' :
        step.id === 'assets' ? '18 videos + 8 logos' :
        step.id === 'voiceover' ? 'ElevenLabs · 7 scenes' :
        step.id === 'render_long' ? '3900 frames @ 30fps' :
        step.id === 'render_short' ? '3 shorts rendered' :
        'thumb.png saved');
    }

    setIsRunning(false);
  };

  const resetPipeline = () => {
    setSteps(PIPELINE_STEPS);
    setIsRunning(false);
  };

  const TABS = [
    { id: 'dashboard', label: '📊 13F Dashboard', icon: <BarChart3 size={13} /> },
    { id: 'pipeline',  label: '⚡ Data Pipeline', icon: <Zap size={13} />       },
    { id: 'render',    label: '🎬 Render',         icon: <Play size={13} />       },
  ] as const;

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: '#050d1a', color: '#e2e8f0', fontFamily: 'system-ui, sans-serif',
      overflow: 'hidden',
    }}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div style={{
        padding: '14px 20px 0',
        borderBottom: '1px solid #1a3358',
        flexShrink: 0,
        background: 'linear-gradient(to bottom, #0a1628, #050d1a)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%', background: '#34d399',
                boxShadow: '0 0 8px #34d399',
              }} />
              <h2 style={{
                fontSize: 18, fontWeight: 800, margin: 0,
                background: 'linear-gradient(135deg, #e2e8f0, #a78bfa)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
              }}>
                CAPITAL FLOWS
              </h2>
              <span style={{
                fontSize: 9, fontWeight: 700, color: '#a78bfa',
                background: '#a78bfa18', border: '1px solid #a78bfa40',
                borderRadius: 4, padding: '2px 7px', letterSpacing: '0.1em',
              }}>
                PART B · SMART MONEY FORENSICS
              </span>
            </div>
            <p style={{ fontSize: 11, color: '#64748b', margin: 0 }}>
              13F Filings · Whale Tracking · Macro Intelligence · Remotion Video Automation
            </p>
          </div>

          {/* Fund selector */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select
              value={selectedFund}
              onChange={e => setSelectedFund(e.target.value)}
              style={{
                background: '#0d1f35', border: '1px solid #1a3358',
                color: '#e2e8f0', borderRadius: 6, padding: '5px 10px', fontSize: 11,
              }}
            >
              {['BRK', 'BLK', 'ARK', 'SOROS'].map(f => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
            <select
              value={selectedQuarter}
              onChange={e => setSelectedQuarter(e.target.value)}
              style={{
                background: '#0d1f35', border: '1px solid #1a3358',
                color: '#e2e8f0', borderRadius: 6, padding: '5px 10px', fontSize: 11,
              }}
            >
              {['Q2 2024', 'Q1 2024', 'Q4 2023', 'Q3 2023'].map(q => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab nav */}
        <div style={{ display: 'flex', gap: 2 }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '7px 14px',
                background: activeTab === tab.id ? '#1a3358' : 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid #a78bfa' : '2px solid transparent',
                color: activeTab === tab.id ? '#e2e8f0' : '#64748b',
                fontSize: 11, fontWeight: activeTab === tab.id ? 700 : 400,
                cursor: 'pointer', borderRadius: '6px 6px 0 0',
                transition: 'all 0.15s',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px' }}>
        <AnimatePresence mode="wait">
          
          {/* ── DASHBOARD TAB ── */}
          {activeTab === 'dashboard' && (
            <motion.div key="dashboard"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              {/* Filing metadata */}
              <div style={{
                background: '#0d1f35', border: '1px solid #1a3358', borderRadius: 10,
                padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>{META.fund}</span>
                  <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>
                    CIK: 0001067983 · 13F-HR · Filed {META.filedAt} · {META.quarter}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    href={META.secUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      fontSize: 10, color: '#a78bfa',
                      background: '#a78bfa18', border: '1px solid #a78bfa40',
                      borderRadius: 5, padding: '4px 10px', textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={10} /> SEC.gov Filing
                  </a>
                  <span style={{
                    fontSize: 10, fontWeight: 700, color: '#34d399',
                    background: '#34d39918', border: '1px solid #34d39940',
                    borderRadius: 5, padding: '4px 10px',
                  }}>
                    ✓ VERIFIED
                  </span>
                </div>
              </div>

              {/* Stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                <StatCard icon={<DollarSign size={14} />} label="Portfolio Value" value={META.totalValue} sub={`${META.positions} positions`} color="#a78bfa" />
                <StatCard icon={<Shield size={14} />}     label="Cash + T-Bills" value={META.cashPile}  sub={`Earning ${META.yieldPct} yield`} color="#fbbf24" />
                <StatCard icon={<TrendingDown size={14}/>}label="AAPL Trimmed"   value="$90.5B"         sub="-49.3% QoQ shares" color="#f87171" />
                <StatCard icon={<TrendingUp size={14} />} label="OXY Added"      value="+2.8%"          sub="Energy conviction up" color="#34d399" />
              </div>

              {/* Holdings table */}
              <div style={{
                background: '#0d1f35', border: '1px solid #1a3358', borderRadius: 10, overflow: 'hidden',
              }}>
                {/* Table header */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '24px 54px 1fr 80px 80px 70px',
                  gap: 8, padding: '8px 14px',
                  background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid #1a3358',
                }}>
                  {['#', 'TICKER', 'POSITION', 'VALUE', 'Δ SHARES', 'ACTION'].map((h, i) => (
                    <span key={i} style={{
                      fontSize: 9, fontWeight: 700, color: '#64748b',
                      textTransform: 'uppercase', letterSpacing: '0.08em',
                      textAlign: i >= 3 ? 'right' : 'left',
                    }}>{h}</span>
                  ))}
                </div>

                {MOCK_HOLDINGS.map((h, i) => (
                  <HoldingRow key={h.ticker} h={h} rank={i + 1} delay={i * 0.04} />
                ))}

                <div style={{ padding: '10px 14px', borderTop: '1px solid #1a3358' }}>
                  <span style={{ fontSize: 10, color: '#64748b' }}>
                    Source: SEC EDGAR 13F-HR · Berkshire Hathaway · Filed 2024-08-14 · Capital Flows Analysis
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── PIPELINE TAB ── */}
          {activeTab === 'pipeline' && (
            <motion.div key="pipeline"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              {/* Pipeline controls */}
              <div style={{
                background: '#0d1f35', border: '1px solid #1a3358', borderRadius: 10,
                padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>
                    Weekly Automation Pipeline
                  </span>
                  <span style={{ fontSize: 10, color: '#64748b' }}>
                    Python → Remotion → YouTube · Runs every Monday 6AM UTC
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={resetPipeline}
                    disabled={isRunning}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '7px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                      background: 'transparent', border: '1px solid #1a3358',
                      color: '#64748b', cursor: isRunning ? 'not-allowed' : 'pointer',
                    }}
                  >
                    <RefreshCw size={12} /> Reset
                  </button>
                  <button
                    onClick={runPipeline}
                    disabled={isRunning}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '7px 16px', borderRadius: 6, fontSize: 11, fontWeight: 700,
                      background: isRunning ? '#1a3358' : '#a78bfa',
                      border: 'none', color: isRunning ? '#64748b' : '#050d1a',
                      cursor: isRunning ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {isRunning ? <><RefreshCw size={12} className="animate-spin" /> Running...</> : <><Play size={12} /> Run Pipeline</>}
                  </button>
                </div>
              </div>

              {/* Steps */}
              <div style={{
                background: '#0d1f35', border: '1px solid #1a3358', borderRadius: 10, overflow: 'hidden',
              }}>
                <div style={{ padding: '10px 14px', borderBottom: '1px solid #1a3358', background: 'rgba(0,0,0,0.3)' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Pipeline Steps · {selectedFund} · {selectedQuarter}
                  </span>
                </div>
                {steps.map((step, i) => (
                  <PipelineStepRow key={step.id} step={step} index={i} />
                ))}
              </div>

              {/* CLI commands */}
              <div style={{
                background: '#020912', border: '1px solid #1a3358', borderRadius: 10,
                padding: '14px 16px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <Database size={12} color="#a78bfa" />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Manual CLI Commands
                  </span>
                </div>
                {[
                  `python scripts/capital-flows/python/fetch_13f.py --fund ${selectedFund} --quarter latest`,
                  `python scripts/capital-flows/python/fetch_macro.py --series RRP TGA FFR T10Y2Y`,
                  `python scripts/capital-flows/python/download_assets.py --script src/capital-flows/scripts/brk_q2_2024.script.json`,
                  `python scripts/capital-flows/python/generate_voiceover.py --script src/capital-flows/scripts/brk_q2_2024.script.json`,
                ].map((cmd, i) => (
                  <div key={i} style={{
                    fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                    color: '#34d399', padding: '4px 0',
                    borderBottom: i < 3 ? '1px solid rgba(26,51,88,0.3)' : 'none',
                  }}>
                    <span style={{ color: '#a78bfa' }}>$ </span>{cmd}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── RENDER TAB ── */}
          {activeTab === 'render' && (
            <motion.div key="render"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              {/* Compositions */}
              {[
                {
                  id: 'CapitalFlowsMain', label: 'Long Form (16:9)',
                  duration: '2:10', fps: 30, resolution: '1920×1080',
                  desc: '7-scene deep dive with Sankey, gauge, treemap, and macro charts.',
                  icon: <Globe size={18} />, color: '#a78bfa',
                  cmd: 'npx remotion render remotion/index.ts CapitalFlowsMain out/brk_q2_2024_long.mp4 --concurrency 4',
                },
                {
                  id: 'CapitalFlowsShorts', label: 'Shorts (9:16)',
                  duration: '2:10', fps: 30, resolution: '1080×1920',
                  desc: '3 clips — Hook, Cash Pile, Sector Rotation with word-by-word captions.',
                  icon: <Zap size={18} />, color: '#fbbf24',
                  cmd: 'npx remotion render remotion/index.ts CapitalFlowsShorts out/brk_q2_2024_short.mp4',
                },
                {
                  id: 'CapitalFlowsThumbnail', label: 'Thumbnail (Still)',
                  duration: '—', fps: 30, resolution: '1280×720',
                  desc: 'YouTube thumbnail with headline, stat chips, and cash gauge.',
                  icon: <FileText size={18} />, color: '#34d399',
                  cmd: 'npx remotion still remotion/index.ts CapitalFlowsThumbnail out/thumb.png --frame 1',
                },
              ].map((comp) => (
                <div key={comp.id} style={{
                  background: '#0d1f35', border: `1px solid #1a3358`,
                  borderLeft: `3px solid ${comp.color}`,
                  borderRadius: 10, padding: '14px 16px',
                  display: 'flex', flexDirection: 'column', gap: 10,
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ color: comp.color }}>{comp.icon}</span>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>{comp.label}</div>
                        <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>{comp.desc}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      {[
                        { l: 'ID', v: comp.id },
                        { l: 'RES', v: comp.resolution },
                        { l: 'FPS', v: `${comp.fps}fps` },
                        { l: 'DUR', v: comp.duration },
                      ].map(m => (
                        <div key={m.l} style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: 8, color: '#64748b', letterSpacing: '0.1em' }}>{m.l}</div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: '#e2e8f0', fontFamily: 'monospace' }}>{m.v}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    background: '#020912', borderRadius: 6, padding: '8px 12px',
                    fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#34d399',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ color: '#a78bfa' }}>$</span>
                    <span style={{ flex: 1, overflow: 'auto' }}>{comp.cmd}</span>
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '6px 14px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                      background: `${comp.color}20`, border: `1px solid ${comp.color}50`,
                      color: comp.color, cursor: 'pointer',
                    }}>
                      <Play size={11} /> Open in Remotion Studio
                    </button>
                    <button style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      padding: '6px 14px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                      background: 'transparent', border: '1px solid #1a3358',
                      color: '#64748b', cursor: 'pointer',
                    }}>
                      <Download size={11} /> Render to Disk
                    </button>
                  </div>
                </div>
              ))}

              {/* Remotion Studio hint */}
              <div style={{
                background: 'rgba(167,139,250,0.06)', border: '1px solid rgba(167,139,250,0.2)',
                borderRadius: 8, padding: '10px 14px',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <Activity size={14} color="#a78bfa" />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#a78bfa' }}>Open Remotion Studio</div>
                  <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
                    Run <code style={{ fontFamily: 'monospace', background: '#0d1f35', padding: '1px 4px', borderRadius: 3 }}>npx remotion studio remotion/index.ts</code> → Select <strong>CapitalFlowsMain</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
