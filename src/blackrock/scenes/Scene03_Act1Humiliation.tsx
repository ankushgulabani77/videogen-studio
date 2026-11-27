import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { StatCounter } from '../components/StatCounter';
import { ArchivalPhotoCard } from '../components/ArchivalPhotoCard';

export const Scene03_Act1Humiliation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {/* New Cinematic Audio */}
      <Audio src={staticFile('blackrock/audio/03_act1_humiliation.mp3')} volume={1.0} />

      {/* 0:00 - 0:08 (Frames 0 - 240) | 1980s Wall Street */}
      <Sequence from={0} durationInFrames={240}>
        <OffthreadVideo src={staticFile('blackrock/footage/1980s_trading_floor.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="1986. First Boston Corporation." style="popIn" from={15} />
      </Sequence>

      {/* 0:08 - 0:16 (Frames 240 - 480) | Rising Star on Wall Street */}
      <Sequence from={240} durationInFrames={240}>
        <OffthreadVideo src={staticFile('blackrock/footage/1980s_nyc_street.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Sequence>

      {/* 0:16 - 0:25 (Frames 480 - 750) | $100 Million Loss */}
      <Sequence from={480} durationInFrames={270}>
        <OffthreadVideo src={staticFile('blackrock/footage/1980s_bond_floor.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <StatCounter endValue={100} prefix="$" suffix=" Million" label="Lost in one bad bet (1986)" from={20} />
      </Sequence>

      {/* 0:25 - 0:38 (Frames 750 - 1140) | REAL TOPIC: First Boston 1986 Loss Memo */}
      <Sequence from={750} durationInFrames={390}>
        <ArchivalPhotoCard
          src="blackrock/images/first_boston_1986_loss_memo.jpg"
          caption="First Boston Corporation · 1986"
          subcaption="Fink's division loses $100M overnight. Pushed out of the inner circle."
          from={15}
        />
      </Sequence>

      {/* 0:38 - 0:52 (Frames 1140 - 1560) | REAL TOPIC: 1987 Black Monday Crash */}
      <Sequence from={1140} durationInFrames={420}>
        <ArchivalPhotoCard
          src="blackrock/hook_images/hook_07_black_monday_1987.jpg"
          caption="October 19, 1987 · The Dow Collapses 508 Points"
          subcaption="Fink realizes Wall Street was flying completely blind."
          from={15}
        />
      </Sequence>

      {/* 0:52 - 1:04 (Frames 1560 - 1920) | REAL TOPIC: 1988 Founding Document */}
      <Sequence from={1560} durationInFrames={360}>
        <ArchivalPhotoCard
          src="blackrock/images/blackstone_financial_1988_founding.jpg"
          caption="October 1988 · 8 Partners & 1 Folding Table"
          subcaption="Incorporation of Blackstone Financial Management (Later BlackRock)."
          from={15}
        />
      </Sequence>

      {/* 1:04 - 1:13.2 (Frames 1920 - 2196) | Aladdin Machine Intro */}
      <Sequence from={1920} durationInFrames={276}>
        <OffthreadVideo src={staticFile('blackrock/footage/data_center_server.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="ALADDIN®: The All-Seeing Risk Engine" style="popIn" from={20} />
      </Sequence>
    </AbsoluteFill>
  );
};
