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

export const SCENE_5_FRAMES = 2485; // 82.82s

export const Scene5LocalAI: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#8B5CF6" intensity={0.4} />

      {/* 1. Magic Pointer On-Device AI Lasso (0 - 620 frames = 20.6s) */}
      <Sequence from={0} durationInFrames={620}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_14_magic_pointer_cursor_interaction.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 620], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 60 && frame <= 560 && (
            <FeaturePillBanner
              title="MAGIC POINTER ON-DEVICE AI"
              highlightMetric="0.8s SPEED"
              subtitle="WIGGLE CURSOR TO SUMMARIZE · INSTANT VISION LASSO"
              logo="google"
              accentColor="#8B5CF6"
            />
          )}
        </div>
      </Sequence>

      {/* 2. Semantic Local File Search on 512GB NVMe (620 - 1240 frames = 20.6s) */}
      <Sequence from={620} durationInFrames={620}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_10_gemini_multimodal_room_designer.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [620, 1240], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 680 && frame <= 1180 && (
            <FeaturePillBanner
              title="SEMANTIC LOCAL FILE SEARCH"
              highlightMetric="ON-DEVICE NPU"
              subtitle="FIND FILES BY CONTENT DESCRIPTION · PRIVATE SCANNING"
              logo="google"
              accentColor="#38BDF8"
            />
          )}
        </div>
      </Sequence>

      {/* 3. Rambler Smart Speech-to-Text Physical Hardware Key (1240 - 1860 frames = 20.6s) */}
      <Sequence from={1240} durationInFrames={620}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_08_googlebook_keyboard_macro_branding.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1240, 1860], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 1300 && frame <= 1800 && (
            <FeaturePillBanner
              title="RAMBLER SPEECH-TO-TEXT"
              highlightMetric="160+ WPM"
              subtitle="DEDICATED KEY · PUNCTUATED & FILTERED TRANSCRIPTION"
              logo="none"
              accentColor="#10B981"
            />
          )}
        </div>
      </Sequence>

      {/* 4. Proactive Gemini Desktop Widgets (1860 - 2485 frames = 20.8s) */}
      <Sequence from={1860} durationInFrames={625}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_11_gemini_proactive_berlin_widget.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1860, 2485], [1.02, 1.06])})`,
            }}
            muted
          />
          {frame >= 1920 && frame <= 2420 && (
            <FeaturePillBanner
              title="ON-DEVICE GEMINI INTELLIGENCE"
              highlightMetric="LOCAL AI"
              subtitle="ZERO CLOUD LATENCY · RUNS 100% OFFLINE"
              logo="google"
              accentColor="#8B5CF6"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 5 */}
      <Sequence from={0} durationInFrames={2485}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch5_local_ai.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
