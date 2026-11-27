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
import { PowerHookIntroBanner } from '../components/PowerHookIntroBanner';
import { UnmutedSoundbiteBadge } from '../components/UnmutedSoundbiteBadge';
import { TOKENS } from '../types';

export const Act1HookScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.NAVY }}>
      <DocumentaryMotionBackground accentColor={TOKENS.CORAL} />

      {/* 1. Cinematic Hardware Opening: Unibody Aluminum Laptop Reveal + VO Part 1 (0 - 312 frames = 10.4s) */}
      <Sequence from={0} durationInFrames={312}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip02_dell_xps_googlebook_hardware.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 312], [1.0, 1.05])})`,
            }}
            muted
          />
          {/* Overlaid Power Hook Feature Callout HUD from frame 10 to 290 */}
          {frame >= 10 && frame <= 290 && <PowerHookIntroBanner />}
        </div>
        {/* Narration VO Part 1 (Duopoly conflict) */}
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act1_part1.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* 2. Unmuted Primary Soundbite: Official Google I/O Keynote Stage Reveal (312 - 777 frames = 465 frames / 15.5s) */}
      <Sequence from={312} durationInFrames={465}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_02_google_keynote_category_reveal.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          {/* Calibrated Keynote Broadcast Audio (-18 LUFS) */}
          <Audio
            src={staticFile('googlebook_vs_mac_pc/assets/audio/unmuted_primary_google_reveal.mp3')}
            volume={1.0}
          />
          {/* Sleek Stage Reveal Badge & Subtitle */}
          <UnmutedSoundbiteBadge
            speaker="Official Google Keynote"
            source="GOOGLE I/O 2026 · SHORELINE AMPHITHEATRE"
            quote="Creating a new category of laptops built with Gemini at the core... Meet Googlebook."
          />
        </div>
      </Sequence>

      {/* 3. Hardware Craftsmanship: Dell XPS 2K Touchscreen & Backlit Deck (777 - 1250 frames) */}
      <Sequence from={777} durationInFrames={473}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_03_dell_xps_touchscreen_backlit.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [777, 1250], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 4. Google I/O Official Stage Reveal: 5 OEM Partners Coalition (1250 - 1850 frames) */}
      <Sequence from={1250} durationInFrames={600}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_07_google_io_five_oem_partners.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1250, 1850], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 5. Googlebook Hardware Deck: Dedicated 'G' Key Macro (1850 - 2450 frames) */}
      <Sequence from={1850} durationInFrames={600}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_06_google_hardware_unibody_trailer.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1850, 2450], [1.02, 1.06])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 6. Dell XPS CNC Machined Chassis Precision Engineering (2450 - 3152 frames) */}
      <Sequence from={2450} durationInFrames={702}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_04_dell_xps_chassis_unibody.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [2450, 3152], [1.0, 1.04])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Narration VO Part 2: Frame 777 to 3152 */}
      <Sequence from={777} durationInFrames={2375}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_act1_part2.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
