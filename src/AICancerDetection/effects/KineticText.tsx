// effects/KineticText.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 1 + 3 — Kinetic Typography with Wiggle Float
// Slides in from right with extreme ease-out.
// Floats subtly using sinusoidal motion (replaces wiggle expression).
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GDS } from '../GlobalDesignSystem';

interface KineticTextProps {
  text: string;
  /** Start X offset (px) — slides from this position to 0 */
  startOffsetX?: number;
  /** Frame delay for stagger */
  delay?: number;
  fontSize?: number;
  color?: string;
  glowColor?: string;
  fontFamily?: string;
  fontWeight?: number | string;
  letterSpacing?: string;
  /** Enable floating wiggle after slide-in */
  float?: boolean;
  /** Float amplitude in px */
  floatAmpX?: number;
  floatAmpY?: number;
  /** Float frequency (lower = slower) */
  floatFreq?: number;
  /** Slow upward drift px/sec */
  driftY?: number;
  textAlign?: 'left' | 'center' | 'right';
  textTransform?: 'uppercase' | 'none' | 'capitalize';
  /** Label shown below in grey */
  sublabel?: string;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  startOffsetX = 120,
  delay = 0,
  fontSize = GDS.fontSizes.headline,
  color = GDS.colors.white,
  glowColor,
  fontFamily = GDS.fonts.headline,
  fontWeight = 900,
  letterSpacing = GDS.letterSpacing.broadcast,
  float = true,
  floatAmpX = 3,
  floatAmpY = 4,
  floatFreq = 0.4,
  driftY = 10,   // px over 3 seconds
  textAlign = 'left',
  textTransform = 'uppercase',
  sublabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const t = localFrame / fps;

  // Slide in with extreme ease-out
  const slideIn = spring({
    frame: localFrame,
    fps,
    config: GDS.easing.textSlide,
    durationInFrames: 18,
  });
  const translateX = (1 - slideIn) * startOffsetX;

  // Wiggle float (sinusoidal — deterministic per frame)
  const floatX = float ? Math.sin(t * floatFreq * Math.PI * 2) * floatAmpX : 0;
  const floatY = float ? Math.sin(t * floatFreq * 0.7 * Math.PI * 2) * floatAmpY : 0;
  const rotation = float ? Math.sin(t * 0.3 * Math.PI * 2) * 0.4 : 0;

  // Slow upward drift
  const drift = float ? -(t / 3) * driftY * slideIn : 0;

  const glow = glowColor ?? color;

  return (
    <div style={{
      transform: `translateX(${translateX + floatX}px) translateY(${floatY + drift}px) rotate(${rotation}deg)`,
      opacity: slideIn,
      textAlign,
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
    }}>
      <div data-sfx={delay === 0 ? GDS.audio.showHeadline : null} style={{ display: 'none' }} />
      <div style={{
        fontFamily,
        fontSize,
        fontWeight,
        color,
        letterSpacing,
        textTransform,
        lineHeight: 1.1,
        textShadow: `0 0 20px ${glow}60`,
        // Motion blur simulation via slight blur at high velocity
        filter: slideIn < 0.7 ? `blur(${(1 - slideIn) * 3}px)` : 'none',
      }}>
        {text}
      </div>
      {sublabel && (
        <div style={{
          fontFamily: GDS.fonts.body,
          fontSize: 18,
          color: GDS.colors.grey,
          letterSpacing: GDS.letterSpacing.broadcast,
          textTransform: 'uppercase',
          fontWeight: 600,
        }}>
          {sublabel}
        </div>
      )}
    </div>
  );
};
