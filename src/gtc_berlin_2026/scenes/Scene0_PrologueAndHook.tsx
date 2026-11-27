import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SceneProps, SAFE_ZONES } from '../types';
import { DreamsUntoldHookSubscribeBadge } from '../components';

/**
 * Scene 0: Prologue & Hook — The Broadcast Cold Open (Direct Unmuted Launch Edition)
 *
 * Total Frames: 1,741 @ 30.00 fps (00:00 - 00:58.03)
 *
 * Structure:
 * 1. [00:00 - 00:24.50 | 735f] UNMUTED KEYNOTE HERO DEMO AT FRAME 0: 11_rtx_spark_laptop_1petaflop_dgx1_openai.mp4
 *    - Opens IMMEDIATELY with Jensen Huang raising RTX Spark in hand on live stage
 *    - Full, unclipped primary keynote audio at volume={1.0}: "This is one petaflops and 128 gigabytes..."
 *    - Zero muted talking heads, zero narrator preamble delay. Instant hook.
 *
 * 2. [00:24.50 - 00:54.03 | 886f] NARRATOR THESIS & 3-BREAKTHROUGH BLITZ: act0_part2.mp3 (29.52s / 886f)
 *    - Andrew comes in immediately after audience applause: "At GTC in Berlin, Jensen Huang didn't waste time..."
 *    - 3 rapid, rhythmic 1080p B-roll cuts (100% brightness, zero shadow dimming):
 *      * [0 - 300f | 10s]: broll_03_hardware_blades_liquid_cooling.mp4 (Vera Rubin Blade)
 *      * [300 - 600f | 10s]: broll_14_microduck_isaac_sim_simulation.mp4 (MicroDuck Simulation)
 *      * [600 - 886f | 9.53s]: broll_08_dsx_pod_container_cad_logistics.mp4 (28.5t Container Pod)
 *
 * 3. [00:54.03 - 00:58.03 | 120f] MASTER DOCUMENTARY TITLE REVEAL & 3-PILLAR ROADMAP (Snappy 4.0s Title Punch)
 *    - Dynamic live background: broll_01_tempodrom_arena_atmosphere.mp4 at full 100% retina clarity
 *    - Kinetic title typography with subtle vignette
 *    - 3 animated Dave2D transparent pillars showing the documentary roadmap:
 *      [ 01 · 1 PETAFLOP LAPTOP ] · [ 02 · PHYSICAL AI & OPEN AGENTS ] · [ 03 · THE 28-TON INDUSTRIAL TOLLBOOTH ]
 */
