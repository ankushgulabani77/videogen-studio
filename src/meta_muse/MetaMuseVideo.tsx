import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  Video,
  spring,
  useVideoConfig,
} from 'remotion';
import { EditorialChyron } from './components/EditorialChyron';
import { LeaderLineCallout } from './components/LeaderLineCallout';
import { DocumentHighlighter } from './components/DocumentHighlighter';
import { KineticWordPunch } from './components/KineticWordPunch';
import { MetaMuseSoundtrack } from './components/MetaMuseSoundtrack';

// ─────────────────────────────────────────────
// DESIGN TOKENS (Dreams Untold Standard)
// ─────────────────────────────────────────────
const CORAL = '#FF6B4A';
const WHITE = '#FFFFFF';
const NAVY = '#060C1A';
const TEXT_SHADOW = '0 2px 10px rgba(0,0,0,0.85)';

// ─────────────────────────────────────────────
// EXACT FRAME LAYOUT (100% Visual-Audio Synchronized)
// ─────────────────────────────────────────────
// Act 1: Introducing Muse (muse_act1_intro)            : 1898 frames (63.3s)
// Act 2: App Walkthrough (muse_act2_walkthrough)       : 1935 frames (64.5s)
// Act 3: Bridge to Team Statement (muse_act3_bridge)   :  119 frames ( 4.0s)
// Unmuted 1: Alex Cornell Meta Statement (clean)      :  260 frames ( 8.7s)
// Act 4: Browser Execution (Form + Swarm)              : 1544 frames (51.5s)
// Act 5: Feed & Goals Tab (Feed + Goals UI)           : 1257 frames (41.9s)
// Unmuted 2: Matthew Bloxham Bloomberg (clean)        :  482 frames (16.1s)
// Act 6: 1-Click Shopping (Uniqlo + CNBC)             : 1413 frames (47.1s)
// Act 7: Unattended Risk (Blog Post + Datacenter)     :  953 frames (31.8s)
// Unmuted 3: Mark Zuckerberg Statement (clean)        :  495 frames (16.5s)
// Act 8: Privacy & Hallucinations (Emergency + VM)    :  642 frames (21.4s)
// Act 9: Verdict & The End of Browsing (Key Art)      :  755 frames (25.2s)
// Outro: Channel Endmark                              :   90 frames ( 3.0s)
// TOTAL                                               : 11843 frames (6m 34.8s)
// ─────────────────────────────────────────────

export const A1_FROM = 0;
export const A1_DUR = 1898;

export const A2_FROM = A1_FROM + A1_DUR; // 1898
export const A2_DUR = 1935;

export const A3_FROM = A2_FROM + A2_DUR; // 3833
export const A3_DUR = 119;

export const UNMUTE1_FROM = A3_FROM + A3_DUR; // 3952
export const UNMUTE1_DUR = 260;

export const A4_FROM = UNMUTE1_FROM + UNMUTE1_DUR; // 4212
export const A4_DUR = 1544;

export const A5_FROM = A4_FROM + A4_DUR; // 5756
export const A5_DUR = 1257;

export const UNMUTE2_FROM = A5_FROM + A5_DUR; // 7013
export const UNMUTE2_DUR = 482;

export const A6_FROM = UNMUTE2_FROM + UNMUTE2_DUR; // 7495
export const A6_DUR = 1413;

export const A7_FROM = A6_FROM + A6_DUR; // 8908
export const A7_DUR = 953;

export const UNMUTE3_FROM = A7_FROM + A7_DUR; // 9861
export const UNMUTE3_DUR = 495;

export const A8_FROM = UNMUTE3_FROM + UNMUTE3_DUR; // 10356
export const A8_DUR = 642;

export const A9_FROM = A8_FROM + A8_DUR; // 10998
export const A9_DUR = 1219;

export const OUTRO_FROM = A9_FROM + A9_DUR; // 12217
export const OUTRO_DUR = 350;

export const TOTAL_DOCUMENTARY_FRAMES = OUTRO_FROM + OUTRO_DUR; // 12567

// ─────────────────────────────────────────────
// REUSABLE VISUAL COMPONENTS
// ─────────────────────────────────────────────

/**
 * Bulletproof Cinematic Footage Component
 * - Camera drift eliminates static frames
 * - Supports custom objectFit
 */
const Footage: React.FC<{
  src: string;
  volume?: number;
  dim?: number;
  startFrom?: number;
  objectFit?: 'cover' | 'contain';
  durationInFrames?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({
  src,
  volume = 0,
  dim = 0.1,
  startFrom = 0,
  objectFit = 'cover',
  durationInFrames,
  fadeInFrames = 10,
  fadeOutFrames = 15,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 450], [1.00, 1.05], { extrapolateRight: 'clamp' });
  const isMuted = volume === 0;

  let effectiveVolume = volume;
  if (volume > 0 && durationInFrames) {
    effectiveVolume = interpolate(
      frame,
      [0, fadeInFrames, durationInFrames - fadeOutFrames, durationInFrames],
      [0, volume, volume, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: NAVY }}>
      <Video
        src={staticFile(src)}
        volume={effectiveVolume}
        muted={isMuted}
        startFrom={startFrom}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          transform: `scale(${scale})`,
        }}
      />
      {dim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(6, 12, 26, ${dim})` }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * High-Resolution Archival / Product UI Exhibit
 * - Smooth Ken Burns push
 */
const ArchivalExhibit: React.FC<{
  src: string;
  durationInFrames: number;
  dim?: number;
  scaleStart?: number;
  scaleEnd?: number;
}> = ({ src, durationInFrames, dim = 0.05, scaleStart = 1.0, scaleEnd = 1.06 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [scaleStart, scaleEnd], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: NAVY }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          transform: `scale(${scale})`,
        }}
      />
      {dim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(6, 12, 26, ${dim})` }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * Authentic Recording Unmuted Speech Badge
 * - White & Peach Liquid Glass design
 * - Configurable bottom margin to clear broadcast chyrons
 * - Smooth ease-in and ease-out
 */
