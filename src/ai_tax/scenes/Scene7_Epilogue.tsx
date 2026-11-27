import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  Img,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';

export const SCENE_7_DURATION = 2000;

export const Scene7_Epilogue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // End card animation spring
  const endCardSpring = spring({
    frame: frame - 1500,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: VO ACT 7 + VO OUTRO + CINEMATIC CLIMAX
          vo_act7.mp3: 1137 frames (0 -> 1137)
          vo_outro.mp3: 683 frames (1137 -> 1820)
          Musical Crescendo: 0 -> 2000
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={1137}>
        <Audio src={staticFile('ai_tax/audio/vo_act7.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={1137} durationInFrames={683}>
        <Audio src={staticFile('ai_tax/audio/vo_outro.mp3')} volume={1.0} />
      </Sequence>

      <Audio src={staticFile('ai_tax/audio/music_calculated_risk.mp3')} volume={0.22} />

      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: THE REVERSED TECH REVOLUTION (0 -> 600 frames)
          VO: "Every previous tech revolution — from the personal computer to the smartphone — delivered immediate consumer abundance..."
          100% Real 1080p Video Footage (Zero repeated cuts, zero old iPhone 13)
          ───────────────────────────────────────────────────────────── */}
      {/* 0 -> 300: Real Consumer Electronics Retail Floor - Personal Computers & Laptops */}
      <Sequence from={0} durationInFrames={300}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/retail_tech_store_hardware.mp4')}
            startFrom={0}
            endAt={300}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={40} durationInFrames={180}>
          <KineticWordPunch
            word="REVERSE REVOLUTION"
            color="#FAF7F0"
            subtext="PREVIOUS TECH MADE COMPUTE CHEAPER · GENERATIVE AI IS INFLATING IT"
            transparentBg={true}
            fontSize={105}
            duration={180}
          />
        </Sequence>
      </Sequence>

      {/* 300 -> 600: Real Modern Smartphone Retail Tables & Hardware Inversion */}
      <Sequence from={300} durationInFrames={300}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/reuters_apple_store_tables.mp4')}
            startFrom={60}
            endAt={360}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={30} durationInFrames={250}>
          <EditorialChyron
            lines={[
              'The Hardware Abundance Paradigm Inverted',
              'Retail consumers forced to subsidize hyperscale cloud land-grab',
            ]}
            accentColor="#FF6B4A"
            exitAtFrame={230}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2 & 3: THE VERDICT & CITATION DOSSIER (600 -> 1500 frames | 900 frames)
          VO: "The memory chip market has always been cyclical... But the billions of dollars you've already paid are booked into profits."
          100% Real 1080p Video Footage
          ───────────────────────────────────────────────────────────── */}
      {/* 600 -> 2000: Datacenter Aerial Clean (drift continues through outro end card) */}
      <Sequence from={600} durationInFrames={1400}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/datacenter_aerial_clean.mp4')}
            startFrom={0}
            endAt={1400}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={50} durationInFrames={220}>
          <KineticWordPunch
            word="THE AI TAX"
            color="#DC2626"
            subtext="YOU PAID FOR THE AI REVOLUTION. NOBODY ASKED IF YOU WANTED TO."
            transparentBg={true}
            fontSize={110}
            duration={220}
          />
        </Sequence>

        {/* 537 -> 900: Darkened vignette backing the citation dossier */}
        <Sequence from={537} durationInFrames={363}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(7, 12, 22, 0.70)',
              backdropFilter: 'blur(6px)',
            }}
          />

          {/* Evidence Dossier & Regulatory Citations Box */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 80px',
              zIndex: 45,
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: 980,
                backgroundColor: 'rgba(18, 22, 32, 0.92)',
                backdropFilter: 'blur(30px)',
                borderRadius: 16,
                border: '1.5px solid rgba(255, 255, 255, 0.20)',
                borderLeft: '6px solid #D97706',
                boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
                padding: '28px 36px',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: '1.5px solid rgba(255, 255, 255, 0.14)',
                  paddingBottom: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: '#D97706',
                      boxShadow: '0 0 10px #D97706',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: '2px',
                      color: '#FAF7F0',
                      textTransform: 'uppercase',
                    }}
                  >
                    INVESTIGATIVE DOSSIER & REGULATORY CITATIONS
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    color: 'rgba(255, 255, 255, 0.6)',
                    letterSpacing: '1px',
                  }}
                >
                  DOCUMENTARY RECORD
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 13,
                    color: '#FAF7F0',
                    lineHeight: 1.5,
                    display: 'flex',
                    gap: 12,
                  }}
                >
                  <span style={{ color: '#D97706', fontWeight: 700 }}>[1]</span>
                  <span>
                    <strong>U.S. SEC Form 10-K & 10-Q Filings</strong> &mdash; NVIDIA, Microsoft, Alphabet, Meta (2024–2026 Capex Reallocations)
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 13,
                    color: '#FAF7F0',
                    lineHeight: 1.5,
                    display: 'flex',
                    gap: 12,
                  }}
                >
                  <span style={{ color: '#DC2626', fontWeight: 700 }}>[2]</span>
                  <span>
                    <strong>U.S. District Court (N.D. Cal.)</strong> &mdash; Memory Chip Cartel & Sherman Antitrust Act § 1 Litigation Docket
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 13,
                    color: '#FAF7F0',
                    lineHeight: 1.5,
                    display: 'flex',
                    gap: 12,
                  }}
                >
                  <span style={{ color: '#00A3E0', fontWeight: 700 }}>[3]</span>
                  <span>
                    <strong>Federal Energy Regulatory Commission (FERC)</strong> &mdash; AI Datacenter Interconnection & Rate-Payer Tariff Audits
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 13,
                    color: '#FAF7F0',
                    lineHeight: 1.5,
                    display: 'flex',
                    gap: 12,
                  }}
                >
                  <span style={{ color: '#10B981', fontWeight: 700 }}>[4]</span>
                  <span>
                    <strong>State of New York Executive Chamber</strong> &mdash; Executive Order on Statewide Hyperscale Permitting Moratorium
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 4: OUTRO & DREAMS UNTOLD BRANDED END SCREEN (1500 -> 2000 frames)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1500} durationInFrames={500}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(7, 12, 22, 0.88)',
            backdropFilter: 'blur(30px)',
            opacity: interpolate(endCardSpring, [0, 1], [0, 1]),
          }}
        />

        {/* Central Branded End Screen UI */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: interpolate(endCardSpring, [0, 1], [0, 1]),
            transform: `scale(${interpolate(endCardSpring, [0, 1], [0.94, 1.0])})`,
          }}
        >
          {/* Channel Mark & Tag with Official Dreams Untold Logo */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              marginBottom: 20,
            }}
          >
            {/* Official Channel Watermark with Glowing Brain-Reel & Orange Brand Typography */}
            <Img
              src={staticFile('images/channel_watermark_tight.png')}
              style={{
                height: 120,
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 8px 32px rgba(255, 107, 74, 0.75))',
              }}
            />
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 22,
              fontStyle: 'italic',
              color: '#FAF7F0',
              marginBottom: 40,
              textShadow: '0 2px 8px rgba(0,0,0,0.7)',
            }}
          >
            Investigative Documentaries on the Hidden Systems Shaping the World
          </div>

          {/* White & Peach Liquid Glass Subscribe Button (Safe Zone: well above bottom 180px) */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.22)',
              backdropFilter: 'blur(30px) saturate(190%)',
              WebkitBackdropFilter: 'blur(30px) saturate(190%)',
              borderRadius: 36,
              border: '1.5px solid rgba(255, 255, 255, 0.65)',
              borderLeft: '6px solid #FF6B4A',
              padding: '16px 44px 16px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: '0 12px 40px rgba(255, 107, 74, 0.35)',
              cursor: 'pointer',
            }}
          >
            {/* Official Glowing Brain-Reel Emblem */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid #FF6B4A',
                boxShadow: '0 0 16px rgba(255, 107, 74, 0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#000000',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('images/channel_logo.png')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="#FF6B4A"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 20,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                textShadow: '0 2px 8px rgba(0,0,0,0.8)',
              }}
            >
              SUBSCRIBE · DREAMS UNTOLD
            </span>
          </div>

          {/* Legal / Data Citation Note */}
          <div
            style={{
              marginTop: 35,
              fontFamily: 'Space Mono, monospace',
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.65)',
              letterSpacing: '0.04em',
            }}
          >
            COURT FILINGS · EARNINGS TRANSCRIPTS · REGULATORY AUDITS LISTED IN DESCRIPTION
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
