// ============================================================================
// DREAMS UNTOLD — INVESTIGATIVE DOSSIER MOTION SUITE (GROUP 2: 21 to 40)
// High-impact, Netflix-grade investigative documentary motion graphics
// 100% Vector SVG, Canvas, and Typography — Zero external dependencies
// ============================================================================

import React from 'react';
import { spring, interpolate, Easing } from 'remotion';
import { MOTION_PALETTES, SPRING_PRESETS, MotionComponentProps } from './palette';

// ── Shared Helper Utilities ──────────────────────────────────────────────────
const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

// Deterministic pseudo-random number generator for frame-stable jitter & noise
const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 9999.123) * 10000;
  return x - Math.floor(x);
};

// ============================================================================
// 21. ScannedDossierHighlighter
// Manila folder opening with authentic typed report and live dual-color highlighter pen tip.
// ============================================================================
export interface ScannedDossierHighlighterProps extends MotionComponentProps {
  fileNo?: string;
  department?: string;
  highlightText1?: string;
  highlightText2?: string;
}

export const ScannedDossierHighlighter: React.FC<ScannedDossierHighlighterProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  fileNo = '884-D // TOP SECRET',
  department = 'DEPARTMENT OF JUSTICE — SPECIAL INVESTIGATIONS DIVISION',
  highlightText1 = 'UNDISCLOSED WIRE TRANSFERS TOTALING $142,500,000 ROUTED THROUGH OFFSHORE SHELL ACCOUNTS',
  highlightText2 = 'AUTHORIZED BY CHIEF RISK OFFICER WITHOUT BOARD KNOWLEDGE OR REGULATORY DISCLOSURE',
}) => {
  // Folder cover flap opening animation (3D fold)
  const folderOpen = spring({
    frame,
    fps,
    config: SPRING_PRESETS.smooth,
  });
  const flapRotate = interpolate(folderOpen, [0, 1], [-5, -88], {
    extrapolateRight: 'clamp',
  });
  const flapOpacity = interpolate(folderOpen, [0, 0.7, 1], [1, 0.4, 0], {
    extrapolateRight: 'clamp',
  });

  // Paper reveal drift
  const paperSlide = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SPRING_PRESETS.snappy,
  });
  const paperY = interpolate(paperSlide, [0, 1], [40, 0]);

  // First highlighter sweep (Yellow)
  const h1Progress = interpolate(frame, [18, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Second highlighter sweep (Amber / Coral)
  const h2Progress = interpolate(frame, [46, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        overflow: 'hidden',
        fontFamily: '"Space Mono", monospace',
      }}
    >
      {/* Subtle background wash for document focus without occluding footage */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(10, 19, 31, 0.25) 0%, rgba(5, 11, 18, 0.65) 100%)',
        }}
      />

      {/* Outer Manila Folder Base */}
      <div
        style={{
          width: 1200,
          height: 780,
          position: 'relative',
          borderRadius: 8,
          backgroundColor: '#D9C28F',
          boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 2px 6px rgba(255,255,255,0.4)',
          border: '1px solid #B89F67',
          perspective: 1200,
        }}
      >
        {/* Manila Folder Tab */}
        <div
          style={{
            position: 'absolute',
            top: -38,
            left: 40,
            width: 320,
            height: 42,
            backgroundColor: '#D9C28F',
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            border: '1px solid #B89F67',
            borderBottom: 'none',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 20,
            boxShadow: '0 -4px 10px rgba(0,0,0,0.15)',
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#4A3B22',
            }}
          >
            FILE: {fileNo}
          </span>
        </div>

        {/* Inner Archival Paper Report */}
        <div
          style={{
            position: 'absolute',
            top: 25,
            left: 35,
            right: 35,
            bottom: 25,
            backgroundColor: MOTION_PALETTES.paperCard,
            borderRadius: 4,
            padding: '50px 60px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            transform: `translateY(${paperY}px)`,
            overflow: 'hidden',
          }}
        >
          {/* Subtle Paper Grain Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)',
              backgroundSize: '12px 12px',
              opacity: 0.04,
              pointerEvents: 'none',
            }}
          />

          {/* Official Letterhead */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              borderBottom: '2px solid #1E293B',
              paddingBottom: 18,
              marginBottom: 35,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  color: MOTION_PALETTES.stampRed,
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                CONFIDENTIAL INVESTIGATIVE DOSSIER // EYES ONLY
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: MOTION_PALETTES.charcoalText,
                }}
              >
                {department}
              </div>
            </div>
            <div
              style={{
                textAlign: 'right',
                fontSize: 11,
                color: MOTION_PALETTES.mutedText,
                lineHeight: 1.5,
              }}
            >
              <div>CASE REF: #DOJ-2026-9904</div>
              <div>DATE: 14 OCTOBER 2026</div>
              <div>CLASSIFICATION: LEVEL 4 RESTRICTED</div>
            </div>
          </div>

          {/* Typed Report Body */}
          <div
            style={{
              fontSize: 14,
              lineHeight: 2.1,
              color: '#2D3748',
              letterSpacing: '0.02em',
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <strong>SUBJECT:</strong> SPECIAL AUDIT OF FORENSIC WIRE LOGS
            </div>
            <p style={{ margin: '0 0 20px 0', color: '#4B5563' }}>
              Pursuant to 18 U.S. Code § 1519, this preliminary investigative audit compiles certified forensic ledger
              extractions obtained under federal subpoena. Analysis reveals systematic anomalous distributions:
            </p>

            {/* Line 1 with Live Highlighter */}
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: '#111827',
                marginBottom: 20,
                padding: '0 4px',
              }}
            >
              <span style={{ position: 'relative', zIndex: 2 }}>{highlightText1}</span>
              {/* Yellow Highlighter Stroke */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '15%',
                  bottom: '10%',
                  width: `${h1Progress * 100}%`,
                  backgroundColor: 'rgba(255, 230, 0, 0.55)',
                  mixBlendMode: 'multiply',
                  borderRadius: 3,
                  zIndex: 1,
                  boxShadow: '0 0 10px rgba(255, 230, 0, 0.4)',
                }}
              />
              {/* Highlighter Pen Tip Indicator */}
              {h1Progress > 0 && h1Progress < 1 && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${h1Progress * 100}%`,
                    top: -12,
                    transform: 'translate(-50%, -50%) rotate(-25deg)',
                    zIndex: 5,
                    filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))',
                  }}
                >
                  <svg width="28" height="42" viewBox="0 0 28 42">
                    <polygon points="14,40 6,24 22,24" fill="#FFE600" />
                    <rect x="6" y="2" width="16" height="22" rx="3" fill="#374151" />
                    <rect x="9" y="5" width="10" height="16" fill="#4B5563" />
                  </svg>
                </div>
              )}
            </div>

            <p style={{ margin: '0 0 20px 0', color: '#4B5563' }}>
              The transactions were concealed through three cascading sub-entity accounts based in jurisdictions outside
              standard oversight. Internal communications indicate direct executive orchestration:
            </p>

            {/* Line 2 with Live Highlighter */}
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: '#111827',
                padding: '0 4px',
              }}
            >
              <span style={{ position: 'relative', zIndex: 2 }}>{highlightText2}</span>
              {/* Amber Highlighter Stroke */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '15%',
                  bottom: '10%',
                  width: `${h2Progress * 100}%`,
                  backgroundColor: 'rgba(255, 122, 0, 0.52)',
                  mixBlendMode: 'multiply',
                  borderRadius: 3,
                  zIndex: 1,
                  boxShadow: '0 0 10px rgba(255, 122, 0, 0.35)',
                }}
              />
              {/* Highlighter Pen Tip Indicator 2 */}
              {h2Progress > 0 && h2Progress < 1 && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${h2Progress * 100}%`,
                    top: -12,
                    transform: 'translate(-50%, -50%) rotate(-25deg)',
                    zIndex: 5,
                    filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))',
                  }}
                >
                  <svg width="28" height="42" viewBox="0 0 28 42">
                    <polygon points="14,40 6,24 22,24" fill="#FF7A00" />
                    <rect x="6" y="2" width="16" height="22" rx="3" fill="#1F2937" />
                    <rect x="9" y="5" width="10" height="16" fill="#374151" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Stamp & Signature Bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 35,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid #E2E8F0',
              paddingTop: 15,
            }}
          >
            <div style={{ fontSize: 11, color: '#94A3B8' }}>EXHIBIT 14-A // UNITED STATES DISTRICT COURT</div>
            <div
              style={{
                border: '2px solid #D32F2F',
                color: '#D32F2F',
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: '0.15em',
                padding: '4px 14px',
                borderRadius: 4,
                transform: 'rotate(-4deg)',
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </div>
          </div>
        </div>

        {/* Manila Folder Front Flap (Swinging open) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#D9C28F',
            borderRadius: 8,
            border: '1px solid #B89F67',
            transformOrigin: 'top center',
            transform: `rotateX(${flapRotate}deg)`,
            opacity: flapOpacity,
            pointerEvents: 'none',
            display: flapOpacity <= 0.05 ? 'none' : 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          }}
        >
          <div
            style={{
              border: '3px solid #8C6D37',
              padding: '30px 60px',
              textAlign: 'center',
              color: '#654B1A',
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '0.25em' }}>CLASSIFIED DOSSIER</div>
            <div style={{ fontSize: 14, marginTop: 8, letterSpacing: '0.1em' }}>DO NOT REMOVE FROM ARCHIVE</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 22. UnredactedRedactionReveal
// Black marker redacted blocks dissolving away to reveal confidential text.
// ============================================================================
export interface UnredactedRedactionRevealProps extends MotionComponentProps {
  title?: string;
  docRef?: string;
}

export const UnredactedRedactionReveal: React.FC<UnredactedRedactionRevealProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  title = 'SPECIAL INVESTIGATIVE MEMORANDUM // DECLASSIFIED',
  docRef = 'FOIA-SEC-2026-9921',
}) => {
  // Laser scanline sweeping down
  const scanSweep = interpolate(frame, [10, 60], [-50, 750], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  // Dissolve progress for 3 confidential phrases
  const reveal1 = interpolate(frame, [22, 38], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reveal2 = interpolate(frame, [34, 50], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reveal3 = interpolate(frame, [46, 62], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stampSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SPRING_PRESETS.slam,
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#090D14',
        fontFamily: '"Georgia", serif',
        overflow: 'hidden',
      }}
    >
      {/* Dossier Document Container */}
      <div
        style={{
          width: 1140,
          height: 720,
          backgroundColor: MOTION_PALETTES.ftSalmon,
          borderRadius: 6,
          padding: '50px 70px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          position: 'relative',
          color: '#1A202C',
          overflow: 'hidden',
          border: '1px solid #E2D4C3',
        }}
      >
        {/* Archival Scanline Sweep */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: scanSweep,
            height: 3,
            background: 'linear-gradient(90deg, transparent, #FF4500, #FFE600, #FF4500, transparent)',
            boxShadow: '0 0 18px #FF4500',
            opacity: scanSweep > 0 && scanSweep < 700 ? 0.85 : 0,
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        {/* Top Header */}
        <div
          style={{
            borderBottom: '2px solid #0A131F',
            paddingBottom: 20,
            marginBottom: 35,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            fontFamily: '"Space Mono", monospace',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: MOTION_PALETTES.ftCrimson, letterSpacing: '0.15em' }}>
              DECLASSIFIED UNDER EXECUTIVE ORDER 13526
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#0A131F', marginTop: 4 }}>{title}</div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 12, color: '#4A5568' }}>
            <div>RECORD ID: {docRef}</div>
            <div>STATUS: UNRESTRICTED RELEASE</div>
          </div>
        </div>

        {/* Narrative Paragraphs with Redaction Blocks */}
        <div style={{ fontSize: 17, lineHeight: 2.2, color: '#2D3748' }}>
          <p style={{ margin: '0 0 24px 0' }}>
            During the closed committee hearing on September 28, internal communications established that{' '}
            {/* Redaction 1 */}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: reveal1 < 0.2 ? MOTION_PALETTES.ftCrimson : '#111',
                padding: '0 6px',
                backgroundColor: reveal1 < 0.2 ? 'rgba(192, 57, 43, 0.12)' : 'transparent',
                borderRadius: 2,
              }}
            >
              PROJECT APEX EXPENDITURES EXCEEDED $4,850,000,000
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#0A0E17',
                  borderRadius: 2,
                  opacity: reveal1,
                  transform: `scaleY(${reveal1})`,
                  transformOrigin: 'center',
                }}
              />
            </span>{' '}
            were intentionally omitted from the public SEC Form 10-K filing.
          </p>

          <p style={{ margin: '0 0 24px 0' }}>
            A confidential internal memorandum forwarded directly by{' '}
            {/* Redaction 2 */}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: reveal2 < 0.2 ? MOTION_PALETTES.ftCrimson : '#111',
                padding: '0 6px',
                backgroundColor: reveal2 < 0.2 ? 'rgba(192, 57, 43, 0.12)' : 'transparent',
                borderRadius: 2,
              }}
            >
              FORMER CHIEF EXECUTIVE OFFICER ARTHUR P. VANCE
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#0A0E17',
                  borderRadius: 2,
                  opacity: reveal2,
                  transform: `scaleY(${reveal2})`,
                  transformOrigin: 'center',
                }}
              />
            </span>{' '}
            specifically instructed IT engineers to purge internal Slack communication archives immediately following
            receipt of the federal inquiry.
          </p>

          <p style={{ margin: '0' }}>
            Forensic recovery verified the concealed server partition was designated under the code name{' '}
            {/* Redaction 3 */}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                fontWeight: 700,
                color: reveal3 < 0.2 ? MOTION_PALETTES.ftCrimson : '#111',
                padding: '0 6px',
                backgroundColor: reveal3 < 0.2 ? 'rgba(192, 57, 43, 0.12)' : 'transparent',
                borderRadius: 2,
              }}
            >
              "VAULT-77 // SHADOW LEDGER DISPERSAL"
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#0A0E17',
                  borderRadius: 2,
                  opacity: reveal3,
                  transform: `scaleY(${reveal3})`,
                  transformOrigin: 'center',
                }}
              />
            </span>{' '}
            and maintained off-site credentials in Zurich.
          </p>
        </div>

        {/* Declassified Red Rubber Stamp */}
        <div
          style={{
            position: 'absolute',
            bottom: 45,
            right: 65,
            border: '4px solid #C0392B',
            borderRadius: 6,
            padding: '10px 24px',
            color: '#C0392B',
            transform: `scale(${stampSpring}) rotate(-8deg)`,
            opacity: stampSpring,
            fontFamily: '"Space Mono", monospace',
            textAlign: 'center',
            boxShadow: '0 0 15px rgba(192, 57, 43, 0.3)',
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: '0.2em' }}>UNREDACTED</div>
          <div style={{ fontSize: 10, letterSpacing: '0.15em', marginTop: 3 }}>CERTIFIED FORENSIC COPY</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 23. RubberStampImpactSlam
