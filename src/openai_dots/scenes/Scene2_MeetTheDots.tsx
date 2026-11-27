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

export const SCENE_2_DURATION = 2471; // 82.37s @ 30fps (693 + 786 + 992)

export const Scene2_MeetTheDots: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic audio ducking for high-energy fast soundtrack:
  // 0 - 693: VO Part 1 -> music at 0.05
  // 693 - 1479: Unmuted Live Phone Call Demo (786 frames) -> music ducked to 0.008 (speech cuts through)
  // 1479 - 2471: VO Part 2 -> music at 0.05
  const musicVolume = interpolate(
    frame,
    [0, 673, 693, 1459, 1479, 2451, 2471],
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
      {/* High-Energy Fast Background Score - TeraFab Modern Tech Groove */}
      <Audio
        src={staticFile('openai_dots/audio/music_part2_dots.mp3')}
        volume={musicVolume}
      />

      {/* PART 1: VO Part 1 - Dottie on Mobile Hardware (0 -> 693 frames / 23.11s) */}
      <Sequence from={0} durationInFrames={693}>
        <Video
          src={staticFile('openai_dots/assets/footage/dots_holly_iphone_dottie.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act2_part1_v2.mp3')}
          volume={1.0}
        />
        <Sequence from={40} durationInFrames={320}>
          <DotsEditorialChyron
            tag="THE ALWAYS-ON COMPANION"
            headline="PERSISTENT MOBILE AGENTS"
            subtext="Dots live persistently in your mobile OS, learning preferences and acting without manual prompts."
            stat="24/7"
            statLabel="ALWAYS ACTIVE"
          />
        </Sequence>
      </Sequence>

      {/* PART 2: Unmuted Live Phone Call Demo (693 -> 1479 frames / 26.20s / 786 frames) */}
      <Sequence from={693} durationInFrames={786}>
        <Video
          src={staticFile('openai_dots/assets/footage/dots_voice_call_demo.mp4')}
          volume={0}
          startFrom={348} // Starts cleanly at 11.60s ("Good morning Holly...")
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/unmuted_phone_call_demo_v2.mp3')}
          volume={0.65}
        />
        <UnmutedEvidenceBadge
          speaker="Holly & Autonomous Dot"
          role="LIVE TELEPHONE PROTOCOL · OPENAI KEYNOTE"
          subtitles="Good morning, Holly. Nice to hear from you... Can you catch me up on user testing from last night? Checking that now... Do you want to drop an FAQ into the page? Sure, I'll take care of that."
          source="REAL-TIME TELEPHONE AUDIO · ZERO NOTICEABLE LATENCY"
        />
      </Sequence>

      {/* PART 3: VO Part 2 - Specialist Dots & Post-Call Action (1479 -> 2471 frames / 33.07s / 992 frames) */}
      <Sequence from={1479} durationInFrames={992}>
        <Video
          src={staticFile('openai_dots/assets/footage/specialist_dots_delegation.mp4')}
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
          src={staticFile('openai_dots/audio/vo_act2_part2_v2.mp3')}
          volume={1.0}
        />
        <Sequence from={40} durationInFrames={320}>
          <DotsEditorialChyron
            tag="SPECIALIST AGENT SWARM"
            headline="CONCURRENT DOMAIN DELEGATION"
            subtext="Lead Dots spin off domain-specific sub-agents to handle customer support, accounting, and compliance in parallel."
            stat="100% LIVE"
            statLabel="CONCURRENT EXECUTION"
          />
        </Sequence>
      </Sequence>
    </div>
  );
};
