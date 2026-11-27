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

export const Scene4DesktopPathogen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Act 4 exact relative frames: 0 to 2672 (Total 2672f)
  // Cut 1: BSL-4 Positive Pressure Suits (0 to 195) -> VO 16 (0 to 183) + 12f pause
  // Cut 2: NEIDL BSL-4 Containment Corridor (195 to 728) -> VO 17 (195 to 716) + 12f pause
  // Cut 3: Bio-Foundry Liquid Handling (728 to 917) -> VO 18 (728 to 901) + 16f pause
  // Cut 4: Gates Bioweapon Speech UNMUTED (917 to 1907) -> Speech 3 (990f / 33.0s)
  // Cut 5: Ginkgo Bioworks Robotic Foundry (1907 to 2368) -> 16f pause + VO 19 (1923 to 2356) + 12f pause
  // Cut 6: Ginkgo Microplate DNA Synthesis (2368 to 2672) -> VO 20 (2368 to 2656) + 16f pause

  // Verbatim Whisper subtitles for Gates Speech 3 (relative to speech start at frame 917, dur 990f)
  const speechSubtitles = [
    { start: 5, end: 330, text: "Because if you want something that's, say, worse than smallpox, that it takes even longer to show symptoms before you're infectious..." },
    { start: 330, end: 525, text: "...you're infecting a lot of people before it damages your health." },
    { start: 525, end: 750, text: "It used to be only nation states had enough resources and capability to do these things." },
    { start: 750, end: 980, text: "Now that power has been passed into the hands of a small group just using the latest AI tools." },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: GATES_THEME.bg }}>
      {/* ================================================================== */}
      {/* 100% CONTINUOUS AUTHENTIC 1080P BROADCAST FOOTAGE (ZERO REPEATS)    */}
      {/* ================================================================== */}

      {/* SEGMENT 1 FOOTAGE: Authentic BSL-4 Positive Pressure Suits on Rack (Frames 0 to 195) -> Matches VO 16 */}
      <Sequence from={0} durationInFrames={195}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bsl4_positive_pressure_suits.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 2 FOOTAGE: NEIDL BSL-4 Containment Decontamination Corridor (Frames 195 to 728) -> Matches VO 17 */}
      <Sequence from={195} durationInFrames={533}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/bsl4_neidl_airlock_corridor.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 3 FOOTAGE: Autonomous Bio-Foundry Liquid Handling Robotics (Frames 728 to 917) -> Matches VO 18 */}
      <Sequence from={728} durationInFrames={189}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/automated_dna_synthesis_robot.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 4 FOOTAGE: Unmuted Gates Bioweapons Speech (Frames 917 to 1907 = 990 frames / 33.0s) */}
      <Sequence from={917} durationInFrames={990}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/gates_bioweapon_small_group.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={(f) => {
              if (f < 15) return interpolate(f, [0, 15], [0, 1]);
              if (f > 975) return interpolate(f, [975, 990], [1, 0]);
              return 1.0;
            }}
          />
        </div>
      </Sequence>

      {/* SEGMENT 5 FOOTAGE: Ginkgo Bioworks Robotic Bio-Foundry Array (Frames 1907 to 2368) -> Matches VO 19 */}
      <Sequence from={1907} durationInFrames={461}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/ginkgo_bioworks_robotic_foundry.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 6 FOOTAGE: Ginkgo Autonomous Microplate DNA Synthesis (Frames 2368 to 2672) -> Matches VO 20 */}
      <Sequence from={2368} durationInFrames={304}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/ginkgo_autonomous_dna_robot.mp4')}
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
          kicker="PART II // BIOLOGICAL ASYMMETRY"
          title="THE DESKTOP PATHOGEN"
          subtitle="From State-Level Military Labs to Consumer Web Browsers"
          durationInFrames={90}
        />
      </Sequence>

      {/* OVERLAY 2: Editorial Card on Historical State Bio-Programs (Frames 210 to 330 = 4.0s burst) */}
      <Sequence from={210} durationInFrames={120}>
        <EditorialCard
          category="HISTORICAL MILITARY PARADIGM"
          headline="Decades, Billions, & State Programs"
          subtext="Historically, weaponized pathogens required massive state military infrastructure like Fort Detrick and Biopreparat."
          statNumber="$10B+"
          statLabel="HISTORICAL STATE BUDGET"
          source="Stockholm International Peace Research Institute"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 3: Editorial Card on Generative Molecular Synthesis (Frames 740 to 860 = 4.0s burst) */}
      <Sequence from={740} durationInFrames={120}>
        <EditorialCard
          category="THE AI REVOLUTION"
          headline="Simulating Millions of Variations in Minutes"
          subtext="Generative AI designs viral capsids that evade human antibody recognition, printed via commercial mail-order gene houses."
          statNumber="MINUTES"
          statLabel="SIMULATION TIME"
          source="Global Biosecurity Policy Memorandum"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 4: Authentic Recording Unmuted Speech Overlay (Frames 917 to 1907 = 990 frames) */}
      <Sequence from={917} durationInFrames={990}>
        <UnmutedSpeechOverlay
          speakerName="BILL GATES"
          speakerTitle="Founder, Microsoft · Co-Chair, Gates Foundation"
          sourceEvent="The Ezra Klein Show · Sept 29, 2026"
          subtitles={speechSubtitles}
          durationInFrames={990}
        />
      </Sequence>

      {/* OVERLAY 5: Authority Card on Biological Proliferation (Frames 1930 to 2060 = 130 frames = 4.3s) */}
      <Sequence from={1930} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <QuoteOfAuthorityCard
            frame={frame - 1930}
            fps={fps}
            width={width}
            height={height}
            quote="Generative protein diffusion models design novel viral capsids that evade human antibodies in minutes, printable on benchtop synthesizers."
            author="SCIENCE & NATURE BIOTECHNOLOGY"
            credentials="Frontier AI Biological Design Dossier · De Novo Capsid Simulation"
          />
        </div>
      </Sequence>

      {/* OVERLAY 6: Editorial Card on Browser-Scale Asymmetry (Frames 2380 to 2500 = 4.0s burst) */}
      <Sequence from={2380} durationInFrames={120}>
        <EditorialCard
          category="THE ULTIMATE ASYMMETRY"
          headline="Five People With A Web Browser"
          subtext="The destructive threshold that once required an empire now fits inside consumer-grade software tools."
          statNumber="5"
          statLabel="ACTORS REQUIRED"
          source="Center for Strategic and International Studies"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