// Dynamic red rubber ink stamp (TOP SECRET / SUBPOENAED / FRAUD) with ink bleed & vibration.
// ============================================================================
export interface RubberStampImpactSlamProps extends MotionComponentProps {
  stampText?: string;
  subText?: string;
  dateText?: string;
}

export const RubberStampImpactSlam: React.FC<RubberStampImpactSlamProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  stampText = 'SUBPOENAED',
  subText = 'U.S. DISTRICT COURT // SPECIAL GRAND JURY',
  dateText = 'OCTOBER 14, 2026',
}) => {
  // Slam down physics
  const slamSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SPRING_PRESETS.slam,
  });

  const scale = interpolate(slamSpring, [0, 1], [3.2, 1], {
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(slamSpring, [0, 0.2, 1], [0, 0.8, 1]);

  // Post-slam camera shake vibration
  const impactFrame = frame - 14;
  const shakeDecay = Math.exp(-Math.max(0, impactFrame) * 0.18);
  const shakeX = impactFrame > 0 ? Math.sin(impactFrame * 2.8) * 9 * shakeDecay : 0;
  const shakeY = impactFrame > 0 ? Math.cos(impactFrame * 3.2) * 9 * shakeDecay : 0;

  // Ink bleed spreading slightly over time
  const inkSpread = interpolate(frame, [14, 40], [0, 1.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0F131A',
        overflow: 'hidden',
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Background Court Document */}
      <div
        style={{
          width: 1080,
          height: 680,
          backgroundColor: '#F7F4EB',
          borderRadius: 4,
          padding: '60px 80px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
          fontFamily: '"Georgia", serif',
          color: '#2A303C',
          position: 'relative',
        }}
      >
        <div style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: 20, marginBottom: 30 }}>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '0.1em' }}>
            UNITED STATES DISTRICT COURT
          </div>
          <div style={{ fontSize: 13, color: '#555', marginTop: 4 }}>FOR THE SOUTHERN DISTRICT OF NEW YORK</div>
        </div>

        <div style={{ fontSize: 15, lineHeight: 2, color: '#444' }}>
          <p>
            TO: CUSTODIAN OF RECORDS, APEX TECHNOLOGIES INC.
            <br />
            YOU ARE HEREBY COMMANDED to produce and deliver all digital communications, off-balance sheet transaction
            ledgers, and internal executive audio recordings spanning January 1, 2024 through the present date.
          </p>
          <p>
            FAILURE TO COMPLY shall constitute direct contempt of court and invoke immediate statutory penalties under
            Federal Rule of Criminal Procedure 17(c).
          </p>
        </div>

        {/* Rubber Stamp Graphic */}
        <div
          style={{
            position: 'absolute',
            top: '42%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${scale}) rotate(-12deg)`,
            opacity,
            pointerEvents: 'none',
            filter: `drop-shadow(0 0 ${inkSpread}px rgba(211, 47, 47, 0.4))`,
          }}
        >
          <div
            style={{
              border: '6px solid #D32F2F',
              borderRadius: 8,
              padding: '16px 44px',
              color: '#D32F2F',
              fontFamily: '"Impact", "Bebas Neue", sans-serif',
              textAlign: 'center',
              backgroundColor: 'rgba(211, 47, 47, 0.04)',
              boxShadow: 'inset 0 0 10px rgba(211, 47, 47, 0.15)',
              position: 'relative',
            }}
          >
            {/* Grunge distressed stencil dashes */}
            <div
              style={{
                fontSize: 68,
                fontWeight: 900,
                letterSpacing: '0.15em',
                lineHeight: 1,
                textTransform: 'uppercase',
              }}
            >
              {stampText}
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.2em',
                marginTop: 8,
                borderTop: '2px solid #D32F2F',
                paddingTop: 6,
              }}
            >
              {subText}
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.15em',
                marginTop: 4,
              }}
            >
              {dateText}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 24. DetectiveCorkboardPins
// Corkboard with Polaroid photos, note cards, red pushpins, and live connecting yarn/threads.
// ============================================================================
export interface DetectiveCorkboardPinsProps extends MotionComponentProps {
  title?: string;
}

