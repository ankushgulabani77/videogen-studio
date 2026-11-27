import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const CYAN = '#38BDF8';
const EMERALD = '#10B981';
const WHITE = '#FFFFFF';

export const TaskTreeSimulation: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const step1Done = relFrame >= 20;
  const step2Done = relFrame >= 45;
  const step3Done = relFrame >= 70;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 980,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 16,
          padding: '36px 44px',
          boxShadow: '0 30px 70px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 12,
                color: CORAL,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              MUSE AUTONOMOUS TASK GRAPH // HOUSEHOLD DELEGATION
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 38,
                color: WHITE,
                letterSpacing: '0.04em',
              }}
            >
              TASK: "MY THREE-YEAR-OLD WANTS TO BAKE"
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
              border: `1px solid ${EMERALD}`,
              borderRadius: 20,
              padding: '6px 18px',
              fontFamily: '"Space Mono", monospace',
              fontSize: 12,
              color: EMERALD,
              fontWeight: 700,
            }}
          >
            EXECUTION: ZERO PROMPTS NEEDED
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Step 1 */}
          <div
            style={{
              backgroundColor: 'rgba(6, 12, 26, 0.7)',
              border: `1px solid ${step1Done ? EMERALD : 'rgba(255,255,255,0.15)'}`,
              borderRadius: 10,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: step1Done ? EMERALD : 'rgba(255,255,255,0.2)',
                  color: '#060C1A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 900,
                }}
              >
                {step1Done ? '✓' : '1'}
              </div>
              <div>
                <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 15, fontWeight: 700, color: WHITE }}>
                  Analyze Sourdough Recipes for Toddler Safety
                </div>
                <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                  Filtered: No open flames, no sharp tools · Selected no-knead kid-friendly mixing procedure
                </div>
              </div>
            </div>
            <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: step1Done ? EMERALD : CYAN }}>
              {step1Done ? 'COMPLETED (1.2s)' : 'EVALUATING...'}
            </span>
          </div>

          {/* Step 2 */}
          <div
            style={{
              backgroundColor: 'rgba(6, 12, 26, 0.7)',
              border: `1px solid ${step2Done ? EMERALD : 'rgba(255,255,255,0.15)'}`,
              borderRadius: 10,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: step2Done ? EMERALD : 'rgba(255,255,255,0.2)',
                  color: '#060C1A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 900,
                }}
              >
                {step2Done ? '✓' : '2'}
              </div>
              <div>
                <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 15, fontWeight: 700, color: WHITE }}>
                  Automate Instacart Cart Sourcing
                </div>
                <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                  Selected: King Arthur Organic Bread Flour (5 lb), Active Dry Yeast, Silicon Toddler Spatula
                </div>
              </div>
            </div>
            <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: step2Done ? EMERALD : CYAN }}>
              {step2Done ? 'ITEMS SOURCED ($24.80)' : 'SEARCHING LOCAL INVENTORY...'}
            </span>
          </div>

          {/* Step 3 */}
          <div
            style={{
              backgroundColor: 'rgba(6, 12, 26, 0.7)',
              border: `1px solid ${step3Done ? EMERALD : 'rgba(255,255,255,0.15)'}`,
              borderRadius: 10,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: step3Done ? EMERALD : 'rgba(255,255,255,0.2)',
                  color: '#060C1A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 900,
                }}
              >
                {step3Done ? '✓' : '3'}
              </div>
              <div>
                <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 15, fontWeight: 700, color: WHITE }}>
                  Autonomous Payment & Doorstep Dispatch
                </div>
                <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                  Order #IC-89214 · Dispatched from Palo Alto Whole Foods · ETA: 42 Minutes
                </div>
              </div>
            </div>
            <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: step3Done ? EMERALD : CYAN }}>
              {step3Done ? 'ORDER DISPATCHED' : 'AWAITING AUTHORIZATION...'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
