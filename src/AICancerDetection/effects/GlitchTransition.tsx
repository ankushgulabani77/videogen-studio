// effects/GlitchTransition.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Luma Matte + RGB Split + Directional Blur transition
// Effect Blocks 5 + 8 combined into one cinematic cut
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { GDS } from '../GlobalDesignSystem';

interface GlitchTransitionProps {
  /** 'glitch' = RGB split zap, 'luma_circle' = expanding circle reveal, 'blur_punch' = directional blur */
  type?: 'glitch' | 'luma_circle' | 'blur_punch';
  color?: string;
}

export const GlitchTransition: React.FC<GlitchTransitionProps> = ({
  type = 'glitch',
  color = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const totalFrames = GDS.timing.transitionFrames;

  if (frame > totalFrames) return null;

  // ── GLITCH TYPE ─────────────────────────────
  if (type === 'glitch') {
    // Spike RGB offset + white flash on first 3 frames
    const flashOpacity = interpolate(frame, [0, 2, 6, totalFrames], [0, 0.9, 0.3, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
      easing: Easing.out(Easing.ease),
    });
    const rgbOffset = frame <= 4 ? interpolate(frame, [0, 1, 4], [0, 20, 0]) : 0;

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 1000 }}>
        {/* White flash */}
        <div style={{ position: 'absolute', inset: 0, background: color, opacity: flashOpacity }} />
        {/* RGB split flash */}
        {rgbOffset > 0 && (
          <>
            <div style={{ position: 'absolute', inset: 0, background: '#FF0000',
              opacity: 0.25, transform: `translateX(${rgbOffset}px)`, mixBlendMode: 'screen' }} />
            <div style={{ position: 'absolute', inset: 0, background: '#0000FF',
              opacity: 0.25, transform: `translateX(-${rgbOffset}px)`, mixBlendMode: 'screen' }} />
          </>
        )}
        <div data-sfx={GDS.audio.glitchTransition} style={{ display: 'none' }} />
      </AbsoluteFill>
    );
  }

  // ── LUMA MATTE CIRCLE (Effect Block 8) ───────
  if (type === 'luma_circle') {
    const scale = interpolate(frame, [0, 15, 20], [0, 1.6, 1.6], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const opacity = interpolate(frame, [15, 20], [1, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: 1920, height: 1920, borderRadius: '50%',
          background: color,
          transform: `scale(${scale})`,
          opacity,
        }} />
      </AbsoluteFill>
    );
  }

  // ── DIRECTIONAL BLUR PUNCH (into graphics) ────
  if (type === 'blur_punch') {
    // Blur: 0 → 80px at midpoint → 0px
    const blurPx = frame <= 6
      ? interpolate(frame, [0, 6], [0, 80], { easing: Easing.in(Easing.ease) })
      : interpolate(frame, [6, 12], [80, 0], { easing: Easing.out(Easing.ease), extrapolateRight: 'clamp' });
    const opacity = interpolate(frame, [0, 2, 10, 12], [0, 0.6, 0.6, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 1000,
        backdropFilter: `blur(${blurPx * 0.1}px)`,
        background: `rgba(0,0,0,${opacity})` }}>
        <div data-sfx="whoosh_hi" style={{ display: 'none' }} />
      </AbsoluteFill>
    );
  }

  return null;
};
