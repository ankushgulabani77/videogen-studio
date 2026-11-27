import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Video,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BottomCard } from '../components/BottomCard';
import {
  COLOR_BORDER,
  COLOR_CARD,
  COLOR_CORAL,
  COLOR_CYAN,
  COLOR_EMERALD,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

export const Scene7_Act2PhoneRam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous subtle Ken Burns camera drift
  const scale = interpolate(frame, [0, 814], [0.85, 0.93], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 814], [-180, -195], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrance for Hardware Telemetry HUD (Frame 380+)
  const hudEntrance = spring({
    frame: frame - 380,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_05_act2_phone_ram.mp3')}
        volume={1.0}
      />

      {/* Top Telemetry Header with dark pill backdrop */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            backdropFilter: 'blur(12px)',
            padding: '6px 16px',
            borderRadius: 20,
            border: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: COLOR_EMERALD,
              boxShadow: `0 0 10px ${COLOR_EMERALD}`,
            }}
          />
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 12,
              fontWeight: 700,
              color: COLOR_WHITE,
              letterSpacing: '2px',
            }}
          >
            CONSUMER HARDWARE BENCHMARK // STANDARD SMARTPHONE DRAM
          </span>
        </div>
        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            backdropFilter: 'blur(12px)',
            padding: '6px 16px',
            borderRadius: 20,
            border: '1px solid rgba(255, 255, 255, 0.12)',
            fontFamily: 'Space Mono, monospace',
            fontSize: 11,
            color: COLOR_MUTED,
            letterSpacing: '1px',
          }}
        >
          QUANTIZATION: INT4 // ZERO THERMAL THROTTLING
        </div>
      </div>

      {/* Background Video with continuous Ken Burns camera push */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translateY(${translateY}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile(
            'embedding_gemma/assets/footage/clip10_ondevice_ram_phone.mp4'
          )}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
          muted
        />
      </div>

      {/* Live Smartphone RAM Allocation HUD (Positioned on the RIGHT side of the phone, Frame 380+) */}
      {frame >= 380 && (
        <div
          style={{
            position: 'absolute',
            top: 110,
            right: 60,
            width: 380,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            opacity: hudEntrance,
            transform: `translateX(${interpolate(hudEntrance, [0, 1], [40, 0])}px)`,
            boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
            zIndex: 35,
          }}
        >
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              fontWeight: 700,
              color: COLOR_CYAN,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            MOBILE RAM ALLOCATION (8 GB TOTAL)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Server Model */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: COLOR_MUTED }}>Server LLM (Cloud)</span>
                <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_CORAL, fontWeight: 700 }}>
                  4,800 MB (60%)
                </span>
              </div>
              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                <div style={{ width: '60%', height: '100%', backgroundColor: COLOR_CORAL, borderRadius: 3 }} />
              </div>
            </div>

            {/* Chrome Tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: COLOR_MUTED }}>Chrome Browser (3 Tabs)</span>
                <span style={{ fontFamily: 'Space Mono, monospace', color: '#FACC15', fontWeight: 700 }}>
                  650 MB (8.1%)
                </span>
              </div>
              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                <div style={{ width: '8.1%', height: '100%', backgroundColor: '#FACC15', borderRadius: 3 }} />
              </div>
            </div>

            {/* EmbeddingGemma 2 Text */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: COLOR_WHITE, fontWeight: 700 }}>EmbeddingGemma 2 (Text Core)</span>
                <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_EMERALD, fontWeight: 800 }}>
                  191 MB (2.4%!)
                </span>
              </div>
              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                <div
                  style={{
                    width: '2.4%',
                    height: '100%',
                    backgroundColor: COLOR_EMERALD,
                    boxShadow: `0 0 10px ${COLOR_EMERALD}`,
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>

            {/* Full Multimodal Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: COLOR_WHITE, fontWeight: 700 }}>Full Multimodal Stack (740M)</span>
                <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_CYAN, fontWeight: 800 }}>
                  567 MB (7.1%)
                </span>
              </div>
              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3 }}>
                <div
                  style={{
                    width: '7.1%',
                    height: '100%',
                    backgroundColor: COLOR_CYAN,
                    boxShadow: `0 0 10px ${COLOR_CYAN}`,
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>

            {/* Hardware Telemetry Specs */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: 8,
                marginTop: 4,
                borderTop: '1px solid rgba(255,255,255,0.12)',
                fontSize: 10,
                color: COLOR_MUTED,
                fontFamily: 'Space Mono, monospace',
              }}
            >
              <span>LATENCY: 82MS</span>
              <span>POWER: 0.04W</span>
              <span>THERMALS: 0.0°C</span>
            </div>
          </div>
        </div>
      )}

      {/* Card 1: The Hardware Reality (0 to 400) */}
      <BottomCard
        category="THE HARDWARE REALITY"
        headline="Server AI Models Turn Smartphones Into Pocket Warmers"
        body="Gigabytes of RAM and heavy thermal dissipation prevent cloud LLMs from running on edge devices."
        metric=">4,000 MB"
        metricLabel="Server Model Footprint"
        accentColor={COLOR_CORAL}
        delay={15}
        exitFrame={400}
      />

      {/* Card 2: On-Device Hardware Footprint (420 to 814) */}
      <BottomCard
        category="ON-DEVICE HARDWARE FOOTPRINT"
        headline="191 MB Active RAM (Text) · 567 MB (Multimodal)"
        body="Lighter than a few browser tabs. Quantized INT4 weights run natively on standard phone processors."
        metric="191 MB"
        metricLabel="Text Search RAM"
        accentColor={COLOR_CYAN}
        delay={420}
      />
    </AbsoluteFill>
  );
};
