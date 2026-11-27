import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { StatCounter } from '../components/StatCounter';

export const Scene08_Act6WhatComesNext: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/08_act6_what_comes_next.mp3')} volume={1.0} />

      {/* 0:00 - 0:18 (Frames 0 - 540) | Larry Fink in his 70s / Succession */}
      <Sequence from={0} durationInFrames={540}>
        <OffthreadVideo src={staticFile('blackrock/footage/man_window_reflection.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="The Succession Question: Who Takes Over?" style="popIn" from={15} />
      </Sequence>

      {/* 0:18 - 0:41.4 (Frames 540 - 1243) | Physical Infrastructure Expansion */}
      <Sequence from={540} durationInFrames={703}>
        <OffthreadVideo src={staticFile('blackrock/footage/power_grid_substation.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <StatCounter endValue={12} prefix="$" suffix="B+" label="Global Infrastructure Partners Deal" from={15} />
      </Sequence>
    </AbsoluteFill>
  );
};
