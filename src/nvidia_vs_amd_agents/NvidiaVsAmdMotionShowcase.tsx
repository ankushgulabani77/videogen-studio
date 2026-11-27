import React from 'react';
import { Sequence, useCurrentFrame } from 'remotion';
import {
  DocumentaryMotionBackground,
  DynasticSplitScreen,
  TomsHardwareDossier,
  MouthsVsHandsInfographic,
  OlympusSpecsCard,
} from './components';

export const NvidiaVsAmdMotionShowcase: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: 1920, height: 1080, position: 'relative', backgroundColor: '#070B14' }}>
      {/* Foundational Atmospheric Background across entire preview */}
      <DocumentaryMotionBackground />

      {/* 1. Dynastic Split Screen: Jensen vs Lisa Su (0 to 180 frames = 6.0s) */}
      <Sequence from={0} durationInFrames={180} name="DynasticSplitScreen">
        <DynasticSplitScreen durationInFrames={180} />
      </Sequence>

      {/* 2. Tom's Hardware Dossier: Leaked Turin VM Evidence Card (180 to 340 frames = 5.3s) */}
      <Sequence from={180} durationInFrames={160} name="TomsHardwareDossier">
        <TomsHardwareDossier durationInFrames={160} />
      </Sequence>

      {/* 3. Mouths vs Hands Infographic: Chatbots vs Agents (340 to 520 frames = 6.0s) */}
      <Sequence from={340} durationInFrames={180} name="MouthsVsHandsInfographic">
        <MouthsVsHandsInfographic durationInFrames={180} />
      </Sequence>

      {/* 4. Olympus Specs Card: Computex Vera Reveal (520 to 700 frames = 6.0s) */}
      <Sequence from={520} durationInFrames={180} name="OlympusSpecsCard">
        <OlympusSpecsCard durationInFrames={180} />
      </Sequence>
    </div>
  );
};