export const Scene0_PrologueAndHook: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070D' }}>
      {/* =========================================================================
          PART 1: [00:00 - 00:24.50 | frames 0 - 735] DIRECT UNMUTED KEYNOTE HERO LAUNCH
          Starts IMMEDIATELY at frame 0 with Jensen Huang revealing RTX Spark PC
          ========================================================================= */}
      <Sequence from={0} durationInFrames={735}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/soundbites/11_rtx_spark_laptop_1petaflop_dgx1_openai.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={1.0}
        />

        {/* Top Header Badge */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 8,
            backgroundColor: 'rgba(10, 15, 25, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#76B900' }} />
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            DREAMS UNTOLD INVESTIGATION · NVIDIA GTC BERLIN 2026
          </span>
        </div>

        {/* Broadcast Live Demo Telemetry Banner (Lifespan: 135f / 4.5s) */}
        <Sequence from={15} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              right: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '18px 32px',
              borderRadius: 10,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div>
              <div style={{ color: '#76B900', fontSize: 24, fontWeight: 800, letterSpacing: '0.08em' }}>
                LIVE KEYNOTE DEMO · BERLIN TEMPODROM
              </div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800, marginTop: 2 }}>
                Jensen Huang Reveals RTX Spark PC · 1 Petaflop in Hand
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#94A3B8', fontSize: 20, fontWeight: 600 }}>MEMORY &amp; POWER</div>
              <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 900 }}>128GB · 95 WATTS</div>
            </div>
          </div>
        </Sequence>

        {/* Dreams Untold Hook Subscribe Request Badge (1st 15 seconds: frames 75 - 255 / 02.5s - 08.5s) */}
        <Sequence from={75} durationInFrames={180}>
          <DreamsUntoldHookSubscribeBadge durationInFrames={180} />
        </Sequence>

        {/* Second Spec Callout Pill (Lifespan: 135f / 4.5s) */}
        <Sequence from={330} durationInFrames={135}>
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '20px 32px',
              borderRadius: 10,
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #3B82F6',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#3B82F6', fontSize: 22, fontWeight: 800 }}>COMMERCIAL PRODUCTION SILICON</div>
            <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 800, marginTop: 2 }}>
              100% Offline Local 70B AI · Zero Cloud API Dependencies
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* =========================================================================
          PART 2: [00:24.50 - 00:54.03 | frames 735 - 1621] NARRATOR THESIS & 3-FEATURE BLITZ
          886 frames (29.52s) continuous Andrew voiceover over 3 rhythmic B-roll cuts
          ========================================================================= */}
      <Sequence from={735} durationInFrames={886}>

        {/* Cut 1: [0 - 300f | 10.0s] Vera Rubin Blade Teardown */}
        <Sequence from={0} durationInFrames={300}>
          <OffthreadVideo
            src={staticFile('gtc_berlin/assets/footage/broll/broll_03_hardware_blades_liquid_cooling.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            volume={0.08}
          />
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '20px 32px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #76B900',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#76B900', fontSize: 22, fontWeight: 800 }}>PILLAR 1: SILICON ARCHITECTURE</div>
            <div style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 800 }}>
              Vera Rubin NVL72 · 100% Direct Liquid Cooling · Zero Internal Wiring
            </div>
          </div>
        </Sequence>

        {/* Cut 2: [300 - 600f | 10.0s] MicroDuck Robot Simulation in Isaac Sim */}
        <Sequence from={300} durationInFrames={300}>
          <OffthreadVideo
            src={staticFile('gtc_berlin/assets/footage/broll/broll_14_microduck_isaac_sim_simulation.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            volume={0.08}
          />
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '20px 32px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #F59E0B',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#F59E0B', fontSize: 22, fontWeight: 800 }}>PILLAR 2: PHYSICAL AI &amp; ROBOTICS</div>
            <div style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 800 }}>
              Pollen MicroDuck · Sim-to-Real Neural Flashing from Isaac Sim
            </div>
          </div>
        </Sequence>

        {/* Cut 3: [600 - 886f | 9.53s] DSX Pod 28.5t Container Logistics */}
        <Sequence from={600} durationInFrames={286}>
          <OffthreadVideo
            src={staticFile('gtc_berlin/assets/footage/broll/broll_08_dsx_pod_container_cad_logistics.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            volume={0.08}
          />
          <div
            style={{
              position: 'absolute',
              bottom: SAFE_ZONES.BOTTOM_CLEARANCE_PX,
              left: SAFE_ZONES.HORIZONTAL_MARGIN_PX,
              padding: '20px 32px',
              backgroundColor: 'rgba(8, 12, 22, 0.94)',
              borderLeft: '6px solid #3B82F6',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 8,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ color: '#3B82F6', fontSize: 22, fontWeight: 800 }}>PILLAR 3: INDUSTRIAL INFRASTRUCTURE</div>
            <div style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 800 }}>
              28.5-Ton Factory-Integrated DSX Pod Container · Turnkey AI Factory
            </div>
          </div>
        </Sequence>

        {/* Seamless Voiceover Act 0 Part 2 (AndrewMultilingualNeural @ -14 LUFS) */}
        <Audio src={staticFile('gtc_berlin/assets/audio/act0_part2.mp3')} volume={1.0} />
      </Sequence>

      {/* =========================================================================
          PART 3: [00:54.03 - 00:58.03 | frames 1621 - 1741] MASTER TITLE SHOWCASE & ROADMAP
          120 frames (4.0s) kinetic broadcast title reveal over live moving arena (Snappy Retention Cut)
          ========================================================================= */}
      <Sequence from={1621} durationInFrames={120}>
        <OffthreadVideo
          src={staticFile('gtc_berlin/assets/footage/broll/broll_01_tempodrom_arena_atmosphere.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          volume={0.08}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 80px',
            background: 'radial-gradient(ellipse at center, rgba(5, 7, 13, 0.6) 0%, rgba(5, 7, 13, 0.92) 85%)',
          }}
        >
          {/* Eyebrow Label */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 22px',
              borderRadius: 6,
              backgroundColor: 'rgba(118, 185, 0, 0.15)',
              border: '1px solid #76B900',
              marginBottom: 18,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#76B900' }} />
            <span
              style={{
                color: '#76B900',
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              SPECIAL INVESTIGATION
            </span>
          </div>

          {/* Main Punch Title */}
          <h1
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              margin: '0 0 24px 0',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
              maxWidth: 1400,
            }}
          >
            HOW NVIDIA JUST LOCKED DOWN THE NEXT DECADE OF AI
          </h1>

          {/* Subtitle */}
          <div
            style={{
              fontSize: 26,
              fontWeight: 600,
              color: '#94A3B8',
              marginBottom: 36,
              letterSpacing: '0.02em',
            }}
          >
            NVIDIA GTC Berlin 2026 Keynote Breakdown · The Full-Stack Hardware Monopoly
          </div>

          {/* 3 Pillars of the Documentary Roadmap */}
          <div
            style={{
              display: 'flex',
              gap: 20,
              justifyContent: 'center',
              width: '100%',
              maxWidth: 1300,
            }}
          >
            {[
              {
                num: '01',
                title: '1 PETAFLOP LAPTOP',
                desc: 'RTX Spark & Local 70B AI',
                color: '#76B900',
              },
              {
                num: '02',
                title: 'PHYSICAL AI & AGENTS',
                desc: 'MicroDuck & OpenShell Sandbox',
                color: '#F59E0B',
              },
              {
                num: '03',
                title: '28.5-TON TOLLBOOTH',
                desc: 'DSX Pod Modular AI Factory',
                color: '#3B82F6',
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 24px',
                  backgroundColor: 'rgba(10, 15, 25, 0.88)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderLeft: `4px solid ${pillar.color}`,
                  borderRadius: 8,
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: pillar.color,
                    fontFamily: 'Space Mono, monospace',
                  }}
                >
                  {pillar.num}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 800 }}>
                    {pillar.title}
                  </div>
                  <div style={{ color: '#94A3B8', fontSize: 16, fontWeight: 500 }}>
                    {pillar.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
