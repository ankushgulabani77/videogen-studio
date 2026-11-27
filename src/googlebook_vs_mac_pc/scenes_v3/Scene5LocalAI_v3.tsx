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

export const SCENE_5_FRAMES = 2485; // 82.82s

export const Scene5LocalAI_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.35} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (12 CUTS · 4.3s TO 12.0s · ZERO REPEATS)
          Voiceover Clause Synchronized & Action Completion Mandate Guaranteed
         ========================================================================= */}

      {/* Cut 1 (0 - 160 / 5.33s): Qualcomm Snapdragon X Elite NPU silicon */}
      <Sequence from={0} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_18_snapdragon_npu_circuit_flyover.mp4')}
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
            title="ON-DEVICE GEMINI NPU"
            highlightMetric="45 TOPS LOCAL SPEED"
            subtitle="MAGIC POINTER · SEMANTIC SEARCH · RAMBLER"
            accentColor="#38BDF8"
            logo="google"
          />
        </div>
      </Sequence>

      {/* Cut 2 (160 - 300 / 4.67s): Real-time Gemini local AI desktop intelligence */}
      <Sequence from={160} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_13_gemini_multimodal_demo.mp4')}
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

      {/* Cut 3 (300 - 480 / 6.00s): Qualcomm 45 TOPS Hexagon NPU architecture */}
      <Sequence from={300} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_41_snapdragon_neural_laptop_wireframe.mp4')}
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
            title="45 TOPS HEXAGON NPU ENGINE"
            subtitle="LOCAL INFERENCE · ZERO CLOUD LATENCY"
            badgeText="LOCAL AI"
            logo="snapdragon"
            durationInFrames={180}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 4 (480 - 610 / 4.33s): Google I/O Gemini local intelligence overview */}
      <Sequence from={480} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_16_gemini_intelligence_screencast.mp4')}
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

      {/* Cut 5 (610 - 760 / 5.00s): ACTION COMPLETION: Cursor wiggle, sparkles ignite, lasso activates */}
      <Sequence from={610} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_14_magic_pointer_cursor_interaction.mp4')}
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
            title="FEATURE 1: MAGIC POINTER LASSO"
            subtitle="CIRCLE ANY OBJECT ON SCREEN FOR INSTANT AI"
            badgeText="MAGIC POINTER"
            logo="google"
            durationInFrames={150}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 6 (760 - 910 / 5.00s): Magic Pointer selecting image objects & visual search */}
      <Sequence from={760} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip17_google_io_magic_pointer_cursor.mp4')}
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

      {/* Cut 7 (910 - 1050 / 4.67s): German document lassoed & instant offline translation */}
      <Sequence from={910} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_12_magic_pointer_cursor_interaction.mp4')}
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

      {/* Cut 8 (1050 - 1210 / 5.33s): Multimodal Gemini desktop assistant demo */}
      <Sequence from={1050} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_10_gemini_multimodal_room_designer.mp4')}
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

      {/* Cut 9 (1210 - 1440 / 7.67s): Semantic Search 85ms on-device document retrieval */}
      <Sequence from={1210} durationInFrames={230}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_10_google_io_gemini_file_search_demo.mp4')}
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
            title="FEATURE 2: SEMANTIC FILE SEARCH"
            subtitle="FINDS DOCUMENTS BY MEANING IN 85 MILLISECONDS"
            badgeText="LOCAL SEARCH"
            logo="google"
            durationInFrames={230}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 10a (1440 - 1610 / 5.67s): Offline local hardware execution & aluminum chassis */}
      <Sequence from={1440} durationInFrames={170}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_33_offline_aluminum_chassis.mp4')}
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

      {/* Cut 10b (1610 - 1770 / 5.33s): Real-time semantic file query interface */}
      <Sequence from={1610} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_10_gemini_semantic_search_bar.mp4')}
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

      {/* Cut 11a (1770 - 1940 / 5.67s): Keyboard macro hardware key for Rambler dictation */}
      <Sequence from={1770} durationInFrames={170}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_21_google_help_me_write_ai.mp4')}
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
            title="FEATURE 3: RAMBLER DICTATION KEY"
            subtitle="TURNS RAW SPOKEN THOUGHTS INTO POLISHED BULLETS"
            badgeText="RAMBLER AI"
            logo="google"
            durationInFrames={170}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 11b (1940 - 2100 / 5.33s): Rambler instant natural speech cleanup */}
      <Sequence from={1940} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip18_google_io_rambler_speech_cleanup.mp4')}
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

      {/* Cut 12a (2100 - 2290 / 6.33s): On-device Gemini AI Rewrite & polished prose */}
      <Sequence from={2100} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_11_gemini_proactive_berlin_widget.mp4')}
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

      {/* Cut 12b (2290 - 2485 / 6.50s): Desktop intelligent widget execution */}
      <Sequence from={2290} durationInFrames={195}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_33_gemini_smart_assistant_desktop.mp4')}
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
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={SCENE_5_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch5_local_ai.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