export const DetectiveCorkboardPins: React.FC<DetectiveCorkboardPinsProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  title = 'INVESTIGATION BOARD // THE APEX NEXUS',
}) => {
  // Animated drawing of connecting red yarn strings
  const string1Progress = interpolate(frame, [15, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });

  const string2Progress = interpolate(frame, [35, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });

  const string3Progress = interpolate(frame, [50, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: '#1E150F',
        overflow: 'hidden',
        fontFamily: '"Space Mono", monospace',
      }}
    >
      {/* Wooden Frame & Corkboard Surface */}
      <div
        style={{
          position: 'absolute',
          inset: 40,
          backgroundColor: '#B5885C',
          borderRadius: 12,
          boxShadow: 'inset 0 0 100px rgba(0,0,0,0.7), 0 30px 80px rgba(0,0,0,0.8)',
          border: '18px solid #4A301E',
          overflow: 'hidden',
        }}
      >
        {/* Corkboard texture dots */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(#8C633E 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            opacity: 0.35,
          }}
        />

        {/* Top Banner Tag */}
        <div
          style={{
            position: 'absolute',
            top: 25,
            left: 35,
            backgroundColor: '#0F172A',
            color: '#F8FAFC',
            padding: '8px 20px',
            borderRadius: 4,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.15em',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {title}
        </div>

        {/* SVG Live Connecting Red Yarn Strings */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          {/* String 1: Pin 1 (350, 260) to Pin 2 (850, 210) */}
          <line
            x1="350"
            y1="260"
            x2={350 + (850 - 350) * string1Progress}
            y2={260 + (210 - 260) * string1Progress}
            stroke="#D32F2F"
            strokeWidth="3.5"
            strokeDasharray="6,2"
            filter="drop-shadow(2px 6px 4px rgba(0,0,0,0.5))"
          />

          {/* String 2: Pin 2 (850, 210) to Pin 3 (1380, 420) */}
          <line
            x1="850"
            y1="210"
            x2={850 + (1380 - 850) * string2Progress}
            y2={210 + (420 - 210) * string2Progress}
            stroke="#D32F2F"
            strokeWidth="3.5"
            strokeDasharray="6,2"
            filter="drop-shadow(2px 6px 4px rgba(0,0,0,0.5))"
          />

          {/* String 3: Pin 2 (850, 210) to Pin 4 (580, 640) */}
          <line
            x1="850"
            y1="210"
            x2={850 + (580 - 850) * string3Progress}
            y2={210 + (640 - 210) * string3Progress}
            stroke="#D32F2F"
            strokeWidth="3.5"
            strokeDasharray="6,2"
            filter="drop-shadow(2px 6px 4px rgba(0,0,0,0.5))"
          />
        </svg>

        {/* Evidence Item 1: Polaroid Suspect Card (Top Left) */}
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 220,
            width: 260,
            height: 310,
            backgroundColor: '#FCFBF9',
            borderRadius: 4,
            padding: '16px 16px 24px 16px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
            transform: 'rotate(-4deg)',
            zIndex: 5,
          }}
        >
          {/* Pushpin at (350, 260) relative to cork */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: '#D32F2F',
              boxShadow: '0 4px 8px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.6)',
              zIndex: 20,
            }}
          />
          <div
            style={{
              width: '100%',
              height: 200,
              backgroundColor: '#1E293B',
              borderRadius: 2,
              marginTop: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#94A3B8',
            }}
          >
            {/* Vector Silhouette */}
            <svg width="90" height="90" viewBox="0 0 24 24" fill="#64748B">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>ARTHUR VANCE (CEO)</div>
            <div style={{ fontSize: 10, color: '#D32F2F', fontWeight: 600 }}>PRIMARY TARGET // UNDER OATH</div>
          </div>
        </div>

        {/* Evidence Item 2: Wire Slip Card (Center Top) */}
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 720,
            width: 290,
            height: 210,
            backgroundColor: '#FFFBEB',
            borderRadius: 4,
            padding: '24px 20px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
            transform: 'rotate(3deg)',
            zIndex: 5,
          }}
        >
          {/* Pushpin */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: '#D32F2F',
              boxShadow: '0 4px 8px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.6)',
              zIndex: 20,
            }}
          />
          <div style={{ fontSize: 11, fontWeight: 700, color: '#B45309' }}>SWIFT WIRE TRANSFER LOG</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#1E293B', marginTop: 8 }}>$85,000,000</div>
          <div style={{ fontSize: 10, color: '#64748B', marginTop: 10, lineHeight: 1.6 }}>
            ORIGIN: CAYMAN TRUST ACCT #402
            <br />
            DESTINATION: ZURICH SECRET VAULT
            <br />
            STATUS: UNREGISTERED ROUTING
          </div>
        </div>

        {/* Evidence Item 3: Shell Entity Card (Right) */}
        <div
          style={{
            position: 'absolute',
            top: 320,
            left: 1250,
            width: 300,
            height: 220,
            backgroundColor: '#F8FAFC',
            borderRadius: 4,
            padding: '24px 20px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
            transform: 'rotate(-2deg)',
            zIndex: 5,
          }}
        >
          {/* Pushpin */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 18,
              height: 18,
              borderRadius: '50%',
              backgroundColor: '#D32F2F',
              boxShadow: '0 4px 8px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.6)',
              zIndex: 20,
            }}
          />
          <div style={{ fontSize: 11, fontWeight: 700, color: '#0369A1' }}>BVI SHELL ENTITY</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0F172A', marginTop: 8 }}>
            BLUE HORIZON ASSETS LTD.
          </div>
          <div style={{ fontSize: 10, color: '#64748B', marginTop: 10, lineHeight: 1.6 }}>
            INCORPORATED: TORTOLA, BVI
            <br />
            NOMINEE DIRECTOR: PANAMA LAW FIRM
            <br />
            BENEFICIAL OWNER: 100% CONCEALED
          </div>
        </div>

        {/* Evidence Item 4: Yellow Sticky Note (Bottom Center) */}
        <div
          style={{
            position: 'absolute',
            top: 530,
            left: 450,
            width: 260,
            height: 190,
            backgroundColor: '#FEF08A',
            borderRadius: 2,
            padding: '24px 20px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.35)',
            transform: 'rotate(5deg)',
            fontFamily: '"Georgia", serif',
            zIndex: 5,
          }}
        >
          {/* Pushpin */}
          <div
            style={{
              position: 'absolute',
              top: 8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor: '#D32F2F',
              boxShadow: '0 4px 8px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.6)',
              zIndex: 20,
            }}
          />
          <div style={{ fontSize: 15, fontWeight: 700, color: '#713F12', lineHeight: 1.5 }}>
            "FOLLOW THE MONEY: WHO SIGNED OFF AT 2:14 AM BEFORE THE SERVER WIPE?"
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 25. AudioDepositionWaveform
// Classified audio tape cassette reel rotating with live reactive audio waveform bars and spoken subtitle sync.
// ============================================================================
export interface AudioDepositionWaveformProps extends MotionComponentProps {
  witnessName?: string;
  caseId?: string;
  tapeNo?: string;
}

