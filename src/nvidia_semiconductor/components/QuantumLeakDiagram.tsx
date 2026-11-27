import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface QuantumLeakDiagramProps {
  durationInFrames?: number;
  channelWidthAtoms?: number;
}

export const QuantumLeakDiagram: React.FC<QuantumLeakDiagramProps> = ({
  durationInFrames = 120, // 4.0s @ 30fps
  channelWidthAtoms = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Disney spring entrance: stiffness 220, damping 18
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  // Spring exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitSpring = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * interpolate(exitSpring, [0, 1], [1, 0]);
  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) + interpolate(exitSpring, [0, 1], [0, -20]);
  const scale = interpolate(enterSpring, [0, 1], [0.95, 1]) * interpolate(exitSpring, [0, 1], [1, 0.96]);

  // Shield pulse oscillation
  const shieldGlow = 0.7 + Math.sin(frame * 0.2) * 0.3;

  // Electron animation simulation
  // 12 electrons in conduction channel flowing horizontally
  const electrons = Array.from({ length: 12 }).map((_, i) => {
    const speed = 4 + (i % 3) * 1.5;
    const xProgress = ((frame * speed + i * 90) % 1100);
    // 3 electrons attempt to tunnel upwards towards the barrier at x ~ 400-800
    const isLeaker = i === 2 || i === 6 || i === 10;
    let y = 140; // baseline center of wire channel
    let deflected = false;

    if (isLeaker) {
      // Moves upward toward barrier at y = 45, then bounces off shield back to channel
      const leakPhase = (frame * 3 + i * 40) % 120;
      if (leakPhase < 60) {
        y = interpolate(leakPhase, [0, 40, 60], [140, 52, 130], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (leakPhase >= 35 && leakPhase <= 48) {
          deflected = true;
        }
      }
    }

    return { id: i, x: xProgress, y, isLeaker, deflected };
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly clears bottom 160px YouTube CC safe zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 1540,
          backgroundColor: 'rgba(8, 14, 28, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(56, 189, 248, 0.15)',
          padding: '32px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#38BDF8',
                boxShadow: '0 0 16px #38BDF8',
                transform: `scale(${1 + Math.sin(frame * 0.25) * 0.25})`,
              }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 48, // Mobile-first headline >= 48px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              QUANTUM TUNNELING LIMIT
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 18px',
              backgroundColor: 'rgba(56, 189, 248, 0.12)',
              borderRadius: 12,
              border: '1px solid rgba(56, 189, 248, 0.35)',
            }}
          >
            <span
              style={{
                color: '#38BDF8',
                fontFamily: 'ui-monospace, monospace',
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '0.08em',
              }}
            >
              NANOSHEET ATOMIC TELEMETRY
            </span>
          </div>
        </div>

        {/* Central Wire Diagram Canvas */}
        <div
          style={{
            backgroundColor: 'rgba(2, 6, 23, 0.8)',
            borderRadius: 20,
            border: '1.5px solid rgba(56, 189, 248, 0.25)',
            padding: '24px 30px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Active Shield Header Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 24px',
              borderRadius: 14,
              backgroundColor: 'rgba(118, 185, 0, 0.15)',
              border: '1.5px solid rgba(118, 185, 0, 0.55)',
              boxShadow: `0 0 ${20 * shieldGlow}px rgba(118, 185, 0, ${0.3 * shieldGlow})`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <NvidiaLogo size={32} />
              <span
                style={{
                  color: '#A3E635',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 32, // Mobile-first >= 32px
                  fontWeight: 900,
                  letterSpacing: '0.02em',
                }}
              >
                cuPotential Physics AI · Zero Electron Leakage
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#76B900',
                  boxShadow: '0 0 10px #76B900',
                }}
              />
              <span
                style={{
                  color: '#76B900',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                }}
              >
                ACTIVE FIELD ENERGETICS
              </span>
            </div>
          </div>

          {/* Microscopic Wire Cross-Section Graphic */}
          <div style={{ position: 'relative', height: 230, width: '100%' }}>
            <svg width="100%" height="100%" viewBox="0 0 1400 230" fill="none">
              {/* Outer Substrate Boundaries */}
              <rect x="50" y="40" width="1300" height="180" rx="14" fill="#0A0F1D" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />

              {/* Source (Left) and Drain (Right) Terminals */}
              <rect x="50" y="70" width="90" height="120" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <text x="95" y="135" fill="#94A3B8" fontFamily="ui-monospace, monospace" fontSize="18" fontWeight="800" textAnchor="middle">
                SOURCE
              </text>

              <rect x="1260" y="70" width="90" height="120" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <text x="1305" y="135" fill="#94A3B8" fontFamily="ui-monospace, monospace" fontSize="18" fontWeight="800" textAnchor="middle">
                DRAIN
              </text>

              {/* Conduction Channel Path */}
              <rect x="140" y="80" width="1120" height="100" fill="rgba(15, 23, 42, 0.6)" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" />

              {/* The 10 Silicon Atoms Cross-Section */}
              {Array.from({ length: channelWidthAtoms }).map((_, idx) => {
                const atomX = 220 + idx * 105;
                const atomY = 130;
                return (
                  <g key={idx}>
                    {/* Atomic Valence Orbit Shell */}
                    <circle
                      cx={atomX}
                      cy={atomY}
                      r="32"
                      stroke="rgba(56, 189, 248, 0.35)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    {/* Silicon Nucleus */}
                    <circle
                      cx={atomX}
                      cy={atomY}
                      r="16"
                      fill="#0284C7"
                      stroke="#38BDF8"
                      strokeWidth="2"
                      style={{ filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.6))' }}
                    />
                    {/* Atom Symbol Text */}
                    <text
                      x={atomX}
                      y={atomY + 5}
                      fill="#FFFFFF"
                      fontFamily="system-ui, sans-serif"
                      fontSize="13"
                      fontWeight="900"
                      textAnchor="middle"
                    >
                      Si
                    </text>
                    {/* Atom index badge */}
                    <text
                      x={atomX}
                      y={atomY + 48}
                      fill="#64748B"
                      fontFamily="ui-monospace, monospace"
                      fontSize="11"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      #{idx + 1}
                    </text>
                  </g>
                );
              })}

              {/* Barrier Active Shield Line (Top Barrier) */}
              <line
                x1="140"
                y1="50"
                x2="1260"
                y2="50"
                stroke="#76B900"
                strokeWidth="4"
                strokeDasharray="8 6"
                strokeDashoffset={-frame * 2}
                style={{ filter: 'drop-shadow(0 0 8px #76B900)' }}
              />

              {/* Animated Electrons Traversing Channel */}
              {electrons.map((e) => (
                <g key={e.id} transform={`translate(${140 + e.x}, ${e.y})`}>
                  {/* Glowing halo */}
                  <circle
                    cx="0"
                    cy="0"
                    r={e.deflected ? 14 : 9}
                    fill={e.deflected ? '#A3E635' : '#38BDF8'}
                    opacity={e.deflected ? 0.9 : 0.75}
                    style={{
                      filter: e.deflected
                        ? 'drop-shadow(0 0 12px #A3E635)'
                        : 'drop-shadow(0 0 8px #38BDF8)',
                    }}
                  />
                  {/* Negative sign */}
                  <line x1="-4" y1="0" x2="4" y2="0" stroke="#020617" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ))}
            </svg>

            {/* Wire Width Bracket Overlay */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 200,
                right: 220,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <div style={{ flex: 1, height: 2, backgroundColor: '#38BDF8', opacity: 0.6 }} />
              <div
                style={{
                  backgroundColor: 'rgba(2, 6, 23, 0.95)',
                  border: '1.5px solid #38BDF8',
                  padding: '6px 20px',
                  borderRadius: 10,
                  boxShadow: '0 0 16px rgba(56, 189, 248, 0.4)',
                }}
              >
                <span
                  style={{
                    color: '#38BDF8',
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 32, // Mobile-first >= 32px
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                  }}
                >
                  10 SILICON ATOMS WIDE
                </span>
              </div>
              <div style={{ flex: 1, height: 2, backgroundColor: '#38BDF8', opacity: 0.6 }} />
            </div>
          </div>
        </div>

        {/* Bottom 3 Mobile-First Stat Badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
        >
          {/* Stat 1: Physical Dimension */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: 16,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              padding: '16px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ color: '#94A3B8', fontFamily: 'ui-monospace, monospace', fontSize: 16, fontWeight: 700 }}>
              PHYSICAL THICKNESS
            </span>
            <span
              style={{
                color: '#38BDF8',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 44, // Mobile-first headline/stat >= 32px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              1.4 NANOMETERS
            </span>
            <span style={{ color: '#CBD5E1', fontSize: 16, fontWeight: 600 }}>
              10 Silicon Atoms Lattice Gate
            </span>
          </div>

          {/* Stat 2: Zero Leakage Shield */}
          <div
            style={{
              backgroundColor: 'rgba(118, 185, 0, 0.08)',
              borderRadius: 16,
              border: '1.5px solid rgba(118, 185, 0, 0.35)',
              padding: '16px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ color: '#A3E635', fontFamily: 'ui-monospace, monospace', fontSize: 16, fontWeight: 700 }}>
              QUANTUM TUNNELING LEAKAGE
            </span>
            <span
              style={{
                color: '#76B900',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 44, // Mobile-first headline/stat >= 32px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                textShadow: '0 0 20px rgba(118, 185, 0, 0.4)',
              }}
            >
              0.00% LEAKAGE
            </span>
            <span style={{ color: '#CBD5E1', fontSize: 16, fontWeight: 600 }}>
              cuPotential Physics AI Bound
            </span>
          </div>

          {/* Stat 3: Neural Potential Simulation */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: 16,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              padding: '16px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ color: '#94A3B8', fontFamily: 'ui-monospace, monospace', fontSize: 16, fontWeight: 700 }}>
              AB INITIO ATOMIC ACCURACY
            </span>
            <span
              style={{
                color: '#F8FAFC',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 44, // Mobile-first headline/stat >= 32px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              DFT PRECISION
            </span>
            <span style={{ color: '#CBD5E1', fontSize: 16, fontWeight: 600 }}>
              Milliseconds vs Months of Supercomputing
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
