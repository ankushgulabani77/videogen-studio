import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Native01SubagentSwarm } from './Native01SubagentSwarm';
import { Native02ScheduledCronTask } from './Native02ScheduledCronTask';
import { Native03MobileRemoteControl } from './Native03MobileRemoteControl';
import { Native04SlashCommandsGoalBtw } from './Native04SlashCommandsGoalBtw';
import { Native05SixSessionSwarmGrid } from './Native05SixSessionSwarmGrid';

export const NativeProofsRoot: React.FC = () => {
  return (
    <>
      {/* 1. Subagent Swarm (30s @ 60fps) */}
      <Composition
        id="Native01-SubagentSwarm-30s"
        component={Native01SubagentSwarm}
        durationInFrames={1800}
        fps={60}
        width={1920}
        height={1080}
      />

      {/* 2. Scheduled Cron Task (15s @ 60fps) */}
      <Composition
        id="Native02-ScheduledCronTask-15s"
        component={Native02ScheduledCronTask}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1080}
      />

      {/* 3. Mobile Remote Control (15s @ 60fps) */}
      <Composition
        id="Native03-MobileRemoteControl-15s"
        component={Native03MobileRemoteControl}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1080}
      />

      {/* 4. Slash Commands: /btw & /goal (20s @ 60fps) */}
      <Composition
        id="Native04-SlashCommandsGoalBtw-20s"
        component={Native04SlashCommandsGoalBtw}
        durationInFrames={1200}
        fps={60}
        width={1920}
        height={1080}
      />

      {/* 5. 6-Session Swarm Grid (20s @ 60fps) */}
      <Composition
        id="Native05-SixSessionSwarmGrid-20s"
        component={Native05SixSessionSwarmGrid}
        durationInFrames={1200}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(NativeProofsRoot);
