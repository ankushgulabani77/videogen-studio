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
import { BlockbusterHookPunch } from '../components_v3/BlockbusterHookPunch';
import { KineticPriceDuelBadge } from '../components_v3/KineticPriceDuelBadge';
import { Dave2DMinimalSpecTable } from '../components_v3/Dave2DMinimalSpecTable';
import { RapidFeatureMicroPill } from '../components_v3/RapidFeatureMicroPill';
import { SubscribeCalloutPill } from '../components_v3/SubscribeCalloutPill';

import { UnmutedSoundbiteBadge } from '../components/UnmutedSoundbiteBadge';

export const UNMUTED_HOOK_FRAMES = 336; // 11.20s: Official Google Launch Keynote (John Maletis, VP ChromeOS)
export const NARRATION_HOOK_FRAMES = 1319; // 43.97s: Voiceover Chapter 1 Narration
export const SCENE_1_FRAMES = UNMUTED_HOOK_FRAMES + NARRATION_HOOK_FRAMES; // 1655 frames (55.17s)

export const Scene1Hook_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.35} />

      {/* =========================================================================
          0. OFFICIAL UNMUTED KEYNOTE HOOK (0 - 336 / 11.20s / 336 frames)
          Official Launch Keynote: John Maletis (VP of Product, Google)
          "Meet Googlebook. Googlebooks are the first laptops designed for Gemini
           intelligence from the ground up, delivering personal and proactive help at every turn."
         ========================================================================= */}
      <Sequence from={0} durationInFrames={UNMUTED_HOOK_FRAMES}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_26_google_io_meet_googlebook_keynote.mp4')}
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
            speaker="JOHN MALETIS · VP OF PRODUCT, GOOGLE"
            source="OFFICIAL GOOGLE LAUNCH KEYNOTE"
            quote="Meet Googlebook. Googlebooks are the first laptops designed for Gemini intelligence from the ground up, delivering personal and proactive help at every turn."
            layout="split"
          />
        </div>
      </Sequence>

      {/* Official Unmuted Keynote Audio Track (Normalized -18 LUFS) */}
      <Sequence from={0} durationInFrames={UNMUTED_HOOK_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/unmuted_google_io_meet_googlebook.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (8 CUTS · 4.6s TO 6.3s · ZERO REPEATS)
          Voiceover Clause Synchronized & Hero Googlebook Hardware First Mandate
         ========================================================================= */}

      {/* Cut 1 (336 - 476 / 4.67s): HERO CHROMEBOOK HARDWARE — 1-Finger Unibody Open & Display Wake */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 0} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_06_googlebook_hinge_open.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <BlockbusterHookPunch
            headline="GOOGLEBOOK 14: THE $899 DISRUPTION"
            highlightText="THE $899 DISRUPTION"
            subtitle="120Hz TOUCH OLED · 16GB RAM STANDARD · 22-HR BATTERY"
            eyebrow="GOOGLE'S $899 HARDWARE REVOLUTION"
            primaryLogo="google"
            secondaryLogo="snapdragon"
            durationInFrames={140}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 2 (476 - 616 / 4.67s): 120Hz Touch OLED Screen in Action + Rapid Feature Micro-Pill */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 140} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_06_google_hardware_unibody_trailer.mp4')}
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
            title="120Hz TOUCH OLED · 500 NITS"
            subtitle="INFINITE CONTRAST · ZERO LATENCY"
            badgeText="DISPLAY"
            logo="google"
            durationInFrames={140}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 3 (616 - 796 / 6.00s): Ultralight CNC Aluminum Chassis & 2.2 lbs Digital Scale */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 280} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_01_google_io_hardware_spec_tier.mp4')}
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
            title="2.2 LBS ULTRALIGHT · CNC ALUMINUM"
            subtitle="1-FINGER OPEN · ZERO FAN NOISE"
            badgeText="CHASSIS"
            logo="google"
            durationInFrames={180}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 4 (796 - 986 / 6.33s): MacBook Air Studio Hover + Head-to-Head Kinetic Price Duel */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 460} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_21_apple_macbook_air_unibody_hover.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <KineticPriceDuelBadge
            applePrice="$999"
            appleSpec="8GB RAM · 60Hz LCD"
            googlePrice="$899"
            googleSpec="16GB RAM · 120Hz OLED"
            durationInFrames={190}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 5 (986 - 1156 / 5.67s): Googlebook 3D Unibody & 16GB RAM Standard Configuration */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 650} durationInFrames={170}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_01_google_io_hardware_tier.mp4')}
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
            title="16GB UNIFIED RAM STANDARD"
            subtitle="APPLE STILL CHARGES $200 UPSELL"
            badgeText="$899 BASE"
            logo="google"
            durationInFrames={170}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 6 (1156 - 1336 / 6.00s): Benchmark Head-to-Head + Dave2D Minimal Spec Table */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 820} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_01_dell_xps_thin_silhouette.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.30) blur(8px)',
            }}
            muted
          />
          <Dave2DMinimalSpecTable
            durationInFrames={180}
            cyanAccent="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 7 (1336 - 1496 / 5.33s): Google I/O 5 OEM Partner Hardware Ecosystem */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 1000} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_07_google_io_five_oem_slide.mp4')}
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

      {/* Cut 8 (1496 - 1655 / 5.30s): Signature Horizontal Google Glow Bar Pulsing */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 1160} durationInFrames={159}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_07_googlebook_glowbar_led_pulsing.mp4')}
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

      {/* Retention Callout: Subscribe Callout Pill in Hook Transition */}
      <Sequence from={UNMUTED_HOOK_FRAMES + 1120} durationInFrames={160}>
        <SubscribeCalloutPill
          durationInFrames={160}
          promptText="Subscribe for deep tech reviews"
        />
      </Sequence>

      {/* =========================================================================
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
          Starts cleanly after Unmuted Keynote finishes naturally! Zero Collision
         ========================================================================= */}
      <Sequence from={UNMUTED_HOOK_FRAMES} durationInFrames={NARRATION_HOOK_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch1_hook.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
