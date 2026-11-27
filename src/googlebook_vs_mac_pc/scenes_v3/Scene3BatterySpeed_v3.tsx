import React from 'react';

import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  OffthreadVideo,
} from 'remotion';
import { TechAmbientBackdrop } from '../components_v2/TechAmbientBackdrop';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';
import { RapidFeatureMicroPill } from '../components_v3/RapidFeatureMicroPill';
import { Dave2DMinimalSpecTable } from '../components_v3/Dave2DMinimalSpecTable';

export const SCENE_3_FRAMES = 2213; // 73.75s

export const Scene3BatterySpeed_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#EF4444" intensity={0.3} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (11 CUTS · 4.5s TO 11.8s · ZERO REPEATS)
          Voiceover Clause Synchronized & Action Completion Mandate Guaranteed
         ========================================================================= */}

      {/* Cut 1 (0 - 165 / 5.50s): Legacy PC thermal exhausts & whining fan grills */}
      <Sequence from={0} durationInFrames={165}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_23_msft_copilot_silicon_platform.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <FeaturePillBanner
            title="SILENT ARM ARCHITECTURE"
            highlightMetric="SNAPDRAGON X ELITE"
            subtitle="NO SCREAMING FANS · 20+ HR ENDURANCE"
            accentColor="#EF4444"
            logo="snapdragon"
            iconType="cpu"
          />
        </div>
      </Sequence>

      {/* Cut 2 (165 - 345 / 6.00s): Thermal comparison & x86 excess heat problem */}
      <Sequence from={165} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_30_msft_surface_hardware_ports_magsafe.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="INTEL x86: 46°C THERMAL THROTTLING"
            subtitle="LOUD WHINING FANS · BATTERY DEPLETED BY NOON"
            badgeText="x86 HEAT"
            logo="none"
            durationInFrames={180}
            accentColor="#EF4444"
          />
        </div>
      </Sequence>

      {/* Cut 3 (345 - 550 / 6.83s): Qualcomm Snapdragon ARM architecture & fireball assembly */}
      <Sequence from={345} durationInFrames={205}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_28_snapdragon_fireball_particle_assembly.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 4 (550 - 770 / 7.33s): ACTION COMPLETION: Snapdragon 4nm silicon die assembly */}
      <Sequence from={550} durationInFrames={220}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_27_snapdragon_x_elite_silicon_die.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="12-CORE ORYON ARM CPU · 4NM TSMC"
            subtitle="MASSIVE MULTI-CORE EFFICIENCY"
            badgeText="4NM SILICON"
            logo="snapdragon"
            durationInFrames={220}
            accentColor="#EF4444"
          />
        </div>
      </Sequence>

      {/* Cut 5 (770 - 905 / 4.50s): Motherboard macro flyover: zero fans, dense copper traces */}
      <Sequence from={770} durationInFrames={135}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_29_snapdragon_motherboard_trace_flyover.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 6 (905 - 1120 / 7.17s): Library silent typing test: 0.0 dB fan noise */}
      <Sequence from={905} durationInFrames={215}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_04_dell_xps_fanless_silent_chassis.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="0.0 dB FAN NOISE · ABSOLUTE SILENCE"
            subtitle="INSTANT RESUME UNDER HEAVY WORKLOADS"
            badgeText="SILENT OPERATION"
            logo="none"
            durationInFrames={215}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 7 (1120 - 1280 / 5.33s): Dave2D battery endurance benchmark table */}
      <Sequence from={1120} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_37_snapdragon_wafer_circuitry.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.32) blur(6px)',
            }}
            muted
          />
          <Dave2DMinimalSpecTable
            durationInFrames={160}
            cyanAccent="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 8 (1280 - 1460 / 6.00s): Fanless silent acoustics & ultra-efficient architecture */}
      <Sequence from={1280} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_24_surface_fanless_acoustics.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 9 (1460 - 1625 / 5.50s): Lid shut, purple Glow Bar pulse, sleep state */}
      <Sequence from={1460} durationInFrames={165}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_05_google_io_glowbar_sleep_pulse.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 10 (1625 - 1860 / 7.83s): Keyboard macro branding & 72h standby efficiency */}
      <Sequence from={1625} durationInFrames={235}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_08_googlebook_keyboard_macro_branding.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="72-HOUR STANDBY · 94% REMAINING"
            subtitle="ZERO OVERNIGHT PHANTOM BATTERY DRAIN"
            badgeText="STANDBY KING"
            logo="battery"
            durationInFrames={235}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 11a (1860 - 2035 / 5.83s): Unified Memory Architecture Platform */}
      <Sequence from={1860} durationInFrames={175}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_06_snapdragon_unified_memory_architecture.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="16GB RAM STANDARD AT $899"
            subtitle="APPLE STILL CHARGES $200 FOR 16GB"
            badgeText="VALUE ADVANTAGE"
            logo="google"
            durationInFrames={175}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 11b (2035 - 2213 / 5.93s): Memory Scalability Configuration Portal */}
      <Sequence from={2035} durationInFrames={178}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_22_apple_m5_silicon_die_reveal.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* =========================================================================
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={SCENE_3_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch3_battery_speed.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
