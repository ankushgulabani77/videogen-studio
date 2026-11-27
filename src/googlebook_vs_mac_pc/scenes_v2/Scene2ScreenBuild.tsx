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
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';

export const SCENE_2_FRAMES = 2048; // 68.28s

export const Scene2ScreenBuild: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.4} />

      {/* 1. Ultralight 2.2 lb Scale Weigh-In (0 - 450 frames = 15.0s) */}
      <Sequence from={0} durationInFrames={450}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_18_googlebook_ultralight_scale_weight.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 450], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. 2.8K 120Hz OLED Touchscreen Display Demo (450 - 980 frames = 17.6s) */}
      <Sequence from={450} durationInFrames={530}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_02_dell_xps_backlit_touchscreen.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [450, 980], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 480 && frame <= 950 && (
            <FeaturePillBanner
              title="120Hz TOUCH OLED · 1000 NITS"
              highlightMetric="120Hz"
              subtitle="2.8K RESOLUTION · INFINITE CONTRAST"
              iconType="oled"
              logo="google"
            />
          )}
        </div>
      </Sequence>

      {/* 3. Apple MacBook Air 60Hz LCD & Notch Scrutiny (980 - 1500 frames = 17.3s) */}
      <Sequence from={980} durationInFrames={520}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_23_apple_liquid_retina_display_bezel.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [980, 1500], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 4. Full Port Selection: Dual USB-C, USB-A, HDMI (1500 - 2048 frames = 18.3s) */}
      <Sequence from={1500} durationInFrames={548}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_04_dell_xps_unibody_rotating.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1500, 2048], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 1550 && frame <= 2000 && (
            <FeaturePillBanner
              title="BUILT-IN PORTS · ZERO DONGLE TAX"
              highlightMetric="FULL I/O"
              subtitle="2X USB-C · USB-A · FULL HDMI 2.1"
              iconType="touch"
              logo="none"
              accentColor="#10B981"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 2 */}
      <Sequence from={0} durationInFrames={2048}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch2_screen_build.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
