import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GoogleGLogo, OpenAILogo } from './BrandLogos';

export interface SpecTableRow {
  category: string;
  openaiValue: string;
  openaiNote?: string;
  googleValue: string;
  googleNote?: string;
  winner?: 'openai' | 'google' | 'tie';
}

export interface Dave2DSpecsTableProps {
  title?: string;
  subtitle?: string;
  rows?: SpecTableRow[];
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

const DEFAULT_ROWS: SpecTableRow[] = [
  {
    category: 'MODEL ARCHITECTURE',
    openaiValue: 'Dual-Engine: Flare (Speed) & Sunburst (Spatial Reasoning)',
    googleValue: 'Single Diffusion Core: Imagen 3 Fast & Imagen 3 Standard',
    winner: 'openai',
  },
  {
    category: 'GENERATION LATENCY',
    openaiValue: '6.2s (Flare) · 38s (Sunburst High-Reasoning)',
    googleValue: '4.8s (Fast) · 12.4s (Standard Optical)',
    winner: 'google',
  },
  {
    category: 'NATIVE OUTPUT FORMATS',
    openaiValue: 'Native XML Vector SVG + Looping Sprite GIFs',
    openaiNote: 'Scalable in Figma · Pure Code',
    googleValue: 'Raster Only (1024x1024, 2048x2048 PNG/JPEG)',
    googleNote: 'No Vector / No Native GIF',
    winner: 'openai',
  },
  {
    category: 'INPAINTING WORKFLOW',
    openaiValue: 'Point-and-Shoot Hand-Drawn Apple Pencil / Mouse Circles',
    openaiNote: 'Zero Mask Exporting',
    googleValue: 'Traditional Bounding Box & Black/White Alpha Mask',
    googleNote: 'Requires Photoshop Prep',
    winner: 'openai',
  },
  {
    category: 'COST PER 1,000 IMAGES',
    openaiValue: '$50 – $85 (Token Metered: $30/1M Output Tokens)',
    openaiNote: 'Complexity Spikes Pricing',
    googleValue: '$20 (Fast) · $40 (Standard) Flat Rate',
    googleNote: '100% Predictable Budgeting',
    winner: 'google',
  },
  {
    category: 'PHOTOGRAPHIC REALISM',
    openaiValue: 'High Detail with Recognizable AI Gloss & Digital Sheen',
    googleValue: 'True 35mm Optical Bokeh, Subsurface Skin, Micro-Textures',
    winner: 'google',
  },
];

/**
 * Dave2DSpecsTable — Translucent Minimalist Dave2D Spec Comparison Card
 * - Screen occupancy < 22%, docked at bottom: 170px (clearing CC safe zone)
 * - Translucent frosted backing (rgba(8, 12, 22, 0.92)) with 1px hairline dividers
 * - Staggered Disney spring row reveals (4 frames per row)
 * - Subtle 3D perspective tilt & continuous camera drift
 * - Mobile-readable typography with clear category indicators
 */
export const Dave2DSpecsTable: React.FC<Dave2DSpecsTableProps> = ({
  title = '2026 FRONTIER IMAGE SYNTHESIS SPEC MATRIX',
  subtitle = 'SYSTEM ARCHITECTURE · SPEED · NATIVE FORMATS · REALISM VERDICT',
  rows = DEFAULT_ROWS,
  startFrame = 0,
  durationInFrames = 210,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Master card entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 180, damping: 22, mass: 1 },
  });

  // Exit slide & fade in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardOpacity = enterSpring * (1 - exitProgress);
  const cardTranslateY =
    interpolate(enterSpring, [0, 1], [40, 0]) + interpolate(exitProgress, [0, 1], [0, 24]);

  // Subtle continuous 3D tilt & drift
  const rotateX = interpolate(localFrame, [0, durationInFrames], [1.2, -0.6]);
  const rotateY = interpolate(localFrame, [0, durationInFrames], [-0.8, 0.8]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 170,
        left: '50%',
        transform: `translateX(-50%) translateY(${cardTranslateY}px) perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        width: 1240,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: cardOpacity,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '16px 26px 14px 26px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(18px)',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
          paddingBottom: 10,
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              {title}
            </span>
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#00DF89',
                backgroundColor: 'rgba(0, 223, 137, 0.12)',
                border: '1px solid rgba(0, 223, 137, 0.3)',
                borderRadius: 4,
                padding: '2px 7px',
              }}
            >
              DAVE2D MATTE MATRIX
            </span>
          </div>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.04em',
            }}
          >
            {subtitle}
          </span>
        </div>

        {/* Brand Column Headers */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <OpenAILogo size={20} color="#10A37F" />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#10A37F',
                letterSpacing: '0.02em',
              }}
            >
              OPENAI GPT IMAGE 2.6
            </span>
          </div>

          <div style={{ width: 1, height: 18, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GoogleGLogo size={18} />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#4285F4',
                letterSpacing: '0.02em',
              }}
            >
              GOOGLE IMAGEN 3
            </span>
          </div>
        </div>
      </div>

      {/* Spec Rows */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rows.map((row, idx) => {
          // Staggered spring reveal (4 frames per row)
          const rowDelay = 8 + idx * 4;
          const rowSpring = spring({
            frame: Math.max(0, localFrame - rowDelay),
            fps,
            config: { stiffness: 220, damping: 22, mass: 0.8 },
          });

          const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);
          const rowX = interpolate(rowSpring, [0, 1], [15, 0]);

          const isOpenAiWin = row.winner === 'openai';
          const isGoogleWin = row.winner === 'google';

          return (
            <div
              key={row.category}
              style={{
                display: 'grid',
                gridTemplateColumns: '220px 1fr 1fr',
                alignItems: 'center',
                gap: 16,
                padding: '8px 10px',
                borderBottom:
                  idx === rows.length - 1 ? 'none' : '1px solid rgba(255, 255, 255, 0.06)',
                backgroundColor:
                  idx % 2 === 0 ? 'rgba(255, 255, 255, 0.015)' : 'transparent',
                borderRadius: 6,
                opacity: rowOpacity,
                transform: `translateX(${rowX}px)`,
              }}
            >
              {/* Category Label */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 11,
                    fontFamily: 'ui-monospace, monospace',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: 'rgba(255, 255, 255, 0.65)',
                    textTransform: 'uppercase',
                  }}
                >
                  {row.category}
                </span>
              </div>

              {/* OpenAI Cell */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  padding: '4px 8px',
                  borderRadius: 6,
                  backgroundColor: isOpenAiWin ? 'rgba(16, 163, 127, 0.08)' : 'transparent',
                  border: isOpenAiWin ? '1px solid rgba(16, 163, 127, 0.22)' : '1px solid transparent',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: isOpenAiWin ? 700 : 500,
                      color: isOpenAiWin ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                      lineHeight: 1.3,
                    }}
                  >
                    {row.openaiValue}
                  </span>
                  {isOpenAiWin && (
                    <span
                      style={{
                        fontSize: 9,
                        fontFamily: 'ui-monospace, monospace',
                        fontWeight: 800,
                        color: '#10A37F',
                        backgroundColor: 'rgba(16, 163, 127, 0.18)',
                        padding: '1px 5px',
                        borderRadius: 3,
                        flexShrink: 0,
                      }}
                    >
                      ADVANTAGE
                    </span>
                  )}
                </div>
                {row.openaiNote && (
                  <span
                    style={{
                      fontSize: 10,
                      color: 'rgba(255, 255, 255, 0.45)',
                      fontFamily: 'ui-monospace, monospace',
                    }}
                  >
                    {row.openaiNote}
                  </span>
                )}
              </div>

              {/* Google Cell */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  padding: '4px 8px',
                  borderRadius: 6,
                  backgroundColor: isGoogleWin ? 'rgba(66, 133, 244, 0.08)' : 'transparent',
                  border: isGoogleWin ? '1px solid rgba(66, 133, 244, 0.22)' : '1px solid transparent',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: isGoogleWin ? 700 : 500,
                      color: isGoogleWin ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                      lineHeight: 1.3,
                    }}
                  >
                    {row.googleValue}
                  </span>
                  {isGoogleWin && (
                    <span
                      style={{
                        fontSize: 9,
                        fontFamily: 'ui-monospace, monospace',
                        fontWeight: 800,
                        color: '#4285F4',
                        backgroundColor: 'rgba(66, 133, 244, 0.18)',
                        padding: '1px 5px',
                        borderRadius: 3,
                        flexShrink: 0,
                      }}
                    >
                      ADVANTAGE
                    </span>
                  )}
                </div>
                {row.googleNote && (
                  <span
                    style={{
                      fontSize: 10,
                      color: 'rgba(255, 255, 255, 0.45)',
                      fontFamily: 'ui-monospace, monospace',
                    }}
                  >
                    {row.googleNote}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
