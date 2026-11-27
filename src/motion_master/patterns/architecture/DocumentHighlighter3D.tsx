import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface DocumentHighlighter3DProps {
  theme?: MotionTheme;
  frame?: number;
  fps?: number;
  documentType?: string;
  patentNumber?: string;
  classification?: string;
  dateString?: string;
  title?: string;
  subtitle?: string;
  preambleText?: string;
  highlightedText?: string;
  postText?: string;
  highlightNote?: string;
  watermarkText?: string;
}

export const DocumentHighlighter3D: React.FC<DocumentHighlighter3DProps> = ({
  theme = THEMES.voxDossier,
  frame: propFrame,
  fps: propFps,
  documentType = 'PATENT DISCLOSURE // CONFIDENTIAL EXHIBIT',
  patentNumber = 'US PAT. APP. NO. 2026/048821-A1',
  classification = 'RESTRICTED EVIDENCE // LEVEL 4',
  dateString = 'OCTOBER 14, 2026',
  title = 'SUB-2nm HIGH-DENSITY INTERCONNECT WITH DUAL SILICON BRIDGES',
  subtitle = 'ASSIGNED TO ADVANCED ARCHITECTURES DIVISION • RECORD OF INVENTION #884-D',
  preambleText = 'WHEREAS the integrated computing device incorporates a multi-die wafer configuration with monolithic micro-bump pitching below 18 micrometers; AND WHEREAS standard interconnect topologies incur signal propagation latency exceeding acceptable clock windows;',
  highlightedText = 'THE EMBODIMENTS REVEAL DIRECT DIE-TO-DIE SILICON BRIDGES REDUCING CROSS-DIE LATENCY BY 41.8% AT FULL THERMAL CAPACITY',
  postText = 'thereby obsoleting conventional multi-socket packaging and establishing unified cross-substrate memory coherence across all primary compute clusters.',
  highlightNote = 'CONFIRMED: 41.8% LATENCY REDUCTION',
  watermarkText = 'CONFIDENTIAL LEAK • DO NOT DUPLICATE',
}) => {
  const videoConfig = useVideoConfig();
  const currentFrame = propFrame ?? useCurrentFrame();
  const currentFps = propFps ?? videoConfig.fps;

  // ── 1. Continuous 3D Camera Drift & Kinetic Physics ────────────────────────
  // Entrance spring
  const paperEntrance = spring({
    frame: currentFrame,
    fps: currentFps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
  });

  // Continuous subtle 3D camera pan & tilt (zero static hold)
  const cameraRotateX = interpolate(currentFrame, [0, 180], [9, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraRotateY = interpolate(currentFrame, [0, 180], [-10, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraRotateZ = interpolate(currentFrame, [0, 180], [-1.2, 0.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraTranslateZ = interpolate(currentFrame, [0, 180], [0, 48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraTranslateY = interpolate(currentFrame, [0, 180], [20, -12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── 2. Glowing Ink Displacement Highlighter Sweep ──────────────────────────
  // Sweep starts at frame 14 and finishes at frame 42
  const highlightProgress = interpolate(currentFrame, [14, 44], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Luminous leading edge glow opacity
  const nibGlowOpacity = interpolate(currentFrame, [14, 20, 42, 48], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Evidence margin note callout badge pop-in
  const noteEntrance = spring({
    frame: Math.max(0, currentFrame - 36),
    fps: currentFps,
    config: { damping: 12, stiffness: 180, mass: 0.6 },
  });

  // Stamp imprint spring (top right corner)
  const stampSpring = spring({
    frame: Math.max(0, currentFrame - 8),
    fps: currentFps,
    config: { damping: 10, stiffness: 210, mass: 0.8 },
  });

  const isLight = theme.isLight;
  const paperBg = isLight ? '#FAF8F2' : '#171A21';
  const paperText = isLight ? '#1F242E' : '#E6ECF5';
  const paperTextMuted = isLight ? '#667085' : '#8A95A5';
  const paperBorder = isLight ? '1px solid rgba(0,0,0,0.12)' : '1px solid rgba(255,255,255,0.12)';
  const highlightColor = theme.accent || '#FACC15';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme.bgGradient || theme.bg,
        overflow: 'hidden',
        perspective: '1400px',
        fontFamily: theme.fontSans,
      }}
    >
      {/* ── Procedural SVG Filters for Paper Grain & Ink Wobble ──────────── */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          {/* Authentic tactile paper grain */}
          <filter id="doc-highlighter-paper-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.05   0 0 0 0 0.08   0 0 0 0 0.12   0 0 0 0.07 0"
            />
          </filter>

          {/* Liquid ink displacement wobble for natural highlighter edge */}
          <filter id="doc-ink-displacement" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="turbulence" baseFrequency="0.04 0.08" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* ── Ambient Background Lighting ─────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          width: '1000px',
          height: '650px',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${theme.accentGlow || 'rgba(250, 204, 21, 0.18)'} 0%, transparent 70%)`,
          filter: 'blur(70px)',
          pointerEvents: 'none',
          transform: `translate3d(0, ${cameraTranslateY * 0.5}px, -100px)`,
        }}
      />

      {/* ── 3D Forensic Document Container ──────────────────────────────── */}
      <div
        style={{
          width: '1240px',
          minHeight: '740px',
          backgroundColor: paperBg,
          borderRadius: '16px',
          border: paperBorder,
          boxShadow: isLight
            ? '0 32px 75px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.05)'
            : '0 36px 90px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)',
          position: 'relative',
          padding: '48px 56px 44px 56px',
          display: 'flex',
          flexDirection: 'column',
          transformStyle: 'preserve-3d',
          transform: `
            scale(${interpolate(paperEntrance, [0, 1], [0.88, 1])})
            rotateX(${cameraRotateX}deg)
            rotateY(${cameraRotateY}deg)
            rotateZ(${cameraRotateZ}deg)
            translateZ(${cameraTranslateZ}px)
            translateY(${cameraTranslateY}px)
          `,
          willChange: 'transform',
        }}
      >
        {/* Tactile Paper Noise Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '16px',
            filter: 'url(#doc-highlighter-paper-grain)',
            opacity: 0.85,
            pointerEvents: 'none',
          }}
        />

        {/* Faint Archival Fold Line Across Paper */}
        <div
          style={{
            position: 'absolute',
            top: '48%',
            left: '30px',
            right: '30px',
            height: '1px',
            background: isLight
              ? 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.06) 15%, rgba(0,0,0,0.08) 50%, rgba(0,0,0,0.06) 85%, transparent 100%)'
              : 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 15%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.05) 85%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top-Left Forensic Staple / Fastener */}
        <div
          style={{
            position: 'absolute',
            top: '22px',
            left: '26px',
            width: '38px',
            height: '8px',
            backgroundColor: isLight ? '#94A3B8' : '#475569',
            borderRadius: '2px',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.35)',
            transform: 'rotate(-42deg)',
          }}
        />

        {/* Watermark Diagonal Running in Background */}
        <div
          style={{
            position: 'absolute',
            top: '42%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(-24deg)',
            fontSize: '44px',
            fontWeight: 900,
            letterSpacing: '8px',
            color: isLight ? 'rgba(0, 0, 0, 0.035)' : 'rgba(255, 255, 255, 0.035)',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {watermarkText}
        </div>

        {/* ── Document Top Header Bar ──────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: isLight ? '2px solid rgba(0, 0, 0, 0.12)' : '2px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: '22px',
            marginBottom: '26px',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: theme.accent,
                  background: theme.pillBg || 'rgba(250, 204, 21, 0.15)',
                  border: theme.pillBorder || '1px solid rgba(250, 204, 21, 0.4)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                }}
              >
                {classification}
              </span>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '13px',
                  letterSpacing: '1px',
                  color: paperTextMuted,
                  fontWeight: 600,
                }}
              >
                {patentNumber}
              </span>
            </div>
            <span
              style={{
                fontFamily: theme.fontMono,
                fontSize: '12px',
                letterSpacing: '1.5px',
                color: paperTextMuted,
                textTransform: 'uppercase',
              }}
            >
              {documentType} • {dateString}
            </span>
          </div>

          {/* Official Stamp Imprint (Top Right) */}
          <div
            style={{
              border: `2px dashed ${theme.accentSecondary || '#EF4444'}`,
              borderRadius: '6px',
              padding: '6px 14px',
              color: theme.accentSecondary || '#EF4444',
              fontFamily: theme.fontMono,
              fontSize: '13px',
              fontWeight: 900,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              transform: `rotate(-4deg) scale(${stampSpring})`,
              opacity: stampSpring,
              boxShadow: `0 0 12px ${theme.accentSecondary || '#EF4444'}25`,
              backgroundColor: isLight ? 'rgba(239, 68, 68, 0.04)' : 'rgba(239, 68, 68, 0.08)',
            }}
          >
            VERIFIED FORENSIC RECORD
          </div>
        </div>

        {/* ── Document Title ───────────────────────────────────────────── */}
        <div style={{ marginBottom: '24px' }}>
          <h2
            style={{
              margin: '0 0 6px 0',
              fontFamily: theme.fontSans,
              fontSize: '32px',
              fontWeight: 800,
              lineHeight: 1.22,
              letterSpacing: '-0.5px',
              color: paperText,
              textTransform: 'uppercase',
            }}
          >
            {title}
          </h2>
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: '13px',
              color: paperTextMuted,
              letterSpacing: '0.8px',
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* ── Forensic Legal Body Paragraphs ───────────────────────────── */}
        <div
          style={{
            fontFamily: theme.fontMono,
            fontSize: '16px',
            lineHeight: 1.72,
            color: isLight ? '#334155' : '#CBD5E1',
            letterSpacing: '0.2px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            position: 'relative',
          }}
        >
          {/* Preamble line */}
          <p style={{ margin: 0, opacity: 0.88 }}>{preambleText}</p>

          {/* Key Sentence with Ink Displacement Highlighter */}
          <div
            style={{
              position: 'relative',
              display: 'inline',
              margin: '6px 0',
              padding: '6px 0',
            }}
          >
            {/* The Animated Highlighter Ink Stroke */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '-8px',
                width: `${highlightProgress}%`,
                backgroundColor: highlightColor,
                opacity: isLight ? 0.45 : 0.4,
                borderRadius: '6px',
                filter: 'url(#doc-ink-displacement)',
                mixBlendMode: isLight ? 'multiply' : 'screen',
                transition: 'none',
                pointerEvents: 'none',
              }}
            />

            {/* Glowing Marker Nib / Leading Edge Flash */}
            {highlightProgress > 0 && highlightProgress < 100 && (
              <div
                style={{
                  position: 'absolute',
                  top: '-4px',
                  bottom: '-4px',
                  left: `calc(${highlightProgress}% - 6px)`,
                  width: '12px',
                  borderRadius: '6px',
                  background: '#FFFFFF',
                  opacity: nibGlowOpacity,
                  boxShadow: `0 0 18px 6px ${highlightColor}`,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* The Actual Text */}
            <span
              style={{
                position: 'relative',
                fontWeight: 800,
                color: isLight ? '#0F172A' : '#FFFFFF',
                fontSize: '19px',
                lineHeight: 1.6,
                letterSpacing: '0.4px',
              }}
            >
              {highlightedText}
            </span>
          </div>

          {/* Postamble line */}
          <p style={{ margin: 0, opacity: 0.85 }}>{postText}</p>
        </div>

        {/* ── Floating Margin Note / Callout Pill ───────────────────────── */}
        <div
          style={{
            position: 'absolute',
            right: '48px',
            bottom: '48px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: isLight ? '#0F172A' : '#FFFFFF',
            color: isLight ? '#FFFFFF' : '#0F172A',
            padding: '10px 18px',
            borderRadius: '999px',
            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.4)',
            transform: `scale(${noteEntrance}) translateY(${interpolate(noteEntrance, [0, 1], [20, 0])}px)`,
            opacity: noteEntrance,
          }}
        >
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: highlightColor,
              boxShadow: `0 0 10px ${highlightColor}`,
            }}
          />
          <span
            style={{
              fontFamily: theme.fontSans,
              fontSize: '13px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            {highlightNote}
          </span>
        </div>

        {/* ── Document Bottom Footer ───────────────────────────────────── */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: '18px',
            borderTop: isLight ? '1px solid rgba(0, 0, 0, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: theme.fontMono,
            fontSize: '11px',
            color: paperTextMuted,
            letterSpacing: '1px',
          }}
        >
          <span>EXHIBIT 16-D // CERTIFIED REVISED APPLICATION</span>
          <span>PAGE 4 OF 28 • OFFICIAL SUBMISSION SPECIFICATION</span>
        </div>
      </div>
    </div>
  );
};
