import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export const RoadmapSVG: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progressSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  const cardEntrance = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const phases = [
    { num: 'PHASE 1', name: 'Prototype', scale: '1k GPUs', power: '2 MW', status: 'Completed' },
    { num: 'PHASE 2', name: 'Expansion', scale: '10k GPUs', power: '20 MW', status: 'Completed' },
    { num: 'PHASE 3', name: 'Wisconsin', scale: '100k GPUs', power: '150 MW', status: 'Active (2025)' },
    { num: 'PHASE 4', name: 'Phoenix', scale: '250k GPUs', power: '500 MW', status: 'In Planning' },
    { num: 'PHASE 5', name: 'STARGATE', scale: '1M+ GPUs', power: '5,000 MW', status: '$100 BILLION BET' },
  ];

  const translateY = interpolate(cardEntrance, [0, 1], [25, 0]);
  const opacity = interpolate(cardEntrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 90,
        right: 90,
        backgroundColor: TOKENS.GLASS_BG,
        backdropFilter: 'blur(32px) saturate(190%)',
        WebkitBackdropFilter: 'blur(32px) saturate(190%)',
        border: TOKENS.GLASS_BORDER,
        borderLeft: '6px solid ' + TOKENS.PEACH,
        borderRadius: 20,
        padding: '30px 40px',
        opacity,
        transform: 'translateY(' + translateY + 'px)',
        boxShadow: 'none',
        zIndex: 20,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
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
              Leaked Technical Dossier
            </span>
            <span
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.6px',
              }}
            >
              The Information (March 2024)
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
            THE 5-PHASE ARCHITECTURE ROADMAP
          </h2>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 12, fontWeight: 700, letterSpacing: '0.8px' }}>
            TERMINAL COMPUTE TARGET
          </div>
          <div style={{ color: TOKENS.PEACH, fontSize: 34, fontWeight: 900, fontFamily: 'Inter, sans-serif' }}>
            5.0 GIGAWATTS
          </div>
        </div>
      </div>

      {/* SVG Timeline Track */}
      <div style={{ width: '100%', height: 160, position: 'relative' }}>
        <svg viewBox="0 0 1000 160" style={{ width: '100%', height: '100%' }}>
          {/* Base Track Line */}
          <line x1="80" y1="80" x2="920" y2="80" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="4" strokeDasharray="6 6" />

          {/* Animated Active Line */}
          <line
            x1="80"
            y1="80"
            x2={interpolate(progressSpring, [0, 1], [80, 920])}
            y2="80"
            stroke={TOKENS.PEACH}
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Phase Nodes */}
          {phases.map((p, i) => {
            const cx = 80 + i * 210;
            const isLast = i === 4;
            const nodeActive = progressSpring >= i / 4;

            return (
              <g key={i}>
                {/* Connecting Circle */}
                <circle
                  cx={cx}
                  cy="80"
                  r={isLast ? 18 : 12}
                  fill={isLast ? TOKENS.PEACH : nodeActive ? '#38BDF8' : 'rgba(255, 255, 255, 0.4)'}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                />

                {/* Pulse Ring for Stargate */}
                {isLast && (
                  <circle
                    cx={cx}
                    cy="80"
                    r={interpolate(frame % 30, [0, 30], [18, 36])}
                    fill="none"
                    stroke={TOKENS.PEACH}
                    strokeWidth="2"
                    opacity={interpolate(frame % 30, [0, 30], [0.8, 0])}
                  />
                )}

                {/* Top Label: Phase Number */}
                <text
                  x={cx}
                  y="45"
                  textAnchor="middle"
                  fill={isLast ? TOKENS.PEACH : '#FFFFFF'}
                  fontSize={isLast ? 16 : 13}
                  fontWeight="900"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.8px"
                >
                  {p.num}
                </text>

                {/* Bottom Label: Name & Specs */}
                <text
                  x={cx}
                  y="118"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={isLast ? 16 : 14}
                  fontWeight={isLast ? 900 : 700}
                  fontFamily="Inter, sans-serif"
                >
                  {p.name}
                </text>
                <text
                  x={cx}
                  y="138"
                  textAnchor="middle"
                  fill={isLast ? TOKENS.PEACH_LIGHT : 'rgba(255, 255, 255, 0.75)'}
                  fontSize={12}
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {p.power} · {p.scale}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Callout */}
      <div
        style={{
          marginTop: 12,
          paddingTop: 16,
          borderTop: '1px solid rgba(255, 255, 255, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        <span>Phases 1–4: Scaled inside Microsoft Azure cloud ecosystem</span>
        <span style={{ color: TOKENS.PEACH_LIGHT, fontWeight: 800 }}>
          Phase 5 (Stargate): 100x larger than any existing supercomputer on Earth
        </span>
      </div>
    </div>
  );
};

