import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile, Img } from 'remotion';

interface KineticWordPunchProps {
  category?: string;
  word1: string;
  word2?: string;
  word3?: string;
  highlightWord?: string;
  subtext?: string;
  bgImage?: string;
  delay?: number;
  duration?: number;
  playImpact?: boolean;
  transparentBg?: boolean;
}

export const KineticWordPunch: React.FC<KineticWordPunchProps> = ({
  category = 'CAPITAL EXPENDITURE',
  word1,
  word2,
  word3,
  highlightWord,
  subtext,
  bgImage,
  delay = 0,
  duration = 85,
  playImpact = true,
  transparentBg = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.75 },
  });

  if (frame < delay) return null;

  // Exit transition in final 14 frames
  const exitStart = delay + duration - 14;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 1.08]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1.0, 0]);

  const scale = interpolate(entrance, [0, 1], [0.86, 1.0]) * exitScale;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const continuousZoom = interpolate(frame - delay, [0, duration], [1.0, 1.05]);
  const trackingExpand = interpolate(frame - delay, [0, duration], [1, 4]);

  // Fallback authentic image if bgImage not provided and transparentBg is false
  const activeBg = bgImage || (!transparentBg ? 'ai_apocalypse/assets/images/wiki_datacenter.jpg' : null);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* 1. Authentic Photographic Background (ZERO Pitch Black Background) */}
      {activeBg && (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile(activeBg)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.50) contrast(1.18) saturate(0.9)',
              transform: `scale(${interpolate(frame - delay, [0, duration], [1.02, 1.08])}) translate(${interpolate(
                frame - delay,
                [0, duration],
                [0, -10]
              )}px, 0)`,
            }}
          />
          {/* Subtle Focus Vignette — Keeps Background Visible, Never Black */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 50%, rgba(10, 16, 26, 0.40) 0%, rgba(6, 11, 20, 0.72) 100%)',
            }}
          />
        </div>
      )}

      {/* Zero dark vignette when transparentBg is true so underlying photo/video stays 100% bright and vibrant */}

      {/* 2. Massive Typographic Slam Arena */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale * continuousZoom})`,
          opacity,
          perspective: 1000,
          padding: '0 40px',
        }}
      >
        {playImpact && frame === delay && (
          <Audio src={staticFile('ai_apocalypse/assets/audio/sub_impact.wav')} volume={0.35} />
        )}

        {/* Category Pill with Monospace Tracking & Oxblood Styling */}
        {category && (
          <div
            style={{
              backgroundColor: '#991B1B', // Oxblood classification tag
              color: '#FAF7F0',
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: '2.5px',
              fontFamily: "'Space Mono', 'Courier New', monospace",
              textTransform: 'uppercase',
              padding: '6px 20px',
              border: '1.5px solid rgba(255, 255, 255, 0.3)',
              marginBottom: 16,
              boxShadow: '0 4px 25px rgba(153, 27, 27, 0.5)',
            }}
          >
            {category}
          </div>
        )}

        {/* Visceral Heavy Condensed Grotesque Typography */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            lineHeight: 0.95,
            fontFamily: "'Impact', 'Bebas Neue', 'Oswald', sans-serif",
            textTransform: 'uppercase',
          }}
        >
          <div
            style={{
              fontSize: 94,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: `${trackingExpand}px`,
              textShadow: '0 4px 25px rgba(0, 0, 0, 0.95), 0 2px 6px rgba(0, 0, 0, 0.90)',
            }}
          >
            {word1}
          </div>

          {word2 && (
            <div
              style={{
                fontSize: 106,
                fontWeight: 900,
                color: highlightWord === word2 ? '#F59E0B' : '#FFFFFF',
                letterSpacing: `${trackingExpand - 0.5}px`,
                marginTop: 6,
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95), 0 2px 8px rgba(0, 0, 0, 0.90)',
              }}
            >
              {word2}
            </div>
          )}

          {word3 && (
            <div
              style={{
                fontSize: 94,
                fontWeight: 900,
                color: highlightWord === word3 ? '#F59E0B' : '#FFFFFF',
                letterSpacing: `${trackingExpand}px`,
                marginTop: 6,
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95), 0 2px 8px rgba(0, 0, 0, 0.90)',
              }}
            >
              {word3}
            </div>
          )}
        </div>

        {/* Subtext Bar: Tabular Monospace Editorial Caption */}
        {subtext && (
          <div
            style={{
              marginTop: 22,
              backgroundColor: '#0A131F',
              border: '1.5px solid rgba(255, 255, 255, 0.20)',
              borderLeft: '5px solid #D97706',
              padding: '8px 24px',
              color: '#FAF7F0',
              fontSize: 14,
              fontWeight: 800,
              fontFamily: "'Space Mono', 'Courier New', monospace",
              letterSpacing: '1.2px',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)',
            }}
          >
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
};