export const AudioDepositionWaveform: React.FC<AudioDepositionWaveformProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  witnessName = 'DEPOSITION OF FORMER CHIEF FINANCIAL OFFICER',
  caseId = 'US-DIST-CR-2026-88',
  tapeNo = 'EVIDENCE TAPE #09-B',
}) => {
  // Continuous tape spool rotation
  const reelRotation = (frame * 2.5) % 360;

  // Active waveform bar amplitudes (32 bars)
  const barCount = 36;
  const bars = Array.from({ length: barCount }).map((_, i) => {
    const wave = Math.sin((frame * 0.3) + i * 0.4) * 0.5 + 0.5;
    const noise = pseudoRandom(frame + i * 17);
    return clamp(wave * 0.7 + noise * 0.3, 0.15, 1.0);
  });

  // Synchronized subtitle words
  const spokenWords = [
    '"...he',
    'told',
    'me',
    'directly...',
    'if',
    'the',
    'SEC',
    'auditors',
    'ask,',
    'we',
    'classify',
    'the',
    '$142M',
    'deficit',
    'as',
    'deferred',
    'R&D."',
  ];
  const activeWordIndex = Math.min(
    spokenWords.length - 1,
    Math.floor(interpolate(frame, [15, 85], [0, spokenWords.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#090D14',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Background Studio Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.08) 0%, rgba(9, 13, 20, 0.95) 75%)',
        }}
      />

      {/* Cassette Tape Chassis */}
      <div
        style={{
          width: 980,
          height: 520,
          backgroundColor: '#1E2430',
          borderRadius: 20,
          border: '4px solid #2D3748',
          boxShadow: '0 30px 70px rgba(0,0,0,0.7), inset 0 2px 4px rgba(255,255,255,0.1)',
          padding: 30,
          position: 'relative',
        }}
      >
        {/* Cassette Label Header */}
        <div
          style={{
            backgroundColor: '#F8FAFC',
            borderRadius: 8,
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#DC2626', letterSpacing: '0.15em' }}>
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#0F172A', marginTop: 2 }}>
              {witnessName}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 11, color: '#64748B' }}>
            <div>{tapeNo}</div>
            <div>CASE: {caseId}</div>
          </div>
        </div>

        {/* Cassette Center Window with Spools */}
        <div
          style={{
            marginTop: 24,
            height: 190,
            backgroundColor: '#0F131C',
            borderRadius: 12,
            border: '2px solid #374151',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: '0 80px',
            position: 'relative',
          }}
        >
          {/* Left Rotating Reel Spool */}
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              backgroundColor: '#1F2937',
              border: '4px solid #4B5563',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${reelRotation}deg)`,
              boxShadow: '0 0 15px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#0F131C' }} />
            {/* 3 Spool Teeth */}
            <div style={{ position: 'absolute', width: 6, height: 90, backgroundColor: '#4B5563' }} />
            <div style={{ position: 'absolute', width: 90, height: 6, backgroundColor: '#4B5563' }} />
          </div>

          {/* Center Dynamic Audio Waveform Equalizer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              height: 100,
              padding: '0 20px',
            }}
          >
            {bars.map((amp, i) => (
              <div
                key={i}
                style={{
                  width: 6,
                  height: amp * 80,
                  backgroundColor: i % 2 === 0 ? '#10B981' : '#34D399',
                  borderRadius: 3,
                  boxShadow: '0 0 8px rgba(16, 185, 129, 0.4)',
                }}
              />
            ))}
          </div>

          {/* Right Rotating Reel Spool */}
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              backgroundColor: '#1F2937',
              border: '4px solid #4B5563',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `rotate(${reelRotation}deg)`,
              boxShadow: '0 0 15px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: '#0F131C' }} />
            <div style={{ position: 'absolute', width: 6, height: 90, backgroundColor: '#4B5563' }} />
            <div style={{ position: 'absolute', width: 90, height: 6, backgroundColor: '#4B5563' }} />
          </div>
        </div>

        {/* Tape Telemetry / Timecode Bar */}
        <div
          style={{
            marginTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#94A3B8',
            fontSize: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: frame % 30 < 15 ? '#EF4444' : '#7F1D1D',
                boxShadow: '0 0 8px #EF4444',
              }}
            />
            <span style={{ fontWeight: 700, color: '#F8FAFC' }}>AUDIO STREAM: ACTIVE</span>
          </div>
          <div>TIMECODE: 00:14:32:18</div>
          <div>SAMPLE RATE: 48.0 kHz 24-BIT</div>
        </div>
      </div>

      {/* Subtitle Teleprompter Sync */}
      <div
        style={{
          marginTop: 40,
          maxWidth: 1200,
          textAlign: 'center',
          fontSize: 24,
          lineHeight: 1.8,
          color: '#64748B',
          fontWeight: 600,
        }}
      >
        {spokenWords.map((w, idx) => (
          <span
            key={idx}
            style={{
              margin: '0 6px',
              color: idx <= activeWordIndex ? '#FACC15' : '#475569',
              textShadow: idx <= activeWordIndex ? '0 0 12px rgba(250, 204, 21, 0.5)' : 'none',
              transition: 'color 0.15s ease',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// 26. MicrofilmMagnifierLoupe
// Moving optical magnifying glass with barrel distortion revealing microfiche text.
// ============================================================================
export interface MicrofilmMagnifierLoupeProps extends MotionComponentProps {
  searchTarget?: string;
}

export const MicrofilmMagnifierLoupe: React.FC<MicrofilmMagnifierLoupeProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  searchTarget = 'SECRET ACCT #4402 — BAL: $89,450,000',
}) => {
  // Loupe position drifting across microfiche
  const loupeX = interpolate(frame, [0, 90], [550, 1150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const loupeY = interpolate(frame, [0, 45, 90], [520, 460, 500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: '#080C14',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Microfilm Negative Backdrop (Tiny high-density dense text) */}
      <div
        style={{
          position: 'absolute',
          inset: 60,
          backgroundColor: '#0B101D',
          border: '2px solid #1E293B',
          borderRadius: 8,
          padding: 40,
          opacity: 0.55,
          color: '#475569',
          fontSize: 10,
          lineHeight: 1.8,
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30 }}>
          {Array.from({ length: 4 }).map((_, col) => (
            <div key={col}>
              {Array.from({ length: 28 }).map((_, row) => (
                <div key={row} style={{ opacity: 0.6 }}>
                  [MICROFICHE-1988-X] 0x{((col * 100 + row) * 8121).toString(16).toUpperCase()} — AUDIT LEDGER ENTRY
                  CLASSIFIED UNDER TITLE 18 SEC 1001. TRANSACTION RECORD NO. {1040 + row * 12}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Optical Magnifier Loupe Floating Over Document */}
      <div
        style={{
          position: 'absolute',
          left: loupeX,
          top: loupeY,
          width: 320,
          height: 320,
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        {/* Brass/Chrome Loupe Bezel */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '12px solid #D4AF37',
            boxShadow:
              '0 25px 60px rgba(0,0,0,0.8), inset 0 0 30px rgba(0,0,0,0.5), inset 0 0 15px rgba(255,255,255,0.4)',
            overflow: 'hidden',
            backgroundColor: '#050811',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Glass Specular Flare */}
          <div
            style={{
              position: 'absolute',
              top: -80,
              left: -80,
              width: 250,
              height: 250,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)',
              zIndex: 10,
            }}
          />

          {/* Magnified High-Contrast Target Text */}
          <div
            style={{
              textAlign: 'center',
              padding: 20,
              color: '#F8FAFC',
              zIndex: 5,
            }}
          >
            <div style={{ fontSize: 11, color: '#D32F2F', fontWeight: 700, letterSpacing: '0.2em' }}>
              TARGET ACQUIRED
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: '#FFE600',
                marginTop: 10,
                letterSpacing: '0.05em',
                lineHeight: 1.4,
                textShadow: '0 0 12px rgba(255, 230, 0, 0.6)',
              }}
            >
              {searchTarget}
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 10 }}>
              JURISDICTION: GRAND CAYMAN
            </div>
          </div>

          {/* Crosshairs & Reticle Ticks */}
          <div style={{ position: 'absolute', width: '100%', height: 1, backgroundColor: 'rgba(212, 175, 55, 0.4)' }} />
          <div style={{ position: 'absolute', height: '100%', width: 1, backgroundColor: 'rgba(212, 175, 55, 0.4)' }} />
        </div>

        {/* Loupe Brass Handle */}
        <div
          style={{
            position: 'absolute',
            bottom: -70,
            right: -70,
            width: 30,
            height: 120,
            backgroundColor: '#8C6D37',
            borderRadius: 8,
            transform: 'rotate(-45deg)',
            boxShadow: '0 10px 20px rgba(0,0,0,0.6)',
            border: '2px solid #5A441B',
          }}
        />
      </div>
    </div>
  );
};

// ============================================================================
// 27. TornDocumentReassembly
// Shredded or torn contract strips snapping back together with glue line.
// ============================================================================
export interface TornDocumentReassemblyProps extends MotionComponentProps {
  documentTitle?: string;
}

export const TornDocumentReassembly: React.FC<TornDocumentReassemblyProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  documentTitle = 'NON-DISCLOSURE & LIABILITY SETTLEMENT AGREEMENT',
}) => {
  // Magnet snap reassembly progress
  const snapProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: SPRING_PRESETS.slam,
  });

  // Pieces drift from scattered positions to 0,0
  const piece1X = interpolate(snapProgress, [0, 1], [-90, 0]);
  const piece1Y = interpolate(snapProgress, [0, 1], [-70, 0]);
  const piece1Rot = interpolate(snapProgress, [0, 1], [-12, 0]);

  const piece2X = interpolate(snapProgress, [0, 1], [90, 0]);
  const piece2Y = interpolate(snapProgress, [0, 1], [-50, 0]);
  const piece2Rot = interpolate(snapProgress, [0, 1], [15, 0]);

  const piece3X = interpolate(snapProgress, [0, 1], [-60, 0]);
  const piece3Y = interpolate(snapProgress, [0, 1], [80, 0]);
  const piece3Rot = interpolate(snapProgress, [0, 1], [8, 0]);

  const piece4X = interpolate(snapProgress, [0, 1], [70, 0]);
  const piece4Y = interpolate(snapProgress, [0, 1], [90, 0]);
  const piece4Rot = interpolate(snapProgress, [0, 1], [-10, 0]);

  // Translucent scotch tape sealing line reveal
  const tapeOpacity = interpolate(frame, [38, 55], [0, 0.75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0B0F17',
        fontFamily: '"Georgia", serif',
        overflow: 'hidden',
      }}
    >
      {/* Work table background */}
      <div
        style={{
          width: 1040,
          height: 680,
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: 4,
        }}
      >
        {/* Quadrant 1 (Top Left) */}
        <div
          style={{
            backgroundColor: '#FCFBF9',
            padding: '40px 50px',
            borderTopLeftRadius: 6,
            transform: `translate(${piece1X}px, ${piece1Y}px) rotate(${piece1Rot}deg)`,
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: 11, fontFamily: '"Space Mono", monospace', color: '#DC2626', fontWeight: 700 }}>
            FORENSIC EVIDENCE // EXHIBIT 03
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginTop: 10 }}>
            {documentTitle}
          </div>
          <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.8, marginTop: 12 }}>
            This Confidential Settlement is entered into between APEX CORP and the UNDERREPORTING WHISTLEBLOWER...
          </div>
        </div>

        {/* Quadrant 2 (Top Right) */}
        <div
          style={{
            backgroundColor: '#FCFBF9',
            padding: '40px 50px',
            borderTopRightRadius: 6,
            transform: `translate(${piece2X}px, ${piece2Y}px) rotate(${piece2Rot}deg)`,
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.8 }}>
            ...wherein all parties covenant to permanently surrender all private audio tapes and unreleased audit files
            to executive escrow...
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#DC2626', marginTop: 14 }}>
            CONSIDERATION: $12,500,000 PAYOUT
          </div>
        </div>

        {/* Quadrant 3 (Bottom Left) */}
        <div
          style={{
            backgroundColor: '#FCFBF9',
            padding: '40px 50px',
            borderBottomLeftRadius: 6,
            transform: `translate(${piece3X}px, ${piece3Y}px) rotate(${piece3Rot}deg)`,
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            overflow: 'hidden',
          }}
        >
          <div style={{ fontSize: 13, color: '#4B5563', lineHeight: 1.8 }}>
            Neither party shall disclose to the Department of Justice, the Securities and Exchange Commission, or
            congressional committees...
          </div>
        </div>

        {/* Quadrant 4 (Bottom Right - Signature Block) */}
        <div
          style={{
            backgroundColor: '#FCFBF9',
            padding: '40px 50px',
            borderBottomRightRadius: 6,
            transform: `translate(${piece4X}px, ${piece4Y}px) rotate(${piece4Rot}deg)`,
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            overflow: 'hidden',
          }}
        >
          <div style={{ borderBottom: '2px solid #1E293B', width: 220, marginBottom: 8 }} />
          <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>ARTHUR P. VANCE</div>
          <div style={{ fontSize: 11, color: '#64748B' }}>CHIEF EXECUTIVE OFFICER</div>
          <div
            style={{
              marginTop: 12,
              display: 'inline-block',
              color: '#0284C7',
              fontFamily: '"Space Mono", monospace',
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            [DIGITALLY SIGNED & NOTARIZED]
          </div>
        </div>

        {/* Cellophane Tape Sealing Strips Across the Center Seam */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: 34,
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.45)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
            borderTop: '1px solid rgba(255,255,255,0.7)',
            borderBottom: '1px solid rgba(0,0,0,0.1)',
            opacity: tapeOpacity,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 34,
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.45)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
            borderLeft: '1px solid rgba(255,255,255,0.7)',
            borderRight: '1px solid rgba(0,0,0,0.1)',
            opacity: tapeOpacity,
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
};

// ============================================================================
// 28. EncryptedTerminalDecrypt
// Matrix/hacker terminal typing scrambled hexadecimal characters resolving into plaintext leak.
// ============================================================================
export interface EncryptedTerminalDecryptProps extends MotionComponentProps {
  systemName?: string;
  targetFile?: string;
}

export const EncryptedTerminalDecrypt: React.FC<EncryptedTerminalDecryptProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  systemName = 'CYBER FORENSICS NODE // US-DOJ-VAULT',
  targetFile = '/vault/classified/internal_audit_leak.bin',
}) => {
  // Decryption progress from 0% to 100%
  const decryptProgress = interpolate(frame, [15, 75], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isComplete = decryptProgress >= 100;

  // Plaintext secret leak lines
  const secretLines = [
    'PROJECT OLYMPUS: INTERNAL AUDIT CONFIRMS $2.3B DEFICIT',
    'CONCEALED VIA OFF-BALANCE SHEET SPECIAL PURPOSE ENTITIES.',
    'BOARD RESOLUTION 402 ORDERED RECORD PURGE ON OCT 12.',
  ];

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070A0F',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Terminal Window Box */}
      <div
        style={{
          width: 1180,
          height: 680,
          backgroundColor: '#0D131F',
          borderRadius: 10,
          border: '1px solid #1E293B',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(0, 240, 255, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Terminal Chrome Bar */}
        <div
          style={{
            height: 44,
            backgroundColor: '#131B2B',
            borderBottom: '1px solid #1E293B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>
          <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>{systemName}</div>
          <div style={{ fontSize: 11, color: '#00F0FF' }}>AES-256 GCM</div>
        </div>

        {/* Terminal Command Output Area */}
        <div style={{ padding: 40, flex: 1, color: '#38BDF8', fontSize: 14, lineHeight: 2 }}>
          <div style={{ color: '#94A3B8', marginBottom: 16 }}>
            root@forensics:~# ./decrypt_vault_payload.sh --key 0x7F4B --target {targetFile}
          </div>

          <div style={{ color: '#F59E0B', marginBottom: 20 }}>
            [+] INITIALIZING AES-256 PAYLOAD EXTRACTION... DECRYPTING CHUNKS: {Math.floor(decryptProgress)}%
          </div>

          {/* Scrambled vs Decrypted Plaintext */}
          <div style={{ marginTop: 20 }}>
            {secretLines.map((line, idx) => {
              const lineResolved = decryptProgress > (idx + 1) * 30;
              return (
                <div
                  key={idx}
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: lineResolved ? '#00F5A0' : '#475569',
                    marginBottom: 14,
                    textShadow: lineResolved ? '0 0 10px rgba(0, 245, 160, 0.4)' : 'none',
                  }}
                >
                  {lineResolved
                    ? line
                    : `0x${((frame + idx * 89) * 412).toString(16).toUpperCase()} ${line
                        .split('')
                        .map((c) => (c === ' ' ? ' ' : String.fromCharCode(33 + ((c.charCodeAt(0) + frame) % 60))))
                        .join('')}`}
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div style={{ marginTop: 40, width: '100%', height: 10, backgroundColor: '#1E293B', borderRadius: 5 }}>
            <div
              style={{
                width: `${decryptProgress}%`,
                height: '100%',
                backgroundColor: isComplete ? '#00F5A0' : '#00F0FF',
                borderRadius: 5,
                boxShadow: isComplete ? '0 0 12px #00F5A0' : '0 0 12px #00F0FF',
              }}
            />
          </div>

          {/* Completion Badge */}
          {isComplete && (
            <div
              style={{
                marginTop: 24,
                display: 'inline-block',
                backgroundColor: 'rgba(0, 245, 160, 0.12)',
                border: '1px solid #00F5A0',
                color: '#00F5A0',
                padding: '6px 18px',
                borderRadius: 4,
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              ✓ DECRYPTION COMPLETE // INTEGRITY SIGNATURE VERIFIED
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 29. CourtroomGavelVerdict
// Wooden courtroom gavel striking block with shockwave ring and legal verdict badge.
// ============================================================================
export interface CourtroomGavelVerdictProps extends MotionComponentProps {
  verdictTitle?: string;
  chargeCount?: string;
}

export const CourtroomGavelVerdict: React.FC<CourtroomGavelVerdictProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  verdictTitle = 'GUILTY ON ALL 34 FELONY COUNTS',
  chargeCount = 'UNITED STATES v. APEX HOLDINGS CORP.',
}) => {
  // Gavel strike impact timing at frame 14
  const strikeSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRING_PRESETS.slam,
  });

  const gavelAngle = interpolate(strikeSpring, [0, 0.4, 1], [-45, 25, 0], {
    extrapolateRight: 'clamp',
  });

  // Shockwave expansion after strike
  const impactFrame = Math.max(0, frame - 14);
  const shockwaveScale = interpolate(impactFrame, [0, 25], [0.2, 3], {
    extrapolateRight: 'clamp',
  });
  const shockwaveOpacity = interpolate(impactFrame, [0, 5, 25], [0, 0.8, 0], {
    extrapolateRight: 'clamp',
  });

  // Verdict badge entry spring
  const badgeSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0A0E17',
        fontFamily: '"Georgia", serif',
        overflow: 'hidden',
      }}
    >
      {/* Courtroom Mahogany Desk Surface */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 380,
          backgroundColor: '#2A1810',
          borderTop: '6px solid #4A2B1A',
          boxShadow: 'inset 0 20px 50px rgba(0,0,0,0.8)',
        }}
      />

      {/* Sound Block (Under Gavel) */}
      <div
        style={{
          position: 'absolute',
          bottom: 240,
          left: 450,
          width: 240,
          height: 60,
          backgroundColor: '#3D2012',
          borderRadius: 8,
          border: '3px solid #5C321C',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        }}
      />

      {/* Shockwave Expanding Ring */}
      <div
        style={{
          position: 'absolute',
          bottom: 270,
          left: 570,
          width: 180,
          height: 80,
          borderRadius: '50%',
          border: '4px solid #F59E0B',
          transform: `translate(-50%, 50%) scale(${shockwaveScale})`,
          opacity: shockwaveOpacity,
          pointerEvents: 'none',
          boxShadow: '0 0 20px #F59E0B',
        }}
      />

      {/* Wooden Gavel Graphic */}
      <div
        style={{
          position: 'absolute',
          bottom: 290,
          left: 570,
          transformOrigin: '200px 30px',
          transform: `rotate(${gavelAngle}deg)`,
          zIndex: 10,
        }}
      >
        {/* Gavel Head */}
        <div
          style={{
            position: 'absolute',
            left: -80,
            top: 0,
            width: 140,
            height: 64,
            backgroundColor: '#4A2818',
            borderRadius: 6,
            border: '3px solid #6E3D25',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          }}
        />
        {/* Brass Ring on Gavel Head */}
        <div
          style={{
            position: 'absolute',
            left: -20,
            top: 0,
            width: 20,
            height: 64,
            backgroundColor: '#D4AF37',
            border: '1px solid #AA820A',
          }}
        />
        {/* Gavel Handle */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 22,
            width: 260,
            height: 20,
            backgroundColor: '#5C321C',
            borderRadius: 10,
            border: '2px solid #7D4628',
          }}
        />
      </div>

      {/* Verdict Announcement Badge (Drops onto Screen) */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          transform: `scale(${badgeSpring})`,
          opacity: badgeSpring,
          backgroundColor: '#0F172A',
          border: '3px solid #D97706',
          borderRadius: 12,
          padding: '30px 60px',
          textAlign: 'center',
          boxShadow: '0 25px 70px rgba(0,0,0,0.8), 0 0 30px rgba(217, 119, 6, 0.3)',
          zIndex: 20,
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontFamily: '"Space Mono", monospace',
            fontWeight: 700,
            color: '#F59E0B',
            letterSpacing: '0.25em',
          }}
        >
          {chargeCount}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: '#F8FAFC',
            marginTop: 8,
            letterSpacing: '0.05em',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          {verdictTitle}
        </div>
        <div
          style={{
            fontSize: 14,
            color: '#94A3B8',
            marginTop: 10,
            fontFamily: '"Space Mono", monospace',
          }}
        >
          SOUTHERN DISTRICT OF NEW YORK // MAXIMUM STATUTORY FINE IMPOSED
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 30. NewspaperPressHeadlineSpin
// Classic 3D spinning vintage newspaper coming forward with bold banner headline.
// ============================================================================
export interface NewspaperPressHeadlineSpinProps extends MotionComponentProps {
  headline?: string;
  subhead?: string;
  paperName?: string;
}

export const NewspaperPressHeadlineSpin: React.FC<NewspaperPressHeadlineSpinProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  headline = 'FEDERAL PROBE LAUNCHED INTO TECH MONOPOLY',
  subhead = 'DOJ AND SEC FORM SPECIAL TASK FORCE AFTER LEAKED INTERNAL LEDGERS REVEAL $4.8B OFFSHORE SHELL NETWORK',
  paperName = 'THE FINANCIAL CHRONICLE',
}) => {
  // 3D spin and scale from distance
  const spinSpring = spring({
    frame,
    fps,
    config: SPRING_PRESETS.slam,
  });

  const scale = interpolate(spinSpring, [0, 1], [0.05, 1], {
    extrapolateRight: 'clamp',
  });
  const rotation = interpolate(spinSpring, [0, 1], [720, 0], {
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(spinSpring, [0, 0.2, 1], [0, 0.8, 1]);

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#05070B',
        overflow: 'hidden',
        perspective: 1200,
      }}
    >
      {/* 3D Spinning Newspaper Card */}
      <div
        style={{
          width: 1120,
          height: 720,
          backgroundColor: '#F5EFEB',
          borderRadius: 4,
          padding: '40px 50px',
          boxShadow: '0 40px 100px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.3)',
          transform: `scale(${scale}) rotate(${rotation}deg)`,
          opacity,
          color: '#181A1E',
          fontFamily: '"Georgia", serif',
          border: '1px solid #D6CEBE',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Newspaper Masthead */}
        <div style={{ textAlign: 'center', borderBottom: '3px double #181A1E', paddingBottom: 12 }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            {paperName}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 11,
              fontFamily: '"Space Mono", monospace',
              marginTop: 10,
              paddingTop: 6,
              borderTop: '1px solid #181A1E',
              color: '#4B5563',
            }}
          >
            <div>VOL. CLIV NO. 289</div>
            <div>SPECIAL INVESTIGATION EDITION</div>
            <div>PRICE: 50 CENTS</div>
          </div>
        </div>

        {/* Huge Bold Banner Headline */}
        <div style={{ margin: '20px 0 14px 0', textAlign: 'center' }}>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            {headline}
          </div>
          <div
            style={{
              fontSize: 16,
              fontStyle: 'italic',
              color: '#374151',
              marginTop: 12,
              lineHeight: 1.5,
              padding: '0 30px',
            }}
          >
            {subhead}
          </div>
        </div>

        {/* 3-Column Article Layout with Halftone Box */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr 1fr',
            gap: 24,
            borderTop: '1px solid #181A1E',
            paddingTop: 16,
            flex: 1,
            fontSize: 12,
            lineHeight: 1.8,
            color: '#374151',
          }}
        >
          {/* Column 1: News Photo Simulation */}
          <div>
            <div
              style={{
                width: '100%',
                height: 160,
                backgroundColor: '#1E293B',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94A3B8',
                marginBottom: 8,
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>CONGRESSIONAL HEARING ROOM 216</div>
                <div style={{ fontSize: 10 }}>ASSOCIATED PRESS ARCHIVE PHOTO</div>
              </div>
            </div>
            <p style={{ margin: 0 }}>
              WASHINGTON — Federal authorities unsealed a sweeping 34-count indictment this morning targeting senior
              executives following months of clandestine regulatory reviews.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <p style={{ margin: 0 }}>
              The documents detail a sophisticated offshore corporate structure designed to redirect unearned software
              royalties into Caribbean trust funds without reporting taxable revenues.
            </p>
            <p style={{ marginTop: 10 }}>
              Whistleblower disclosures confirmed that internal engineering staff raised alerts regarding fabricated
              user retention metrics as early as Q1 2024.
            </p>
          </div>

          {/* Column 3 */}
          <div>
            <p style={{ margin: 0 }}>
              Trading was halted on major exchanges following the morning press conference. Representatives for the
              Department of Justice stated additional subpoenas will be served before Friday.
            </p>
            <div
              style={{
                marginTop: 16,
                border: '1px solid #181A1E',
                padding: '8px 12px',
                fontSize: 10,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              CONTINUED ON PAGE A4, COL. 1
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 31. LeakedWhatsAppChatScroll
// Realistic smartphone message thread scrolling with typing indicators and blue checkmarks.
// ============================================================================
export interface LeakedWhatsAppChatScrollProps extends MotionComponentProps {
  contactName?: string;
  role?: string;
}

export const LeakedWhatsAppChatScroll: React.FC<LeakedWhatsAppChatScrollProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  contactName = 'Mark (Chief Risk Officer)',
  role = 'CONFIDENTIAL LEAK',
}) => {
  // Bubbles popping in sequentially
  const b1Spring = spring({ frame: Math.max(0, frame - 10), fps, config: SPRING_PRESETS.snappy });
  const b2Spring = spring({ frame: Math.max(0, frame - 30), fps, config: SPRING_PRESETS.snappy });
  const b3Spring = spring({ frame: Math.max(0, frame - 55), fps, config: SPRING_PRESETS.snappy });

  // Typing indicator bounce
  const dotBounce1 = Math.sin((frame * 0.4) + 0) * 4;
  const dotBounce2 = Math.sin((frame * 0.4) + 1.2) * 4;
  const dotBounce3 = Math.sin((frame * 0.4) + 2.4) * 4;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070C11',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Smartphone Device Frame */}
      <div
        style={{
          width: 480,
          height: 820,
          backgroundColor: '#0B141A',
          borderRadius: 44,
          border: '10px solid #1F2C34',
          boxShadow: '0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px #374151',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Smartphone Chat Header */}
        <div
          style={{
            backgroundColor: '#1F2C34',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: '#00A884',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: '#FFF',
              fontSize: 16,
            }}
          >
            M
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#E9EDEF' }}>{contactName}</div>
            <div style={{ fontSize: 11, color: '#8696A0' }}>last seen today at 2:14 AM</div>
          </div>
        </div>

        {/* End-to-End Encryption Banner */}
        <div style={{ padding: '12px 24px', textAlign: 'center' }}>
          <div
            style={{
              backgroundColor: '#182229',
              color: '#FFD279',
              fontSize: 11,
              borderRadius: 8,
              padding: '6px 12px',
              display: 'inline-block',
              lineHeight: 1.4,
            }}
          >
            🔒 Messages are end-to-end encrypted. No one outside of this chat can read them.
          </div>
        </div>

        {/* Chat Message Thread */}
        <div style={{ flex: 1, padding: '10px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Bubble 1: Received */}
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#202C33',
              color: '#E9EDEF',
              padding: '10px 14px',
              borderRadius: '8px 8px 8px 0px',
              maxWidth: '80%',
              fontSize: 14,
              lineHeight: 1.4,
              transform: `scale(${b1Spring})`,
              opacity: b1Spring,
              transformOrigin: 'bottom left',
            }}
          >
            Did you wipe the server retention logs from Tuesday?
            <div style={{ fontSize: 10, color: '#8696A0', textAlign: 'right', marginTop: 4 }}>02:11 AM</div>
          </div>

          {/* Bubble 2: Sent (Green) with Blue Double Checks */}
          <div
            style={{
              alignSelf: 'flex-end',
              backgroundColor: '#005C4B',
              color: '#E9EDEF',
              padding: '10px 14px',
              borderRadius: '8px 8px 0px 8px',
              maxWidth: '82%',
              fontSize: 14,
              lineHeight: 1.4,
              transform: `scale(${b2Spring})`,
              opacity: b2Spring,
              transformOrigin: 'bottom right',
            }}
          >
            Encrypted backups are gone. But the subpoena just hit legal 10 minutes ago.
            <div
              style={{
                fontSize: 10,
                color: '#53BDEB',
                textAlign: 'right',
                marginTop: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 4,
              }}
            >
              <span>02:12 AM</span>
              <span>✓✓</span>
            </div>
          </div>

          {/* Bubble 3: Received */}
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#202C33',
              color: '#E9EDEF',
              padding: '10px 14px',
              borderRadius: '8px 8px 8px 0px',
              maxWidth: '80%',
              fontSize: 14,
              lineHeight: 1.4,
              transform: `scale(${b3Spring})`,
              opacity: b3Spring,
              transformOrigin: 'bottom left',
            }}
          >
            Meet me at the basement parking garage. Don't bring your phone.
            <div style={{ fontSize: 10, color: '#8696A0', textAlign: 'right', marginTop: 4 }}>02:14 AM</div>
          </div>

          {/* Animated Typing Indicator */}
          {frame < 85 && (
            <div
              style={{
                alignSelf: 'flex-start',
                backgroundColor: '#202C33',
                padding: '10px 16px',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#8696A0', transform: `translateY(${dotBounce1}px)` }} />
              <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#8696A0', transform: `translateY(${dotBounce2}px)` }} />
              <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#8696A0', transform: `translateY(${dotBounce3}px)` }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 32. EmailThreadLeakWithMetadata
// Outlook/Gmail corporate email leak with highlighted CC list, timestamps, and attachment icon.
// ============================================================================
export interface EmailThreadLeakWithMetadataProps extends MotionComponentProps {
  from?: string;
  to?: string;
  subject?: string;
}

export const EmailThreadLeakWithMetadata: React.FC<EmailThreadLeakWithMetadataProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  from = 'j.vance@apexholdings.internal [CEO]',
  to = 'executive-committee@apexholdings.internal',
  subject = 'RE: Q3 RESTATEMENT // DO NOT FORWARD OR PRINT',
}) => {
  const cardSpring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const highlightProgress = interpolate(frame, [25, 55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#090D14',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Email Client Container */}
      <div
        style={{
          width: 1140,
          backgroundColor: '#FFFFFF',
          borderRadius: 8,
          boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
          transform: `scale(${cardSpring})`,
          overflow: 'hidden',
          border: '1px solid #CBD5E1',
        }}
      >
        {/* Email Header Chrome */}
        <div
          style={{
            backgroundColor: '#0078D4',
            padding: '12px 24px',
            color: '#FFF',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <div>MICROSOFT OUTLOOK // INTERNAL VAULT LEAK</div>
          <div style={{ backgroundColor: '#D83B01', padding: '3px 10px', borderRadius: 4, fontSize: 11 }}>
            HIGH IMPORTANCE !
          </div>
        </div>

        {/* Email Metadata Fields */}
        <div style={{ padding: '24px 32px', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', fontSize: 13 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', rowGap: 8, color: '#334155' }}>
            <div style={{ fontWeight: 700, color: '#64748B' }}>FROM:</div>
            <div style={{ color: '#0F172A', fontWeight: 600 }}>{from}</div>

            <div style={{ fontWeight: 700, color: '#64748B' }}>TO:</div>
            <div>{to}</div>

            <div style={{ fontWeight: 700, color: '#64748B' }}>CC:</div>
            <div style={{ color: '#DC2626', fontWeight: 700, backgroundColor: 'rgba(220, 38, 38, 0.08)', padding: '2px 8px', borderRadius: 4, display: 'inline-block' }}>
              external-audit@null.vault [BCC LEAK EXPOSED]
            </div>

            <div style={{ fontWeight: 700, color: '#64748B' }}>DATE:</div>
            <div>OCTOBER 12, 2026 11:42 PM (URGENT)</div>

            <div style={{ fontWeight: 700, color: '#64748B' }}>SUBJECT:</div>
            <div style={{ fontWeight: 800, color: '#0F172A' }}>{subject}</div>
          </div>
        </div>

        {/* Email Body Text */}
        <div style={{ padding: '36px 32px', fontSize: 15, lineHeight: 2, color: '#1E293B', fontFamily: '"Georgia", serif' }}>
          <p style={{ margin: '0 0 16px 0' }}>Team,</p>
          <p style={{ margin: '0 0 16px 0' }}>
            If we disclose the true burn rate on the Q3 filing, the debt covenants trigger immediately.
          </p>

          {/* Smoking Gun Highlight */}
          <div style={{ position: 'relative', display: 'inline-block', fontWeight: 700, color: '#0F172A', padding: '0 4px' }}>
            <span style={{ position: 'relative', zIndex: 2 }}>
              Delay the 10-Q submission until the secondary equity tranche closes on Thursday. Instruct legal to invoke
              technical restatement provisions if questioned.
            </span>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${highlightProgress * 100}%`,
                backgroundColor: 'rgba(255, 230, 0, 0.45)',
                zIndex: 1,
                borderRadius: 2,
              }}
            />
          </div>

          <p style={{ margin: '20px 0 0 0', color: '#64748B', fontStyle: 'italic', fontSize: 13 }}>
            Sent from my encrypted mobile terminal
          </p>
        </div>

        {/* Attachment Card */}
        <div style={{ padding: '16px 32px', backgroundColor: '#F1F5F9', borderTop: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, backgroundColor: '#107C41', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontWeight: 800, fontSize: 16 }}>
            X
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
              wire_transfer_schedule_FINAL_v3.xlsx (4.2 MB)
            </div>
            <div style={{ fontSize: 11, color: '#64748B' }}>EXHIBIT 18-F // CONFIDENTIAL FINANCIAL RECONCILIATION</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 33. PaperClipAttachmentStack
