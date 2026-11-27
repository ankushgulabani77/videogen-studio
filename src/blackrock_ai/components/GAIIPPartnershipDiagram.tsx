import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const GAIIPPartnershipDiagram: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  // Staggered springs for broadcast motion graphics
  const titleSpring = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 220 } });
  const titleOpacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  // Line dash animation for kinetic circuit energy
  const lineProgress = interpolate(localFrame, [10, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulseOffset = (localFrame * 3) % 40;

  const partners = [
    {
      name: 'BlackRock (GIP)',
      role: 'Lead Infrastructure Manager',
      logo: 'blackrock/logos/blackrock_logo_white.svg',
      tag: 'LEAD CAPITAL',
      accent: '#FF6B4A',
    },
    {
      name: 'Microsoft',
      role: 'Anchor Hyperscaler & Cloud',
      logo: 'blackrock/logos/microsoft_logo.svg',
      tag: 'ANCHOR HYPERSCALER',
      accent: '#00A4EF',
    },
    {
      name: 'NVIDIA',
      role: 'Blackwell & AI Architecture',
      logo: 'blackrock/logos/nvidia_logo.svg',
      tag: 'AI COMPUTE',
      accent: '#76B900',
    },
    {
      name: 'MGX Abu Dhabi',
      role: 'Sovereign Wealth Co-Investor',
      logo: null,
      tag: 'SOVEREIGN EQUITY',
      accent: '#F59E0B',
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 80px 175px 80px',
      }}
    >
      {/* Top Left: Broadcast Editorial Header (Frameless, High-Impact) */}
      <div
        style={{
          transform: `translateY(${(1 - titleSpring) * -20}px)`,
          opacity: titleOpacity,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '8px 18px',
              borderRadius: 6,
            }}
          >
            THE $100B MEGA-CONSORTIUM
          </div>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              color: '#FFFFFF',
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: '0.04em',
              padding: '8px 18px',
              borderRadius: 6,
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
            }}
          >
            GAIIP · GLOBAL AI INFRASTRUCTURE
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            borderRadius: 14,
            padding: '12px 24px',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderLeft: '5px solid #FF6B4A',
            display: 'inline-block',
            alignSelf: 'flex-start',
            boxShadow: 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 28,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
            }}
          >
            Four Powerhouses. One Hundred Billion Dollars.
          </div>
        </div>
      </div>

      {/* Center Left: Floating Entity Nodes with Kinetic Connectors */}
      <div
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 540px)',
          gap: '16px 24px',
          marginTop: 16,
          marginBottom: 16,
        }}
      >
        {partners.map((partner, index) => {
          const nodeSpring = spring({
            frame: Math.max(0, localFrame - 8 - index * 5),
            fps,
            config: { damping: 17, stiffness: 210 },
          });
          const nodeOpacity = interpolate(localFrame - 8 - index * 5, [0, 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={partner.name}
              style={{
                transform: `translateX(${(1 - nodeSpring) * -30}px) scale(${nodeSpring})`,
                opacity: nodeOpacity,
                backgroundColor: 'rgba(255, 255, 255, 0.22)',
                backdropFilter: 'blur(30px) saturate(190%)',
                WebkitBackdropFilter: 'blur(30px) saturate(190%)',
                borderRadius: 16,
                border: '1.5px solid rgba(255, 255, 255, 0.55)',
                borderLeft: `5px solid ${partner.accent}`,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                boxShadow: 'none',
              }}
            >
              {/* Logo Pill */}
              <div
                style={{
                  width: 90,
                  height: 42,
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: 10,
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px 8px',
                  flexShrink: 0,
                }}
              >
                {partner.logo ? (
                  <Img src={staticFile(partner.logo)} style={{ maxHeight: 22, maxWidth: 74, objectFit: 'contain' }} />
                ) : (
                  <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 18, color: partner.accent, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
                    MGX
                  </span>
                )}
              </div>

              {/* Text Info */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 22, color: '#FFFFFF', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)', whiteSpace: 'nowrap' }}>
                    {partner.name}
                  </span>
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: partner.accent,
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      border: '1px solid rgba(255, 255, 255, 0.35)',
                      padding: '4px 10px',
                      borderRadius: 6,
                      letterSpacing: '0.04em',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {partner.tag}
                  </span>
                </div>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 18, color: '#FFFFFF', marginTop: 3, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
                  {partner.role}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Row: Editorial Telemetry Strip */}
      <div
        style={{
          opacity: interpolate(localFrame, [20, 32], [0, 1], { extrapolateRight: 'clamp' }),
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.22)',
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            borderRadius: 14,
            padding: '14px 28px',
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            borderLeft: '5px solid #FF6B4A',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            boxShadow: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FF6B4A">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 19, color: '#FF6B4A', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              POWER GRIDS:
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              Gigawatt transmission & substations
            </span>
          </div>

          <div style={{ width: 1.5, height: 20, backgroundColor: 'rgba(255, 255, 255, 0.35)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="2" width="16" height="20" rx="2" />
              <line x1="9" y1="6" x2="9" y2="6.01" />
              <line x1="15" y1="6" x2="15" y2="6.01" />
              <line x1="9" y1="10" x2="9" y2="10.01" />
              <line x1="15" y1="10" x2="15" y2="10.01" />
              <line x1="9" y1="14" x2="9" y2="14.01" />
              <line x1="15" y1="14" x2="15" y2="14.01" />
            </svg>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 19, color: '#38BDF8', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              DATA CENTERS:
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              Massive AI compute superclusters
            </span>
          </div>

          <div style={{ width: 1.5, height: 20, backgroundColor: 'rgba(255, 255, 255, 0.35)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 19, color: '#10B981', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              FUNDING ENGINE:
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              Pooled pension & retirement capital
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
