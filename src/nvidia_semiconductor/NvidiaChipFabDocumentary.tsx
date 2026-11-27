import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { Act1DemoBlitz } from './scenes/Act1DemoBlitz';
import { Act2AtomicSimulation } from './scenes/Act2AtomicSimulation';
import { Act3OpticalLithography } from './scenes/Act3OpticalLithography';
import { Act4AutonomousCleanroom } from './scenes/Act4AutonomousCleanroom';
import { Act5IndustryVerdict } from './scenes/Act5IndustryVerdict';
import { MasterDocumentaryEndCard } from './components/MasterDocumentaryEndCard';

// Exact Act Durations (measured via ffprobe @ 30fps, tightly aligned to voiceover completion)
export const ACT1_FRAMES = 2460; // 82.00s (VO ends at 81.71s, +0.29s breath)
export const ACT2_FRAMES = 2335; // 77.83s (VO ends at 77.45s, +0.38s breath — pause at 2:47 completely eliminated)
export const ACT3_FRAMES = 2480; // 82.67s (VO ends at 82.18s, +0.49s breath)
export const ACT4_FRAMES = 2285; // 76.17s (VO ends at 75.65s, +0.52s breath)
export const ACT5_FRAMES = 2335; // 77.83s (VO ends at 77.23s, +0.60s breath)
export const OUTRO_FRAMES = 150; // 5.00s

export const TOTAL_DOCUMENTARY_FRAMES =
  ACT1_FRAMES + ACT2_FRAMES + ACT3_FRAMES + ACT4_FRAMES + ACT5_FRAMES + OUTRO_FRAMES; // 12,045 frames (~6:41.5 min)

export const NvidiaChipFabDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Dynamic Scene Offsets
  const act1Offset = 0;
  const act2Offset = act1Offset + ACT1_FRAMES;
  const act3Offset = act2Offset + ACT2_FRAMES;
  const act4Offset = act3Offset + ACT3_FRAMES;
  const act5Offset = act4Offset + ACT4_FRAMES;
  const outroOffset = act5Offset + ACT5_FRAMES;

  // Rule 11: Dynamic Soundtrack Crossfade Architecture (120-frame crossfades)
  const music1End = act3Offset;
  const music2End = act5Offset;

  const music1Duration = music1End;
  const music2Start = music1End - 120;
  const music2Duration = music2End - music2Start;
  const music3Start = music2End - 120;
  const music3Duration = TOTAL_DOCUMENTARY_FRAMES - music3Start;

  // Music 1 Volume Envelope (ducked to 0.05 during Jensen unmuted hook, swells to 0.12 for narration)
  const music1Vol = interpolate(
    frame,
    [0, 20, 225, 255, music1End - 120, music1End],
    [0, 0.05, 0.05, 0.12, 0.12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Music 2 Volume Envelope
  const music2Vol = interpolate(
    frame,
    [music2Start, music2Start + 120, music2End - 120, music2End],
    [0, 0.12, 0.12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Music 3 Volume Envelope (swells up slightly in outro)
  const music3Vol = interpolate(
    frame,
    [music3Start, music3Start + 120, outroOffset, outroOffset + 60, TOTAL_DOCUMENTARY_FRAMES - 30, TOTAL_DOCUMENTARY_FRAMES],
    [0, 0.12, 0.12, 0.22, 0.22, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#020617',
      }}
    >
      {/* =========================================================================
          DYNAMIC SOUNDTRACK SYSTEM (ORIGINAL CHANNEL MUSIC WITH 120F CROSSFADES)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={music1Duration}>
        <Audio
          src={staticFile('nvidia_semiconductor/assets/audio/music_part1.mp3')}
          volume={music1Vol}
        />
      </Sequence>

      <Sequence from={music2Start} durationInFrames={music2Duration}>
        <Audio
          src={staticFile('nvidia_semiconductor/assets/audio/music_part2.mp3')}
          volume={music2Vol}
        />
      </Sequence>

      <Sequence from={music3Start} durationInFrames={music3Duration}>
        <Audio
          src={staticFile('nvidia_semiconductor/assets/audio/music_part3.mp3')}
          volume={music3Vol}
        />
      </Sequence>

      {/* =========================================================================
          5-ACT NARRATIVE TIMELINE (SCRIPT 2 — MKBHD LIVE DEMO BLITZ)
         ========================================================================= */}

      {/* Act 1: The 4-Demo Cold Blitz */}
      <Sequence from={act1Offset} durationInFrames={ACT1_FRAMES}>
        <Act1DemoBlitz durationInFrames={ACT1_FRAMES} />
      </Sequence>

      {/* Act 2: Sub-Nanometer Atomic Simulation & cuPotential */}
      <Sequence from={act2Offset} durationInFrames={ACT2_FRAMES}>
        <Act2AtomicSimulation durationInFrames={ACT2_FRAMES} />
      </Sequence>

      {/* Act 3: 40X Optical Lithography Leap & cuLitho */}
      <Sequence from={act3Offset} durationInFrames={ACT3_FRAMES}>
        <Act3OpticalLithography durationInFrames={ACT3_FRAMES} />
      </Sequence>

      {/* Act 4: Omniverse Digital Twins & 96% Cosmos Vision AI */}
      <Sequence from={act4Offset} durationInFrames={ACT4_FRAMES}>
        <Act4AutonomousCleanroom durationInFrames={ACT4_FRAMES} />
      </Sequence>

      {/* Act 5: Industry Benchmark Faceoff & Final Buying Verdict */}
      <Sequence from={act5Offset} durationInFrames={ACT5_FRAMES}>
        <Act5IndustryVerdict durationInFrames={ACT5_FRAMES} />
      </Sequence>

      {/* Broadcast Outro End Card */}
      <Sequence from={outroOffset} durationInFrames={OUTRO_FRAMES}>
        <MasterDocumentaryEndCard durationInFrames={OUTRO_FRAMES} />
      </Sequence>
    </div>
  );
};