const UnmutedBadge: React.FC<{
  speaker: string;
  source: string;
  subtitle: string;
  bottom?: number;
  duration?: number;
}> = ({ speaker, source, subtitle, bottom = 180, duration }) => {
  const frame = useCurrentFrame();
  const enterOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = duration
    ? interpolate(frame, [duration - 15, duration], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const opacity = enterOpacity * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: 80,
        right: 80,
        maxWidth: 860,
        padding: '20px 28px',
        backgroundColor: 'rgba(255, 255, 255, 0.16)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.45)',
        borderLeft: `6px solid ${CORAL}`,
        borderRadius: '16px',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.5)',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        zIndex: 60,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: CORAL,
            boxShadow: `0 0 10px ${CORAL}`,
          }}
        />
        <span
          style={{
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: 800,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            backgroundColor: CORAL,
            padding: '3px 8px',
            borderRadius: '4px',
          }}
        >
          AUTHENTIC RECORDING · UNMUTED SPEECH
        </span>
        <span style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px' }}>|</span>
        <span style={{ color: WHITE, fontSize: '14px', fontWeight: 700 }}>
          {speaker} ({source})
        </span>
      </div>

      <div
        style={{
          color: WHITE,
          fontSize: '21px',
          fontWeight: 600,
          lineHeight: '1.38',
          fontStyle: 'italic',
          textShadow: TEXT_SHADOW,
        }}
      >
        "{subtitle}"
      </div>
    </div>
  );
};

/**
 * Mid-Video Subscribe Reminder
 * Matches BlackRock & Stargate style exactly:
 * — Frosted glass pill, coral left border
 * — Channel logo circle with coral glow
 * — "Dreams Untold" + subtitle
 * — CORAL Subscribe button that clicks → Subscribed + bell wobble
 * — Slides in from left, holds, slides out
 */
