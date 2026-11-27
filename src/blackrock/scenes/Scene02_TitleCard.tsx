import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { TitleCard } from '../components/TitleCard';

export const Scene02_TitleCard: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/02_title_card.mp3')} volume={1.0} />
      <Audio src={staticFile('blackrock/audio/cinematic_sub_boom.wav')} volume={0.85} />
      <TitleCard />
    </AbsoluteFill>
  );
};
