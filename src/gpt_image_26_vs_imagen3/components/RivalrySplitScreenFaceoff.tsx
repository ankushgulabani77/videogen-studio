import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  GoogleGLogo,
  ImagenSparkLogo,
  LoopingGifIcon,
  OpenAILogo,
  PencilMarkupIcon,
  VectorBezierIcon,
} from './BrandLogos';

export interface RivalryFeature {
  title: string;
  desc: string;
  type: 'strength' | 'weakness';
}

export interface RivalrySplitScreenFaceoffProps {
  title?: string;
  subtitle?: string;
  startFrame?: number;
  durationInFrames?: number;
  verdictText?: string;
  style?: React.CSSProperties;
}

const OPENAI_FEATURES: RivalryFeature[] = [
  {
    title: 'Native XML Vector SVGs',
    desc: 'Scalable Bézier curves & editable nodes in Figma',
    type: 'strength',
  },
  {
    title: '1-Shot Looping Sprite GIFs',
    desc: 'Instant animated motion loops for UI & stickers',
    type: 'strength',
  },
  {
    title: 'Apple Pencil Markup',
    desc: 'Circle objects directly to inpaint without masks',
    type: 'strength',
  },
  {
    title: 'Synthetic Digital Sheen',
    desc: 'Hyper-saturated gloss & recognizable AI look',
    type: 'weakness',
  },
];

const GOOGLE_FEATURES: RivalryFeature[] = [
  {
    title: '35mm Optical Prime Bokeh',
    desc: 'True physics-based depth-of-field falloff',
    type: 'strength',
  },
  {
    title: 'Subsurface Skin & Macro Textures',
    desc: 'Realistic wool fibers, hair follicles, zero plastic sheen',
    type: 'strength',
  },
  {
    title: 'Flat 4¢ Predictable Pricing',
    desc: 'No token spikes or reasoning budget surprises',
    type: 'strength',
  },
  {
    title: 'Raster Only (No Vectors)',
    desc: 'Zero SVG XML code or native animated GIF exports',
    type: 'weakness',
  },
];

/**
 * RivalrySplitScreenFaceoff — Subtle Floating Lower-Third Comparison Card
 * - OVERLAYS ON TOP of 1080p B-roll footage (strictly non-fullscreen)
 * - Left: OpenAI GPT Image 2.6 (Vector SVGs, Looping GIFs, Markup vs Synthetic Sheen)
 * - Right: Google Imagen 3 (True Bokeh, Subsurface Skin, Flat 4¢ vs Raster Only)
 * - Central VS pill with animated energy hairline
 * - Translucent frosted glass backing with 1px hairline border
 */
export const RivalrySplitScreenFaceoff: React.FC<RivalrySplitScreenFaceoffProps> = ({
  title = 'HEAD-TO-HEAD CREATIVE FACEOFF',
  subtitle = 'DEVELOPER TOOLING & VECTOR ASSETS VS ANALOG PHOTOREALISM',
  startFrame = 0,
  durationInFrames = 210,
  verdictText = 'VERDICT: OPENAI WINS DEV WORKFLOWS · GOOGLE WINS ANALOG REALISM',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Master entrance spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 190, damping: 22, mass: 0.9 },
  });

  // Exit transition in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardOpacity = enterSpring * (1 - exitProgress);
  const cardTranslateY =
    interpolate(enterSpring, [0, 1], [35, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Continuous subtle horizontal drift
  const driftX = Math.sin(localFrame * 0.04) * 2;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 170,
        left: '50%',
        transform: `translateX(calc(-50% + ${driftX}px)) translateY(${cardTranslateY}px)`,
        width: 1260,
        zIndex: 50,
        pointerEvents: 'none',
        opacity: cardOpacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '16px 24px 14px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.88), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        backdropFilter: 'blur(18px)',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Top Banner: Category Title & Verdict */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.10)',
          paddingBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontSize: 13,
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
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.04em',
            }}
          >
            {subtitle}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 4,
            padding: '3px 8px',
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: '#00DF89',
              letterSpacing: '0.06em',
            }}
          >
            {verdictText}
          </span>
        </div>
      </div>

      {/* Dual Split Columns with Center VS Detent */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 50px 1fr',
          alignItems: 'stretch',
          gap: 12,
        }}
      >
        {/* Left Column: OpenAI GPT Image 2.6 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            backgroundColor: 'rgba(16, 163, 127, 0.04)',
            border: '1px solid rgba(16, 163, 127, 0.18)',
            borderRadius: 12,
            padding: '12px 14px',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <OpenAILogo size={22} color="#10A37F" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.02em' }}>
                  OpenAI GPT Image 2.6
                </span>
                <span style={{ fontSize: 10, fontFamily: 'ui-monospace, monospace', color: '#10A37F' }}>
                  CREATIVE CODE & VECTOR WORKFLOWS
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 4 }}>
              <VectorBezierIcon size={16} color="#00D1FF" />
              <LoopingGifIcon size={16} color="#A855F7" />
              <PencilMarkupIcon size={16} color="#EF4444" />
            </div>
          </div>

          {/* Feature Badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {OPENAI_FEATURES.map((feat) => {
              const isWin = feat.type === 'strength';
              return (
                <div
                  key={feat.title}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '5px 8px',
                    borderRadius: 6,
                    backgroundColor: isWin ? 'rgba(16, 163, 127, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                    border: isWin
                      ? '1px solid rgba(16, 163, 127, 0.20)'
                      : '1px solid rgba(239, 68, 68, 0.22)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        backgroundColor: isWin ? '#10A37F' : '#EF4444',
                      }}
                    />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: isWin ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)',
                      }}
                    >
                      {feat.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: isWin ? 'rgba(255, 255, 255, 0.55)' : '#F87171',
                    }}
                  >
                    {feat.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center VS Detent */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
            }}
          />
          <div
            style={{
              zIndex: 10,
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#0C111E',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.6)',
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 900,
                fontFamily: 'ui-monospace, monospace',
                color: 'rgba(255, 255, 255, 0.8)',
                letterSpacing: '0.04em',
              }}
            >
              VS
            </span>
          </div>
        </div>

        {/* Right Column: Google Imagen 3 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            backgroundColor: 'rgba(66, 133, 244, 0.04)',
            border: '1px solid rgba(66, 133, 244, 0.18)',
            borderRadius: 12,
            padding: '12px 14px',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GoogleGLogo size={22} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.02em' }}>
                  Google Imagen 3
                </span>
                <span style={{ fontSize: 10, fontFamily: 'ui-monospace, monospace', color: '#4285F4' }}>
                  ANALOG PHOTOREALISM & OPTICS
                </span>
              </div>
            </div>

            <ImagenSparkLogo size={20} color="#4285F4" />
          </div>

          {/* Feature Badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {GOOGLE_FEATURES.map((feat) => {
              const isWin = feat.type === 'strength';
              return (
                <div
                  key={feat.title}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '5px 8px',
                    borderRadius: 6,
                    backgroundColor: isWin ? 'rgba(66, 133, 244, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                    border: isWin
                      ? '1px solid rgba(66, 133, 244, 0.20)'
                      : '1px solid rgba(239, 68, 68, 0.22)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        backgroundColor: isWin ? '#4285F4' : '#EF4444',
                      }}
                    />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: isWin ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)',
                      }}
                    >
                      {feat.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: isWin ? 'rgba(255, 255, 255, 0.55)' : '#F87171',
                    }}
                  >
                    {feat.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
