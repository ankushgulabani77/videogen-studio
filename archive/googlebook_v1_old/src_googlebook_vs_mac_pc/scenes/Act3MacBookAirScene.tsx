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
import { DocumentaryMotionBackground } from '../components/DocumentaryMotionBackground';
import { MacBookPriceComparisonCard } from '../components/MacBookPriceComparisonCard';
import { TOKENS } from '../types';

export const Act3MacBookAirScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      <DocumentaryMotionBackground accentColor={TOKENS.AMBER} />

      {/* 1. Official Apple MacBook Air Unibody Flyover: The Benchmark (0 - 550 frames) */}
      <Sequence from={0} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_19_apple_macbook_air_unibody_flyover.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 550], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. Apple Liquid Retina Display & Bezel Scrutiny (550 - 1200 frames) */}
      <Sequence from={550} durationInFrames={650}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_20_apple_macbook_air_liquid_retina.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [550, 1200], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 3. Price & Spec Comparison Benchmark Card with authentic B-Roll background wash (1200 - 1800 frames) */}
      <Sequence from={1200} durationInFrames={600}>
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <Video
              src={staticFile('googlebook_vs_mac_pc/assets/footage/clip27_apple_macbook_air_display_keyboard.mp4')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.30) blur(6px)',
                transform: 'scale(1.05)',
              }}
              muted
            />
          </div>
          <MacBookPriceComparisonCard />
        </AbsoluteFill>
      </Sequence>

      {/* 4. Qualcomm Snapdragon X Elite Architecture & Battery Efficiency (1800 - 2350 frames) */}
      <Sequence from={1800} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_18_qualcomm_snapdragon_x_elite_silicon.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1800, 2350], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 5. Apple Final Cut Pro Creative Suite & Transition (2350 - 2799 frames) */}
      <Sequence from={2350} durationInFrames={449}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_21_apple_macbook_final_cut_editing.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2350, 2799], [1.02, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Narration VO for Act 3 */}
      <Sequence from={0} durationInFrames={2799}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act3.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
