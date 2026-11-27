import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  Video,
} from 'remotion';
import { TechAmbientBackdrop } from '../components_v2/TechAmbientBackdrop';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';

export const SCENE_3_FRAMES = 2213; // 73.75s

export const Scene3BatterySpeed: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#EF4444" intensity={0.4} />

      {/* 1. Qualcomm Snapdragon X Elite Silicon Die Reveal (0 - 550 frames = 18.3s) */}
      <Sequence from={0} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_27_snapdragon_x_elite_silicon_die.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 550], [1.0, 1.05])})`,
            }}
            muted
          />
        </div>
      </Sequence>

      {/* 2. Snapdragon Fireball Particle Assembly & 4nm ARM Architecture (550 - 1100 frames = 18.3s) */}
      <Sequence from={550} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_28_snapdragon_fireball_particle_assembly.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [550, 1100], [1.02, 1.07])})`,
            }}
            muted
          />
          {frame >= 600 && frame <= 1050 && (
            <FeaturePillBanner
              title="SNAPDRAGON X ELITE ARCHITECTURE"
              highlightMetric="4nm ARM"
              subtitle="12 HIGH-EFFICIENCY ORYON CORES · 0 dB FANLESS"
              logo="snapdragon"
              iconType="cpu"
              accentColor="#EF4444"
            />
          )}
        </div>
      </Sequence>

      {/* 3. Motherboard Traces & All-Day Battery Efficiency (1100 - 1650 frames = 18.3s) */}
      <Sequence from={1100} durationInFrames={550}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_29_snapdragon_motherboard_trace_flyover.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1100, 1650], [1.0, 1.05])})`,
            }}
            muted
          />
          {frame >= 1150 && frame <= 1600 && (
            <FeaturePillBanner
              title="ALL-DAY ENDURANCE BENCHMARK"
              highlightMetric="22 HRS"
              subtitle="18-22 HOURS ACTIVE RUNTIME · 3-DAY STANDBY"
              logo="none"
              iconType="battery"
              accentColor="#10B981"
            />
          )}
        </div>
      </Sequence>

      {/* 4. Dell 16GB Baseline Configuration vs Apple $200 Tax (1650 - 2213 frames = 18.8s) */}
      <Sequence from={1650} durationInFrames={563}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Video
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_19_dell_specs_pricing_configuration.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [1650, 2213], [1.02, 1.06])})`,
            }}
            muted
          />
          {frame >= 1700 && frame <= 2150 && (
            <FeaturePillBanner
              title="16GB UNIFIED RAM STANDARD"
              highlightMetric="16GB"
              subtitle="512GB NVMe STORAGE · ZERO MEMORY UPSELL TAX"
              logo="google"
              iconType="none"
              accentColor="#38BDF8"
            />
          )}
        </div>
      </Sequence>

      {/* Narration VO for Chapter 3 */}
      <Sequence from={0} durationInFrames={2213}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch3_battery_speed.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
