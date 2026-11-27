import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export const NuclearPowerCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 90,
        width: 680,
        backgroundColor: TOKENS.GLASS_BG,
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: TOKENS.GLASS_BORDER,
        borderLeft: `6px solid ${TOKENS.PEACH}`,
        borderRadius: 18,
        padding: '28px 36px',
        transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
        opacity: interpolate(entrance, [0, 1], [0, 1]),
        boxShadow: 'none',
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <span
          style={{
            backgroundColor: TOKENS.PEACH,
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: '1px',
            padding: '4px 12px',
            borderRadius: 20,
            textTransform: 'uppercase',
          }}
        >
          Thermodynamic Benchmark
        </span>
        <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: 600 }}>
          Three Mile Island Unit 1 Restart
        </span>
      </div>

      <h2
        style={{
          margin: 0,
          color: '#FFFFFF',
          fontSize: 34,
          fontWeight: 900,
          fontFamily: 'Inter, system-ui, sans-serif',
          letterSpacing: '-0.5px',
          textShadow: '0 2px 10px rgba(0,0,0,0.85)',
        }}
      >
        THE 5-GIGAWATT NUCLEAR WALL
      </h2>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 14 }}>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1,
            textShadow: '0 4px 16px rgba(0,0,0,0.85)',
          }}
        >
          5,000
        </div>
        <div style={{ color: TOKENS.PEACH_LIGHT, fontSize: 26, fontWeight: 800, letterSpacing: '1px' }}>
          MEGAWATTS BASELOAD
        </div>
      </div>

      <div
        style={{
          marginTop: 18,
          paddingTop: 16,
          borderTop: '1px solid rgba(255, 255, 255, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={TOKENS.PEACH} strokeWidth="2.5">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 700 }}>
            Equivalent to 5 full-scale nuclear reactors at 100% capacity
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: 15, fontWeight: 600 }}>
            Crane Clean Energy Center: 837 MW contract with Constellation Energy
          </span>
        </div>
      </div>
    </div>
  );
};

