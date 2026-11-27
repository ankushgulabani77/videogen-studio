// effects/PunchIn.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 4 — Digital Punch-In
// Scale 100% → 118% in 4 frames. Hard, fast snap.
// Minimum 3 per 30 seconds of A-Roll.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { GDS } from '../GlobalDesignSystem';

interface PunchInProps {
  children: React.ReactNode;
  /** Frame to trigger punch-in */
  triggerFrame?: number;
  /** Scale to punch to (default 1.18 = 118%) */
  punchScale?: number;
  /** After N frames, punch back out to 1.0 */
  holdFrames?: number;
  /** Whether to also animate a micro camera-breath out after hold */
  breatheBack?: boolean;
}

export const PunchIn: React.FC<PunchInProps> = ({
  children,
  triggerFrame = 0,
  punchScale = GDS.timing.punchInScale,
  holdFrames = 30,
  breatheBack = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - triggerFrame;
  const inDuration = GDS.timing.punchInFrames;
  const outStart = inDuration + holdFrames;
  const outDuration = GDS.timing.punchOutFrames;

  let scale = 1.0;

  if (localFrame >= 0) {
    if (localFrame <= inDuration) {
      // Punch IN — ultra fast spring
      scale = spring({
        frame: localFrame,
        fps,
        config: GDS.easing.punchIn,
        from: 1.0,
        to: punchScale,
        durationInFrames: inDuration + 2,
      });
    } else if (breatheBack && localFrame >= outStart) {
      // Punch OUT — slightly slower settle
      scale = spring({
        frame: localFrame - outStart,
        fps,
        config: GDS.easing.standard,
        from: punchScale,
        to: 1.0,
        durationInFrames: outDuration + 4,
      });
    } else {
      scale = punchScale;
    }
  }

  return (
    <AbsoluteFill style={{
      transform: `scale(${scale})`,
      transformOrigin: 'center center',
    }}>
      {localFrame === 0 && <div data-sfx={GDS.audio.punchIn} style={{ display: 'none' }} />}
      {children}
    </AbsoluteFill>
  );
};
