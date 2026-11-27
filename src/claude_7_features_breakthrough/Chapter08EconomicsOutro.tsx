import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';
import { ChyronBadge } from './ChyronBadge';
import { ClaudeSaaSMatrixFlat } from './ClaudeSaaSMatrixFlat';
import { EndScreenBridgePortal } from '../motion_master/patterns/conversion/EndScreenBridgePortal';
import { THEMES } from '../motion_master/themes';

export const CH08_TOTAL_FRAMES = 1070; // 35.68s @ 30fps

export const Chapter08EconomicsOutro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#141413' }}>
      <Audio
        src={staticFile('claude_7_features/assets/audio/ch08_economics_vo.wav')}
        volume={1.0}
      />

      {/* Cut 37: The Economic Verdict & $20 Pro Math (Frames 0 -> 570 / 19.0s) */}
      <Sequence from={0} durationInFrames={570}>
        <AbsoluteFill>
          <ClaudeSaaSMatrixFlat />

          <ChyronBadge
            category="THE ECONOMIC VERDICT"
            headline="SAVINGS: $160 / MONTH"
            subline="Figma, Canva, Notion & Copilots Unified in Single $20 Subscription"
            delayFrames={8}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Cut 38: End Screen Bridge Portal & Retention Outro (Frames 570 -> 1070 / 16.68s) */}
      <Sequence from={570} durationInFrames={500}>
        <AbsoluteFill style={{ backgroundColor: '#141413' }}>
          <EndScreenBridgePortal
            theme={THEMES.anthropicObsidian}
            kicker="NEXT IN THE DREAMS UNTOLD TECH AUDIT"
            nextVideoTitle="Claude Opus 5.5 vs OpenAI o3: The 48-Hour Coding Benchmark"
            nextVideoDuration="15:40"
            nextVideoCategory="HEAD-TO-HEAD BENCHMARK AUDIT"
            bridgeDescription="We pushed both models against 1,000 real-world repository bugs with automated Playwright telemetry. Here is the unfiltered winner."
            channelName="Dreams Untold"
            durationInFrames={500}
          />

          <ChyronBadge
            category="RETENTION OUTRO"
            headline="SUBSCRIBE · DREAMS UNTOLD"
            subline="Which of the 7 New Claude Features Are You Testing First?"
            delayFrames={8}
          />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
