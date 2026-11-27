import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { StatCounter } from '../components/StatCounter';
import { AladdinRiskEngineGraph } from '../components/AladdinRiskEngineGraph';
import { AnimatedAUMChart } from '../components/AnimatedAUMChart';
import { ArchivalPhotoCard } from '../components/ArchivalPhotoCard';

export const Scene04_Act2AladdinIshares: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F8FAFC' }}>
      <Audio src={staticFile('blackrock/audio/04_act2_aladdin_ishares.mp3')} volume={1.0} />

      {/* 0:00 - 0:18 (Frames 0 - 540) | Aladdin X-Ray explanation */}
      <Sequence from={0} durationInFrames={540}>
        <OffthreadVideo src={staticFile('blackrock/footage/data_center_matrix.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <AladdinRiskEngineGraph from={20} />
      </Sequence>

      {/* 0:18 - 0:34 (Frames 540 - 1020) | 2008 Financial Crisis Collapsing */}
      <Sequence from={540} durationInFrames={480}>
        <OffthreadVideo src={staticFile('blackrock/footage/wall_street_panic_2008.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <ArchivalPhotoCard
          src="blackrock/images/lehman_brothers_collapse.jpg"
          caption="September 2008: Lehman Brothers Collapses"
          subcaption="The Toxic Asset Crisis Wall Street Couldn't Price"
          from={15}
        />
      </Sequence>

      {/* 0:34 - 0:54 (Frames 1020 - 1620) | U.S. Government Calls BlackRock */}
      <Sequence from={1020} durationInFrames={600}>
        <OffthreadVideo src={staticFile('blackrock/footage/us_treasury_building.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="The U.S. Government Called BlackRock." style="popIn" from={20} />
      </Sequence>

      {/* 0:54 - 1:18 (Frames 1620 - 2340) | Barclays & iShares Acquisition */}
      <Sequence from={1620} durationInFrames={720}>
        <OffthreadVideo src={staticFile('blackrock/footage/handshake_deal_finance.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <StatCounter endValue={13} prefix="$" suffix=" Billion" label="Barclays / iShares Deal (2009)" from={20} />
      </Sequence>

      {/* 1:18 - 1:40 (Frames 2340 - 3000) | ETF Boom - Everyday Investors */}
      <Sequence from={2340} durationInFrames={660}>
        <OffthreadVideo src={staticFile('blackrock/footage/etf_investor_app.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="The ETF Revolution: Low-Cost Investing" style="popIn" from={15} />
      </Sequence>

      {/* 1:40 - 1:58.5 (Frames 3000 - 3556) | Live AUM Explosion Chart */}
      <Sequence from={3000} durationInFrames={556}>
        <OffthreadVideo src={staticFile('blackrock/footage/sunset_city_skyline.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <AnimatedAUMChart from={15} />
      </Sequence>
    </AbsoluteFill>
  );
};
