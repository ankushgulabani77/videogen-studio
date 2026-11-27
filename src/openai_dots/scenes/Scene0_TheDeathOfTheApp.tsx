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
import { DotsTitleSlam } from '../components/DotsTitleSlam';
import { DotsEditorialChyron } from '../components/DotsEditorialChyron';

export const SCENE_0_DURATION = 1574; // 52.47s @ 30fps (384 + 96 + 1094)

export const Scene0_TheDeathOfTheApp: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic audio ducking for high-energy fast soundtrack:
  // 0 - 384: Cold open speech -> 0.008 (deep ducking so Sam Altman speech is crystal clear)
  // 384 - 480: Title slam impact -> 0.10
  // 480 - 1574: Narration VO -> 0.05 (subtle, low background pulse under VO)
  const musicVolume = interpolate(
    frame,
    [0, 360, 384, 420, 475, 485, 1540, 1574],
    [0.008, 0.008, 0.09, 0.10, 0.09, 0.05, 0.05, 0.05],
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
      {/* High-Energy Fast Background Score */}
      <Audio
        src={staticFile('openai_dots/audio/music_fast_part1.mp3')}
        volume={musicVolume}
      />

      {/* PART 1: Cold Open Hook (0 -> 384 frames / 12.80s) - Sam Altman Keynote Speech */}
      <Sequence from={0} durationInFrames={384}>
        <Video
          src={staticFile('openai_dots/assets/footage/altman_dots_cold_open_hook.mp4')}
          volume={0}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Audio
          src={staticFile('openai_dots/audio/unmuted_altman_cold_open_v2.mp3')}
          volume={0.65}
        />
        {/* Unmuted Evidence Badge with speech sync */}
        <UnmutedEvidenceBadge
          speaker="Sam Altman"
          role="CEO, OpenAI · DevDay 2026 Keynote"
          subtitles="Dots are remarkably capable, always-on agents built to handle really anything you can think of. They bring AI into a whole new form factor to work... and give you more time and attention so you can do the things that you care about."
          source="OPENAI DEVDAY 2026 · SAN FRANCISCO"
        />
      </Sequence>

      {/* PART 2: Title Slam (384 -> 480 frames / 3.2s) */}
      <Sequence from={384} durationInFrames={96}>
        <Video
          src={staticFile('openai_dots/assets/footage/openai_altman_intro.mp4')}
          volume={0}
          startFrom={30}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.65) contrast(1.15)',
          }}
        />
        <Sequence from={6} durationInFrames={85}>
          <DotsTitleSlam
            title="THE DEATH OF SOFTWARE"
            subtitle="HOW OPENAI 'DOTS' WILL REPLACE EVERY APP ON YOUR PHONE"
            badge="OPENAI DEVDAY 2026 · GLOBAL INVESTIGATION"
          />
        </Sequence>
      </Sequence>

      {/* PART 3: Act 0 Narration (480 -> 1574 frames / 36.48s / 1094 frames) */}
      <Sequence from={480} durationInFrames={1094}>
        {/* Cut 0A: Sam Altman on stage introducing consumer tasks (0 -> 540 frames / 18.0s) */}
        <Sequence from={0} durationInFrames={540}>
          <Video
            src={staticFile('openai_dots/assets/footage/dots_consumer_tasks_altman.mp4')}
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

        {/* Cut 0B: Iconic 'dots' title & 3D characters stage reveal (540 -> 1094 frames / 18.47s / 554 frames) */}
        <Sequence from={540} durationInFrames={554}>
          <Video
            src={staticFile('openai_dots/assets/footage/openai_dots_characters_unveil.mp4')}
            volume={0}
            startFrom={75}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.85)',
            }}
          />
        </Sequence>

        <Audio
          src={staticFile('openai_dots/audio/vo_act0_v2.mp3')}
          volume={1.0}
        />

        {/* Editorial Chyron at frame 40 of VO */}
        <Sequence from={40} durationInFrames={320}>
          <DotsEditorialChyron
            tag="KEYNOTE DECLARATION"
            headline="THE PROMPT BOX IS DEAD"
            subtext="OpenAI declares manual software apps obsolete — replaced by autonomous, always-on Dots living in your pocket."
            stat="25 YEARS"
            statLabel="APP PARADIGM ENDS"
          />
        </Sequence>
      </Sequence>
    </div>
  );
};
