import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { SceneProps, SAFE_ZONES } from '../types';
import {
  DsxPodContainerCard,
  GigawattAnxietyCalculator,
  CompetitiveShowdownMatrix,
  MasterDocumentaryEndCard,
} from '../components';

/**
 * Scene 4: The $50 Billion Industrial Tollbooth & The Final Verdict (Zero Dead-Air Tight-Sync Master)
 *
 * Total Frames: 7,298 @ 30fps (10:22.27 - 14:25.53)
 * Eliminated 802 frames (26.73s) of dead-air silence and audio overrun.
 *
 * Tight-Sync Sequence Architecture:
 * 1. [10:22.27 - 10:42.10 | frames 0000 - 0595 (0595f)]: NARRATION & B-ROLL: The Civil Engineering Bottleneck
 *    - OffthreadVideo: broll_08_dsx_pod_container_cad_logistics.mp4 (100% retina clarity)
 *    - Audio: act4_part1.mp3 (exact 595f / 19.82s)
 *    - Chapter 4 Title Badge & Infrastructure Bottleneck Callout
 *
 * 2. [10:42.10 - 11:12.50 | frames 0595 - 1507 (0912f)]: UNMUTED KEYNOTE: DSX Pod 28.5 Metric Ton Container
 *    - OffthreadVideo: 07_dsx_pod_factory_built_announcement.mp4 (exact 912f file duration / 30.40s)
 *    - DsxPodContainerCard overlay
 *
 * 3. [11:12.50 - 11:53.30 | frames 1507 - 2731 (1224f)]: UNMUTED KEYNOTE: $50B Per Gigawatt & $10B Delay Cash Burn
 *    - OffthreadVideo: 08_gigawatt_50_billion_delay_anxiety.mp4 (exact 1224f file duration / 40.80s)
 *    - GigawattAnxietyCalculator overlay
 *
 * 4. [11:53.30 - 12:23.57 | frames 2731 - 3639 (0908f)]: NARRATION & B-ROLL: Gigawatt Economics & Turnkey Factory Assembly
 *    - [2731 - 3185 | 454f]: broll_09_gigawatt_datacenter_financing_schedule.mp4 (100% brightness)
 *    - [3185 - 3639 | 454f]: broll_28_datacenter_warehouse_construction_site.mp4 (100% brightness)
 *    - Audio: act4_part2.mp3 (exact 908f / 30.26s)
 *    - Insurance Against Capital Loss Callout
 *
 * 5. [12:23.57 - 12:49.17 | frames 3639 - 4407 (0768f)]: NARRATION & B-ROLL: European Sovereign AI Utility Infrastructure
 *    - OffthreadVideo: broll_02_european_sovereign_ai_giants.mp4 (100% retina clarity / 768f)
 *    - Audio: act4_part3.mp3 (exact 768f / 25.61s)
 *    - Sovereign AI Callout
 *
 * 6. [12:49.17 - 13:20.27 | frames 4407 - 5340 (0933f)]: CHAPTER 5: COMPETITOR SHOWDOWN MATRIX (Apple, Google TPU, AWS)
 *    - [4407 - 4873 | 466f]: broll_23_datacenter_cooling_infrastructure_site.mp4 (100% brightness)
 *    - [4873 - 5340 | 467f]: broll_11_drive_thor_automotive_fleets.mp4 (100% brightness)
 *    - Audio: act5_part1.mp3 (exact 933f / 31.10s)
 *    - Chapter 5 Title Badge + CompetitiveShowdownMatrix overlay
 *
 * 7. [13:20.27 - 13:48.03 | frames 5340 - 6173 (0833f)]: NARRATION & B-ROLL: Honest Physical Constraints (130kW Power & TSMC)
 *    - [5340 - 5756 | 416f]: broll_30_gigawatt_power_substation_grid.mp4 (100% brightness)
 *    - [5756 - 6173 | 417f]: broll_24_tsmc_advanced_packaging_wafer.mp4 (100% brightness)
 *    - Audio: act5_part2.mp3 (exact 833f / 27.77s)
 *    - Physical Limitations Callout
 *
 * 8. [13:48.03 - 14:25.53 | frames 6173 - 7298 (1125f)]: OUTRO: The Full-Stack Moat & Master Channel End Card
 *    - [6173 - 6735 | 562f]: broll_16_tempodrom_closing_ovation.mp4 (100% brightness)
 *    - [6735 - 7298 | 563f]: broll_01_tempodrom_arena_atmosphere.mp4 (100% brightness)
 *    - Audio: act5_part3.mp3 (exact 1125f / 37.49s)
 *    - MasterDocumentaryEndCard
 */
