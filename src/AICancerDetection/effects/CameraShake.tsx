// effects/CameraShake.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 7 — Camera Shake
// Wrap crash/impact moments. Shake decays over `decaySeconds`.
// intensity 28 = violent, 8 = subtle, 0 = off
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface ShakeProps {
  children: React.ReactNode;
  /** Peak shake amplitude in pixels. 28 = violent crash. */
  intensity?: number;
  /** Seconds until shake fully decays. Default 1.0 */
  decaySeconds?: number;
  /** Frame the shake starts (relative to Sequence start). Default 0 */
  triggerFrame?: number;
  /** Hz of shake — 18 = violent/sharp, 8 = rumble */
  frequency?: number;
}

// Pseudo-noise function (deterministic — same frame = same value)
function pseudoNoise(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export const CameraShake: React.FC<ShakeProps> = ({
  children,
  intensity = 28,
  decaySeconds = 1.0,
  triggerFrame = 0,
  frequency = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - triggerFrame;
  if (localFrame < 0 || intensity === 0) return <>{children}</>;

  const elapsed = localFrame / fps;
  const decayFactor = Math.max(0, 1 - elapsed / decaySeconds);
  const amp = intensity * decayFactor;

  if (amp < 0.5) return <>{children}</>;

  // Pseudo-random shake per frame
  const shakeX = (pseudoNoise(frame * frequency * 0.1) - 0.5) * 2 * amp;
  const shakeY = (pseudoNoise(frame * frequency * 0.1 + 100) - 0.5) * 2 * amp;
  const shakeRot = (pseudoNoise(frame * frequency * 0.1 + 200) - 0.5) * (amp * 0.15);

  return (
    <AbsoluteFill style={{
      transform: `translate(${shakeX}px, ${shakeY}px) rotate(${shakeRot}deg)`,
    }}>
      {children}
    </AbsoluteFill>
  );
};
