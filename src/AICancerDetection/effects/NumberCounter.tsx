// effects/NumberCounter.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 2 — Number Counting Expression
// Counts from startValue → endValue with extreme easing
// Drives a riser audio marker automatically
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { GDS } from '../GlobalDesignSystem';

interface NumberCounterProps {
  startValue: number;
  endValue: number;
  /** Duration in frames */
  durationFrames: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  easing?: 'easeOut_extreme' | 'easeInOut_smooth' | 'spring';
  fontSize?: number;
  color?: string;
  glowColor?: string;
  label?: string;
}

export const NumberCounter: React.FC<NumberCounterProps> = ({
  startValue,
  endValue,
  durationFrames,
  prefix = '',
  suffix = '',
  decimals = 0,
  easing: easingType = 'easeOut_extreme',
  fontSize = GDS.fontSizes.dataNum,
  color = GDS.colors.cyan,
  glowColor,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Easing type selection
  let progress: number;
  if (easingType === 'spring') {
    progress = spring({ frame, fps, config: GDS.easing.chartBurst, durationInFrames: durationFrames });
  } else if (easingType === 'easeOut_extreme') {
    progress = interpolate(frame, [0, durationFrames], [0, 1], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.poly(4)), // poly-4 = explosive exit
    });
  } else {
    progress = interpolate(frame, [0, durationFrames], [0, 1], {
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.ease),
    });
  }

  const currentValue = startValue + (endValue - startValue) * progress;
  const formatted = currentValue.toFixed(decimals);
  const glow = glowColor ?? color;

  // Riser SFX marker
  const sfxActive = frame === 0 ? 'riser_loop' : frame >= durationFrames ? 'impact_boom' : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      {sfxActive && <div data-sfx={sfxActive} style={{ display: 'none' }} />}
      <div style={{
        fontFamily: GDS.fonts.data,
        fontSize,
        fontWeight: 900,
        color,
        lineHeight: 1,
        letterSpacing: GDS.letterSpacing.tight,
        textShadow: `0 0 30px ${glow}80, 0 0 60px ${glow}40`,
        // Subtle scale pulse linked to progress
        transform: `scale(${1 + (progress < 0.95 ? progress * 0.04 : 0)})`,
        transition: 'none',
      }}>
        {prefix}{formatted}{suffix}
      </div>
      {label && (
        <div style={{
          fontFamily: GDS.fonts.body,
          fontSize: 18,
          color: GDS.colors.grey,
          letterSpacing: GDS.letterSpacing.broadcast,
          textTransform: 'uppercase',
          marginTop: 4,
        }}>
          {label}
        </div>
      )}
    </div>
  );
};
