import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const subtitleData = [
  { startSec: 0.1, endSec: 10.57, text: "At Phenomenon Studio, we design products backed by top-tier investors like Y Combinator and a16z, helping clients raise over 500 million dollars." },
  { startSec: 10.52, endSec: 14.95, text: "Building products is hard, but finding the right partner shouldn't be." },
  { startSec: 14.95, endSec: 21.72, text: "Stop waiting months to hire in-house—we embed dedicated senior talent directly into your workflow." },
  { startSec: 21.72, endSec: 29.12, text: "Whether you need a design prototype, product discovery, or rapid MVP development... we are ready to launch." },
  { startSec: 29.12, endSec: 32.0, text: "Explore all our services today." }
];

export const SubtitleTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSubtitle = subtitleData.find(
    s => frame >= s.startSec * fps && frame < s.endSec * fps
  );

  if (!currentSubtitle) return null;

  const startFrame = currentSubtitle.startSec * fps;
  
  // Pop animation
  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 200 }
  });

  const opacity = interpolate(frame - startFrame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 80,
        pointerEvents: 'none',
        zIndex: 9999
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          padding: '16px 32px',
          borderRadius: 24,
          transform: `scale(${scale})`,
          opacity,
          maxWidth: '80%',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <h1
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 42,
            fontWeight: 800,
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1.4,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)'
          }}
        >
          {currentSubtitle.text}
        </h1>
      </div>
    </AbsoluteFill>
  );
};
