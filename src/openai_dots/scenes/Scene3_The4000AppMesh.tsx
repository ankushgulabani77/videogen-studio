import React from 'react';
import {
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { AgentSwarmTelemetry } from '../components/AgentSwarmTelemetry';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_3_DURATION = 1347; // 44.90s @ 30fps (1317 frames VO + 30 frames padding)

export const Scene3_The4000AppMesh: React.FC = () => {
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
        src={staticFile('openai_dots/audio/music_fast_part2.mp3')}
        volume={0.05}
      />

      {/* Voiceover */}
      <Audio
        src={staticFile('openai_dots/audio/vo_act3_v2.mp3')}
        volume={1.0}
      />

      {/* Cut 3A: Dots natively integrating into Slack threads and enterprise apps (0 -> 450 frames) */}
      <Sequence from={0} durationInFrames={450}>
        <Video
          src={staticFile('openai_dots/assets/footage/dots_slack_workflow_integration.mp4')}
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

      {/* Cut 3B: ChatGPT Space Live Collaboration Canvas (450 -> 1347 frames / 897 frames) */}
      <Sequence from={450} durationInFrames={897}>
        <Video
          src={staticFile('openai_dots/assets/footage/chatgpt_space_collaboration_live.mp4')}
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

      {/* Motion Graphic: Agent Swarm Telemetry (200 -> 500 frames / 10s) */}
      <Sequence from={200} durationInFrames={300}>
        <AgentSwarmTelemetry />
      </Sequence>

      {/* Editorial Chyron: Multiplayer Canvas (700 -> 1020 frames / 10.7s) */}
      <Sequence from={700} durationInFrames={320}>
        <DotsEditorialChyron
          tag="THE 4,000 APP MESH"
          headline="THE END OF CLUTTERED SCREENS"
          subtext="Over 4,000 apps connected in the cloud — controlled invisibly by Dots so you never open an app icon again."
          stat="4,000+ APPS"
          statLabel="CONNECTED IN CLOUD"
        />
      </Sequence>
    </div>
  );
};
