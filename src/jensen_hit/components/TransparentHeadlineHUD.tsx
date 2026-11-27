import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface TransparentHeadlineHUDProps {
  title?: string;
  subtitle?: string;
}

/**
 * TransparentHeadlineHUD
 * ============================================================================
 * Minimalist Bloomberg Originals / Apple Keynote Transparent Title Card
 * 
 * Rules Applied:
 * - Only the Punch Title and the Subtitle line (Zero extra text/pills/telemetry)
 * - Zero artificial shadows (No boxShadow, textShadow, or drop-shadow filters)
 * - High-end frosted glass backing: rgba(12, 17, 28, 0.45) with backdrop-filter: blur(16px)
 * - 1px crisp hairline border: rgba(255, 255, 255, 0.12)
 * - 100% visible moving background 1080p footage
 * ============================================================================
 */
export const TransparentHeadlineHUD: React.FC<TransparentHeadlineHUDProps> = ({
  title = 'THE JENSEN TRAP',
  subtitle = "Why Silicon Valley Cannot Replace NVIDIA's Indispensable Founder",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth entrance spring
  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  // Continuous subtle Ken Burns floating camera drift
  const driftScale = interpolate(frame, [0, 300], [1.0, 1.025], {
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, 300], [0, -6], {
    extrapolateRight: 'clamp',
  });

  const cardTranslateY = interpolate(cardSpring, [0, 1], [35, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {/* Floating Translucent Glass HUD Card (Zero Shadows) */}
      <div
        style={{
          width: 1040,
          maxWidth: '90%',
          backgroundColor: 'rgba(12, 17, 28, 0.50)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 20,
          padding: '44px 56px',
          boxSizing: 'border-box',
          opacity: cardSpring,
          transform: `translateY(${cardTranslateY + driftY}px) scale(${driftScale})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Punch Title: High-Impact Typography (Zero Shadows) */}
        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: 66,
              fontWeight: 950,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              background:
                'linear-gradient(135deg, #FFFFFF 0%, #E0F2FE 45%, #1FD7E5 80%, #C084FC 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {title}
          </div>
        </div>

        {/* The Subtitle: Clean Single / 2-Line Verdict */}
        <div
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 24,
            fontWeight: 500,
            color: '#E2E8F0',
            lineHeight: 1.45,
            maxWidth: 880,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
