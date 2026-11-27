import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface GlyphScrambleCounterProps {
  value: string;
  startFrame?: number;
  durationFrames?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number | string;
  fontFamily?: string;
  letterSpacing?: string;
}

const GLYPHS = '0123456789ABCDEF$#%&*+=';

export const GlyphScrambleCounter: React.FC<GlyphScrambleCounterProps> = ({
  value,
  startFrame = 0,
  durationFrames = 28,
  fontSize = 64,
  color = '#ffffff',
  fontWeight = 800,
  fontFamily = 'Inter, system-ui, sans-serif',
  letterSpacing = '-0.03em',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentFrameRel = Math.max(0, frame - startFrame);
  const progress = interpolate(currentFrameRel, [0, durationFrames], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const chars = value.split('');
  const totalChars = chars.length;

  // Staggered reveal per character
  const displayed = chars.map((targetChar, index) => {
    // Reveal threshold for this character
    const charProgressThreshold = (index + 1) / totalChars;

    if (progress >= charProgressThreshold) {
      return { char: targetChar, locked: true };
    }

    // Still scrambling
    if (progress > 0) {
      // Deterministic pseudo-random glyph based on frame and index
      const seed = Math.floor((frame * 7 + index * 13) % GLYPHS.length);
      return { char: GLYPHS[seed], locked: false };
    }

    // Before animation starts
    return { char: ' ', locked: false };
  });

  // Spring punch scale on lock
  const punchSpring = spring({
    frame: Math.max(0, currentFrameRel - durationFrames + 4),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const scale = interpolate(punchSpring, [0, 1], [1.08, 1.0]);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontSize,
        fontWeight,
        color,
        fontFamily,
        letterSpacing,
        transform: `scale(${scale})`,
        transformOrigin: 'left center',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {displayed.map((item, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: item.locked ? 1 : 0.75,
            color: item.locked ? color : 'rgba(255, 255, 255, 0.45)',
            transition: 'color 0.1s ease',
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  );
};
