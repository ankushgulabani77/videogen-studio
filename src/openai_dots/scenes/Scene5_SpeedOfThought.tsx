import React from 'react';
import {
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { ContextReuseCostBreakdown } from '../components/ContextReuseCostBreakdown';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_5_DURATION = 1838; // 61.26s @ 30fps (1808 frames VO + 30 frames padding)

export const Scene5_SpeedOfThought: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#060C1A',
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* High-Energy Fast Background Score */}
      <Audio
        src={staticFile('openai_dots/audio/music_fast_part3.mp3')}
        volume={0.05}
      />

      {/* Voiceover */}
      <Audio
        src={staticFile('openai_dots/audio/vo_act4_v2.mp3')}
        volume={1.0}
      />

      {/* Cut 5A: GPT-6.1 Sol Unveil & Architecture (0 -> 800 frames / 26.67s) */}
      <Sequence from={0} durationInFrames={800}>
        <Video
          src={staticFile('openai_dots/assets/footage/gpt61_sol_unveil.mp4')}
          volume={0}
          startFrom={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.85)',
          }}
        />
      </Sequence>

      {/* Cut 5B: Side-by-Side Rocket Benchmark (800 -> 1838 frames / 34.60s / 1038 frames) */}
      <Sequence from={800} durationInFrames={1038}>
        <Video
          src={staticFile('openai_dots/assets/footage/ultrafast_rocket_comparison.mp4')}
          volume={0}
          startFrom={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.85)',
          }}
        />
      </Sequence>

      {/* Motion Graphic: Context Reuse Cost Breakdown (100 -> 460 frames / 12.0s) */}
      <Sequence from={100} durationInFrames={360}>
        <ContextReuseCostBreakdown />
      </Sequence>

      {/* Editorial Chyron: The Caching Revolution (1100 -> 1420 frames / 10.7s) */}
      <Sequence from={1100} durationInFrames={320}>
        <DotsEditorialChyron
          tag="AGENT ECONOMICS"
          headline="THE $10/MONTH PERSONAL ASSISTANT"
          subtext="GPT-6.1 Sol slashes context-reuse costs by 95%, making a 24/7 personal digital employee cheaper than your monthly phone bill."
          stat="95% OFF"
          statLabel="CONTEXT CACHING"
        />
      </Sequence>
    </div>
  );
};
