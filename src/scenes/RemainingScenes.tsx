import { makeScene2D, View2D, Txt, Rect, Video, Img } from '@revideo/2d';
import { SpinnakerAnim } from '../animations/SpinnakerAnim';
import { ProductShowcase } from '../animations/ProductShowcase';
import { HardCut } from '../animations/HardCut';
import { PriceCard } from '../animations/PriceCard';
import { UIFlow } from '../animations/UIFlow';
import { RandomnessCompare } from '../animations/RandomnessCompare';
import { GrowthTimelapse } from '../animations/GrowthTimelapse';
import { OrganoidIntelligence } from '../animations/OrganoidIntelligence';
import { LightTransition } from '../animations/LightTransition';
import { LightmatterScene } from '../animations/LightmatterScene';
import { CelestialScene } from '../animations/CelestialScene';
import { PostSiliconScene } from '../animations/PostSiliconScene';
import { DeepSeekScene } from '../animations/DeepSeekScene';
import { InferenceShiftScene } from '../animations/InferenceShiftScene';
import { FPGABadgeScene } from '../animations/FPGABadgeScene';
import { HeterogeneousScene } from '../animations/HeterogeneousScene';
import { AlphaFoldScene } from '../animations/AlphaFoldScene';
import { PatternScene } from '../animations/PatternScene';
import { DesignSpecScene } from '../animations/DesignSpecScene';
import { SustainableIntelligenceScene } from '../animations/SustainableIntelligenceScene';
import { OICWTeaserScene } from '../animations/OICWTeaserScene';
import { OutroScene } from '../animations/OutroScene';
import { useScene } from 'revideo/core';

