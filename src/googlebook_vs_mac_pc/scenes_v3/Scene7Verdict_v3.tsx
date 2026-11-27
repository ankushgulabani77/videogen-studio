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
import { Dave2DMinimalSpecTable } from '../components_v3/Dave2DMinimalSpecTable';
import { SubscribeCalloutPill } from '../components_v3/SubscribeCalloutPill';

export const SCENE_7_FRAMES = 2303; // 76.75s

export const Scene7Verdict_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.35} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (13 CUTS · ZERO FREEZES · ZERO REPEATS)
          Voiceover Clause Synchronized & Interactive Subscribe Callout on Cue
         ========================================================================= */}

      {/* Cut 1 (0 - 120 / 4.00s): Googlebook premium unibody floating verdict */}
      <Sequence from={0} durationInFrames={120}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_05_googlebook_void_floating.mp4')}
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
            title="THE FINAL VERDICT"
            highlightMetric="DOLLAR-FOR-DOLLAR"
            subtitle="WHO SHOULD BUY GOOGLEBOOK OVER MACBOOK AIR?"
            accentColor="#38BDF8"
            logo="none"
          />
        </div>
      </Sequence>

      {/* Cut 2 (120 - 300 / 6.00s): Google Pixel & Asus Googlebook hardware desk continuity */}
      <Sequence from={120} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_17_google_io_pixel_device_pairing.mp4')}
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
            title="FOR ANDROID PHONE OWNERS: AN EASY YES"
            subtitle="SEAMLESS CONTINUITY · NATIVE PLAY STORE"
            badgeText="BUY RECOMMENDATION"
            logo="android"
            durationInFrames={180}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 3 (300 - 450 / 5.00s): Handheld Android phone handoff & instant cross-device synergy */}
      <Sequence from={300} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_18_google_io_instant_device_handoff.mp4')}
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

      {/* Cut 4 (450 - 640 / 6.33s): Googlebook OS Chrome browser & daily productivity workflow */}
      <Sequence from={450} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_19_chrome_workspace_workflow.mp4')}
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
            title="STUDENTS, WRITERS & OFFICE WORKERS"
            subtitle="DAILY WORK IN BROWSERS & DOCS BEATS BASE MACBOOK AIR"
            badgeText="VALUE CHAMPION"
            logo="google"
            durationInFrames={190}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 5 (640 - 835 / 6.50s): Unbeatable $899 hardware value: 120Hz OLED, 16GB RAM, 20h battery */}
      <Sequence from={640} durationInFrames={195}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_45_spreadsheet_productivity_workflow.mp4')}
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
            title="$899 UNBEATABLE HARDWARE VALUE"
            subtitle="120HZ OLED · 16GB RAM · 20-HOUR BATTERY"
            badgeText="FLAGSHIP SPECS"
            logo="google"
            durationInFrames={195}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 6 (835 - 985 / 5.00s): Hardware value comparison at $899 vs $999 */}
      <Sequence from={835} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_34_dell_xps_machined_silver_profile.mp4')}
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

      {/* Cut 7a (985 - 1145 / 5.33s): Top-down keyboard deck unibody */}
      <Sequence from={985} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_32_dell_xps_topdown_unibody.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.32) blur(6px)',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 7b (1145 - 1285 / 4.67s): Thin silhouette profile wash */}
      <Sequence from={1145} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_13_google_io_phone_window_on_desktop.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.32) blur(6px)',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Dave2D Minimal Spec Table (spanning cuts 7a and 7b: frames 985 to 1285 / 300 frames) */}
      <Sequence from={985} durationInFrames={300}>
        <Dave2DMinimalSpecTable
          durationInFrames={300}
          cyanAccent="#38BDF8"
        />
      </Sequence>

      {/* Cut 8 (1285 - 1475 / 6.33s): Heavy creative workstation contrast (ProRes & 3D) */}
      <Sequence from={1285} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_46_macbook_pro_creative_suite.mp4')}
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
            title="FOR 8K CREATIVES: MACBOOK PRO M-SERIES"
            subtitle="UNCOMPROMISED LOCAL HARDWARE ACCELERATION"
            badgeText="PRO SUITE"
            logo="apple"
            durationInFrames={190}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 9a (1475 - 1645 / 5.67s): Windows gaming PC rig & direct hardware contrast */}
      <Sequence from={1475} durationInFrames={170}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_47_windows_gaming_laptop_deck.mp4')}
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
            title="FOR PC GAMERS: STAY WITH WINDOWS"
            subtitle="NATIVE DIRECTX 12 & UNRESTRICTED STEAM"
            badgeText="GAMING RIGS"
            logo="windows"
            durationInFrames={170}
            accentColor="#0284C7"
          />
        </div>
      </Sequence>

      {/* Cut 9b (1645 - 1765 / 4.00s): DirectX 12 GPU & PC architecture */}
      <Sequence from={1645} durationInFrames={120}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_20_qualcomm_adreno_gpu_silicon.mp4')}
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

      {/* Cut 10 (1765 - 2025 / 8.67s): Google Keynote closing: $899 across 5 PC makers */}
      <Sequence from={1765} durationInFrames={260}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_25_googlebook_keyboard_hinge_close.mp4')}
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
            title="STARTING AT $899 ACROSS 5 PC MAKERS"
            subtitle="ASUS · DELL · HP · LENOVO · ACER"
            badgeText="OCTOBER 2026"
            logo="google"
            durationInFrames={260}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 11a (2025 - 2155 / 4.33s): Studio floating unibody chassis lid close */}
      <Sequence from={2025} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_31_dell_xps_closing_chassis.mp4')}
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

      {/* Cut 11b (2155 - 2303 / 4.93s): Hardware beauty trailer outro & animated Subscribe Callout */}
      <Sequence from={2155} durationInFrames={148}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_25_google_keynote_closing_availability.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          {/* Animated Subscribe Callout Pill on spoken line "subscribe to Dreams Untold" */}
          <SubscribeCalloutPill
            durationInFrames={148}
            promptText="Subscribe to Dreams Untold for next investigation"
          />
        </div>
      </Sequence>

      {/* =========================================================================
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={SCENE_7_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch7_verdict.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
