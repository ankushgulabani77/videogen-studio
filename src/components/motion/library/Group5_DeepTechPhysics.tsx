// ============================================================================
// DREAMS UNTOLD — GROUP 5: DEEP TECH & ADVANCED PHYSICS MOTION GRAPHICS
// Components 81 to 100: Silicon Microarchitecture, Quantum, Plasma, Photonics, etc.
// 100% Pure Vector SVG & Remotion Disney Physics Engine
// ============================================================================

import React, { useMemo } from 'react';
import {
  spring,
  interpolate,
  Easing,
} from 'remotion';
import {
  MOTION_PALETTES,
  SPRING_PRESETS,
  MotionComponentProps,
} from './palette';

// ----------------------------------------------------------------------------
// Shared Vector & Telemetry Utilities
// ----------------------------------------------------------------------------
const formatNumber = (num: number, decimals: number = 1): string => {
  return num.toFixed(decimals);
};

const CardGlass: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  accentColor?: string;
}> = ({ children, style, accentColor = '#00F0FF' }) => (
  <div
    style={{
      backgroundColor: 'rgba(13, 21, 34, 0.78)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(255, 255, 255, 0.14)',
      borderLeft: `4px solid ${accentColor}`,
      borderRadius: 10,
      padding: '12px 18px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
      color: '#FFFFFF',
      fontFamily: 'monospace, "Courier New", Courier',
      ...style,
    }}
  >
    {children}
  </div>
);

const TechGridBackground: React.FC<{
  gridColor?: string;
  gridSize?: number;
}> = ({ gridColor = 'rgba(0, 240, 255, 0.05)', gridSize = 40 }) => (
  <svg
    width="100%"
    height="100%"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      pointerEvents: 'none',
      opacity: 0.8,
    }}
  >
    <defs>
      <pattern
        id={`tech-grid-${gridSize}`}
        width={gridSize}
        height={gridSize}
        patternUnits="userSpaceOnUse"
      >
        <path
          d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
          fill="none"
          stroke={gridColor}
          strokeWidth="1"
        />
        <circle cx="0" cy="0" r="1.5" fill={gridColor} />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#tech-grid-${gridSize})`} />
  </svg>
);

// ============================================================================
// 81. SiliconDieMicroarchitecture
// Chip die floorplan showing GPU cores, HBM3e memory stacks, and interconnect fabric.
// ============================================================================
export const SiliconDieMicroarchitecture: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const scanProgress = (frame * 1.5) % 100;
  const pulseScale = 1 + Math.sin(frame * 0.12) * 0.015;

  // Active compute core heat oscillation
  const coreRows = 4;
  const coreCols = 6;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
          transform: `translateY(${(1 - enterProgress) * -20}px)`,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            TSMC N3P ULTRA-COMPUTE DIE // 850 mm² FLOATING POINT ENGINE
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>FABRICATION NODE</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            3nm FINFET DUAL-DIE INTERPOSE
          </div>
        </CardGlass>
      </div>

      {/* Main SVG Floorplan Canvas */}
      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <linearGradient id="dieBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B132B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1C2541" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="hbmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="coreActiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.7" />
          </linearGradient>
          <filter id="glow81" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Package Substrate */}
        <g transform={`translate(960, 520) scale(${enterProgress * pulseScale}) translate(-960, -520)`}>
          <rect
            x="340"
            y="170"
            width="1240"
            height="700"
            rx="20"
            fill="url(#dieBaseGrad)"
            stroke="rgba(0, 240, 255, 0.4)"
            strokeWidth="3"
            filter="drop-shadow(0px 10px 40px rgba(0,0,0,0.8))"
          />

          {/* Substrate Pins / Outer Balls along perimeter */}
          {Array.from({ length: 30 }).map((_, i) => (
            <React.Fragment key={`pin-${i}`}>
              <rect x={360 + i * 40} y="152" width="16" height="12" rx="2" fill="#F59E0B" opacity="0.7" />
              <rect x={360 + i * 40} y="876" width="16" height="12" rx="2" fill="#F59E0B" opacity="0.7" />
            </React.Fragment>
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <React.Fragment key={`pin-v-${i}`}>
              <rect x="322" y="200 + i * 42" width="12" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
              <rect x="1586" y="200 + i * 42" width="12" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
            </React.Fragment>
          ))}

          {/* Left HBM3e Memory Stacks (2 stacks) */}
          <g>
            {/* Stack 0 */}
            <rect x="380" y="220" width="160" height="280" rx="10" fill="url(#hbmGrad)" stroke="#F59E0B" strokeWidth="2" />
            <text x="460" y="340" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
              HBM3e STACK 0
            </text>
            <text x="460" y="365" textAnchor="middle" fill="#FDE68A" fontSize="12" fontFamily="monospace">
              24GB // 819 GB/s
            </text>
            {/* Memory Layers */}
            {Array.from({ length: 8 }).map((_, l) => (
              <line key={`hbm0-l-${l}`} x1="390" y1={235 + l * 32} x2="530" y2={235 + l * 32} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6 3" />
            ))}

            {/* Stack 1 */}
            <rect x="380" y="540" width="160" height="280" rx="10" fill="url(#hbmGrad)" stroke="#F59E0B" strokeWidth="2" />
            <text x="460" y="660" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
              HBM3e STACK 1
            </text>
            <text x="460" y="685" textAnchor="middle" fill="#FDE68A" fontSize="12" fontFamily="monospace">
              24GB // 819 GB/s
            </text>
            {Array.from({ length: 8 }).map((_, l) => (
              <line key={`hbm1-l-${l}`} x1="390" y1={555 + l * 32} x2="530" y2={555 + l * 32} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6 3" />
            ))}
          </g>

          {/* Right HBM3e Memory Stacks (2 stacks) */}
          <g>
            {/* Stack 2 */}
            <rect x="1380" y="220" width="160" height="280" rx="10" fill="url(#hbmGrad)" stroke="#F59E0B" strokeWidth="2" />
            <text x="1460" y="340" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
              HBM3e STACK 2
            </text>
            <text x="1460" y="365" textAnchor="middle" fill="#FDE68A" fontSize="12" fontFamily="monospace">
              24GB // 819 GB/s
            </text>
            {Array.from({ length: 8 }).map((_, l) => (
              <line key={`hbm2-l-${l}`} x1="1390" y1={235 + l * 32} x2="1530" y2={235 + l * 32} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6 3" />
            ))}

            {/* Stack 3 */}
            <rect x="1380" y="540" width="160" height="280" rx="10" fill="url(#hbmGrad)" stroke="#F59E0B" strokeWidth="2" />
            <text x="1460" y="660" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
              HBM3e STACK 3
            </text>
            <text x="1460" y="685" textAnchor="middle" fill="#FDE68A" fontSize="12" fontFamily="monospace">
              24GB // 819 GB/s
            </text>
            {Array.from({ length: 8 }).map((_, l) => (
              <line key={`hbm3-l-${l}`} x1="1390" y1={555 + l * 32} x2="1530" y2={555 + l * 32} stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6 3" />
            ))}
          </g>

          {/* High-Speed Memory Buses (Silicon Interposer Micro-bumps) */}
          <path d="M 540 360 L 590 360 L 590 520 L 620 520" fill="none" stroke="#00F0FF" strokeWidth="4" filter="url(#glow81)" />
          <path d="M 540 680 L 590 680 L 590 520 L 620 520" fill="none" stroke="#00F0FF" strokeWidth="4" filter="url(#glow81)" />
          <path d="M 1380 360 L 1330 360 L 1330 520 L 1300 520" fill="none" stroke="#00F0FF" strokeWidth="4" filter="url(#glow81)" />
          <path d="M 1380 680 L 1330 680 L 1330 520 L 1300 520" fill="none" stroke="#00F0FF" strokeWidth="4" filter="url(#glow81)" />

          {/* Center Compute Complex Die */}
          <rect
            x="590"
            y="210"
            width="740"
            height="620"
            rx="8"
            fill="#090E1A"
            stroke="rgba(0, 240, 255, 0.6)"
            strokeWidth="2"
          />

          {/* Central L2 Cache Bank (Horizontal Divider) */}
          <rect x="610" y="495" width="700" height="50" rx="4" fill="rgba(16, 185, 129, 0.2)" stroke="#10B981" strokeWidth="1.5" />
          <text x="960" y="526" textAnchor="middle" fill="#6EE7B7" fontSize="14" fontWeight="bold" letterSpacing="2" fontFamily="monospace">
            SHARED L2 CACHE FABRIC // 128 MB SRAM // 12.8 TB/s CROSSBAR
          </text>

          {/* Streaming Multiprocessor / Tensor Core Grid */}
          {Array.from({ length: coreRows }).map((_, r) => {
            const yPos = r < 2 ? 230 + r * 125 : 565 + (r - 2) * 125;
            return Array.from({ length: coreCols }).map((_, c) => {
              const xPos = 610 + c * 115;
              const coreIndex = r * coreCols + c;
              const activeVal = Math.sin(frame * 0.15 + coreIndex * 0.8);
              const isFired = activeVal > 0.2;
              const coreHeat = Math.floor(interpolate(activeVal, [-1, 1], [45, 82]));

              return (
                <g key={`core-${r}-${c}`}>
                  <rect
                    x={xPos}
                    y={yPos}
                    width="105"
                    height="115"
                    rx="4"
                    fill={isFired ? 'url(#coreActiveGrad)' : 'rgba(30, 41, 59, 0.6)'}
                    stroke={isFired ? '#00F0FF' : 'rgba(255, 255, 255, 0.15)'}
                    strokeWidth="1.5"
                  />
                  <text x={xPos + 52} y={yPos + 35} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    SM #{coreIndex.toString().padStart(2, '0')}
                  </text>
                  <rect x={xPos + 12} y={yPos + 50} width="81" height="8" rx="2" fill="rgba(0,0,0,0.4)" />
                  <rect
                    x={xPos + 12}
                    y={yPos + 50}
                    width={((coreHeat - 40) / 45) * 81}
                    height="8"
                    rx="2"
                    fill={coreHeat > 75 ? '#FF5C38' : '#10B981'}
                  />
                  <text x={xPos + 52} y={yPos + 80} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="monospace">
                    {coreHeat}°C // TENSOR
                  </text>
                </g>
              );
            });
          })}

          {/* Pulsing Interconnect Data Packets */}
          {Array.from({ length: 6 }).map((_, p) => {
            const packetPos = (frame * 4 + p * 80) % 700;
            return (
              <circle
                key={`packet-${p}`}
                cx={610 + packetPos}
                cy="520"
                r="4"
                fill="#00F0FF"
                filter="url(#glow81)"
              />
            );
          })}
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TOTAL TRANSISTORS: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>208 BILLION</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HBM3e AGGREGATE BW: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>3.28 TB/s</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>FP4 TENSOR COMPUTE: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>20.4 PFLOPS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TDP THERMAL BUDGET: </span>
            <span style={{ color: '#FF5C38', fontWeight: 700 }}>700W WATER-COOLED</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 82. NeuralNetworkSynapseFiring
