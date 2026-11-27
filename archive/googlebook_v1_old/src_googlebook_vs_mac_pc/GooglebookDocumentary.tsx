import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { Act1HookScene } from './scenes/Act1HookScene';
import { Act2KernelScene } from './scenes/Act2KernelScene';
import { Act3MacBookAirScene } from './scenes/Act3MacBookAirScene';
import { Act4AndroidParadoxScene } from './scenes/Act4AndroidParadoxScene';
import { Act5AgentFutureScene } from './scenes/Act5AgentFutureScene';

export const DURATION_FRAMES = 15160; // 8 minutes 25.3 seconds @ 30fps

export const GooglebookDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Volume calculations for Music 1 (Frames 0 to 5200)
  const getMusic1Volume = () => {
    // Unmuted soundbite: Google I/O stage reveal at frames 312 to 777
    if (frame >= 300 && frame <= 790) {
      return interpolate(frame, [300, 312, 777, 790], [0.15, 0.05, 0.05, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Fade out crossfade: frames 5080 to 5200
    if (frame >= 5080) {
      return interpolate(frame, [5080, 5200], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  // Volume calculations for Music 2 (Frames 5080 to 10200)
  const getMusic2Volume = () => {
    // Fade in: frames 5080 to 5140
    if (frame < 5140) {
      return interpolate(frame, [5080, 5140], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Fade out: frames 10080 to 10200
    if (frame >= 10080) {
      return interpolate(frame, [10080, 10200], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  // Volume calculations for Music 3 (Frames 10080 to 15160)
  const getMusic3Volume = () => {
    // Fade in: frames 10080 to 10140
    if (frame < 10140) {
      return interpolate(frame, [10080, 10140], [0, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    // Outro fade to pure silence: frames 15040 to 15160
    if (frame >= 15040) {
      return interpolate(frame, [15040, 15160], [0.15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
    return 0.15;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* ================= NARRATIVE SCENES ================= */}

      {/* ACT 1: The Threat No One Saw Coming (Hardware Reveal & Google Keynote Hook) */}
      <Sequence from={0} durationInFrames={3152}>
        <Act1HookScene />
      </Sequence>

      {/* ACT 2: The Kernel Coup: Why Windows Is Terrified */}
      <Sequence from={3152} durationInFrames={2688}>
        <Act2KernelScene />
      </Sequence>

      {/* ACT 3: The MacBook Air Benchmark: The $999 Clash (<20% Mac Share) */}
      <Sequence from={5840} durationInFrames={2799}>
        <Act3MacBookAirScene />
      </Sequence>

      {/* ACT 4: The Android Paradox & The Creative Wall */}
      <Sequence from={8639} durationInFrames={3076}>
        <Act4AndroidParadoxScene />
      </Sequence>

      {/* ACT 5: The Autonomous Agent Future: The Final Verdict */}
      <Sequence from={11715} durationInFrames={3445}>
        <Act5AgentFutureScene />
      </Sequence>

      {/* ================= 3-PART MASTER SOUNDTRACK ================= */}

      {/* Music Part 1: Act 1 & Act 2 Opening */}
      <Sequence from={0} durationInFrames={5200}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_1.mp3')}
          volume={getMusic1Volume()}
        />
      </Sequence>

      {/* Music Part 2: Act 2 & Act 3 MacBook Clash */}
      <Sequence from={5080} durationInFrames={5120}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_2.mp3')}
          volume={getMusic2Volume()}
        />
      </Sequence>

      {/* Music Part 3: Act 4 & Act 5 Climax & Outro */}
      <Sequence from={10080} durationInFrames={5080}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/music_part_3.mp3')}
          volume={getMusic3Volume()}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
