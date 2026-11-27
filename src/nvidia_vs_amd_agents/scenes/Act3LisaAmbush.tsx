import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { Scene_Act3SmokingGunBreakout } from './Scene_Act3SmokingGunBreakout';
import { TomsHardwareDossier } from '../components/TomsHardwareDossier';
import { DocumentaryMotionBackground } from '../components/DocumentaryMotionBackground';
import {
  TIMINGS,
  VO_VOLUME,
  CORAL,
  PEACH,
  OBSIDIAN,
  WHITE,
  MUTED_TEXT,
} from '../constants';

/**
 * Act 3: The Midpoint Reversal — Lisa Su's Ambush
 * Duration: 2203 frames (73.43s)
 * Objective: Smash the 50% Midpoint Sag; Unveil the National TV Smoking Gun
 * Structure:
 * 1. Part A (0–814, 814f): vo_act3_partA.mp3 + Security Nightmare & Leaked Document Dossier
 * 2. Smoking Gun Breakout (814–1070, 256f): Scene_Act3SmokingGunBreakout (Unmuted @ 1.0, VO Paused)
 * 3. Part B (1070–2203, 1133f): vo_act3_partB.mp3 + Lisa Su 2017 EPYC bet & chip reveal
 */
export const Act3LisaAmbush: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* =========================================================================
          SECTION 1: PART A (Frames 0–814) — The Security Nightmare & Leaked Dossier
          ========================================================================= */}
      <Sequence from={0} durationInFrames={TIMINGS.ACT3_PART_A} name="PartA_SecurityNightmare">
        {/* Narration Audio: vo_act3_partA.mp3 */}
        <Audio
          src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act3_partA.mp3')}
          volume={VO_VOLUME}
        />

        {/* Cut A1: Meta AI Lab / Foundation Infrastructure (0–370, 370f) */}
        <Sequence from={0} durationInFrames={370} name="CutA1_MetaAILabSecurity">
          <AbsoluteFill>
            <Video
              src={staticFile(
                'nvidia_vs_amd_agents/assets/footage/muse_03_zuck_ai_lab.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
              volume={0}
            />
            {/* Investigative Lower-Third Alert (Single-Punch Mobile Design) */}
            <div
              style={{
                position: 'absolute',
                top: 70,
                left: 80,
                padding: '16px 32px',
                backgroundColor: 'rgba(7, 11, 20, 0.95)',
                borderLeft: `6px solid ${CORAL}`,
                borderRadius: '0 8px 8px 0',
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 44,
                  color: WHITE,
                  letterSpacing: '0.05em',
                  lineHeight: 1,
                }}
              >
                THE SECURITY NIGHTMARE: ISOLATING AGENTS
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* Cut A2: Tom's Hardware Investigative Dossier (370–757, 387f) */}
        <Sequence from={370} durationInFrames={387} name="CutA2_TomsHardwareDossier">
          <AbsoluteFill>
            {/* Live Keynote Video B-Roll (Zero frozen photos · Zero dark shadows) */}
            <Video
              src={staticFile(
                'nvidia_vs_amd_agents/assets/footage/clip4_lisa_su_epyc_keynote.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.50,
                filter: 'brightness(0.90) contrast(1.10)',
              }}
              volume={0}
            />
            <TomsHardwareDossier
              durationInFrames={387}
              bottom={180}
              highlightDelay={20}
            />
          </AbsoluteFill>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          SECTION 2: SMOKING GUN BREAKOUT (Frames 757–1013, 256f) — Unmuted National TV Proof
          ========================================================================= */}
      <Sequence
        from={TIMINGS.ACT3_PART_A}
        durationInFrames={TIMINGS.ACT3_SMOKING_GUN}
        name="Breakout_SmokingGunUnmuted"
      >
        <Scene_Act3SmokingGunBreakout durationInFrames={TIMINGS.ACT3_SMOKING_GUN} />
      </Sequence>

      {/* =========================================================================
          SECTION 3: PART B (Frames 1013–2065, 1052f) — Lisa Su's 9-Year Ambush
          ========================================================================= */}
      <Sequence
        from={TIMINGS.ACT3_PART_A + TIMINGS.ACT3_SMOKING_GUN}
        durationInFrames={TIMINGS.ACT3_PART_B}
        name="PartB_LisaSuAmbush"
      >
        {/* Narration Audio: vo_act3_partB.mp3 */}
        <Audio
          src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act3_partB.mp3')}
          volume={VO_VOLUME}
        />

        {/* Cut B1: Lisa Su 2017 Original EPYC Roadmap & Helios Server Cabinet (0–520, 520f) */}
        <Sequence from={0} durationInFrames={520} name="CutB1_LisaSuEpycHeritage">
          <AbsoluteFill>
            <Video
              src={staticFile(
                'nvidia_vs_amd_agents/assets/footage/clip4_lisa_su_epyc_keynote.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
              volume={0}
            />
            {/* Historical Milestone Badge (Single-Punch Mobile Design) */}
            <div
              style={{
                position: 'absolute',
                top: 70,
                left: 80,
                padding: '16px 32px',
                backgroundColor: 'rgba(7, 11, 20, 0.95)',
                borderLeft: '6px solid #ED1C24',
                borderRadius: '0 8px 8px 0',
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 44,
                  color: WHITE,
                  letterSpacing: '0.05em',
                  lineHeight: 1,
                }}
              >
                THE 9-YEAR EPYC DATACENTER MASTERPLAN
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>

        {/* Cut B2: Dr. Lisa Su Holding Next-Gen Chip Die beside Open Compute Tray (520–1052, 532f) */}
        <Sequence from={520} durationInFrames={532} name="CutB2_LisaSuHoldingChip">
          <AbsoluteFill>
            <Video
              src={staticFile(
                'nvidia_vs_amd_agents/assets/footage/lisa_su_holding_nextgen_chip.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
              volume={0}
            />
            {/* Dramatic Climax Badge (Single-Punch Mobile Design) */}
            <div
              style={{
                position: 'absolute',
                bottom: 180,
                left: 80,
                padding: '18px 36px',
                backgroundColor: 'rgba(7, 11, 20, 0.95)',
                borderLeft: '6px solid #ED1C24',
                borderRadius: '0 12px 12px 0',
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 54,
                  color: WHITE,
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}
              >
                "THEY BOUGHT FROM HIS FIRST COUSIN"
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