// Stack of evidentiary legal exhibits with metallic paperclips shuffling onto screen.
// ============================================================================
export interface PaperClipAttachmentStackProps extends MotionComponentProps {
  exhibitTitle?: string;
}

export const PaperClipAttachmentStack: React.FC<PaperClipAttachmentStackProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  exhibitTitle = 'EXHIBIT 12-A // UNITED STATES DISTRICT COURT',
}) => {
  // Shuffling stagger for 3 papers
  const p1Spring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const p2Spring = spring({ frame: Math.max(0, frame - 12), fps, config: SPRING_PRESETS.snappy });
  const p3Spring = spring({ frame: Math.max(0, frame - 24), fps, config: SPRING_PRESETS.snappy });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0A0F1A',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      <div style={{ width: 850, height: 600, position: 'relative' }}>
        {/* Paper 1 (Bottom) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#E2E8F0',
            borderRadius: 6,
            transform: `translateY(${interpolate(p1Spring, [0, 1], [60, 0])}px) rotate(-6deg)`,
            boxShadow: '0 15px 35px rgba(0,0,0,0.4)',
            padding: 40,
            color: '#64748B',
            fontSize: 12,
          }}
        >
          DOCUMENT 3 OF 3: BANK WIRE TRANSMISSION LOGS
        </div>

        {/* Paper 2 (Middle) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F1F5F9',
            borderRadius: 6,
            transform: `translateY(${interpolate(p2Spring, [0, 1], [60, 0])}px) rotate(4deg)`,
            boxShadow: '0 20px 45px rgba(0,0,0,0.45)',
            padding: 40,
            color: '#475569',
            fontSize: 12,
          }}
        >
          DOCUMENT 2 OF 3: WHISTLEBLOWER TESTIMONY TRANSCRIPT
        </div>

        {/* Paper 3 (Top Exhibit) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FCFBF9',
            borderRadius: 6,
            transform: `translateY(${interpolate(p3Spring, [0, 1], [60, 0])}px) rotate(-1deg)`,
            boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
            padding: '50px 60px',
            color: '#1E293B',
          }}
        >
          {/* Metallic Paperclip SVG in Top Left Corner */}
          <div
            style={{
              position: 'absolute',
              top: -15,
              left: 45,
              zIndex: 20,
              filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.4))',
            }}
          >
            <svg width="42" height="90" viewBox="0 0 42 90" fill="none">
              <path
                d="M12 25 V70 C12 78 18 84 26 84 C34 84 40 78 40 70 V15 C40 8 32 2 24 2 C16 2 8 8 8 15 V65"
                stroke="#94A3B8"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M12 25 V70 C12 78 18 84 26 84 C34 84 40 78 40 70 V15 C40 8 32 2 24 2 C16 2 8 8 8 15 V65"
                stroke="#E2E8F0"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, color: '#D32F2F', letterSpacing: '0.15em' }}>
            {exhibitTitle}
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#0F172A',
              marginTop: 12,
              fontFamily: '"Georgia", serif',
            }}
          >
            SUMMARY OF FORENSIC RECONCILIATION
          </div>

          <div style={{ fontSize: 14, lineHeight: 2, color: '#475569', marginTop: 20 }}>
            Audit verification confirms that ledger discrepancies were catalogued under three foreign subsidiaries. Total
            unaccounted liabilities verified at $142,500,000.
          </div>

          {/* Forensic Stamp */}
          <div
            style={{
              marginTop: 50,
              border: '2px solid #0284C7',
              color: '#0284C7',
              padding: '8px 20px',
              display: 'inline-block',
              borderRadius: 4,
              fontWeight: 700,
              fontSize: 12,
              transform: 'rotate(-4deg)',
            }}
          >
            ADMITTED IN EVIDENCE // US COURTS
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 34. FbiEvidenceLockerTag
// Brown evidence bag with numbered barcode tag swinging in 3D parallax.
// ============================================================================
export interface FbiEvidenceLockerTagProps extends MotionComponentProps {
  caseNumber?: string;
  itemDesc?: string;
}