export const Scene4_PhysicalAiAndVerdict: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* =========================================================================
          1. [10:22.27 - 10:42.10 | frames 0 - 595] NARRATION & B-ROLL: Civil Engineering Bottleneck
          ========================================================================= */}
      <Sequence from={0} durationInFrames={595}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_27_dsx_pod_trailer_transport_logistics.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
        <Audio src={staticFile('gtc_berlin/assets/audio/act4_part1.mp3')} volume={1.0} />

        {/* Chapter 4 Title Badge */}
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
            CHAPTER 4: THE $50 BILLION INDUSTRIAL TOLLBOOTH
          </span>
          <span style={{ color: '#94A3B8', fontSize: 24, fontWeight: 500 }}>
            · DSX Pod Container &amp; Gigawatt Economics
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
              borderLeft: '6px solid #F59E0B',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#F59E0B', fontSize: 24, fontWeight: 800 }}>INFRASTRUCTURE BOTTLENECK</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              36-Month Construction Schedules · Municipal Zoning &amp; Substation Backlogs
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          2. [10:42.10 - 11:12.50 | frames 595 - 1507] UNMUTED KEYNOTE: DSX Pod 28.5 Metric Ton Container (912f)
          ========================================================================= */}
      <Sequence from={595} durationInFrames={912}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/07_dsx_pod_factory_built_announcement.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Native Cinetic DSX Pod Spec Card (Lifespan: 135f / 4.5s) */}
        <Sequence from={120} durationInFrames={135}>
          <DsxPodContainerCard durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          3. [11:12.50 - 11:53.30 | frames 1507 - 2731] UNMUTED KEYNOTE: $50B Delay Anxiety Warning (1224f)
          ========================================================================= */}
      <Sequence from={1507} durationInFrames={1224}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/08_gigawatt_50_billion_delay_anxiety.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Native Cinetic Gigawatt Delay Anxiety Calculator (Lifespan: 135f / 4.5s) */}
        <Sequence from={120} durationInFrames={135}>
          <GigawattAnxietyCalculator durationInFrames={135} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          4. [11:53.30 - 12:23.57 | frames 2731 - 3639] NARRATION & B-ROLL: Gigawatt Economics (908f)
          ========================================================================= */}
      <Sequence from={2731} durationInFrames={454}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_09_gigawatt_datacenter_financing_schedule.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={3185} durationInFrames={454}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_28_datacenter_warehouse_construction_site.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={2731} durationInFrames={908}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act4_part2.mp3')} volume={1.0} />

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
            <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800 }}>INSURANCE AGAINST CAPITAL LOSS</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              Factory-Built Pods Eliminate On-Site Construction Delays and $10B Cash Burns
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          5. [12:23.57 - 12:49.17 | frames 3639 - 4407] NARRATION & B-ROLL: Sovereign AI (768f)
          ========================================================================= */}
      <Sequence from={3639} durationInFrames={768}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_02_european_sovereign_ai_giants.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
        <Audio src={staticFile('gtc_berlin/assets/audio/act4_part3.mp3')} volume={1.0} />

        {/* European Digital Sovereignty Lower-Third (Lifespan: 135f / 4.5s) */}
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
              borderLeft: '6px solid #3B82F6',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ color: '#3B82F6', fontSize: 24, fontWeight: 800 }}>EUROPEAN DIGITAL SOVEREIGNTY</div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800 }}>
                Sovereign AI Pods Deployed in Germany, France, UK, Italy
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#94A3B8', fontSize: 22, fontWeight: 600 }}>NATIONAL INFRASTRUCTURE</div>
              <div style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 900 }}>SOVEREIGN MOAT</div>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          6. [12:49.17 - 13:20.27 | frames 4407 - 5340] CHAPTER 5: COMPETITOR SHOWDOWN MATRIX (933f)
          ========================================================================= */}
      <Sequence from={4407} durationInFrames={466}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_23_datacenter_cooling_infrastructure_site.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={4873} durationInFrames={467}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_11_drive_thor_automotive_fleets.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={4407} durationInFrames={933}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act5_part1.mp3')} volume={1.0} />

        {/* Chapter 5 Title Badge */}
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
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <span style={{ color: '#F59E0B', fontSize: 24, fontWeight: 800, letterSpacing: '0.1em' }}>
            CHAPTER 5: THE FINAL VERDICT
          </span>
          <span style={{ color: '#94A3B8', fontSize: 24, fontWeight: 500 }}>
            · Competitor Faceoff &amp; The Monopoly Moat
          </span>
        </div>

        {/* Native Cinetic Competitive Showdown Matrix (Lifespan: 145f / 4.83s) */}
        <Sequence from={120} durationInFrames={145}>
          <CompetitiveShowdownMatrix durationInFrames={145} />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          7. [13:20.27 - 13:48.03 | frames 5340 - 6173] NARRATION & B-ROLL: 130kW Power Limits & TSMC (833f)
          ========================================================================= */}
      <Sequence from={5340} durationInFrames={416}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_30_gigawatt_power_substation_grid.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={5756} durationInFrames={417}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_24_tsmc_advanced_packaging_wafer.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={5340} durationInFrames={833}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act5_part2.mp3')} volume={1.0} />

        {/* Physical Limitations Lower-Third (Lifespan: 135f / 4.5s) */}
        <Sequence from={60} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '24px 36px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #EF4444',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#EF4444', fontSize: 24, fontWeight: 800 }}>THE PHYSICAL LIMITATIONS</div>
            <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 800, marginTop: 4 }}>
              130 kW Municipal Substation Requirements · TSMC Taiwan Packaging Reliance
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          8. [13:48.03 - 14:25.53 | frames 6173 - 7298] OUTRO: Master Channel End Card (1125f)
          ========================================================================= */}
      <Sequence from={6173} durationInFrames={562}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_16_tempodrom_closing_ovation.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>
      <Sequence from={6735} durationInFrames={563}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_32_berlin_keynote_finale_applause.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />
      </Sequence>

      <Sequence from={6173} durationInFrames={1125}>
        <Audio src={staticFile('gtc_berlin/assets/audio/act5_part3.mp3')} volume={1.0} />

        {/* Master Channel End-Card */}
        <MasterDocumentaryEndCard durationInFrames={1125} />
      </Sequence>
    </AbsoluteFill>
  );
};
