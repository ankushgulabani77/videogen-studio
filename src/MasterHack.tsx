import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';

export const MasterHack: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence from={0} durationInFrames={168}>
        <Scene1 />
      </Sequence>
      <Sequence from={168} durationInFrames={240}>
        <Scene2 />
      </Sequence>
    </AbsoluteFill>
  );
};
