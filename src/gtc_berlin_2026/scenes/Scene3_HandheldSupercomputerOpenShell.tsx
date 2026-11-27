import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { SceneProps, SAFE_ZONES } from '../types';
import {
  VeraRubinSpecTable,
  AssemblyTimeDuelHUD,
  Nvlink6OpticalFabricHUD,
  DreamsUntoldHookSubscribeBadge,
} from '../components';

/**
 * Scene 3: Breaking the Silicon Wall — Vera Rubin NVL72 (Zero Dead-Air Tight-Sync Master)
 *
 * Total Frames: 6,124 @ 30fps (06:58.13 - 10:22.27)
 * Eliminated 626 frames (20.87s) of dead-air silence.
 *
 * Tight-Sync Sequence Architecture:
 * 1. [06:58.13 - 07:11.03 | frames 0000 - 0387 (0387f)]: NARRATION & B-ROLL: Vera Rubin Datacenter Architecture Intro
 *    - OffthreadVideo: broll_03_hardware_blades_liquid_cooling.mp4 (100% retina clarity)
 *    - Audio: act3_part1.mp3 (exact 387f / 12.89s)
 *    - Chapter 3 Title Badge & Lower-third callout
 *
 * 2. [07:11.03 - 07:41.03 | frames 0387 - 1287 (0900f)]: UNMUTED KEYNOTE: Vera Rubin Full Production Blade Pull
 *    - OffthreadVideo: 02_vera_rubin_full_production_blade.mp4 (exact 900f file duration / 30.00s)
 *    - VeraRubinSpecTable overlay
 *
 * 3. [07:41.03 - 08:10.03 | frames 1287 - 2157 (0870f)]: UNMUTED KEYNOTE: Blackwell vs Rubin Assembly: 2hr down to <5min
 *    - OffthreadVideo: 03_blackwell_vs_rubin_assembly_2hr_to_5min.mp4 (exact 870f <= 1020f)
 *    - AssemblyTimeDuelHUD overlay
 *
 * 4. [08:10.03 - 08:45.60 | frames 2157 - 3224 (1067f)]: NARRATION & B-ROLL: Blind-Mate Fluid Couplings & Zero Internal Cables
 *    - [2157 - 2690 | 533f]: broll_04_blackwell_vs_rubin_assembly_schematic.mp4 (100% brightness)
 *    - [2690 - 3224 | 534f]: broll_03_hardware_blades_liquid_cooling.mp4 (100% brightness)
 *    - Audio: act3_part2.mp3 (exact 1067f / 35.57s)
 *    - Blind-Mate Fluid Manifolds Callout
 *
 * 5. [08:45.60 - 09:10.60 | frames 3224 - 3974 (0750f)]: UNMUTED KEYNOTE: NVLink 6 Switch Tray: 72 GPUs into One Gigantic GPU
 *    - OffthreadVideo: 04_nvlink6_switch_tray_one_gigantic_gpu.mp4 (exact 750f <= 960f)
 *    - Nvlink6OpticalFabricHUD overlay
 *
 * 6. [09:10.60 - 09:42.17 | frames 3974 - 4921 (0947f)]: NARRATION & B-ROLL: Unified Exaflop Memory Fabric
 *    - [3974 - 4447 | 473f]: broll_05_nvlink6_switch_tray_backplane.mp4 (100% brightness)
 *    - [4447 - 4921 | 474f]: broll_06_spectrum_x_cpo_silicon_photonics.mp4 (100% brightness)
 *    - Audio: act3_part3.mp3 (exact 947f / 31.56s)
 *    - Unified Memory Domain Callout
 *
 * 7. [09:42.17 - 10:00.87 | frames 4921 - 5482 (0561f)]: UNMUTED KEYNOTE: Spectrum-X World's First Co-Packaged Optics
 *    - OffthreadVideo: 05_spectrum_x_co_packaged_optics.mp4 (exact 561f file duration / 18.70s)
 *    - Photonics Revolution Banner
 *
 * 8. [10:00.87 - 10:22.27 | frames 5482 - 6124 (0642f)]: UNMUTED KEYNOTE: Vera Rubin 30X Tokens Per Dollar on DeepSeek V4
 *    - OffthreadVideo: 06_vera_rubin_30x_tokens_per_dollar.mp4 (exact 642f file duration / 21.40s)
 *    - Economic Metric Banner (Eliminated 147f silent dead-air b-roll gap)
 */
