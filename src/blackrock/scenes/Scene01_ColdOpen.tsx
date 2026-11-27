import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, Audio, staticFile, interpolate, useCurrentFrame } from 'remotion';
import { KineticCaption } from '../components/KineticCaption';
import { StatCounter } from '../components/StatCounter';
import { LowerThird } from '../components/LowerThird';

export const Scene01_ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const finkZoom = interpolate(frame, [660, 840], [1.0, 1.08], { extrapolateRight: 'clamp' });
  const docZoom = interpolate(frame, [360, 500], [1.0, 1.05], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {/* New Cinematic Human-Paced Audio */}
      <Audio src={staticFile('blackrock/audio/01_cold_open.mp3')} volume={1.0} />

      {/* 0:00 - 0:08 (Frames 0 - 240) | Boardroom & Influence */}
      <Sequence from={0} durationInFrames={240}>
        <OffthreadVideo src={staticFile('blackrock/footage/boardroom_empty_dusk.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="You've probably never heard of this man." style="popIn" from={15} />
      </Sequence>

      {/* 0:08 - 0:12 (Frames 240 - 360) | "Never elected. Never voted for." */}
      <Sequence from={240} durationInFrames={120}>
        <OffthreadVideo src={staticFile('blackrock/footage/capitol_dusk_wide.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="Never elected. You never voted for him." style="popIn" from={10} />
      </Sequence>

      {/* 0:12 - 0:17 (Frames 360 - 510) | REAL TOPIC: 50 Hudson Yards Global HQ */}
      <Sequence from={360} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile('blackrock/hook_images/hook_14_hudson_yards_sign.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${docZoom})` }}
          />
        </div>
        <KineticCaption text="The company you work for... and the building you rent in." style="popIn" from={15} />
      </Sequence>

      {/* 0:17 - 0:22 (Frames 510 - 660) | REAL TOPIC: Larry Fink with World Leaders (PM Modi) */}
      <Sequence from={510} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile('blackrock/hook_images/hook_06_modi_meeting.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <KineticCaption text="Quiet influence in every corridor of power." style="popIn" from={15} />
      </Sequence>

      {/* 0:22 - 0:28 (Frames 660 - 840) | "His name is Larry Fink." */}
      <Sequence from={660} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile('blackrock/images/larry_fink_portrait.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${finkZoom})` }}
          />
        </div>
        <LowerThird name="Larry Fink" title="Chairman & CEO, BlackRock" from={15} />
      </Sequence>

      {/* 0:28 - 0:34 (Frames 840 - 1020) | $10.5 Trillion StatCounter */}
      <Sequence from={840} durationInFrames={180}>
        <OffthreadVideo src={staticFile('blackrock/footage/blackrock_hq_sign.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <StatCounter endValue={10.5} prefix="$" suffix=" Trillion" label="Assets Under Management (2024)" from={15} />
      </Sequence>

      {/* 0:34 - 0:39.4 (Frames 1020 - 1183) | "It's called BlackRock." */}
      <Sequence from={1020} durationInFrames={163}>
        <OffthreadVideo src={staticFile('blackrock/footage/blackrock_logo_glass.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <KineticCaption text="BlackRock." style="popIn" from={10} />
      </Sequence>
    </AbsoluteFill>
  );
};