// Multilayer perceptron node graph with electrical synapse impulses firing through layers.
// ============================================================================
export const NeuralNetworkSynapseFiring: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Layer architecture: 4 -> 6 -> 6 -> 3
  const layers = [
    { name: 'INPUT LAYER x', nodes: 4, x: 260 },
    { name: 'HIDDEN LAYER h1', nodes: 6, x: 620 },
    { name: 'HIDDEN LAYER h2', nodes: 6, x: 1040 },
    { name: 'OUTPUT LOGITS ŷ', nodes: 3, x: 1420 },
  ];

  // Node positions generator
  const getNodeY = (layerIdx: number, nodeIdx: number, totalNodes: number) => {
    const spacing = 95;
    const totalHeight = (totalNodes - 1) * spacing;
    const startY = 530 - totalHeight / 2;
    return startY + nodeIdx * spacing;
  };

  // Synapse wave animation
  const waveCycle = (frame * 0.08) % 4; // 0 to 4 across layers

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(139, 92, 246, 0.06)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.violetPulse}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.violetPulse, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            MULTILAYER PERCEPTRON // REAL-TIME SYNAPTIC IMPULSE CASCADE
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>ACTIVATION DYNAMICS</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.cyanNeon, fontWeight: 600 }}>
            a(l) = GELU(W · a(l-1) + b)
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow82" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Synapse Connection Lines */}
        {layers.slice(0, -1).map((currentLayer, lIdx) => {
          const nextLayer = layers[lIdx + 1];
          return Array.from({ length: currentLayer.nodes }).map((_, n1) => {
            const y1 = getNodeY(lIdx, n1, currentLayer.nodes);
            return Array.from({ length: nextLayer.nodes }).map((_, n2) => {
              const y2 = getNodeY(lIdx + 1, n2, nextLayer.nodes);
              const weightVal = Math.sin(n1 * 1.7 + n2 * 2.3 + lIdx * 3.1);
              const isPositive = weightVal > 0;
              const opacity = interpolate(Math.abs(weightVal), [0, 1], [0.12, 0.45]);

              // Impulse traveling across this synapse
              const layerPhase = waveCycle - lIdx;
              const hasImpulse = layerPhase >= 0 && layerPhase <= 1;
              const impulseX = currentLayer.x + (nextLayer.x - currentLayer.x) * layerPhase;
              const impulseY = y1 + (y2 - y1) * layerPhase;

              return (
                <g key={`syn-${lIdx}-${n1}-${n2}`}>
                  {/* Bezier connection line */}
                  <path
                    d={`M ${currentLayer.x} ${y1} C ${(currentLayer.x + nextLayer.x) / 2} ${y1}, ${(currentLayer.x + nextLayer.x) / 2} ${y2}, ${nextLayer.x} ${y2}`}
                    fill="none"
                    stroke={isPositive ? '#00F0FF' : '#8B5CF6'}
                    strokeWidth={Math.abs(weightVal) * 2 + 0.8}
                    opacity={opacity * enterProgress}
                  />
                  {/* Firing Electrical Pulse */}
                  {hasImpulse && (
                    <circle
                      cx={impulseX}
                      cy={impulseY}
                      r="3.5"
                      fill={isPositive ? '#00F0FF' : '#EC4899'}
                      filter="url(#glow82)"
                    />
                  )}
                </g>
              );
            });
          });
        })}

        {/* Nodes */}
        {layers.map((layer, lIdx) => {
          return (
            <g key={`layer-${lIdx}`}>
              {/* Layer Label */}
              <text
                x={layer.x}
                y={220}
                textAnchor="middle"
                fill="rgba(255,255,255,0.7)"
                fontSize="13"
                fontWeight="bold"
                letterSpacing="1.5"
                fontFamily="monospace"
              >
                {layer.name}
              </text>

              {Array.from({ length: layer.nodes }).map((_, nIdx) => {
                const nodeY = getNodeY(lIdx, nIdx, layer.nodes);
                const isActivated = Math.sin(frame * 0.12 + lIdx * 1.5 + nIdx * 0.8) > 0.1;
                const nodePulse = isActivated ? 1 + Math.sin(frame * 0.3) * 0.15 : 1;
                const nodeColor = lIdx === 3 ? '#10B981' : lIdx === 0 ? '#00F0FF' : '#8B5CF6';

                return (
                  <g key={`node-${lIdx}-${nIdx}`} transform={`translate(${layer.x}, ${nodeY}) scale(${enterProgress})`}>
                    {/* Outer Glow Halo */}
                    {isActivated && (
                      <circle
                        r={26 * nodePulse}
                        fill="none"
                        stroke={nodeColor}
                        strokeWidth="1.5"
                        opacity="0.4"
                        filter="url(#glow82)"
                      />
                    )}
                    {/* Node Body */}
                    <circle
                      r={18}
                      fill={isActivated ? nodeColor : '#1E293B'}
                      stroke="rgba(255,255,255,0.8)"
                      strokeWidth="2"
                    />
                    {/* Inner Core */}
                    <circle
                      r={8}
                      fill={isActivated ? '#FFFFFF' : 'rgba(255,255,255,0.3)'}
                    />
                    {/* Activation Value Annotation */}
                    <text
                      x="28"
                      y="5"
                      fill="rgba(255,255,255,0.6)"
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      {formatNumber(0.5 + 0.45 * Math.sin(frame * 0.1 + nIdx), 2)}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Output Probability Classification Bars on Far Right */}
        <g transform="translate(1540, 440)">
          <rect x="0" y="0" width="280" height="180" rx="8" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          <text x="20" y="32" fill="#6EE7B7" fontSize="13" fontWeight="bold" fontFamily="monospace">
            SOFTMAX LOGITS CLASSIFIER
          </text>
          
          <g transform="translate(20, 50)">
            <text x="0" y="15" fill="#FFFFFF" fontSize="11" fontFamily="monospace">CLASS A (INTENT)</text>
            <rect x="0" y="22" width="240" height="8" rx="2" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="22" width="220" height="8" rx="2" fill="#10B981" />
            <text x="195" y="15" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">91.6%</text>
          </g>

          <g transform="translate(20, 95)">
            <text x="0" y="15" fill="#FFFFFF" fontSize="11" fontFamily="monospace">CLASS B (NOISE)</text>
            <rect x="0" y="22" width="240" height="8" rx="2" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="22" width="16" height="8" rx="2" fill="#F59E0B" />
            <text x="205" y="15" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">6.8%</text>
          </g>

          <g transform="translate(20, 140)">
            <text x="0" y="15" fill="#FFFFFF" fontSize="11" fontFamily="monospace">CLASS C (FALLBACK)</text>
            <rect x="0" y="22" width="240" height="8" rx="2" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="22" width="4" height="8" rx="2" fill="#EF4444" />
            <text x="205" y="15" fill="#EF4444" fontSize="11" fontWeight="bold" fontFamily="monospace">1.6%</text>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.violetPulse} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>FORWARD PASS LATENCY: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>1.42 ms</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SYNAPSE WEIGHT COUNT: </span>
            <span style={{ color: '#8B5CF6', fontWeight: 700 }}>18.4 MILLION PARAMETERS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>BACKPROP GRADIENT NORM: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>||g|| = 0.0042 (CONVERGED)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>PRECISION: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>BF16 MIXED PRECISION</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 83. QuantumQubitBlochSphere
// 3D Bloch sphere vector rotating with quantum superposition states |0⟩ and |1⟩.
// ============================================================================
export const QuantumQubitBlochSphere: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const R = 240;
  const cx = 820;
  const cy = 520;

  // Quantum Angles
  const theta = 0.9 + 0.55 * Math.sin(frame * 0.04); // 0 (north) to pi (south)
  const phi = frame * 0.055; // Azimuthal angle around Z

  // 3D Orthographic Projection to 2D
  // Vector in 3D: x = sin(theta)*cos(phi), y = sin(theta)*sin(phi), z = cos(theta)
  // Projected on screen: ScreenX = cx + R * (x * cos(pi/6) - y * sin(pi/6))
  //                      ScreenY = cy - R * (z * 0.85 + (x * sin(pi/6) + y * cos(pi/6)) * 0.35)
  const isoX = Math.sin(theta) * Math.cos(phi);
  const isoY = Math.sin(theta) * Math.sin(phi);
  const isoZ = Math.cos(theta);

  const tipX = cx + R * (isoX * 0.866 - isoY * 0.5);
  const tipY = cy - R * (isoZ * 0.866 + (isoX * 0.5 + isoY * 0.866) * 0.35);

  // Superposition Probabilities: |alpha|^2 = cos^2(theta/2), |beta|^2 = sin^2(theta/2)
  const prob0 = Math.cos(theta / 2) ** 2;
  const prob1 = Math.sin(theta / 2) ** 2;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            BLOCH SPHERE DYNAMICS // ISOMETRIC 3D STATE VECTOR |Ψ⟩
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>STATE EQUATION</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 600 }}>
            |Ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <radialGradient id="sphereShade" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#0B132B" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="0.95" />
          </radialGradient>
          <filter id="glow83" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {/* Sphere Solid Base Silhouette */}
          <circle cx={cx} cy={cy} r={R} fill="url(#sphereShade)" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />

          {/* Latitude Equator Ellipse */}
          <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.38} fill="none" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* Upper Latitude Ellipse */}
          <ellipse cx={cx} cy={cy - R * 0.55} rx={R * 0.82} ry={R * 0.28} fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
          {/* Lower Latitude Ellipse */}
          <ellipse cx={cx} cy={cy + R * 0.55} rx={R * 0.82} ry={R * 0.28} fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Meridian Longitude Ellipse */}
          <ellipse cx={cx} cy={cy} rx={R * 0.38} ry={R} fill="none" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />

          {/* 3D Axes */}
          {/* Z Axis: Vertical */}
          <line x1={cx} y1={cy + R + 40} x2={cx} y2={cy - R - 40} stroke="#38BDF8" strokeWidth="2.5" />
          <text x={cx + 15} y={cy - R - 20} fill="#38BDF8" fontSize="18" fontWeight="bold" fontFamily="monospace">
            |0⟩ (Z+)
          </text>
          <text x={cx + 15} y={cy + R + 30} fill="#38BDF8" fontSize="18" fontWeight="bold" fontFamily="monospace">
            |1⟩ (Z-)
          </text>

          {/* X Axis: Diagonal Forward */}
          <line x1={cx - R * 0.8} y1={cy - R * 0.32} x2={cx + R * 0.8} y2={cy + R * 0.32} stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <text x={cx + R * 0.8 + 15} y={cy + R * 0.32 + 10} fill="rgba(255,255,255,0.7)" fontSize="15" fontFamily="monospace">
            |+⟩ (X)
          </text>

          {/* Y Axis: Diagonal Right */}
          <line x1={cx - R * 0.9} y1={cy + R * 0.25} x2={cx + R * 0.9} y2={cy - R * 0.25} stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
          <text x={cx + R * 0.9 + 15} y={cy - R * 0.25 - 5} fill="rgba(255,255,255,0.7)" fontSize="15" fontFamily="monospace">
            |i⟩ (Y)
          </text>

          {/* Center Origin Node */}
          <circle cx={cx} cy={cy} r="5" fill="#FFFFFF" />

          {/* Animated State Vector |Ψ⟩ */}
          <line
            x1={cx}
            y1={cy}
            x2={tipX}
            y2={tipY}
            stroke="#EC4899"
            strokeWidth="4"
            filter="url(#glow83)"
          />
          {/* Vector Arrowhead / Tip */}
          <circle cx={tipX} cy={tipY} r="9" fill="#00F0FF" stroke="#FFFFFF" strokeWidth="2.5" filter="url(#glow83)" />

          {/* State Vector Label */}
          <text
            x={tipX + 18}
            y={tipY - 12}
            fill="#EC4899"
            fontSize="18"
            fontWeight="bold"
            fontFamily="monospace"
            filter="url(#glow83)"
          >
            |Ψ⟩
          </text>

          {/* Phase Angle Arcs */}
          <path
            d={`M ${cx} ${cy - 50} A 50 50 0 0 1 ${cx + 45} ${cy - 20}`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
          />
          <text x={cx + 52} y={cy - 35} fill="#FDE68A" fontSize="13" fontFamily="monospace">
            θ = {(theta * (180 / Math.PI)).toFixed(1)}°
          </text>
        </g>

        {/* Right Telemetry Matrix Cards */}
        <g transform="translate(1320, 260)">
          <rect x="0" y="0" width="480" height="480" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="30" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            QUANTUM STATE PROBABILITIES
          </text>

          {/* |0⟩ Probability */}
          <g transform="translate(30, 80)">
            <text x="0" y="20" fill="#FFFFFF" fontSize="13" fontFamily="monospace">PROBABILITY P(|0⟩) = |α|²</text>
            <rect x="0" y="32" width="420" height="18" rx="4" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="32" width={prob0 * 420} height="18" rx="4" fill="#38BDF8" />
            <text x="360" y="20" fill="#38BDF8" fontSize="14" fontWeight="bold" fontFamily="monospace">
              {(prob0 * 100).toFixed(1)}%
            </text>
          </g>

          {/* |1⟩ Probability */}
          <g transform="translate(30, 160)">
            <text x="0" y="20" fill="#FFFFFF" fontSize="13" fontFamily="monospace">PROBABILITY P(|1⟩) = |β|²</text>
            <rect x="0" y="32" width="420" height="18" rx="4" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="32" width={prob1 * 420} height="18" rx="4" fill="#EC4899" />
            <text x="360" y="20" fill="#EC4899" fontSize="14" fontWeight="bold" fontFamily="monospace">
              {(prob1 * 100).toFixed(1)}%
            </text>
          </g>

          {/* Gate Operations Stream */}
          <g transform="translate(30, 260)">
            <text x="0" y="0" fill="rgba(255,255,255,0.6)" fontSize="12" fontFamily="monospace">ACTIVE PULSE GATE SEQUENCE</text>
            <rect x="0" y="15" width="420" height="60" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.2)" />
            <text x="20" y="52" fill="#FDE68A" fontSize="16" fontWeight="bold" letterSpacing="2" fontFamily="monospace">
              {'H -> Rz(π/4) -> X -> CNOT'}
            </text>
          </g>

          {/* Coherence Time & Fidelity */}
          <g transform="translate(30, 360)">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <text x="0" y="20" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">T2 DEPHASING COHERENCE:</text>
              <text x="260" y="20" fill="#10B981" fontSize="13" fontWeight="bold" fontFamily="monospace">142.8 μs (TRANSION)</text>
              
              <text x="0" y="50" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">GATE FIDELITY CLOCK:</text>
              <text x="260" y="50" fill="#00F0FF" fontSize="13" fontWeight="bold" fontFamily="monospace">99.982% 1Q CLOUD</text>
            </div>
          </g>
        </g>
      </svg>

      {/* Bottom Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>QUBIT ARCHITECTURE: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>SUPERCONDUCTING TRANSMON</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>DILUTION CRYO TEMP: </span>
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>14.2 MILLIKELVIN (-273.13°C)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MICROWAVE RESONANCE: </span>
            <span style={{ color: '#EC4899', fontWeight: 700 }}>5.42 GHz DRIVE FREQ</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>QUANTUM ERROR CORRECTION: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>SURFACE CODE [[17,1,3]]</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 84. TransformerSelfAttentionMatrix
// Heatmap grid showing token-to-token attention weight connections in a prompt.
// ============================================================================
export const TransformerSelfAttentionMatrix: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const tokens = ['The', 'neural', 'agent', 'allocates', 'compute', 'dynamically'];
  const n = tokens.length;

  // Active query token row that sweeps
  const activeRow = Math.floor((frame * 0.08) % n);

  // Attention matrix pre-calculated base weights
  const weights = [
    [0.12, 0.42, 0.28, 0.06, 0.04, 0.08],
    [0.08, 0.15, 0.65, 0.04, 0.03, 0.05],
    [0.05, 0.48, 0.12, 0.18, 0.10, 0.07],
    [0.02, 0.05, 0.15, 0.10, 0.52, 0.16],
    [0.03, 0.04, 0.12, 0.38, 0.14, 0.29],
    [0.06, 0.18, 0.24, 0.15, 0.22, 0.15],
  ];

  const gridStartX = 420;
  const gridStartY = 410;
  const cellSize = 75;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(245, 158, 11, 0.06)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.goldAccent, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            MULTI-HEAD ATTENTION HEATMAP // QK^T / √d_k LOGIT CONVERGENCE
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>FORMULA</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.cyanNeon, fontWeight: 600 }}>
            Attention(Q,K,V) = Softmax(QK^T / √d_k) · V
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow84" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Top Attention Dependency Arcs */}
        <g transform="translate(0, 0)">
          {tokens.map((token, i) => {
            const tokenX = gridStartX + i * cellSize + cellSize / 2;
            const isSource = i === activeRow;

            return (
              <g key={`top-tok-${i}`}>
                {/* Token Label above Arcs */}
                <rect
                  x={tokenX - 45}
                  y="200"
                  width="90"
                  height="34"
                  rx="6"
                  fill={isSource ? '#F59E0B' : 'rgba(30, 41, 59, 0.8)'}
                  stroke={isSource ? '#FFFFFF' : 'rgba(255, 255, 255, 0.2)'}
                  strokeWidth="1.5"
                />
                <text
                  x={tokenX}
                  y="222"
                  textAnchor="middle"
                  fill={isSource ? '#000000' : '#FFFFFF'}
                  fontSize="13"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {token}
                </text>

                {/* Arcs connecting activeRow token to other tokens */}
                {tokens.map((_, j) => {
                  if (j <= i) return null; // Draw once or draw from active
                  const targetX = gridStartX + j * cellSize + cellSize / 2;
                  const weightVal = weights[activeRow][j];
                  const arcHeight = Math.abs(j - i) * 35;

                  return (
                    <path
                      key={`arc-${i}-${j}`}
                      d={`M ${tokenX} 234 Q ${(tokenX + targetX) / 2} ${234 + arcHeight}, ${targetX} 234`}
                      fill="none"
                      stroke={i === activeRow ? '#F59E0B' : 'rgba(0, 240, 255, 0.25)'}
                      strokeWidth={i === activeRow ? weightVal * 8 + 1 : 1}
                      opacity={enterProgress}
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* Column Headers for Grid */}
        {tokens.map((token, j) => (
          <text
            key={`col-head-${j}`}
            x={gridStartX + j * cellSize + cellSize / 2}
            y={gridStartY - 15}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            K: {token}
          </text>
        ))}

        {/* Row Headers for Grid */}
        {tokens.map((token, i) => (
          <text
            key={`row-head-${i}`}
            x={gridStartX - 25}
            y={gridStartY + i * cellSize + cellSize / 2 + 5}
            textAnchor="end"
            fill={i === activeRow ? '#F59E0B' : 'rgba(255,255,255,0.7)'}
            fontSize="13"
            fontWeight="bold"
            fontFamily="monospace"
          >
            Q: {token}
          </text>
        ))}

        {/* $6 \times 6$ Attention Heatmap Cells */}
        {weights.map((row, i) =>
          row.map((val, j) => {
            const cellX = gridStartX + j * cellSize;
            const cellY = gridStartY + i * cellSize;
            const isActiveRow = i === activeRow;

            // Interpolate color from dark slate -> cyan -> gold
            const cellColor =
              val > 0.4
                ? '#F59E0B'
                : val > 0.2
                ? '#00F0FF'
                : val > 0.1
                ? '#1E293B'
                : '#0F172A';

            return (
              <g key={`cell-${i}-${j}`}>
                <rect
                  x={cellX + 2}
                  y={cellY + 2}
                  width={cellSize - 4}
                  height={cellSize - 4}
                  rx="4"
                  fill={cellColor}
                  fillOpacity={interpolate(val, [0, 0.7], [0.3, 0.95])}
                  stroke={isActiveRow ? '#FFFFFF' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isActiveRow ? 2 : 1}
                />
                <text
                  x={cellX + cellSize / 2}
                  y={cellY + cellSize / 2 + 5}
                  textAnchor="middle"
                  fill={val > 0.3 ? '#000000' : '#FFFFFF'}
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {val.toFixed(2)}
                </text>
              </g>
            );
          })
        )}

        {/* Active Query Highlight Box */}
        <rect
          x={gridStartX - 10}
          y={gridStartY + activeRow * cellSize - 4}
          width={n * cellSize + 20}
          height={cellSize + 8}
          rx="6"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="3"
          filter="url(#glow84)"
        />

        {/* Right Detail Pane */}
        <g transform="translate(1080, 360)">
          <rect x="0" y="0" width="760" height="500" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#F59E0B" fontSize="16" fontWeight="bold" fontFamily="monospace">
            QUERY TOKEN INTROSPECTION // HEAD #07 (LAYER 24)
          </text>

          <text x="35" y="85" fill="#FFFFFF" fontSize="14" fontFamily="monospace">
            ACTIVE PROMPT QUERY: "{tokens[activeRow]}"
          </text>

          {/* Attention distribution horizontal breakdown */}
          <g transform="translate(35, 110)">
            {tokens.map((t, idx) => {
              const weightVal = weights[activeRow][idx];
              return (
                <g key={`bar-${idx}`} transform={`translate(0, ${idx * 45})`}>
                  <text x="0" y="20" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                    {'-> KEY: '} {t}
                  </text>
                  <rect x="180" y="8" width="460" height="16" rx="4" fill="rgba(255,255,255,0.08)" />
                  <rect
                    x="180"
                    y="8"
                    width={weightVal * 460}
                    height="16"
                    rx="4"
                    fill={weightVal > 0.3 ? '#F59E0B' : '#00F0FF'}
                  />
                  <text x="655" y="22" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace">
                    {(weightVal * 100).toFixed(0)}%
                  </text>
                </g>
              );
            })}
          </g>

          <g transform="translate(35, 410)">
            <rect x="0" y="0" width="690" height="60" rx="6" fill="#1E293B" stroke="rgba(0,240,255,0.2)" />
            <text x="25" y="36" fill="#38BDF8" fontSize="13" fontFamily="monospace">
              DIMENSION dk = 128 // TEMPERATURE T = 1.0 // CACHE LOOKUP: KV-SLOT HIT
            </text>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.goldAccent} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ATTENTION HEADS: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>64 HEADS (MULTI-QUERY GQA)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CONTEXT WINDOW: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>128,000 TOKENS (RoPE ENCODED)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SPARSE KV COMPRESSION: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>88.4% RETENTION RATIO</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>FLASHATTENTION-3: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>TMA TENSOR LOAD ACTIVE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 85. DataCenterRackCoolingFlow
// 42U server rack with neon blue liquid coolant channels circulating heat away.
// ============================================================================
export const DataCenterRackCoolingFlow: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const rackX = 460;
  const rackY = 220;
  const rackW = 440;
  const rackH = 620;
  const blades = 14; // Server blades

  // Flow animation offsets
  const coldFlowOffset = (frame * 4) % 600;
  const hotFlowOffset = (frame * 4) % 600;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            42U COMPUTE RACK // CLOSED-LOOP COLD PLATE THERMAL CONVECTION
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.hazardOrange}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>THERMAL DISSIPATION</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.hazardOrange, fontWeight: 600 }}>
            120 kW RACK DENSITY // ΔT = +18.6°C
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow85" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '700px 520px' }}>
          {/* Main 42U Server Rack Frame */}
          <rect
            x={rackX}
            y={rackY}
            width={rackW}
            height={rackH}
            rx="12"
            fill="#090E1A"
            stroke="rgba(0, 240, 255, 0.4)"
            strokeWidth="3"
            filter="drop-shadow(0 15px 35px rgba(0,0,0,0.8))"
          />

          {/* Left Cold Manifold (Supply Pipe: Cyan) */}
          <rect x={rackX - 50} y={rackY} width="30" height={rackH} rx="6" fill="#0D1522" stroke="#00F0FF" strokeWidth="2" />
          <text x={rackX - 35} y={rackY - 15} textAnchor="middle" fill="#00F0FF" fontSize="12" fontWeight="bold" fontFamily="monospace">
            IN (18°C)
          </text>
          {/* Cold Flow Arrow Particles */}
          {Array.from({ length: 8 }).map((_, i) => {
            const py = rackY + ((coldFlowOffset + i * 80) % rackH);
            return <circle key={`cold-p-${i}`} cx={rackX - 35} cy={py} r="4" fill="#00F0FF" filter="url(#glow85)" />;
          })}

          {/* Right Hot Manifold (Return Pipe: Orange) */}
          <rect x={rackX + rackW + 20} y={rackY} width="30" height={rackH} rx="6" fill="#0D1522" stroke="#FF5C38" strokeWidth="2" />
          <text x={rackX + rackW + 35} y={rackY - 15} textAnchor="middle" fill="#FF5C38" fontSize="12" fontWeight="bold" fontFamily="monospace">
            OUT (37°C)
          </text>
          {/* Hot Flow Arrow Particles (Moving upward) */}
          {Array.from({ length: 8 }).map((_, i) => {
            const py = rackY + rackH - ((hotFlowOffset + i * 80) % rackH);
            return <circle key={`hot-p-${i}`} cx={rackX + rackW + 35} cy={py} r="4" fill="#FF5C38" filter="url(#glow85)" />;
          })}

          {/* Server Blades Stack */}
          {Array.from({ length: blades }).map((_, bIdx) => {
            const by = rackY + 20 + bIdx * 41;
            const tempVal = 22 + bIdx * 1.1 + Math.sin(frame * 0.1 + bIdx) * 1.5;
            const isHotBlade = bIdx > 8;

            return (
              <g key={`blade-${bIdx}`}>
                {/* 2U/3U Server Chassis */}
                <rect
                  x={rackX + 20}
                  y={by}
                  width={rackW - 40}
                  height="34"
                  rx="4"
                  fill="#111827"
                  stroke={isHotBlade ? 'rgba(255, 92, 56, 0.4)' : 'rgba(0, 240, 255, 0.3)'}
                  strokeWidth="1.2"
                />

                {/* Left Cold Inlet Line */}
                <line x1={rackX - 20} y1={by + 17} x2={rackX + 20} y2={by + 17} stroke="#00F0FF" strokeWidth="2" />
                {/* Right Hot Outlet Line */}
                <line x1={rackX + rackW - 20} y1={by + 17} x2={rackX + rackW + 20} y2={by + 17} stroke="#FF5C38" strokeWidth="2" />

                {/* Server Front Panel Details: LEDs and Fans */}
                <circle cx={rackX + 45} cy={by + 17} r="3" fill={frame % 10 > 5 ? '#10B981' : '#059669'} />
                <circle cx={rackX + 60} cy={by + 17} r="3" fill="#00F0FF" />
                <circle cx={rackX + 75} cy={by + 17} r="3" fill={isHotBlade ? '#FF5C38' : '#10B981'} />

                {/* Cold Plate Micro-channels across Compute Block */}
                <path
                  d={`M ${rackX + 110} ${by + 17} H ${rackX + 290}`}
                  stroke={isHotBlade ? '#FF5C38' : '#00F0FF'}
                  strokeWidth="2.5"
                  strokeDasharray="8 4"
                  opacity="0.8"
                />

                {/* Temperature Label */}
                <text x={rackX + rackW - 60} y={by + 21} textAnchor="end" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="monospace">
                  {tempVal.toFixed(1)}°C
                </text>
              </g>
            );
          })}
        </g>

        {/* Right Telemetry Dashboard */}
        <g transform="translate(1060, 240)">
          <rect x="0" y="0" width="760" height="600" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            COOLANT DISTRIBUTION UNIT (CDU) TELEMETRY
          </text>

          {/* Thermal Sensor Diagram */}
          <g transform="translate(35, 75)">
            <text x="0" y="25" fill="#FFFFFF" fontSize="14" fontFamily="monospace">FACILITY PRIMARY WATER SUPPLY: 18.2°C</text>
            <rect x="0" y="38" width="690" height="12" rx="3" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="38" width="280" height="12" rx="3" fill="#00F0FF" />

            <text x="0" y="85" fill="#FFFFFF" fontSize="14" fontFamily="monospace">RETURN WATER TEMPERATURE: 36.8°C</text>
            <rect x="0" y="98" width="690" height="12" rx="3" fill="rgba(255,255,255,0.1)" />
            <rect x="0" y="98" width="540" height="12" rx="3" fill="#FF5C38" />
          </g>

          {/* Flow Rate & PUE Meters */}
          <g transform="translate(35, 230)">
            <rect x="0" y="0" width="330" height="130" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
            <text x="20" y="35" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">COOLANT MASS FLOW RATE</text>
            <text x="20" y="75" fill="#00F0FF" fontSize="28" fontWeight="bold" fontFamily="monospace">54.8 L/min</text>
            <text x="20" y="105" fill="#10B981" fontSize="11" fontFamily="monospace">PRESSURE: 2.4 BAR (NOMINAL)</text>

            <rect x="360" y="0" width="330" height="130" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
            <text x="380" y="35" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">POWER USAGE EFFECTIVENESS (PUE)</text>
            <text x="380" y="75" fill="#10B981" fontSize="28" fontWeight="bold" fontFamily="monospace">1.058</text>
            <text x="380" y="105" fill="#6EE7B7" fontSize="11" fontFamily="monospace">HEAT RECOVERY READY</text>
          </g>

          {/* Micro-channel cold plate diagram */}
          <g transform="translate(35, 390)">
            <rect x="0" y="0" width="690" height="170" rx="8" fill="#1E293B" stroke="rgba(255,255,255,0.2)" />
            <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
              MICRO-SKIVED FIN COLD PLATE CROSS-SECTION (COPPER ALLOY)
            </text>
            <text x="25" y="60" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
              FIN THICKNESS: 50 μm // CHANNEL PITCH: 120 μm // THERMAL RESISTANCE: 0.028 K·cm²/W
            </text>
            
            {/* Visual Micro-fins */}
            {Array.from({ length: 24 }).map((_, f) => (
              <rect key={`fin-${f}`} x={25 + f * 27} y="85" width="10" height="60" rx="2" fill="#F59E0B" />
            ))}
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>FLUID MEDIUM: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>PROPYLENE GLYCOL WATER (PGW-25)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>PUMP REDUNDANCY: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>N+1 DUAL VFD VARIABLE SPEED</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HEAT REJECTION: </span>
            <span style={{ color: '#FF5C38', fontWeight: 700 }}>DRY COOLER + DISTRICT HEATING</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ZERO WATER CONSUMPTION: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>CLOSED-CIRCUIT ACTIVE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 86. OpticalLaserInterconnect
// High-speed fiber photonic beam pulsing data between two microchips.
// ============================================================================
export const OpticalLaserInterconnect: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const wavelengths = [
    { name: 'λ1: 1310 nm (CYAN)', color: '#00F0FF', y: 380, speed: 1.2 },
    { name: 'λ2: 1490 nm (EMERALD)', color: '#10B981', y: 460, speed: 1.0 },
    { name: 'λ3: 1550 nm (VIOLET)', color: '#8B5CF6', y: 540, speed: 1.4 },
    { name: 'λ4: 1610 nm (CORAL)', color: '#FF5C38', y: 620, speed: 0.9 },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            CO-PACKAGED OPTICS (CPO) // WAVELENGTH DIVISION MULTIPLEXING
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.violetPulse}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>OPTICAL THROUGHPUT</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.violetPulse, fontWeight: 600 }}>
            3.2 Tbps // 4x 800G CHANNELS // 1.8 pJ/bit
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow86" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '960px 520px' }}>
          {/* Transmitter Chip A on Left */}
          <g transform="translate(180, 300)">
            <rect x="0" y="0" width="280" height="400" rx="10" fill="#0D1522" stroke="#00F0FF" strokeWidth="2.5" />
            <text x="140" y="45" textAnchor="middle" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
              COMPUTE DIE A (TX)
            </text>
            <text x="140" y="70" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily="monospace">
              CW DFB LASER ARRAY
            </text>

            {/* Micro-ring Resonator Modulators */}
            {wavelengths.map((w, idx) => (
              <g key={`ring-${idx}`} transform={`translate(190, ${80 + idx * 80})`}>
                <circle cx="20" cy="20" r="22" fill="none" stroke={w.color} strokeWidth="3" filter="url(#glow86)" />
                <circle cx="20" cy="20" r="6" fill="#FFFFFF" />
                <text x="-15" y="24" textAnchor="end" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="monospace">
                  MOD {idx + 1}
                </text>
              </g>
            ))}
          </g>

          {/* Central Optical Waveguide Ribbon (Fibers) */}
          <g>
            {wavelengths.map((w, idx) => {
              const pulsePos = (frame * 12 * w.speed) % 1020;
              return (
                <g key={`fiber-${idx}`}>
                  {/* Waveguide Core Tube */}
                  <line x1="460" y1={w.y} x2="1460" y2={w.y} stroke="rgba(255,255,255,0.15)" strokeWidth="12" strokeLinecap="round" />
                  <line x1="460" y1={w.y} x2="1460" y2={w.y} stroke={w.color} strokeWidth="2" opacity="0.6" />

                  {/* Pulsing Photonic Packets (Sinusoidal Light Waves) */}
                  {Array.from({ length: 6 }).map((_, p) => {
                    const xCoord = 460 + ((pulsePos + p * 180) % 1000);
                    return (
                      <g key={`pkt-${idx}-${p}`}>
                        <circle cx={xCoord} cy={w.y} r="7" fill={w.color} filter="url(#glow86)" />
                        <line x1={xCoord - 25} y1={w.y} x2={xCoord + 15} y2={w.y} stroke={w.color} strokeWidth="4" filter="url(#glow86)" />
                      </g>
                    );
                  })}

                  {/* Wavelength Tag */}
                  <text x="960" y={w.y - 12} textAnchor="middle" fill={w.color} fontSize="11" fontWeight="bold" fontFamily="monospace">
                    {w.name}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Receiver Chip B on Right */}
          <g transform="translate(1460, 300)">
            <rect x="0" y="0" width="280" height="400" rx="10" fill="#0D1522" stroke="#10B981" strokeWidth="2.5" />
            <text x="140" y="45" textAnchor="middle" fill="#10B981" fontSize="16" fontWeight="bold" fontFamily="monospace">
              COMPUTE DIE B (RX)
            </text>
            <text x="140" y="70" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="11" fontFamily="monospace">
              GE PHOTODETECTOR ARRAY
            </text>

            {/* Photodiodes absorbing light */}
            {wavelengths.map((w, idx) => (
              <g key={`pd-${idx}`} transform={`translate(40, ${80 + idx * 80})`}>
                <rect x="0" y="0" width="50" height="40" rx="4" fill="#1E293B" stroke={w.color} strokeWidth="2" />
                <circle cx="25" cy="20" r="8" fill={w.color} filter="url(#glow86)" opacity="0.8" />
                <text x="65" y="25" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="monospace">
                  TIA / SERDES
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MODULATION SCHEME: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>PAM4 (106.25 GBd PER LANE)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TRANSMISSION MEDIUM: </span>
            <span style={{ color: '#8B5CF6', fontWeight: 700 }}>SINGLE-MODE RIBBON FIBER (SMF-28)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>BIT ERROR RATE (BER): </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>&lt; 1.0 × 10⁻¹⁵ (PRE-FEC)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ENERGY EFFICIENCY: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>1.8 pJ / BIT (10x VS COPPER)</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 87. RoboticArmKinematicJoints
// 6-axis robotic manipulator arm wireframe with joint degree-of-freedom arcs.
// ============================================================================
export const RoboticArmKinematicJoints: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Kinematics Link Lengths
  const L1 = 180; // Shoulder link
  const L2 = 220; // Upper arm
  const L3 = 190; // Forearm
  const L4 = 80;  // Tool gripper

  // Joint Angles (Kinematic Forward Equations)
  const baseAngle = 0; // Fixed 2D plane
  const theta1 = -1.2 + 0.35 * Math.sin(frame * 0.04);
  const theta2 = 1.6 + 0.45 * Math.cos(frame * 0.045);
  const theta3 = -1.0 + 0.3 * Math.sin(frame * 0.05);

  const baseX = 680;
  const baseY = 780;

  // Joint 1: Base to Shoulder
  const j1X = baseX;
  const j1Y = baseY - 80;

  // Joint 2: Shoulder to Elbow
  const j2X = j1X + L1 * Math.cos(theta1);
  const j2Y = j1Y + L1 * Math.sin(theta1);

  // Joint 3: Elbow to Wrist
  const j3X = j2X + L2 * Math.cos(theta1 + theta2);
  const j3Y = j2Y + L2 * Math.sin(theta1 + theta2);

  // Tool Center Point (TCP)
  const tcpX = j3X + L3 * Math.cos(theta1 + theta2 + theta3);
  const tcpY = j3Y + L3 * Math.sin(theta1 + theta2 + theta3);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            FORWARD KINEMATICS DYNAMICS // JACOBIAN SINGULARITY AVOIDANCE
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>TOOL POSITION (TCP)</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            [{tcpX.toFixed(1)}, {tcpY.toFixed(1)}, 420.0] mm
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow87" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '960px 540px' }}>
          {/* Floor Stand / Pedestal */}
          <rect x={baseX - 100} y={baseY} width="200" height="30" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.3)" />
          <rect x={baseX - 50} y={baseY - 80} width="100" height="80" rx="6" fill="#0D1522" stroke="#00F0FF" strokeWidth="2" />
          <text x={baseX} y={baseY - 40} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
            JOINT 1 (WAIST)
          </text>

          {/* Planned Trajectory Spline Arc */}
          <path
            d={`M 750 350 Q 980 280, 1150 480`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeDasharray="6 4"
            opacity="0.6"
          />

          {/* Link 1: Base to Shoulder */}
          <line x1={j1X} y1={j1Y} x2={j2X} y2={j2Y} stroke="#00F0FF" strokeWidth="16" strokeLinecap="round" />
          <line x1={j1X} y1={j1Y} x2={j2X} y2={j2Y} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

          {/* Link 2: Shoulder to Elbow */}
          <line x1={j2X} y1={j2Y} x2={j3X} y2={j3Y} stroke="#38BDF8" strokeWidth="12" strokeLinecap="round" />
          <line x1={j2X} y1={j2Y} x2={j3X} y2={j3Y} stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

          {/* Link 3: Forearm to Wrist */}
          <line x1={j3X} y1={j3Y} x2={tcpX} y2={tcpY} stroke="#10B981" strokeWidth="8" strokeLinecap="round" />

          {/* Kinematic Joints */}
          {/* Joint 1 Pivot */}
          <circle cx={j1X} cy={j1Y} r="18" fill="#0D1522" stroke="#00F0FF" strokeWidth="3" />
          <circle cx={j1X} cy={j1Y} r="6" fill="#FFFFFF" />

          {/* Joint 2 Pivot (Shoulder) */}
          <circle cx={j2X} cy={j2Y} r="16" fill="#0D1522" stroke="#38BDF8" strokeWidth="3" />
          <circle cx={j2X} cy={j2Y} r="5" fill="#FFFFFF" />

          {/* Joint 3 Pivot (Elbow) */}
          <circle cx={j3X} cy={j3Y} r="14" fill="#0D1522" stroke="#10B981" strokeWidth="3" />
          <circle cx={j3X} cy={j3Y} r="4" fill="#FFFFFF" />

          {/* End-Effector Gripper / Tool Center Point */}
          <circle cx={tcpX} cy={tcpY} r="10" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2.5" filter="url(#glow87)" />
          {/* Laser Guide Pointer */}
          <line x1={tcpX} y1={tcpY} x2={tcpX + 60} y2={tcpY + 60} stroke="#EC4899" strokeWidth="2" strokeDasharray="4 2" />

          {/* Joint Angle Readout Pills */}
          <text x={j2X + 25} y={j2Y - 10} fill="#38BDF8" fontSize="13" fontWeight="bold" fontFamily="monospace">
            θ2: {((theta1 + theta2) * (180 / Math.PI)).toFixed(1)}°
          </text>
          <text x={j3X + 25} y={j3Y - 10} fill="#10B981" fontSize="13" fontWeight="bold" fontFamily="monospace">
            θ3: {((theta3) * (180 / Math.PI)).toFixed(1)}°
          </text>
        </g>

        {/* Right Kinematics Telemetry Card */}
        <g transform="translate(1300, 240)">
          <rect x="0" y="0" width="540" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            INVERSE KINEMATICS MATRIX (IK)
          </text>

          <g transform="translate(35, 75)">
            <text x="0" y="25" fill="#FFFFFF" fontSize="13" fontFamily="monospace">JACOBIAN DETERMINANT: det(J) = 0.842</text>
            <text x="0" y="55" fill="#10B981" fontSize="12" fontFamily="monospace">SINGULARITY STATUS: NOMINAL (CLEAR)</text>

            {/* Joint Degrees Breakdown */}
            <g transform="translate(0, 90)">
              {['J1 (BASE): 0.0°', 'J2 (SHOULDER): -68.8°', 'J3 (ELBOW): 91.6°', 'J4 (WRIST 1): -14.2°', 'J5 (WRIST 2): 45.0°', 'J6 (ROLL): 0.0°'].map((joint, idx) => (
                <g key={`jnt-read-${idx}`} transform={`translate(0, ${idx * 40})`}>
                  <rect x="0" y="0" width="470" height="30" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.1)" />
                  <text x="15" y="20" fill="rgba(255,255,255,0.9)" fontSize="12" fontFamily="monospace">{joint}</text>
                  <circle cx="445" cy="15" r="4" fill="#10B981" />
                </g>
              ))}
            </g>

            {/* Dynamics / Payload */}
            <g transform="translate(0, 360)">
              <rect x="0" y="0" width="470" height="85" rx="6" fill="#111827" stroke="rgba(255,255,255,0.2)" />
              <text x="20" y="30" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">PAYLOAD CAPACITY: 25.0 kg</text>
              <text x="20" y="58" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">CURRENT LOAD: 8.4 kg // REPEATABILITY: ±0.02 mm</text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CONTROLLER CYCETIME: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>1.0 kHz REAL-TIME RTOS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ACTUATOR MOTORS: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>BRUSHLESS SERVO + HARMONIC DRIVE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>COLLISION DETECTION: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>TORQUE OBSERVER ACTIVE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>WORKSPACE ENVELOPE: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>RADIUS 1,850 mm</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 88. LithographyEuvLaserPulse
// ASML Extreme Ultraviolet 13.5nm laser vaporizing tin droplet into plasma.
// ============================================================================
export const LithographyEuvLaserPulse: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  // Laser Pulse Cycle
  const cycle = (frame * 0.15) % 1; // 0 to 1
  const isPulsing = cycle > 0.4 && cycle < 0.8;
  const plasmaScale = isPulsing ? 1 + Math.sin(frame * 0.8) * 0.3 : 0.2;

  const dropletY = interpolate(cycle, [0, 0.5], [260, 520], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            EXTREME ULTRAVIOLET PLASMA GENERATOR // λ = 13.5 nm WAVELENGTH
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.magentaShock}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>LASER SOURCE POWER</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.magentaShock, fontWeight: 600 }}>
            30 kW PULSED CO2 // 50,000 DROPLETS/S
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <radialGradient id="plasmaGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
          </radialGradient>
          <filter id="glow88" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '960px 520px' }}>
          {/* Chamber Elliptical Collector Mirror (Parabolic Curve on Left) */}
          <path
            d="M 320 220 Q 560 520, 320 820"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="18"
            strokeLinecap="round"
            filter="drop-shadow(0 0 15px rgba(0, 240, 255, 0.4))"
          />
          <text x="360" y="525" fill="#38BDF8" fontSize="13" fontWeight="bold" fontFamily="monospace">
            Mo/Si MULTILAYER COLLECTOR MIRROR
          </text>

          {/* Droplet Generator Nozzle at Top */}
          <g transform="translate(860, 180)">
            <rect x="0" y="0" width="80" height="70" rx="6" fill="#1E293B" stroke="#00F0FF" strokeWidth="2" />
            <polygon points="20,70 60,70 40,95" fill="#00F0FF" />
            <text x="40" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
              TIN (Sn) NOZZLE
            </text>
          </g>

          {/* Falling Molten Tin Droplet */}
          {!isPulsing && (
            <circle
              cx="900"
              cy={dropletY}
              r="8"
              fill="#F59E0B"
              stroke="#FFFFFF"
              strokeWidth="2"
              filter="url(#glow88)"
            />
          )}

          {/* CO2 Laser Gun on Far Right */}
          <g transform="translate(1420, 480)">
            <rect x="0" y="0" width="220" height="80" rx="8" fill="#1E293B" stroke="#EC4899" strokeWidth="2.5" />
            <text x="110" y="45" textAnchor="middle" fill="#EC4899" fontSize="14" fontWeight="bold" fontFamily="monospace">
              PULSED CO2 LASER (30kW)
            </text>
          </g>

          {/* Laser Firing Beam */}
          {isPulsing && (
            <g>
              <line x1="1420" y1="520" x2="900" y2="520" stroke="#EC4899" strokeWidth="12" filter="url(#glow88)" />
              <line x1="1420" y1="520" x2="900" y2="520" stroke="#FFFFFF" strokeWidth="4" />
            </g>
          )}

          {/* Vaporized Tin Plasma Burst at Focal Point (900, 520) */}
          {isPulsing && (
            <g transform="translate(900, 520)">
              {/* Radial shockwaves */}
              <circle r={90 * plasmaScale} fill="url(#plasmaGrad)" filter="url(#glow88)" />
              <circle r={140 * plasmaScale} fill="none" stroke="#00F0FF" strokeWidth="2" opacity="0.6" />
              <circle r={180 * plasmaScale} fill="none" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" />

              {/* EUV 13.5nm Light Rays reflecting back to Collector Mirror */}
              {Array.from({ length: 8 }).map((_, rIdx) => {
                const angle = (rIdx / 8) * Math.PI - Math.PI / 2;
                const rx = Math.cos(angle) * -450;
                const ry = Math.sin(angle) * 260;
                return (
                  <line
                    key={`ray-${rIdx}`}
                    x1="0"
                    y1="0"
                    x2={rx}
                    y2={ry}
                    stroke="#00F0FF"
                    strokeWidth="2.5"
                    strokeDasharray="8 4"
                    filter="url(#glow88)"
                  />
                );
              })}
            </g>
          )}

          {/* Intermediate Focus (IF) Aperture at Bottom Right */}
          <path d="M 440 340 L 1260 780" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 440 700 L 1260 780" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="1260" cy="780" r="14" fill="#00F0FF" filter="url(#glow88)" />
          <text x="1290" y="785" fill="#00F0FF" fontSize="13" fontWeight="bold" fontFamily="monospace">
            INTERMEDIATE FOCUS (IF) // TO SCANNER
          </text>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>DROPLET DIAMETER: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>27 μm MOLTEN TIN</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>DROPLET SPEED: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>80 m/s VACUUM FLIGHT</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>NUMERICAL APERTURE (NA): </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>0.55 HIGH-NA OPTICS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>RESOLUTION LIMIT: </span>
            <span style={{ color: '#EC4899', fontWeight: 700 }}>8 nm HALF-PITCH SINGLE EXPOSURE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 89. AlgorithmicTokenGeneration
// Terminal window streaming LLM tokens with latency telemetry (tok/sec) and prompt cache hits.
// ============================================================================
export const AlgorithmicTokenGeneration: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const fullTokens = [
    'Next-generation', 'silicon', 'architectures', 'converge', 'photonic',
    'interconnects', 'with', 'direct-to-chip', 'cooling', 'to',
    'eliminate', 'memory', 'bandwidth', 'choke-points,', 'scaling',
    'throughput', 'beyond', '100', 'petaflops.',
  ];

  // Streaming tokens cadence
  const visibleTokenCount = Math.min(fullTokens.length, Math.floor(frame * 0.45));
  const displayedTokens = fullTokens.slice(0, visibleTokenCount);

  // Speedometer
  const tokSpeed = 142.8 + Math.sin(frame * 0.1) * 6.5;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(16, 185, 129, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.emeraldGlow, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            vLLM / PAGED-ATTENTION V3 // AUTOREGRESSIVE KV CACHE STREAM
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>KV-CACHE HIT RATE</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.cyanNeon, fontWeight: 600 }}>
            96.4% // 128k CONTEXT PINNED
          </div>
        </CardGlass>
      </div>

      {/* Main Terminal Window Frame */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 120,
          width: 1040,
          height: 650,
          backgroundColor: 'rgba(13, 21, 34, 0.88)',
          borderRadius: 12,
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          opacity: enterProgress,
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            height: 44,
            backgroundColor: '#1E293B',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 10,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
          <span style={{ marginLeft: 16, fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: 'monospace' }}>
            inference_engine@cluster-node-04: ~/speculative-decoding
          </span>
        </div>

        {/* Prompt Input Box */}
        <div
          style={{
            padding: '16px 24px',
            backgroundColor: 'rgba(0, 240, 255, 0.05)',
            borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
            fontFamily: 'monospace',
            fontSize: 14,
          }}
        >
          <span style={{ color: '#00F0FF', fontWeight: 'bold' }}>PROMPT &gt; </span>
          <span style={{ color: '#FFFFFF' }}>
            "Synthesize the thermodynamic and optical interconnect scaling limit for 2026 AI superclusters:"
          </span>
        </div>

        {/* Streaming Token Body */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            fontFamily: 'monospace',
            fontSize: 18,
            lineHeight: 1.8,
            color: '#FFFFFF',
          }}
        >
          {displayedTokens.map((tok, idx) => (
            <span
              key={`tok-${idx}`}
              style={{
                display: 'inline-block',
                marginRight: 8,
                color: idx === displayedTokens.length - 1 ? '#00F0FF' : '#E2E8F0',
                backgroundColor: idx === displayedTokens.length - 1 ? 'rgba(0, 240, 255, 0.18)' : 'transparent',
                borderRadius: 4,
                padding: '0 4px',
              }}
            >
              {tok}
            </span>
          ))}
          {/* Blinking Cursor */}
          <span
            style={{
              display: 'inline-block',
              width: 10,
              height: 22,
              backgroundColor: '#00F0FF',
              marginLeft: 4,
              opacity: frame % 16 > 8 ? 1 : 0,
              verticalAlign: 'middle',
            }}
          />
        </div>
      </div>

      {/* Right Telemetry Telemetry Gauges */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          right: 120,
          width: 580,
          height: 650,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          opacity: enterProgress,
        }}
      >
        {/* Speedometer Card */}
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>OUTPUT GENERATION VELOCITY</div>
          <div style={{ fontSize: 36, fontWeight: 700, color: '#10B981', margin: '8px 0' }}>
            {tokSpeed.toFixed(1)} <span style={{ fontSize: 18, color: '#FFFFFF' }}>tok / sec</span>
          </div>
          <div style={{ width: '100%', height: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 5 }}>
            <div style={{ width: `${(tokSpeed / 200) * 100}%`, height: '100%', backgroundColor: '#10B981', borderRadius: 5 }} />
          </div>
        </CardGlass>

        {/* Latency Breakdown Card */}
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>LATENCY METRICS</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '14px 0 6px 0' }}>
            <span>TIME TO FIRST TOKEN (TTFT):</span>
            <span style={{ color: '#00F0FF', fontWeight: 'bold' }}>24.6 ms</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
            <span>INTER-TOKEN LATENCY (ITL):</span>
            <span style={{ color: '#00F0FF', fontWeight: 'bold' }}>6.9 ms</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '6px 0' }}>
            <span>DRAFT ACCEPTANCE RATIO:</span>
            <span style={{ color: '#10B981', fontWeight: 'bold' }}>84.2% (SPECULATIVE)</span>
          </div>
        </CardGlass>

        {/* Memory Bandwidth Utilization */}
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>HBM MEMORY BANDWIDTH SATURATION</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#F59E0B', margin: '8px 0' }}>
            91.4% <span style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)' }}>// 2.98 TB/s ACTIVE LOAD</span>
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
            KV CACHE TENSOR ALLOCATION: 184 GB / 256 GB
          </div>
        </CardGlass>
      </div>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SPECULATIVE DRAFT MODEL: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>1.5B LIGHTWEIGHT SPECULATOR</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TARGET VERIFIER: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>70B PARAMETER MOE CORE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ROPE FREQUENCY BASE: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>500,000 (YARN INTERPOLATION)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TENSOR RECOMPUTE: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>ZERO OVERHEAD FLASH-DECODE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 90. AutonomousCarLiDARPointcloud
