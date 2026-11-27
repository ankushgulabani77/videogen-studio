import React from 'react';
import { OffthreadVideo, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

interface KenBurns {
  scaleStart: number;
  scaleEnd:   number;
  xStart:     number;
  xEnd:       number;
  yStart:     number;
  yEnd:       number;
}

interface Props {
  src:        string;
  startFrame: number;
  endFrame:   number;
  width:      number;
  height:     number;
  kenBurns?:  KenBurns;
  volume?:    number;
}

const DEFAULT_KB: KenBurns = { scaleStart: 1.05, scaleEnd: 1.15, xStart: 0, xEnd: -2, yStart: 0, yEnd: -1 };

export const BRollPlayer: React.FC<Props> = ({
  src, startFrame, endFrame, width, height,
  kenBurns = DEFAULT_KB, volume = 0,
}) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur     = endFrame - startFrame;

  // Local progress within this clip
  const localFrame = Math.max(0, frame - startFrame);
  const t          = dur > 0 ? Math.min(1, localFrame / dur) : 0;

  // Fade in/out
  const fadeIn  = interpolate(localFrame, [0, 8],  [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [dur - 8, dur], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  // Ken Burns
  const scale = interpolate(t, [0, 1], [kenBurns.scaleStart, kenBurns.scaleEnd]);
  const tx    = interpolate(t, [0, 1], [kenBurns.xStart, kenBurns.xEnd]);
  const ty    = interpolate(t, [0, 1], [kenBurns.yStart, kenBurns.yEnd]);

  if (frame < startFrame || frame > endFrame) return null;

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width, height,
      overflow: 'hidden', opacity,
    }}>
      <OffthreadVideo
        src={src}
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transform: `scale(${scale}) translate(${tx}%, ${ty}%)`,
          transformOrigin: 'center center',
        }}
        volume={volume}
        startFrom={Math.max(0, localFrame)}
      />
      {/* Dark overlay for text readability */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,13,26,0.4) 0%, rgba(5,13,26,0.6) 100%)',
      }} />
    </div>
  );
};
