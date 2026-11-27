import React from 'react';
import { AbsoluteFill } from 'remotion';
import {
  TactileCameraRig,
  TactileLayer,
  TactilePaperTexture,
  TactileScreenStudioFrame,
  TactileDossierCard,
  TactileHighlighter,
} from './index';

/**
 * Tactile 2.5D Motion Showcase Composition
 * Demonstrates the full integration of:
 * 1. Procedural SVG paper texture & archival vignette
 * 2. 2.5D Multi-plane camera rig with realistic Z-depth parallax
 * 3. Studio-grade Recordly-style screen recording frame with macOS controls
 * 4. Hand-drawn ink displacement highlighter with 12fps stop-motion cadence
 * 5. Physical archival dossier card with contact drop shadows
 */
export const TactileMotionShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A131F' }}>
      {/* 2.5D Camera Rig with subtle perspective motion */}
      <TactileCameraRig
        perspective={1300}
        durationFrames={180}
        camStart={{ rotX: 4, rotY: -6, rotZ: 0, panX: 40, panY: 20, zoomZ: -50 }}
        camEnd={{ rotX: -2, rotY: 3, rotZ: 0, panX: -30, panY: -20, zoomZ: 40 }}
      >
        {/* Layer 1: Background Desk / Grid (Z = -220px) */}
        <TactileLayer depthZ={-220} blurWithDepth focalZ={0}>
          <div
            style={{
              position: 'absolute',
              inset: -100,
              background:
                'radial-gradient(circle at 50% 50%, #172554 0%, #0A131F 75%)',
              opacity: 0.9,
            }}
          >
            {/* Subtle Architectural Blueprint Grid */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                  linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
                `,
                backgroundSize: '48px 48px',
              }}
            />
          </div>
        </TactileLayer>

        {/* Layer 2: Midground Screen Studio Window (Z = 0px) */}
        <TactileLayer depthZ={0} focalZ={0}>
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <TactileScreenStudioFrame
              width={1180}
              height={700}
              urlBar="recordly.dev/autonomous-agents"
              tiltAngleX={2}
              tiltAngleY={-3}
            >
              {/* Mock Screen Content (Code / Terminal / Dashboard) */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  padding: '36px 48px',
                  backgroundColor: '#090D16',
                  fontFamily: "'Space Mono', monospace",
                  color: '#93C5FD',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div style={{ color: '#38BDF8', fontSize: 18, fontWeight: 700 }}>
                  // AUTONOMOUS PRODUCTION ENGINE v2.6
                </div>
                <div style={{ color: '#F8FAFC', fontSize: 24, fontWeight: 600 }}>
                  Executing model dispatch: claude-3-7-sonnet --multimodal
                </div>
                <div style={{ color: '#94A3B8', fontSize: 18, lineHeight: 1.6 }}>
                  [TASK 01] Ingesting 4K primary-source keynotes (Google I/O, Computex)...
                  <br />
                  [TASK 02] Applying Recordly auto-zoom on code terminal execution...
                  <br />
                  [TASK 03] Verifying zero 404 errors and zero muted talking heads...
                </div>

                {/* Hand-Drawn Inking Highlight Example */}
                <div style={{ marginTop: 20, position: 'relative', display: 'inline-block' }}>
                  <span
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      fontSize: 26,
                      fontWeight: 700,
                      color: '#0A131F',
                    }}
                  >
                    STATUS: 100% REPRODUCIBLE NATIVE REMOTION GRAPHICS
                  </span>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: -6,
                      right: -6,
                      zIndex: 1,
                    }}
                  >
                    <TactileHighlighter
                      startFrame={25}
                      durationFrames={24}
                      color="#FFE600"
                      height={34}
                      wobbleIntensity={3.5}
                      quantizeFps={12}
                    />
                  </div>
                </div>
              </div>
            </TactileScreenStudioFrame>
          </div>
        </TactileLayer>

        {/* Layer 3: Foreground Archival Dossier Card (Z = +160px) */}
        <TactileLayer depthZ={160} focalZ={160}>
          <div
            style={{
              position: 'absolute',
              bottom: 120,
              right: 120,
            }}
          >
            <TactileDossierCard
              startFrame={15}
              lifespanFrames={160}
              theme="linen"
              category="VERIFIED WORKFLOW SPEC"
              title="RECORDLY + REMOTION 2.5D"
              metric="60 FPS ZERO-LAG"
              subtitle="Studio screen auto-zoom meets native in-engine documentary parallax."
              stamp="PRODUCTION GRADE"
              stampColor="#16A34A"
              width={560}
            />
          </div>
        </TactileLayer>
      </TactileCameraRig>

      {/* Layer 4: Global Full-Bleed Tactile Paper Grain & Vignette */}
      <TactilePaperTexture opacity={0.08} mode="multiply" withVignette />
    </AbsoluteFill>
  );
};
