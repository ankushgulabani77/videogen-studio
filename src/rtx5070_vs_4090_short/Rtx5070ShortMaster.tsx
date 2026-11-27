import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { NvidiaPerspectiveCanvas } from './NvidiaPerspectiveCanvas';
import { NvidiaHardwareWindow } from './NvidiaHardwareWindow';
import { NvidiaKineticTitle } from './NvidiaKineticTitle';
import { KeynoteSplitStage } from './KeynoteSplitStage';
import { Dave2DSpecClash } from './Dave2DSpecClash';
import { Dlss4TelemetryHUD } from './Dlss4TelemetryHUD';
import { DecisionVerdictMatrix } from './DecisionVerdictMatrix';
import { KineticShortSubtitles } from './KineticShortSubtitles';
import transcriptsData from './transcripts.json';

// Total frames: 1,647 frames = 54.90s @ 30fps CFR
export const RTX5070_SHORT_TOTAL_FRAMES = 1647;

export const Rtx5070ShortMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene cut points in frames
  const ACT1_END = 433;  // 0 to 433 (14.44s) - Authentic Jensen Huang Keynote
  const ACT2_END = 915;  // 433 to 915 (16.08s) - Hardware VRAM Trap
  const ACT3_END = 1338; // 915 to 1338 (14.11s) - DLSS 4 Catch
  const ACT4_END = 1647; // 1338 to 1647 (10.30s) - Final Verdict

  return (
    <AbsoluteFill style={{ backgroundColor: '#070A10', overflow: 'hidden' }}>
      {/* Authentic NVIDIA Engineering Perspective Canvas */}
      <NvidiaPerspectiveCanvas>
        {/* ========================================================
            AUDIO ENGINE
            ======================================================== */}
        {/* Master Ambient Soundtrack ducked under voice */}
        <Audio
          src={staticFile('rtx5070_vs_4090_short/assets/audio/soundtrack.mp3')}
          volume={(f) => {
            if (f < ACT1_END) return 0.03; // Ducked during keynote speech
            return 0.07; // Pro narrator
          }}
        />

        {/* Act 1 Audio: Pristine Jensen Keynote Hook (NO GLITCHES / NO BKG MUSIC) */}
        <Sequence from={0} durationInFrames={ACT1_END}>
          <Audio
            src={staticFile('rtx5070_vs_4090_short/assets/audio/jensen_hook_master.wav')}
            volume={1.0}
          />
        </Sequence>

        {/* Act 2 Audio: VRAM Reality Check (AndrewMultilingualNeural) */}
        <Sequence from={ACT1_END} durationInFrames={ACT2_END - ACT1_END}>
          <Audio
            src={staticFile('rtx5070_vs_4090_short/assets/audio/vo_act2_vram_trap.mp3')}
            volume={1.0}
          />
        </Sequence>

        {/* Act 3 Audio: DLSS 4 AI Frame Gen Catch */}
        <Sequence from={ACT2_END} durationInFrames={ACT3_END - ACT2_END}>
          <Audio
            src={staticFile('rtx5070_vs_4090_short/assets/audio/vo_act3_dlss4_catch.mp3')}
            volume={1.0}
          />
        </Sequence>

        {/* Act 4 Audio: Final Verdict */}
        <Sequence from={ACT3_END} durationInFrames={ACT4_END - ACT3_END}>
          <Audio
            src={staticFile('rtx5070_vs_4090_short/assets/audio/vo_act4_verdict.mp3')}
            volume={1.0}
          />
        </Sequence>

        {/* ========================================================
            SCENE 1: JENSEN HUANG KEYNOTE HOOK (0 to 433 / 0.0s - 14.44s)
            ======================================================== */}
        <Sequence from={0} durationInFrames={ACT1_END}>
          <div
            style={{
              position: 'absolute',
              top: 100,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 35,
            }}
          >
            <NvidiaKineticTitle
              lines={[
                { text: 'NVIDIA CES 2025 KEYNOTE', isEmphasis: false },
                { text: 'THE $549 PRICE SHOCK', isEmphasis: true, color: '#76B900' },
              ]}
              fontSize={54}
            />
          </div>

          <div style={{ position: 'absolute', top: 220, left: 40, right: 40, zIndex: 20 }}>
            <NvidiaHardwareWindow
              videoSrc="rtx5070_vs_4090_short/assets/footage/jensen_hook_master_1080x1920.mp4"
              title="ces-2025-jensen-keynote.mp4"
              badgeText="AUTHENTIC RECORDING · JENSEN HUANG"
              badgeColor="#EF4444"
              height={760}
            />
          </div>

          <KineticShortSubtitles
            words={transcriptsData.act1_hook.words}
            currentSec={frame / fps}
            top={1005}
          />

          <KeynoteSplitStage />
        </Sequence>

        {/* ========================================================
            SCENE 2: THE 12GB VRAM BUFFER TRAP (433 to 915 / 14.44s - 30.52s)
            ======================================================== */}
        <Sequence from={ACT1_END} durationInFrames={ACT2_END - ACT1_END}>
          <div
            style={{
              position: 'absolute',
              top: 100,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 35,
            }}
          >
            <NvidiaKineticTitle
              lines={[
                { text: 'HARDWARE REALITY CHECK', isEmphasis: false },
                { text: 'HALF THE VRAM BUFFER', isEmphasis: true, color: '#EF4444' },
              ]}
              fontSize={54}
            />
          </div>

          <div style={{ position: 'absolute', top: 220, left: 40, right: 40, zIndex: 20 }}>
            <NvidiaHardwareWindow
              videoSrc="rtx5070_vs_4090_short/assets/footage/broll_act2_hardware.mp4"
              title="blackwell-gb203-silicon.mp4"
              badgeText="NVIDIA BLACKWELL · RTX 5070"
              badgeColor="#76B900"
              height={760}
            />
          </div>

          <KineticShortSubtitles
            words={transcriptsData.act2_vram.words}
            currentSec={(frame - ACT1_END) / fps}
            top={1005}
          />

          <Dave2DSpecClash />
        </Sequence>

        {/* ========================================================
            SCENE 3: DLSS 4 AI MULTI-FRAME CATCH (915 to 1338 / 30.52s - 44.63s)
            ======================================================== */}
        <Sequence from={ACT2_END} durationInFrames={ACT3_END - ACT2_END}>
          <div
            style={{
              position: 'absolute',
              top: 100,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 35,
            }}
          >
            <NvidiaKineticTitle
              lines={[
                { text: 'DLSS 4 MULTI-FRAME GEN', isEmphasis: false },
                { text: 'REAL VS AI FRAMES', isEmphasis: true, color: '#F59E0B' },
              ]}
              fontSize={54}
            />
          </div>

          <div style={{ position: 'absolute', top: 220, left: 40, right: 40, zIndex: 20 }}>
            <NvidiaHardwareWindow
              videoSrc="rtx5070_vs_4090_short/assets/footage/broll_act3_gameplay.mp4"
              title="cyberpunk-4k-dlss4-test.mp4"
              badgeText="DLSS 4 MULTI-FRAME GENERATION"
              badgeColor="#F59E0B"
              height={760}
            />
          </div>

          <KineticShortSubtitles
            words={transcriptsData.act3_dlss.words}
            currentSec={(frame - ACT2_END) / fps}
            top={1005}
          />

          <Dlss4TelemetryHUD />
        </Sequence>

        {/* ========================================================
            SCENE 4: FINAL BUYER VERDICT (1338 to 1647 / 44.63s - 54.90s)
            ======================================================== */}
        <Sequence from={ACT3_END} durationInFrames={ACT4_END - ACT3_END}>
          <div
            style={{
              position: 'absolute',
              top: 100,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 35,
            }}
          >
            <NvidiaKineticTitle
              lines={[
                { text: 'BUYER RECOMMENDATION', isEmphasis: false },
                { text: 'THE FINAL VERDICT', isEmphasis: true, color: '#38BDF8' },
              ]}
              fontSize={54}
            />
          </div>

          <div style={{ position: 'absolute', top: 220, left: 40, right: 40, zIndex: 20 }}>
            <NvidiaHardwareWindow
              videoSrc="rtx5070_vs_4090_short/assets/footage/broll_act4_verdict.mp4"
              title="geforce-rtx-lineup-verdict.mp4"
              badgeText="BUYER DECISION MATRIX"
              badgeColor="#38BDF8"
              height={760}
            />
          </div>

          <KineticShortSubtitles
            words={transcriptsData.act4_verdict.words}
            currentSec={(frame - ACT3_END) / fps}
            top={1005}
          />

          <DecisionVerdictMatrix />
        </Sequence>

        {/* ========================================================
            PERSISTENT BRAND FOOTER (Safe Zone: Y: 1840px)
            ======================================================== */}
        <div
          style={{
            position: 'absolute',
            bottom: 38,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 17,
            color: 'rgba(255, 255, 255, 0.45)',
            letterSpacing: '1px',
            zIndex: 40,
          }}
        >
          <span>dreamsuntold.media</span>
          <span style={{ color: '#76B900' }}>•</span>
          <span>NVIDIA HARDWARE INVESTIGATION</span>
        </div>
      </NvidiaPerspectiveCanvas>
    </AbsoluteFill>
  );
};
