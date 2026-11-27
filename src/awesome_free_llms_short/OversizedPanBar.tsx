import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface OversizedPanBarProps {
  promptText: string;
  categoryLabel?: string;
  modelBadge?: string;
  panDistance?: number;
  delay?: number;
  accentColor?: string;
}

export const OversizedPanBar: React.FC<OversizedPanBarProps> = ({
  promptText,
  categoryLabel = 'ENTER UNIVERSE PROMPT',
  modelBadge = 'CLAUDE OPUS 3.5',
  panDistance = 380,
  delay = 0,
  accentColor = '#7C3AED',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Entrance spring
  const enterSpr = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.9 },
  });

  const enterScale = interpolate(enterSpr, [0, 1], [0.92, 1]);
  const enterOpacity = interpolate(adjustedFrame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Smooth horizontal pan from right to left across camera
  const panX = interpolate(adjustedFrame, [0, 240], [100, -panDistance], {
    extrapolateRight: 'clamp',
  });

  // Typing animation
  const charsToShow = Math.min(
    promptText.length,
    Math.floor(interpolate(adjustedFrame, [10, 80], [0, promptText.length], { extrapolateRight: 'clamp' }))
  );
  const typed = promptText.slice(0, charsToShow);
  const showCursor = Math.floor(adjustedFrame / 8) % 2 === 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 360,
        left: '50%',
        width: 2000,
        transform: `translateX(calc(-50% + ${panX}px)) scale(${enterScale})`,
        opacity: enterOpacity,
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          backgroundColor: '#0F172A',
          borderRadius: 24,
          border: '3px solid #FFFFFF',
          boxShadow: `
            0 32px 64px -12px rgba(0, 0, 0, 0.28),
            0 8px 24px -4px rgba(0, 0, 0, 0.15)
          `,
          padding: '28px 44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 36,
          fontFamily: "'Inter', monospace",
        }}
      >
        {/* Left Prefix */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 14px ${accentColor}`,
            }}
          />
          <span
            style={{
              color: '#94A3B8',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {categoryLabel}:
          </span>
        </div>

        {/* Typed Prompt Bar */}
        <div
          style={{
            flex: 1,
            color: '#F8FAFC',
            fontSize: 32,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            letterSpacing: '-0.01em',
          }}
        >
          <span>{typed}</span>
          {showCursor && (
            <span
              style={{
                display: 'inline-block',
                width: 4,
                height: 34,
                backgroundColor: accentColor,
                marginLeft: 4,
                verticalAlign: 'middle',
              }}
            />
          )}
        </div>

        {/* Right Model Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 100,
            padding: '10px 24px',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 20 }}>🧠</span>
          <span style={{ color: '#E2E8F0', fontSize: 20, fontWeight: 800 }}>
            {modelBadge}
          </span>
          <span style={{ color: accentColor, fontSize: 22 }}>➔</span>
        </div>
      </div>
    </div>
  );
};