export function ArchitectureScene() {
  return makeScene2D(function* (view) {
    // 56-59s: Architecture title slam
    yield* view.add(
      <TitleStamp text="ARCHITECTURE" shake={true} startTime={0} duration={1500} />
    );
  );
}

export function SpinnakerScene() {
  return makeScene2D(function* (view) {
    // 59-65s: SpiNNaker
    yield* view.add(
      <SpinnakerAnim startTime={0} duration={6000} />
    );
  );
}

export function Loihi2Scene() {
  return makeScene2D(function* (view) {
    // 65-71s: Intel Loihi 2
    yield* view.add(
      <ProductShowcase
        title="INTEL LOIHI 2"
        subtitle="1M neurons • 128 cores • Lava framework"
        badge="KAPOHO POINT: $2K"
        badgeColor="#10B981"
        ctaText="BUY NOW"
        ctaUrl="https://intel.com/loihi"
        startTime={0}
        duration={6000}
      />
    );
  );
}

export function AkidaScene() {
  return makeScene2D(function* (view) {
    // 71-77s: BrainChip Akida 2.0
    yield* view.add(
      <ProductShowcase
        title="BRAINCHIP AKIDA 2.0"
        subtitle="Event-based • Sub-mW inference"
        badge="IN PRODUCTION"
        badgeColor="#10B981"
        ctaText="MERCEDES PARTNER"
        ctaUrl="https://brainchip.com"
        startTime={0}
        duration={6000}
      />
    );
  );
}

export function InnateraScene() {
  return makeScene2D(function* (view) {
    // 77-83s: Innatera
    yield* view.add(
      <ProductShowcase
        title="INNATERA SPIKINGNN"
        subtitle="Always-on sensor fusion • 500µW"
        badge="HEARS • SEES • FEELS"
        badgeColor="#8B5CF6"
        startTime={0}
        duration={6000}
      />
    );
  );
}

export function BioTransitionScene() {
  return makeScene2D(function* (view) {
    // 83-86s: Hard cut to bio
    yield* view.add(
      <HardCut fromAsset="/assets/video/act3_05_video_025.mp4" toAsset="/assets/video/hook_06_video_007.mp4" duration={500} />
    );
    
    yield* view.waitFor(0.5);
    
    yield* view.add(
      <Txt
        text="NOT SILICON."
        fontSize={72}
        fontWeight={900}
        fontFamily="JetBrains Mono"
        fill="#E11D48"
        x={0}
        y={0}
        anchor="center"
      />
    );
  );
}

export function FinalSparkScene() {
  return makeScene2D(function* (view) {
    // 86-92s: FinalSpark
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act4_01_video_010.mp4" play={true} width={1920} height={1080} />
        <PriceCard price="$500/MONTH" label="RENTAL" startTime={0} duration={3000} />
      </View2D>
    );
  );
}

export function ButterflyDemoScene() {
  return makeScene2D(function* (view) {
    // 92-98s: Butterfly demo
    yield* view.add(
      <UIFlow startTime={0} duration={8000} />
    );
  );
}

export function RandomnessScene() {
  return makeScene2D(function* (view) {
    // 98-101s: Randomness compare
    yield* view.add(
      <RandomnessCompare startTime={0} duration={5000} />
    );
  );
}

export function CorticalLabsScene() {
  return makeScene2D(function* (view) {
    // 101-107s: Cortical Labs CL1
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act4_04_video_011.mp4" play={true} width={1920} height={1080} />
        <Txt
          text="CORTICAL LABS CL1"
          fontSize={36}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={-400}
          anchor="center"
        />
        <Txt
          text="200K NEURONS ACTIVE"
          fontSize={24}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={-350}
          anchor="center"
        />
      </View2D>
    );
  );
}

export function GrowthScene() {
  return makeScene2D(function* (view) {
    // 107-113s: Growth timelapse
    yield* view.add(
      <GrowthTimelapse startTime={0} duration={6000} />
    );
  );
}

export function OrganoidIntelligenceScene() {
  return makeScene2D(function* (view) {
    // 113-116s: Organoid intelligence spectrum
    yield* view.add(
      <OrganoidIntelligence startTime={0} duration={3000} />
    );
  );
}

export function LightTransitionScene() {
  return makeScene2D(function* (view) {
    // 116-119s: Light transition
    yield* view.add(
      <LightTransition startTime={0} duration={3000} />
    );
  );
}

export function LightmatterScene() {
  return makeScene2D(function* (view) {
    // 119-125s: Lightmatter
    yield* view.add(
      <LightmatterScene startTime={0} duration={6000} />
    );
  );
}

export function CelestialScene() {
  return makeScene2D(function* (view) {
    // 125-128s: Celestial AI
    yield* view.add(
      <CelestialScene startTime={0} duration={3000} />
    );
  );
}

export function PostSiliconScene() {
  return makeScene2D(function* (view) {
    // 128-134s: Post-silicon stack
    yield* view.add(
      <PostSiliconScene startTime={0} duration={6000} />
    );
  );
}

export function DeepSeekScene() {
  return makeScene2D(function* (view) {
    // 134-137s: DeepSeek
    yield* view.add(
      <DeepSeekScene startTime={0} duration={3000} />
    );
  );
}

export function InferenceShiftScene() {
  return makeScene2D(function* (view) {
    // 137-143s: Inference shift
    yield* view.add(
      <InferenceShiftScene startTime={0} duration={6000} />
    );
  );
}

export function FPGABadgeScene() {
  return makeScene2D(function* (view) {
    // 143-149s: FPGA badge
    yield* view.add(
      <FPGABadgeScene startTime={0} duration={6000} />
    );
  );
}

export function HeterogeneousScene() {
  return makeScene2D(function* (view) {
    // 149-155s: Heterogeneous stack
    yield* view.add(
      <HeterogeneousScene startTime={0} duration={6000} />
    );
  );
}

export function AlphaFoldScene() {
  return makeScene2D(function* (view) {
    // 155-161s: AlphaFold 3
    yield* view.add(
      <AlphaFoldScene startTime={0} duration={6000} />
    );
  );
}

export function PatternScene() {
  return makeScene2D(function* (view) {
    // 161-167s: Pattern
    yield* view.add(
      <PatternScene startTime={0} duration={6000} />
    );
  );
}

export function DesignSpecScene() {
  return makeScene2D(function* (view) {
    // 167-173s: Design spec
    yield* view.add(
      <DesignSpecScene startTime={0} duration={6000} />
    );
  );
}

export function SustainableIntelligenceScene() {
  return makeScene2D(function* (view) {
    // 173-179s: Sustainable intelligence
    yield* view.add(
      <SustainableIntelligenceScene startTime={0} duration={6000} />
    );
  );
}

export function OICWTeaserScene() {
  return makeScene2D(function* (view) {
    // 179-185s: OICW teaser
    yield* view.add(
      <OICWTeaserScene startTime={0} duration={6000} />
    );
  );
}

export function OutroScene() {
  return makeScene2D(function* (view) {
    // 185-192s: Outro
    yield* view.add(
      <OutroScene startTime={0} duration={7000} />
    );
  );
}