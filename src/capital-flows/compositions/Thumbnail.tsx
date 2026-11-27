import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { COLORS } from '../lib/constants';
import { TerminalGrid }   from '../components/three/TerminalGrid';
import { CashPileGauge }  from '../components/charts/CashPileGauge';

interface ThumbnailProps {
  title?:    string;
  subtitle?: string;
  eyebrow?:  string;
  cashB?:    number;
  yieldPct?: number;
}

export const CapitalFlowsThumbnail: React.FC<ThumbnailProps> = ({
  title    = 'BUFFETT SOLD $90B OF APPLE',
  subtitle = 'What The Oracle Knows That You Don\'t',
  eyebrow  = 'BERKSHIRE 13F Q2 2024',
  cashB    = 277,
  yieldPct = 5.27,
}) => {
  const frame   = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const p       = spring({ frame, fps, config: { damping: 22, stiffness: 70 } });

  return (
    <AbsoluteFill style={{ background: COLORS.bg, fontFamily: 'Space Grotesk, sans-serif' }}>
      <TerminalGrid width={width} height={height} density={18} />

      {/* Left: Text block */}
      <div style={{
        position: 'absolute', left: 64, top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 640,
      }}>
        {/* Eyebrow */}
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 16, fontWeight: 700, color: COLORS.accent,
          letterSpacing: '0.12em', opacity: p,
          textTransform: 'uppercase',
        }}>
          {eyebrow}
        </span>

        {/* Headline */}
        <h1 style={{
          fontSize: 68, fontWeight: 900, lineHeight: 1.05, margin: 0,
          color: COLORS.text,
          background: `linear-gradient(135deg, ${COLORS.text} 0%, ${COLORS.accent} 100%)`,
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          opacity: p,
        }}>
          {title}
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 22, color: COLORS.textMuted, margin: 0,
          fontWeight: 500, opacity: p * 0.9,
        }}>
          {subtitle}
        </p>

        {/* Stat chips */}
        <div style={{ display: 'flex', gap: 12, marginTop: 8, opacity: p }}>
          {[
            { label: 'SOLD', value: '$90.5B', color: COLORS.sell },
            { label: 'CASH', value: `$${cashB}B`, color: COLORS.gold },
            { label: 'T-BILL YIELD', value: `${yieldPct}%`, color: COLORS.buy },
          ].map((chip) => (
            <div key={chip.label} style={{
              background: `${chip.color}18`,
              border: `1.5px solid ${chip.color}60`,
              borderRadius: 8, padding: '8px 16px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}>
              <span style={{ fontSize: 10, color: chip.color, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em' }}>{chip.label}</span>
              <span style={{ fontSize: 24, fontWeight: 800, color: chip.color }}>{chip.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Gauge */}
      <div style={{
        position: 'absolute', right: 48, top: '50%',
        transform: 'translateY(-50%)',
        opacity: p,
      }}>
        <CashPileGauge cashBillions={cashB} yieldPct={yieldPct} label="WAR CHEST" width={480} height={440} />
      </div>

      {/* Channel badge */}
      <div style={{
        position: 'absolute', bottom: 28, right: 28,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 13, color: COLORS.text,
        background: COLORS.accent, borderRadius: 6,
        padding: '6px 14px', fontWeight: 700,
        letterSpacing: '0.08em',
      }}>
        CAPITAL FLOWS
      </div>
    </AbsoluteFill>
  );
};
