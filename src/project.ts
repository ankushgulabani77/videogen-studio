import { makeProject } from 'revideo';
import { HookScene } from './scenes/HookScene';
import { EnergyWallScene } from './scenes/EnergyWallScene';
import { VonNeumannScene } from './scenes/VonNeumannScene';
import { NeuromorphicIntroScene } from './scenes/NeuromorphicIntroScene';
import { BinaryVsGradedScene } from './scenes/BinaryVsGradedScene';
import { MaterialsScene } from './scenes/MaterialsScene';
import { ArchitectureScene } from './scenes/ArchitectureScene';
import { SpinnakerScene } from './scenes/SpinnakerScene';
import { Loihi2Scene } from './scenes/Loihi2Scene';
import { AkidaScene } from './scenes/AkidaScene';
import { InnateraScene } from './scenes/InnateraScene';
import { BioTransitionScene } from './scenes/BioTransitionScene';
import { FinalSparkScene } from './scenes/FinalSparkScene';
import { ButterflyDemoScene } from './scenes/ButterflyDemoScene';
import { RandomnessScene } from './scenes/RandomnessScene';
import { CorticalLabsScene } from './scenes/CorticalLabsScene';
import { GrowthScene } from './scenes/GrowthScene';
import { OrganoidIntelligenceScene } from './scenes/OrganoidIntelligenceScene';
import { LightTransitionScene } from './scenes/LightTransitionScene';
import { LightmatterScene } from './scenes/LightmatterScene';
import { CelestialScene } from './scenes/CelestialScene';
import { PostSiliconScene } from './scenes/PostSiliconScene';
import { DeepSeekScene } from './scenes/DeepSeekScene';
import { InferenceShiftScene } from './scenes/InferenceShiftScene';
import { FPGABadgeScene } from './scenes/FPGABadgeScene';
import { HeterogeneousScene } from './scenes/HeterogeneousScene';
import { AlphaFoldScene } from './scenes/AlphaFoldScene';
import { PatternScene } from './scenes/PatternScene';
import { DesignSpecScene } from './scenes/DesignSpecScene';
import { SustainableIntelligenceScene } from './scenes/SustainableIntelligenceScene';
import { OICWTeaserScene } from './scenes/OICWTeaserScene';
import { OutroScene } from './scenes/OutroScene';

export const project = makeProject({
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 399.82 * 30,
  scenes: [
    HookScene,           // 0-17s
    EnergyWallScene,     // 17-29s
    VonNeumannScene,     // 29-35s
    NeuromorphicIntroScene, // 35-41s
    BinaryVsGradedScene, // 41-47s
    MaterialsScene,      // 47-56s
    ArchitectureScene,   // 56-59s
    SpinnakerScene,      // 59-65s
    Loihi2Scene,         // 65-71s
    AkidaScene,          // 71-77s
    InnateraScene,       // 77-83s
    BioTransitionScene,  // 83-86s
    FinalSparkScene,     // 86-92s
    ButterflyDemoScene,  // 92-98s
    RandomnessScene,     // 98-101s
    CorticalLabsScene,   // 101-107s
    GrowthScene,         // 107-113s
    OrganoidIntelligenceScene, // 113-116s
    LightTransitionScene, // 116-119s
    LightmatterScene,    // 119-125s
    CelestialScene,      // 125-128s
    PostSiliconScene,    // 128-134s
    DeepSeekScene,       // 134-137s
    InferenceShiftScene, // 137-143s
    FPGABadgeScene,      // 143-149s
    HeterogeneousScene,  // 149-155s
    AlphaFoldScene,      // 155-161s
    PatternScene,        // 161-167s
    DesignSpecScene,     // 167-173s
    SustainableIntelligenceScene, // 173-179s
    OICWTeaserScene,     // 179-185s
    OutroScene,          // 185-192s
  ],
  variables: {
    bgColor: '#080C14',
    textColor: '#FFFFFF',
    accentColor: '#FFC800',
    alertColor: '#E11D48',
    subtextColor: '#94A3B8',
    fontMono: 'JetBrains Mono',
    fontBody: 'Inter',
  },
});