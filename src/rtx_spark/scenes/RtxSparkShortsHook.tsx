import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { NvidiaLogo } from '../components/BrandLogos';

/**
 * NVIDIA RTX Spark: 1-Petaflop Laptop Hook
 * YouTube Shorts Native 9:16 Edition (1080x1920)
 *
 * Safe Zones:
 * - Top Clearance: 240px (clears header, sound button)
 * - Bottom Clearance: 500px (clears video title, channel avatar, subscribe button)
 * - Right Clearance: 140px (clears like, comment, share, remix buttons)
 * - Usable Width: Max 880px centered horizontally
 */

export const RTX_SPARK_SHORTS_DURATION = 900; // 30.0 seconds @ 30fps

export const RtxSparkShortsHook: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  // Header entrance spring
  const headerSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  // Keynote Soundbite HUD Spring (0 - 270)
  const keynoteSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 200 },
  });
  const keynoteOpacity = interpolate(
    frame,
    [0, 15, 250, 270],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Price Shock Card Spring (300 - 520)
  const priceSpring = spring({
    frame: frame - 300,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const priceOpacity = interpolate(
    frame,
    [300, 315, 500, 520],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Offline AI Architecture HUD Spring (600 - 880)
  const aiSpring = spring({
    frame: frame - 600,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const aiOpacity = interpolate(
    frame,
    [600, 615, 860, 885],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#020617', width: 1080, height: 1920 }}>
      {/* =========================================================================
          AUDIO TRACKS: KEYNOTE SOUNDBITE (0-270) + MASTER NARRATION (270-900)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={270}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/unmuted_act1_hook.mp3')}
          volume={1.0}
        />
      </Sequence>
      <Sequence from={270} durationInFrames={630}>
        <Audio
          src={staticFile('rtx_spark/assets/audio/vo_plain_act1.mp3')}
          volume={1.0}
        />
      </Sequence>

      {/* =========================================================================
          BACKGROUND VIDEO TIMELINE (100% AUTHENTIC DOCUMENTARY FOOTAGE)
          ========================================================================= */}
      {/* CUT 0: Jensen Computex Keynote Soundbite (0 - 270 / 9.0s) */}
      <Sequence from={0} durationInFrames={270}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/unmuted_hook_clean.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.15)',
            transformOrigin: '50% 35%',
          }}
        />
      </Sequence>

      {/* CUT 1: Surface Ultra Chassis Profile (270 - 365 / 3.17s) */}
      <Sequence from={270} durationInFrames={95}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/broll_14_surface_ultra_chassis_profile.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* CUT 2: Asus ROG Milled Logo (365 - 455 / 3.0s) */}
      <Sequence from={365} durationInFrames={90}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/fresh_laptop_asus_rog_milled_logo_05.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* CUT 3: Jensen Reinventing the PC Slide (455 - 550 / 3.17s) */}
      <Sequence from={455} durationInFrames={95}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/keynote_01_jensen_reinvent_pc_spark_slide.mp4')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.1)',
            transformOrigin: '50% 40%',
          }}
        />
      </Sequence>

      {/* CUT 4: Surface Ultra Display Tilt Easel (550 - 640 / 3.0s) */}
      <Sequence from={550} durationInFrames={90}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/broll_34_surface_ultra_display_tilt_easel.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* CUT 5: Surface Ultra Stylus Drawing (640 - 725 / 2.83s) */}
      <Sequence from={640} durationInFrames={85}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/laptop_11_surface_ultra_stylus_drawing.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* CUT 6: Surface Ultra Haptic Trackpad (725 - 900 / 5.83s) */}
      <Sequence from={725} durationInFrames={175}>
        <OffthreadVideo
          src={staticFile('rtx_spark/assets/footage/broll_17_surface_ultra_haptic_trackpad.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Sequence>

      {/* Scrim Overlay for crisp text legibility */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(2,6,23,0.7) 0%, transparent 22%, transparent 62%, rgba(2,6,23,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* =========================================================================
          TOP HEADER BADGE (Native 9:16 Centered Safe Zone)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(headerSpring, [0, 1], [-20, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '14px 24px',
          backgroundColor: 'rgba(10, 15, 25, 0.94)',
          backdropFilter: 'blur(20px)',
          borderRadius: 10,
          border: '1.5px solid rgba(255, 255, 255, 0.16)',
          borderLeft: '5px solid #76B900',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8)',
          opacity: interpolate(headerSpring, [0, 1], [0, 1]),
          zIndex: 60,
        }}
      >
        <NvidiaLogo size={32} />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, Inter, sans-serif',
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          NVIDIA COMPUTEX · OFFICIAL KEYNOTE
        </span>
      </div>

      {/* =========================================================================
          CARD 1: JENSEN HUANG SOUNDBITE HUD (Frames 0 - 270)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(keynoteSpring, [0, 1], [25, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          opacity: keynoteOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(8, 12, 22, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #76B900',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
          }}
        >
          <div
            style={{
              color: '#76B900',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            JENSEN HUANG · FOUNDER &amp; CEO, NVIDIA
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 38,
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: 16,
            }}
          >
            1 Petaflop in One Hand
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>UNIFIED MEMORY</div>
              <div style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 900 }}>128GB LPDDR5X</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>POWER CONSUMPTION</div>
              <div style={{ color: '#FFFFFF', fontSize: 24, fontWeight: 900 }}>95 WATTS PEAK</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          CARD 2: DAVE2D PRICE SHOCK CARD (Frames 300 - 520)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(priceSpring, [0, 1], [25, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          opacity: priceOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(8, 12, 22, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #EF4444',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
          }}
        >
          <div
            style={{
              color: '#EF4444',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            THE HARDWARE REALITY · PRICE SPIKE
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 36,
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: 16,
            }}
          >
            Base $2,600 → Up to $7,000
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>BASE CONFIG</div>
              <div style={{ color: '#E2E8F0', fontSize: 24, fontWeight: 900 }}>$2,600</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                padding: '10px 14px',
                borderRadius: 8,
                border: '1px solid rgba(239, 68, 68, 0.3)',
              }}
            >
              <div style={{ color: '#FCA5A5', fontSize: 13, fontWeight: 700 }}>MAX 128GB SPEC</div>
              <div style={{ color: '#EF4444', fontSize: 24, fontWeight: 900 }}>$6,500 - $7,000</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          CARD 3: LOCAL OFFLINE AI ARCHITECTURE HUD (Frames 600 - 880)
          ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 500,
          left: '50%',
          transform: `translateX(-50%) translateY(${interpolate(aiSpring, [0, 1], [25, 0])}px)`,
          width: '88%',
          maxWidth: 880,
          opacity: aiOpacity,
          zIndex: 60,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(8, 12, 22, 0.95)',
            backdropFilter: 'blur(24px)',
            padding: '24px 28px',
            borderRadius: 14,
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '6px solid #3B82F6',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.90)',
          }}
        >
          <div
            style={{
              color: '#3B82F6',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            COMMERCIAL PRODUCTION SILICON
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, Inter, sans-serif',
              fontSize: 36,
              fontWeight: 900,
              lineHeight: 1.2,
              marginBottom: 16,
            }}
          >
            100% Offline Local 70B AI
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
              paddingTop: 14,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>CLOUD DEPENDENCY</div>
              <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>ZERO CLOUD APIS</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                padding: '10px 14px',
                borderRadius: 8,
              }}
            >
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700 }}>INFERENCE LATENCY</div>
              <div style={{ color: '#10B981', fontSize: 22, fontWeight: 900 }}>ZERO API LAG</div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
