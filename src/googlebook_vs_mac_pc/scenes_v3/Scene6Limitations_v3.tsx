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
import { LimitationWarningHUD } from '../components_v2/LimitationWarningHUD';
import { RapidFeatureMicroPill } from '../components_v3/RapidFeatureMicroPill';
import { ProfessionalSplitScreenDuel } from '../components_v3/ProfessionalSplitScreenDuel';

export const SCENE_6_FRAMES = 2374; // 79.13s

export const Scene6Limitations_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#F59E0B" intensity={0.3} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (11 CUTS · 4.3s TO 13.1s · ZERO REPEATS)
          Voiceover Clause Synchronized & Action Completion Mandate Guaranteed
         ========================================================================= */}

      {/* Cut 1 (0 - 150 / 5.00s): Precision hardware blueprints & architectural audit */}
      <Sequence from={0} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_03_dell_xps_chassis_blueprints.mp4')}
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
            title="THE REAL LIMITATIONS"
            highlightMetric="HONEST JOURNALISTIC AUDIT"
            subtitle="CREATIVE APPS · AAA PC GAMING · FILE TRANSFERS"
            accentColor="#F59E0B"
            logo="none"
          />
        </div>
      </Sequence>

      {/* Cut 2 (150 - 350 / 6.67s): Final Cut Pro creative timeline benchmark */}
      <Sequence from={150} durationInFrames={200}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_21_apple_macbook_final_cut_editing.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.60)',
            }}
            muted
          />
          <LimitationWarningHUD />
        </div>
      </Sequence>

      {/* Cut 3 (350 - 500 / 5.00s): Adobe After Effects creative timeline scrubbing context */}
      <Sequence from={350} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_40_adobe_after_effects_timeline.mp4')}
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

      {/* Cut 4 (500 - 635 / 4.50s): BROADCAST SPLIT SCREEN: Final Cut Studio vs Mobile App Limits */}
      <Sequence from={500} durationInFrames={135}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <ProfessionalSplitScreenDuel
            leftVideoSrc="googlebook_vs_mac_pc/assets/footage/feature_25_apple_macbook_final_cut_pro_scrubbing.mp4"
            rightVideoSrc="googlebook_vs_mac_pc/assets/footage/feature_38_android_app_window_scaling.mp4"
            leftTitle="MACBOOK M-SERIES"
            leftMetric="PRORES 422 HARDWARE ENCODER"
            leftLogo="apple"
            leftCategory="PRO WORKFLOW"
            rightTitle="GOOGLEBOOK OS"
            rightMetric="MOBILE APP LIMITATION"
            rightLogo="google"
            rightCategory="CASUAL CREATIVE"
            durationInFrames={135}
            accentColor="#F59E0B"
          />
        </div>
      </Sequence>

      {/* Cut 5 (635 - 900 / 8.83s): CapCut mobile editor: great for Shorts, limited for 8K */}
      <Sequence from={635} durationInFrames={265}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_11_apple_macbook_pro_prores_timeline.mp4')}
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
            title="CAPCUT & LUMAFUSION SUPPORTED"
            subtitle="GREAT FOR SHORTS · NOT FOR 8K FILM STUDIOS"
            badgeText="MOBILE CREATIVE"
            logo="none"
            durationInFrames={265}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 6 (900 - 1120 / 7.33s): Apple Silicon ProRes media engine superiority */}
      <Sequence from={900} durationInFrames={220}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip26_apple_silicon_performance_reveal.mp4')}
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

      {/* Cut 7 (1120 - 1270 / 5.00s): Mobile vs desktop Play Store app ecosystem spectrum */}
      <Sequence from={1120} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_12_google_io_desktop_workspace_layout.mp4')}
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

      {/* Cut 8 (1270 - 1620 / 11.67s): Googlebook OS App Drawer & desktop ecosystem scaling */}
      <Sequence from={1270} durationInFrames={350}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_14_skinny_phone_pillar_scaling.mp4')}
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
            title="PLAY STORE APP SCALING QUIRK"
            subtitle="SOME APPS STILL OPEN IN SKINNY PHONE PILLARS"
            badgeText="SCALING LIMIT"
            logo="android"
            durationInFrames={350}
            accentColor="#EF4444"
          />
        </div>
      </Sequence>

      {/* Cut 9 (1620 - 1800 / 6.00s): Gaming & desktop app compatibility reality */}
      <Sequence from={1620} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_14_msft_copilot_directx_gpu_benchmark.mp4')}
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
            title="PC AAA GAMING: CLOUD STREAM ONLY"
            subtitle="GEFORCE NOW 60 FPS · NO NATIVE STEAM INSTALLS"
            badgeText="GAMING CEILING"
            logo="none"
            durationInFrames={180}
            accentColor="#F59E0B"
          />
        </div>
      </Sequence>

      {/* Cut 10 (1800 - 1980 / 6.00s): Googlebook Play Store touchscreen mobile titles limitation */}
      <Sequence from={1800} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_15_play_games_duolingo_window.mp4')}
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
            title="MOBILE GAMES ONLY · NO STEAM"
            subtitle="GEFORCE NOW CLOUD STREAMING OR PLAY STORE"
            badgeText="GAMING CEILING"
            logo="android"
            durationInFrames={180}
            accentColor="#F59E0B"
          />
        </div>
      </Sequence>

      {/* Cut 11a (1980 - 2170 / 6.33s / 190 frames): Pixel Phone internal storage file browser */}
      <Sequence from={1980} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_16_files_manager_storage.mp4')}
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
            title="200MB WIRELESS CAP LIMITATION"
            subtitle="LARGE 4K VIDEO CLIPS REQUIRE DIRECT CABLE"
            badgeText="TRANSFER CAP"
            logo="none"
            durationInFrames={190}
            accentColor="#F59E0B"
          />
        </div>
      </Sequence>

      {/* Cut 11b (2170 - 2374 / 6.80s / 204 frames): Direct USB-C high-speed physical storage transfer */}
      <Sequence from={2170} durationInFrames={204}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_16_google_io_files_manager_storage.mp4')}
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
            title="DIRECT USB-C CABLE TRANSFER"
            subtitle="INSTANT HIGH-SPEED WORKAROUND FOR RAW FOOTAGE"
            badgeText="PRO TIP"
            logo="google"
            durationInFrames={204}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* =========================================================================
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={SCENE_6_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch6_limitations.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
