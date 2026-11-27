import React from 'react';
import { AbsoluteFill, Video, staticFile, Audio, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { ColorGrade } from '../components/ColorGrade';
import { KenBurns } from '../components/KenBurns';
import { Stamp } from '../components/Stamp';

export const Shot3_ScanReview: React.FC = () => {
  const frame = useCurrentFrame();
  const desatPulse = frame > 90 ? interpolate(frame, [90, 100], [1, 0.85], { extrapolateRight: 'clamp' }) : 1;

  return (
    <ColorGrade>
      <AbsoluteFill style={{ filter: `saturate(${desatPulse})` }}>
        <KenBurns durationInFrames={210} direction="pan-right">
          <Video src={staticFile('assets/broll/real_012_nci_xray.mp4')} muted />
        </KenBurns>
      </AbsoluteFill>

      <Stamp landFrame={90} />

      <Sequence from={89} durationInFrames={1}>
        <Audio src={staticFile('assets/audio/sfx_stamp_green.wav')} />
      </Sequence>
    </ColorGrade>
  );
};
