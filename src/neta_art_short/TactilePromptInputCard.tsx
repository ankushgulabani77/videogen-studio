import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface TactilePromptInputCardProps {
  promptText?: string;
  categoryLabel?: string;
  modelBadge?: string;
  accentColor?: string;
}

export const TactilePromptInputCard: React.FC<TactilePromptInputCardProps> = ({
  promptText = 'Fantasy world: a dragon carries an adventurer over a black sea to a burning shore...',
  categoryLabel = 'PROMPT TO 3D UNIVERSE',
  modelBadge = 'CLAUDE OPUS 3.5',
  accentColor = '#7C3AED',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.9 },
  });

  const scale = interpolate(spr, [0, 1], [0.92, 1]);
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const idleY = Math.sin(frame * 0.04) * 4;

  // Typewriter effect
  const charsToShow = Math.min(
    promptText.length,
    Math.floor(interpolate(frame, [8, 65], [0, promptText.length], { extrapolateRight: 'clamp' }))
  );
  const typedText = promptText.slice(0, charsToShow);
  const showCursor = Math.floor(frame / 7) % 2 === 0;

  return (
    <div
      style={{
        width: 920,
        backgroundColor: '#0F172A',
        borderRadius: 28,
        border: '3px solid rgba(255, 255, 255, 0.95)',
        boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.35), 0 10px 24px -4px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transform: `translateY(${idleY}px) scale(${scale})`,
        opacity,
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          height: 52,
          backgroundColor: '#1E293B',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: accentColor }} />
          <span style={{ color: '#F8FAFC', fontSize: 14, fontWeight: 800, letterSpacing: '0.04em' }}>
            {categoryLabel}
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(124, 58, 237, 0.25)',
            border: '1px solid rgba(124, 58, 237, 0.5)',
            borderRadius: 8,
            padding: '4px 14px',
            color: '#C084FC',
            fontSize: 13,
            fontWeight: 800,
            fontFamily: 'monospace',
          }}
        >
          {modelBadge}
        </div>
      </div>

      {/* Main Prompt Input Field */}
      <div
        style={{
          padding: '28px 32px',
          backgroundColor: '#020617',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#A855F7', fontSize: 14, fontWeight: 800 }}>
          <span>✦</span>
          <span>NATURAL LANGUAGE UNIVERSE SEED:</span>
        </div>

        <div
          style={{
            minHeight: 80,
            color: '#F8FAFC',
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: 'monospace',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 14,
            padding: '16px 20px',
          }}
        >
          <span>{typedText}</span>
          {showCursor && (
            <span
              style={{
                display: 'inline-block',
                width: 3,
                height: 24,
                backgroundColor: '#A855F7',
                marginLeft: 4,
                verticalAlign: 'middle',
              }}
            />
          )}
        </div>

        {/* Action Trigger Button */}
        <div
          style={{
            backgroundColor: accentColor,
            borderRadius: 14,
            padding: '14px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 8px 24px rgba(124, 58, 237, 0.4)',
          }}
        >
          <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 800, letterSpacing: '0.04em' }}>
            SYNTHESIZE COMPLETE 3D CANON
          </span>
          <span style={{ color: '#FFFFFF', fontSize: 20 }}>➔</span>
        </div>
      </div>
    </div>
  );
};
