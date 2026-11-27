import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { SceneProps, SAFE_ZONES } from '../types';
import { RtxSparkVsDgx1HUD } from '../components';

/**
 * Scene 1: The Revolution in Your Hands — NVIDIA RTX Spark & DGX Station (Zero Dead-Air Tight-Sync Master)
 *
 * Total Frames: 4,498 @ 30fps (00:58.03 - 03:27.97)
 * Eliminated dead-air silence, zero muted talking heads, full unmuted DGX Station punchline.
 *
 * Tight-Sync Sequence Architecture:
 * 1. [00:58.03 - 01:11.27 | frames 0000 - 0397 (0397f)]: NARRATION & B-ROLL: Palm of Jensen's Hand
 *    - OffthreadVideo: broll_17_rtx_spark_n1x_silicon_architecture.mp4 (100% retina clarity, zero talking head)
 *    - Audio: act1_part1.mp3 (exact 397f / 13.25s)
 *    - Chapter 1 Title Badge & Lower-third callout
 *
 * 2. [01:11.27 - 01:43.33 | frames 0397 - 1359 (0962f)]: NARRATION & B-ROLL: Historical Contrast & DGX-1 Teardown
 *    - [0397 - 0878 | 481f]: broll_21_dgx1_2016_vs_rtx_spark_history.mp4 (100% brightness)
 *    - [0878 - 1359 | 481f]: broll_20_dgx1_supercomputer_teardown_comparison.mp4 (100% brightness)
 *    - Audio: act1_seg02_dgx1_historical_contrast.mp3 (exact 962f / 32.06s)
 *    - Cinetic RtxSparkVsDgx1HUD side-by-side comparison table
 *
 * 3. [01:43.33 - 02:16.00 | frames 1359 - 2339 (0980f)]: NARRATION & B-ROLL: Air-Gapped Local LLM Token Streaming
 *    - [1359 - 1849 | 490f]: broll_18_laptop_local_llm_token_generation.mp4 (100% brightness)
 *    - [1849 - 2339 | 490f]: broll_33_terminal_agent_cli_token_stream.mp4 (100% brightness)
 *    - Audio: act1_part3.mp3 (exact 980f / 32.66s)
 *    - Air-Gapped Local Inference Callout
 *
 * 4. [02:16.00 - 02:55.37 | frames 2339 - 3520 (1181f)]: UNMUTED KEYNOTE: DGX Station for Windows (20 PFLOPS / 754GB)
 *    - OffthreadVideo: 11b_dgx_station_windows_20petaflops.mp4 (exact 1181f full unclipped duration)
 *    - volume={1.0} unmuted primary keynote audio with CATIA, Autodesk, Adobe, Cadence, Synopsys punchline
 *    - Broadcast Live Demo Telemetry Banner (Zero dead padding)
 *
 * 5. [02:55.37 - 03:27.97 | frames 3520 - 4498 (0978f)]: NARRATION & B-ROLL: Developer Desktop Moat & CUDA Native
 *    - [3520 - 4009 | 489f]: broll_19_dell_hp_lenovo_oem_workstations.mp4 (100% brightness)
 *    - [4009 - 4498 | 489f]: broll_34_dgx_station_liquid_loop_architecture.mp4 (100% brightness)
 *    - Audio: act1_part4.mp3 (exact 978f / 32.61s)
 *    - Desktop Companion Callout (CUDA Native Developer Moat)
 */
