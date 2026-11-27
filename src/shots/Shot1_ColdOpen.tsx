import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, interpolate, Sequence } from 'remotion';
import { ColorGrade } from '../components/ColorGrade';
import { KenBurns } from '../components/KenBurns';

export const Shot1_ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  const jitterSeed = Math.floor(frame / 15);
  const jx = (Math.sin(jitterSeed * 12.9898) * 43758.5453 % 1) * 6 - 3;
  const jy = (Math.sin(jitterSeed * 78.233) * 43758.5453 % 1) * 6 - 3;

  return (
    <ColorGrade cool>
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `translate(${jx}px, ${jy}px) scale(1.15)`,
          }}
        >
          <KenBurns durationInFrames={180} direction="zoom-in">
            <Video src={staticFile('assets/broll/real_001_nci_spiral_ct.mp4')} muted />
          </KenBurns>
        </div>

        <Sequence from={60} durationInFrames={120}>
          <PiPHands />
        </Sequence>
      </AbsoluteFill>
    </ColorGrade>
  );
};

const PiPHands: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 9], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 40,
        right: 40,
        width: '25%',
        opacity,
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        borderRadius: 6,
        overflow: 'hidden',
      }}
    >
      <Video src={staticFile('assets/broll/broll_001_hands_scan.mp4')} muted />
    </div>
  );
};
