import React from 'react';

import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  OffthreadVideo,
} from 'remotion';
import { TechAmbientBackdrop } from '../components_v2/TechAmbientBackdrop';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';
import { RapidFeatureMicroPill } from '../components_v3/RapidFeatureMicroPill';
import { UnmutedSoundbiteBadge } from '../components/UnmutedSoundbiteBadge';

// Part A: 594 frames (19.80s) + Satya: 386 frames (12.87s) + Part B: 1579 frames (52.63s) = 2559 frames (85.30s)
export const SCENE_4_FRAMES = 2559;

export const Scene4AndroidContinuity_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#10B981" intensity={0.3} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (11 CUTS · 100% FACE-FREE B-ROLL & OFFICIAL KEYNOTE)
          Zero YouTubers · Zero News Anchors · Authentic Satya Nadella Unmuted Keynote
         ========================================================================= */}

      {/* Cut 1 (0 - 240 / 8.00s): Apple Mac unibody ecosystem benchmark */}
      <Sequence from={0} durationInFrames={240}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_19_apple_macbook_air_unibody_flyover.mp4')}
            startFrom={110}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <FeaturePillBanner
            title="THE APPLE ECOSYSTEM MOAT"
            highlightMetric="IMESSAGE & AIRDROP"
            subtitle="THE SEAMLESS WALLED GARDEN"
            accentColor="#A855F7"
            logo="apple"
          />
        </div>
      </Sequence>

      {/* Cut 2 (240 - 594 / 11.80s / 354 frames): Apple iPhone to Mac typing continuity benchmark (Crystal 1080p) */}
      <Sequence from={240} durationInFrames={354}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip29_apple_silicon_hands_typing.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="ECOSYSTEM ADVANTAGE GAP"
            subtitle="MAC + IPHONE HANDOFF VS CLUNKY PC SYNC"
            badgeText="THE OLD REALITY"
            logo="apple"
            durationInFrames={354}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 3 (594 - 980 / 12.87s / 386 frames): OFFICIAL UNMUTED KEYNOTE: Satya Nadella Windows Copilot Keynote */}
      <Sequence from={594} durationInFrames={386}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_22_msft_satya_nadella_copilot_keynote.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <UnmutedSoundbiteBadge
            speaker="SATYA NADELLA · CEO, MICROSOFT"
            source="MICROSOFT BUILD KEYNOTE ARCHIVE"
            quote="And today the idea is: How do you bring these three things to Windows? We are really taking Agent 365, Microsoft IQ, and Copilot."
            layout="split"
          />
        </div>
      </Sequence>

      {/* Cut 4 (980 - 1160 / 6.00s / 180 frames): Native Play Store apps in desktop launcher */}
      <Sequence from={980} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_04_android_core_launcher.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="UNIFIED ANDROID 17 CORE"
            subtitle="SHARED GENETICS ACROSS LAPTOP & PHONE"
            badgeText="GAP CLOSED"
            logo="android"
            durationInFrames={180}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 5 (1160 - 1450 / 9.67s / 290 frames): Pixel sync handshake & Duolingo seamless handoff */}
      <Sequence from={1160} durationInFrames={290}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_12_android_phone_sync_duolingo.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 6 (1450 - 1620 / 5.67s / 170 frames): Instant RCS messaging handoff */}
      <Sequence from={1450} durationInFrames={170}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_13_android_phone_messaging_continuity.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="INSTANT RCS MESSAGING HANDOFF"
            subtitle="REPLY FROM LAPTOP WITHOUT TOUCHING PHONE"
            badgeText="DESKTOP RCS"
            logo="android"
            durationInFrames={170}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 7 (1620 - 1795 / 5.83s / 175 frames): Pixel phone and Googlebook hardware pairing (100% Face Free) */}
      <Sequence from={1620} durationInFrames={175}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_42_google_pixel_phone_laptop_pairing.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="INSTANT PHONE APP STREAMING"
            subtitle="ACCESS EVERY ANDROID APP FROM LAPTOP SHELF"
            badgeText="PHONE HUB"
            logo="android"
            durationInFrames={175}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 8 (1795 - 1985 / 6.33s / 190 frames): Authentic Quick Share wireless transfer interface on screen */}
      <Sequence from={1795} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_43_google_quick_share_transfer_demo.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="1.4s WIRELESS FILE TRANSFER"
            subtitle="AIRDROP SPEEDS ON ANDROID HARDWARE"
            badgeText="FAST SHARE"
            logo="google"
            durationInFrames={190}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 9a (1985 - 2135 / 5.00s / 150 frames): Phone screen mirror & quickshare file pull */}
      <Sequence from={1985} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_08_phone_quickshare_screen.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 9b (2135 - 2280 / 4.83s / 145 frames): Companion phone app dock & multitasking */}
      <Sequence from={2135} durationInFrames={145}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_08_google_io_phone_companion_dock.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 10 (2280 - 2435 / 5.17s / 155 frames): Native Google Play Store apps in desktop launcher */}
      <Sequence from={2280} durationInFrames={155}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_09_pixel_companion_sync.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="MILLIONS OF PLAY STORE APPS"
            subtitle="RESIZABLE DESKTOP WINDOWS · MULTI-TOUCH"
            badgeText="NATIVE APPS"
            logo="android"
            durationInFrames={155}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 11 (2435 - 2559 / 4.13s / 124 frames): Clean desktop drawer & multi-window multitasking */}
      <Sequence from={2435} durationInFrames={124}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_48_pixel_app_drawer_phone_window.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* =========================================================================
          AUDIO SEQUENCING: PART A (0-594) -> SATYA UNMUTED (594-980) -> PART B (980-2559)
          Zero Voice Collision · 100% Broadcast Standard · Clean Natural Thoughts
         ========================================================================= */}

      {/* Narration Part A: frames 0 to 594 (19.80s) */}
      <Sequence from={0} durationInFrames={594}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch4_part_a.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Official Unmuted Keynote Audio: Satya Nadella (frames 594 to 980 / 12.87s / 386 frames) */}
      <Sequence from={594} durationInFrames={386}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/unmuted_msft_satya_keynote.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* Narration Part B: frames 980 to 2559 (52.63s / 1579 frames) */}
      <Sequence from={980} durationInFrames={1579}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch4_part_b.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