export const Scene1_SiliconWallRubin: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* =========================================================================
          1. [00:58.03 - 01:11.27 | frames 0 - 397] NARRATION & B-ROLL: Palm of Jensen's Hand
          ========================================================================= */}
      <Sequence from={0} durationInFrames={397}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_17_rtx_spark_n1x_silicon_architecture.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
        <Audio src={staticFile('gtc_berlin/assets/audio/act1_part1.mp3')} volume={1.0} />

        {/* Chapter 1 Title Badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '12px 24px',
            backgroundColor: 'rgba(10, 15, 25, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#76B900' }} />
          <span style={{ color: '#76B900', fontSize: 24, fontWeight: 800, letterSpacing: '0.1em' }}>
            CHAPTER 1: THE REVOLUTION IN YOUR HANDS
          </span>
          <span style={{ color: '#94A3B8', fontSize: 24, fontWeight: 500 }}>
            · NVIDIA RTX Spark Mobile Supercomputer
          </span>
        </div>

        {/* Lower-third callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={30} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '24px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #76B900',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#76B900', fontSize: 26, fontWeight: 800, textTransform: 'uppercase' }}>
              NVIDIA RTX SPARK (N1X SILICON)
            </div>
            <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 800, marginTop: 4 }}>
              1 Petaflop Compute · 128GB Unified Memory · 95W Mobile Enclosure
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          2. [01:11.27 - 01:43.33 | frames 397 - 1359] NARRATION & B-ROLL: Historical Contrast & DGX-1 Teardown (962f total)
          ========================================================================= */}
      <Sequence from={397} durationInFrames={481}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_21_dgx1_2016_vs_rtx_spark_history.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={878} durationInFrames={481}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_20_dgx1_supercomputer_teardown_comparison.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={397} durationInFrames={962}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act1_seg02_dgx1_historical_contrast.mp3')} volume={1.0} />

        {/* Cinetic Native DGX-1 vs RTX Spark Comparison Card (Lifespan: 135f / 4.5s) */}
        <Sequence from={60} durationInFrames={135}>
          <RtxSparkVsDgx1HUD durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          3. [01:43.33 - 02:16.00 | frames 1359 - 2339] NARRATION & B-ROLL: Local LLM Air-Gapped (980f total)
          ========================================================================= */}
      <Sequence from={1359} durationInFrames={490}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_18_laptop_local_llm_token_generation.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={1849} durationInFrames={490}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_33_terminal_agent_cli_token_stream.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={1359} durationInFrames={980}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act1_part3.mp3')} volume={1.0} />

        {/* Lower-third callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={60} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '24px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #76B900',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800 }}>AIR-GAPPED LOCAL INFERENCE</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              Zero Cloud API Subscriptions · Unmetered Token Streaming · Proprietary Code Offline
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          4. [02:16.00 - 02:55.37 | frames 2339 - 3520] UNMUTED KEYNOTE: DGX Station for Windows (1181f full duration)
          ========================================================================= */}
      <Sequence from={2339} durationInFrames={1181}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/11b_dgx_station_windows_20petaflops.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Live Broadcast Keynote Lower-Third Banner (Lifespan: 135f / 4.5s) */}
        <Sequence from={45} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              right: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '18px 32px',
              borderRadius: 10,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800, letterSpacing: '0.08em' }}>
                LIVE KEYNOTE ANNOUNCEMENT · BERLIN
              </div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800, marginTop: 2 }}>
                DGX Station for Windows · 20 Petaflops on Developer Desk
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#94A3B8', fontSize: 20, fontWeight: 600 }}>MEMORY CAPACITY</div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 900 }}>754 GB UNIFIED</div>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          5. [02:55.37 - 03:27.97 | frames 3520 - 4498] NARRATION & B-ROLL: DGX Station Moat (978f total)
          ========================================================================= */}
      <Sequence from={3520} durationInFrames={489}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_19_dell_hp_lenovo_oem_workstations.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={4009} durationInFrames={489}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_34_dgx_station_liquid_loop_architecture.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={3520} durationInFrames={978}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act1_part4.mp3')} volume={1.0} />

        {/* Lower-third callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={60} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              right: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #76B900',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800 }}>DESKTOP COMPANION: DGX STATION FOR WINDOWS</div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800 }}>
                20 Petaflops FP4 Compute · 768 GB Unified Memory · Liquid Chilled Developer Desk Workstation
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#94A3B8', fontSize: 22, fontWeight: 600 }}>DEVELOPER MOAT</div>
              <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 900 }}>CUDA NATIVE</div>
            </div>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
