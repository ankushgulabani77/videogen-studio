import { makeScene2D, View2D, Txt, Video, Rect } from '@revideo/2d';
import { TitleStamp } from '../animations/TitleStamp';
import { NeuronFusion } from '../animations/NeuronFusion';
import { BinaryVsGraded } from '../animations/BinaryVsGraded';
import { MaterialCard } from '../animations/MaterialCard';
import { ArchitectureScene } from '../animations/ArchitectureScene';
import { useScene } from 'revideo/core';

export function NeuromorphicIntroScene() {
  return makeScene2D(function* (view) {
    // 35-38s: Title stamp "NEUROMORPHIC"
    yield* view.add(
      <TitleStamp text="NEUROMORPHIC" startTime={0} duration={1500} />
    );
    
    yield* view.waitFor(1.5);
    
    // 36-39s: Neuron fusion animation
    yield* view.add(
      <NeuronFusion startTime={0} duration={5000} />
    );
  );
}

export function BinaryVsGradedScene() {
  return makeScene2D(function* (view) {
    // 41-47s: Binary vs Graded
    yield* view.add(
      <BinaryVsGraded startTime={0} duration={5000} />
    );
  );
}

export function MaterialsScene() {
  return makeScene2D(function* (view) {
    // 47-50s: MIT SiGe
    yield* view.add(
      <MaterialCard
        title="MIT: Si/Ge HETEROSTRUCTURE"
        subtitle="Ions stay in lane. No leakage."
        animationType="sige"
        badge="IONS STAY IN LANE"
        startTime={0}
        duration={5000}
      />
    );
    
    yield* view.waitFor(3);
    
    // 50-53s: Korea TaOx
    yield* view.add(
      <MaterialCard
        title="KOREA: TaOx MEMRISTOR"
        subtitle="Analog weights that don't degrade."
        animationType="taox"
        badge="10,000 CYCLES"
        startTime={0}
        duration={5000}
      />
    );
    
    yield* view.waitFor(3);
    
    // 53-56s: Colorado magneto-ionic
    yield* view.add(
      <MaterialCard
        title="COLORADO: MAGNETO-IONIC"
        subtitle="Magnetic fields gate ion flow."
        animationType="magneto"
        badge="PLASTICITY KNOB"
        startTime={0}
        duration={5000}
      />
    );
  );
}