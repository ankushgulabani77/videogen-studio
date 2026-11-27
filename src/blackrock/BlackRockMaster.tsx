import React from 'react';
import { Series } from 'remotion';
import { RapidHookMontage } from './components/RapidHookMontage';
import { Scene01_ColdOpen } from './scenes/Scene01_ColdOpen';
import { Scene02_TitleCard } from './scenes/Scene02_TitleCard';
import { Scene03_Act1Humiliation } from './scenes/Scene03_Act1Humiliation';
import { Scene04_Act2AladdinIshares } from './scenes/Scene04_Act2AladdinIshares';
import { Scene05_Act3InvisibleVote } from './scenes/Scene05_Act3InvisibleVote';
import { Scene06_Act4BacklashESG } from './scenes/Scene06_Act4BacklashESG';
import { Scene07_Act5UnanswerableQuestion } from './scenes/Scene07_Act5UnanswerableQuestion';
import { Scene08_Act6WhatComesNext } from './scenes/Scene08_Act6WhatComesNext';
import { Scene09_ClosingVerdict } from './scenes/Scene09_ClosingVerdict';

export const BlackRockMaster: React.FC = () => {
  return (
    <Series>
      {/* 00: Rapid-Fire Tick-Tick-Tick 15-Image Hook (120 frames / 4.0s) */}
      <Series.Sequence durationInFrames={120}>
        <RapidHookMontage />
      </Series.Sequence>

      {/* 01: Cold Open (1183 frames / 39.43s) */}
      <Series.Sequence durationInFrames={1183}>
        <Scene01_ColdOpen />
      </Series.Sequence>

      {/* 02: Title Card with Sub-Boom (107 frames / 3.55s) */}
      <Series.Sequence durationInFrames={107}>
        <Scene02_TitleCard />
      </Series.Sequence>

      {/* 03: Act 1 - The $100M First Boston Fall (2196 frames / 73.20s) */}
      <Series.Sequence durationInFrames={2196}>
        <Scene03_Act1Humiliation />
      </Series.Sequence>

      {/* 04: Act 2 - The Machine That Runs the World's Money (3487 frames / 116.23s) */}
      <Series.Sequence durationInFrames={3487}>
        <Scene04_Act2AladdinIshares />
      </Series.Sequence>

      {/* 05: Act 3 - The Invisible Vote (1485 frames / 49.51s) */}
      <Series.Sequence durationInFrames={1485}>
        <Scene05_Act3InvisibleVote />
      </Series.Sequence>

      {/* 06: Act 4 - The Backlash (1941 frames / 64.70s) */}
      <Series.Sequence durationInFrames={1941}>
        <Scene06_Act4BacklashESG />
      </Series.Sequence>

      {/* 07: Act 5 - The Question Nobody Can Answer (1881 frames / 62.69s) */}
      <Series.Sequence durationInFrames={1881}>
        <Scene07_Act5UnanswerableQuestion />
      </Series.Sequence>

      {/* 08: Act 6 - What Comes Next (1248 frames / 41.59s) */}
      <Series.Sequence durationInFrames={1248}>
        <Scene08_Act6WhatComesNext />
      </Series.Sequence>

      {/* 09: Closing & Verdict (1310 frames / 43.68s) */}
      <Series.Sequence durationInFrames={1310}>
        <Scene09_ClosingVerdict />
      </Series.Sequence>
    </Series>
  );
};
