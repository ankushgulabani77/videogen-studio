import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface SpecRow {
  label: string;
  val4090: string;
  val5070: string;
  winner: '4090' | '5070' | 'neutral';
  highlightTag?: string;
}

const SPECS: SpecRow[] = [
  {
    label: 'VRAM BUFFER',
    val4090: '24 GB GDDR6X',
    val5070: '12 GB GDDR7',
    winner: '4090',
    highlightTag: '50% LESS BUFFER',
  },
  {
    label: 'BUS WIDTH',
    val4090: '384-Bit',
    val5070: '192-Bit',
    winner: '4090',
  },
  {
    label: 'BANDWIDTH',
    val4090: '1,008 GB/s',
    val5070: '672 GB/s',
    winner: '4090',
  },
  {
    label: 'TDP POWER',
    val4090: '450 Watts',
    val5070: '250 Watts',
    winner: '5070',
    highlightTag: '-44% POWER',
  },
];

export const Dave2DSpecClash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 100 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 1080,
        left: 40,
        right: 40,
        backgroundColor: 'rgba(8, 12, 20, 0.94)',
        backdropFilter: 'blur(24px)',
        borderRadius: 28,
        border: '1px solid rgba(118, 185, 0, 0.35)',
        padding: '24px 28px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(118, 185, 0, 0.1)',
        transform: `translateY(${(1 - cardSpring) * 40}px)`,
        opacity: cardSpring,
      }}
    >
      {/* Category Tag */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 800,
            color: '#76B900',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          HARDWARE BUFFER REALITY
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          RAW SILICON COMPARISON
        </span>
      </div>

      {/* Column Headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1.6fr 1.6fr',
          paddingBottom: 14,
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <div style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: 20, fontWeight: 700 }}>SPEC</div>
        <div style={{ color: '#93C5FD', fontSize: 24, fontWeight: 900, textAlign: 'center' }}>
          RTX 4090
          <div style={{ fontSize: 17, color: 'rgba(255, 255, 255, 0.4)', fontWeight: 600 }}>$1,599</div>
        </div>
        <div style={{ color: '#76B900', fontSize: 24, fontWeight: 900, textAlign: 'center' }}>
          RTX 5070
          <div style={{ fontSize: 17, color: '#76B900', fontWeight: 600 }}>$549</div>
        </div>
      </div>

      {/* Rows */}
      {SPECS.map((row, index) => {
        const rowSpring = spring({
          frame: frame - index * 6 - 8,
          fps,
          config: { damping: 14, mass: 0.7, stiffness: 120 },
        });

        return (
          <div
            key={row.label}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1.6fr 1.6fr',
              alignItems: 'center',
              padding: '14px 0',
              borderBottom: index < SPECS.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
              opacity: rowSpring,
              transform: `translateX(${(1 - rowSpring) * 20}px)`,
            }}
          >
            {/* Label */}
            <div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 21,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                {row.label}
              </div>
              {row.highlightTag && (
                <span
                  style={{
                    display: 'inline-block',
                    marginTop: 4,
                    padding: '2px 8px',
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 800,
                    fontFamily: 'JetBrains Mono, monospace',
                    backgroundColor: row.winner === '4090' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(118, 185, 0, 0.2)',
                    color: row.winner === '4090' ? '#EF4444' : '#76B900',
                    border: row.winner === '4090' ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(118, 185, 0, 0.4)',
                  }}
                >
                  {row.highlightTag}
                </span>
              )}
            </div>

            {/* 4090 Value */}
            <div
              style={{
                textAlign: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 21,
                fontWeight: 800,
                color: row.winner === '4090' ? '#93C5FD' : 'rgba(255, 255, 255, 0.7)',
              }}
            >
              {row.val4090}
            </div>

            {/* 5070 Value */}
            <div
              style={{
                textAlign: 'center',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 21,
                fontWeight: 800,
                color: row.winner === '5070' ? '#76B900' : 'rgba(255, 255, 255, 0.7)',
              }}
            >
              {row.val5070}
            </div>
          </div>
        );
      })}
    </div>
  );
};