const SubscribeBump: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideX = interpolate(frame, [0, 20, duration - 20, duration], [-80, 0, 0, -80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(frame, [0, 16, duration - 20, duration - 4], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isSubscribed = frame >= 72;
  const clickSpring = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 12, stiffness: 220 },
  });
  const buttonScale = frame >= 68 && frame < 82 ? interpolate(clickSpring, [0, 0.5, 1], [1.0, 0.90, 1.0]) : 1.0;
  const bellWobble = isSubscribed
    ? Math.sin((frame - 72) * 0.8) * Math.max(0, 1 - (frame - 72) / 25) * 16
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 220,
        left: 52,
        zIndex: 90,
        opacity,
        transform: `translateX(${slideX}px)`,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '14px 32px 14px 18px',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(32px) saturate(200%)',
          WebkitBackdropFilter: 'blur(32px) saturate(200%)',
          border: '2px solid rgba(255, 255, 255, 0.65)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 999,
          boxShadow: 'none',
        }}
      >
        {/* Channel Logo */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `3px solid ${CORAL}`,
            boxShadow: '0 0 18px rgba(255, 107, 74, 0.65)',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000000',
          }}
        >
          <Img
            src={staticFile('images/channel_logo.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Channel Info */}
        <div style={{ display: 'flex', flexDirection: 'column', marginRight: 10 }}>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 22,
              color: WHITE,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
            }}
          >
            Dreams Untold
          </div>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 700,
              fontSize: 17,
              color: '#E2E8F0',
              letterSpacing: '0.01em',
              marginTop: 3,
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
            }}
          >
            Support Deep-Dive Investigations
          </div>
        </div>

        {/* Animated Subscribe Button */}
        <div
          style={{
            transform: `scale(${buttonScale})`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: isSubscribed ? '12px 26px' : '13px 30px',
            backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.25)' : CORAL,
            border: isSubscribed ? '2px solid rgba(255, 255, 255, 0.65)' : '2px solid rgba(255, 255, 255, 0.80)',
            borderRadius: 999,
            cursor: 'pointer',
            boxShadow: isSubscribed ? 'none' : '0 4px 20px rgba(255, 107, 74, 0.50)',
          }}
        >
          {isSubscribed ? (
            <>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 19, color: WHITE, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Subscribed
              </span>
              <svg
                width="22" height="22" viewBox="0 0 24 24" fill={CORAL} stroke="#FFFFFF" strokeWidth="1.5"
                style={{ transform: `rotate(${bellWobble}deg)`, transformOrigin: 'top center', marginLeft: 2 }}
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </>
          ) : (
            <>
              <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 19, color: WHITE, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Subscribe
              </span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// COMPOSITION COMPONENT
// ─────────────────────────────────────────────

export const MetaMuseVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {/* ─────────────────────────────────────────────
          MASTER SOUNDTRACK — 3-part crossfading score
          Part 1 (0:00–2:50): Hook + Intro + Walkthrough
          Part 2 (2:47–4:46): Browser + Shopping + Risk  (90-frame crossfade overlap)
          Part 3 (4:43–end):  Privacy + Verdict + Outro  (90-frame crossfade overlap)
          Full speech ducking to 0.08 at all 3 unmuted moments.
          Outro swell to 0.42 at endcard.
          ───────────────────────────────────────────── */}
      <MetaMuseSoundtrack />

      {/* ─────────────────────────────────────────────
          ACT 1: INTRODUCING MUSE (0 - 1898 frames / 63.3s)
          Footage: muse_act1_intro.mp4 (phone UI demo)
          VO: synced_act1_intro.mp3
          Cards: EditorialChyron docked left/right with 110px+ buffer from centered phone
          ───────────────────────────────────────────── */}
      <Sequence from={A1_FROM} durationInFrames={A1_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act1_intro.mp3')}
          volume={1.0}
        />
        <Footage
          src="meta_muse/assets/footage/muse_act1_intro.mp4"
          startFrom={0}
        />

        {/* 0 - 360: Official Launch Intro (Left Dock) */}
        <Sequence from={0} durationInFrames={360}>
          <EditorialChyron
            category="The Debut"
            headline="Introducing Meta Muse: Autonomous Action"
            sourceTag="META LAUNCH // SEP 2026"
            delay={10}
            duration={220}
            align="left"
          />
        </Sequence>

        {/* 540 - 950: School Supply List Extraction (Right Dock) */}
        <Sequence from={540} durationInFrames={410}>
          <EditorialChyron
            category="Proactive Parsing"
            headline="First-Grade Supply List Checklist"
            sourceTag="EMAIL INBOX SYNC"
            delay={15}
            duration={240}
            align="right"
          />
        </Sequence>

        {/* 1100 - 1500: 10k Run Suggestion (Right Dock) */}
        <Sequence from={1100} durationInFrames={400}>
          <EditorialChyron
            category="Daily Routine"
            headline="Local 10k Run Race Registration"
            sourceTag="HEALTH & CALENDAR"
            delay={15}
            duration={240}
            align="right"
          />
        </Sequence>

        {/* 1500 - 1650: Meta AI Website Hero Image — 5s flash only, then back to footage */}
        <Sequence from={1500} durationInFrames={150}>
          <ArchivalExhibit
            src="meta_muse/assets/images/meta_ai_assistant_hero.webp"
            durationInFrames={150}
            scaleStart={1.0}
            scaleEnd={1.04}
            dim={0.05}
          />
          <EditorialChyron
            category="meta.ai — Official Product Page"
            headline="Muse: Your Personal AI for Every Moment"
            sourceTag="AI.META.COM LIVE"
            delay={15}
            duration={240}
            align="right"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 2: LIVE APP WALKTHROUGH & TASK LOG (1898 - 3833 frames / 64.5s)
          Footage: muse_act2_walkthrough.mp4 (100% phone UI demo)
          VO: synced_act2_walkthrough.mp3
          Fix for frame_3400: EditorialChyron align="right" + LeaderLineCallout in clear negative space
          ───────────────────────────────────────────── */}
      <Sequence from={A2_FROM} durationInFrames={A2_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act2_walkthrough.mp3')}
          volume={1.0}
        />
        <Footage
          src="meta_muse/assets/footage/muse_act2_walkthrough.mp4"
          startFrom={0}
        />

        {/* ── TALKING HEAD COVERS ──────────────────────────────────────────
            muse_act2_walkthrough.mp4 alternates between Alex Cornell talking
            to camera (no audio in our transcoded file) and pure phone UI.
            We overlay phone-UI footage on top during his talking segments
            so viewers never see silent lip-flap.

            Talking segments in source:
              0–270 frames  (0–9s)   → opening to-camera intro
              840–1200 frames (28–40s) → mid-video to-camera explanation
              1650–1935 frames (55–64s) → closing to-camera remarks
        ────────────────────────────────────────────────────────────── */}

        {/* COVER 1: 0-270 (0-9s) — Replace opening talking head */}
        <Sequence from={0} durationInFrames={270}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_feed_scroll.mp4"
            startFrom={0}
          />
        </Sequence>

        {/* COVER 2: 840-1200 (28-40s) — Replace mid talking head (the 1:35 problem) */}
        <Sequence from={840} durationInFrames={360}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_goals_scroll.mp4"
            startFrom={0}
          />
        </Sequence>

        {/* COVER 3: 1650-1935 (55-64s) — Replace closing talking head */}
        <Sequence from={1650} durationInFrames={285}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_goals_overview.mp4"
            startFrom={0}
          />
        </Sequence>

        {/* 0 - 450: Alex Cornell Intro card (Left Dock) */}
        <Sequence from={0} durationInFrames={450}>
          <EditorialChyron
            category="Product Architecture"
            headline="Live Mobile Interface: No Engagement Traps"
            sourceTag="META UI DESIGN"
            delay={10}
            duration={220}
            align="left"
          />
        </Sequence>

        {/* 600 - 1150: Golf Analytics & IMAX Seats (Right Dock) */}
        <Sequence from={600} durationInFrames={550}>
          <EditorialChyron
            category="Personal Assistant"
            headline="Golf Hazards & IMAX Ticket Booking"
            sourceTag="AUTONOMOUS ACTIONS"
            delay={15}
            duration={240}
            align="right"
          />
        </Sequence>

        {/* 1250 - 1935: The Wednesday Task Log & Autonomous Alerts */}
        <Sequence from={1250} durationInFrames={685}>
          {/* 1. Customs & Carrier Email */}
          <LeaderLineCallout
            startX={1150}
            startY={490}
            elbowX={1280}
            elbowY={440}
            endX={1560}
            tag="// TASK LOG"
            headline="Carrier Email & Customs"
            subtext="Organized shipping documents and emailed carrier autonomously"
            delay={15}
            duration={240}
          />
          {/* 2. Action Permissions Modal */}
          <LeaderLineCallout
            startX={1150}
            startY={590}
            elbowX={1280}
            elbowY={540}
            endX={1560}
            tag="// HUMAN APPROVAL"
            headline="Action Confirmation Modal"
            subtext="Prompts user approval before sending emails or spending money"
            delay={270}
            duration={120}
          />
          {/* 3. Personalized Feed */}
          <LeaderLineCallout
            startX={1150}
            startY={650}
            elbowX={1280}
            elbowY={600}
            endX={1560}
            tag="// PERSONALIZED FEED"
            headline="AI-Curated Daily Brief"
            subtext="Summarizes tournament highlights and family trip ideas proactively"
            delay={410}
            duration={260}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 3: BRIDGE TO TEAM STATEMENT (3833 - 3952 frames / 4.0s)
          Footage: muse_act3_bridge.mp4 (Logo & UI Intro)
          VO: synced_act3_browser.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A3_FROM} durationInFrames={A3_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act3_browser.mp3')}
          volume={1.0}
        />
        <Footage
          src="meta_muse/assets/footage/muse_act3_bridge.mp4"
          startFrom={0}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          UNMUTED MOMENT 1: ALEX CORNELL STATEMENT (3952 - 4212 frames / 8.7s)
          Footage: unmuted_alex_cornell_clean.mp4 (volume 1.0, music ducked to 0.08)
          Clean speech: "Hey, my name is Alex and I'm very excited to give you a quick walkthrough of our new app Muse, your personal agent who's always working for you."
          ───────────────────────────────────────────── */}
      <Sequence from={UNMUTE1_FROM} durationInFrames={UNMUTE1_DUR}>
        <Footage
          src="meta_muse/assets/footage/unmuted_alex_cornell_clean.mp4"
          volume={1.0}
          durationInFrames={UNMUTE1_DUR}
          startFrom={0}
        />
        <UnmutedBadge
          speaker="Alex Cornell"
          source="Meta Product Design"
          subtitle="Hey, my name is Alex and I'm very excited to give you a quick walkthrough of our new app Muse, your personal agent who's always working for you."
          duration={UNMUTE1_DUR}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 4: BROWSER EXECUTION & SUBAGENTS (4201 - 5745 frames / 51.5s)
          Eliminating 25s static hold:
          0 - 240   : Live messaging prompt (muse_act4_prompt.mp4)
          240 - 520 : Live form autofill recording (muse_act4_form_autofill.mp4) + LeaderLineCallout
          520 - 800 : Cloud VM datacenter server corridors (meta_server_corridors_bloomberg.mp4)
          800 - 1544: tool_finder_muse.mp4 @ 66s (Confidential VMs & Agent Swarm)
          VO: synced_act4_browser_exec.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A4_FROM} durationInFrames={A4_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act4_browser_exec.mp3')}
          volume={1.0}
        />

        {/* 0 - 240: Live Messaging Prompt */}
        <Sequence from={0} durationInFrames={240}>
          <Footage
            src="meta_muse/assets/footage/muse_act4_prompt.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Agent Interface"
            headline="Conversational Task Initiation"
            sourceTag="HEADLESS RUNTIME"
            delay={10}
            duration={180}
            align="left"
          />
        </Sequence>

        {/* 240 - 520: Live Form Autofill with LeaderLine */}
        <Sequence from={240} durationInFrames={280}>
          <ArchivalExhibit
            src="meta_muse/assets/images/muse_browser_execution_ui.jpg"
            durationInFrames={280}
            scaleStart={1.0}
            scaleEnd={1.04}
          />
          <LeaderLineCallout
            startX={750}
            startY={800}
            elbowX={1000}
            elbowY={730}
            endX={1200}
            tag="// CLOUD RUNTIME"
            headline="Take Control of the Browser"
            subtext="Headless VM fills race registration; user override always active"
            delay={15}
            duration={220}
          />
        </Sequence>

        {/* 520 - 800: CNBC Broadcast: Meta Unveils New AI Model (Zero Humans) */}
        <Sequence from={520} durationInFrames={280}>
          <Footage
            src="meta_muse/assets/footage/cnbc_muse_spark_broadcast.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Broadcast Analysis"
            headline="Meta Unveils Muse Spark: Live Broadcast Demo"
            sourceTag="CNBC NEWS ALERT"
            delay={10}
            duration={220}
            align="left"
          />
        </Sequence>

        {/* 800 - 1340: School Supply List & Inbox Parsing (18s / 540 frames, Zero Humans) */}
        <Sequence from={800} durationInFrames={540}>
          <Footage
            src="meta_muse/assets/footage/muse_act4_school_shopping_ui.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Autonomous Execution"
            headline="Inbox to Shopping List in Seconds"
            sourceTag="END-TO-END WORKFLOW"
            delay={15}
            duration={240}
            align="left"
          />
        </Sequence>

        {/* 1340 - 1544: Muse Chess Analytics — sports coaching, personalized stats (muse_launch_meta.mp4 @ 40s)
            Shows: Blitz Session 5-3 · Rating 1718 · Four Knights strongest · unique daily-life coaching angle */}
        <Sequence from={1340} durationInFrames={204}>
          <Footage
            src="meta_muse/assets/footage/muse_launch_meta.mp4"
            startFrom={1200}
          />
          <EditorialChyron
            category="Personal Coaching"
            headline="Muse Knows Your Patterns Before You Do"
            sourceTag="AUTONOMOUS SPORTS ANALYSIS"
            delay={10}
            duration={180}
            align="right"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 5: INVERTING THE FEED & MULTI-MONTH GOALS (5756 - 7013 frames / 41.9s)
          Zero static holds — 100% interactive live UI cuts:
          0 - 300   : Live Feed tab video scroll (muse_act5_feed_scroll.mp4)
          300 - 460 : Alex Cornell Custom Rules Prompt (muse_act5_prompt_rules.mp4) + EditorialChyron
          460 - 620 : Resulting Calm Briefing Feed (muse_act5_calm_briefing.mp4) + LeaderLineCallout
          620 - 800 : Live Goals tab video scroll (muse_act5_goals_scroll.mp4) + EditorialChyron
          800 - 1010: Multi-Horizon Goals Overview (muse_act5_goals_overview.mp4) + EditorialChyron
          1010 - 1257: Mav's College Move-In Checklist (muse_act5_college_movein.mp4) + LeaderLineCallout
          VO: synced_act5_feed_and_goals.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A5_FROM} durationInFrames={A5_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act5_feed_and_goals.mp3')}
          volume={1.0}
        />

        {/* 0 - 300: Live Feed Tab Video Scroll */}
        <Sequence from={0} durationInFrames={300}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_feed_scroll.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Inverting the Feed"
            headline="The Anti-Addiction Architecture"
            sourceTag="ZERO FOR-YOU ALGORITHM"
            delay={10}
            duration={220}
            align="left"
          />
        </Sequence>

        {/* 300 - 460: Alex Cornell Custom Rules Prompt Video */}
        <Sequence from={300} durationInFrames={160}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_prompt_rules.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="User-Defined Rules"
            headline="Finance in Morning · Golf in Afternoon"
            sourceTag="ALEX CORNELL FEED PROMPT"
            delay={10}
            duration={130}
            align="right"
          />
        </Sequence>

        {/* 460 - 620: Resulting Calm Briefing Feed */}
        <Sequence from={460} durationInFrames={160}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_calm_briefing.mp4"
            startFrom={0}
          />
          <LeaderLineCallout
            startX={1080}
            startY={420}
            elbowX={1280}
            elbowY={370}
            endX={1560}
            tag="// RESULTING FEED"
            headline="Calm 2-Minute Briefing"
            subtext="Strips algorithmic rage-bait, ads, and engagement loops"
            delay={15}
            duration={130}
          />
        </Sequence>

        {/* 620 - 800: Live Goals Tab Video Scroll */}
        <Sequence from={620} durationInFrames={180}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_goals_scroll.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Persistent Memory"
            headline="Tracking 6-Month Life Milestones"
            sourceTag="GOALS TAB OVERVIEW"
            delay={10}
            duration={150}
            align="left"
          />
        </Sequence>

        {/* 800 - 1010: Multi-Horizon Goals Overview */}
        <Sequence from={800} durationInFrames={210}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_goals_overview.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Long-Horizon Planning"
            headline="App Launch · Golf Handicap · Iceland Trip"
            sourceTag="ACTIVE ROADMAPS"
            delay={10}
            duration={170}
            align="right"
          />
        </Sequence>

        {/* 1010 - 1257: Mav's College Move-In Checklist Drilldown */}
        <Sequence from={1010} durationInFrames={247}>
          <Footage
            src="meta_muse/assets/footage/muse_act5_college_movein.mp4"
            startFrom={0}
          />
          <LeaderLineCallout
            startX={1050}
            startY={480}
            elbowX={1260}
            elbowY={420}
            endX={1540}
            tag="// ACTIONABLE BREAKDOWN"
            headline="Mav's College Move-In"
            subtext="Flights, packing checklists, and roommate coordination synced automatically"
            delay={15}
            duration={200}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          MID-VIDEO SUBSCRIBE BUMP (frame 6500 / 3:37)
          Slides in from left for 4.5s — professional YouTuber mid-roll
          ───────────────────────────────────────────── */}
      <Sequence from={6500} durationInFrames={135}>
        <SubscribeBump duration={135} />
      </Sequence>

      {/* ─────────────────────────────────────────────
          META AI WEBSITE IMAGE 2: Muse Shopping Icon Grid (frame 6750 / 3:45)
          Official meta.ai/assistant product page image — Muse logo surrounded by
          floating shopping product icons (bag, shoes, camera, banana, flowers)
          Placed over the UNMUTE2 intro beat as a brief image flash
          ───────────────────────────────────────────── */}
      <Sequence from={6750} durationInFrames={150}>
        <ArchivalExhibit
          src="meta_muse/assets/images/meta_ai_assistant_feature2.webp"
          durationInFrames={150}
          scaleStart={1.02}
          scaleEnd={1.07}
          dim={0.0}
        />
        <EditorialChyron
          category="meta.ai — Shopping Intelligence"
          headline="Muse Knows What You Need Before You Search"
          sourceTag="OFFICIAL META AI PLATFORM"
          delay={10}
          duration={120}
          align="right"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          UNMUTED MOMENT 2: BLOOMBERG SENIOR ANALYST (7013 - 7495 frames / 16.1s)
          Footage: unmuted_bloomberg_bloxham_clean.mp4 (volume 1.0, music ducked to 0.08)
          Clean speech: Matthew Bloxham on Bloomberg Intelligence
          Notice: bottom={240} to clear Bloomberg's lower chyron graphics
          ───────────────────────────────────────────── */}
      <Sequence from={UNMUTE2_FROM} durationInFrames={UNMUTE2_DUR}>
        <Footage
          src="meta_muse/assets/footage/unmuted_bloomberg_bloxham_clean.mp4"
          volume={1.0}
          durationInFrames={UNMUTE2_DUR}
          startFrom={0}
        />
        <UnmutedBadge
          speaker="Matthew Bloxham"
          source="Bloomberg Intelligence"
          subtitle="A lot of people say: 'Yeah, it's exactly what I need. I want something to take over my life and run it for me.' Other people are probably going to still want to keep control of everything they're doing."
          bottom={240}
          duration={UNMUTE2_DUR}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 6: THE 1-CLICK COMMERCE TROJAN HORSE (7472 - 8885 frames / 47.1s)
          Eliminating 24s static hold:
          0 - 360   : Live handheld product selection (muse_act6_uniqlo_handheld.mp4)
          360 - 720 : 1-click checkout approval card (muse_act6_buy_button.mp4)
          720 - 1413: CNBC mobile shopping analysis (cnbc_muse_spark_segment.mp4 @ startFrom={1740})
          VO: synced_act6_shopping.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A6_FROM} durationInFrames={A6_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act6_shopping.mp3')}
          volume={1.0}
        />

        {/* 0 - 360: Live Handheld Product Selection */}
        <Sequence from={0} durationInFrames={360}>
          <Footage
            src="meta_muse/assets/footage/muse_act6_uniqlo_handheld.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Mobile Commerce"
            headline="Product Selection: Uniqlo Red Camisole"
            sourceTag="1-CLICK SHOPPING"
            delay={10}
            duration={220}
            align="right"
          />
        </Sequence>

        {/* 360 - 720: 1-Click Checkout Approval Card */}
        <Sequence from={360} durationInFrames={360}>
          <Footage
            src="meta_muse/assets/footage/muse_act6_buy_button.mp4"
            startFrom={0}
          />
          <LeaderLineCallout
            startX={1050}
            startY={670}
            elbowX={1280}
            elbowY={620}
            endX={1560}
            tag="// INSTANT CHECKOUT"
            headline="Buy With Muse"
            subtext="Bypasses website logins, cookie popups, and card typing"
            delay={15}
            duration={220}
          />
        </Sequence>

        {/* 720 - 890: Live Checkout Permission Modal */}
        <Sequence from={720} durationInFrames={170}>
          <Footage
            src="meta_muse/assets/footage/muse_act6_checkout_modal.mp4"
            startFrom={0}
          />
          <LeaderLineCallout
            startX={1100}
            startY={780}
            elbowX={1300}
            elbowY={720}
            endX={1560}
            tag="// AUTONOMOUS PERMISSION"
            headline="1-Tap Checkout Authorization"
            subtext="Saved credentials processed directly inside cloud runtime"
            delay={15}
            duration={140}
          />
        </Sequence>

        {/* 890 - 1060: Uniqlo Retail Checkout Exhibit */}
        <Sequence from={890} durationInFrames={170}>
          <ArchivalExhibit
            src="meta_muse/assets/images/muse_shopping_uniqlo_ui.jpg"
            durationInFrames={170}
            scaleStart={1.0}
            scaleEnd={1.06}
          />
          <EditorialChyron
            category="The Business Model"
            headline="The Invisible Checkout Counter"
            sourceTag="TRANSACTION ECONOMY"
            delay={15}
            duration={140}
            align="right"
          />
        </Sequence>

        {/* 1060 - 1230: Autonomous Flight Booking Exhibit */}
        <Sequence from={1060} durationInFrames={170}>
          <ArchivalExhibit
            src="meta_muse/assets/images/muse_flight_tracking_ui.jpg"
            durationInFrames={170}
            scaleStart={1.0}
            scaleEnd={1.06}
          />
          <LeaderLineCallout
            startX={1120}
            startY={440}
            elbowX={1320}
            elbowY={390}
            endX={1560}
            tag="// AUTONOMOUS BOOKING"
            headline="Flight Price Drop Detection"
            subtext="Monitors SFO to SAN route; requests 1-tap booking confirmation"
            delay={15}
            duration={140}
          />
        </Sequence>

        {/* 1230 - 1413: Muse Real-World Purchase — handheld phone, seat booking (official_meet_muse.mp4 @ 30s)
            Real Meta footage: person holds phone, Muse selects movie seats for 2 at 7:30pm — proves transaction model */}
        <Sequence from={1230} durationInFrames={183}>
          <Footage
            src="meta_muse/assets/footage/official_meet_muse.mp4"
            startFrom={900}
          />
          <EditorialChyron
            category="Platform Economics"
            headline="Replacing Ad Auctions with Transaction Fees"
            sourceTag="COMMERCE INFRASTRUCTURE"
            delay={10}
            duration={150}
            align="left"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 7: UNATTENDED RISK & PERMISSIONS (8885 - 9838 frames / 31.8s)
          Eliminating 16s static blog hold & eliminating muted Alexandr Wang lip-flap!
          0 - 300 : DocumentHighlighter with yellow sweep over blog quote
          300 - 650: Datacenter construction b-roll (meta_datacenter_construction_bloomberg.mp4)
          650 - 953: Liquid cooled GPU cluster (coreweave_liquid_gpu_racks.mp4)
          VO: synced_act7_risks.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A7_FROM} durationInFrames={A7_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act7_risks.mp3')}
          volume={1.0}
        />

        {/* 0 - 300: DocumentHighlighter over Meta campus real-life footage
            official_meet_muse.mp4 @ 0s: real people at Meta using Muse in daily work — directly proves "deep privileges" narrative */}
        <Sequence from={0} durationInFrames={300}>
          <Footage
            src="meta_muse/assets/footage/official_meet_muse.mp4"
            dim={0.55}
            durationInFrames={300}
            startFrom={0}
          />
          <DocumentHighlighter
            publication="META SUPERINTELLIGENCE LABS"
            headline="Project Muse: Autonomous Agent Development"
            quote="Handed our inboxes, calendars, and a shell to software... which didn't always work out."
            byline="Meta Engineering Research // Public Disclosure"
            date="September 2026"
            sourceTag="Official Blog"
            delay={10}
            highlightDelay={30}
            duration={260}
          />
        </Sequence>

        {/* 300 - 650: Deep Privileges: Family, School & Travel Calendar Sync */}
        <Sequence from={300} durationInFrames={350}>
          <Footage
            src="meta_muse/assets/footage/muse_act7_family_ideas_sync.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Deep Privileges"
            headline="Permanent Access to Inboxes & Calendars"
            sourceTag="FAMILY & INBOX RUNTIME"
            delay={10}
            duration={220}
            align="right"
          />
        </Sequence>

        {/* 650 - 953: Unattended Operation: Background Artifact Generation */}
        <Sequence from={650} durationInFrames={303}>
          <Footage
            src="meta_muse/assets/footage/muse_act7_artifacts_library.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Unattended Operation"
            headline="Background Artifact Generation"
            sourceTag="AUTONOMOUS SWARM"
            delay={10}
            duration={220}
            align="right"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          UNMUTED MOMENT 3: MARK ZUCKERBERG ON AI VALUES & RISKS (9861 - 10356 frames / 16.5s)
          Footage: unmuted_zuck_risks_clean.mp4 (volume 1.0, music ducked to 0.08)
          Clean speech: Mark Zuckerberg on AI opportunities and real risks
          ───────────────────────────────────────────── */}
      <Sequence from={UNMUTE3_FROM} durationInFrames={UNMUTE3_DUR}>
        <Footage
          src="meta_muse/assets/footage/unmuted_zuck_risks_clean.mp4"
          volume={1.0}
          durationInFrames={UNMUTE3_DUR}
          startFrom={0}
        />
        <UnmutedBadge
          speaker="Mark Zuckerberg"
          source="Meta Founder & CEO"
          subtitle="AI has so many opportunities, but there are also all these real risks. So I think it's very important that everyone who's working on it has a well thought out theory for how the work that they're going to do is going to lead to a positive future."
          duration={UNMUTE3_DUR}
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 8: PRIVACY & HALLUCINATIONS (10324 - 10966 frames / 21.4s)
          Eliminating muted Kurt Wagner lip-flap from old code!
          0 - 240   : Emergency takeover UI demo (muse_act8_emergency_takeover.mp4)
          240 - 450 : Datacenter GPU cluster (nvl72_liquid_cooled_gpu_racks.mp4)
          450 - 642 : Field campus datacenter (hyperscale_datacenter_field_campus.mp4) + KineticWordPunch
          VO: synced_act8_privacy.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A8_FROM} durationInFrames={A8_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act8_privacy.mp3')}
          volume={1.0}
        />

        {/* 0 - 240: Emergency Takeover UI Demo */}
        <Sequence from={0} durationInFrames={240}>
          <Footage
            src="meta_muse/assets/footage/muse_act8_emergency_takeover.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Failure Safeguards"
            headline="Take Control of the Browser"
            sourceTag="EMERGENCY OVERRIDE"
            delay={10}
            duration={180}
            align="left"
          />
        </Sequence>

        {/* 240 - 450: Real Meta Muse Goals & Flight Booking Tracking UI */}
        <Sequence from={240} durationInFrames={210}>
          <Footage
            src="meta_muse/assets/footage/muse_act8_goals_tracking.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="Autonomous Risk"
            headline="Trip Planning & Booking Liability"
            sourceTag="REAL-WORLD EXECUTION"
            delay={10}
            duration={180}
            align="left"
          />
        </Sequence>

        {/* 450 - 642: Kinetic Word Punch over real human moment (official_meet_muse.mp4 @ 90s — woman face, phone)
            BANNED: bloomberg_earth_orbit_space.mp4 has Vodafone Business baked-in sponsor badge — permanently removed */}
        <Sequence from={450} durationInFrames={192}>
          <Footage
            src="meta_muse/assets/footage/official_meet_muse.mp4"
            dim={0.45}
            startFrom={2700}
          />
          <KineticWordPunch
            category="AUTONOMOUS HAZARDS"
            word1="WHEN SOFTWARE"
            word2="HALLUCINATES"
            highlightWord="HALLUCINATES"
            subtext="Non-refundable bookings · Rogue entries · Leaked data"
            delay={10}
            duration={160}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          ACT 9: VERDICT: THE CONVERGENCE & DEPENDENCE (10998 - 12217 frames / 40.6s)
          New climactic narrative & authentic 5-cut sequence:
          0 - 180  : The 20-Year Infinite Feed (act9_social_scroll.mp4) + EditorialChyron
          180 - 430: Project Muse Official Reveal (muse_act9_title_reveal.mp4) + EditorialChyron
          430 - 700: All-in-One Autonomous Platform (muse_act9_all_in_one_platform.mp4) + KineticWordPunch ("DEPENDENCE")
          700 - 960: Reaching Inside Personal Life (cnbc_cloud_network_stream.mp4) + EditorialChyron
          960 - 1219: Planetary Perspective & Final Verdict (bloomberg_earth_orbit_space.mp4) + EditorialChyron
          VO: synced_act9_verdict_v2.mp3
          ───────────────────────────────────────────── */}
      <Sequence from={A9_FROM} durationInFrames={A9_DUR}>
        <Audio
          src={staticFile('meta_muse/assets/audio/synced_act9_verdict_v2.mp3')}
          volume={1.0}
        />

        {/* 0 - 180: The 20-Year Infinite Feed */}
        <Sequence from={0} durationInFrames={180}>
          <Footage
            src="meta_muse/assets/footage/act9_social_scroll.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="The Social Era (2004 - 2026)"
            headline="3 Billion Users: The Passive Feed"
            sourceTag="FACEBOOK · INSTAGRAM · X"
            delay={10}
            duration={150}
            align="left"
          />
        </Sequence>

        {/* 180 - 430: Project Muse Official Reveal */}
        <Sequence from={180} durationInFrames={250}>
          <Footage
            src="meta_muse/assets/footage/muse_act9_title_reveal.mp4"
            startFrom={0}
          />
          <EditorialChyron
            category="The Paradigm Shift"
            headline="Beyond Social: The Autonomous Agent"
            sourceTag="PROJECT MUSE RUNTIME"
            delay={15}
            duration={210}
            align="right"
          />
        </Sequence>

        {/* 430 - 700: All-in-One Autonomous Platform + Kinetic Word Punch */}
        <Sequence from={430} durationInFrames={270}>
          <Footage
            src="meta_muse/assets/footage/muse_act9_all_in_one_platform.mp4"
            startFrom={0}
          />
          <KineticWordPunch
            category="THE PSYCHOLOGICAL HOOK"
            word1="FROM ATTENTION TO"
            word2="DEPENDENCE"
            highlightWord="DEPENDENCE"
            subtext="Inbox · Bank Account · Daily Schedule"
            delay={15}
            duration={230}
          />
        </Sequence>

        {/* 700 - 960: Reaching Inside Daily Life — real person checking Muse on phone (official_meet_muse.mp4 @ 60s)
            Man on stairs looking at phone — Meta campus real footage — directly proves "unprecedented intimacy" claim
            Removes 3rd repeated use of cnbc_cloud_network_stream.mp4 */}
        <Sequence from={700} durationInFrames={260}>
          <Footage
            src="meta_muse/assets/footage/official_meet_muse.mp4"
            startFrom={1800}
          />
          <EditorialChyron
            category="Unprecedented Intimacy"
            headline="Reaching Inside Your Daily Life"
            sourceTag="INFRASTRUCTURE & INTENT"
            delay={15}
            duration={220}
            align="left"
          />
        </Sequence>

        {/* 960 - 1090: Muse Key Art — the AI managing your whole life
            Shows: Halloween costumes, budget analysis, booking confirmations
            Proves the final verdict: Muse runs everything, not just one task */}
        <Sequence from={960} durationInFrames={130}>
          <ArchivalExhibit
            src="meta_muse/assets/images/muse_official_keyart.jpg"
            durationInFrames={130}
            scaleStart={1.0}
            scaleEnd={1.06}
            dim={0.05}
          />
          <EditorialChyron
            category="The Final Verdict"
            headline="You Don't Scroll the Feed. You Manage the Agent."
            sourceTag="DREAMS UNTOLD INVESTIGATION"
            delay={15}
            duration={100}
            align="left"
          />
        </Sequence>

        {/* 1090 - 1219: Meta Superintelligence Labs Blog Post — Alex Cornell confirms launch
            Shows: "Today we launched Muse — our personal agent. We've been using it ourselves since early 2026."
            Closes the loop — their own words prove everything the documentary said */}
        <Sequence from={1090} durationInFrames={129}>
          <ArchivalExhibit
            src="meta_muse/assets/images/meta_superintelligence_blog_post.jpg"
            durationInFrames={129}
            scaleStart={1.01}
            scaleEnd={1.07}
            dim={0.08}
          />
          <EditorialChyron
            category="Meta Superintelligence Labs"
            headline="In Their Own Words — Muse Is Already Running"
            sourceTag="OFFICIAL LAUNCH BLOG // SEP 2026"
            delay={15}
            duration={100}
            align="right"
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────
          META AI WEBSITE IMAGE 3: Woman + laptop (frame 11750 / 6:31)
          Official meta.ai/assistant page: real person using Muse AI on laptop at home
          "Analyze what content has worked best for me"
          Placed BEFORE the Act9 final image beats (which start at abs frame 12088)
          ───────────────────────────────────────────── */}
      <Sequence from={11750} durationInFrames={150}>
        <ArchivalExhibit
          src="meta_muse/assets/images/meta_ai_assistant_feature3.webp"
          durationInFrames={150}
          scaleStart={1.0}
          scaleEnd={1.04}
          dim={0.12}
        />
        <EditorialChyron
          category="meta.ai — In Your Living Room"
          headline="3 Billion Users. One Agent. Zero Separation."
          sourceTag="AI.META.COM ASSISTANT"
          delay={10}
          duration={140}
          align="left"
        />
      </Sequence>

      {/* ─────────────────────────────────────────────
          OUTRO FINALE: DREAMS UNTOLD ENDCARD (12217 - 12337 frames / 4.0s)
          Cinematic 3-section channel endcard:
          — Animated channel name with coral divider
          — Big red SUBSCRIBE button + bell
          — Engagement question to drive comments
          ───────────────────────────────────────────── */}
      <Sequence from={OUTRO_FROM} durationInFrames={OUTRO_DUR}>
        <OutroEndcard duration={OUTRO_DUR} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// OUTRO ENDCARD COMPONENT
