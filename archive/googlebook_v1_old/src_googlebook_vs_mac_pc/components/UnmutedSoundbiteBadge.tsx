import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export interface UnmutedSoundbiteBadgeProps {
  speaker: string;
  source: string;
  quote: string;
  /** Layout style: 'split' places archival badge at top-right and subtitle at bottom; 'dock' unifies both at bottom */
  layout?: 'split' | 'dock';
}

export const UnmutedSoundbiteBadge: React.FC<UnmutedSoundbiteBadgeProps> = ({
  speaker,
  source,
  quote,
  layout = 'split',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const badgeTranslateY = interpolate(entrance, [0, 1], [-25, 0]);
  const quoteTranslateY = interpolate(entrance, [0, 1], [25, 0]);

  // Animated 8-band broadcast VU audio spectrum meter
  const vuBands = [0, 1, 2, 3, 4, 5, 6, 7];

  if (layout === 'split') {
    return (
      <>
        {/* 1. TOP-RIGHT ARCHIVAL VERIFICATION BADGE (Zero face blockage) */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            right: 80,
            maxWidth: 480,
            backgroundColor: TOKENS.NEWSPRINT,
            border: TOKENS.BORDER_SOLID,
            borderLeft: '5px solid #FFFFFF',
            padding: '16px 22px',
            opacity,
            transform: `translateY(${badgeTranslateY}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            zIndex: 60,
          }}
        >
          {/* Status Row with animated VU meter */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 18 }}>
              {vuBands.map((i) => {
                const barHeight = 6 + Math.abs(Math.sin(frame * 0.28 + i * 0.75)) * 12;
                return (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: barHeight,
                      backgroundColor: '#FFFFFF',
                      borderRadius: 1,
                    }}
                  />
                );
              })}
            </div>

            <span
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 13,
                letterSpacing: '0.15em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </span>
          </div>

          {/* Speaker & Source citation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 17,
                fontWeight: 700,
                color: '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {speaker}
            </div>
            <div
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 12,
                color: 'rgba(255, 255, 255, 0.7)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {source}
            </div>
          </div>
        </div>

        {/* 2. BOTTOM KINETIC SUBTITLE CHYRON (Strictly above 160px CC safe zone) */}
        <div
          style={{
            position: 'absolute',
            bottom: 185,
            left: 80,
            right: 80,
            maxWidth: 1120,
            margin: '0 auto',
            backgroundColor: 'rgba(7, 11, 20, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.20)',
            borderLeft: '5px solid #FFFFFF',
            padding: '22px 32px',
            opacity,
            transform: `translateY(${quoteTranslateY}px)`,
            display: 'flex',
            alignItems: 'center',
            zIndex: 60,
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 28,
              lineHeight: 1.35,
              color: '#FFFFFF',
              fontStyle: 'italic',
            }}
          >
            "{quote}"
          </div>
        </div>
      </>
    );
  }

  // Unified dock fallback
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 185,
        left: 80,
        right: 80,
        maxWidth: 1040,
        margin: '0 auto',
        backgroundColor: TOKENS.NEWSPRINT,
        border: TOKENS.BORDER_SOLID,
        borderLeft: `5px solid ${TOKENS.CORAL}`,
        padding: '22px 32px',
        opacity,
        transform: `translateY(${quoteTranslateY}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        zIndex: 50,
      }}
    >
      {/* Top Header Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 20 }}>
            {vuBands.map((i) => {
              const barHeight = 6 + Math.abs(Math.sin(frame * 0.28 + i * 0.75)) * 14;
              return (
                <div
                  key={i}
                  style={{
                    width: 3,
                    height: barHeight,
                    backgroundColor: TOKENS.CYAN,
                    borderRadius: 1,
                  }}
                />
              );
            })}
          </div>

          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 14,
              letterSpacing: '0.15em',
              color: TOKENS.CYAN,
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            AUTHENTIC RECORDING · UNMUTED SPEECH
          </span>
        </div>

        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 13,
            color: TOKENS.ANTIQUE_GOLD,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          {source}
        </span>
      </div>

      {/* Speaker Name */}
      <div
        style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: 17,
          fontWeight: 700,
          color: TOKENS.AMBER,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}
      >
        {speaker}
      </div>

      {/* Spoken Quote Subtitles */}
      <div
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: 27,
          lineHeight: 1.35,
          color: TOKENS.AGED_LINEN,
          fontStyle: 'italic',
        }}
      >
        "{quote}"
      </div>
    </div>
  );
};
