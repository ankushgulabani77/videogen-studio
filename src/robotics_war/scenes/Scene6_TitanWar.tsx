import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';

export const SCENE_6_DURATION = 2408; // 80.3s

export const Scene6_TitanWar: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle music ducking: ducks to 0.012 during unmuted clip (582 -> 1001f)
  const musicVol = interpolate(
    frame,
    [552, 582, 1001, 1031],
    [0.03, 0.012, 0.012, 0.03],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Titan Clash BGM + VO Part 1 + Unmuted Elon + VO Part 2
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_pm_exit.mp3')} volume={musicVol} />

      {/* VO Part 1 (30 -> 582f) */}
      <Sequence from={30} durationInFrames={552}>
        <Audio src={staticFile('robotics_war/audio/vo_act6_part1.mp3')} volume={1.0} />
      </Sequence>

      {/* Unmuted Elon Musk $25T Claim (582 -> 1001f / 13.97s / 419 frames) */}
      <Sequence from={582} durationInFrames={419}>
        <Audio
          src={staticFile('robotics_war/assets/footage/elon_musk_optimus_25_trillion.mp4')}
          startFrom={486} // 16.20s: Starts cleanly at "I think everyone in the world..."
          endAt={905}   // 30.17s: Ends cleanly on "...making stuff."
          volume={(f) =>
            interpolate(f, [0, 15, 404, 419], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* VO Part 2 (1001 -> 2377f) */}
      <Sequence from={1001} durationInFrames={1376}>
        <Audio src={staticFile('robotics_war/audio/vo_act6_part2.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 582f / 19.4s): Elon Musk Presenting Optimus Valuation
          Tesla Shareholder meeting presentation
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={582}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_we_robot_entrance_and_dance.mp4')}
          startFrom={0}
          endAt={582}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <FrontierEditorialChyron
          category="THE $25 TRILLION THESIS"
          headline="ELON MUSK: OPTIMUS WILL EXCEED 20 BILLION UNITS GLOBALLY"
          sourceTag="TESLA ANNUAL SHAREHOLDER MEETING"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (582 -> 1001f / 14.0s): UNMUTED ELON MUSK SPEECH
          Clean start at 16.2s (486) to 30.17s (905) ending cleanly on "making stuff."
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={582} durationInFrames={419}>
        <Video
          src={staticFile('robotics_war/assets/footage/elon_musk_optimus_25_trillion.mp4')}
          startFrom={486} // 16.20s
          endAt={905}     // 30.17s
          muted // audio handled above
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.22)',
            transformOrigin: 'center 35%',
          }}
        />
        <RoboticsUnmutedBadge
          speaker="ELON MUSK"
          role="TESLA ANNUAL SHAREHOLDER MEETING · AUSTIN GIGAFACTORY"
          source="TESLA SHAREHOLDER BROADCAST"
          quote="EVERYONE IN THE WORLD IS GOING TO WANT ONE... AND ROBOTS IN INDUSTRY MAKING STUFF"
          delay={10}
          duration={399}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="ELON MUSK · CEO, TESLA"
          text='"I think everyone in the world is going to want one, like literally everyone. And then there will be, obviously, robots in industry, making stuff."'
          duration={419}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1001 -> 1629f / 20.9s): Boston Dynamics Atlas Automotive Parts
          Atlas autonomously sorting automotive engine components
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1001} durationInFrames={628}>
        <Video
          src={staticFile('robotics_war/assets/footage/atlas_automotive_parts_sorting.mp4')}
          startFrom={60}
          endAt={688}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE STRATEGIC DICHOTOMY"
          headline="CLOSED VERTICAL INTEGRATION VS OPEN FRONTIER FOUNDATION"
          sourceTag="COMMERCIAL DEPLOYMENT BENCHMARK"
          delay={30}
          duration={220}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1629 -> 2408f / 26.0s): Factory Floor Humanoid Automation
          Authentic Tesla Optimus Gen 2 navigating live factory floor autonomously
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1629} durationInFrames={779}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_optimus_factory_navigation.mp4')}
          startFrom={60}
          endAt={839}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="AUTONOMOUS GIGAFACTORY FLEET"
          headline="TESLA OPTIMUS GEN 2: FACTORY NAVIGATION & INDUSTRIAL SCALING"
          sourceTag="TESLA FREMONT AUTOMATED ASSEMBLY LINE"
          delay={30}
          duration={230}
          accentColor="#B91C1C"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
