import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import {
  DualBrainArchitectureCard,
  EndScreenSubscribeCard,
  MasterSpecTable,
  NetcodeVsDiffusionCard,
  SimToRealApolloCard,
  SubscribeHookPill,
  WorldModelTelemetryHUD,
} from './components';

export const Genie4ComponentsPreview: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#05080F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background World Model Footage Backdrop */}
      <Img
        src={staticFile('genie4/assets/footage/genie4_hero_header_2880x1620.webp')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.55,
        }}
      />

      {/* Subtle Vignette Scrim (No CSS Blur) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(5, 8, 15, 0.2) 0%, rgba(5, 8, 15, 0.75) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Scene 1: World Model Telemetry HUD (frames 0 to 120) */}
      {frame >= 0 && frame < 120 && (
        <WorldModelTelemetryHUD
          startFrame={0}
          durationInFrames={120}
          fpsValue={24.0}
          latencyMs={41.6}
          statusText="JOINT AUDIO ACTIVE"
        />
      )}

      {/* Scene 2: Subscribe Hook Pill (frames 120 to 240) */}
      {frame >= 120 && frame < 240 && (
        <SubscribeHookPill
          startFrame={120}
          durationInFrames={120}
          channelName="DREAMS UNTOLD"
          subText="DEEP INVESTIGATIVE TECH"
        />
      )}

      {/* Scene 3: Dual Brain Architecture Card (frames 240 to 360) */}
      {frame >= 240 && frame < 360 && (
        <DualBrainArchitectureCard
          startFrame={240}
          durationInFrames={120}
        />
      )}

      {/* Scene 4: Sim-To-Real Apollo Card (frames 360 to 480) */}
      {frame >= 360 && frame < 480 && (
        <SimToRealApolloCard
          startFrame={360}
          durationInFrames={120}
        />
      )}

      {/* Scene 5: Netcode vs Diffusion Card (frames 480 to 600) */}
      {frame >= 480 && frame < 600 && (
        <NetcodeVsDiffusionCard
          startFrame={480}
          durationInFrames={120}
        />
      )}

      {/* Scene 6: Master Spec Table (frames 600 to 720) */}
      {frame >= 600 && frame < 720 && (
        <MasterSpecTable
          startFrame={600}
          durationInFrames={120}
        />
      )}

      {/* Scene 7: End Screen Subscribe Card (frames 720 to 860) */}
      {frame >= 720 && frame < 860 && (
        <EndScreenSubscribeCard
          startFrame={720}
          durationInFrames={140}
        />
      )}
    </div>
  );
};