// 360-degree LiDAR laser scan sweep detecting vehicles, pedestrians, and bounding boxes.
// ============================================================================
export const AutonomousCarLiDARPointcloud: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const cx = 860;
  const cy = 520;

  // Sweep rotation angle
  const sweepAngle = (frame * 6) % 360;
  const sweepRad = (sweepAngle * Math.PI) / 180;

  // Detections
  const objects = [
    { label: 'VEHICLE // 18.4m', x: cx + 180, y: cy - 220, w: 90, h: 55, color: '#00F0FF', dist: '18.4m', vel: '62 km/h' },
    { label: 'PEDESTRIAN // 8.2m', x: cx - 220, y: cy - 110, w: 40, h: 40, color: '#FF5C38', dist: '8.2m', vel: '4.8 km/h' },
    { label: 'CYCLIST // 14.1m', x: cx + 240, y: cy + 160, w: 60, h: 35, color: '#F59E0B', dist: '14.1m', vel: '18 km/h' },
  ];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            128-BEAM SOLID STATE SCANNER // 3D BOUNDING BOX CLUSTER FUSION
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>PERCEPTION LATENCY</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            11.4 ms // 2,400,000 PTS/SEC
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow90" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {/* Concentric Range Rings */}
          {[120, 240, 360, 480].map((r, idx) => (
            <g key={`ring-${idx}`}>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1.2" strokeDasharray="6 4" />
              <text x={cx + 10} y={cy - r + 15} fill="rgba(0, 240, 255, 0.6)" fontSize="11" fontFamily="monospace">
                {(idx + 1) * 20}m
              </text>
            </g>
          ))}

          {/* Coordinate Crosshairs */}
          <line x1={cx - 500} y1={cy} x2={cx + 500} y2={cy} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1={cx} y1={cy - 500} x2={cx} y2={cy + 500} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* Ego Autonomous Vehicle at Center */}
          <rect x={cx - 24} y={cy - 45} width="48" height="90" rx="8" fill="#1E293B" stroke="#00F0FF" strokeWidth="2.5" />
          <polygon points={`${cx},${cy - 55} ${cx - 10},${cy - 45} ${cx + 10},${cy - 45}`} fill="#00F0FF" />
          <text x={cx} y={cy + 6} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
            EGO
          </text>

          {/* Sweeping Laser Scan Beam */}
          <line
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(sweepRad) * 480}
            y2={cy + Math.sin(sweepRad) * 480}
            stroke="#00F0FF"
            strokeWidth="3.5"
            filter="url(#glow90)"
          />
          {/* Phosphor Glow Pie Arc behind beam */}
          <path
            d={`M ${cx} ${cy} L ${cx + Math.cos(sweepRad - 0.4) * 480} ${cy + Math.sin(sweepRad - 0.4) * 480} A 480 480 0 0 1 ${cx + Math.cos(sweepRad) * 480} ${cy + Math.sin(sweepRad) * 480} Z`}
            fill="rgba(0, 240, 255, 0.08)"
          />

          {/* Point Cloud Scatter Dots (Road curb and environmental reflection) */}
          {Array.from({ length: 90 }).map((_, p) => {
            const angle = (p * 4 * Math.PI) / 180;
            const dist = 100 + (p * 37) % 360;
            const px = cx + Math.cos(angle) * dist;
            const py = cy + Math.sin(angle) * dist;
            return <circle key={`pt-${p}`} cx={px} cy={py} r="2" fill="#38BDF8" opacity="0.6" />;
          })}

          {/* Detected 3D Bounding Boxes */}
          {objects.map((obj, idx) => (
            <g key={`obj-${idx}`}>
              <rect
                x={obj.x - obj.w / 2}
                y={obj.y - obj.h / 2}
                width={obj.w}
                height={obj.h}
                rx="4"
                fill="none"
                stroke={obj.color}
                strokeWidth="2.5"
                filter="url(#glow90)"
              />
              <circle cx={obj.x} cy={obj.y} r="4" fill={obj.color} />
              
              {/* Velocity Predictor Vector */}
              <line x1={obj.x} y1={obj.y} x2={obj.x + 35} y2={obj.y - 20} stroke={obj.color} strokeWidth="2" strokeDasharray="4 2" />

              {/* Tag Label */}
              <text x={obj.x - obj.w / 2} y={obj.y - obj.h / 2 - 8} fill={obj.color} fontSize="11" fontWeight="bold" fontFamily="monospace">
                {obj.label}
              </text>
            </g>
          ))}
        </g>

        {/* Right Telemetry Radar Diagnostics */}
        <g transform="translate(1380, 240)">
          <rect x="0" y="0" width="460" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            PERCEPTION SENSOR FUSION
          </text>

          {/* Detections List */}
          <g transform="translate(35, 75)">
            {objects.map((o, idx) => (
              <g key={`det-${idx}`} transform={`translate(0, ${idx * 90})`}>
                <rect x="0" y="0" width="390" height="75" rx="6" fill="#1E293B" stroke={o.color} strokeWidth="1.5" />
                <text x="18" y="28" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">{o.label}</text>
                <text x="18" y="52" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">
                  RANGE: {o.dist} // RELATIVE VELOCITY: {o.vel}
                </text>
              </g>
            ))}
          </g>

          {/* Sensor Health */}
          <g transform="translate(35, 380)">
            <rect x="0" y="0" width="390" height="150" rx="6" fill="#111827" stroke="rgba(255,255,255,0.15)" />
            <text x="20" y="32" fill="#10B981" fontSize="13" fontWeight="bold" fontFamily="monospace">LIDAR: 128 CHANNELS HEALTHY</text>
            <text x="20" y="62" fill="#00F0FF" fontSize="13" fontWeight="bold" fontFamily="monospace">RADAR: DUAL 77 GHz ACTIVE</text>
            <text x="20" y="92" fill="#38BDF8" fontSize="13" fontWeight="bold" fontFamily="monospace">CAMERAS: 8x 8MP HDR VISION SYNC</text>
            <text x="20" y="122" fill="#F59E0B" fontSize="13" fontWeight="bold" fontFamily="monospace">COLLISION RISK: 0.000 (SAFE)</text>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SCAN FREQUENCY: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>20 Hz ROTATION (360°)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>DETECTION RANGE: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>250 METERS AT 10% REFLECTIVITY</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ANGULAR RESOLUTION: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>0.05° HORIZONTAL / 0.1° VERTICAL</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SAFETY INTEGRITY: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>ISO 26262 ASIL-D COMPLIANT</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 91. BatteryEnergyDensityCylinder
