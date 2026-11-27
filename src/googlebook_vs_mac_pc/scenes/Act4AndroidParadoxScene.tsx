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
import { TOKENS } from '../types';

export const Act4AndroidParadoxScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      <DocumentaryMotionBackground accentColor={TOKENS.CORAL} />

      {/* 1. Android Multimodal UI Generation & App Layout (0 - 390 frames = 13s) */}
      <Sequence from={0} durationInFrames={390}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_13_google_gemini_multimodal_nursery.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 390], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. Desktop Widget Generation & Mobile App Layout Scaling (390 - 750 frames = 12s) */}
      <Sequence from={390} durationInFrames={360}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_14_google_gemini_desktop_widget.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [390, 750], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 3. The Professional Creative Wall: App Compatibility & Play Store Scaling (750 - 1450 frames = 23s) */}
      <Sequence from={750} durationInFrames={700}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip10_app_compatibility_warning_tags.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [750, 1450], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 4. Desktop Video Editing: CapCut, LumaFusion & Office Desktop Optimization (1450 - 2000 frames = 18s) */}
      <Sequence from={1450} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip11_video_editor_capcut_lumafusion.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1450, 2000], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 5. PC Gaming, Game Assistant & Android App Ecosystem (2000 - 2550 frames = 18s) */}
      <Sequence from={2000} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip07_native_play_store_apps.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2000, 2550], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 6. Everyday Knowledge Worker Productivity: Seamless Keyboard & Phone Sync (2550 - 3076 frames = 17.5s) */}
      <Sequence from={2550} durationInFrames={526}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip06_android_phone_mirror_sync.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2550, 3076], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Narration VO for Act 4 */}
      <Sequence from={0} durationInFrames={3076}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act4.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
