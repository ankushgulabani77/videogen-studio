import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, Video, interpolate, staticFile, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { FrontierEditorialChyron } from '../components/FrontierEditorialChyron';

export const SCENE_7_DURATION = 1752; // 58.4s

export const Scene7_PhysicalVerdict: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Outro Card Spring Entry
  const outroAnim = spring({
    frame: frame - 1572,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: Unseen Ledger Resolution BGM + Voiceover
          ───────────────────────────────────────────────────────────── */}
      <Audio
        src={staticFile('robotics_war/audio/music_unseen_ledger.mp3')}
        volume={(f) =>
          interpolate(f, [0, 30, 1572, 1720, 1752], [0.04, 0.04, 0.06, 0.06, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      <Sequence from={30} durationInFrames={1572}>
        <Audio src={staticFile('robotics_war/audio/vo_act7.mp3')} volume={1.0} />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 1 (0 -> 600f / 20s): Boston Dynamics Electric Atlas
          Kinetic agility, rising from prone position on concrete floor
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/boston_dynamics_all_new_atlas.mp4')}
          startFrom={0}
          endAt={600}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE HISTORICAL CONVERGENCE"
          headline="70 YEARS OF ROBOTICS DREAMS: FROM PROGRAMMED CAGES TO PHYSICAL MINDS"
          sourceTag="PHYSICAL AI PARADIGM SHIFT"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 2 (600 -> 1200f / 20s): Tesla Optimus 22-DoF Hand
          Dexterous actuation and individual tendon-driven control (starts at 6s to ensure clean frame)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={600} durationInFrames={600}>
        <Video
          src={staticFile('robotics_war/assets/footage/tesla_optimus_22dof_hand_demo.mp4')}
          startFrom={180}
          endAt={780}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="THE PHYSICAL SOVEREIGNTY"
          headline="WHOEVER CONTROLS THE PHYSICAL OS CONTROLS GLOBAL INDUSTRIAL OUTPUT"
          sourceTag="FOUNDATION ROBOTICS ANALYSIS"
          delay={30}
          duration={210}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 3 (1200 -> 1572f / 12.4s): Figure 02 Precision Assembly
          High-frequency tactile precision in industrial automation (Authentic 2024/2026 Era)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1200} durationInFrames={372}>
        <Video
          src={staticFile('robotics_war/assets/footage/figure02_precision_manipulation.mp4')}
          startFrom={600}
          endAt={972}
          muted
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <FrontierEditorialChyron
          category="DREAMS UNTOLD VERDICT"
          headline="THE AGE OF CODE ON A GLASS SCREEN IS OVER. PHYSICAL INTELLIGENCE HAS BEGUN."
          sourceTag="SEPTEMBER 2026 INVESTIGATION"
          delay={20}
          duration={180}
          accentColor="#B91C1C"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          VISUAL CUT 4 (1572 -> 1752f / 6s): Dreams Untold Signature End Screen
          Branded closing mark + Subscribe CTA + Mandatory Editorial Credits
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1572} durationInFrames={180}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#070C16',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 24,
            opacity: interpolate(outroAnim, [0, 1], [0, 1]),
            transform: `scale(${interpolate(outroAnim, [0, 1], [0.96, 1])})`,
          }}
        >
          {/* Channel Emblem with Official Glowing Logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '12px 30px',
              borderRadius: 36,
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid #FF6B4A',
                boxShadow: '0 0 20px rgba(255, 107, 74, 0.85)',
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
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: '0.18em',
                color: '#FFFFFF',
              }}
            >
              DREAMS UNTOLD
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 52,
              fontWeight: 700,
              color: '#FAF7F0',
              margin: 0,
              textAlign: 'center',
              letterSpacing: '-0.02em',
            }}
          >
            The Physical AI War
          </h2>

          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 15,
              color: '#94A3B8',
              letterSpacing: '0.12em',
            }}
          >
            TESLA OPTIMUS · GOOGLE DEEPMIND · BOSTON DYNAMICS · FIGURE
          </div>

          {/* Action Pill */}
          <div
            style={{
              marginTop: 12,
              padding: '14px 34px',
              borderRadius: 24,
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: '0.08em',
              boxShadow: '0 8px 30px rgba(255, 107, 74, 0.45)',
            }}
          >
            SUBSCRIBE FOR INVESTIGATIVE DOCUMENTARIES
          </div>

          {/* Mandatory YouTube Fair Use Footage Credits (Strict Safe Zone Compliant) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180, // strictly >160px safe zone
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.55)',
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              letterSpacing: '0.06em',
              lineHeight: 1.6,
            }}
          >
            FOOTAGE CREDITS: GOOGLE DEEPMIND · BLOOMBERG TECH · BOSTON DYNAMICS · TESLA · BMW GROUP · FIGURE
            <br />
            UNDER EDITORIAL COMMENTARY AND FAIR USE (17 U.S.C. § 107). ORIGINAL SCORE BY DREAMS UNTOLD.
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
