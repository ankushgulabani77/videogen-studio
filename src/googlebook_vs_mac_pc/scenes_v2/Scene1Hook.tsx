import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  Video,
} from 'remotion';
import { TechAmbientBackdrop } from '../components_v2/TechAmbientBackdrop';
import { TechProductHeroCallout } from '../components_v2/TechProductHeroCallout';
import { HeadToHeadSpecMatrix } from '../components_v2/HeadToHeadSpecMatrix';

export const SCENE_1_FRAMES = 1319; // 43.97s

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.4} />

      {/* 1. Unmuted Primary Breaking Soundbite: Bloomberg Launch Hook (0 - 228 frames = 7.6s) */}
      <Sequence from={0} durationInFrames={228}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_15_googlebook_oem_partners_display.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 228], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
        {/* Unmuted broadcast audio normalized to -18 LUFS */}
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/unmuted_primary_bloomberg_899.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 2. Hardware Unibody Disruption Pan (228 - 720 frames = 16.4s) */}
      <Sequence from={228} durationInFrames={492}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_05_googlebook_void_floating.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [228, 720], [1.02, 1.08])})`,
            }}
            muted
          />
          {frame >= 240 && frame <= 700 && <TechProductHeroCallout />}
        </div>
      </Sequence>

      {/* 3. CNC Aluminum Hinge & 1-Finger Open (720 - 950 frames = 7.6s) */}
      <Sequence from={720} durationInFrames={230}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_06_googlebook_hinge_open.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [720, 950], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 4. Head-to-Head Clash vs MacBook Air (950 - 1319 frames = 12.3s) */}
      <Sequence from={950} durationInFrames={369}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_21_apple_macbook_air_unibody_hover.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.35) blur(10px)',
              transform: `scale(${interpolate(frame, [950, 1319], [1.03, 1.08])})`,
            }}
            muted
          />
          <HeadToHeadSpecMatrix />
        </div>
      </Sequence>

      {/* Narration VO starts right as the unmuted breaking news finishes (at frame 228) */}
      <Sequence from={228} durationInFrames={1091}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch1_hook.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
