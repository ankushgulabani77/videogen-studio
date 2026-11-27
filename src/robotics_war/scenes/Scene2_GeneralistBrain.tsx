import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';
import { VlaArchitectureGraphic } from '../components/VlaArchitectureGraphic';

// 2583 frames = 86.1s
// Breakdown:
// 30 -> 1204f (39.1s): VO Part 1 (ER 2 reasoning overview) + Visual Cuts 1 & 2
// 1204 -> 1595f (13.0s): UNMUTED Apollo Humanoid Spoken Dialogue ("Hey Apollo... Let's get started.")
// 1595 -> 1900f (10.2s): UNMUTED Google DeepMind Lead Researcher ("The key difference in Gemini Robotics 2...")
// 1900 -> 2583f (22.8s): VO Part 2 (VLA token-to-torque) + Apollo physical packing execution
export const SCENE_2_DURATION = 2583;

export const Scene2_GeneralistBrain: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle documentary music mixing: ducks to 0.012 during both unmuted clips (1204 -> 1900f)
  const musicVol = interpolate(
    frame,
    [1174, 1204, 1900, 1930],
    [0.03, 0.012, 0.012, 0.03],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Unseen Ledger BGM + VO Part 1 + Unmuted Apollo + Unmuted Researcher + VO Part 2
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_unseen_ledger.mp3')} volume={musicVol} />

      {/* VO Part 1 (30 -> 1204f / 39.1s) */}
      <Sequence from={30} durationInFrames={1174}>
        <Audio src={staticFile('robotics_war/audio/vo_act2_part1.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          UNMUTED CLIP 1 (1204 -> 1595f / 13.0s / 391 frames):
          APOLLO HUMANOID LIVE SPOKEN REASONING
          Human: "Hey Apollo, the kids are going to do some sport today. Could you help them to pack?"
          Apollo: "I see on the calendar that Jesse has a pickleball match at 2 p.m., and Jeremy has a baseball game at 4 p.m. Let's get started."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1204} durationInFrames={391}>
        <Audio
          src={staticFile('robotics_war/assets/footage/deepmind_whole_body_control.mp4')}
          startFrom={801} // 26.70s: Human begins "Hey Apollo..."
          endAt={1192}   // 39.75s: Apollo finishes "Let's get started."
          volume={(f) =>
            interpolate(f, [0, 15, 376, 391], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          UNMUTED CLIP 2 (1595 -> 1900f / 10.2s / 305 frames):
          GOOGLE DEEPMIND LEAD RESEARCHER
          "The key difference in Gemini Robotics 2 is we aim to build a generalist robotics model..."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1595} durationInFrames={305}>
        <Audio
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={1190} // 39.67s: Clean sentence start
          endAt={1495}   // 49.83s: Clean finish
          volume={(f) =>
            interpolate(f, [0, 15, 290, 305], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* VO Part 2 (1900 -> 2583f / 22.8s) */}
      <Sequence from={1900} durationInFrames={683}>
        <Audio src={staticFile('robotics_war/audio/vo_act2_part2.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 600f / 20s): DeepMind Gemini Robotics Foundation Reveal
          Architectural breakdown of the physical AI foundation model
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_gemini_robotics_foundation.mp4')}
          startFrom={300} // 10.0s: Clean start of autonomous Gemini Robotics 2 lunchbox packing
          endAt={900}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE FOUNDATION ARCHITECTURE"
          headline="JULY 30, 2026: GEMINI ROBOTICS 2 UNVEILED"
          sourceTag="GOOGLE DEEPMIND FRONTIER LAB"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
        <VlaArchitectureGraphic
          startFrame={220}
          durationFrames={300}
          modelName="GEMINI ROBOTICS 2 · 3-TIER SYSTEM"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (600 -> 1204f / 20.1s): Apollo Reading Schedule / Tools
          Embodied reasoning analyzing spatial tasks
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={600} durationInFrames={604}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={100}
          endAt={704}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="EMBODIED REASONING (ER 2)"
          headline="BUILT ON GEMINI 3.5 FLASH: READING SCHEDULES & INVENTORY"
          sourceTag="HIGH-LEVEL SPATIAL PLANNING"
          delay={30}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1204 -> 1595f / 13.0s): UNMUTED APOLLO DIALOGUE
          Apollo speaking on camera with 3D digital twin & calendar reasoning
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1204} durationInFrames={391}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_whole_body_control.mp4')}
          startFrom={801} // 26.70s
          endAt={1192}   // 39.75s
          muted // audio handled above
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <RoboticsUnmutedBadge
          speaker="APOLLO // GEMINI ROBOTICS 2"
          role="EMBODIED NATURAL LANGUAGE REASONING"
          source="GOOGLE DEEPMIND LIVE DEMONSTRATION"
          quote="I SEE ON THE CALENDAR THAT JESSE HAS A PICKLEBALL MATCH AT 2PM AND JEREMY HAS A BASEBALL GAME"
          delay={10}
          duration={371}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="APOLLO // MULTI-MODAL EMBODIED REASONING"
          text={`"Hey Apollo, could you help pack? — I see on the calendar that Jesse has a pickleball match at 2 p.m., and Jeremy has a baseball game at 4 p.m. Let's get started."`}
          duration={391}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1595 -> 1900f / 10.2s): UNMUTED GENERALIST RESEARCHER
          "The key difference in Gemini Robotics 2 is we aim to build a generalist..."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1595} durationInFrames={305}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={1190} // 39.67s
          endAt={1495}     // 49.83s
          muted // audio handled above
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <RoboticsUnmutedBadge
          speaker="GOOGLE DEEPMIND RESEARCH LEAD"
          role="DECEMBER 2025 · GEMINI ROBOTICS 2"
          source="GOOGLE DEEPMIND FRONTIER LAB"
          quote="WE AIM TO BUILD A GENERALIST MODEL THAT ADDS VALUE ACROSS HUNDREDS OF TASKS"
          delay={10}
          duration={285}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="GOOGLE DEEPMIND RESEARCH LEAD"
          text={`"The key difference in Gemini Robotics 2 is we aim to build a generalist robotics model that is going to add a lot more value if one robot can do a lot of different tasks."`}
          duration={305}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 5 (1900 -> 2583f / 22.8s): Apollo Packing Physical Tasks
          Apollo physically walking, grabbing the baseball bat & pickleball gear
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1900} durationInFrames={683}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_whole_body_control.mp4')}
          startFrom={1200} // 40.0s: Physical manipulation and bag packing
          endAt={1883}
          muted // Under VO Part 2
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="MOTOR POLICY EXECUTION"
          headline="VLA MODEL: DIRECT TOKEN-TO-TORQUE TRANSLATION"
          sourceTag="DEEPMIND SAFETY & TECHNICAL REPORT 2026"
          delay={30}
          duration={220}
          accentColor="#B91C1C"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
