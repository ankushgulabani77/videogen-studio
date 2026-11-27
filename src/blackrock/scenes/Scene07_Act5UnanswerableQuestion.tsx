import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { BigThreeOligopolyCard } from '../components/BigThreeOligopolyCard';

export const Scene07_Act5UnanswerableQuestion: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/07_act5_unanswerable_question.mp3')} volume={1.0} />

      {/* 0:00 - 0:22 (Frames 0 - 660) | The Big Three Oligopoly */}
      <Sequence from={0} durationInFrames={660}>
        <OffthreadVideo src={staticFile('blackrock/footage/airplanes_tarmac_runway.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <BigThreeOligopolyCard from={15} />
      </Sequence>

      {/* 0:22 - 0:42 (Frames 660 - 1260) | Banks & Financial System */}
      <Sequence from={660} durationInFrames={600}>
        <OffthreadVideo src={staticFile('blackrock/footage/bank_vault_financial.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="Do competing companies really compete?" style="popIn" from={15} />
      </Sequence>

      {/* 0:42 - 1:02.6 (Frames 1260 - 1878) | Tech monopolies & Fed watchdogs */}
      <Sequence from={1260} durationInFrames={618}>
        <OffthreadVideo src={staticFile('blackrock/footage/silicon_valley_tech_campus.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="What happens if a company this deep makes a mistake?" style="popIn" from={20} />
      </Sequence>
    </AbsoluteFill>
  );
};
