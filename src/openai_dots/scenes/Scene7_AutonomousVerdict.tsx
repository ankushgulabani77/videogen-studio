import React from 'react';
import {
  Sequence,
  Video,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';
import { DotsOutroEndCard } from '../components/DotsOutroEndCard';
import { UnmutedEvidenceBadge } from '../components/UnmutedEvidenceBadge';

export const SCENE_7_DURATION = 2725; // 90.83s @ 30fps (991 + 600 + 774 + 360)

export const Scene7_AutonomousVerdict: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic audio volume:
  // 0 - 991: VO Part 1A -> music at 0.05
  // 991 - 1591: Unmuted Sam Altman Keynote Wrap (600 frames) -> music ducks to 0.008 (speech loud and clear)
  // 1591 - 2365: VO Part 1B -> music at 0.05
  // 2365 - 2725: Outro Card -> music gently rises to 0.08, fades smoothly at end
  const musicVolume = interpolate(
    frame,
    [0, 970, 991, 1571, 1591, 2335, 2365, 2680, 2725],
    [0.05, 0.05, 0.008, 0.008, 0.05, 0.05, 0.08, 0.08, 0.0],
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
      {/* High-Energy Fast Background Score - Grand Finale Triumphant Score */}
      <Audio
        src={staticFile('openai_dots/audio/music_part5_verdict.mp3')}
        volume={musicVolume}
      />

      {/* PART 1A: Agent Marketplace Ecosystem (0 -> 991 frames / 33.03s) */}
      <Sequence from={0} durationInFrames={991}>
        <Video
          src={staticFile('openai_dots/assets/footage/openai_agent_marketplace_wrap.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act7_part1a_v2.mp3')}
          volume={1.0}
        />
        <Sequence from={80} durationInFrames={320}>
          <DotsEditorialChyron
            tag="THE DEATH OF THE APP STORE"
            headline="THE END OF BUYING APPS"
            subtext="In 2008, the App Store forced humans to download software. Today, OpenAI's Marketplace lets you hire autonomous Dots instead."
            stat="MARKETPLACE"
            statLabel="GLOBAL AGENT EXCHANGE"
          />
        </Sequence>
      </Sequence>

      {/* PART 1B: UNMUTED KEYNOTE WRAP - SAM ALTMAN ON STAGE (991 -> 1591 frames / 20.00s / 600 frames) */}
      <Sequence from={991} durationInFrames={600}>
        <Video
          src={staticFile('openai_dots/assets/footage/altman_keynote_final_wrap.mp4')}
          volume={0}
          startFrom={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/unmuted_altman_keynote_final_wrap.mp3')}
          volume={0.65}
        />
        <UnmutedEvidenceBadge
          speaker="Sam Altman"
          role="CEO, OPENAI · DEVDAY 2026 KEYNOTE CONCLUSION"
          subtitles="...with AI, with Dots, Space, new models with GPT-6.1 Sol and UltraFast, the Decisions API, the Agents API, Codex in the cloud, lots of new ways to help you build a business, drive consumers to you, and a bunch of other things. It's a big day for us, and we're excited to see what you're going to do."
          source="SAN FRANCISCO · OPENAI DEVDAY 2026"
        />
      </Sequence>

      {/* PART 1C: Final Verdict Narration & Stage Wrap (1591 -> 2365 frames / 25.80s / 774 frames) */}
      <Sequence from={1591} durationInFrames={774}>
        <Video
          src={staticFile('openai_dots/assets/footage/devday_grand_finale_mosaic.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act7_part1b_v2.mp3')}
          volume={1.0}
        />
        <Sequence from={80} durationInFrames={320}>
          <DotsEditorialChyron
            tag="THE CIVILIZATION TURNING POINT"
            headline="MACHINES FINALLY ADAPT TO US"
            subtext="For 25 years, humans adapted to computers. At DevDay 2026, computers finally adapted to humans."
            stat="ERA OVER"
            statLabel="MANUAL APPS OBSOLETE"
          />
        </Sequence>
      </Sequence>

      {/* PART 2: Cinematic Outro Card & Channel Sign-Off (2365 -> 2725 frames / 12.00s / 360 frames) */}
      <Sequence from={2365} durationInFrames={360}>
        <Audio
          src={staticFile('openai_dots/audio/vo_act7_outro_v2.mp3')}
          volume={1.0}
        />
        <DotsOutroEndCard />
      </Sequence>
    </div>
  );
};