export const FbiEvidenceLockerTag: React.FC<FbiEvidenceLockerTagProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  caseNumber = 'CASE NO. CR-2026-9812-B',
  itemDesc = 'ITEM 08: ENCRYPTED HARD DRIVE FROM EXECUTIVE VAULT',
}) => {
  // Pendulum swinging oscillation for the tag
  const swingAngle = Math.sin(frame * 0.12) * 8 * Math.exp(-frame * 0.015);

  // Red laser scanner sweep across barcode
  const scanX = interpolate(frame, [15, 65], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070A0F',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Evidence Pouch Backdrop */}
      <div
        style={{
          width: 820,
          height: 640,
          backgroundColor: '#9A7B56',
          borderRadius: 8,
          boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
          border: '2px solid #735738',
          position: 'relative',
          padding: 40,
        }}
      >
        {/* Red Tamper Evident Tape Banner */}
        <div
          style={{
            position: 'absolute',
            top: 25,
            left: 0,
            right: 0,
            backgroundColor: '#DC2626',
            color: '#FFF',
            padding: '10px 0',
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.25em',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          }}
        >
          EVIDENCE // DO NOT BREAK SEAL // CHAIN OF CUSTODY
        </div>

        {/* Swinging Manila Evidence Tag */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            left: 240,
            width: 340,
            backgroundColor: '#EFE8D8',
            borderRadius: 6,
            border: '2px solid #C8BC9D',
            padding: 30,
            transformOrigin: 'top center',
            transform: `rotate(${swingAngle}deg)`,
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            zIndex: 10,
          }}
        >
          {/* Tag Hole & String */}
          <div
            style={{
              position: 'absolute',
              top: -30,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 4,
              height: 30,
              backgroundColor: '#A89F91',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#C8BC9D',
              border: '2px solid #786D58',
            }}
          />

          <div style={{ marginTop: 15, fontSize: 11, fontWeight: 700, color: '#DC2626' }}>
            FEDERAL BUREAU OF INVESTIGATION
          </div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#1E293B', marginTop: 4 }}>
            {caseNumber}
          </div>
          <div style={{ fontSize: 11, color: '#475569', marginTop: 10, lineHeight: 1.6 }}>
            {itemDesc}
            <br />
            RECOVERED BY: SPECIAL AGENT M. REYES
            <br />
            DATE SEIZED: 10/14/2026
          </div>

          {/* Barcode with Laser Sweep */}
          <div style={{ marginTop: 20, position: 'relative' }}>
            <div
              style={{
                height: 48,
                backgroundColor: '#1E293B',
                backgroundImage:
                  'repeating-linear-gradient(90deg, #FFF 0, #FFF 3px, #1E293B 3px, #1E293B 7px, #FFF 7px, #FFF 11px)',
              }}
            />
            {/* Red Laser Sweep Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: scanX,
                width: 2,
                backgroundColor: '#EF4444',
                boxShadow: '0 0 8px #EF4444',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 35. ThermalHeatmapSatellite
// Infrared thermal surveillance camera view with scanning reticle and temperature readout.
// ============================================================================
export interface ThermalHeatmapSatelliteProps extends MotionComponentProps {
  targetName?: string;
  coords?: string;
}

export const ThermalHeatmapSatellite: React.FC<ThermalHeatmapSatelliteProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  targetName = 'FACILITY COMPLEX 4 // DATA RETENTION VAULT',
  coords = 'LAT 38.8977° N, LON 77.0365° W',
}) => {
  // Reticle tracking animation
  const reticleX = interpolate(frame, [0, 90], [850, 1020], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const reticleY = interpolate(frame, [0, 45, 90], [540, 500, 560], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Simulated live fluctuating temperature
  const temp = (42.4 + Math.sin(frame * 0.2) * 1.8).toFixed(1);

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: '#0A001F',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Thermal False Color Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 55% 50%, #FCBF49 0%, #D62828 35%, #581845 70%, #0A001F 100%)',
          opacity: 0.85,
        }}
      />

      {/* Grid Scanlines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Telemetry HUD Overlays */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 60,
          color: '#FFF',
          fontSize: 14,
          lineHeight: 1.8,
        }}
      >
        <div style={{ color: '#00F0FF', fontWeight: 700 }}>RECON SATELLITE KH-11 // FLIR THERMAL FEED</div>
        <div>COORDINATES: {coords}</div>
        <div>ALTITUDE: 12,400 FT // OPTICAL ZOOM: 18.4X</div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 50,
          right: 60,
          textAlign: 'right',
          color: '#FFF',
          fontSize: 14,
        }}
      >
        <div style={{ color: '#FACC15', fontWeight: 800, fontSize: 20 }}>HOTSPOT: {temp}°C</div>
        <div style={{ color: '#94A3B8', marginTop: 4 }}>ANOMALY: HIGH HEAT VAULT SIGNATURE</div>
      </div>

      {/* Tracking Reticle with Corner Brackets */}
      <div
        style={{
          position: 'absolute',
          left: reticleX,
          top: reticleY,
          width: 140,
          height: 140,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: 24, height: 24, borderTop: '3px solid #00F0FF', borderLeft: '3px solid #00F0FF' }} />
        <div style={{ position: 'absolute', top: 0, right: 0, width: 24, height: 24, borderTop: '3px solid #00F0FF', borderRight: '3px solid #00F0FF' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: 24, height: 24, borderBottom: '3px solid #00F0FF', borderLeft: '3px solid #00F0FF' }} />
        <div style={{ position: 'absolute', bottom: 0, right: 0, width: 24, height: 24, borderBottom: '3px solid #00F0FF', borderRight: '3px solid #00F0FF' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#EF4444', transform: 'translate(-50%, -50%)' }} />
      </div>

      {/* Target Banner */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(10, 0, 31, 0.75)',
          backdropFilter: 'blur(10px)',
          padding: '12px 24px',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#FFF',
        }}
      >
        <div>
          <span style={{ color: '#FACC15', fontWeight: 700 }}>TARGET IDENT:</span> {targetName}
        </div>
        <div style={{ color: '#00F0FF', fontSize: 12 }}>SPECTRAL BAND: 8-14 µm LWIR</div>
      </div>
    </div>
  );
};

