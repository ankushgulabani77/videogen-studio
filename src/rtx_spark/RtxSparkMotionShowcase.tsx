import React from 'react';
import { Sequence } from 'remotion';
import {
  Dave2DSparkSpecTable,
  SiliconDieArchitectureHUD,
  SubscribeButton12s,
  UnifiedMemoryComparisonGauge,
} from './components';

/**
 * RtxSparkMotionShowcase
 * Signature Motion Graphics Suite Showcase for NVIDIA RTX Spark (N1X).
 * 
 * Sequence Roadmap:
 * - 0:00 - 0:04.67 (Frames 0-140): SiliconDieArchitectureHUD (TSMC 3nm N3E Die, Cortex-X925, Blackwell GPU, 128GB Bus)
 * - 0:04.67 - 0:09.33 (Frames 140-280): UnifiedMemoryComparisonGauge (8GB OOM Crash vs 128GB 70B Active Streaming)
 * - 0:09.33 - 0:14.00 (Frames 280-420): Dave2DSparkSpecTable (Dave2D Minimalist 1px Divider Spec Matrix)
 * - 0:12.00 - 0:15.83 (Frames 360-475): SubscribeButton12s (Signature 12.0s Subscribe & Bell Animation)
 */
export const RtxSparkMotionShowcase: React.FC = () => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#060B14',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background Ambient Dark Hardware Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(16, 28, 48, 0.45) 0%, rgba(6, 11, 20, 0.95) 75%)',
          pointerEvents: 'none',
        }}
      />

      {/* 1. Silicon Die Architecture HUD (Frames 0 - 130) */}
      <Sequence from={0} durationInFrames={135} name="Silicon Die Architecture HUD">
        <SiliconDieArchitectureHUD durationInFrames={135} />
      </Sequence>

      {/* 2. Unified Memory Comparison Gauge (Frames 135 - 275) */}
      <Sequence from={135} durationInFrames={140} name="Unified Memory Comparison Gauge">
        <UnifiedMemoryComparisonGauge durationInFrames={140} />
      </Sequence>

      {/* 3. Dave2D Spark Minimalist Spec Table (Frames 275 - 415) */}
      <Sequence from={275} durationInFrames={140} name="Dave2D Spec Table">
        <Dave2DSparkSpecTable durationInFrames={140} />
      </Sequence>

      {/* 4. Signature 12.0s Subscribe & Bell Animation (Triggers at exactly Frame 360) */}
      <SubscribeButton12s
        startFrame={360}
        durationInFrames={115}
        channelName="DREAMS UNTOLD"
        subCount="142K SUBSCRIBERS"
        dockPosition="bottom-dock"
      />
    </div>
  );
};