// Matches BlackRock & Stargate style:
// — NAVY bg, frosted glass card
// — Channel logo (golden brain) + DREAMS UNTOLD
// — Next investigation teaser
// — Coral SUBSCRIBE button
// ─────────────────────────────────────────────
const OutroEndcard: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const masterOpacity = interpolate(frame, [0, 12, duration - 12, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, opacity: masterOpacity }}>
      {/* Outro Subscribe Voiceover */}
      <Audio
        src={staticFile('meta_muse/assets/audio/outro_subscribe_vo.mp3')}
        volume={1.0}
      />
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 100,
          right: 100,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(35px) saturate(190%)',
          WebkitBackdropFilter: 'blur(35px) saturate(190%)',
          border: '2px solid rgba(255, 255, 255, 0.65)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 20,
          padding: '36px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${interpolate(entrance, [0, 1], [30, 0])}px)`,
          opacity: interpolate(entrance, [0, 1], [0, 1]),
          boxShadow: 'none',
        }}
      >
        <div>
          {/* Brand identity with real channel logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `3px solid ${CORAL}`,
                boxShadow: '0 0 18px rgba(255, 107, 74, 0.65)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#000000',
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile('images/channel_logo.jpg')}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <div style={{ color: WHITE, fontSize: 22, fontWeight: 900, letterSpacing: '1.5px', textTransform: 'uppercase', textShadow: TEXT_SHADOW }}>
                DREAMS UNTOLD
              </div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 14, fontWeight: 600, letterSpacing: '0.5px', marginTop: 4 }}>
                INVESTIGATIVE TECH DOCUMENTARIES
              </div>
            </div>
          </div>

          <h2
            style={{
              margin: '10px 0 8px 0',
              color: WHITE,
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'Inter, sans-serif',
              textShadow: '0 2px 12px rgba(0,0,0,0.85)',
              lineHeight: 1.25,
            }}
          >
            Would you let Muse manage your life?
          </h2>
          <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)', fontSize: 17, fontWeight: 500, lineHeight: 1.5 }}>
            Comment below. Next: The hidden cost of AI in your electricity bill.
          </p>
        </div>

        {/* Coral SUBSCRIBE button */}
        <div
          style={{
            backgroundColor: CORAL,
            padding: '20px 40px',
            borderRadius: 32,
            boxShadow: '0 4px 24px rgba(255, 107, 74, 0.55)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span style={{ color: WHITE, fontSize: 20, fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
            SUBSCRIBE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
