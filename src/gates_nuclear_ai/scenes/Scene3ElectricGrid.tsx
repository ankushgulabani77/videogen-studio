import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';
import { GATES_THEME } from '../types';
import { UnmutedSpeechOverlay } from '../components/UnmutedSpeechOverlay';
import { EditorialCard } from '../components/EditorialCard';
import { QuoteOfAuthorityCard } from '../../components/motion/library';
import { NetflixDocumentaryTitle } from '../components/NetflixDocumentaryTitle';

export const Scene3ElectricGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Act 3 exact relative frames: 0 to 2512 (Total 2512f)
  // Cut 1: Power Transmission Pylons (0 to 258) -> VO 11 (0 to 246) + 12f pause
  // Cut 2: Industrial Power Turbines (258 to 836) -> VO 12 (258 to 820) + 16f pause
  // Cut 3: Gates Cyber Exploit Speech UNMUTED (836 to 1520) -> Speech 2 (684f / 22.8s)
  // Cut 4: Transmission Grid Workers (1520 to 1783) -> 16f pause + VO 13 (1536 to 1771) + 12f pause
  // Cut 5: Municipal Water Pumps (1783 to 2180) -> VO 14 (1783 to 2168) + 12f pause
  // Cut 6: Datacenter Server Racks (2180 to 2512) -> VO 15 (2180 to 2496) + 16f pause

  // Verbatim Whisper subtitles for Gates Speech 2 (relative to speech start at frame 836, dur 684f)
  const speechSubtitles = [
    { start: 5, end: 120, text: "Code that humans have looked over for over twenty years and said: boy, we see there's no problem here." },
    { start: 120, end: 369, text: "And in a few minutes it says: no, no, I can inject this over here and this over here." },
    { start: 369, end: 504, text: "At a level of complexity where when you see it, you go: wait, oh yeah, you're right." },
    { start: 504, end: 680, text: "And so the cyber hacking capability was stunning." },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: GATES_THEME.bg }}>
      {/* ================================================================== */}
      {/* 100% CONTINUOUS AUTHENTIC 1080P BROADCAST FOOTAGE (ZERO REPEATS)    */}
      {/* ================================================================== */}

      {/* SEGMENT 1 FOOTAGE: Power Transmission Pylons & Cables (Frames 0 to 258) -> Matches VO 11 */}
      <Sequence from={0} durationInFrames={258}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_grid_pylons.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 2 FOOTAGE: Industrial Power Station Turbines (Frames 258 to 836) -> Matches VO 12 */}
      <Sequence from={258} durationInFrames={578}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_grid_turbines.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 3 FOOTAGE: Unmuted Gates Cyberattack Speech (Frames 836 to 1520 = 684 frames / 22.8s) */}
      <Sequence from={836} durationInFrames={684}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/gates_code_exploit.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={(f) => {
              if (f < 15) return interpolate(f, [0, 15], [0, 1]);
              if (f > 669) return interpolate(f, [669, 684], [1, 0]);
              return 1.0;
            }}
          />
        </div>
      </Sequence>

      {/* SEGMENT 4 FOOTAGE: High Voltage Transmission Grid Workers (Frames 1520 to 1783) -> Matches VO 13 */}
      <Sequence from={1520} durationInFrames={263}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_grid_transmission_workers.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 5 FOOTAGE: Municipal Water Purification Pumping Station (Frames 1783 to 2180) -> Matches VO 14 */}
      <Sequence from={1783} durationInFrames={397}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/municipal_water_pumps.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 6 FOOTAGE: Liquid-Cooled Datacenter Server Racks (Frames 2180 to 2512) -> Matches VO 15 */}
      <Sequence from={2180} durationInFrames={332}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_grid_datacenter_clean.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* ================================================================== */}
      {/* SURGICAL MOTION GRAPHICS OVERLAYS (ZERO SHADOWS, CRISP FROSTED GLASS) */}
      {/* ================================================================== */}

      {/* OVERLAY 1: Netflix-Grade Chapter Title (Frames 15 to 105 = 3.0s burst) */}
      <Sequence from={15} durationInFrames={90}>
        <NetflixDocumentaryTitle
          kicker="PART I // CRITICAL INFRASTRUCTURE"
          title="THE ELECTRIC GRID"
          subtitle="Millions of Lines of Legacy Code · The Fragility of Modern Cities"
          durationInFrames={90}
        />
      </Sequence>

      {/* OVERLAY 2: Editorial Card on Legacy Code (Frames 280 to 400 = 4.0s burst) */}
      <Sequence from={280} durationInFrames={120}>
        <EditorialCard
          category="INFRASTRUCTURE REALITY"
          headline="Protected Only By Obscurity"
          subtext="Municipal grids, water treatment, and hospitals rely on 30-year-old legacy software code never audited by modern scanners."
          statNumber="30 YRS"
          statLabel="CODEBASE AGE"
          source="U.S. Cybersecurity and Infrastructure Security Agency"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 3: Authentic Recording Unmuted Speech Overlay (Frames 836 to 1520 = 684 frames) */}
      <Sequence from={836} durationInFrames={684}>
        <UnmutedSpeechOverlay
          speakerName="BILL GATES"
          speakerTitle="Founder, Microsoft · Co-Chair, Gates Foundation"
          sourceEvent="The Ezra Klein Show · Sept 29, 2026"
          subtitles={speechSubtitles}
          durationInFrames={684}
        />
      </Sequence>

      {/* OVERLAY 4: Editorial Card on Cascading Blackout Failure (Frames 1545 to 1665 = 4.0s burst) */}
      <Sequence from={1545} durationInFrames={120}>
        <EditorialCard
          category="CASCADING SYSTEM FAILURE"
          headline="Three Weeks Without Power"
          subtext="Modern urban centers cannot survive extended blackouts. Emergency services collapse as diesel generators deplete."
          statNumber="72 HRS"
          statLabel="HOSPITAL FUEL LIMIT"
          source="Federal Emergency Management Agency Directive"
          variant="navy"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 5: Authority Card on Critical Infrastructure Failure (Frames 1800 to 1930 = 130 frames = 4.3s) */}
      <Sequence from={1800} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <QuoteOfAuthorityCard
            frame={frame - 1800}
            fps={fps}
            width={width}
            height={height}
            quote="Municipal water distribution pressure collapses in 24 hours without power. Hospital backup generators run dry in 72."
            author="FEDERAL EMERGENCY MANAGEMENT AGENCY"
            credentials="FEMA Critical Infrastructure Directive · Regional Blackout Protocol"
          />
        </div>
      </Sequence>

      {/* OVERLAY 6: Editorial Card on Switchboard Vulnerabilities (Frames 2200 to 2320 = 4.0s burst) */}
      <Sequence from={2200} durationInFrames={120}>
        <EditorialCard
          category="THE SOFTWARE PARALYSIS"
          headline="No Missile Required"
          subtext="An automated software prompt can locate transformer switchboard vulnerabilities faster than human engineers can patch them."
          source="Department of Homeland Security Cyber Brief"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
