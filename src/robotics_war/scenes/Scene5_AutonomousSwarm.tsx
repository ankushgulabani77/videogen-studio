import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';

export const SCENE_5_DURATION = 2459; // 82.0s

export const Scene5_AutonomousSwarm: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle music ducking: ducks to 0.012 during unmuted clip (651 -> 1041f)
  const musicVol = interpolate(
    frame,
    [621, 651, 1041, 1071],
    [0.03, 0.012, 0.012, 0.03],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Calculated Risk BGM + VO Part 1 + Unmuted Dialogue + VO Part 2
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_calculated_risk.mp3')} volume={musicVol} />

      {/* VO Part 1 (30 -> 651f) */}
      <Sequence from={30} durationInFrames={621}>
        <Audio src={staticFile('robotics_war/audio/vo_act5_part1.mp3')} volume={1.0} />
      </Sequence>

      {/* Unmuted Multi-Robot Spoken Collaboration (651 -> 1041f / 13.0s / 390 frames) */}
      <Sequence from={651} durationInFrames={390}>
        <Audio
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={4185} // 139.50s: Starts cleanly on Stuart Bowers: "Each of these two robots..."
          endAt={4575}   // 152.50s: Finishes cleanly on "...duo, keep going."
          volume={(f) =>
            interpolate(f, [0, 15, 375, 390], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* VO Part 2 (1041 -> 2380f) */}
      <Sequence from={1041} durationInFrames={1339}>
        <Audio src={staticFile('robotics_war/audio/vo_act5_part2.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 651f / 21.7s): Apollo & Duo Setup
          Apollo holding parts tray, standing next to Duo dual-arm workstation
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={651}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_multi_robot_collaboration.mp4')}
          startFrom={0}
          endAt={651}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="MULTI-AGENT ROBOTIC SWARMS"
          headline="APOLLO + DUO: TWO EMBODIMENTS · ONE SHARED COGNITIVE STACK"
          sourceTag="GOOGLE DEEPMIND SWARM COLLABORATION"
          delay={30}
          duration={220}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (651 -> 1041f / 13.0s): UNMUTED ROBOT SWARM REASONING
          Stuart Bowers: "Each of these two robots is running that same stack..."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={651} durationInFrames={390}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_overview_whole_body.mp4')}
          startFrom={4185} // 139.50s: Clean start
          endAt={4575}     // 152.50s: Clean finish
          muted // audio handled above
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <RoboticsUnmutedBadge
          speaker="STUART BOWERS"
          role="VP OF ENGINEERING, GOOGLE DEEPMIND ROBOTICS"
          source="GOOGLE DEEPMIND SWARM DEMONSTRATION"
          quote="EACH ROBOT RUNS THAT SAME STACK... ORCHESTRATING THROUGH REASON"
          delay={10}
          duration={370}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="STUART BOWERS · VP OF ENGINEERING, GOOGLE DEEPMIND"
          text={`"Each of these two robots is running that same stack, showing their own individual thinking, and they're actually orchestrating through reason. Awesome precision duo, keep going."`}
          duration={390}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1041 -> 1776f / 24.5s): Workshop Coordinated Handoff
          Dual robots operating simultaneously, kitting components
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1041} durationInFrames={735}>
        <Video
          src={staticFile('robotics_war/assets/footage/deepmind_gemini_aloha2_widescreen.mp4')}
          startFrom={60}
          endAt={795}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="DECENTRALIZED ARCHITECTURE"
          headline="ZERO CENTRAL MAINFRAME: EACH ROBOT EXECUTES ITS OWN REASONING"
          sourceTag="MULTI-AGENT PHYSICAL EMBODIMENT"
          delay={30}
          duration={220}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1776 -> 2459f / 22.8s): Autonomous Factory Navigation
          Tesla Optimus navigating complex factory floor without human supervision
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1776} durationInFrames={683}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_optimus_gen2_official.mp4')}
          startFrom={1200}
          endAt={1883}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="FACTORY EMBODIMENT"
          headline="GIGAFACTORY NAVIGATION: SUB-CENTIMETER FLEET DISPATCH"
          sourceTag="TESLA AUTONOMOUS ROBOTICS DIVISION"
          delay={30}
          duration={230}
          accentColor="#B91C1C"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
