import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile, Img } from 'remotion';

const DEFAULT_BURRY_BG_PHOTOS = [
  'ai_apocalypse/assets/images/wiki_nyse.jpg',
  'ai_apocalypse/assets/images/cartel_market_cap_duopoly_chart.jpg',
  'ai_apocalypse/assets/images/cnbc_market_banner.jpg',
  'ai_apocalypse/assets/images/sacks_cnbc_squawk.jpg',
  'ai_apocalypse/assets/images/sacks_cnbc_venture_capital_view.jpg',
  'ai_apocalypse/assets/images/antitrust_tech_cartel_hearing.jpg',
  'ai_apocalypse/assets/images/antitrust_monopoly_court_graphic.jpg',
  'ai_apocalypse/assets/images/datacenter_megawatt_transformers.jpg',
  'ai_apocalypse/assets/images/sacks_cnbc_antitrust_discussion.jpg',
  'ai_apocalypse/assets/images/ftc_doj_court_docket.jpg',
];

interface BurryQuotePunchProps {
  delay?: number;
  duration?: number;
  bgImage?: string;
  bgPhotos?: string[];
}

export const BurryQuotePunch: React.FC<BurryQuotePunchProps> = ({
  delay = 5,
  duration = 135,
  bgImage,
  bgPhotos,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const highlightDelay = delay + 18;
  const highlightAnim = spring({
    frame: Math.max(0, frame - highlightDelay),
    fps,
    config: { damping: 18, stiffness: 85 },
  });

  const stampAnim = spring({
    frame: Math.max(0, frame - delay - 32),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.75 },
  });

  const scale = interpolate(anim, [0, 1], [0.94, 1.0]) * interpolate(exitProgress, [0, 1], [1.0, 0.96]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);
  const highlightWidth = interpolate(highlightAnim, [0, 1], [0, 100]);

  const stampScale = interpolate(stampAnim, [0, 1], [2.4, 1.0]);
  const stampOpacity = interpolate(stampAnim, [0, 1], [0, 1]);

  // Rapid background photo tick sequence (0.83s per photo)
  const photos = bgPhotos && bgPhotos.length > 0 ? bgPhotos : (bgImage ? [bgImage] : DEFAULT_BURRY_BG_PHOTOS);
  const perPhotoDuration = 25;
  const relFrame = Math.max(0, frame - delay);
  const photoIdx = Math.floor(relFrame / perPhotoDuration);
  const currentBgPhoto = photos[photoIdx % photos.length];
  const photoFrame = relFrame % perPhotoDuration;
  const isEven = photoIdx % 2 === 0;
  const bgScale = isEven
    ? interpolate(photoFrame, [0, perPhotoDuration], [1.02, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(photoFrame, [0, perPhotoDuration], [1.08, 1.02], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 45,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Full-Bleed Rapid Photo Montage Background with Continuous Camera Drift (ZERO Black Edges) */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#070C16' }}>
        <Img
          src={staticFile(currentBgPhoto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.48) contrast(1.18) saturate(0.9)',
            transform: `scale(${bgScale})`,
          }}
        />
        {/* Wall Street Forensic Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(10, 16, 26, 0.35) 0%, rgba(6, 11, 20, 0.72) 100%)',
          }}
        />
      </div>

      {frame === delay && (
        <Audio src={staticFile('ai_apocalypse/assets/audio/paper_slide.wav')} volume={0.35} />
      )}
      {frame === highlightDelay && (
        <Audio src={staticFile('ai_apocalypse/assets/audio/highlighter.wav')} volume={0.35} />
      )}

      {/* 2. Scion Capital Confidential Memorandum (Aged Parchment Tone #FAF7F0) */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: 1080,
          opacity,
          transform: `scale(${scale})`,
          backgroundColor: '#FAF7F0', // Authentic Aged Parchment Tone
          border: '2.5px solid #0A131F',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.90), 0 4px 15px rgba(0, 0, 0, 0.35)',
          padding: '28px 44px 24px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          marginBottom: '25px', // Keeps clear of bottom 160px CC zone
        }}
      >
        {/* Scion Capital Letterhead */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: '2.5px solid #0A131F',
            paddingBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span
              style={{
                fontFamily: "'Playfair Display', 'Georgia', serif",
                fontSize: '25px',
                fontWeight: 900,
                color: '#0A131F',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}
            >
              SCION ASSET MANAGEMENT, LLC
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '10px',
                color: '#78716C',
                letterSpacing: '0.8px',
              }}
            >
              SARATOGA, CALIFORNIA &bull; SEC CIK #0001649339 &bull; CONFIDENTIAL INVESTOR DISPATCH
            </span>
          </div>

          <div
            style={{
              border: '2px solid #DC2626',
              color: '#DC2626',
              fontFamily: "'Space Mono', monospace",
              fontSize: '10px',
              fontWeight: 900,
              padding: '4px 10px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transform: 'rotate(2deg)',
              backgroundColor: 'rgba(220, 38, 38, 0.08)',
            }}
          >
            CONTRARIAN DESK
          </div>
        </div>

        {/* Typewriter Metadata Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            columnGap: '16px',
            rowGap: '4px',
            fontSize: '11px',
            fontFamily: "'Space Mono', 'Courier New', monospace",
            color: '#44403C',
            borderBottom: '1.5px solid #E7E5E4',
            paddingBottom: '10px',
          }}
        >
          <strong>FROM:</strong> <span>DR. MICHAEL J. BURRY (FOUNDER & CHIEF INVESTMENT OFFICER)</span>
          <strong>DATE:</strong> <span>SEPTEMBER 2026 // REF: TECH VALUATION DISPROPORTION</span>
          <strong>SUBJECT:</strong> <span>THE EXISTENTIAL THREAT VALUATION NARRATIVE</span>
        </div>

        {/* Verbatim Quote with Animated Yellow Felt-Tip Highlighter Sweep */}
        <div
          style={{
            fontFamily: "'Georgia', 'Playfair Display', serif",
            fontSize: '27px',
            lineHeight: 1.4,
            color: '#0A131F',
            fontWeight: 700,
            padding: '8px 0',
            position: 'relative',
          }}
        >
          &ldquo;The AI apocalypse narrative is{' '}
          <span style={{ position: 'relative', display: 'inline-block' }}>
            <span style={{ position: 'relative', zIndex: 2, color: '#0A131F' }}>
              self-serving hype and puffery
            </span>
            {/* Luminous Organic Yellow Felt-Tip Highlighter Sweep */}
            <span
              style={{
                position: 'absolute',
                left: -4,
                bottom: 2,
                top: 2,
                width: `${highlightWidth}%`,
                backgroundColor: '#FDE047',
                opacity: 0.85,
                borderRadius: '3px',
                zIndex: 1,
              }}
            />
          </span>{' '}
          designed to inflate valuations ahead of liquidity events.&rdquo;

          {/* Stamped Red Declassified Advisory Stamp */}
          <div
            style={{
              position: 'absolute',
              right: -10,
              bottom: -6,
              transform: `scale(${stampScale}) rotate(-8deg)`,
              opacity: stampOpacity,
              border: '2.5px solid #DC2626',
              color: '#DC2626',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              padding: '4px 10px',
              fontFamily: "'Space Mono', monospace",
              fontSize: '10px',
              fontWeight: 900,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              boxShadow: '0 0 15px rgba(220, 38, 38, 0.3)',
            }}
          >
            INVESTOR ADVISORY: OVERVALUED
          </div>
        </div>

        {/* Footer Dossier Note */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px dashed #D6D3D1',
            paddingTop: '8px',
            fontSize: '11px',
            fontFamily: "'Space Mono', 'Courier New', monospace",
            color: '#78716C',
          }}
        >
          <span>Track Record: Predicted & Shorted 2008 Subprime Mortgage Collapse</span>
          <span>Position: Short Mega-Cap AI Infrastructure CapEx</span>
        </div>
      </div>
    </div>
  );
};