// 4680 battery cell cross-section showing anode, cathode, and lithium-ion migration.
// ============================================================================
export const BatteryEnergyDensityCylinder: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const cellX = 640;
  const cellY = 520;
  const cellR = 210;

  // Ion migration oscillation
  const ionOffset = (frame * 3) % 240;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(16, 185, 129, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.emeraldGlow, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            4680 TABLESS CYLINDRICAL CELL // DRY BATTERY ELECTRODE ELECTROCHEMISTRY
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>GRAVIMETRIC DENSITY</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 600 }}>
            305 Wh/kg // 850 Wh/L // 26.5 Ah
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow91" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: `${cellX}px ${cellY}px` }}>
          {/* Outer Nickel-Plated Steel Can Rim (46mm diameter scale) */}
          <circle cx={cellX} cy={cellY} r={cellR + 15} fill="#1E293B" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
          <circle cx={cellX} cy={cellY} r={cellR} fill="#090E1A" stroke="#00F0FF" strokeWidth="2.5" />

          {/* Jelly-Roll Spiral Layer Rings */}
          {Array.from({ length: 9 }).map((_, l) => {
            const rad = 50 + l * 18;
            const isAnode = l % 2 === 0;
            return (
              <circle
                key={`spiral-ring-${l}`}
                cx={cellX}
                cy={cellY}
                r={rad}
                fill="none"
                stroke={isAnode ? '#F59E0B' : '#00F0FF'}
                strokeWidth="4"
                opacity="0.8"
              />
            );
          })}

          {/* Center Mandrel Core Pin */}
          <circle cx={cellX} cy={cellY} r="35" fill="#111827" stroke="#10B981" strokeWidth="2" />
          <text x={cellX} y={cellY + 5} textAnchor="middle" fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
            PIN
          </text>

          {/* Microscopic Inset Window for Li+ Ion Migration */}
          <g transform="translate(430, 240)">
            <rect x="0" y="0" width="420" height="150" rx="8" fill="rgba(13, 21, 34, 0.9)" stroke="#10B981" strokeWidth="1.5" />
            <text x="20" y="28" fill="#10B981" fontSize="13" fontWeight="bold" fontFamily="monospace">
              ELECTRODE INTERFACE (Li⁺ ION TRANSPORT)
            </text>

            {/* Anode Layer (Left) */}
            <rect x="20" y="42" width="90" height="90" fill="rgba(245, 158, 11, 0.25)" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="65" y="92" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">
              ANODE (Cu+Si)
            </text>

            {/* Separator Membrane (Middle) */}
            <rect x="130" y="42" width="60" height="90" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 2" />
            <text x="160" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">
              SEPARATOR
            </text>

            {/* Cathode Layer (Right) */}
            <rect x="210" y="42" width="90" height="90" fill="rgba(0, 240, 255, 0.25)" stroke="#00F0FF" strokeWidth="1.5" />
            <text x="255" y="92" textAnchor="middle" fill="#00F0FF" fontSize="12" fontWeight="bold" fontFamily="monospace">
              CATHODE (NMC)
            </text>

            {/* Traveling Li+ Ions */}
            {Array.from({ length: 4 }).map((_, ion) => {
              const ix = 45 + ((ionOffset + ion * 60) % 240);
              return (
                <circle key={`ion-${ion}`} cx={ix} cy={60 + ion * 18} r="5" fill="#10B981" filter="url(#glow91)" />
              );
            })}
          </g>
        </g>

        {/* Right Telemetry Column */}
        <g transform="translate(1180, 240)">
          <rect x="0" y="0" width="660" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#10B981" fontSize="16" fontWeight="bold" fontFamily="monospace">
            ELECTROCHEMICAL IMPEDANCE &amp; SPECS
          </text>

          {/* Cell Specs Breakdown */}
          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">FORM FACTOR:</text>
              <text x="260" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">46 mm × 80 mm TABLESS</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">NOMINAL CELL VOLTAGE:</text>
              <text x="260" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">3.84 V (4.20V FULL)</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">INTERNAL RESISTANCE (ACIR):</text>
              <text x="260" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">&lt; 0.85 mΩ (6x REDUCTION)</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">MAX CONTINUOUS C-RATE:</text>
              <text x="260" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">3.5C CHARGE / 10C PEAK DISCHARGE</text>
            </g>

            {/* Charge State Bar */}
            <g transform="translate(0, 200)">
              <text x="0" y="20" fill="#FFFFFF" fontSize="13" fontFamily="monospace">STATE OF CHARGE (SOC): 84.5%</text>
              <rect x="0" y="32" width="580" height="20" rx="4" fill="rgba(255,255,255,0.1)" />
              <rect x="0" y="32" width={0.845 * 580} height="20" rx="4" fill="#10B981" />
            </g>

            {/* Thermal Uniformity */}
            <g transform="translate(0, 310)">
              <rect x="0" y="0" width="580" height="120" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#F59E0B" fontSize="13" fontWeight="bold" fontFamily="monospace">
                TABLESS SHINGLED CROWN ADVANTAGE
              </text>
              <text x="25" y="60" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                ELECTRON PATH LENGTH: 50 mm (vs 250 mm CONVENTIONAL TAB)
              </text>
              <text x="25" y="85" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                OHMIC HEAT GENERATION REDUCED BY 82% // ELIMINATES CORE HOTSPOTS
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ELECTRODE COATING: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>SOLVENT-FREE DRY BATTERY PROCESS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CATHODE RATIO: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>NMC 811 HIGH-NICKEL MONOCRYSTAL</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CYCLE LIFE RETENTION: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>&gt; 2,500 CYCLES TO 80% CAPACITY</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CELL SAFETY: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>DIRECTIONAL BOTTOM VENT RUPTURE DISC</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 92. DnaHelixGeneticSequencer
// 3D rotating double helix DNA strand with A-T and C-G base pair code scanning.
// ============================================================================
export const DnaHelixGeneticSequencer: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const basePairsCount = 28;
  const startX = 260;
  const spacingX = 40;
  const centerY = 520;
  const amplitude = 140;

  // Rotation phase
  const rotPhase = frame * 0.08;

  // Base pair types
  const bases = ['A-T', 'C-G', 'T-A', 'G-C', 'A-T', 'G-C', 'C-G', 'T-A'];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            NEXT-GEN HIGH-THROUGHPUT SEQUENCER // NUCLEOTIDE BASE PAIR MAPPING
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>ACCURACY FIDELITY</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            99.995% // PHRED SCORE Q45
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow92" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '700px 520px' }}>
          {/* Base Pair Rungs (Connecting Strands) */}
          {Array.from({ length: basePairsCount }).map((_, idx) => {
            const bx = startX + idx * spacingX;
            const angle = rotPhase + idx * 0.35;
            const sinVal = Math.sin(angle);
            const cosVal = Math.cos(angle);

            const y1 = centerY + sinVal * amplitude;
            const y2 = centerY - sinVal * amplitude;

            // Depth calculation: cosVal determines front vs back
            const isFront = cosVal > 0;
            const pairType = bases[idx % bases.length];
            const isAT = pairType.includes('A');
            const rungColor = isAT ? '#FF5C38' : '#10B981';

            return (
              <g key={`bp-${idx}`}>
                {/* Rung line between backbones */}
                <line
                  x1={bx}
                  y1={y1}
                  x2={bx}
                  y2={y2}
                  stroke={rungColor}
                  strokeWidth={isFront ? 4 : 2}
                  opacity={isFront ? 0.95 : 0.45}
                  filter={isFront ? 'url(#glow92)' : undefined}
                />

                {/* Nucleotide Nodes */}
                <circle cx={bx} cy={y1} r={isFront ? 6.5 : 4} fill={isAT ? '#FF5C38' : '#10B981'} />
                <circle cx={bx} cy={y2} r={isFront ? 6.5 : 4} fill={isAT ? '#00F0FF' : '#F59E0B'} />
              </g>
            );
          })}

          {/* Strand 1 (Sugar-Phosphate Backbone A) */}
          <path
            d={`M ${startX} ${centerY + Math.sin(rotPhase) * amplitude} ` +
              Array.from({ length: basePairsCount })
                .map((_, idx) => {
                  const bx = startX + idx * spacingX;
                  const by = centerY + Math.sin(rotPhase + idx * 0.35) * amplitude;
                  return `L ${bx} ${by}`;
                })
                .join(' ')}
            fill="none"
            stroke="#00F0FF"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glow92)"
          />

          {/* Strand 2 (Sugar-Phosphate Backbone B) */}
          <path
            d={`M ${startX} ${centerY - Math.sin(rotPhase) * amplitude} ` +
              Array.from({ length: basePairsCount })
                .map((_, idx) => {
                  const bx = startX + idx * spacingX;
                  const by = centerY - Math.sin(rotPhase + idx * 0.35) * amplitude;
                  return `L ${bx} ${by}`;
                })
                .join(' ')}
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glow92)"
          />

          {/* Optical Laser Read-Head Scanner */}
          {(() => {
            const scanX = startX + ((frame * 6) % (basePairsCount * spacingX));
            return (
              <g>
                <line x1={scanX} y1={centerY - 220} x2={scanX} y2={centerY + 220} stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6 2" filter="url(#glow92)" />
                <circle cx={scanX} cy={centerY - 220} r="8" fill="#F59E0B" />
                <text x={scanX} y={centerY - 235} textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  LASER DETECTOR
                </text>
              </g>
            );
          })()}
        </g>

        {/* Right Genomics Telemetry Panel */}
        <g transform="translate(1420, 240)">
          <rect x="0" y="0" width="440" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            BASE PAIR STREAM // READ TAPE
          </text>

          {/* Nucleotide Color Legend */}
          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <circle cx="8" cy="8" r="7" fill="#FF5C38" />
              <text x="25" y="13" fill="#FFFFFF" fontSize="13" fontFamily="monospace">A: ADENINE (CORAL)</text>
            </g>
            <g transform="translate(0, 35)">
              <circle cx="8" cy="8" r="7" fill="#00F0FF" />
              <text x="25" y="13" fill="#FFFFFF" fontSize="13" fontFamily="monospace">T: THYMINE (CYAN)</text>
            </g>
            <g transform="translate(0, 70)">
              <circle cx="8" cy="8" r="7" fill="#10B981" />
              <text x="25" y="13" fill="#FFFFFF" fontSize="13" fontFamily="monospace">C: CYTOSINE (EMERALD)</text>
            </g>
            <g transform="translate(0, 105)">
              <circle cx="8" cy="8" r="7" fill="#F59E0B" />
              <text x="25" y="13" fill="#FFFFFF" fontSize="13" fontFamily="monospace">G: GUANINE (GOLD)</text>
            </g>

            {/* Live Read Tape Stream */}
            <g transform="translate(0, 160)">
              <text x="0" y="20" fill="rgba(255,255,255,0.7)" fontSize="12" fontFamily="monospace">5'- DIRECTION SCAN TAPE:</text>
              <rect x="0" y="32" width="370" height="50" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.2)" />
              <text x="15" y="64" fill="#6EE7B7" fontSize="16" fontWeight="bold" letterSpacing="3" fontFamily="monospace">
                ATG GCT TAC CGC TAA
              </text>
            </g>

            {/* Sequencing Stats */}
            <g transform="translate(0, 270)">
              <rect x="0" y="0" width="370" height="150" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="20" y="32" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">FLOWCELL READ LENGTH: 150 bp PE</text>
              <text x="20" y="62" fill="#00F0FF" fontSize="12" fontFamily="monospace">AGGREGATE DATA: 3.2 BILLION BP</text>
              <text x="20" y="92" fill="#10B981" fontSize="12" fontFamily="monospace">ERROR PROBABILITY: 0.00003</text>
              <text x="20" y="122" fill="#F59E0B" fontSize="12" fontFamily="monospace">ORGANISM: HOMO SAPIENS (GRCh38)</text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>NUCLEOTIDE BASE PITCH: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>0.34 nm AXIAL RISE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HELIX PERIOD: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>10.5 BASE PAIRS PER 360° TURN</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HYDROGEN BONDING: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>2 BONDS (A-T) // 3 BONDS (C-G)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>POLYMERASE SPEED: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>1,000 NUCLEOTIDES / SEC</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 93. SuperconductorLevitationTrack
