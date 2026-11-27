import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { MouthsVsHandsInfographic } from '../components/MouthsVsHandsInfographic';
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
 * Act 2: The Cognitive Disruption — Mouths vs Hands
 * Duration: 1486 frames (49.53s)
 * Objective: Veritasium Misconception Breakdown; Reveal Why $40,000 GPUs Choke on Agents
 * Audio: vo_act2.mp3 (1486 frames)
 * Cuts:
 * 0–390 (390f): dots_sam_altman_keynote_launch.mp4 (Sam Altman OpenAI DevDay "dots" launch)
 * 390–780 (390f): clip5_meta_openai_cloud_cpus.mp4 (Meta Muse smartphone interface: "Muse is checking schedule...")
 * 780–1180 (400f): MouthsVsHandsInfographic.tsx (Chatbots = Matrix Multiplication vs Agents = Branching Logic)
 * 1180–1486 (306f): clip2_cpu_virtual_machines.mp4 (CPU server telemetry & cleanroom hardware)
 */
export const Act2CognitiveDisruption: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* 1. Narration Audio: vo_act2.mp3 */}
      <Audio
        src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act2.mp3')}
        volume={VO_VOLUME}
      />

      {/* 2. Cut 1: OpenAI DevDay Keynote — Dots Personal Agent Interface (0–260, 260f) */}
      {/* Zoom in on the giant display screen so Alfred UI is prominent and no muted speaker face is shown */}
      <Sequence from={0} durationInFrames={260} name="Cut1_OpenAiDotsInterface">
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/dots_sam_altman_keynote_launch.mp4'
            )}
            style={{
              width: '145%',
              height: '145%',
              position: 'absolute',
              left: '-38%',
              top: '-15%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Editorial Lower-Third Identifier */}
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
              OPENAI DEVDAY · "DOTS" PERSONAL AGENT
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 3. Cut 2: Meta Muse Live Smartphone Interface (260–460, 200f) */}
      {/* Exactly 200 frames of authentic mobile booking UI before broadcast cuts */}
      <Sequence from={260} durationInFrames={200} name="Cut2_MetaMuseSmartphoneUI">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/clip5_meta_openai_cloud_cpus.mp4'
            )}
            startFrom={420}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Live Mobile Telemetry Badge (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              left: 80,
              padding: '18px 36px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: '6px solid #38BDF8',
              borderRadius: '0 12px 12px 0',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 44,
                color: WHITE,
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              AUTONOMOUS ACTIONS · ZERO HUMAN CLICKS
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 4. Cut 3: Architectural Infographic — Mouths vs Hands (460–1000, 540f) */}
      <Sequence from={460} durationInFrames={540} name="Cut3_MouthsVsHandsInfographic">
        <AbsoluteFill>
          {/* Live Data Center Hardware Video B-Roll (Zero frozen photos · Zero dark shadows) */}
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/clip2_cpu_virtual_machines.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.55,
              filter: 'brightness(0.90) contrast(1.10)',
            }}
            volume={0}
          />
          <MouthsVsHandsInfographic durationInFrames={540} bottom={180} />
        </AbsoluteFill>
      </Sequence>

      {/* 5. Cut 4: Multi-Chiplet Silicon & AMD Cleanroom Hardware (1000–1385, 385f) */}
      <Sequence from={1000} durationInFrames={385} name="Cut4_CpuCleanroomTelemetry">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/clip2_cpu_virtual_machines.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Technical Explanatory Card (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              left: 80,
              padding: '18px 36px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: '6px solid #ED1C24',
              borderRadius: '0 12px 12px 0',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 48,
                color: WHITE,
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              "GPUS PHYSICALLY CHOKE ON BRANCHING LOGIC"
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
