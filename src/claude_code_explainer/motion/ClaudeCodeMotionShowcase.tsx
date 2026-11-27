import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { ParallaxToolOrbit } from './ParallaxToolOrbit';
import { TactileMacWindow } from './TactileMacWindow';
import { CinematicTerminal3D } from './CinematicTerminal3D';
import { InteractiveCursorRig } from './InteractiveCursorRig';

export const CLAUDE_CODE_SHOWCASE_DURATION = 720; // 24s @ 30fps

export const ClaudeCodeMotionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070A10' }}>
      {/* SCENE 1: PARALLAX TOOL ORBIT (0 - 180f / 0 - 6s) */}
      <Sequence from={0} durationInFrames={180}>
        <ParallaxToolOrbit
          heroTitle="CLAUDE CODE"
          heroSubtitle="100+ AI Tools Tested. Only 1 Replaces Them All."
        />
      </Sequence>

      {/* SCENE 2: TACTILE MACOS WINDOW (180 - 360f / 6 - 12s) */}
      <Sequence from={180} durationInFrames={180}>
        <TactileMacWindow
          title="CLAUDE CODE // MASTER CURRICULUM"
          activeItem="Claude Code — Autonomous Terminal Agent"
        />
      </Sequence>

      {/* SCENE 3: CINEMATIC 3D TERMINAL (360 - 540f / 12 - 18s) */}
      <Sequence from={360} durationInFrames={180}>
        <CinematicTerminal3D
          command='claude "build an executive financial dashboard from these CSVs"'
          cwd="~/projects/enterprise-ai-os (main*)"
        />
      </Sequence>

      {/* SCENE 4: INTERACTIVE CURSOR RIG (540 - 720f / 18 - 24s) */}
      <Sequence from={540} durationInFrames={180}>
        <InteractiveCursorRig
          workflowTitle="Google Docs AI Extension // Live Generation"
          buttonLabel="Execute Claude Action"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
