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

// Claude 2026 Workspace Breakdown (Dreams Untold v2.0 Standard)
import {
  ClaudeOSAct1Master,
  ClaudeOSAct2Master,
  ClaudeOSAct3Master,
  ClaudeOSAct4Master,
  ClaudeOSAct5Master,
  ClaudeOSFullMaster,
  CLAUDE_OS_FULL_TOTAL_FRAMES,
} from './claude_os/ClaudeOSMaster';
import { ACT1_CLAUDE_TOTAL_FRAMES } from './claude_os/act1_data';
import { ACT2_CLAUDE_TOTAL_FRAMES } from './claude_os/act2_data';
import { ACT3_CLAUDE_TOTAL_FRAMES } from './claude_os/act3_data';
import { ACT4_CLAUDE_TOTAL_FRAMES } from './claude_os/act4_data';
import { ACT5_CLAUDE_TOTAL_FRAMES } from './claude_os/act5_data';

// Google Antigravity 2.0 + Gemini 4 Hydrogen Free Video Studio
import {
  AgEditorFullMaster,
  AgEditorAct1Master,
  AgEditorAct2Master,
  AgEditorAct3Master,
  AgEditorAct4Master,
  AgEditorAct5Master,
  FULL_AG_TOTAL_FRAMES,
} from './ag_editor/AgEditorMaster';
import { ACT1_AG_TOTAL_FRAMES } from './ag_editor/act1_data';
import { ACT2_AG_TOTAL_FRAMES } from './ag_editor/act2_data';
import { ACT3_AG_TOTAL_FRAMES } from './ag_editor/act3_data';
import { ACT4_AG_TOTAL_FRAMES } from './ag_editor/act4_data';
import { ACT5_AG_TOTAL_FRAMES } from './ag_editor/act5_data';

export const Root: React.FC = () => {
  return (
    <>
      {/* ========================================================
          GOOGLE ANTIGRAVITY 2.0 FREE VIDEO STUDIO (FULL + ACTS 1-5)
          ======================================================== */}
      <Composition
        id="AgEditorMaster"
        component={AgEditorFullMaster}
        durationInFrames={FULL_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgEditorAct1"
        component={AgEditorAct1Master}
        durationInFrames={ACT1_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgEditorAct2"
        component={AgEditorAct2Master}
        durationInFrames={ACT2_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgEditorAct3"
        component={AgEditorAct3Master}
        durationInFrames={ACT3_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgEditorAct4"
        component={AgEditorAct4Master}
        durationInFrames={ACT4_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgEditorAct5"
        component={AgEditorAct5Master}
        durationInFrames={ACT5_AG_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          CLAUDE 2026 WORKSPACE BREAKDOWN (COMPLETE MASTER & ACTS)
          ======================================================== */}
      <Composition
        id="ClaudeOSMaster"
        component={ClaudeOSFullMaster}
        durationInFrames={CLAUDE_OS_FULL_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeOSAct1"
        component={ClaudeOSAct1Master}
        durationInFrames={ACT1_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeOSAct2"
        component={ClaudeOSAct2Master}
        durationInFrames={ACT2_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeOSAct3"
        component={ClaudeOSAct3Master}
        durationInFrames={ACT3_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeOSAct4"
        component={ClaudeOSAct4Master}
        durationInFrames={ACT4_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeOSAct5"
        component={ClaudeOSAct5Master}
        durationInFrames={ACT5_CLAUDE_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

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
