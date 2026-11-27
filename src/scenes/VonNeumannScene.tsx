import { makeScene2D, View2D, Txt, Video, Rect, Circle, Line } from '@revideo/2d';
import { VonNeumannBottleneck } from '../animations/VonNeumannBottleneck';
import { NeuronFusion } from '../animations/NeuronFusion';
import { useScene } from 'revideo/core';

export function VonNeumannScene() {
  return makeScene2D(function* (view) {
    // 26-29s: Silicon wall, von Neumann bottleneck
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act2_04_video_016.mp4" play={true} width={1920} height={1080} />
        <VonNeumannBottleneck startTime={0} duration={5000} />
      </View2D>
    );
    
    yield* view.waitFor(5);
    
    // 29-32s: Biology solved this - neuron fusion
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act2_04_video_016.mp4" play={true} width={1920} height={1080} />
        <NeuronFusion startTime={0} duration={5000} />
      </View2D>
    );
  );
}