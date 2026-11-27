import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const FableVsMythosDossier: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const subtleDrift = interpolate(frame, [0, 180], [1.0, 1.025], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(5, 8, 15, 0.78)',
        backdropFilter: 'blur(16px)',
        transform: `scale(${subtleDrift})`,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 1560,
          background: 'rgba(10, 14, 25, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 24,
          padding: '48px 56px',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.90)',
          opacity: containerSpring,
          transform: `translateY(${interpolate(containerSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(239, 68, 68, 0.16)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              color: '#EF4444',
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.14em',
              padding: '6px 16px',
              borderRadius: 8,
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            SAFETY PROTOCOL & MODEL ARCHITECTURE
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF', margin: '4px 0' }}>
            THE TWIN FRONTIER RELEASES
          </h1>
          <p style={{ fontSize: 22, color: 'rgba(255, 255, 255, 0.65)', margin: 0 }}>
            Identical Neural Weights · Divergent Operational Boundaries
          </p>
        </div>

        {/* Split Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          {/* Card 1: Fable 5.2 */}
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.14) 0%, rgba(10, 15, 26, 0.85) 100%)',
              border: '1.5px solid rgba(16, 185, 129, 0.55)',
              borderRadius: 20,
              padding: '36px 40px',
              boxShadow: '0 16px 40px rgba(16, 185, 129, 0.15)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span
                style={{
                  background: 'rgba(16, 185, 129, 0.25)',
                  color: '#10B981',
                  fontSize: 16,
                  fontWeight: 800,
                  padding: '6px 14px',
                  borderRadius: 8,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                PUBLIC COMMERCIAL RELEASE
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#10B981' }}>UNRESTRICTED API</span>
            </div>

            <h2 style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF', margin: '0 0 16px 0' }}>
              Claude Fable 5.2
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 19, color: 'rgba(255, 255, 255, 0.82)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                <span>Active Safety & Biological Alignment Gates</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                <span>Available on AWS Bedrock, Vertex AI & Claude Code</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                <span>$8.00 / M Input · $40.00 / M Output · $0.20 Cache</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                <span>Autonomous Hardware PCB & Software Architecture</span>
              </div>
            </div>
          </div>

          {/* Card 2: Mythos 5.2 */}
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(239, 68, 68, 0.14) 0%, rgba(10, 15, 26, 0.85) 100%)',
              border: '1.5px solid rgba(239, 68, 68, 0.55)',
              borderRadius: 20,
              padding: '36px 40px',
              boxShadow: '0 16px 40px rgba(239, 68, 68, 0.15)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span
                style={{
                  background: 'rgba(239, 68, 68, 0.25)',
                  color: '#EF4444',
                  fontSize: 16,
                  fontWeight: 800,
                  padding: '6px 14px',
                  borderRadius: 8,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                GATED RESEARCH CLASSIFICATION
              </span>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#EF4444' }}>RESTRICTED ACCESS</span>
            </div>

            <h2 style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF', margin: '0 0 16px 0' }}>
              Claude Mythos 5.2
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 19, color: 'rgba(255, 255, 255, 0.82)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#EF4444', fontWeight: 800 }}>⚠</span>
                <span>Cybersecurity & Pathogen Safeguards Stripped</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#EF4444', fontWeight: 800 }}>⚠</span>
                <span>Locked Behind Anthropic Vetted Research Program</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#EF4444', fontWeight: 800 }}>⚠</span>
                <span>Full Molecular Biology & Viral Capsid Solvers</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: '#EF4444', fontWeight: 800 }}>⚠</span>
                <span>Requires Multi-party Cryptographic Authorization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
