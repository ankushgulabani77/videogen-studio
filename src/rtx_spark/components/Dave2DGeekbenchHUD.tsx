import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface Dave2DGeekbenchHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Dave2DGeekbenchHUD
 * Minimalist Dave2D-style floating CPU benchmark overlay.
 * Replaces full-screen fake Geekbench web database with a sleek transparent lower-third HUD.
 * 
 * Design Standards:
 * - Docked at bottom: 180px (clearing CC zone)
 * - Width: 980px, Height: ~140px (< 12% screen area)
 * - Real 1080p laptop chassis video remains 85%+ visible!
 * - Bold readable numbers (44px)
 * - Zero emojis
 */
export const Dave2DGeekbenchHUD: React.FC<Dave2DGeekbenchHUDProps> = ({
  durationInFrames = 120,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Master Entrance Spring
  const masterEntrance = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 20 },
  });

  // Master Exit in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 18]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: masterEntrance * exitOpacity,
        transform: `translateY(${(1 - masterEntrance) * 25 + exitTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 70,
        ...style,
      }}
    >
      <div
        style={{
          width: 980,
          backgroundColor: 'rgba(10, 15, 25, 0.82)',
          borderRadius: 14,
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          backdropFilter: 'blur(16px)',
          padding: '16px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <NvidiaLogo size={20} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
              }}
            >
              RTX SPARK N1X // CPU BENCHMARK METRICS
            </span>
          </div>

          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: '0.06em',
            }}
          >
            ARM64 SUSTAINED PERFORMANCE
          </span>
        </div>

        {/* 3 Metric Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 20,
            alignItems: 'center',
          }}
        >
          {/* Col 1: Geekbench Single-Core */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 11,
                fontWeight: 800,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              GEEKBENCH 6 SINGLE-CORE
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                3,280
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#38BDF8',
                }}
              >
                4.1 GHz Peak
              </span>
            </div>
          </div>

          {/* Col 2: Geekbench Multi-Core */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 11,
                fontWeight: 800,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              GEEKBENCH 6 MULTI-CORE
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#10B981',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                21,450
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#34D399',
                }}
              >
                12-Core ARM
              </span>
            </div>
          </div>

          {/* Col 3: Cinebench R24 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 11,
                fontWeight: 800,
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              CINEBENCH R24 MULTI
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 36,
                  fontWeight: 900,
                  color: '#F59E0B',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                1,940
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#FBBF24',
                }}
              >
                PTS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