// ============================================================================
// 36. BurnerPhoneSignalTrace
// Cell tower triangulation map with pulsing radio waves locating burner phone.
// ============================================================================
export interface BurnerPhoneSignalTraceProps extends MotionComponentProps {
  imei?: string;
  carrier?: string;
}

export const BurnerPhoneSignalTrace: React.FC<BurnerPhoneSignalTraceProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  imei = 'IMEI: 864209048123901 (PREPAID SIM)',
  carrier = 'TRIANGULATION LOCKED: 98.4% ACCURACY',
}) => {
  // Wave expansion for 3 cell towers
  const wave1 = (frame * 3) % 200;
  const wave2 = ((frame + 20) * 3) % 200;
  const wave3 = ((frame + 40) * 3) % 200;

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: '#080C14',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Dark Vector Tactical Map Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0, 240, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Tower A (400, 300) */}
      <div style={{ position: 'absolute', left: 400, top: 300, transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#00F0FF', margin: '0 auto', boxShadow: '0 0 12px #00F0FF' }} />
        <div style={{ color: '#00F0FF', fontSize: 11, marginTop: 6, fontWeight: 700 }}>TOWER ALPHA</div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: wave1,
            height: wave1,
            borderRadius: '50%',
            border: '2px solid rgba(0, 240, 255, 0.4)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Tower B (1450, 320) */}
      <div style={{ position: 'absolute', left: 1450, top: 320, transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#00F0FF', margin: '0 auto', boxShadow: '0 0 12px #00F0FF' }} />
        <div style={{ color: '#00F0FF', fontSize: 11, marginTop: 6, fontWeight: 700 }}>TOWER BETA</div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: wave2,
            height: wave2,
            borderRadius: '50%',
            border: '2px solid rgba(0, 240, 255, 0.4)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Tower C (960, 850) */}
      <div style={{ position: 'absolute', left: 960, top: 850, transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
        <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#00F0FF', margin: '0 auto', boxShadow: '0 0 12px #00F0FF' }} />
        <div style={{ color: '#00F0FF', fontSize: 11, marginTop: 6, fontWeight: 700 }}>TOWER GAMMA</div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: wave3,
            height: wave3,
            borderRadius: '50%',
            border: '2px solid rgba(0, 240, 255, 0.4)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Triangulation Sightlines to Target at (960, 480) */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <line x1="400" y1="300" x2="960" y2="480" stroke="#FACC15" strokeWidth="2" strokeDasharray="6,4" />
        <line x1="1450" y1="320" x2="960" y2="480" stroke="#FACC15" strokeWidth="2" strokeDasharray="6,4" />
        <line x1="960" y1="850" x2="960" y2="480" stroke="#FACC15" strokeWidth="2" strokeDasharray="6,4" />
      </svg>

      {/* Target Lock Pinned at Center (960, 480) */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 480,
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: '#DC2626',
            boxShadow: '0 0 20px #DC2626',
            margin: '0 auto',
            border: '3px solid #FFF',
          }}
        />
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '2px solid #DC2626',
            padding: '12px 20px',
            borderRadius: 6,
            marginTop: 14,
            color: '#FFF',
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{ color: '#DC2626', fontWeight: 800, fontSize: 13 }}>{carrier}</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>{imei}</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 37. IdentitySilhouetteRedact
// Blacked-out whistleblower silhouette with digitized voice pitch-shift icon.
// ============================================================================
export interface IdentitySilhouetteRedactProps extends MotionComponentProps {
  codename?: string;
  role?: string;
}

export const IdentitySilhouetteRedact: React.FC<IdentitySilhouetteRedactProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  codename = 'WITNESS #07 // FORMER SENIOR VP',
  role = 'IDENTITY PROTECTED UNDER 18 U.S.C. § 1513',
}) => {
  // Scrambled frequency voice visualizer bars
  const bars = Array.from({ length: 24 }).map((_, i) => {
    return clamp(Math.sin((frame * 0.4) + i * 0.5) * 0.5 + 0.5, 0.2, 1);
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#05070A',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Cool Rim Lighting Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(2, 132, 199, 0.15) 0%, rgba(5, 7, 10, 0.95) 70%)',
        }}
      />

      {/* Whistleblower Black Silhouette SVG */}
      <div style={{ position: 'relative', zIndex: 5, textAlign: 'center' }}>
        <svg width="420" height="500" viewBox="0 0 420 500" fill="none">
          {/* Head & Shoulders Silhouette */}
          <path
            d="M210 100 C250 100 280 135 280 180 C280 230 250 265 210 265 C170 265 140 230 140 180 C140 135 170 100 210 100 Z M90 460 C90 350 140 320 210 320 C280 320 330 350 330 460 Z"
            fill="#090D14"
            stroke="#1E293B"
            strokeWidth="3"
            filter="drop-shadow(0 0 30px rgba(0, 240, 255, 0.15))"
          />
          {/* Pixelated Scramble Grid over Face */}
          <g opacity="0.8">
            {Array.from({ length: 5 }).map((_, r) =>
              Array.from({ length: 5 }).map((_, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={170 + c * 16}
                  y={140 + r * 16}
                  width="14"
                  height="14"
                  fill={(frame + r + c) % 2 === 0 ? '#1E293B' : '#0F172A'}
                />
              ))
            )}
          </g>
        </svg>

        {/* Audio Frequency Equalizer Beneath Silhouette */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: -40 }}>
          {bars.map((amp, i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: amp * 50,
                backgroundColor: '#38BDF8',
                borderRadius: 3,
                boxShadow: '0 0 8px rgba(56, 189, 248, 0.5)',
              }}
            />
          ))}
        </div>

        {/* Protection Metadata Pill */}
        <div
          style={{
            marginTop: 30,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid #38BDF8',
            borderRadius: 8,
            padding: '14px 28px',
            display: 'inline-block',
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, color: '#F8FAFC' }}>{codename}</div>
          <div style={{ fontSize: 11, color: '#38BDF8', marginTop: 4 }}>
            {role} // VOICE PITCH-SHIFT: -14 SEMITONES
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 38. HandwrittenDiaryMarginNote
// Aged journal page with live cursive fountain pen ink writing in margins.
// ============================================================================
export interface HandwrittenDiaryMarginNoteProps extends MotionComponentProps {
  marginText?: string;
  date?: string;
}

