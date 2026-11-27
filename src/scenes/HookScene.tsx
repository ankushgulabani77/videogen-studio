import { makeScene2D, View2D, Txt, Video, Rect, Img } from '@revideo/2d';
import { BulbGlow } from '../animations/BulbGlow';
import { SynapseRewire } from '../animations/SynapseRewire';
import { CounterAnim } from '../animations/CounterAnim';
import { ScaleReveal } from '../animations/ScaleReveal';
import { SplitCompare } from '../animations/SplitCompare';
import { useScene } from 'revideo/core';

export function HookScene() {
  return makeScene2D(function* (view) {
    const { getCurrentTime } = useScene();
    
    // 0-3s: Bulb turns on, 20W badge
    yield* view.add(
      <View2D>
        <Video src="/assets/video/hook_00_video_001.mp4" play={true} width={1920} height={1080} />
        <BulbGlow startTime={0} duration={3000} />
      </View2D>
    );
    
    yield* view.waitFor(3);
    
    // 3-7s: Synapse rewire animation
    yield* view.add(
      <SynapseRewire startTime={0} duration={4000} />
    );
    
    yield* view.waitFor(4);
    
    // 7-11s: GPT-4 training counter
    yield* view.add(
      <View2D>
        <Video src="/assets/video/hook_02_video_002.mp4" play={true} width={1920} height={1080} />
        <CounterAnim
          end={50000000000}
          duration={4000}
          suffix=" GWh"
          fontSize={80}
          startTime={0}
        />
      </View2D>
    );
    
    yield* view.waitFor(4);
    
    // 11-14s: 2Mx counter + STILL HALLUCINATES
    yield* view.add(
      <ScaleReveal
        scaleText="2,000,000×"
        alertText="STILL HALLUCINATES"
        duration={3000}
        startTime={0}
      />
    );
    
    yield* view.waitFor(3);
    
    // 14-17s: Split compare - hand vs GPU
    yield* view.add(
      <SplitCompare
        leftAsset="/assets/video/hook_04_video_003.mp4"
        rightAsset="/assets/video/hook_04_video_004.mp4"
        leftLabel="CONTINUOUS LEARNING"
        rightLabel="FROZEN WEIGHTS"
        leftColor="#10B981"
        rightColor="#E11D48"
        startTime={0}
        duration={4000}
      />
    );
  );
}