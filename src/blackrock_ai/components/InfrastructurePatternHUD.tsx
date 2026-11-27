import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const InfrastructurePatternHUD: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  // Overall container entrance (starts at from)
  const containerSpring = spring({
    frame: localFrame,
    fps,
    from: 0.92,
    to: 1.0,
    config: { damping: 18, stiffness: 200 },
  });
  const containerOpacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  // Pillar 1: PORTS (whisper frame 1045, sequence frame 65)
  const portFrame = Math.max(0, localFrame - 55);
  const portSpring = spring({
    frame: portFrame,
    fps,
    from: 0.85,
    to: 1.0,
    config: { damping: 14, stiffness: 220 },
  });
  const portOpacity = interpolate(portFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const isPortActive = localFrame >= 55;

  // Pillar 2: ENERGY GRIDS (whisper frame 1069, sequence frame 89)
  const gridFrame = Math.max(0, localFrame - 80);
  const gridSpring = spring({
    frame: gridFrame,
    fps,
    from: 0.85,
    to: 1.0,
    config: { damping: 14, stiffness: 220 },
  });
  const gridOpacity = interpolate(gridFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const isGridActive = localFrame >= 80;

  // Pillar 3: AI DATA CENTERS (whisper frame 1116, sequence frame 136)
  const dataFrame = Math.max(0, localFrame - 125);
  const dataSpring = spring({
    frame: dataFrame,
    fps,
    from: 0.85,
    to: 1.0,
    config: { damping: 14, stiffness: 220 },
  });
  const dataOpacity = interpolate(dataFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const isDataActive = localFrame >= 125;

  // Pattern Reveal: "Notice the pattern" (whisper frame 1168, sequence frame 188)
  const patternFrame = Math.max(0, localFrame - 175);
  const patternSpring = spring({
    frame: patternFrame,
    fps,
    from: 0.9,
    to: 1.0,
    config: { damping: 16, stiffness: 200 },
  });
  const isPatternActive = localFrame >= 175;
  const pulseOpacity = isPatternActive
    ? 0.75 + Math.sin(localFrame * 0.25) * 0.25
    : 0.25;

  // Fade out towards end of shot (shot duration = 380 frames)
  const exitOpacity = interpolate(localFrame, [355, 375], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 45,
        left: 70,
        right: 70,
        height: 215,
        zIndex: 35,
        transform: `scale(${containerSpring}) translateY(${(1 - containerSpring) * -20}px)`,
        opacity: containerOpacity * exitOpacity,
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(32px) saturate(190%)',
        WebkitBackdropFilter: 'blur(32px) saturate(190%)',
        borderRadius: 24,
        border: isPatternActive
          ? '2px solid rgba(255, 107, 74, 0.85)'
          : '1.5px solid rgba(255, 255, 255, 0.28)',
        borderLeft: '6px solid #FF6B4A',
        padding: '16px 28px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.40)',
        transition: 'border 0.3s ease',
      }}
    >
      {/* Top Telemetry Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.30)',
          paddingBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '4px 12px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 15,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
            }}
          >
            STRATEGIC PATTERN ANALYSIS
          </span>
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
            }}
          >
            Physical World Monopoly
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: isPatternActive ? '#FF6B4A' : '#38BDF8',
              boxShadow: `0 0 12px ${isPatternActive ? '#FF6B4A' : '#38BDF8'}`,
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 15,
              color: isPatternActive ? '#FF8A65' : 'rgba(255, 255, 255, 0.95)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
            }}
          >
            {isPatternActive ? '● PATTERN CONFIRMED: 3 PHYSICAL PILLARS' : 'ANALYZING GLOBAL ASSETS...'}
          </span>
        </div>
      </div>

      {/* Main Row: 3 Interconnected Infrastructure Pillars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr',
          alignItems: 'center',
          gap: 16,
          flex: 1,
          paddingTop: 6,
        }}
      >
        {/* Pillar 1: PORTS */}
        <div
          style={{
            transform: isPortActive ? `scale(${portSpring})` : 'scale(0.95)',
            opacity: isPortActive ? portOpacity : 0.45,
            backgroundColor: isPortActive ? 'rgba(56, 189, 248, 0.18)' : 'rgba(255, 255, 255, 0.10)',
            border: isPortActive ? '1.5px solid rgba(56, 189, 248, 0.70)' : '1px solid rgba(255, 255, 255, 0.25)',
            borderRadius: 16,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transition: 'all 0.2s ease',
          }}
        >
          {/* Port Icon */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              backgroundColor: 'rgba(56, 189, 248, 0.28)',
              border: '1.5px solid rgba(56, 189, 248, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 20a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1" />
              <path d="M4 17 6 5h12l2 12" />
              <path d="M9 5v4" />
              <path d="M15 5v4" />
              <path d="M9 9h6" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 900, color: '#38BDF8', letterSpacing: '0.05em' }}>
                01 · GATEWAYS
              </span>
              {isPortActive && (
                <span style={{ backgroundColor: '#38BDF8', color: '#000', fontSize: 13, fontWeight: 900, padding: '2px 6px', borderRadius: 4 }}>
                  $22.8B
                </span>
              )}
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 22, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
              PORTS
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700, color: 'rgba(255, 255, 255, 0.92)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Panama Canal & Maritime Chokepoints
            </div>
          </div>
        </div>

        {/* Connector 1: Ports to Energy */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isGridActive ? pulseOpacity : 0.25,
          }}
        >
          <svg width="32" height="22" viewBox="0 0 28 20" fill="none">
            <path d="M2 10H22M22 10L16 4M22 10L16 16" stroke={isPatternActive ? '#FF6B4A' : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Pillar 2: ENERGY GRIDS */}
        <div
          style={{
            transform: isGridActive ? `scale(${gridSpring})` : 'scale(0.95)',
            opacity: isGridActive ? gridOpacity : 0.45,
            backgroundColor: isGridActive ? 'rgba(255, 107, 74, 0.20)' : 'rgba(255, 255, 255, 0.10)',
            border: isGridActive ? '1.5px solid rgba(255, 107, 74, 0.75)' : '1px solid rgba(255, 255, 255, 0.25)',
            borderRadius: 16,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transition: 'all 0.2s ease',
          }}
        >
          {/* Energy Icon */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              backgroundColor: 'rgba(255, 107, 74, 0.28)',
              border: '1.5px solid rgba(255, 107, 74, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#FF6B4A" stroke="#FF6B4A" strokeWidth="1">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 900, color: '#FF8A65', letterSpacing: '0.05em' }}>
                02 · POWER
              </span>
              {isGridActive && (
                <span style={{ backgroundColor: '#FF6B4A', color: '#FFF', fontSize: 13, fontWeight: 900, padding: '2px 6px', borderRadius: 4 }}>
                  2X DEMAND
                </span>
              )}
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 22, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
              ENERGY GRIDS
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700, color: 'rgba(255, 255, 255, 0.92)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              High-Voltage Power Substations
            </div>
          </div>
        </div>

        {/* Connector 2: Energy to AI Data Centers */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isDataActive ? pulseOpacity : 0.25,
          }}
        >
          <svg width="32" height="22" viewBox="0 0 28 20" fill="none">
            <path d="M2 10H22M22 10L16 4M22 10L16 16" stroke={isPatternActive ? '#FF6B4A' : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Pillar 3: AI DATA CENTERS */}
        <div
          style={{
            transform: isDataActive ? `scale(${dataSpring})` : 'scale(0.95)',
            opacity: isDataActive ? dataOpacity : 0.45,
            backgroundColor: isDataActive ? 'rgba(16, 185, 129, 0.18)' : 'rgba(255, 255, 255, 0.10)',
            border: isDataActive ? '1.5px solid rgba(16, 185, 129, 0.70)' : '1px solid rgba(255, 255, 255, 0.25)',
            borderRadius: 16,
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transition: 'all 0.2s ease',
          }}
        >
          {/* Data Center Icon */}
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: 12,
              backgroundColor: 'rgba(16, 185, 129, 0.28)',
              border: '1.5px solid rgba(16, 185, 129, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M9 1v3" />
              <path d="M15 1v3" />
              <path d="M9 20v3" />
              <path d="M15 20v3" />
              <path d="M20 9h3" />
              <path d="M20 14h3" />
              <path d="M1 9h3" />
              <path d="M1 14h3" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 900, color: '#34D399', letterSpacing: '0.05em' }}>
                03 · COMPUTE
              </span>
              {isDataActive && (
                <span style={{ backgroundColor: '#10B981', color: '#FFF', fontSize: 13, fontWeight: 900, padding: '2px 6px', borderRadius: 4 }}>
                  $100B GAIIP
                </span>
              )}
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 22, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 1px 3px rgba(0,0,0,0.7)' }}>
              AI DATA CENTERS
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 700, color: 'rgba(255, 255, 255, 0.92)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Hyperscale Cloud & Nvidia Chips
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Subtitle / Thesis Line */}
      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.28)',
          paddingTop: 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 800, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}>
          <span style={{ color: '#FF8A65', fontWeight: 900 }}>THE PATTERN:</span> BlackRock is positioning inside the physical nervous system modern life runs on.
        </div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, fontWeight: 800, color: '#38BDF8', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
          Financed with Ordinary Retirement Savings
        </div>
      </div>
    </div>
  );
};
