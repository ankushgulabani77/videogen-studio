import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const CinematicPromptBarHero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const scale = interpolate(spr, [0, 1], [0.88, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.05) * 3;

  // Typing animation for prompt text
  const fullPrompt =
    'Fantasy world: a dragon carries an adventurer over a black sea to a burning shore...';
  const charsToShow = Math.min(
    fullPrompt.length,
    Math.floor(interpolate(frame, [12, 75], [0, fullPrompt.length], { extrapolateRight: 'clamp' }))
  );
  const typedText = fullPrompt.slice(0, charsToShow);
  const showCursor = Math.floor(frame / 8) % 2 === 0;

  return (
    <div
      style={{
        width: 860,
        backgroundColor: '#0F172A',
        borderRadius: 28,
        padding: '36px 36px',
        border: '1.5px solid rgba(168, 85, 247, 0.45)',
        boxShadow: `
          0 0 50px rgba(168, 85, 247, 0.22),
          0 35px 80px -10px rgba(0, 0, 0, 0.45)
        `,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Contrast Badge Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: 8,
              padding: '6px 14px',
              color: '#F87171',
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            TRADITIONAL VIDEO: 5s CLIP
          </span>
          <span style={{ color: '#64748B', fontSize: 16 }}>➔</span>
          <span
            style={{
              backgroundColor: 'rgba(168, 85, 247, 0.2)',
              border: '1px solid rgba(168, 85, 247, 0.5)',
              borderRadius: 8,
              padding: '6px 14px',
              color: '#C084FC',
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            NETA: PLAYABLE UNIVERSE
          </span>
        </div>

        <div style={{ color: '#94A3B8', fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>
          PROMPT ➔ 3D CANON
        </div>
      </div>

      {/* Typing Dark Prompt Bar */}
      <div
        style={{
          backgroundColor: '#020617',
          border: '1.5px solid rgba(168, 85, 247, 0.3)',
          borderRadius: 20,
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#A855F7', fontSize: 15, fontWeight: 800 }}>
          <span>✦</span>
          <span>ENTER UNIVERSE PREMISE:</span>
        </div>

        <div style={{ minHeight: 64, color: '#F8FAFC', fontSize: 20, fontWeight: 600, lineHeight: 1.5 }}>
          <span>{typedText}</span>
          {showCursor && (
            <span
              style={{
                display: 'inline-block',
                width: 3,
                height: 22,
                backgroundColor: '#A855F7',
                marginLeft: 4,
                verticalAlign: 'middle',
              }}
            />
          )}
        </div>
      </div>

      {/* Action Trigger Pill */}
      <div
        style={{
          backgroundColor: '#7C3AED',
          color: '#FFFFFF',
          borderRadius: 14,
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 8px 25px rgba(124, 58, 237, 0.4)',
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.04em' }}>
          GENERATE LIVING ATLAS & 3D CANON
        </span>
        <span style={{ fontSize: 20 }}>➔</span>
      </div>
    </div>
  );
};
