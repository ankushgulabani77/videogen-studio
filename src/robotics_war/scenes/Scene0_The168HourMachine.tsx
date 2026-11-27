import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame, spring } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { CinematicTitleSlam } from '../components/CinematicTitleSlam';
import { TactileTelemetryOverlay } from '../components/TactileTelemetryOverlay';
import { IndustrialEfficiencyMetric } from '../components/IndustrialEfficiencyMetric';
import { VlaArchitectureGraphic } from '../components/VlaArchitectureGraphic';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';

// 3669 frames = 122.3s
// Breakdown:
// 0 -> 475f (15.83s): Gemini Robotics 2 Hook (Unmuted speech completely uncut, BGM ducked to 0.015)
// 475 -> 545f (2.33s): Cinematic Title Slam over real footage (Tesla Cybercab/Optimus entrance)
// 545 -> 3353f (93.60s): Master Voiceover (2808f) + Visual Cuts 1 through 5
// 3353 -> 3669f (10.53s): Climax Demis Hassabis Davos Unmuted Speech (Climax of Act 0)
export const SCENE_0_DURATION = 3669;

export const Scene0_The168HourMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  // Professional documentary audio mixing (unobtrusive, tension-building):
  // 0 -> 475: 0.015 (BGM deeply ducked for unmuted Gemini hook speech)
  // 475 -> 545: 0.07 (punchy title slam impact)
  // 545 -> 3353: 0.04 (subtle, non-fatiguing background music under 1.0 VO)
  // 3353 -> 3625: 0.015 (ducked deeply for Demis Hassabis unmuted speech at climax)
  // 3625 -> 3669: fades to 0
  const bgmVol = interpolate(
    frame,
    [0, 20, 455, 475, 485, 535, 555, 3325, 3353, 3625, 3669],
    [0.012, 0.012, 0.012, 0.06, 0.06, 0.06, 0.03, 0.03, 0.012, 0.012, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Hook telemetry HUD animation
  const hudAnim = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Sleek Architecture Technical Score + Narration
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={3610}>
        <Audio src={staticFile('robotics_war/audio/music_unseen_ledger.mp3')} volume={bgmVol} />
      </Sequence>
      <Sequence from={3500} durationInFrames={169}>
        <Audio src={staticFile('robotics_war/audio/music_unseen_ledger.mp3')} volume={bgmVol} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 0: THE GEMINI ROBOTICS 2 UNMUTED HOOK (0 -> 475f / 15.83s)
          0.0s - 9.44s: "The human body has a lot of muscles and joints. The whole world is designed for humans."
          9.64s - 15.42s: "We are very used to moving our body in a coordinated manner... but it's not true for robots."
          15.42s - 15.83s: Natural breath / pause before Title Slam impact.
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={475}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_whole_body_control.mp4')}
          startFrom={0}
          endAt={475}
          volume={(f) =>
            interpolate(f, [0, 15, 460, 475], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Top-Left Technical HUD: Frosted Obsidian Glass Standard */}
        <div
          style={{
            position: 'absolute',
            top: 75,
            left: 80,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            opacity: interpolate(hudAnim, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(hudAnim, [0, 1], [-15, 0])}px)`,
            pointerEvents: 'none',
            zIndex: 60,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(10, 16, 26, 0.84)',
              backdropFilter: 'blur(30px) saturate(190%)',
              border: '1.5px solid rgba(255, 255, 255, 0.22)',
              borderLeft: '5px solid #FACC15',
              padding: '8px 20px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.20)',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#FACC15',
                boxShadow: '0 0 10px #FACC15',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              GOOGLE DEEPMIND // EMBODIED AI DIVISION
            </span>
          </div>

          <div
            style={{
              background: 'rgba(10, 16, 26, 0.80)',
              backdropFilter: 'blur(20px)',
              padding: '6px 16px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#94A3B8',
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.10em',
              textTransform: 'uppercase',
            }}
          >
            SYSTEM: GEMINI ROBOTICS 2 · ZERO TELEOPERATION
          </div>
        </div>

        {/* Synchronized Editorial Subtitle Dock (Strictly above 160px safe zone) */}
        <EditorialSubtitleDock
          speakerTag="JIE TAN · HEAD OF ROBOTICS CONTROL, GOOGLE DEEPMIND"
          text={
            frame < 285
              ? '"The human body has a lot of muscles and joints. The whole world is designed for humans."'
              : '"We are very used to moving our body in a coordinated manner... but it\'s not true for robots."'
          }
          duration={475}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: CINEMATIC TITLE SLAM OVER REAL FOOTAGE (475 -> 545f / 2.33s)
          Zero blank background! High-energy real robotics footage runs underneath
          with laser flare, high-contrast typography, and camera impact shake
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={475} durationInFrames={70}>
        <AbsoluteFill>
          <Video
            src={staticFile('robotics_war/assets/footage/tesla_we_robot_entrance_and_dance.mp4')}
            startFrom={60}
            endAt={130}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        <CinematicTitleSlam
          category="DREAMS UNTOLD INVESTIGATIVE SPECIAL · 2026 AUDIT"
          titleLine1="THE PHYSICAL AI WAR"
          titleLine2="TESLA VS GOOGLE DEEPMIND"
          subtext="THE 168-HOUR MACHINE · BATTLE FOR THE $50 TRILLION PHYSICAL ECONOMY"
          startFrame={0}
          durationFrames={70}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: NARRATION VO ACT 0 (545 -> 3353f / 93.6s / 2808 frames)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={545} durationInFrames={2808}>
        <Audio src={staticFile('robotics_war/audio/vo_act0.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (545 -> 1095f / 18.3s): Tesla Optimus Gen 2 Tactile Egg Handling
          Official tactile sensor array & 10-DoF hands holding egg without cracking
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={545} durationInFrames={550}>
        {/* Sub-cut 1A (0 -> 220f / 545 -> 765f): Optimus 11-DoF Hand Flexing & Actuator Reach */}
        <Sequence from={0} durationInFrames={220}>
          <Video
            src={staticFile('robotics_war/assets/footage/tesla_optimus_gen2_official.mp4')}
            startFrom={2070}
            endAt={2290}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.12)',
              transformOrigin: 'center 45%',
            }}
          />
        </Sequence>

        {/* Sub-cut 1B (220 -> 550f / 765 -> 1095f): Sub-Millimeter Tactile Egg Handling */}
        <Sequence from={220} durationInFrames={330}>
          <Video
            src={staticFile('robotics_war/assets/footage/tesla_optimus_gen2_official.mp4')}
            startFrom={2210}
            endAt={2540}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.62)',
              transformOrigin: '50% 25%',
            }}
          />
        </Sequence>

        <FrontierEditorialChyron
          category="FRONTIER PHYSICAL AI"
          headline="THE 168-HOUR MACHINE: SUB-MILLIMETER TACTILE FORCE"
          sourceTag="TESLA OPTIMUS GEN 2 · TACTILE SENSOR ARRAY"
          delay={25}
          duration={200}
          accentColor="#B91C1C"
        />
        <TactileTelemetryOverlay
          startFrame={235}
          durationFrames={260}
          targetForceNewtons={0.38}
          tactileResolution="1,024 TACTELS / FINGER"
          hardwareName="TESLA OPTIMUS GEN 2 · TACTILE SENSOR ARRAY"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (1095 -> 1695f / 20.0s): Figure 02 at BMW Spartanburg Plant
          Autonomous humanoid robot inserting sheet metal parts in automotive assembly
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1095} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/figure_bmw_spartanburg_plant.mp4')}
          startFrom={30}
          endAt={630}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="GIGAFACTORY INTEGRATION"
          headline="AUTOMOTIVE CHASSIS ASSEMBLY: BMW SPARTANBURG FACILITY"
          sourceTag="BMW GROUP LOGISTICS · AUTONOMOUS FLEET"
          delay={25}
          duration={200}
          accentColor="#B91C1C"
        />
        <IndustrialEfficiencyMetric
          startFrame={220}
          durationFrames={260}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1695 -> 2295f / 20.0s): Google DeepMind Cleanroom Optimization
          Sterile wafer and semiconductor handling in dark factory environments
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1695} durationInFrames={600}>
        <Sequence from={0} durationInFrames={400}>
          <Video
            src={staticFile('robotics_war/assets/footage/cleanroom_wafer_inspection.mp4')}
            startFrom={0}
            endAt={400}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>
        <Sequence from={400} durationInFrames={200}>
          <Video
            src={staticFile('robotics_war/assets/footage/deepmind_cleanroom_semiconductor.mp4')}
            startFrom={1345}
            endAt={1545}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Sequence>
        <FrontierEditorialChyron
          category="CLEANROOM PRODUCTION"
          headline="ZERO BREATH · ZERO CONTAMINATION · CONTINUOUS 24/7 YIELD"
          sourceTag="SEMICONDUCTOR FABRICATION · AUTONOMOUS CLEANROOM"
          delay={25}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (2295 -> 2845f / 18.3s): DeepMind Gemini Robotics Foundation Model
          Revealing the foundational VLA neural network architecture
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2295} durationInFrames={550}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_gemini_robotics_foundation.mp4')}
          startFrom={40}
          endAt={590}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="FOUNDATION BRAIN ARCHITECTURE"
          headline="GEMINI ROBOTICS 2: VISION-LANGUAGE-ACTION MOTOR CONTROL"
          sourceTag="GOOGLE DEEPMIND AI REVELATION"
          delay={25}
          duration={180}
          accentColor="#B91C1C"
        />
        <VlaArchitectureGraphic
          startFrame={190}
          durationFrames={300}
          modelName="GEMINI ROBOTICS 2 · VLA ARCHITECTURE"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 5 (2845 -> 3353f / 16.9s): Google DeepMind Humanoid Ultra-Dexterity
          Full 16:9 widescreen 1080p authentic robotics demo
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2845} durationInFrames={508}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_tough_dexterity_tasks.mp4')}
          startFrom={300}
          endAt={808}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE PHYSICAL AI WAR"
          headline="TESLA OPTIMUS VS GOOGLE DEEPMIND: THE $50 TRILLION COLLISION"
          sourceTag="GOOGLE DEEPMIND · GEMINI ROBOTICS ULTRA-DEXTERITY"
          delay={25}
          duration={220}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: CLIMAX UNMUTED STATEMENT — DEMIS HASSABIS (3353 -> 3669f / 10.53s)
          Nobel Laureate & Google DeepMind CEO at World Economic Forum, Davos 2026
          Runs right as narrator concludes: "war for the physical economy... shatter biological limits of production."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={3353} durationInFrames={316}>
        <AbsoluteFill>
          <Video
            src={staticFile('robotics_war/assets/footage/demis_hassabis_physical_ai_unmute.mp4')}
            startFrom={0}
            endAt={316}
            volume={(f) =>
              interpolate(f, [0, 15, 301, 316], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        {/* Top-Right Authentic Evidence Badge */}
        <RoboticsUnmutedBadge
          speaker="DEMIS HASSABIS"
          role="NOBEL LAUREATE & CEO, GOOGLE DEEPMIND"
          source="BLOOMBERG TECH // DAVOS 2026"
          quote="WE'RE ON THE CUSP OF A BREAKTHROUGH MOMENT IN PHYSICAL INTELLIGENCE"
          delay={10}
          duration={295}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="DEMIS HASSABIS · CEO, GOOGLE DEEPMIND"
          text={`"I spent a lot of the last year actually looking very carefully into robotics. I do think we're on the cusp of a kind of breakthrough moment in physical intelligence."`}
          duration={316}
          accentColor="#FACC15"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
