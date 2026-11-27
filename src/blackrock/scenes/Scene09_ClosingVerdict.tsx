import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { YouTubeSubscribeCard } from '../components/YouTubeSubscribeCard';

export const Scene09_ClosingVerdict: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/09_closing_verdict.mp3')} volume={1.0} />

      {/* 0:00 - 0:24 (Frames 0 - 720) | Plumbing company or shadow empire? */}
      <Sequence from={0} durationInFrames={720}>
        <OffthreadVideo src={staticFile('blackrock/footage/highway_aerial_traffic.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="A shadow empire... or essential financial plumbing?" style="popIn" from={20} />
      </Sequence>

      {/* 0:24 - 0:44.3 (Frames 720 - 1329) | Verdict & Subscribe CTA */}
      <Sequence from={720} durationInFrames={609}>
        <OffthreadVideo src={staticFile('blackrock/footage/sunset_city_skyline.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <YouTubeSubscribeCard from={30} />
      </Sequence>
    </AbsoluteFill>
  );
};