export const Scene3_HandheldSupercomputerOpenShell: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* =========================================================================
          1. [06:58.13 - 07:11.03 | frames 0 - 387] NARRATION & B-ROLL: Vera Rubin Architecture Intro
          ========================================================================= */}
      <Sequence from={0} durationInFrames={387}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_21_tempodrom_arena_jensen_rubin_stage.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
        <Audio src={staticFile('gtc_berlin/assets/audio/act3_part1.mp3')} volume={1.0} />

        {/* Chapter 3 Title Badge */}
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
            CHAPTER 3: BREAKING THE SILICON WALL
          </span>
          <span style={{ color: '#94A3B8', fontSize: 24, fontWeight: 500 }}>
            · Vera Rubin NVL72 Architecture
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
              VERA RUBIN NVL72 ARCHITECTURE
            </div>
            <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 800, marginTop: 4 }}>
              100% Direct Liquid Cooled · Zero Internal Wiring · Blind-Mate Quick Disconnects
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          2. [07:11.03 - 07:41.03 | frames 387 - 1287] UNMUTED KEYNOTE: Vera Rubin Blade Pull (900f)
          ========================================================================= */}
      <Sequence from={387} durationInFrames={900}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/02_vera_rubin_full_production_blade.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Native Cinetic Vera Rubin Spec Table (Lifespan: 140f / 4.67s) */}
        <Sequence from={120} durationInFrames={140}>
          <VeraRubinSpecTable durationInFrames={140} />
        </Sequence>

        {/* Halfway Subscribe Request Badge (Halfway Mark: frames 280 - 460 / ~07:20 - 07:26) */}
        <Sequence from={280} durationInFrames={180}>
          <DreamsUntoldHookSubscribeBadge durationInFrames={180} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          3. [07:11.03 - 07:47.40 | frames 1287 - 2378] UNMUTED KEYNOTE: Blackwell vs Rubin Assembly (1091f full duration)
          ========================================================================= */}
      <Sequence from={1287} durationInFrames={1091}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/03_blackwell_vs_rubin_assembly_2hr_to_5min.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Native Cinetic Assembly Duel Overlay (Lifespan: 130f / 4.33s) */}
        <Sequence from={120} durationInFrames={130}>
          <AssemblyTimeDuelHUD durationInFrames={130} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          4. [07:47.40 - 08:22.97 | frames 2378 - 3445] NARRATION & B-ROLL: Blind-Mate Couplings (1067f)
          ========================================================================= */}
      <Sequence from={2378} durationInFrames={533}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_04_blackwell_vs_rubin_assembly_schematic.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={2911} durationInFrames={534}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_22_rubin_blind_mate_liquid_manifolds.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={2378} durationInFrames={1067}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act3_part2.mp3')} volume={1.0} />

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
            <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800 }}>BLIND-MATE FLUID MANIFOLDS</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              Zero Chassis Cables · 96% Assembly Time Reduction · Elimination of Cable Wear
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          5. [08:22.97 - 08:56.53 | frames 3445 - 4452] UNMUTED KEYNOTE: NVLink 6 Switch Tray (1007f full duration)
          ========================================================================= */}
      <Sequence from={3445} durationInFrames={1007}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/04_nvlink6_switch_tray_one_gigantic_gpu.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* NVLink 6 Optical Fabric Telemetry Card (Lifespan: 135f / 4.5s) */}
        <Sequence from={120} durationInFrames={135}>
          <Nvlink6OpticalFabricHUD durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          6. [08:56.53 - 09:28.10 | frames 4452 - 5399] NARRATION & B-ROLL: Exaflop Memory Fabric (947f)
          ========================================================================= */}
      <Sequence from={4452} durationInFrames={473}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_05_nvlink6_switch_tray_backplane.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={4925} durationInFrames={474}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_06_spectrum_x_cpo_silicon_photonics.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={4452} durationInFrames={947}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act3_part3.mp3')} volume={1.0} />

        {/* Unified Memory Callout (Lifespan: 135f / 4.5s) */}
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
              <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800 }}>UNIFIED MEMORY DOMAIN</div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800 }}>
                72 Physical Dies Coherently Linked into a Single Exaflop Engine
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#94A3B8', fontSize: 22, fontWeight: 600 }}>OPTICAL FABRIC</div>
              <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 900 }}>13.5 TB/S BI-DIR</div>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          7. [09:28.10 - 09:40.87 | frames 5399 - 5782] UNMUTED KEYNOTE: Spectrum-X CPO (383f clean punchline)
          ========================================================================= */}
      <Sequence from={5399} durationInFrames={383}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/05_spectrum_x_co_packaged_optics.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Photonics Callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={45} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '16px 28px',
              borderRadius: 8,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ color: '#76B900', fontSize: 26, fontWeight: 800 }}>PHOTONICS REVOLUTION: </span>
            <span style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 700 }}>
              SPECTRUM-X CO-PACKAGED OPTICS (CPO) · TSMC COUPE FOUNDRY
            </span>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          8. [09:40.87 - 10:02.27 | frames 5782 - 6424] UNMUTED KEYNOTE: 30X Tokens Per Dollar (642f full duration)
          ========================================================================= */}
      <Sequence from={5782} durationInFrames={642}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/06_vera_rubin_30x_tokens_per_dollar.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Economic Metric Callout (Lifespan: 135f / 4.5s) */}
        <Sequence from={45} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '16px 28px',
              borderRadius: 8,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ color: '#76B900', fontSize: 26, fontWeight: 800 }}>ECONOMIC METRIC: </span>
            <span style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 700 }}>
              30X TOKENS PER DOLLAR ON REASONING MODELS · DEEPSEEK V4
            </span>
          </div>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
