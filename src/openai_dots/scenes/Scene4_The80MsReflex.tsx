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
import { LatencyComparisonGraphic } from '../components/LatencyComparisonGraphic';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_4_DURATION = 2496; // 83.20s @ 30fps (1056 + 600 + 840)

export const Scene4_The80MsReflex: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic audio ducking for high-energy fast soundtrack:
  // 0 - 1056: VO Part 1 -> music at 0.05
  // 1056 - 1656: Unmuted Decisions API Demo (600 frames) -> music ducked to 0.008 (speech cuts through)
  // 1656 - 2496: VO Part 2 -> music at 0.05
  const musicVolume = interpolate(
    frame,
    [0, 1038, 1056, 1638, 1656, 2465, 2496],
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
      {/* High-Energy Fast Background Score - Continues seamlessly from Scene 3 */}
      <Audio
        src={staticFile('openai_dots/audio/music_fast_part2.mp3')}
        volume={musicVolume}
        startFrom={1347}
      />

      {/* PART 1: Google Flights Decisions API Real-Time Test (0 -> 1056 frames / 35.20s) */}
      <Sequence from={0} durationInFrames={1056}>
        {/* Cut 4A-1: Sam Altman on stage introducing computer latency bottleneck (0 -> 180 frames) */}
        <Sequence from={0} durationInFrames={180}>
          <Video
            src={staticFile('openai_dots/assets/footage/altman_dots_hook_unmute.mp4')}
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

        {/* Cut 4A-2: Google Flights live telemetry search (180 -> 1056 frames / 876 frames) */}
        <Sequence from={180} durationInFrames={876}>
          <Video
            src={staticFile('openai_dots/assets/footage/luna_reflex_speed_telemetry.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act5_part1_v2.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* PART 2: Unmuted Stage Demo - Decisions API & Luna Speed (1056 -> 1656 frames / 20.00s) */}
      <Sequence from={1056} durationInFrames={600}>
        <Video
          src={staticFile('openai_dots/assets/footage/decisions_api_luna_speed.mp4')}
          volume={0}
          startFrom={18} // Starts cleanly at 0.60s
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/unmuted_luna_speed_demo_v2.mp3')}
          volume={0.65}
        />
        <UnmutedEvidenceBadge
          speaker="Sam Altman"
          role="CEO, OPENAI · DECISIONS API & LUNA SPEED"
          subtitles="The Decisions API lets the model respond in a fraction of a second... it's so fast. You can see here using a computer and how quickly it's moving through these steps, this is not sped up! This works by giving our Luna model a predefined set of options to choose from: like routing a request, classifying an image, or deciding what the agent should do next."
          source="LIVE BROWSER AUTOMATION BENCHMARK"
        />
      </Sequence>

      {/* PART 3: VO Part 2 & Astra Browser Game Controller (1656 -> 2496 frames / 28.00s / 840 frames) */}
      <Sequence from={1656} durationInFrames={840}>
        <Video
          src={staticFile('openai_dots/assets/footage/astra_browser_controller_live.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act5_part2_v2.mp3')}
          volume={1.0}
        />

        {/* Motion Graphic: Latency Comparison Graphic (64 -> 424 frames / 12.0s) */}
        <Sequence from={64} durationInFrames={360}>
          <LatencyComparisonGraphic />
        </Sequence>

        {/* Editorial Chyron: 80ms Reflex (444 -> 764 frames / 10.7s) */}
        <Sequence from={444} durationInFrames={320}>
          <DotsEditorialChyron
            tag="SUB-100MS AUTONOMOUS REFLEX"
            headline="THE 80MS COMPUTER OPERATOR"
            subtext="Luna executes DOM clicks and API routes in 80ms — matching biological human reflex."
            stat="80 MS"
            statLabel="DECISION LATENCY"
          />
        </Sequence>
      </Sequence>
    </div>
  );
};
