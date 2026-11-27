import React from 'react';
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';

// Import all 10 pixel-perfect asset PNGs
import chipRealImg from '../assets/apple_a19_chip_real_1783336594921.png';
import electronFlowImg from '../assets/electron_flow_1783336960746.png';
import grapheneChamberImg from '../assets/graphene_chamber_1783336971754.png';
import thermalImg from '../assets/iphone_thermal_mockup_1783333984337.png';
import cameraLeakImg from '../assets/iphone_18_camera_leak_1783336585233.png';
import neuralEngineImg from '../assets/neural_engine_1783337012848.png';
import satelliteImg from '../assets/satellite_5g_1783336991168.png';
import tsmc19Img from '../assets/tsmc_a19_chip_1783333994687.png';
import underDisplayImg from '../assets/under_display_faceid_1783337001964.png';
import bokehImg from '../assets/bokeh_depth_1783336981466.png';

// Ken Burns plate definition
interface Plate {
  id: string;
  src: string;
  frames: [number, number];
  kenBurns: {
    scale?: [number, number];
    x?: [number, number];
    y?: [number, number];
    rotate?: [number, number];
  };
}

const PLATES: Plate[] = [
  // Beat 1: Hook (0-90f)
  {
    id: 'tsmc-hook',
    src: tsmc19Img,
    frames: [0, 150],
    kenBurns: { scale: [1.0, 1.12], x: [0, -30], y: [0, 20] },
  },
  // Beat 2: Silicon (90-300f)
  {
    id: 'chip-real',
    src: chipRealImg,
    frames: [120, 360],
    kenBurns: { scale: [1.05, 1.15], x: [20, -20], y: [0, -30] },
  },
  // Beat 3: Architecture (300-600f)
  {
    id: 'electron-flow',
    src: electronFlowImg,
    frames: [330, 660],
    kenBurns: { scale: [1.0, 1.08], x: [0, 40], y: [-10, 10] },
  },
  // Beat 4: Thermals (600-960f)
  {
    id: 'thermal-left',
    src: thermalImg,
    frames: [630, 990],
    kenBurns: { scale: [1.0, 1.1], x: [0, -20], y: [10, -10] },
  },
  // Beat 4b: Graphene (overlap into thermal)
  {
    id: 'graphene',
    src: grapheneChamberImg,
    frames: [780, 1020],
    kenBurns: { scale: [1.1, 1.0], x: [-20, 20], y: [0, 0] },
  },
  // Beat 5: Camera (960-1440f)
  {
    id: 'camera-leak',
    src: cameraLeakImg,
    frames: [990, 1470],
    kenBurns: { scale: [1.0, 1.12], x: [0, -40], y: [20, -20], rotate: [0, 1] },
  },
  // Beat 5b: Bokeh
  {
    id: 'bokeh',
    src: bokehImg,
    frames: [1200, 1500],
    kenBurns: { scale: [1.05, 1.15], x: [10, -10], y: [0, 10] },
  },
  // Beat 6: Modem (1440-1800f)
  {
    id: 'satellite',
    src: satelliteImg,
    frames: [1470, 1830],
    kenBurns: { scale: [1.0, 1.08], x: [0, 30], y: [-10, 10] },
  },
  // Beat 7: AI (1800-2280f)
  {
    id: 'neural-engine',
    src: neuralEngineImg,
    frames: [1830, 2310],
    kenBurns: { scale: [1.0, 1.1], x: [-20, 20], y: [0, -20] },
  },
  // Beat 8: Design (2280-2760f)
  {
    id: 'under-display',
    src: underDisplayImg,
    frames: [2310, 2790],
    kenBurns: { scale: [1.05, 1.12], x: [10, -30], y: [0, 20] },
  },
  // Beat 9: Verdict (2760-3180f)
  {
    id: 'electron-verdict',
    src: electronFlowImg,
    frames: [2790, 3210],
    kenBurns: { scale: [1.1, 1.0], x: [20, -20], y: [10, -10], rotate: [0, -2] },
  },
  // Beat 10: CTA (3180-3600f)
  {
    id: 'chip-cta',
    src: chipRealImg,
    frames: [3210, 3600],
    kenBurns: { scale: [1.0, 1.08], x: [0, 20], y: [0, -10] },
  },
];

const CROSSFADE_FRAMES = 30; // 0.5s crossfade

export const BackgroundPlateSequence: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {PLATES.map((plate, i) => {
        const [plateStart, plateEnd] = plate.frames;
        const crossfadeStart = plateEnd - CROSSFADE_FRAMES;
        const opacity = interpolate(
          frame,
          [plateStart - CROSSFADE_FRAMES, plateStart, crossfadeStart, plateEnd],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        if (opacity <= 0) return null;

        const { kenBurns } = plate;
        const [fs, fe] = plate.frames;

        const scale = kenBurns.scale
          ? interpolate(frame, [fs, fe], kenBurns.scale, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : 1;
        const x = kenBurns.x
          ? interpolate(frame, [fs, fe], kenBurns.x, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : 0;
        const y = kenBurns.y
          ? interpolate(frame, [fs, fe], kenBurns.y, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : 0;
        const rotate = kenBurns.rotate
          ? interpolate(frame, [fs, fe], kenBurns.rotate, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          : 0;

        return (
          <AbsoluteFill
            key={plate.id}
            style={{ opacity, pointerEvents: 'none' }}
          >
            <Img
              src={plate.src}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                transformOrigin: 'center center',
                // Dark cinematic grade
                filter: 'brightness(0.45) contrast(1.15) saturate(1.25)',
              }}
            />
            {/* Vignette overlay */}
            <div
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background:
                  'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.75) 100%)',
                pointerEvents: 'none',
              }}
            />
          </AbsoluteFill>
        );
      })}

      {/* Persistent color grade overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 15%, transparent 80%, rgba(0,0,0,0.5) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
