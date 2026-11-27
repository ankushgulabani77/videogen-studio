import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AndroidLogo, GoogleGLogo, WindowsLogo } from './BrandLogos';

/**
 * KernelArchitectureBreakdown — Mobile-First Architecture Comparison
 * Uses official brand logos, large readable stats, clean monochromatic typography,
 * and zero tiny footnotes or rainbow-colored text.
 */
export const KernelArchitectureBreakdown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [30, 0]);

  // Comparison metrics (Mobile-First: Big numbers, punchy labels, zero tiny clutter)
  const metrics = [
    {
      label: 'VM EMULATION OVERHEAD',
      windows: '140ms (VIRTUAL)',
      google: '0ms (NATIVE KERNEL)',
    },
    {
      label: 'IDLE BACKGROUND RAM',
      windows: '+1.8 GB RAM OVERHEAD',
      google: '0 MB (SHARED MEMORY)',
    },
    {
      label: 'PHONE CONTINUITY',
      windows: 'MANUAL CLOUD SYNC',
      google: 'INSTANT WIRELESS BRIDGE',
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: 80,
        paddingRight: 80,
        paddingBottom: 40,
        zIndex: 40,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {/* Top Header */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(7, 11, 20, 0.90)',
            padding: '6px 18px',
            borderRadius: 4,
            borderLeft: `5px solid #FFFFFF`,
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            ARCHITECTURE BENCHMARK · KERNEL MEMORY DIVIDE
          </span>
        </div>

        <h2
          style={{
            fontFamily: 'Bebas Neue, Impact, sans-serif',
            fontSize: 72,
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1.0,
            letterSpacing: '0.04em',
            textShadow: '0 4px 20px rgba(0,0,0,0.8)',
          }}
        >
          WIN32 LEGACY BLOAT VS UNIFIED KERNEL
        </h2>
      </div>

      {/* Side-by-Side Platform Faceoff (Clean Broadcast Grid) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
          maxWidth: 1600,
        }}
      >
        {/* Left: Traditional Windows 11 PC */}
        <div
          style={{
            backgroundColor: 'rgba(7, 11, 20, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.20)',
            borderRadius: 8,
            padding: '30px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Platform Header with Official Windows Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: 16 }}>
            <WindowsLogo size={44} />
            <div>
              <div
                style={{
                  fontFamily: 'Bebas Neue, Impact, sans-serif',
                  fontSize: 46,
                  color: '#FFFFFF',
                  lineHeight: 1.0,
                }}
              >
                MICROSOFT WINDOWS 11
              </div>
              <div
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 18,
                  color: 'rgba(255,255,255,0.7)',
                  letterSpacing: '0.08em',
                }}
              >
                40-YEAR HYBRID NT KERNEL
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {metrics.map((m, idx) => (
              <div
                key={idx}
                style={{
                  borderBottom: idx < metrics.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  paddingBottom: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 18,
                    color: 'rgba(255,255,255,0.6)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    marginBottom: 6,
                  }}
                >
                  {m.label}
                </div>
                <div
                  style={{
                    fontFamily: 'Bebas Neue, Impact, sans-serif',
                    fontSize: 44,
                    color: 'rgba(255, 255, 255, 0.75)',
                    lineHeight: 1.0,
                    letterSpacing: '0.03em',
                  }}
                >
                  {m.windows}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Googlebook OS (Unified Linux Kernel) */}
        <div
          style={{
            backgroundColor: 'rgba(7, 11, 20, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.20)',
            borderRadius: 8,
            padding: '30px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Platform Header with Official Google & Android Logos */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <GoogleGLogo size={44} />
              <AndroidLogo size={38} color="#3DDC84" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'Bebas Neue, Impact, sans-serif',
                  fontSize: 46,
                  color: '#FFFFFF',
                  lineHeight: 1.0,
                }}
              >
                GOOGLEBOOK OS
              </div>
              <div
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 18,
                  color: 'rgba(255,255,255,0.7)',
                  letterSpacing: '0.08em',
                }}
              >
                UNIFIED LINUX & ANDROID MEMORY
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {metrics.map((m, idx) => (
              <div
                key={idx}
                style={{
                  borderBottom: idx < metrics.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  paddingBottom: 16,
                }}
              >
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 18,
                    color: 'rgba(255,255,255,0.6)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    marginBottom: 6,
                  }}
                >
                  {m.label}
                </div>
                <div
                  style={{
                    fontFamily: 'Bebas Neue, Impact, sans-serif',
                    fontSize: 44,
                    color: '#FFFFFF',
                    lineHeight: 1.0,
                    letterSpacing: '0.03em',
                  }}
                >
                  {m.google}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
