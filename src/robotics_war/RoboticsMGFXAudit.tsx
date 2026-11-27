import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { FrontierEditorialChyron } from './components/FrontierEditorialChyron';
import { IndustrialEfficiencyMetric } from './components/IndustrialEfficiencyMetric';
import { TactileTelemetryOverlay } from './components/TactileTelemetryOverlay';
import { VlaArchitectureGraphic } from './components/VlaArchitectureGraphic';

export const RoboticsMGFXAudit: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070C16',
        backgroundImage:
          'radial-gradient(circle at 50% 40%, rgba(20, 30, 48, 0.6) 0%, rgba(7, 12, 22, 0.95) 100%), linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 60px 60px, 60px 60px',
      }}
    >
      {/* 160px YouTube Safe Zone Guide Line (Visual Audit Only) */}
      <div
        style={{
          position: 'absolute',
          bottom: 160,
          left: 0,
          right: 0,
          height: 1,
          borderBottom: '1px dashed rgba(239, 68, 68, 0.4)',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            position: 'absolute',
            right: 20,
            bottom: 4,
            fontFamily: 'monospace',
            fontSize: 10,
            color: 'rgba(239, 68, 68, 0.6)',
          }}
        >
          YOUTUBE CC / PLAYER 160PX SAFE ZONE LIMIT
        </span>
      </div>

      {/* Frame 0 - 59: FrontierEditorialChyron (Glass Theme) */}
      <Sequence from={0} durationInFrames={60}>
        <FrontierEditorialChyron
          category="FRONTIER PHYSICAL AI"
          headline="THE 168-HOUR MACHINE: SUB-MILLIMETER TACTILE FORCE"
          sourceTag="TESLA OPTIMUS GEN 2 · TACTILE SENSOR ARRAY"
          delay={0}
          duration={60}
          accentColor="#FACC15"
          theme="glass"
        />
      </Sequence>

      {/* Frame 60 - 119: FrontierEditorialChyron (Cream Theme) */}
      <Sequence from={60} durationInFrames={60}>
        <FrontierEditorialChyron
          category="WALL STREET AUDIT"
          headline="MORAVEC'S PARADOX: CHESS WAS EASY · A DROPPED BOLT WAS IMPOSSIBLE"
          sourceTag="HANS MORAVEC COMPUTATIONAL ROBOTICS · 2026 RESEARCH"
          delay={0}
          duration={60}
          accentColor="#B91C1C"
          theme="cream"
        />
      </Sequence>

      {/* Frame 120 - 179: IndustrialEfficiencyMetric */}
      <Sequence from={120} durationInFrames={60}>
        <IndustrialEfficiencyMetric
          startFrame={0}
          durationFrames={60}
          accentColor="#FACC15"
          theme="glass"
        />
      </Sequence>

      {/* Frame 180 - 239: TactileTelemetryOverlay */}
      <Sequence from={180} durationInFrames={60}>
        <TactileTelemetryOverlay
          startFrame={0}
          durationFrames={60}
          targetForceNewtons={0.38}
          tactileResolution="1,024 TACTELS / FINGER"
          hardwareName="TESLA OPTIMUS GEN 2 · TACTILE SENSOR ARRAY"
          accentColor="#FACC15"
          theme="glass"
        />
      </Sequence>

      {/* Frame 240 - 299: VlaArchitectureGraphic */}
      <Sequence from={240} durationInFrames={60}>
        <VlaArchitectureGraphic
          startFrame={0}
          durationFrames={60}
          modelName="GEMINI ROBOTICS 2 · VLA ARCHITECTURE"
          accentColor="#FACC15"
          theme="glass"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
