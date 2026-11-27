import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const AIInfrastructureBlueprintCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const headerSpring = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 220 } });
  const headerOpacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  const specs = [
    {
      label: 'DEDICATED SUBSTATION',
      value: '500kV High-Voltage Feed',
      detail: '100MW to 1GW interconnect. Equal to the power consumption of 750,000 homes.',
      iconType: 'power',
      accent: '#FF6B4A',
    },
    {
      label: 'COOLING INFRASTRUCTURE',
      value: 'Closed-Loop Chiller Plant',
      detail: 'Millions of square feet of fortified concrete with multi-megawatt backup turbines.',
      iconType: 'cooling',
      accent: '#38BDF8',
    },
    {
      label: 'AI COMPUTE HARDWARE',
      value: 'NVIDIA Blackwell NVL72 Pods',
      detail: 'Dense liquid-cooled clusters housing hundreds of thousands of accelerator chips.',
      iconType: 'hardware',
      accent: '#4ADE80',
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 90,
        right: 80,
        width: 620,
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Header Tag */}
      <div
        style={{
          transform: `translateY(${(1 - headerSpring) * -15}px)`,
          opacity: headerOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: '#FF6B4A',
            color: '#FFFFFF',
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '0.1em',
            padding: '8px 16px',
            borderRadius: 8,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
          }}
        >
          PHYSICAL ASSET BLUEPRINT
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.30)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            color: '#FFFFFF',
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: '0.04em',
            padding: '8px 16px',
            borderRadius: 8,
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
          }}
        >
          $100B CAPITAL DEPLOYMENT
        </div>
      </div>

      {/* 3 Staggered Telemetry Cards */}
      {specs.map((item, index) => {
        const itemSpring = spring({
          frame: Math.max(0, localFrame - 6 - index * 6),
          fps,
          config: { damping: 17, stiffness: 210 },
        });
        const itemOpacity = interpolate(localFrame - 6 - index * 6, [0, 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={item.label}
            style={{
              transform: `translateX(${(1 - itemSpring) * 30}px) scale(${itemSpring})`,
              opacity: itemOpacity,
              backgroundColor: 'rgba(255, 255, 255, 0.22)',
              backdropFilter: 'blur(30px) saturate(190%)',
              WebkitBackdropFilter: 'blur(30px) saturate(190%)',
              borderRadius: 16,
              border: '1.5px solid rgba(255, 255, 255, 0.55)',
              borderLeft: `5px solid ${item.accent}`,
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              boxShadow: 'none',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {item.iconType === 'power' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={item.accent}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                )}
                {item.iconType === 'cooling' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3v18" />
                    <path d="M3 12h18" />
                  </svg>
                )}
                {item.iconType === 'hardware' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                  </svg>
                )}
                <span
                  style={{
                    fontFamily: 'Inter, -apple-system, sans-serif',
                    fontWeight: 900,
                    fontSize: 18,
                    letterSpacing: '0.08em',
                    color: item.accent,
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  {item.label}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  backgroundColor: 'rgba(255, 255, 255, 0.35)',
                  border: '1px solid rgba(255, 255, 255, 0.50)',
                  padding: '4px 12px',
                  borderRadius: 5,
                  textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
                }}
              >
                GAIIP SPEC
              </span>
            </div>

            <div
              style={{
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 900,
                fontSize: 22,
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
              }}
            >
              {item.value}
            </div>

            <p
              style={{
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 600,
                fontSize: 18,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.45,
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
              }}
            >
              {item.detail}
            </p>
          </div>
        );
      })}

      {/* Bottom Editorial Callout */}
      <div
        style={{
          opacity: interpolate(localFrame, [24, 36], [0, 1], { extrapolateRight: 'clamp' }),
          backgroundColor: 'rgba(255, 255, 255, 0.30)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1.5px solid rgba(255, 107, 74, 0.40)',
          borderRadius: 12,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: 'none',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 700, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
          Not stock speculation: BlackRock is financing the physical concrete and power lines.
        </span>
      </div>
    </div>
  );
};
