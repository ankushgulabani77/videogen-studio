import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { OwnershipDonutChart } from '../components/OwnershipDonutChart';

export const Scene05_Act3InvisibleVote: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/05_act3_invisible_vote.mp3')} volume={1.0} />

      {/* 0:00 - 0:16 (Frames 0 - 480) | Buying ETF = Handing Over a Vote */}
      <Sequence from={0} durationInFrames={480}>
        <OffthreadVideo src={staticFile('blackrock/footage/smartphone_stocks_scroll.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="Every share comes with a vote." style="popIn" from={20} />
      </Sequence>

      {/* 0:16 - 0:34 (Frames 480 - 1020) | Corporate Boardroom Voting Power */}
      <Sequence from={480} durationInFrames={540}>
        <OffthreadVideo src={staticFile('blackrock/footage/corporate_boardroom_meeting.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <OwnershipDonutChart from={15} />
      </Sequence>

      {/* 0:34 - 0:48 (Frames 1020 - 1440) | A Quiet Vote Inside Every Boardroom */}
      <Sequence from={1020} durationInFrames={420}>
        <OffthreadVideo src={staticFile('blackrock/footage/boardroom_empty_dusk.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="A quiet vote inside almost every boardroom." style="popIn" from={15} />
      </Sequence>
    </AbsoluteFill>
  );
};