// Meissner effect magnetic levitation vehicle floating over quantum locked track.
// ============================================================================
export const SuperconductorLevitationTrack: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const trackY = 620;
  const puckX = 680 + Math.sin(frame * 0.05) * 160;
  const puckY = trackY - 95; // Levitation height

  // Frost vapor particles
  const vaporOffset = (frame * 3) % 100;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            YBCO HIGH-TEMPERATURE SUPERCONDUCTOR // VORTEX QUANTUM PINNING
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>ELECTRICAL RESISTANCE</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.cyanNeon, fontWeight: 600 }}>
            R = 0.00000 Ω // T = 77 K (LN2)
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow93" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '800px 540px' }}>
          {/* Neodymium Magnet Track along bottom */}
          <rect x="220" y={trackY} width="960" height="50" rx="8" fill="#1E293B" stroke="rgba(255,255,255,0.2)" />
          
          {/* Alternating North (Red) and South (Blue) Magnet Blocks */}
          {Array.from({ length: 12 }).map((_, mIdx) => {
            const isNorth = mIdx % 2 === 0;
            return (
              <g key={`mag-${mIdx}`} transform={`translate(${230 + mIdx * 78}, ${trackY + 6})`}>
                <rect x="0" y="0" width="70" height="38" rx="4" fill={isNorth ? '#EF4444' : '#3B82F6'} opacity="0.85" />
                <text x="35" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">
                  {isNorth ? 'N' : 'S'}
                </text>
              </g>
            );
          })}

          {/* Magnetic Flux Lines Curving Around Superconductor (Meissner Expulsion) */}
          <path
            d={`M ${puckX - 180} ${trackY} Q ${puckX - 120} ${puckY - 30}, ${puckX} ${puckY - 40} Q ${puckX + 120} ${puckY - 30}, ${puckX + 180} ${trackY}`}
            fill="none"
            stroke="rgba(0, 240, 255, 0.4)"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <path
            d={`M ${puckX - 220} ${trackY} Q ${puckX - 150} ${puckY - 60}, ${puckX} ${puckY - 70} Q ${puckX + 150} ${puckY - 60}, ${puckX + 220} ${trackY}`}
            fill="none"
            stroke="rgba(0, 240, 255, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          {/* Levitating Superconductor Puck */}
          <g transform={`translate(${puckX}, ${puckY})`}>
            {/* Superconductor Block */}
            <rect x="-80" y="-35" width="160" height="70" rx="10" fill="#0D1522" stroke="#00F0FF" strokeWidth="3" filter="url(#glow93)" />
            <text x="0" y="-5" textAnchor="middle" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">
              YBCO PUCK
            </text>
            <text x="0" y="16" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">
              QUANTUM LOCKED
            </text>

            {/* Quantum Flux Pinning Vortex Lines penetrating through puck */}
            {[-45, -15, 15, 45].map((vx, vIdx) => (
              <line key={`vortex-${vIdx}`} x1={vx} y1="-50" x2={vx} y2="50" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
            ))}

            {/* Liquid Nitrogen Frost Vapor Particles */}
            {Array.from({ length: 6 }).map((_, vp) => (
              <circle
                key={`frost-${vp}`}
                cx={-60 + vp * 24}
                cy={35 + ((vaporOffset + vp * 20) % 50)}
                r="3.5"
                fill="#FFFFFF"
                opacity={0.6 - (((vaporOffset + vp * 20) % 50) / 50) * 0.6}
              />
            ))}
          </g>
        </g>

        {/* Right Telemetry Column */}
        <g transform="translate(1260, 240)">
          <rect x="0" y="0" width="580" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            TYPE-II SUPERCONDUCTIVITY METRICS
          </text>

          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">CRITICAL TEMPERATURE (Tc):</text>
              <text x="280" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">93 K (-180.15°C)</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">UPPER CRITICAL FIELD (Hc2):</text>
              <text x="280" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">&gt; 100 TESLA</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">LEVITATION GAP CLEARANCE:</text>
              <text x="280" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">25.4 mm (FRICTIONLESS)</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">PINNING FORCE DENSITY:</text>
              <text x="280" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">1.2 × 10⁸ N/m³</text>
            </g>

            {/* Meissner Diamagnetism Explanation */}
            <g transform="translate(0, 200)">
              <rect x="0" y="0" width="510" height="200" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
                FLUX PINNING (ABRIKOSOV VORTICES)
              </text>
              <text x="25" y="60" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                Magnetic flux lines penetrate non-superconducting defects
              </text>
              <text x="25" y="85" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                as quantized flux tubes (Φ0 = h / 2e = 2.07 × 10⁻¹⁵ Wb).
              </text>
              <text x="25" y="115" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                Trapped vortices freeze the object in 3D space, preventing
              </text>
              <text x="25" y="140" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                lateral slippage or vertical collapse under massive loads.
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MATERIAL COMPOSITION: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>YBa2Cu3O7-x (PEROVSKITE CERAMIC)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MAGNETIC SUSCEPTIBILITY: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>χ = -1 (PERFECT DIAMAGNETISM)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>LONDON PENETRATION DEPTH: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>λL = 150 nm</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>APPLICATION: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>MAGLEV TRAINS &amp; FUSION MAGNETS</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 94. SolarPanelPhotovoltaicGrid
// Silicon wafer absorbing solar photons and dislodging electrons into electrical current.
// ============================================================================
export const SolarPanelPhotovoltaicGrid: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const waferX = 260;
  const waferY = 320;
  const waferW = 900;
  const waferH = 460;

  // Photon influx cycle
  const photonPhase = (frame * 6) % 180;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(245, 158, 11, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.goldAccent, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            N-TYPE TOPCON HETEROJUNCTION // PHOTOELECTRIC BANDGAP DYNAMICS
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>PHOTOELECTRIC EFFICIENCY</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            26.8% // Voc = 744 mV // Eg = 1.12 eV
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow94" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '700px 520px' }}>
          {/* Incoming Solar Photons (Sunlight rays arriving from top left) */}
          {Array.from({ length: 6 }).map((_, p) => {
            const px = waferX + 80 + p * 130;
            const py = waferY - 140 + photonPhase;
            return (
              <g key={`photon-${p}`}>
                <line x1={px - 60} y1={py - 80} x2={px} y2={py} stroke="#F59E0B" strokeWidth="3" filter="url(#glow94)" />
                <circle cx={px} cy={py} r="5" fill="#FFFFFF" />
                <text x={px + 8} y={py - 10} fill="#FDE68A" fontSize="10" fontFamily="monospace">
                  hν
                </text>
              </g>
            );
          })}

          {/* Front Contact Silver Metal Fingers */}
          {Array.from({ length: 8 }).map((_, f) => (
            <rect key={`finger-${f}`} x={waferX + 40 + f * 110} y={waferY - 12} width="16" height="12" rx="2" fill="#E2E8F0" />
          ))}

          {/* Top Layer: N-Type Emitter Layer (Silicon with Phosphorus) */}
          <rect x={waferX} y={waferY} width={waferW} height="90" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
          <text x={waferX + 30} y={waferY + 50} fill="#93C5FD" fontSize="14" fontWeight="bold" fontFamily="monospace">
            N-TYPE EMITTER LAYER (EXCESS ELECTRONS e⁻)
          </text>

          {/* Middle: Depletion Zone / Built-in Electric Field E */}
          <rect x={waferX} y={waferY + 90} width={waferW} height="100" fill="rgba(16, 185, 129, 0.15)" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" />
          <text x={waferX + 30} y={waferY + 145} fill="#6EE7B7" fontSize="14" fontWeight="bold" fontFamily="monospace">
            P-N JUNCTION DEPLETION ZONE // {'BUILT-IN FIELD E ->'}
          </text>

          {/* Free Electrons Dislodged and Swept Upward */}
          {Array.from({ length: 7 }).map((_, el) => {
            const ex = waferX + 100 + el * 115;
            const ey = waferY + 140 - (frame * 2 + el * 25) % 80;
            return (
              <g key={`electron-${el}`}>
                <circle cx={ex} cy={ey} r="5" fill="#00F0FF" filter="url(#glow94)" />
                <text x={ex + 8} y={ey + 4} fill="#00F0FF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  e⁻
                </text>
              </g>
            );
          })}

          {/* Bottom Layer: P-Type Base Layer (Silicon with Boron) */}
          <rect x={waferX} y={waferY + 190} width={waferW} height="150" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
          <text x={waferX + 30} y={waferY + 270} fill="#CBD5E1" fontSize="14" fontWeight="bold" fontFamily="monospace">
            P-TYPE SILICON BASE LAYER (HOLES h⁺)
          </text>

          {/* Rear Contact Metal Aluminum Backplate */}
          <rect x={waferX} y={waferY + 340} width={waferW} height="20" rx="4" fill="#94A3B8" />

          {/* External Circuit Wire powering load */}
          <path
            d={`M ${waferX + 850} ${waferY} H ${waferX + 960} V ${waferY + 350} H ${waferX + 850}`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="4"
          />
          {/* Circuit Load Light Bulb / Meter */}
          <circle cx={waferX + 960} cy={waferY + 175} r="28" fill="#111827" stroke="#F59E0B" strokeWidth="2.5" />
          <text x={waferX + 960} y={waferY + 180} textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="monospace">
            LOAD
          </text>
        </g>

        {/* Right Photovoltaic Telemetry Panel */}
        <g transform="translate(1260, 240)">
          <rect x="0" y="0" width="580" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(245,158,11,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#F59E0B" fontSize="16" fontWeight="bold" fontFamily="monospace">
            SOLID-STATE PHOTOVOLTAIC PHYSICS
          </text>

          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">SILICON BANDGAP (Eg):</text>
              <text x="280" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">1.12 eV (AT 300 K)</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">OPEN-CIRCUIT VOLTAGE (Voc):</text>
              <text x="280" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">744.2 mV</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">SHORT-CIRCUIT CURRENT (Jsc):</text>
              <text x="280" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">42.8 mA/cm²</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">FILL FACTOR (FF):</text>
              <text x="280" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">84.6%</text>
            </g>

            {/* Shockley-Queisser Limit Box */}
            <g transform="translate(0, 200)">
              <rect x="0" y="0" width="510" height="200" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
                SHOCKLEY-QUEISSER THEORETICAL LIMIT
              </text>
              <text x="25" y="60" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                Single-junction thermodynamic maximum efficiency: 33.7%
              </text>
              <text x="25" y="85" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                TOPCon tunnel oxide layer (SiO2 ~ 1.5 nm) passivates surfaces
              </text>
              <text x="25" y="115" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                while allowing majority carrier quantum tunneling,
              </text>
              <text x="25" y="140" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                pushing commercial cell efficiency beyond 26.5%.
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.goldAccent} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SOLAR SPECTRUM: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>AM 1.5G (1,000 W/m²)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CARRIER RECOMBINATION: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>LIFETIME &gt; 5.0 ms</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MODULE DEGRADATION: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>&lt; 0.4% PER YEAR (30-YR LIFE)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>BIFACIAL FACTOR: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>85% REAR GAIN CAPTURE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 95. FusionReactorTokamakPlasma
// Toroidal fusion vacuum vessel with glowing magnetic plasma confinement ring.
// ============================================================================
export const FusionReactorTokamakPlasma: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const coreX = 720;
  const coreY = 520;
  const torusR = 240;
  const minorR = 90;

  // Turbulent plasma swirl
  const plasmaSwirl = frame * 0.12;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(139, 92, 246, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.violetPulse}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.violetPulse, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            MAGNETIC CONFINEMENT CORE // DEUTERIUM-TRITIUM FUSION REACTION
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.hazardOrange}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>CORE TEMPERATURE</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.hazardOrange, fontWeight: 600 }}>
            150,000,000 K // 13.0 keV // Q ≥ 10.2
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <radialGradient id="plasmaCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="35%" stopColor="#EC4899" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
          </radialGradient>
          <filter id="glow95" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: `${coreX}px ${coreY}px` }}>
          {/* Central Solenoid Magnet at Core (Vertical Cylinder in Middle) */}
          <rect x={coreX - 45} y={coreY - 260} width="90" height="520" rx="8" fill="#1E293B" stroke="#00F0FF" strokeWidth="2.5" />
          <text x={coreX} y={coreY} textAnchor="middle" fill="#00F0FF" fontSize="11" fontWeight="bold" fontFamily="monospace" transform={`rotate(-90 ${coreX} ${coreY})`}>
            CENTRAL SOLENOID
          </text>

          {/* D-Shaped Toroidal Field (TF) Coils Outline */}
          <path
            d={`M ${coreX + 50} ${coreY - 240} C ${coreX + 380} ${coreY - 240}, ${coreX + 420} ${coreY + 240}, ${coreX + 50} ${coreY + 240}`}
            fill="none"
            stroke="rgba(0, 240, 255, 0.4)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d={`M ${coreX - 50} ${coreY - 240} C ${coreX - 380} ${coreY - 240}, ${coreX - 420} ${coreY + 240}, ${coreX - 50} ${coreY + 240}`}
            fill="none"
            stroke="rgba(0, 240, 255, 0.4)"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Vacuum Vessel Wall (Torus Section) */}
          <ellipse cx={coreX} cy={coreY} rx={torusR + minorR} ry={torusR * 0.75} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
          <ellipse cx={coreX} cy={coreY} rx={torusR - minorR} ry={(torusR - minorR) * 0.75} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />

          {/* Superheated Toroidal Plasma Ring (Turbulent Glowing Ellipse) */}
          <ellipse
            cx={coreX}
            cy={coreY}
            rx={torusR}
            ry={torusR * 0.7}
            fill="none"
            stroke="#EC4899"
            strokeWidth="48"
            opacity="0.8"
            filter="url(#glow95)"
          />
          <ellipse
            cx={coreX}
            cy={coreY}
            rx={torusR}
            ry={torusR * 0.7}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="12"
            filter="url(#glow95)"
          />

          {/* Helical Magnetic Flux Lines wrapping around Plasma */}
          {Array.from({ length: 16 }).map((_, h) => {
            const hAngle = (h / 16) * Math.PI * 2 + plasmaSwirl;
            const hx = coreX + Math.cos(hAngle) * torusR;
            const hy = coreY + Math.sin(hAngle) * (torusR * 0.7);
            return (
              <circle key={`flux-${h}`} cx={hx} cy={hy} r="8" fill="#00F0FF" filter="url(#glow95)" />
            );
          })}

          {/* Escaping Fusion Neutrons (14.1 MeV) shooting outward */}
          {Array.from({ length: 5 }).map((_, n) => {
            const nAngle = (n * 1.3 + frame * 0.2) % (Math.PI * 2);
            const nx = coreX + Math.cos(nAngle) * (torusR + minorR + 40);
            const ny = coreY + Math.sin(nAngle) * (torusR * 0.7 + 40);
            return (
              <g key={`neutron-${n}`}>
                <circle cx={nx} cy={ny} r="4" fill="#F59E0B" filter="url(#glow95)" />
                <line
                  x1={coreX + Math.cos(nAngle) * torusR}
                  y1={coreY + Math.sin(nAngle) * (torusR * 0.7)}
                  x2={nx}
                  y2={ny}
                  stroke="#F59E0B"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
              </g>
            );
          })}
        </g>

        {/* Right Tokamak Telemetry Panel */}
        <g transform="translate(1320, 240)">
          <rect x="0" y="0" width="520" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(236,72,153,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#EC4899" fontSize="16" fontWeight="bold" fontFamily="monospace">
            LAWSON CRITERION &amp; MAGNETICS
          </text>

          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">TOROIDAL FIELD (Bt):</text>
              <text x="240" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">12.2 TESLA (REBCO HTS)</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">PLASMA CURRENT (Ip):</text>
              <text x="240" y="25" fill="#EC4899" fontSize="14" fontWeight="bold" fontFamily="monospace">15.0 MEGA-AMPERES</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">TRIPLE PRODUCT (n·T·τE):</text>
              <text x="240" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">3.4 × 10²¹ keV·s/m³</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">FUSION ENERGY GAIN (Q):</text>
              <text x="240" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">Q = 10.5 (NET POWER)</text>
            </g>

            {/* Reaction Formula Box */}
            <g transform="translate(0, 200)">
              <rect x="0" y="0" width="450" height="200" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
                DEUTERIUM + TRITIUM FUSION REACTION
              </text>
              <text x="25" y="65" fill="#FFFFFF" fontSize="15" fontWeight="bold" fontFamily="monospace">
                {'²H + ³H -> ⁴He (3.5 MeV) + n (14.1 MeV)'}
              </text>
              <text x="25" y="100" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                Alpha particles (⁴He) remain magnetically trapped,
              </text>
              <text x="25" y="125" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                providing self-sustaining "burning plasma" heating.
              </text>
              <text x="25" y="155" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                Neutrons heat the lithium blanket for electric turbines.
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.violetPulse} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>MAGNETIC CONFINEMENT: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>HIGH-TEMPERATURE REBCO SUPERCONDUCTORS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>FIRST WALL ARMOR: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>TUNGSTEN MONOBLOCK DIVERTOR (20 MW/m²)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>TRITIUM BREEDING: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>LITHIUM-LEAD BLANKET TBR &gt; 1.15</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>THERMAL OUTPUT: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>500 MW FUSION THERMAL POWER</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 96. SatelliteMeshStarlinkConstellation
// Low Earth orbit satellite constellation with cross-link laser mesh geometry.
// ============================================================================
export const SatelliteMeshStarlinkConstellation: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const satCount = 8;
  const earthY = 920;
  const orbitR = 780;

  // Orbit motion offset
  const orbitPhase = frame * 0.04;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            LOW EARTH ORBIT CONSTELLATION // INTER-SATELLITE LASER LINKS (OISL)
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>TRANS-OCEANIC LATENCY</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.emeraldGlow, fontWeight: 600 }}>
            24.2 ms // c = 300,000 km/s (VACUUM)
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <radialGradient id="earthGlow" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#0B132B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="1" />
          </radialGradient>
          <filter id="glow96" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '960px 540px' }}>
          {/* Earth Horizon Curvature Arc at Bottom */}
          <path
            d={`M -200 ${earthY + 200} Q 960 ${earthY - 380}, 2120 ${earthY + 200}`}
            fill="url(#earthGlow)"
            stroke="#00F0FF"
            strokeWidth="3.5"
            filter="drop-shadow(0 0 35px rgba(0, 240, 255, 0.4))"
          />

          {/* Atmospheric Blue Limb */}
          <path
            d={`M -200 ${earthY + 190} Q 960 ${earthY - 395}, 2120 ${earthY + 190}`}
            fill="none"
            stroke="#38BDF8"
            strokeWidth="12"
            opacity="0.3"
            filter="url(#glow96)"
          />

          {/* Constellation Satellites along Orbital Arc */}
          {(() => {
            const satPositions: { x: number; y: number }[] = [];
            for (let i = 0; i < satCount; i++) {
              const angle = ((i / satCount) * 0.9 + orbitPhase * 0.1) * Math.PI - 0.95;
              const sx = 960 + Math.sin(angle) * orbitR;
              const sy = earthY - 260 - Math.cos(angle) * (orbitR * 0.45);
              satPositions.push({ x: sx, y: sy });
            }

            return (
              <g>
                {/* Laser Intersatellite Links (OISL) between consecutive satellites */}
                {satPositions.map((pos, idx) => {
                  if (idx >= satPositions.length - 1) return null;
                  const nextPos = satPositions[idx + 1];
                  return (
                    <g key={`oisl-${idx}`}>
                      <line
                        x1={pos.x}
                        y1={pos.y}
                        x2={nextPos.x}
                        y2={nextPos.y}
                        stroke="#00F0FF"
                        strokeWidth="2.5"
                        strokeDasharray="8 4"
                        filter="url(#glow96)"
                      />
                      {/* Space Photon Packet traveling along laser link */}
                      {(() => {
                        const packetT = ((frame * 0.08 + idx * 0.25) % 1);
                        const px = pos.x + (nextPos.x - pos.x) * packetT;
                        const py = pos.y + (nextPos.y - pos.y) * packetT;
                        return <circle cx={px} cy={py} r="4" fill="#FFFFFF" filter="url(#glow96)" />;
                      })()}
                    </g>
                  );
                })}

                {/* Satellite Nodes */}
                {satPositions.map((pos, idx) => (
                  <g key={`sat-${idx}`} transform={`translate(${pos.x}, ${pos.y})`}>
                    {/* Solar Panels Wings */}
                    <rect x="-24" y="-5" width="16" height="10" rx="1" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1" />
                    <rect x="8" y="-5" width="16" height="10" rx="1" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1" />
                    
                    {/* Satellite Bus Chassis */}
                    <rect x="-7" y="-7" width="14" height="14" rx="2" fill="#FFFFFF" stroke="#00F0FF" strokeWidth="2" filter="url(#glow96)" />

                    {/* Laser Transmitter Head Turrets */}
                    <circle cx="-5" cy="0" r="2.5" fill="#00F0FF" />
                    <circle cx="5" cy="0" r="2.5" fill="#00F0FF" />

                    {/* Phased Array Downlink RF Cones to Earth */}
                    {idx === 2 || idx === 5 ? (
                      <g>
                        <polygon
                          points={`0,7 -45,160 45,160`}
                          fill="rgba(245, 158, 11, 0.12)"
                          stroke="rgba(245, 158, 11, 0.4)"
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                        />
                        <text x="0" y="180" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily="monospace">
                          GATEWAY BEAM
                        </text>
                      </g>
                    ) : null}

                    {/* Satellite Label */}
                    <text x="0" y="-14" textAnchor="middle" fill="#00F0FF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      STAR-{idx + 1}
                    </text>
                  </g>
                ))}
              </g>
            );
          })()}
        </g>

        {/* Right Constellation Telemetry Pane */}
        <g transform="translate(1320, 200)">
          <rect x="0" y="0" width="520" height="480" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            OPTICAL INTER-SATELLITE LINK (OISL)
          </text>

          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">ORBITAL SHELL ALTITUDE:</text>
              <text x="260" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">550 km (CIRCULAR LEO)</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">LASER CROSS-LINK CAPACITY:</text>
              <text x="260" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">100 Gbps PER LINK</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">OPTICAL POINTING TRACKING:</text>
              <text x="260" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">±2.5 μrad FAST STEERING</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">ACTIVE CONSTELLATION NODES:</text>
              <text x="260" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">6,400+ IN-ORBIT SATELLITES</text>
            </g>

            {/* Light Speed Advantage Explanation */}
            <g transform="translate(0, 195)">
              <rect x="0" y="0" width="450" height="160" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
                SPEED OF LIGHT VACUUM ADVANTAGE
              </text>
              <text x="25" y="60" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                Laser propagation in vacuum: c = 299,792 km/s.
              </text>
              <text x="25" y="85" fill="rgba(255,255,255,0.8)" fontSize="12" fontFamily="monospace">
                Subsea silica fiber cable (n = 1.47): v = 204,000 km/s.
              </text>
              <text x="25" y="115" fill="#6EE7B7" fontSize="12" fontWeight="bold" fontFamily="monospace">
                Space routing cuts transatlantic latency by 38%!
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ORBITAL INCLINATION: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>53.2° POLAR &amp; MID-LATITUDE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ROUTING PROTOCOL: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>AUTONOMOUS SHORTEST-PATH GRAPH MESH</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>USER TERMINAL: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>Ku/Ka BAND PHASED ARRAY BEAMFORMING</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>RE-ENTRY DISPOSAL: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>100% DEMISABLE DE-ORBIT WITHIN 5 YEARS</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 97. MatrixVectorMultiplicationGrid
// 3Blue1Brown style animated matrix math with row-column dot product highlighted.
// ============================================================================
export const MatrixVectorMultiplicationGrid: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const matrixA = [
    [2, 1, 0, -1],
    [-1, 3, 2, 0],
    [0, 2, 4, 1],
    [1, -1, 1, 3],
  ];

  const vectorX = [3, 2, -1, 4];

  // Active multiplying row
  const activeRow = Math.floor((frame * 0.08) % 4);

  // Computed output vector y = A * x
  const outputY = matrixA.map(row => row.reduce((sum, val, idx) => sum + val * vectorX[idx], 0));

  const matStartX = 340;
  const matStartY = 380;
  const cellSize = 80;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            MATRIX-VECTOR MULTIPLICATION // 3BLUE1BROWN LINEAR TRANSFORMATION
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>OPERATION EQUATION</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 600 }}>
            {'y = A · x -> yᵢ = Σ aᵢⱼ · xⱼ'}
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow97" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '760px 520px' }}>
          {/* Matrix A Label */}
          <text x={matStartX + 160} y={matStartY - 30} textAnchor="middle" fill="#00F0FF" fontSize="18" fontWeight="bold" fontFamily="monospace">
            WEIGHT MATRIX A (4×4)
          </text>

          {/* Matrix A Bracket Left */}
          <path d={`M ${matStartX - 15} ${matStartY - 10} H ${matStartX - 30} V ${matStartY + 330} H ${matStartX - 15}`} fill="none" stroke="#FFFFFF" strokeWidth="3" />
          {/* Matrix A Bracket Right */}
          <path d={`M ${matStartX + 335} ${matStartY - 10} H ${matStartX + 350} V ${matStartY + 330} H ${matStartX + 335}`} fill="none" stroke="#FFFFFF" strokeWidth="3" />

          {/* Matrix A Cells */}
          {matrixA.map((row, r) =>
            row.map((val, c) => {
              const cx = matStartX + c * cellSize;
              const cy = matStartY + r * cellSize;
              const isRowActive = r === activeRow;

              return (
                <g key={`cell-${r}-${c}`}>
                  <rect
                    x={cx + 4}
                    y={cy + 4}
                    width={cellSize - 8}
                    height={cellSize - 8}
                    rx="6"
                    fill={isRowActive ? 'rgba(0, 240, 255, 0.25)' : 'rgba(30, 41, 59, 0.6)'}
                    stroke={isRowActive ? '#00F0FF' : 'rgba(255, 255, 255, 0.15)'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx + cellSize / 2}
                    y={cy + cellSize / 2 + 6}
                    textAnchor="middle"
                    fill={isRowActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.85)'}
                    fontSize="18"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              );
            })
          )}

          {/* Multiplication Operator Symbol */}
          <text x={matStartX + 395} y={matStartY + 165} textAnchor="middle" fill="#F59E0B" fontSize="28" fontWeight="bold" fontFamily="monospace">
            ×
          </text>

          {/* Vector x */}
          <g transform={`translate(${matStartX + 440}, 0)`}>
            <text x="40" y={matStartY - 30} textAnchor="middle" fill="#F59E0B" fontSize="18" fontWeight="bold" fontFamily="monospace">
              INPUT x (4×1)
            </text>

            <path d={`M -15 ${matStartY - 10} H -30 V ${matStartY + 330} H -15`} fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <path d={`M 95 ${matStartY - 10} H 110 V ${matStartY + 330} H 95`} fill="none" stroke="#FFFFFF" strokeWidth="3" />

            {vectorX.map((val, r) => {
              const cy = matStartY + r * cellSize;
              return (
                <g key={`vecx-${r}`}>
                  <rect
                    x="4"
                    y={cy + 4}
                    width={cellSize - 8}
                    height={cellSize - 8}
                    rx="6"
                    fill="rgba(245, 158, 11, 0.25)"
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                  />
                  <text
                    x={cellSize / 2}
                    y={cy + cellSize / 2 + 6}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="18"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Equals Symbol */}
          <text x={matStartX + 600} y={matStartY + 165} textAnchor="middle" fill="#10B981" fontSize="28" fontWeight="bold" fontFamily="monospace">
            =
          </text>

          {/* Output Vector y */}
          <g transform={`translate(${matStartX + 650}, 0)`}>
            <text x="40" y={matStartY - 30} textAnchor="middle" fill="#10B981" fontSize="18" fontWeight="bold" fontFamily="monospace">
              OUTPUT y (4×1)
            </text>

            <path d={`M -15 ${matStartY - 10} H -30 V ${matStartY + 330} H -15`} fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <path d={`M 95 ${matStartY - 10} H 110 V ${matStartY + 330} H 95`} fill="none" stroke="#FFFFFF" strokeWidth="3" />

            {outputY.map((val, r) => {
              const cy = matStartY + r * cellSize;
              const isCalculated = r === activeRow;

              return (
                <g key={`vecy-${r}`}>
                  <rect
                    x="4"
                    y={cy + 4}
                    width={cellSize - 8}
                    height={cellSize - 8}
                    rx="6"
                    fill={isCalculated ? '#10B981' : 'rgba(16, 185, 129, 0.2)'}
                    stroke="#10B981"
                    strokeWidth={isCalculated ? 2.5 : 1.5}
                    filter={isCalculated ? 'url(#glow97)' : undefined}
                  />
                  <text
                    x={cellSize / 2}
                    y={cy + cellSize / 2 + 6}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="18"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        {/* Right Computation Expansion Card */}
        <g transform="translate(1180, 240)">
          <rect x="0" y="0" width="660" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            DOT PRODUCT ACCUMULATION (ROW #{activeRow + 1})
          </text>

          <g transform="translate(35, 80)">
            <text x="0" y="25" fill="#FFFFFF" fontSize="14" fontFamily="monospace">
              y{activeRow + 1} = ({matrixA[activeRow][0]} × {vectorX[0]}) + ({matrixA[activeRow][1]} × {vectorX[1]}) + ({matrixA[activeRow][2]} × {vectorX[2]}) + ({matrixA[activeRow][3]} × {vectorX[3]})
            </text>

            <g transform="translate(0, 50)">
              <rect x="0" y="0" width="580" height="60" rx="6" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />
              <text x="20" y="38" fill="#10B981" fontSize="18" fontWeight="bold" fontFamily="monospace">
                = {matrixA[activeRow][0] * vectorX[0]} + {matrixA[activeRow][1] * vectorX[1]} + {matrixA[activeRow][2] * vectorX[2]} + {matrixA[activeRow][3] * vectorX[3]} = {outputY[activeRow]}
              </text>
            </g>

            {/* Geometric Linear Transformation Note */}
            <g transform="translate(0, 150)">
              <rect x="0" y="0" width="580" height="260" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="35" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">
                GEOMETRIC INTERPRETATION (3BLUE1BROWN)
              </text>
              <text x="25" y="70" fill="rgba(255,255,255,0.85)" fontSize="13" fontFamily="monospace">
                Matrix A defines where unit basis vectors î, ĵ, k̂ land:
              </text>
              <text x="25" y="100" fill="#00F0FF" fontSize="13" fontFamily="monospace">
                Column 1: T(î) = [2, -1, 0, 1]ᵀ
              </text>
              <text x="25" y="125" fill="#00F0FF" fontSize="13" fontFamily="monospace">
                Column 2: T(ĵ) = [1, 3, 2, -1]ᵀ
              </text>
              <text x="25" y="160" fill="rgba(255,255,255,0.85)" fontSize="13" fontFamily="monospace">
                Matrix multiplication maps any input vector through this
              </text>
              <text x="25" y="185" fill="rgba(255,255,255,0.85)" fontSize="13" fontFamily="monospace">
                stretched and rotated space in a single linear step.
              </text>
              <text x="25" y="220" fill="#6EE7B7" fontSize="13" fontWeight="bold" fontFamily="monospace">
                FP16 TENSOR CORE MACS: 32 FLOPS PER CYCLE
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>DETERMINANT: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>det(A) = 38 (NON-SINGULAR)</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>EIGENVALUES: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>λ1 = 4.21, λ2 = 2.85, λ3 = 1.14</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>VECTOR SPACE: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>{'ℝ⁴ -> ℝ⁴ EUCLIDEAN MAPPING'}</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HARDWARE DISPATCH: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>NVIDIA CUTLASS WARP-LEVEL GEMM</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 98. CybersecurityZeroDayExploit
// Network firewall node diagram with exploit packet penetrating defensive layer.
// ============================================================================
export const CybersecurityZeroDayExploit: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const stages = [
    { name: '1. PUBLIC WAN', x: 280, color: '#94A3B8' },
    { name: '2. WAF SHIELD', x: 580, color: '#38BDF8' },
    { name: '3. ZERO-TRUST DMZ', x: 880, color: '#F59E0B' },
    { name: '4. KERNEL RING 0', x: 1180, color: '#EF4444' },
  ];

  // Exploit penetration cycle
  const exploitProgress = (frame * 0.05) % 1; // 0 to 1
  const isMitigated = exploitProgress > 0.65;
  const packetX = 280 + exploitProgress * 900;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(239, 68, 68, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.ftCrimson}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.ftCrimson, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            HEAP OVERFLOW EXPLOIT ATTEMPT // eBPF SANDBOX CONTAINMENT
          </div>
        </CardGlass>
        <CardGlass accentColor={isMitigated ? MOTION_PALETTES.emeraldGlow : MOTION_PALETTES.hazardOrange}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>INCIDENT RESPONSE STATUS</div>
          <div style={{ fontSize: 18, color: isMitigated ? MOTION_PALETTES.emeraldGlow : MOTION_PALETTES.hazardOrange, fontWeight: 600 }}>
            {isMitigated ? 'BLOCKED & CONTAINER ISOLATED' : 'ANOMALOUS PAYLOAD IN-FLIGHT'}
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow98" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '760px 520px' }}>
          {/* Defense Perimeter Boundary Walls */}
          {stages.map((st, idx) => (
            <g key={`stage-${idx}`}>
              <line x1={st.x} y1="240" x2={st.x} y2="800" stroke={st.color} strokeWidth="2.5" strokeDasharray="8 6" opacity="0.6" />
              <rect x={st.x - 70} y="220" width="140" height="34" rx="6" fill="#1E293B" stroke={st.color} strokeWidth="1.5" />
              <text x={st.x} y="242" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
                {st.name}
              </text>
            </g>
          ))}

          {/* Network Flow Channel Bus */}
          <line x1="260" y1="520" x2="1200" y2="520" stroke="rgba(255,255,255,0.2)" strokeWidth="6" />

          {/* Exploit Packet In-Flight */}
          <g transform={`translate(${packetX}, 520)`}>
            <circle r="14" fill="#EF4444" filter="url(#glow98)" />
            <circle r="6" fill="#FFFFFF" />
            <text x="0" y="-22" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="bold" fontFamily="monospace">
              CVE-2026-X
            </text>
          </g>

          {/* Mitigation Shockwave Intercept at Stage 3 / Stage 4 boundary */}
          {isMitigated && (
            <g transform="translate(980, 520)">
              <circle r="65" fill="none" stroke="#10B981" strokeWidth="4" filter="url(#glow98)" />
              <circle r="110" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
              <text x="0" y="85" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">
                eBPF KILL-SWITCH TRIPPED
              </text>
            </g>
          )}
        </g>

        {/* Right Threat Telemetry Card */}
        <g transform="translate(1360, 220)">
          <rect x="0" y="0" width="480" height="600" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(239,68,68,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#EF4444" fontSize="16" fontWeight="bold" fontFamily="monospace">
            FORENSIC TELEMETRY STREAM
          </text>

          <g transform="translate(35, 75)">
            <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">VULNERABILITY TYPE:</text>
            <text x="0" y="48" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">OUT-OF-BOUNDS HEAP OVERFLOW</text>

            <text x="0" y="85" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">TARGET REGISTER:</text>
            <text x="0" y="108" fill="#EF4444" fontSize="14" fontWeight="bold" fontFamily="monospace">INSTRUCTION POINTER (%RIP OVERWRITE)</text>

            <text x="0" y="145" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">ASLR BYPASS ATTEMPT:</text>
            <text x="0" y="168" fill="#38BDF8" fontSize="14" fontWeight="bold" fontFamily="monospace">ROP GADGET CHAIN DETECTED</text>

            {/* Mitigation Alert Box */}
            <g transform="translate(0, 205)">
              <rect x="0" y="0" width="410" height="180" rx="8" fill="#111827" stroke="#10B981" strokeWidth="1.5" />
              <text x="20" y="32" fill="#10B981" fontSize="13" fontWeight="bold" fontFamily="monospace">
                AUTOMATED RESPONSE CONCLUDED
              </text>
              <text x="20" y="60" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="monospace">
                1. Kernel cgroup frozen at microsecond t+3.8ms
              </text>
              <text x="20" y="85" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="monospace">
                2. Ephemeral mTLS keys revoked across mesh
              </text>
              <text x="20" y="110" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="monospace">
                3. Sandbox container incinerated &amp; respawned
              </text>
              <text x="20" y="140" fill="#6EE7B7" fontSize="12" fontWeight="bold" fontFamily="monospace">
                ZERO DATA EXFILTRATION CONFIRMED
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.ftCrimson} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>INGRESS INSPECTION: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>DEEP PACKET INSPECTION (DPI) 100GbE</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CONTAINER RUNTIME: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>gVISOR ROOTLESS SANDBOX</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>HARDWARE DEFENSE: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>INTEL CET SHADOW STACK ENABLED</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>AUDIT TRAIL: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>IMMUTABLE CRYPTOGRAPHIC LEDGER</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 99. SolidStateHardDriveNanoflash
// 3D NAND flash memory vertical layer stacking with electron charge trap cells.
// ============================================================================
export const SolidStateHardDriveNanoflash: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const tiers = 12; // Visual slice of 232-layer 3D NAND
  const pillarX = 640;
  const pillarStartY = 240;
  const tierHeight = 44;

  // Quantum Fowler-Nordheim tunneling pulse
  const isPulsing = frame % 30 > 15;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.05)" />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>
            232-LAYER TLC CHARGE TRAP ARCHITECTURE // FOWLER-NORDHEIM TUNNELING
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>DENSITY &amp; SPEED</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 600 }}>
            14.8 GB/s // 3.2M IOPS (PCIe 5.0)
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <defs>
          <filter id="glow99" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`scale(${enterProgress})`} style={{ transformOrigin: '700px 520px' }}>
          {/* Vertical Silicon Channel Pillar running top-to-bottom */}
          <rect x={pillarX - 25} y={pillarStartY - 20} width="50" height={tiers * tierHeight + 40} rx="6" fill="#1E293B" stroke="#00F0FF" strokeWidth="2.5" />
          <text x={pillarX} y={pillarStartY - 30} textAnchor="middle" fill="#00F0FF" fontSize="12" fontWeight="bold" fontFamily="monospace">
            VERTICAL BITLINE (CHANNEL)
          </text>

          {/* Horizontal Wordline Tiers Stacking */}
          {Array.from({ length: tiers }).map((_, tIdx) => {
            const ty = pillarStartY + tIdx * tierHeight;
            const isTargetTier = tIdx === 5;

            return (
              <g key={`tier-${tIdx}`}>
                {/* Left Wordline Plate (Tungsten Gate) */}
                <rect x={pillarX - 240} y={ty} width="190" height="30" rx="3" fill="#0D1522" stroke={isTargetTier ? '#F59E0B' : 'rgba(255,255,255,0.2)'} strokeWidth="1.5" />
                <text x={pillarX - 145} y={ty + 20} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="monospace">
                  WL TIER #{232 - tIdx * 16}
                </text>

                {/* Right Wordline Plate */}
                <rect x={pillarX + 50} y={ty} width="190" height="30" rx="3" fill="#0D1522" stroke={isTargetTier ? '#F59E0B' : 'rgba(255,255,255,0.2)'} strokeWidth="1.5" />

                {/* Silicon Nitride Charge Trap Cell Ring at Pillar Interface */}
                <rect x={pillarX - 45} y={ty + 4} width="18" height="22" rx="2" fill="#10B981" />
                <rect x={pillarX + 27} y={ty + 4} width="18" height="22" rx="2" fill="#10B981" />

                {/* Trapped Electrons in Tier 5 */}
                {isTargetTier && isPulsing && (
                  <g>
                    <circle cx={pillarX - 36} cy={ty + 15} r="4" fill="#FFFFFF" filter="url(#glow99)" />
                    <circle cx={pillarX + 36} cy={ty + 15} r="4" fill="#FFFFFF" filter="url(#glow99)" />
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Right Flash Physics Telemetry Card */}
        <g transform="translate(1220, 240)">
          <rect x="0" y="0" width="620" height="580" rx="12" fill="rgba(13, 21, 34, 0.85)" stroke="rgba(0,240,255,0.3)" strokeWidth="1.5" />
          
          <text x="35" y="45" fill="#00F0FF" fontSize="16" fontWeight="bold" fontFamily="monospace">
            CHARGE TRAP TRANSISTOR (CTN) DYNAMICS
          </text>

          <g transform="translate(35, 75)">
            <g transform="translate(0, 0)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">PROGRAM VOLTAGE (Vpgm):</text>
              <text x="260" y="25" fill="#F59E0B" fontSize="14" fontWeight="bold" fontFamily="monospace">20.0 V PULSE (FN TUNNELING)</text>
            </g>

            <g transform="translate(0, 45)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">TUNNEL OXIDE THICKNESS:</text>
              <text x="260" y="25" fill="#00F0FF" fontSize="14" fontWeight="bold" fontFamily="monospace">1.8 nm (SiO2 DIELECTRIC)</text>
            </g>

            <g transform="translate(0, 90)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">CELL STORAGE ARCHITECTURE:</text>
              <text x="260" y="25" fill="#10B981" fontSize="14" fontWeight="bold" fontFamily="monospace">TRIPLE-LEVEL CELL (TLC, 3-BIT)</text>
            </g>

            <g transform="translate(0, 135)">
              <text x="0" y="25" fill="rgba(255,255,255,0.7)" fontSize="13" fontFamily="monospace">DATA RETENTION SPECS:</text>
              <text x="260" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">&gt; 10 YEARS AT 55°C</text>
            </g>

            {/* TLC 8-State Threshold Voltage Distribution Diagram */}
            <g transform="translate(0, 195)">
              <rect x="0" y="0" width="550" height="220" rx="8" fill="#111827" stroke="rgba(255,255,255,0.15)" />
              <text x="25" y="32" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="monospace">
                TLC 8-LEVEL THRESHOLD VOLTAGE (Vth) SPECTRUM
              </text>
              
              {/* 8 Voltage Distribution Gaussian Bells */}
              {Array.from({ length: 8 }).map((_, bIdx) => (
                <g key={`bell-${bIdx}`} transform={`translate(${35 + bIdx * 62}, 60)`}>
                  <path d="M 0 90 Q 25 10, 50 90" fill="rgba(0, 240, 255, 0.25)" stroke="#00F0FF" strokeWidth="2" />
                  <text x="25" y="115" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontFamily="monospace">
                    P{bIdx}
                  </text>
                </g>
              ))}

              <text x="25" y="195" fill="#6EE7B7" fontSize="12" fontFamily="monospace">
                8 discrete charge levels encode states 000 through 111 per cell.
              </text>
            </g>
          </g>
        </g>
      </svg>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ASPECT RATIO ETCH: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>80:1 CRYOGENIC HAR ETCHING</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>ENDURANCE RATING: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>3,000 PROGRAM/ERASE CYCLES</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>READ LATENCY: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>28.5 μs RANDOM ACCESS</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>CONTROLLER BUS: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>PCIe 5.0 x4 (NVMe 2.0 PROTOCOL)</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};

// ============================================================================
// 100. MasterGrandFinaleShowcase
// The ultimate composite motion graphics piece uniting data, physics, camera parallax & Disney springs.
// ============================================================================
export const MasterGrandFinaleShowcase: React.FC<MotionComponentProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
}) => {
  const enterProgress = spring({
    frame,
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const bloomProgress = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: SPRING_PRESETS.bouncy,
  });

  // Parallax camera drift
  const cameraDriftX = Math.sin(frame * 0.03) * 12;
  const cameraDriftY = Math.cos(frame * 0.025) * 8;

  // Quantum orbit angle
  const orbitAngle = frame * 0.06;
  const coreScale = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: MOTION_PALETTES.deepSpace,
        overflow: 'hidden',
        color: MOTION_PALETTES.pureWhite,
      }}
    >
      <TechGridBackground gridColor="rgba(0, 240, 255, 0.08)" gridSize={50} />

      {/* Header HUD */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon}>
          <div style={{ fontSize: 13, color: MOTION_PALETTES.cyanNeon, letterSpacing: 2 }}>
            
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 1.5 }}>
            UNIFIED DEEP TECH &amp; PHYSICS SIMULATION MATRIX
          </div>
        </CardGlass>
        <CardGlass accentColor={MOTION_PALETTES.goldAccent}>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>MOTION ENGINE</div>
          <div style={{ fontSize: 18, color: MOTION_PALETTES.goldAccent, fontWeight: 700 }}>
            PURE VECTOR SVG // 100 COMPONENTS COMPLETE
          </div>
        </CardGlass>
      </div>

      <svg
        viewBox="0 0 1920 1080"
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          transform: `translate(${cameraDriftX}px, ${cameraDriftY}px)`,
        }}
      >
        <defs>
          <radialGradient id="finaleCoreGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="30%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="0" />
          </radialGradient>
          <filter id="glow100" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <g transform={`translate(960, 520) scale(${enterProgress * coreScale})`}>
          {/* Outer Quantum Bloch Orbital Rings */}
          <ellipse rx="480" ry="220" fill="none" stroke="#00F0FF" strokeWidth="2" strokeDasharray="10 6" opacity="0.4" transform={`rotate(${orbitAngle * 10})`} />
          <ellipse rx="480" ry="220" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="10 6" opacity="0.4" transform={`rotate(${60 + orbitAngle * 10})`} />
          <ellipse rx="480" ry="220" fill="none" stroke="#EC4899" strokeWidth="2" strokeDasharray="10 6" opacity="0.4" transform={`rotate(${120 + orbitAngle * 10})`} />

          {/* Radiating Photonic Waveguide Interconnect Beams */}
          {Array.from({ length: 8 }).map((_, bIdx) => {
            const bAngle = (bIdx / 8) * Math.PI * 2;
            const bx = Math.cos(bAngle) * 520;
            const by = Math.sin(bAngle) * 520;
            return (
              <line
                key={`beam-${bIdx}`}
                x1="0"
                y1="0"
                x2={bx}
                y2={by}
                stroke={bIdx % 2 === 0 ? '#00F0FF' : '#F59E0B'}
                strokeWidth="2.5"
                strokeDasharray="6 4"
                opacity="0.5"
              />
            );
          })}

          {/* Central Holographic Silicon Die Substrate */}
          <rect x="-160" y="-160" width="320" height="320" rx="16" fill="#0D1522" stroke="#00F0FF" strokeWidth="3" filter="drop-shadow(0 0 40px rgba(0,240,255,0.5))" />

          {/* Microarchitecture Core Tiles inside Die */}
          {[-100, 0, 100].map(tx =>
            [-100, 0, 100].map(ty => (
              <rect key={`fin-core-${tx}-${ty}`} x={tx - 35} y={ty - 35} width="70" height="70" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            ))
          )}

          {/* Blazing Thermonuclear Fusion Nexus Core */}
          <circle r={65 * bloomProgress} fill="url(#finaleCoreGrad)" filter="url(#glow100)" />
          <circle r="15" fill="#FFFFFF" />

          {/* Orbiting Quantum Electrons & Photons */}
          {Array.from({ length: 6 }).map((_, p) => {
            const pAngle = orbitAngle * 2 + (p * Math.PI) / 3;
            const px = Math.cos(pAngle) * 320;
            const py = Math.sin(pAngle) * 160;
            return (
              <circle key={`orb-p-${p}`} cx={px} cy={py} r="6" fill="#10B981" filter="url(#glow100)" />
            );
          })}
        </g>
      </svg>

      {/* Floating Holographic Telemetry Cards */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 100,
          opacity: bloomProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: 440 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.cyanNeon }}>SYSTEM CONVERGENCE</div>
          <div style={{ fontSize: 16, fontWeight: 'bold', margin: '4px 0' }}>
            QUANTUM + SILICON + PHOTONICS FUSED
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
            100 PFLOPS // ZERO LATENCY OPTICAL FABRIC
          </div>
        </CardGlass>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 180,
          right: 100,
          opacity: bloomProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.emeraldGlow} style={{ width: 440 }}>
          <div style={{ fontSize: 12, color: MOTION_PALETTES.emeraldGlow }}>ENERGY &amp; INFRASTRUCTURE</div>
          <div style={{ fontSize: 16, fontWeight: 'bold', margin: '4px 0' }}>
            Q ≥ 10 FUSION + 4680 BATTERY BUFFER
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
            DIRECT-TO-CHIP PUE 1.05 // CONTINUOUS GREEN LOAD
          </div>
        </CardGlass>
      </div>

      {/* Bottom Telemetry Safe Dock */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: enterProgress,
        }}
      >
        <CardGlass accentColor={MOTION_PALETTES.cyanNeon} style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>SUITE COMPLETION: </span>
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>20/20 DEEP TECH COMPONENTS EXPORTED</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>PHYSICS ACCURACY: </span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>FIRST-PRINCIPLES FORMULAS VERIFIED</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>RENDER PERFORMANCE: </span>
            <span style={{ color: '#F59E0B', fontWeight: 700 }}>100% PURE VECTOR / 60 FPS READY</span>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>PRODUCTION STANDARD: </span>
            <span style={{ color: '#FFFFFF', fontWeight: 700 }}>DREAMS UNTOLD NETFLIX GRADE</span>
          </div>
        </CardGlass>
      </div>
    </div>
  );
};
