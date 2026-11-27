import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface ClaudeQuoteBadgeProps {
  category: string;
  speaker: string;
  quote: string;
  delayFrames?: number;
}

export const ClaudeQuoteBadge: React.FC<ClaudeQuoteBadgeProps> = ({
  category,
  speaker,
  quote,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delayFrames);

  const entrance = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const slideY = interpolate(entrance, [0, 1], [40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 90,
        transform: `translateY(${slideY}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 50,
      }}
    >
      {/* Category Pill — Flat Anthropic Terracotta */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          backgroundColor: '#CC5A2B',
          padding: '6px 18px',
          borderRadius: 20,
          border: '1px solid rgba(255, 255, 255, 0.2)',
          alignSelf: 'flex-start',
        }}
      >
        <span style={{ fontSize: 16, color: '#FFFFFF', lineHeight: 1 }}>✻</span>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 16,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {category}
        </span>
      </div>

      {/* Main Quote Card (Zero Drop Shadows) */}
      <div
        style={{
          backgroundColor: '#181816',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderLeft: '4px solid #CC5A2B',
          padding: '18px 28px',
          borderRadius: 12,
          minWidth: 500,
          maxWidth: 900,
        }}
      >
        <div
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 15,
            fontWeight: 700,
            color: '#CC5A2B',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          {speaker}
        </div>
        <div
          style={{
            fontFamily: '"Tiempos Headline", "Canela", Georgia, serif',
            fontSize: 30,
            fontWeight: 600,
            color: '#FBF9F5',
            lineHeight: 1.3,
            fontStyle: 'italic',
          }}
        >
          "{quote}"
        </div>
      </div>
    </div>
  );
};
