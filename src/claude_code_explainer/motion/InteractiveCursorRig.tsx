import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GoogleDocsLogo, CursorArrow, ClaudeLogo } from './Icons';

export const InteractiveCursorRig: React.FC<{
  workflowTitle?: string;
  buttonLabel?: string;
}> = ({
  workflowTitle = "Google Docs AI Extension // Live Generation",
  buttonLabel = "Execute Claude Action",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring camera entrance
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  // 2. Continuous camera drift
  const cameraScale = interpolate(frame, [0, 240], [1.0, 1.05], { extrapolateRight: 'clamp' });
  const cameraTiltX = interpolate(frame, [0, 240], [-2.0, -3.2]);
  const cameraTiltY = interpolate(frame, [0, 240], [3.5, 1.8]);

  // 3. Cursor movement: flies across screen along a natural curve towards the button
  // Button target center is around (x: 590, y: 220) relative to card center
  const cursorProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 80, mass: 0.7 },
  });

  const cursorX = interpolate(cursorProgress, [0, 1], [380, 0]);
  const cursorY = interpolate(cursorProgress, [0, 1], [220, 0]);

  // 4. Click action occurs at frame 48
  const clickFrame = 48;
  const isClicked = frame >= clickFrame;
  const clickRecoil = interpolate(
    frame,
    [clickFrame - 2, clickFrame, clickFrame + 4, clickFrame + 8],
    [1.0, 0.82, 1.05, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Ripple wave animation
  const rippleProgress = interpolate(frame, [clickFrame, clickFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.3, 1.8]);
  const rippleOpacity = interpolate(rippleProgress, [0, 0.2, 1], [0, 0.75, 0]);

  // 5. Result materialization (the synthesized document / dashboard fades & slides up)
  const resultProgress = spring({
    frame: frame - (clickFrame + 4),
    fps,
    config: { damping: 13, stiffness: 100 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090D17',
        perspective: 1600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
      }}
    >
      {/* Background Soft Studio Ambient Aura */}
      <div
        style={{
          position: 'absolute',
          width: 1300,
          height: 800,
          background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.12) 0%, rgba(9, 13, 23, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Tactile Floating Card */}
      <div
        style={{
          position: 'relative',
          width: 1140,
          minHeight: 640,
          transform: `
            scale(${cardEntrance * cameraScale})
            rotateX(${cameraTiltX}deg)
            rotateY(${cameraTiltY}deg)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 32,
          background: 'rgba(15, 23, 42, 0.90)',
          backdropFilter: 'blur(32px)',
          border: '1.5px solid rgba(45, 212, 191, 0.45)',
          boxShadow: `
            0 32px 80px rgba(0, 0, 0, 0.85),
            0 1px 1px rgba(255, 255, 255, 0.16) inset,
            0 0 45px rgba(20, 184, 166, 0.18)
          `,
          padding: '48px 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Floating Glass Pill Badge (Identical to Nate Herk frame_045s.jpg) */}
        <div
          style={{
            position: 'absolute',
            top: -24,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 24px',
            borderRadius: 30,
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(45, 212, 191, 0.6)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6), 0 0 20px rgba(45, 212, 191, 0.3)',
            fontSize: 16,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.02em',
          }}
        >
          <GoogleDocsLogo size={22} />
          <span>{workflowTitle}</span>
        </div>

        {/* Prompt Input Box */}
        <div
          style={{
            marginTop: 18,
            padding: '24px 28px',
            borderRadius: 20,
            background: 'rgba(30, 41, 59, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ClaudeLogo size={28} />
            <div>
              <div style={{ color: '#94A3B8', fontSize: 13, fontWeight: 700, letterSpacing: '0.05em' }}>
                AUTONOMOUS SYSTEM PROMPT
              </div>
              <div style={{ color: '#F8FAFC', fontSize: 18, fontWeight: 600, marginTop: 4 }}>
                "Tighten executive summary, format KPI table, and generate 4 roadmap milestones"
              </div>
            </div>
          </div>

          {/* Interactive Action Button (Target of Cursor) */}
          <div
            style={{
              position: 'relative',
              padding: '14px 28px',
              borderRadius: 14,
              background: isClicked
                ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                : 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 15,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              boxShadow: isClicked
                ? '0 8px 24px rgba(16, 185, 129, 0.45)'
                : '0 8px 24px rgba(14, 165, 233, 0.45)',
              transform: `scale(${clickRecoil})`,
              transition: 'background 0.2s ease',
            }}
          >
            {/* Click Ripple Effect */}
            {frame >= clickFrame && frame < clickFrame + 25 && (
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 80,
                  height: 80,
                  marginTop: -40,
                  marginLeft: -40,
                  borderRadius: '50%',
                  border: '2px solid #FFFFFF',
                  transform: `scale(${rippleScale})`,
                  opacity: rippleOpacity,
                  pointerEvents: 'none',
                }}
              />
            )}
            <span>{isClicked ? '✓ Action Executed' : buttonLabel}</span>
          </div>
        </div>

        {/* Dynamic Materialized Output Area */}
        <div
          style={{
            marginTop: 24,
            padding: '28px 32px',
            borderRadius: 20,
            background: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            minHeight: 280,
            transform: `translateY(${interpolate(resultProgress, [0, 1], [30, 0])}px)`,
            opacity: resultProgress,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
              <span style={{ color: '#F8FAFC', fontWeight: 800, fontSize: 17 }}>Executive Briefing — AI Automation Audit</span>
            </div>
            <span style={{ color: '#64748B', fontSize: 13, fontWeight: 600 }}>Google Docs Live Sync · 0.28s</span>
          </div>

          {/* 3 Metric Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginTop: 20 }}>
            <div style={{ padding: '16px 20px', borderRadius: 14, background: 'rgba(30, 41, 59, 0.45)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ color: '#94A3B8', fontSize: 12, fontWeight: 700 }}>REVENUE LEVER</div>
              <div style={{ color: '#38BDF8', fontSize: 28, fontWeight: 900, marginTop: 4 }}>+314%</div>
              <div style={{ color: '#64748B', fontSize: 12, marginTop: 2 }}>Workflow throughput</div>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 14, background: 'rgba(30, 41, 59, 0.45)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ color: '#94A3B8', fontSize: 12, fontWeight: 700 }}>SUBSCRIPTION SAVINGS</div>
              <div style={{ color: '#34D399', fontSize: 28, fontWeight: 900, marginTop: 4 }}>$1,420</div>
              <div style={{ color: '#64748B', fontSize: 12, marginTop: 2 }}>Monthly SaaS eliminated</div>
            </div>
            <div style={{ padding: '16px 20px', borderRadius: 14, background: 'rgba(30, 41, 59, 0.45)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ color: '#94A3B8', fontSize: 12, fontWeight: 700 }}>ENGINEERING LATENCY</div>
              <div style={{ color: '#FCD34D', fontSize: 28, fontWeight: 900, marginTop: 4 }}>0.38s</div>
              <div style={{ color: '#64748B', fontSize: 12, marginTop: 2 }}>Average terminal response</div>
            </div>
          </div>
        </div>

        {/* Animated Moving SVG Cursor */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            right: 140,
            transform: `translate(${cursorX}px, ${cursorY}px) scale(${clickRecoil})`,
            pointerEvents: 'none',
            zIndex: 100,
            filter: 'drop-shadow(0 6px 14px rgba(0, 0, 0, 0.6))',
          }}
        >
          <CursorArrow size={42} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