export const HandwrittenDiaryMarginNote: React.FC<HandwrittenDiaryMarginNoteProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  marginText = 'They knew since March. The numbers were fabricated.',
  date = 'OCTOBER 12, 2026',
}) => {
  // SVG handwriting draw progress
  const drawProgress = interpolate(frame, [15, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0D1117',
        fontFamily: '"Georgia", serif',
        overflow: 'hidden',
      }}
    >
      {/* Aged Lined Journal Page */}
      <div
        style={{
          width: 980,
          height: 680,
          backgroundColor: '#F5EFEB',
          borderRadius: 4,
          padding: '60px 80px',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          borderLeft: '24px solid #4A3525',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Red Vertical Margin Line */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 180, width: 2, backgroundColor: '#EF4444', opacity: 0.5 }} />

        {/* Faint Blue Ruling Lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(#CBD5E1 1px, transparent 1px)',
            backgroundSize: '100% 36px',
            opacity: 0.45,
            pointerEvents: 'none',
          }}
        />

        <div style={{ marginLeft: 140 }}>
          <div style={{ fontSize: 13, fontFamily: '"Space Mono", monospace', color: '#64748B' }}>
            DATE: {date} // EXECUTIVE AUDIT LOG
          </div>
          <div style={{ fontSize: 16, lineHeight: 2.2, color: '#334155', marginTop: 20 }}>
            Met with executive committee regarding quarterly metrics. Discussion held in executive conference room with
            recording devices prohibited.
          </div>
        </div>

        {/* Cursive Handwriting In Margin */}
        <div
          style={{
            position: 'absolute',
            left: 210,
            top: 260,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 28,
              color: '#1E3A8A',
              letterSpacing: '0.04em',
              textShadow: '0 0 2px rgba(30, 58, 138, 0.4)',
              clipPath: `inset(0 ${100 - drawProgress * 100}% 0 0)`,
            }}
          >
            "{marginText}"
          </div>

          {/* Gold Fountain Pen Nib Tracking Tip */}
          {drawProgress > 0 && drawProgress < 1 && (
            <div
              style={{
                position: 'absolute',
                left: `${drawProgress * 620}px`,
                top: 10,
                transform: 'translate(-50%, -50%) rotate(-35deg)',
                filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))',
              }}
            >
              <svg width="24" height="40" viewBox="0 0 24 40">
                <polygon points="12,38 4,20 20,20" fill="#D4AF37" />
                <rect x="4" y="2" width="16" height="18" fill="#1E293B" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 39. ConfidentialWaxSealBreak
// Crimson wax seal on parchment envelope snapping open with paper unfold.
// ============================================================================
export interface ConfidentialWaxSealBreakProps extends MotionComponentProps {
  sealEmblem?: string;
  confidentialMark?: string;
}

export const ConfidentialWaxSealBreak: React.FC<ConfidentialWaxSealBreakProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  sealEmblem = 'DOJ',
  confidentialMark = 'EYES ONLY // LEVEL 5 CLASSIFICATION',
}) => {
  // Wax seal crack physics
  const sealBreakProgress = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const sealSplit = interpolate(sealBreakProgress, [0, 1], [0, 36]);
  const flapOpen = interpolate(sealBreakProgress, [0, 1], [0, -140]);
  const paperSlide = interpolate(sealBreakProgress, [0, 1], [0, -180]);

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0A0E17',
        fontFamily: '"Georgia", serif',
        overflow: 'hidden',
        perspective: 1200,
      }}
    >
      {/* Parchment Envelope Base */}
      <div
        style={{
          width: 880,
          height: 540,
          backgroundColor: '#EFE8D8',
          borderRadius: 8,
          boxShadow: '0 30px 80px rgba(0,0,0,0.7)',
          border: '2px solid #D6CEBE',
          position: 'relative',
        }}
      >
        {/* Confidential Document Sliding Out From Envelope */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: 50,
            right: 50,
            height: 440,
            backgroundColor: '#FCFBF9',
            borderRadius: 4,
            padding: 40,
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            transform: `translateY(${paperSlide}px)`,
            zIndex: 1,
            color: '#1E293B',
          }}
        >
          <div style={{ fontSize: 11, fontFamily: '"Space Mono", monospace', color: '#DC2626', fontWeight: 700 }}>
            {confidentialMark}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, marginTop: 10 }}>OFFICIAL DISCLOSURE MEMORANDUM</div>
          <div style={{ fontSize: 13, lineHeight: 1.8, color: '#475569', marginTop: 14 }}>
            Certified depositions and encrypted digital storage archives have been secured pursuant to federal court
            order.
          </div>
        </div>

        {/* Triangular Envelope Flap */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 270,
            backgroundColor: '#E5DDCB',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            transformOrigin: 'top center',
            transform: `rotateX(${flapOpen}deg)`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            zIndex: 10,
          }}
        />

        {/* Broken Crimson Wax Seal */}
        <div
          style={{
            position: 'absolute',
            top: 240,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
          }}
        >
          {/* Left Half of Wax Seal */}
          <div
            style={{
              position: 'absolute',
              width: 50,
              height: 100,
              backgroundColor: '#B91C1C',
              borderRadius: '50px 0 0 50px',
              border: '3px solid #7F1D1D',
              borderRight: 'none',
              transform: `translateX(-${50 + sealSplit}px)`,
              boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              color: '#FEE2E2',
              fontWeight: 900,
              fontSize: 18,
              paddingRight: 6,
            }}
          >
            {sealEmblem.slice(0, 1)}
          </div>

          {/* Right Half of Wax Seal */}
          <div
            style={{
              position: 'absolute',
              width: 50,
              height: 100,
              backgroundColor: '#B91C1C',
              borderRadius: '0 50px 50px 0',
              border: '3px solid #7F1D1D',
              borderLeft: 'none',
              transform: `translateX(${sealSplit}px)`,
              boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              color: '#FEE2E2',
              fontWeight: 900,
              fontSize: 18,
              paddingLeft: 6,
            }}
          >
            {sealEmblem.slice(1)}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 40. CorporateOrgChartHierarchy
// Tree network diagram revealing hidden parent shell company linkages.
// ============================================================================
export interface CorporateOrgChartHierarchyProps extends MotionComponentProps {
  companyName?: string;
}

export const CorporateOrgChartHierarchy: React.FC<CorporateOrgChartHierarchyProps> = ({
  frame,
  fps,
  width = 1920,
  height = 1080,
  companyName = 'APEX CONSUMER TECH LLC',
}) => {
  // Staggered node appearance
  const n1Spring = spring({ frame, fps, config: SPRING_PRESETS.snappy });
  const n2Spring = spring({ frame: Math.max(0, frame - 15), fps, config: SPRING_PRESETS.snappy });
  const n3Spring = spring({ frame: Math.max(0, frame - 30), fps, config: SPRING_PRESETS.snappy });
  const n4Spring = spring({ frame: Math.max(0, frame - 50), fps, config: SPRING_PRESETS.slam });

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070B12',
        fontFamily: '"Space Mono", monospace',
        overflow: 'hidden',
      }}
    >
      {/* Top Header */}
      <div style={{ textAlign: 'center', marginBottom: 50 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#DC2626', letterSpacing: '0.2em' }}>
          CORPORATE VEIL ANALYSIS // FORENSIC LINKAGE
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: '#F8FAFC', marginTop: 4 }}>
          THE SHELL COMPANY ARCHITECTURE
        </div>
      </div>

      {/* SVG Connecting Tree Branches */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {/* Tier 1 to Tier 2 line */}
        <line x1="960" y1="280" x2="960" y2="400" stroke="#0284C7" strokeWidth="3" strokeDasharray="6,4" />
        {/* Tier 2 to Tier 3 lines */}
        <line x1="960" y1="480" x2="680" y2="600" stroke="#0284C7" strokeWidth="3" strokeDasharray="6,4" />
        <line x1="960" y1="480" x2="1240" y2="600" stroke="#0284C7" strokeWidth="3" strokeDasharray="6,4" />
        {/* Hidden Owner Red Strike Link */}
        <line x1="960" y1="680" x2="960" y2="800" stroke="#DC2626" strokeWidth="4" />
      </svg>

      {/* Tree Hierarchy Nodes */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, zIndex: 10 }}>
        {/* Tier 1: Public Operating Co */}
        <div
          style={{
            backgroundColor: '#1E293B',
            border: '2px solid #38BDF8',
            borderRadius: 8,
            padding: '16px 36px',
            textAlign: 'center',
            transform: `scale(${n1Spring})`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ fontSize: 10, color: '#38BDF8' }}>TIER 1: PUBLIC OPERATING ENTITY (USA)</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF', marginTop: 4 }}>{companyName}</div>
        </div>

        {/* Tier 2: Panama Holding Co */}
        <div
          style={{
            backgroundColor: '#1E293B',
            border: '2px solid #F59E0B',
            borderRadius: 8,
            padding: '16px 36px',
            textAlign: 'center',
            transform: `scale(${n2Spring})`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ fontSize: 10, color: '#F59E0B' }}>TIER 2: HOLDING VEHICLE (PANAMA)</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#FFF', marginTop: 4 }}>
            VALKYRIE HOLDINGS S.A.
          </div>
        </div>

        {/* Tier 3: Dual Offshore Shells */}
        <div style={{ display: 'flex', gap: 140, transform: `scale(${n3Spring})` }}>
          <div
            style={{
              backgroundColor: '#1E293B',
              border: '2px solid #64748B',
              borderRadius: 8,
              padding: '14px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 10, color: '#94A3B8' }}>NOMINEE TRUST (BVI)</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#FFF', marginTop: 4 }}>
              BLUE HORIZON ASSETS LTD
            </div>
          </div>
          <div
            style={{
              backgroundColor: '#1E293B',
              border: '2px solid #64748B',
              borderRadius: 8,
              padding: '14px 28px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 10, color: '#94A3B8' }}>OFFSHORE ESCROW (CAYMAN)</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#FFF', marginTop: 4 }}>
              CAYMAN SHIELD TRUST 402
            </div>
          </div>
        </div>

        {/* Tier 4: Concealed Beneficial Owner Revealed in Red */}
        <div
          style={{
            backgroundColor: '#450A0A',
            border: '3px solid #DC2626',
            borderRadius: 8,
            padding: '18px 40px',
            textAlign: 'center',
            transform: `scale(${n4Spring})`,
            boxShadow: '0 0 35px rgba(220, 38, 38, 0.4)',
          }}
        >
          <div style={{ fontSize: 11, color: '#F87171', fontWeight: 800 }}>
            BENEFICIAL OWNER IDENTIFIED // SHELL PIERCED
          </div>
          <div style={{ fontSize: 20, fontWeight: 900, color: '#FFF', marginTop: 4 }}>
            CEO PERSONAL FAMILY TRUST (100% CONTROL)
          </div>
        </div>
      </div>
    </div>
  );
};
