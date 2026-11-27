import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';
import { TactileTelemetryOverlay } from '../components/TactileTelemetryOverlay';

export const SCENE_4_DURATION = 2229; // 74.3s

export const Scene4_DexterityLeap: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle music ducking: ducks to 0.012 during unmuted clip (582 -> 804f)
  const musicVol = interpolate(
    frame,
    [552, 582, 804, 834],
    [0.03, 0.012, 0.012, 0.03],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Calculated Risk BGM + VO Part 1 + Unmuted Lead Researcher + VO Part 2
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_calculated_risk.mp3')} volume={musicVol} />

      {/* VO Part 1 (30 -> 582f) */}
      <Sequence from={30} durationInFrames={552}>
        <Audio src={staticFile('robotics_war/audio/vo_act4_part1.mp3')} volume={1.0} />
      </Sequence>

      {/* Unmuted Lead Researcher Speech (582 -> 804f / 7.4s / 222 frames) */}
      <Sequence from={582} durationInFrames={222}>
        <Audio
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={3458} // 115.27s: Clean sentence start ("You don't think about...")
          endAt={3680}   // 122.67s: Clean finish ("...AI models to do.")
          volume={(f) =>
            interpolate(f, [0, 15, 207, 222], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* VO Part 2 (804 -> 2145f) */}
      <Sequence from={804} durationInFrames={1341}>
        <Audio src={staticFile('robotics_war/audio/vo_act4_part2.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 582f / 19.4s): 22-DoF Shadow Hand Rotating Lightbulb
          Rotating spherical glass lightbulb between multi-jointed fingers
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={582}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_advanced_dexterity.mp4')}
          startFrom={1350} // 45s (lightbulb unscrewing)
          endAt={1932}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="MULTI-FINGERED DEXTERITY"
          headline="22 DEGREES OF FREEDOM: ROTATING SPHERICAL LIGHTBULBS"
          sourceTag="GOOGLE DEEPMIND ADVANCED DEXTERITY LAB"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (582 -> 804f / 7.4s): UNMUTED RESEARCHER CLIP
          "You don't think about how to drive 22 separate joints..."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={582} durationInFrames={222}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={3458} // 115.27s
          endAt={3680}     // 122.67s
          muted // audio handled above
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <RoboticsUnmutedBadge
          speaker="GOOGLE DEEPMIND RESEARCH LEAD"
          role="22-DoF DEXTEROUS MANIPULATION"
          source="GOOGLE DEEPMIND FRONTIER LAB"
          quote="YOU DON'T THINK ABOUT HOW TO DRIVE 22 SEPARATE JOINTS... THAT'S WHAT WE'RE ASKING AI MODELS TO DO"
          delay={10}
          duration={202}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="GOOGLE DEEPMIND RESEARCH LEAD"
          text={`"You don't think about how to drive 22 separate joints when you operate your hand, but that's what we're asking these AI models to do."`}
          duration={222}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (804 -> 1492f / 22.9s): Deformable Object Manipulation
          Autonomous handling of thin plastic film and knotting hazard liners
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={804} durationInFrames={688}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_tough_dexterity_tasks.mp4')}
          startFrom={450} // 15.0s: Clean start after intro slate, cinching trash bag film
          endAt={1138}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="DEFORMABLE OBJECT MANIPULATION"
          headline="NON-RIGID MICRO-PRESSURE: CINCHING & KNOTTING THIN PLASTIC FILM"
          sourceTag="22-DoF DEXTEROUS POLICY · GOOGLE DEEPMIND"
          delay={30}
          duration={220}
          accentColor="#B91C1C"
        />
        <TactileTelemetryOverlay
          startFrame={220}
          durationFrames={260}
          targetForceNewtons={0.45}
          tactileResolution="22-DoF MULTI-AXIS TACTILE FORCE"
          hardwareName="APOLLO 22-DoF DEXTEROUS HAND · REAL-TIME SENSING"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1492 -> 2229f / 24.6s): Cleanroom & Zero-Shot Generalization
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1492} durationInFrames={737}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_gemini_robotics_foundation.mp4')}
          startFrom={4194} // 139.8s: "And this generalization goes even further..."
          endAt={4931}
          muted // Under VO Part 2
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="FRONTIER INDUSTRIAL HORIZONS"
          headline="ZERO-SHOT GENERALIZATION: TASKS NEVER SEEN IN TRAINING"
          sourceTag="GOOGLE DEEPMIND ROBOTICS FOUNDATION"
          delay={30}
          duration={230}
          accentColor="#B91C1C"
        />

        {/* Generalization Feature Banner (Frosted Glass) */}
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 100,
            right: 100,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 60,
          }}
        >
          <div
            style={{
              background: 'rgba(10, 16, 26, 0.84)',
              backdropFilter: 'blur(30px) saturate(190%)',
              WebkitBackdropFilter: 'blur(30px) saturate(190%)',
              padding: '14px 28px',
              border: '1.5px solid rgba(255, 255, 255, 0.22)',
              borderLeft: '5px solid #FACC15',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.20)',
              maxWidth: 980,
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
                color: '#FACC15',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              "AND THIS GENERALIZATION GOES EVEN FURTHER: GENERALIZING TO TASKS NEVER TRAINED TO DO."
            </span>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
