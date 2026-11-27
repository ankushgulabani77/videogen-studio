import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { IPhone18V2Scene1 } from './IPhone18V2Scene1';
import { IPhone18V2Scene2 } from './IPhone18V2Scene2';
import { IPhone18V2Scene3 } from './IPhone18V2Scene3';

// ─── FULL 60-SECOND iPHONE 18 V2 — DIRECTOR'S CUT ───────────────────────────
// Scene 1 (0–20s):  Cold Open, Design Diagram, Hero Spec Reveal
// Scene 2 (20–40s): Camera Battle, Chip Performance
// Scene 3 (40–60s): Price Slam, Verdict, Subscribe CTA

export const IPhone18V2Full: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence from={0} durationInFrames={600}>
        <IPhone18V2Scene1 />
      </Sequence>
      <Sequence from={600} durationInFrames={600}>
        <IPhone18V2Scene2 />
      </Sequence>
      <Sequence from={1200} durationInFrames={600}>
        <IPhone18V2Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};
