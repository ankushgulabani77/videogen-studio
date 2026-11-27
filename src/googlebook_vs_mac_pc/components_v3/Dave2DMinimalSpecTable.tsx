import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AppleLogo, GoogleGLogo } from '../components/BrandLogos';

export interface Dave2DSpecRow {
  feature: string;
  appleValue: string;
  googleValue: string;
  googleHighlight?: boolean;
}

export interface Dave2DMinimalSpecTableProps {
  rows?: Dave2DSpecRow[];
  appleTitle?: string;
  googleTitle?: string;
  durationInFrames?: number;
  cyanAccent?: string;
}

const DEFAULT_DAVE2D_ROWS: Dave2DSpecRow[] = [
  {
    feature: 'PRICE',
    appleValue: '$999',
    googleValue: '$899',
    googleHighlight: true,
  },
  {
    feature: 'RAM',
    appleValue: '8 GB RAM',
    googleValue: '16 GB RAM (2X)',
    googleHighlight: true,
  },
  {
    feature: 'DISPLAY',
    appleValue: '13.6" 60Hz LCD',
    googleValue: '14" 120Hz TOUCH OLED',
    googleHighlight: true,
  },
  {
    feature: 'PORTS',
    appleValue: '2x USB-C ONLY',
    googleValue: '2x USB-C · HDMI · USB-A',
    googleHighlight: true,
  },
  {
    feature: 'BATTERY',
    appleValue: '18 HOURS',
    googleValue: '22 HOURS',
    googleHighlight: true,
  },
];

/**
 * Dave2DMinimalSpecTable — Signature Minimalist Tech Spec Comparison
 * Modeled directly after Dave2D's clean hardware review charts:
 * - Transparent backdrop with subtle dark radial vignette (footage visible!)
 * - Compact ~60% screen footprint (never a giant wall covering the video)
 * - Ultra-thin sleek horizontal divider lines (rgba(255,255,255,0.18))
 * - 3 columns: FEATURE | M3 MACBOOK AIR ($999) | GOOGLEBOOK 14 ($899 in #38BDF8 cyan)
 * - Sequential row entrance staggered by 6 frames per row
 * - Graceful exit animation (never stays frozen on screen)
 * - Mobile-first typography (minimum 28px-32px)
 */
export const Dave2DMinimalSpecTable: React.FC<Dave2DMinimalSpecTableProps> = ({
  rows = DEFAULT_DAVE2D_ROWS,
  appleTitle = 'M3 MacBook Air',
  googleTitle = 'Googlebook 14',
  durationInFrames = 150, // 5.0 seconds default
  cyanAccent = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const { width, fps } = useVideoConfig();
  const isNarrow = width <= 1080;

  // Header entrance spring
  const headerSpring = spring({
    frame,
    fps,
    config: { stiffness: 200, damping: 18 },
  });
  const headerOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Table exit animation (last 16 frames of lifespan)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, -16]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      {/* Subtle radial vignette overlay: keeps live laptop B-roll visible around edges */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(6, 12, 26, 0.58) 0%, rgba(6, 12, 26, 0.88) 85%)',
          opacity: exitOpacity,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Compact Footprint Table Container - Responsive for Mobile */}
      <div
        style={{
          position: 'relative',
          width: isNarrow ? '94%' : 1220,
          maxWidth: isNarrow ? 1000 : 1220,
          display: 'flex',
          flexDirection: 'column',
          opacity: exitOpacity,
          transform: `translateY(${exitY}px)`,
          padding: isNarrow ? '16px 16px' : '24px 36px',
        }}
      >
        {/* Table Column Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isNarrow ? '180px 1fr 1fr' : '280px 1fr 1fr',
            alignItems: 'center',
            paddingBottom: isNarrow ? 16 : 22,
            borderBottom: '1.5px solid rgba(255, 255, 255, 0.28)',
            opacity: headerOpacity,
            transform: `translateY(${interpolate(headerSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          {/* Col 1: Empty or subtle label */}
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: isNarrow ? 16 : 22,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: 'rgba(255, 255, 255, 0.40)',
              textTransform: 'uppercase',
            }}
          >
            SPECIFICATION
          </div>

          {/* Col 2: Apple MacBook Air */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isNarrow ? 8 : 12,
            }}
          >
            <AppleLogo size={isNarrow ? 22 : 28} />
            <span
              style={{
                fontFamily:
                  'system-ui, -apple-system, "SF Pro Display", sans-serif',
                fontSize: isNarrow ? 22 : 34,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: '#F1F5F9',
              }}
            >
              {appleTitle}
            </span>
          </div>

          {/* Col 3: Googlebook 14 in Cyan */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isNarrow ? 8 : 12,
            }}
          >
            <GoogleGLogo size={isNarrow ? 22 : 28} />
            <span
              style={{
                fontFamily:
                  'system-ui, -apple-system, "SF Pro Display", sans-serif',
                fontSize: isNarrow ? 22 : 34,
                fontWeight: 800,
                letterSpacing: '-0.01em',
                color: cyanAccent,
                textShadow: `0 0 25px ${cyanAccent}55`,
              }}
            >
              {googleTitle}
            </span>
          </div>
        </div>

        {/* Spec Rows with 6-Frame Staggered Entrance */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((row, index) => {
            // 6-frame stagger per row, starting after header entrance at frame 6
            const staggerDelay = 6 + index * 6;
            const rowFrame = Math.max(0, frame - staggerDelay);

            const rowSpring = spring({
              frame: rowFrame,
              fps,
              config: { stiffness: 210, damping: 18 },
            });

            const rowOpacity = interpolate(rowFrame, [0, 6], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const rowTranslateY = interpolate(rowSpring, [0, 1], [18, 0]);

            return (
              <div
                key={row.feature}
                style={{
                  display: 'grid',
                  gridTemplateColumns: isNarrow ? '180px 1fr 1fr' : '280px 1fr 1fr',
                  alignItems: 'center',
                  padding: isNarrow ? '16px 0' : '24px 0',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.16)',
                  opacity: rowOpacity,
                  transform: `translateY(${rowTranslateY}px)`,
                }}
              >
                {/* Col 1: Feature Name */}
                <div
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: isNarrow ? 20 : 28,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: 'rgba(255, 255, 255, 0.70)',
                    textTransform: 'uppercase',
                  }}
                >
                  {row.feature}
                </div>

                {/* Col 2: Apple Value */}
                <div
                  style={{
                    textAlign: 'center',
                    fontFamily:
                      'system-ui, -apple-system, "SF Pro Text", sans-serif',
                    fontSize: isNarrow ? 20 : 30,
                    fontWeight: 600,
                    color: '#CBD5E1',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {row.appleValue}
                </div>

                {/* Col 3: Google Value (Vibrant Cyan) */}
                <div
                  style={{
                    textAlign: 'center',
                    fontFamily:
                      'system-ui, -apple-system, "SF Pro Display", sans-serif',
                    fontSize: isNarrow ? 22 : 32,
                    fontWeight: 800,
                    color: row.googleHighlight ? cyanAccent : '#FFFFFF',
                    letterSpacing: '-0.01em',
                    textShadow: row.googleHighlight
                      ? `0 0 20px ${cyanAccent}44`
                      : 'none',
                  }}
                >
                  {row.googleValue}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
