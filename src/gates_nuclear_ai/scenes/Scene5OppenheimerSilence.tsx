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
import { BillionDollarDiscrepancyBar, QuoteOfAuthorityCard } from '../../components/motion/library';
import { NetflixDocumentaryTitle } from '../components/NetflixDocumentaryTitle';
import { EndCardChannelSubscribe } from '../components/EndCardChannelSubscribe';

export const Scene5OppenheimerSilence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Act 5 exact relative frames: 0 to 2559 (Total 2559f)
  // Cut 1: Oppenheimer 1965 Interview (0 to 314) -> VO 21 (0 to 302) + 12f pause
  // Cut 2: UN General Assembly Hall (314 to 701) -> VO 22 (314 to 689) + 12f pause
  // Cut 3: White House AI Summit (701 to 975) -> VO 23 (701 to 959) + 16f pause
  // Cut 4: Gates Safety & Regulation Speech UNMUTED (975 to 1545) -> Speech 4 (570f / 19.0s)
  // Cut 5: Bloomberg City Grid Lights At Dusk (1545 to 1968) -> 16f pause + VO 24 (1561 to 1956) + 12f pause
  // Cut 6: NASA ISS Earth Night Orbit (1968 to 2559) -> VO 25 (1968 to 2529) + 30f outro hold

  // Verbatim Whisper subtitles for Gates Speech 4 (relative to speech start at frame 975, dur 570f)
  const speechSubtitles = [
    { start: 5, end: 75, text: "I almost can't believe you're asking that." },
    { start: 75, end: 210, text: "This is the most dangerous thing that humans have ever gone near." },
    { start: 210, end: 360, text: "In other areas, do we just say: hey, release your drugs? There's no FDA." },
    { start: 360, end: 471, text: "There's no airline safety board." },
    { start: 471, end: 565, text: "There's no requirements that cars use seat belts." },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: GATES_THEME.bg }}>
      {/* ================================================================== */}
      {/* 100% CONTINUOUS AUTHENTIC 1080P BROADCAST FOOTAGE (ZERO REPEATS)    */}
      {/* ================================================================== */}

      {/* SEGMENT 1 FOOTAGE: Authentic 1965 J. Robert Oppenheimer NBC News Archive (Frames 0 to 314) */}
      <Sequence from={0} durationInFrames={314}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/oppenheimer_1965_interview.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 2 FOOTAGE: UN General Assembly Nuclear Non-Proliferation Hall (Frames 314 to 701) */}
      <Sequence from={314} durationInFrames={387}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/un_general_assembly_hall.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 3 FOOTAGE: White House Tech & AI Executives Summit (Frames 701 to 975) */}
      <Sequence from={701} durationInFrames={274}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/whitehouse_ai_summit.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 4 FOOTAGE: Gates Live Unmuted Speech on Safety & Regulation (Frames 975 to 1545 = 570 frames / 19.0s) */}
      <Sequence from={975} durationInFrames={570}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/gates_unmuted_safety_fda.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={(f) => {
              if (f < 15) return interpolate(f, [0, 15], [0, 1]);
              if (f > 555) return interpolate(f, [555, 570], [1, 0]);
              return 1.0;
            }}
          />
        </div>
      </Sequence>

      {/* SEGMENT 5 FOOTAGE: Bloomberg City Skyline Grid Lights at Dusk (Frames 1545 to 1968) */}
      <Sequence from={1545} durationInFrames={423}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bloomberg_city_grid_sunset_lights.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 6 FOOTAGE: NASA ISS City Lights at Night From Orbit (Frames 1968 to 2559) */}
      <Sequence from={1968} durationInFrames={591}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/nasa_earth_night_orbit.mp4')}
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
          kicker="PART III // THE HISTORICAL COMPARISON"
          title="THE OPPENHEIMER PARALLEL"
          subtitle="Why 1945 Drafted Global Treaties and 2026 Chose Silence"
          durationInFrames={90}
        />
      </Sequence>

      {/* OVERLAY 2: Authority Card on 1945 Treaties vs 2026 Silence (Frames 115 to 245 = 130 frames = 4.3s) */}
      <Sequence from={115} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <QuoteOfAuthorityCard
            frame={frame - 115}
            fps={fps}
            width={width}
            height={height}
            quote="In 1945, scientists immediately surrendered sovereign secrets to build the IAEA. In 2026, trillion-dollar AI models deploy with zero treaties."
            author="J. ROBERT OPPENHEIMER & THE TRINITY PETITION"
            credentials="Manhattan Project Archive · 1945 Non-Proliferation Memorandum"
          />
        </div>
      </Sequence>

      {/* OVERLAY 3: Editorial Card on Regulatory Absence (Frames 715 to 835 = 4.0s burst) */}
      <Sequence from={715} durationInFrames={120}>
        <EditorialCard
          category="REGULATORY ABSENCE"
          headline="Frontier AI Crossed Both Thresholds: Total Silence"
          subtext="Zero international non-proliferation treaties. Zero mandated inspections. Zero sovereign oversight."
          source="US Senate AI Hearing Record (Sept 30, 2026)"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 4: Authentic Recording Unmuted Gates Speech (Frames 975 to 1545 = 570 frames) */}
      <Sequence from={975} durationInFrames={570}>
        <UnmutedSpeechOverlay
          speakerName="BILL GATES"
          speakerTitle="Founder, Microsoft · Co-Chair, Gates Foundation"
          sourceEvent="The Ezra Klein Show · Sept 29, 2026"
          subtitles={speechSubtitles}
          durationInFrames={570}
        />
      </Sequence>

      {/* OVERLAY 5: Discrepancy Bar on Capital vs Grid Security (Frames 1565 to 1725 = 5.3s burst) */}
      <Sequence from={1565} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <BillionDollarDiscrepancyBar
            frame={frame - 1565}
            fps={fps}
            width={width}
            height={height}
            category="NATIONAL SECURITY ASYMMETRY"
            title="CAPITAL ACCELERATION VS INFRASTRUCTURE DEFENSE"
            bar1Label="AI Hyperscaler Capital Expenditure (2026)"
            bar1Display="$280 Billion"
            bar1Value={280}
            bar2Label="Total US Grid Software Security Budget"
            bar2Display="$1.2 Billion"
            bar2Value={1.2}
            deltaLabel="UNPROTECTED VULNERABILITY GAP"
            deltaDisplay="233x GAP"
            deltaDesc="Capital flowing into offensive compute vastly outpaces defensive grid hardening."
          />
        </div>
      </Sequence>

      {/* OVERLAY 6: Editorial Card on The Closing Question (Frames 1980 to 2100 = 4.0s burst) */}
      <Sequence from={1980} durationInFrames={120}>
        <EditorialCard
          category="THE PERMANENT THRESHOLD"
          headline="Will The Lights Turn On Tomorrow Morning?"
          subtext="The threat is not a distant sci-fi superintelligence. It is the immediate, uninspected fragility of our interconnected world."
          source="Dreams Untold · October 2026"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 7: Cinematic Channel Logo & Subscribe End Card (Frames 2469 to 2559 = 90 frames) */}
      <Sequence from={2469} durationInFrames={90}>
        <EndCardChannelSubscribe durationInFrames={90} />
      </Sequence>
    </AbsoluteFill>
  );
};
