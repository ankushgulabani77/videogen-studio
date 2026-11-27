import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
} from 'remotion';
import { OlympusSpecsCard } from '../components/OlympusSpecsCard';
import {
  TIMINGS,
  VO_VOLUME,
  CORAL,
  PEACH,
  NVIDIA_GREEN,
  OBSIDIAN,
  WHITE,
  MUTED_TEXT,
} from '../constants';

/**
 * Act 4: The Panic in Santa Clara — Jensen's Emergency Counter-Move
 * Duration: 1338 frames (44.60s)
 * Objective: Expose Jensen Huang's Emergency Counter-Move; Forensic Breakdown of "Vera"
 * Audio: vo_act4.mp3 (1338 frames)
 * Cuts:
 * 0–380 (380f): jensen_huang_vera_cpu_reveal.mp4 (Jensen Huang passionate Computex stage address)
 * 380–800 (420f): jensen_huang_vera_cpu_specs_slide.mp4 + OlympusSpecsCard (88-Core Olympus / 1.2 TB/s / 40% Lower Latency)
 * 800–1080 (280f): jensen_huang_vera_cpu_specs_slide.mp4 (Close-up telemetry on "CPU for Agents" slide)
 * 1080–1338 (258f): clip3_jensen_huang_vera_gtc.mp4 (Jensen displaying cloud partners: Meta, Oracle, CoreWeave)
 */
export const Act4SantaClaraPanic: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* 1. Narration Audio: vo_act4.mp3 */}
      <Audio
        src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act4.mp3')}
        volume={VO_VOLUME}
      />

      {/* 2. Cut 1: Jensen Huang Computex Arena Reveal (0–350, 350f) */}
      <Sequence from={0} durationInFrames={350} name="Cut1_JensenComputexReveal">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/jensen_huang_vera_cpu_reveal.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Editorial Lower-Third Identifier (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              top: 70,
              left: 80,
              padding: '16px 32px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: `6px solid ${NVIDIA_GREEN}`,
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
              "CPUS WERE SUPPOSED TO BE DEAD"
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 3. Cut 2: Computex Forensic Evidence with OlympusSpecsCard (350–750, 400f) */}
      <Sequence from={350} durationInFrames={400} name="Cut2_VeraSpecsSlideWithCard">
        <AbsoluteFill>
          {/* Live Jensen Computex Video B-Roll (Zero frozen photos · Zero dark shadows) */}
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/jensen_huang_vera_cpu_reveal.mp4'
            )}
            startFrom={120}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.55,
              filter: 'brightness(0.90) contrast(1.10)',
            }}
            volume={0}
          />
          {/* Forensic Specs Card: 88-Core Olympus Core / 1.2 TB/s / 40% Lower Latency */}
          <OlympusSpecsCard
            durationInFrames={400}
            elevateAboveCc={true}
          />
        </AbsoluteFill>
      </Sequence>

      {/* 4. Cut 3: Close-up Telemetry on Vera "CPU for Agents" Slide (750–1010, 260f) */}
      <Sequence from={750} durationInFrames={260} name="Cut3_VeraTelemetryZoom">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/jensen_huang_vera_cpu_specs_slide.mp4'
            )}
            startFrom={120}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Forensic Callout Badge (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              left: 80,
              padding: '18px 36px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: `6px solid ${NVIDIA_GREEN}`,
              borderRadius: '0 12px 12px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 52,
                color: WHITE,
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              "WHOEVER CONTROLS THE CPU CONTROLS THE AGENT"
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 5. Cut 4: Jensen GTC Keynote Partner Roster (1010–1270, 260f) */}
      <Sequence from={1010} durationInFrames={260} name="Cut4_JensenGtcPartners">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/clip3_jensen_huang_vera_gtc.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Cloud Partner Roster Card (Single-Punch Mobile Design) */}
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
              CLOUD ALLIANCE: META · ORACLE · COREWEAVE
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
