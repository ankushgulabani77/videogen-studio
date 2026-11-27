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
import { LimitationWarningHUD } from '../components_v2/LimitationWarningHUD';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';

export const SCENE_6_FRAMES = 2374; // 79.13s

export const Scene6Limitations: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#EF4444" intensity={0.4} />

      {/* 1. Pro Video Editing Brick Wall (0 - 620 frames = 20.6s) */}
      <Sequence from={0} durationInFrames={620}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_25_apple_macbook_final_cut_pro_scrubbing.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.35) blur(10px)',
              transform: `scale(${interpolate(frame, [0, 620], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 30 && frame <= 580 && (
            <LimitationWarningHUD
              headline="PRO CREATIVE CEILING · NO NATIVE DESKTOP NLE"
              eyebrow="CRITICAL LIMITATION AUDIT · THE HONEST TRUTH"
              accentColor="#EF4444"
              items={[
                {
                  softwareName: 'DAVINCI RESOLVE',
                  status: 'UNSUPPORTED',
                  detail: 'DESKTOP HARDWARE DEPENDENCY',
                },
                {
                  softwareName: 'ADOBE PREMIERE PRO',
                  status: 'UNSUPPORTED',
                  detail: 'MOBILE RUNTIME CEILING',
                },
                {
                  softwareName: 'FINAL CUT PRO',
                  status: 'MACOS ONLY',
                  detail: 'APPLE SILICON BOUND',
                },
              ]}
            />
          )}
        </div>
      </Sequence>

      {/* 2. Play Store Compatibility Reality & Stretched Mobile Apps (620 - 1200 frames = 19.3s) */}
      <Sequence from={620} durationInFrames={580}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_16_play_store_app_compatibility_reality.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [620, 1200], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 680 && frame <= 1140 && (
            <FeaturePillBanner
              title="APP OPTIMIZATION SPECTRUM"
              highlightMetric="COMPATIBILITY"
              subtitle="'BUILT FOR MOBILE' STRETCHED PILLAR CEILING"
              logo="google"
              accentColor="#F59E0B"
            />
          )}
        </div>
      </Sequence>

      {/* 3. PC Gaming Reality: No Local Steam AAA Library (1200 - 1780 frames = 19.3s) */}
      <Sequence from={1200} durationInFrames={580}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_20_benchmark_macbook_air_vs_googlebook.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1200, 1780], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 1260 && frame <= 1720 && (
            <FeaturePillBanner
              title="NO LOCAL X86 PC GAMING"
              highlightMetric="CLOUD ONLY"
              subtitle="GEFORCE NOW OR ANDROID MOBILE TITLES ONLY"
              logo="none"
              accentColor="#EF4444"
            />
          )}
        </div>
      </Sequence>

      {/* 4. 200MB Wireless File Transfer Limit (1780 - 2374 frames = 19.8s) */}
      <Sequence from={1780} durationInFrames={594}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_30_msft_surface_hardware_ports_magsafe.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1780, 2374], [1.02, 1.06])})`,
            }}
            muted
          />
          {frame >= 1840 && frame <= 2310 && (
            <FeaturePillBanner
              title="200MB WIRELESS TRANSFER LIMIT"
              highlightMetric="CABLE REQUIRED"
              subtitle="LARGE RAW VIDEO LIBRARIES REQUIRE PHYSICAL USB"
              logo="none"
              accentColor="#F59E0B"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 6 */}
      <Sequence from={0} durationInFrames={2374}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch6_limitations.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
