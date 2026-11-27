with open('src/Root.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

target = """// 21. Claude Fable 5.2: The $8 Hardware Revolution Master Documentary (16:9)
import {
  ClaudeFableMaster,
  CLAUDE_FABLE_MASTER_DURATION,
} from './claude_fable_hardware/ClaudeFableMaster';

export const Root: React.FC = () => {
  return (
    <>"""

replacement = """// 21. Claude Fable 5.2: The $8 Hardware Revolution Master Documentary (16:9)
import {
  ClaudeFableMaster,
  CLAUDE_FABLE_MASTER_DURATION,
} from './claude_fable_hardware/ClaudeFableMaster';
import { Dave2DPricingMatrix } from './claude_fable_hardware/components/Dave2DPricingMatrix';
import { DiodePcbGymLeaderboard } from './claude_fable_hardware/components/DiodePcbGymLeaderboard';
import { FableVsMythosDossier } from './claude_fable_hardware/components/FableVsMythosDossier';
import { BroadcastEndScreen } from './claude_fable_hardware/components/BroadcastEndScreen';

export const Root: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLAUDE FABLE 5.2: THE $8 HARDWARE REVOLUTION (16:9)
          How an $8 AI Model Routed a 4-Layer PCB and Built Working Hardware
          (7m 57s / 14,353 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeFable-HardwareMaster-16x9"
        component={ClaudeFableMaster}
        durationInFrames={CLAUDE_FABLE_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-Dave2DPricingMatrix-16x9"
        component={Dave2DPricingMatrix}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-DiodePcbGymLeaderboard-16x9"
        component={DiodePcbGymLeaderboard}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-FableVsMythosDossier-16x9"
        component={FableVsMythosDossier}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-BroadcastEndScreen-16x9"
        component={BroadcastEndScreen}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />"""

if target in content:
    content = content.replace(target, replacement, 1)
    with open('src/Root.tsx', 'w', encoding='utf-8') as f:
        f.write(content)
    print("SUCCESS: Root.tsx updated with Claude Fable compositions at the top!")
else:
    print("ERROR: Target not found")
