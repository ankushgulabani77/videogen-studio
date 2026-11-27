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

export const SCENE_4_FRAMES = 2177; // 72.58s

export const Scene4AndroidContinuity: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#10B981" intensity={0.4} />

      {/* 1. Android Phone Messaging & Notification Continuity (0 - 540 frames = 18.0s) */}
      <Sequence from={0} durationInFrames={540}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_13_android_phone_messaging_continuity.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 540], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 60 && frame <= 480 && (
            <FeaturePillBanner
              title="SEAMLESS ANDROID CONTINUITY"
              highlightMetric="ZERO LAG"
              subtitle="LIVE CALLS · INSTANT RCS · AUTO-HOTSPOT"
              logo="android"
              accentColor="#10B981"
            />
          )}
        </div>
      </Sequence>

      {/* 2. Unified Android 17 Core & App Drawer (540 - 1080 frames = 18.0s) */}
      <Sequence from={540} durationInFrames={540}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_09_googlebook_os_app_drawer_desktop.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [540, 1080], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 600 && frame <= 1020 && (
            <FeaturePillBanner
              title="UNIFIED ANDROID 17 CORE"
              highlightMetric="NATIVE ENGINE"
              subtitle="DIRECT ON-DEVICE HARDWARE EXECUTION"
              logo="android"
              iconType="cpu"
              accentColor="#38BDF8"
            />
          )}
        </div>
      </Sequence>

      {/* 3. Native Play Store Execution & Duolingo Demo (1080 - 1620 frames = 18.0s) */}
      <Sequence from={1080} durationInFrames={540}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_12_android_phone_sync_duolingo.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1080, 1620], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 1140 && frame <= 1560 && (
            <FeaturePillBanner
              title="MILLIONS OF NATIVE APPS"
              highlightMetric="PLAY STORE"
              subtitle="MULTI-WINDOW DESKTOP MULTITASKING"
              logo="google"
              accentColor="#F59E0B"
            />
          )}
        </div>
      </Sequence>

      {/* 4. Touchscreen Launcher & Cross-Device File Drag & Drop (1620 - 2177 frames = 18.5s) */}
      <Sequence from={1620} durationInFrames={557}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_17_googlebook_os_app_launcher.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1620, 2177], [1.02, 1.06])})`,
            }}
            muted
          />
          {frame >= 1680 && frame <= 2110 && (
            <FeaturePillBanner
              title="CROSS-DEVICE FILE DRAG & DROP"
              highlightMetric="2 SECONDS"
              subtitle="WIRELESS DATA TRANSFER ACROSS SCREENS"
              logo="android"
              accentColor="#38BDF8"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 4 */}
      <Sequence from={0} durationInFrames={2177}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch4_android_continuity.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
