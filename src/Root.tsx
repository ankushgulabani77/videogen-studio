import React from 'react';
import { Composition } from 'remotion';

// Grand Theft Auto VI: The $2B Entertainment Gamble (November 2026)
import {
  GTA6Act1Master,
  GTA6Act2Master,
  GTA6Act3Master,
  GTA6Act4Master,
  GTA6Act5Master,
  GTA6Act6Master,
  GTA6FullMaster,
} from './gta6_master/GTA6Master';
import { ACT1_TOTAL_FRAMES as GTA6_ACT1_FRAMES } from './gta6_master/act1_data';
import { ACT2_TOTAL_FRAMES as GTA6_ACT2_FRAMES } from './gta6_master/act2_data';
import { ACT3_TOTAL_FRAMES as GTA6_ACT3_FRAMES } from './gta6_master/act3_data';
import { ACT4_TOTAL_FRAMES as GTA6_ACT4_FRAMES } from './gta6_master/act4_data';
import { ACT5_TOTAL_FRAMES as GTA6_ACT5_FRAMES } from './gta6_master/act5_data';
import { ACT6_TOTAL_FRAMES as GTA6_ACT6_FRAMES } from './gta6_master/act6_data';

export const Root: React.FC = () => {
  return (
    <>
      {/* ========================================================
          GTA VI: THE $2 BILLION GAMBLE (DREAMS UNTOLD MASTER)
          ======================================================== */}
      <Composition
        id="GTA6Act1"
        component={GTA6Act1Master}
        durationInFrames={GTA6_ACT1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Act2"
        component={GTA6Act2Master}
        durationInFrames={GTA6_ACT2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Act3"
        component={GTA6Act3Master}
        durationInFrames={GTA6_ACT3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Act4"
        component={GTA6Act4Master}
        durationInFrames={GTA6_ACT4_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Act5"
        component={GTA6Act5Master}
        durationInFrames={GTA6_ACT5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Act6"
        component={GTA6Act6Master}
        durationInFrames={GTA6_ACT6_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GTA6Master"
        component={GTA6FullMaster}
        durationInFrames={
          GTA6_ACT1_FRAMES +
          GTA6_ACT2_FRAMES +
          GTA6_ACT3_FRAMES +
          GTA6_ACT4_FRAMES +
          GTA6_ACT5_FRAMES +
          GTA6_ACT6_FRAMES
        }
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
