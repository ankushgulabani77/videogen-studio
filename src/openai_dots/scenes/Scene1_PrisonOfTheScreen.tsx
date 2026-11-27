import React from 'react';
import {
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { AppFragmentationGraphic } from '../components/AppFragmentationGraphic';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_1_DURATION = 1347; // 44.90s @ 30fps (exact frames of vo_act1_v2)

export const Scene1_PrisonOfTheScreen: React.FC = () => {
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
      {/* High-Energy Fast Background Score - Continues seamlessly from Scene 0 */}
      <Audio
        src={staticFile('openai_dots/audio/music_fast_part1.mp3')}
        volume={0.05}
        startFrom={1574}
      />

      {/* Voiceover */}
      <Audio
        src={staticFile('openai_dots/audio/vo_act1_v2.mp3')}
        volume={1.0}
      />

      {/* Cut 1A: Screen showing dozens of open browser tabs, complex API settings, and fragmented software tools (0 -> 600f) */}
      <Sequence from={0} durationInFrames={600}>
        <Video
          src={staticFile('openai_dots/assets/footage/dots_ambitious_delegation.mp4')}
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

      {/* Cut 1B: Sam Altman demonstrating Alfred on giant iPhone executing tasks (600 -> 1347f / 747f) */}
      <Sequence from={600} durationInFrames={747}>
        <Video
          src={staticFile('openai_dots/assets/footage/dots_iphone_alfred_tasks.mp4')}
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

      {/* Motion Graphic: App Fragmentation (180 -> 480 frames / 10.0s) */}
      <Sequence from={180} durationInFrames={300}>
        <AppFragmentationGraphic />
      </Sequence>

      {/* Editorial Chyron: Human Router Paradox (700 -> 1020 frames / 10.7s) */}
      <Sequence from={700} durationInFrames={320}>
        <DotsEditorialChyron
          tag="THE HUMAN ROUTER PARADOX"
          headline="SOFTWARE WAS USING US"
          subtext="For 25 years, humans acted as manual glue copying data between disconnected tabs and forms."
          stat="1,200 TABS"
          statLabel="SWITCHED EVERY DAY"
        />
      </Sequence>
    </div>
  );
};
