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
import { AgentLidClosedTelemetry } from '../components/AgentLidClosedTelemetry';
import { DocumentaryMotionBackground } from '../components/DocumentaryMotionBackground';
import { OutroEndCard } from '../components/OutroEndCard';
import { TOKENS } from '../types';

export const Act5AgentFutureScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      <DocumentaryMotionBackground accentColor={TOKENS.EMERALD} />

      {/* 1. Gemini Semantic Search Across Local & Cloud Storage (0 - 650 frames) */}
      <Sequence from={0} durationInFrames={650}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip17_google_io_magic_pointer_cursor.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 650], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. Dell XPS Hardware Engineering & Local Storage Architecture (650 - 1300 frames) */}
      <Sequence from={650} durationInFrames={650}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip10b_dell_specs_configuration.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [650, 1300], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 3. Proactive Agentic NPU Telemetry over Pulsing Lid Glow Bar (1300 - 2011 frames) */}
      <Sequence from={1300} durationInFrames={711}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_05_google_glowbar_led_pulsing.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1300, 2011], [1.0, 1.04])})`,
            }}
            muted
          />
          {frame >= 1400 && frame <= 1980 && <AgentLidClosedTelemetry />}
        </div>
      </Sequence>

      {/* Part 1 Narration (0 - 2011 frames) */}
      <Sequence from={0} durationInFrames={2011}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act5_part1.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 4. Google I/O Official Keynote Availability Stage Announcement (2011 - 2400 frames = 389 frames) */}
      <Sequence from={2011} durationInFrames={389}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_25_google_keynote_closing_availability.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2011, 2400], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 5. Macro Hardware Chassis Beauty Pan & Closing Narration (2400 - 3325 frames = 925 frames) */}
      <Sequence from={2400} durationInFrames={925}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip04_touchscreen_2k_display.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2400, 3325], [1.02, 1.07])})`,
            }}
            muted
          />
        </div>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act5_part2.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 6. Outro End Card (3325 - 3445 frames = 120 frames / 4.0s) */}
      <Sequence from={3325} durationInFrames={120}>
        <OutroEndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
