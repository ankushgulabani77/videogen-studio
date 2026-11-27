import React from 'react';
import {
  Sequence,
  Video,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { UnmutedEvidenceBadge } from '../components/UnmutedEvidenceBadge';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_6_DURATION = 3145; // 104.83s @ 30fps (1278 + 960 + 907)

export const Scene6_BeyondTheScreen: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic audio ducking for high-energy fast soundtrack:
  // 0 - 1278: VO Part 1 -> music at 0.05
  // 1278 - 2238: Unmuted Lavender Robot Duck Demo (960 frames / 32.0s) -> music ducked to 0.008 (speech cuts through)
  // 2238 - 3145: VO Part 2 -> music at 0.05
  const musicVolume = interpolate(
    frame,
    [0, 1256, 1278, 2218, 2238, 3115, 3145],
    [0.05, 0.05, 0.008, 0.008, 0.05, 0.05, 0.05],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#060C1A',
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* High-Energy Fast Background Score - Continues seamlessly from Scene 5 */}
      <Audio
        src={staticFile('openai_dots/audio/music_fast_part3.mp3')}
        volume={musicVolume}
        startFrom={1838}
      />

      {/* PART 1: VO Part 1 - Spatial Codex & Cloud CLI (0 -> 1278 frames / 42.60s) */}
      <Sequence from={0} durationInFrames={1278}>
        {/* Cut 6A-1: 3D World Gen from Photos (0 -> 700 frames / 23.33s) */}
        <Sequence from={0} durationInFrames={700}>
          <Video
            src={staticFile('openai_dots/assets/footage/codex_cloud_3d_world.mp4')}
            volume={0}
            startFrom={0}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.85)',
            }}
          />
        </Sequence>

        {/* Cut 6A-2: Codex CLI Realtime Coding (700 -> 1278 frames / 578 frames / 19.27s) */}
        <Sequence from={700} durationInFrames={578}>
          <Video
            src={staticFile('openai_dots/assets/footage/codex_cli_realtime_coding.mp4')}
            volume={0}
            startFrom={0}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.85)',
            }}
          />
        </Sequence>

        <Audio
          src={staticFile('openai_dots/audio/vo_act6_part1_v2.mp3')}
          volume={1.0}
        />

        <Sequence from={150} durationInFrames={320}>
          <DotsEditorialChyron
            tag="SPATIAL PHOTOGRAPHY"
            headline="3D WORLDS FROM PHONE PHOTOS"
            subtext="Your smartphone camera takes 3 ordinary snapshots, and AI turns them into an interactive, explorable 3D simulation."
            stat="3 PHOTOS"
            statLabel="INTO 3D WORLD"
          />
        </Sequence>
      </Sequence>

      {/* PART 2: Unmuted Lavender Robot Duck Demo (1278 -> 2238 frames / 960 frames / 32.00s) */}
      <Sequence from={1278} durationInFrames={960}>
        <Video
          src={staticFile('openai_dots/assets/footage/codex_robotics_lavender_duck.mp4')}
          volume={0}
          startFrom={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/unmuted_lavender_robot_duck.mp3')}
          volume={0.65}
        />
        <UnmutedEvidenceBadge
          speaker="OpenAI Robotics & Codex Team"
          role="LIVE EMBODIED AI DEMO · DEV DAY 2026"
          subtitles="Our friends at HuggingFace kindly loaned us an early preview of their new programmable robot Microduck, and that one's name is Lavender. Now last night I asked Codex to wire everything up here, so let's take a look if we can connect to it. Look at the audience and make a cool drawing. All right, you're in this picture. Let's see what happens. Hey Lavender, can you quack if you can hear me?"
          source="PHYSICAL HARDWARE EMBODIMENT BENCHMARK"
        />
      </Sequence>

      {/* PART 3: VO Part 2 - Lavender Robot Crowd Sketch (2238 -> 3145 frames / 30.23s / 907 frames) */}
      <Sequence from={2238} durationInFrames={907}>
        <Video
          src={staticFile('openai_dots/assets/footage/lavender_robot_crowd_sketch.mp4')}
          volume={0}
          startFrom={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.85)',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/vo_act6_part2_v2.mp3')}
          volume={1.0}
        />
        <Sequence from={100} durationInFrames={320}>
          <DotsEditorialChyron
            tag="PHYSICAL ACTUATION"
            headline="AI BREAKS INTO PHYSICAL MATTER"
            subtext="Codex routes visual reasoning straight to physical servo motors, sketching crowd portraits in real time."
            stat="100% EMBODIED"
            statLabel="PHYSICAL ROBOTICS"
          />
        </Sequence>
      </Sequence>
    </div>
  );
};

