import React from 'react';
import { AbsoluteFill, Audio, Sequence, Video, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';
import { RoboticsUnmutedBadge } from '../components/RoboticsUnmutedBadge';
import { EditorialSubtitleDock } from '../components/EditorialSubtitleDock';

export const SCENE_1_DURATION = 2940; // 98.0s

export const Scene1_IndustrialBottleneck: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle documentary music mixing: ducks to 0.012 during unmuted clip (1800 -> 2334f)
  const musicVol = interpolate(
    frame,
    [1770, 1800, 2334, 2364],
    [0.03, 0.012, 0.012, 0.03],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: VO + Architecture Music + Unmuted Video
          ───────────────────────────────────────────────────────────── */}
      <Audio src={staticFile('robotics_war/audio/music_unseen_ledger.mp3')} volume={musicVol} />
      
      {/* VO Part 1 (30 -> 1800f) */}
      <Sequence from={30} durationInFrames={1770}>
        <Audio src={staticFile('robotics_war/audio/vo_act1.mp3')} startFrom={0} endAt={1770} volume={1.0} />
      </Sequence>

      {/* Unmuted Investigation Speech (1800 -> 2334f / 17.8s / 534 frames) */}
      <Sequence from={1800} durationInFrames={534}>
        <Audio
          src={staticFile('robotics_war/assets/footage/bloomberg_tesla_teleoperation_investigation.mp4')}
          startFrom={1146} // 38.2s: Clean sentence start ("And as you say, Ed...")
          endAt={1680}   // 56.0s: Clean finish ("...purpose of this whole thing.")
          volume={(f) =>
            interpolate(f, [0, 15, 519, 534], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* VO Part 2 (2334 -> 2940f / 606 frames) */}
      <Sequence from={2334} durationInFrames={606}>
        <Audio src={staticFile('robotics_war/audio/vo_act1.mp3')} startFrom={1770} endAt={2376} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 600f / 20s): Bloomberg Robot Soccer Failure
          Robot awkwardly kicks, loses balance, falls face-first on grass
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/bloomberg_humanoid_hype_vs_reality.mp4')}
          startFrom={2550} // 85s (soccer pitch)
          endAt={3150}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE ENGINEERING PARADOX"
          headline="MORAVEC'S PARADOX: CHESS WAS EASY · A DROPPED BOLT WAS IMPOSSIBLE"
          sourceTag="HANS MORAVEC COMPUTATIONAL ROBOTICS"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (600 -> 1200f / 20s): Apptronik Apollo Commercial Reveal
          Gross industrial handling payloads
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={600} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/apptronik_apollo_official_reveal.mp4')}
          startFrom={900}
          endAt={1500}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="INDUSTRIAL HERITAGE"
          headline="TRADITIONAL FACTORY ARMS: BLIND · REPETITIVE · CAGED IN STEEL"
          sourceTag="AUTOMOTIVE MANUFACTURING AUDIT"
          delay={30}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1200 -> 1800f / 20s): Tesla Optimus We, Robot Event
          Authentic 16:9 widescreen 1080p footage of Optimus at the We, Robot gala
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1200} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_we_robot_entrance_and_dance.mp4')}
          startFrom={100}
          endAt={700}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE HOLLYWOOD DEMONSTRATION"
          headline="TESLA 'WE, ROBOT': 30 HUMANOIDS SERVING DRINKS & DANCING"
          sourceTag="OCTOBER 2024 · WARNER BROS LOT"
          delay={30}
          duration={200}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1800 -> 2334f / 17.8s): Bloomberg Teleoperation Investigation
          UNMUTED BROADCAST CLIP: Starts cleanly at 38.2s
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1800} durationInFrames={534}>
        <Video
          src={staticFile('robotics_war/assets/footage/bloomberg_tesla_teleoperation_investigation.mp4')}
          startFrom={1146} // 38.2s: Clean start of sentence
          endAt={1680}     // 56.0s: Clean finish of sentence
          muted // audio handled in dedicated Audio sequence above
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <RoboticsUnmutedBadge
          speaker="BLOOMBERG TECHNOLOGY INVESTIGATION"
          role="OCTOBER 2024 · CYBERCAB EVENT AUDIT"
          source="BLOOMBERG TV BROADCAST"
          quote="ALTHOUGH MECHANICAL BREAKTHROUGHS EXIST, IT'S NOT CLEAR HOW FAR TESLA HAS COME ON AI"
          delay={10}
          duration={514}
          accentColor="#FACC15"
        />

        {/* Synchronized Editorial Subtitle Dock */}
        <EditorialSubtitleDock
          speakerTag="BLOOMBERG TECHNOLOGY // CYBERCAB EVENT AUDIT"
          text={`"And as you say, Ed, the fact that they were using teleoperation, essentially remote control, it really makes it clear that although there may be some mechanical breakthroughs here, it's not clear how far Tesla has really come on AI, which if you remember is the whole purpose of this whole thing."`}
          duration={534}
          accentColor="#FACC15"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 5 (2334 -> 2940f / 20.2s): The Reality Check
          Tesla Optimus Capabilities Bloomberg Investigation
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={2334} durationInFrames={606}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_optimus_capabilities_bloomberg.mp4')}
          startFrom={300}
          endAt={906}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE VERDICT"
          headline="THE HARDWARE EXISTED. THE BRAIN DID NOT."
          sourceTag="MORGAN STANLEY AUTONOMOUS AUDIT"
          delay={30}
          duration={230}
          accentColor="#B91C1C"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
