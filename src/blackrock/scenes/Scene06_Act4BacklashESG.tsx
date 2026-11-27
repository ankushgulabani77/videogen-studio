import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { USStateBacklashMap } from '../components/USStateBacklashMap';

export const Scene06_Act4BacklashESG: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/06_act4_backlash_esg.mp3')} volume={1.0} />

      {/* 0:00 - 0:18 (Frames 0 - 540) | Clean Energy & ESG Mandate */}
      <Sequence from={0} durationInFrames={540}>
        <OffthreadVideo src={staticFile('blackrock/footage/wind_turbines_clean_energy.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="The ESG Push: Climate & Social Investing" style="popIn" from={15} />
      </Sequence>

      {/* 0:18 - 0:38 (Frames 540 - 1140) | The Red State Backlash Map */}
      <Sequence from={540} durationInFrames={600}>
        <OffthreadVideo src={staticFile('blackrock/footage/oil_refinery_industrial.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <USStateBacklashMap from={15} />
      </Sequence>

      {/* 0:38 - 0:58.7 (Frames 1140 - 1763) | Protests from both sides */}
      <Sequence from={1140} durationInFrames={623}>
        <OffthreadVideo src={staticFile('blackrock/footage/protest_climate_activists.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="Caught in the Crossfire: The Lose-Lose Trap" style="popIn" from={20} />
      </Sequence>
    </AbsoluteFill>
  );
};
