import React from 'react';
import { AbsoluteFill, Img, Audio, staticFile, useCurrentFrame, Sequence } from 'remotion';
import { ColorGrade } from '../components/ColorGrade';
import { RingPulse } from '../components/RingPulse';
import { StampGhostStrike } from '../components/Stamp';

export const Shot7_Payoff: React.FC = () => {
  return (
    <ColorGrade>
      <AbsoluteFill style={{ backgroundColor: '#111' }}>
        <Img
          src={staticFile('assets/images/ai_img_001_ct_ring_v1.png')}
          style={{ width: '100%', height: '100%', objectFit: 'cover', mixBlendMode: 'screen', opacity: 0.9 }}
        />

        <RingPulse inFrame={0} />

        <Sequence from={14} durationInFrames={1}>
          <Audio src={staticFile('assets/audio/sfx_ai_ping.wav')} />
        </Sequence>

        <Sequence from={120} durationInFrames={180}>
          <StampGhostStrike startFrame={0} />
        </Sequence>

        <Sequence from={120} durationInFrames={1}>
          <Audio src={staticFile('assets/audio/sfx_whoosh_cut.wav')} volume={0.4} />
        </Sequence>
      </AbsoluteFill>
    </ColorGrade>
  );
};
