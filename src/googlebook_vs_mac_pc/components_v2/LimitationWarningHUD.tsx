import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SoftwareLimitationItem {
  softwareName: string;
  status: string;
  detail?: string;
}

const DEFAULT_ITEMS: SoftwareLimitationItem[] = [
  {
    softwareName: 'DAVINCI RESOLVE STUDIO',
    status: 'NO CHROMEOS RUNTIME',
    detail: 'DESKTOP X86-64 HARDWARE DEPENDENCY',
  },
  {
    softwareName: 'ADOBE PREMIERE PRO',
    status: 'EMULATION CEILING',
    detail: 'HEAVY TIMELINE RENDERING BOTTLENECK',
  },
  {
    softwareName: 'BLENDER 3D SUITE',
    status: 'CUDA / METAL ONLY',
    detail: 'HIGH-END GPU ACCELERATION REQUIRED',
  },
];

// Clean Vector Warning Shield Icon
const WarningShieldIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 48,
  color = '#F59E0B',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
      stroke={color}
      strokeWidth="2.2"
      fill={`${color}20`}
    />
    <path
      d="M12 8v5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16" r="1.2" fill={color} />
  </svg>
);

/**
 * LimitationWarningHUD — Consumer Tech Editorial Limitation HUD
 * Highlights software constraints cleanly without dark forensic dossier cliches:
 * - Amber/Coral luminous frosted glassmorphism
 * - 64px headline, 38px software titles, 32px status badges & labels
 * - Vector SVG caution indicators
 * - Bottom 160px CC safe zone strictly respected
 */
export const LimitationWarningHUD: React.FC<{
  headline?: string;
  eyebrow?: string;
  items?: SoftwareLimitationItem[];
  accentColor?: string;
}> = ({
  headline = 'DA VINCI RESOLVE & PREMIERE · DESKTOP RUNTIME BOUND',
  eyebrow = 'PROFESSIONAL CREATIVE WALL · SOFTWARE AUDIT',
  items = DEFAULT_ITEMS,
  accentColor = '#F59E0B',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.94, 1.0]);
  const translateY = interpolate(entrance, [0, 1], [35, 0]);

  // Floating breathing motion
  const floatY = Math.sin(frame * 0.04) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        top: 110,
        left: 110,
        right: 110,
        zIndex: 50,
        opacity,
        transform: `translateY(${translateY + floatY}px) scale(${scale})`,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Outer Halo Glow */}
      <div
        style={{
          position: 'absolute',
          inset: -20,
          background: `radial-gradient(ellipse at 50% 30%, ${accentColor}25 0%, transparent 70%)`,
          filter: 'blur(45px)',
          borderRadius: 36,
          zIndex: -1,
        }}
      />

      {/* Main Container */}
      <div
        style={{
          background:
            'linear-gradient(145deg, rgba(245, 158, 11, 0.10) 0%, rgba(15, 23, 42, 0.90) 100%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: `2px solid ${accentColor}55`,
          borderRadius: 24,
          padding: '36px 48px',
          boxShadow: `0 30px 80px rgba(0, 0, 0, 0.6), 0 0 35px ${accentColor}20, inset 0 1px 0 rgba(255, 255, 255, 0.25)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: 22,
          }}
        >
          <div
            style={{
              padding: 12,
              background: `${accentColor}18`,
              borderRadius: 16,
              border: `1.5px solid ${accentColor}40`,
            }}
          >
            <WarningShieldIcon size={52} color={accentColor} />
          </div>

          <div>
            <div
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 32,
                fontWeight: 800,
                color: accentColor,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 4,
              }}
            >
              {eyebrow}
            </div>
            <h1
              style={{
                fontFamily:
                  'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 64,
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
              }}
            >
              {headline}
            </h1>
          </div>
        </div>

        {/* 3-Column Limitation Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1.5px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 18,
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {/* Software Name */}
              <div
                style={{
                  fontFamily:
                    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: 38,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                  letterSpacing: '-0.01em',
                }}
              >
                {item.softwareName}
              </div>

              {/* Status Badge (Min 32px) */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  alignSelf: 'flex-start',
                  padding: '6px 16px',
                  background: 'rgba(244, 63, 94, 0.18)',
                  border: '1px solid rgba(244, 63, 94, 0.45)',
                  borderRadius: 10,
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#F43F5E',
                  }}
                />
                <span
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 32,
                    fontWeight: 800,
                    color: '#F43F5E',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  {item.status}
                </span>
              </div>

              {/* Detail */}
              {item.detail && (
                <div
                  style={{
                    fontFamily:
                      'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                    fontSize: 32,
                    fontWeight: 600,
                    color: 'rgba(255, 255, 255, 0.65)',
                    lineHeight: 1.25,
                  }}
                >
                  {item.detail}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
