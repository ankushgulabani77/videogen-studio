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
import { HeadToHeadSpecMatrix } from '../components_v2/HeadToHeadSpecMatrix';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';

export const SCENE_7_FRAMES = 2303; // 76.75s

export const Scene7Verdict: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.4} />

      {/* 1. Value Matrix Comparison (0 - 620 frames = 20.6s) */}
      <Sequence from={0} durationInFrames={620}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_03_dell_xps_chassis_blueprints.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.35) blur(10px)',
              transform: `scale(${interpolate(frame, [0, 620], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 20 && frame <= 580 && (
            <HeadToHeadSpecMatrix
              headline="THE $899 VERDICT: VALUE MATRIX"
              eyebrow="DOLLAR-FOR-DOLLAR HARDWARE BENCHMARK"
            />
          )}
        </div>
      </Sequence>

      {/* 2. Top Recommendation: Android Users & Students (620 - 1200 frames = 19.3s) */}
      <Sequence from={620} durationInFrames={580}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_01_dell_xps_thin_silhouette.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [620, 1200], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 660 && frame <= 1140 && (
            <FeaturePillBanner
              title="RECOMMENDED: ANDROID USERS & STUDENTS"
              highlightMetric="TOP VALUE"
              subtitle="120Hz OLED · 16GB RAM · 20-HOUR ENDURANCE"
              logo="google"
              accentColor="#10B981"
            />
          )}
        </div>
      </Sequence>

      {/* 3. Pro Creative Reality: Keep Your Mac / PC (1200 - 1760 frames = 18.6s) */}
      <Sequence from={1200} durationInFrames={560}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_26_apple_magic_keyboard_trackpad_overhead.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1200, 1760], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 1260 && frame <= 1700 && (
            <FeaturePillBanner
              title="PRO CREATORS: KEEP YOUR MAC OR PC"
              highlightMetric="PRO APPS"
              subtitle="HEAVY EDITING & 3D REQUIRE DEDICATED X86 / APPLE PRO SILICON"
              logo="apple"
              accentColor="#F59E0B"
            />
          )}
        </div>
      </Sequence>

      {/* 4. Closing Hardware Beauty & Channel Outro (1760 - 2303 frames = 18.1s) */}
      <Sequence from={1760} durationInFrames={543}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_07_googlebook_glowbar_led_pulsing.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1760, 2303], [1.02, 1.06])})`,
            }}
            muted
          />
          {frame >= 1820 && frame <= 2260 && (
            <FeaturePillBanner
              title="SUBSCRIBE TO DREAMS UNTOLD"
              highlightMetric="NEXT-GEN TECH"
              subtitle="DROP YOUR THOUGHTS IN THE COMMENTS BELOW"
              logo="google"
              accentColor="#38BDF8"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 7 */}
      <Sequence from={0} durationInFrames={2303}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch7_verdict.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
