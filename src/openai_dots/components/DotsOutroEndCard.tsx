import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, staticFile, Img } from 'remotion';

export const DotsOutroEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroAnim = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 85 },
  });

  const opacity = interpolate(outroAnim, [0, 1], [0, 1]);
  const scale = interpolate(outroAnim, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#070C16',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 22,
        opacity,
        transform: `scale(${scale})`,
        zIndex: 50,
      }}
    >
      {/* Channel Emblem with Official Glowing Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '12px 30px',
          borderRadius: 36,
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid #FF6B4A',
            boxShadow: '0 0 20px rgba(255, 107, 74, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
            flexShrink: 0,
          }}
        >
          <Img
            src={staticFile('images/channel_logo.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.18em',
            color: '#FFFFFF',
          }}
        >
          DREAMS UNTOLD
        </span>
      </div>

      {/* Documentary Title */}
      <h2
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 48,
          fontWeight: 700,
          color: '#FAF7F0',
          margin: 0,
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}
      >
        The Death of Software
      </h2>

      {/* Subtitle / Topics */}
      <p
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
          color: '#A0AEC0',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          margin: 0,
        }}
      >
        OPENAI DOTS · CHATGPT SPACE · GPT-6.1 SOL · DECISIONS API · CODEX 3D
      </p>

      {/* Subscribe Button */}
      <div
        style={{
          padding: '14px 34px',
          borderRadius: 28,
          backgroundColor: '#FF6B4A',
          boxShadow: '0 0 30px rgba(255, 107, 74, 0.55)',
          marginTop: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          SUBSCRIBE FOR INVESTIGATIVE DOCUMENTARIES
        </span>
      </div>

      {/* Mandatory Fair Use Attribution */}
      <p
        style={{
          position: 'absolute',
          bottom: 35,
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          color: '#64748B',
          textAlign: 'center',
          lineHeight: 1.6,
          maxWidth: 900,
          letterSpacing: '0.06em',
          margin: 0,
        }}
      >
        FOOTAGE CREDITS: OPENAI OFFICIAL · CNET · CNBC TELEVISION · BLOOMBERG TECHNOLOGY
        <br />
        UNDER EDITORIAL COMMENTARY AND FAIR USE (17 U.S.C. § 107). ORIGINAL SCORE BY DREAMS UNTOLD.
      </p>
    </div>
  );
};
