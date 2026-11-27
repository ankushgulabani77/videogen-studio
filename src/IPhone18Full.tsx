import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { IPhone18Scene1 } from './IPhone18Scene1';
import { IPhone18Scene2 } from './IPhone18Scene2';
import { IPhone18Scene3 } from './IPhone18Scene3';

// ─── FULL 60-SECOND iPHONE 18 VIDEO ──────────────────────────────────────────
// Scene 1: frames   0 – 600  (0s  – 20s) — Hook, Design, Chip
// Scene 2: frames 600 – 1200 (20s – 40s) — Camera, Benchmarks, Battery
// Scene 3: frames 1200 – 1800 (40s – 60s) — Price, Verdict, CTA

export const IPhone18Full: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000', fontFamily: 'sans-serif' }}>
      <Sequence from={0} durationInFrames={600}>
        <IPhone18Scene1 />
      </Sequence>
      <Sequence from={600} durationInFrames={600}>
        <IPhone18Scene2 />
      </Sequence>
      <Sequence from={1200} durationInFrames={600}>
        <IPhone18Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};
