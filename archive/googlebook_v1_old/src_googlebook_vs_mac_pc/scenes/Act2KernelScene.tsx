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
import { KernelArchitectureBreakdown } from '../components/KernelArchitectureBreakdown';
import { TOKENS } from '../types';

export const Act2KernelScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      <DocumentaryMotionBackground accentColor={TOKENS.CYAN} />

      {/* 1. Desktop Interface: Googlebook OS Desktop & App Dock (0 - 600 frames) */}
      <Sequence from={0} durationInFrames={600}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_11_googlebook_os_desktop_interface.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 600], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. Kernel Architecture Breakdown Motion Graphic over Hardware Chassis Wash (600 - 1200 frames) */}
      <Sequence from={600} durationInFrames={600}>
        <AbsoluteFill>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <Video
              src={staticFile('googlebook_vs_mac_pc/assets/footage/clip05_googlebook_os_home_desktop.mp4')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.25) blur(12px)',
                transform: `scale(${interpolate(frame, [600, 1200], [1.04, 1.09])})`,
              }}
              muted
            />
          </div>
          <KernelArchitectureBreakdown />
        </AbsoluteFill>
      </Sequence>

      {/* 3. Android Phone Sync: Quick Access Wireless File Mount (1200 - 1800 frames) */}
      <Sequence from={1200} durationInFrames={600}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_16_google_quick_access_file_browser.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1200, 1800], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 4. Native Android App Execution: Duolingo Running at Native 120 FPS (1800 - 2250 frames) */}
      <Sequence from={1800} durationInFrames={450}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_15_google_android_phone_sync_duolingo.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1800, 2250], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 5. Google I/O Magic Pointer Stage Demo (2250 - 2688 frames) */}
      <Sequence from={2250} durationInFrames={438}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_12_google_magic_pointer_cursor_demo.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2250, 2688], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Narration VO for Act 2 */}
      <Sequence from={0} durationInFrames={2688}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act2.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
