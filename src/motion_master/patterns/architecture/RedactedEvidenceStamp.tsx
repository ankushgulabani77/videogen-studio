import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface RedactedEvidenceStampProps {
  theme?: MotionTheme;
  frame?: number;
  fps?: number;
  caseNumber?: string;
  department?: string;
  classification?: string;
  dateString?: string;
  stampText?: string;
  stampSubtext?: string;
  statements?: {
    prefix: string;
    redactedText: string;
    suffix: string;
    revealFrame: number;
  }[];
}

export const RedactedEvidenceStamp: React.FC<RedactedEvidenceStampProps> = ({
  theme = THEMES.voxDossier,
  frame: propFrame,
  fps: propFps,
  caseNumber = 'CASE FILE NO. 2026-CV-0884-D',
  department = 'DEPARTMENT OF JUSTICE • SPECIAL INVESTIGATIVE TASKFORCE',
  classification = 'TOP SECRET // RESTRICTED DISCLOSURE',
  dateString = 'OCTOBER 2026 • OFFICIAL SUBPOENA ARCHIVE',
  stampText = 'CONFIDENTIAL LEAK',
  stampSubtext = 'VERIFIED EVIDENCE // DO NOT COPY',
  statements = [
    {
      prefix: '1. On October 12, executive engineering disclosed that the internal test suite observed ',
      redactedText: 'A CATASTROPHIC 41% MEMORY BOTTLENECK ACROSS MULTI-CHIP PACKAGING',
      suffix: ', which was intentionally omitted from public technical whitepapers.',
      revealFrame: 10,
    },
    {
      prefix: '2. Direct communications with foundry partners confirmed that ',
      redactedText: 'SILICON WAFER YIELDS FELL BELOW 28% ON THE SUB-2nm PROCESS NODE',
      suffix: ', forcing an undisclosed production halt across primary fabrication facilities.',
      revealFrame: 18,
    },
    {
      prefix: '3. Total financial exposure stemming from unallocated supplier obligations exceeds ',
      redactedText: 'APPROXIMATELY $1,850,000,000 IN LIQUIDITY RESERVES',
      suffix: ', verified through subpoenaed ledger accounts.',
      revealFrame: 26,
    },
  ],
}) => {
  const videoConfig = useVideoConfig();
  const currentFrame = propFrame ?? useCurrentFrame();
  const currentFps = propFps ?? videoConfig.fps;

  // ── 1. The Mechanical Stamp Slam Timing & Impact Physics ───────────────────
  const impactStartFrame = 30;

  // High-mass spring with realistic rubber/metal bounce
  const stampSpring = spring({
    frame: Math.max(0, currentFrame - impactStartFrame),
    fps: currentFps,
    config: { damping: 10, stiffness: 220, mass: 1.2 },
  });

  // Stamp scale starts at 3.2x in the air and slams down to 1.0x
  const stampScale = interpolate(stampSpring, [0, 1], [3.2, 1]);
  const stampOpacity = interpolate(stampSpring, [0, 0.2, 1], [0, 0.95, 1], {
    extrapolateRight: 'clamp',
  });

  // ── 2. Screen Micro-Impact Camera Shake ────────────────────────────────────
  const elapsedSinceImpact = currentFrame - (impactStartFrame + 4);
  let shakeX = 0;
  let shakeY = 0;
  let shakeRot = 0;

  if (elapsedSinceImpact >= 0 && elapsedSinceImpact < 18) {
    const decay = Math.exp(-elapsedSinceImpact * 0.32);
    shakeX = Math.sin(elapsedSinceImpact * 45) * 8.5 * decay;
    shakeY = Math.cos(elapsedSinceImpact * 40) * 6.5 * decay;
    shakeRot = Math.sin(elapsedSinceImpact * 30) * 0.9 * decay;
  }

  // ── 3. Continuous 3D Camera Drift (Zero Static Hold) ───────────────────────
  const rotateX = interpolate(currentFrame, [0, 180], [8, 4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotateY = interpolate(currentFrame, [0, 180], [-8, -2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraZ = interpolate(currentFrame, [0, 180], [0, 45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isLight = theme.isLight;
  const paperBg = isLight ? '#FAF8F0' : '#161920';
  const paperText = isLight ? '#1E293B' : '#F1F5F9';
  const paperTextMuted = isLight ? '#64748B' : '#94A3B8';
  const paperBorder = isLight ? '1px solid rgba(0,0,0,0.14)' : '1px solid rgba(255,255,255,0.12)';
  const stampColor = theme.accentSecondary || '#EF4444';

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
      {/* ── SVG Filters for Paper Grain & Ink Bleed ───────────────────────── */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="dossier-paper-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.05   0 0 0 0 0.08   0 0 0 0 0.12   0 0 0 0.07 0"
            />
          </filter>

          <filter id="distressed-stamp">
            <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* ── Ambient Underglow ────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          width: '900px',
          height: '600px',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${theme.accentGlow || 'rgba(239, 68, 68, 0.15)'} 0%, transparent 75%)`,
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Document Container with Micro-Impact Shake & 3D Tilt ─────────── */}
      <div
        style={{
          width: '1240px',
          minHeight: '740px',
          backgroundColor: paperBg,
          borderRadius: '16px',
          border: paperBorder,
          boxShadow: isLight
            ? '0 32px 80px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(0,0,0,0.06)'
            : '0 36px 95px rgba(0, 0, 0, 0.90), 0 0 0 1px rgba(255,255,255,0.08)',
          position: 'relative',
          padding: '44px 56px 40px 56px',
          display: 'flex',
          flexDirection: 'column',
          transformStyle: 'preserve-3d',
          transform: `
            rotateX(${rotateX + shakeRot}deg)
            rotateY(${rotateY}deg)
            translateZ(${cameraZ}px)
            translate3d(${shakeX}px, ${shakeY}px, 0)
          `,
          willChange: 'transform',
        }}
      >
        {/* Paper Grain Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '16px',
            filter: 'url(#dossier-paper-grain)',
            opacity: 0.8,
            pointerEvents: 'none',
          }}
        />

        {/* Vintage Evidence Barcode / Docket Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: isLight ? '2px solid rgba(0,0,0,0.12)' : '2px solid rgba(255,255,255,0.12)',
            paddingBottom: '20px',
            marginBottom: '28px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: stampColor,
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                }}
              >
                {classification}
              </span>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  color: paperTextMuted,
                }}
              >
                {caseNumber}
              </span>
            </div>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '11px',
                color: paperTextMuted,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
              }}
            >
              {department} • {dateString}
            </div>
          </div>

          {/* Dossier Exhibit Badge */}
          <div
            style={{
              fontFamily: theme.fontMono,
              fontSize: '14px',
              fontWeight: 900,
              letterSpacing: '2px',
              color: isLight ? '#0F172A' : '#FFFFFF',
              border: isLight ? '1.5px solid #0F172A' : '1.5px solid #FFFFFF',
              padding: '6px 14px',
              borderRadius: '4px',
            }}
          >
            EXHIBIT 44-B
          </div>
        </div>

        {/* ── Evidentiary Deposition Statements with Animating Redactions ──── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '26px',
            fontFamily: theme.fontMono,
            fontSize: '16px',
            lineHeight: 1.8,
            color: paperText,
          }}
        >
          {statements.map((statement, idx) => {
            // Animate redaction black bar expanding across the text
            const barProgress = interpolate(
              currentFrame,
              [statement.revealFrame, statement.revealFrame + 18],
              [0, 100],
              {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.25, 0.1, 0.25, 1),
              }
            );

            return (
              <div key={`statement-${idx}`} style={{ position: 'relative' }}>
                <span>{statement.prefix}</span>

                {/* The Redacted Span */}
                <span
                  style={{
                    position: 'relative',
                    display: 'inline-block',
                    verticalAlign: 'bottom',
                    fontWeight: 800,
                    padding: '2px 6px',
                    margin: '0 4px',
                    borderRadius: '2px',
                    color: barProgress > 50 ? 'transparent' : 'inherit',
                  }}
                >
                  {/* Heavy Black Ink Redaction Bar */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: 0,
                      width: `${barProgress}%`,
                      backgroundColor: isLight ? '#0F172A' : '#05070A',
                      borderRadius: '2px',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.4)',
                    }}
                  />
                  <span style={{ position: 'relative', zIndex: 1 }}>{statement.redactedText}</span>
                </span>

                <span>{statement.suffix}</span>
              </div>
            );
          })}
        </div>

        {/* ── HEAVY MECHANICAL STAMP SLAM OVERLAY ──────────────────────────── */}
        {currentFrame >= impactStartFrame && (
          <div
            style={{
              position: 'absolute',
              top: '44%',
              left: '52%',
              transform: `
                translate(-50%, -50%)
                scale(${stampScale})
                rotate(-12deg)
              `,
              opacity: stampOpacity,
              pointerEvents: 'none',
              filter: 'url(#distressed-stamp)',
            }}
          >
            <div
              style={{
                border: `6px double ${stampColor}`,
                borderRadius: '12px',
                padding: '16px 42px',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                boxShadow: `0 0 25px ${stampColor}35`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontSans,
                  fontSize: '52px',
                  fontWeight: 900,
                  letterSpacing: '8px',
                  color: stampColor,
                  textTransform: 'uppercase',
                  lineHeight: 1,
                  margin: '0 0 6px 0',
                }}
              >
                {stampText}
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '3px',
                  color: stampColor,
                  textTransform: 'uppercase',
                }}
              >
                {stampSubtext}
              </div>
            </div>
          </div>
        )}

        {/* ── Document Bottom Footer ───────────────────────────────────── */}
        <div
          style={{
            marginTop: 'auto',
            paddingTop: '20px',
            borderTop: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: theme.fontMono,
            fontSize: '11px',
            color: paperTextMuted,
            letterSpacing: '1px',
          }}
        >
          <span>OFFICIAL SWORN RECORD • DO NOT REMOVE FROM EVIDENCE REPOSITORY</span>
          <span>DOCUMENT AUTHENTICATED • DEPOSITION COMPLETED</span>
        </div>
      </div>
    </div>
  );
};
