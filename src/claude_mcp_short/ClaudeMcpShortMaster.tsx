import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';

import { PerspectiveGridBacking } from './components/PerspectiveGridBacking';
import { TactileFloatingPill } from './components/TactileFloatingPill';
import { TactileWindowMockup } from './components/TactileWindowMockup';
import { KineticShortTitle } from './components/KineticShortTitle';
import { IsometricDossierCTA } from './components/IsometricDossierCTA';
import {
  ClaudeLogo,
  PerplexityLogo,
  PlaywrightLogo,
  FirecrawlLogo,
  HiggsfieldLogo,
  ChromeDevToolsLogo,
} from './BrandLogos';

export const CLAUDE_MCP_SHORT_DURATION = 2087; // 69.58s @ 30fps

export const ClaudeMcpShortMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F7F6F3', overflow: 'hidden' }}>
      {/* Background with Grid and Floating Decorative Tokens */}
      <PerspectiveGridBacking>
        {/* ========================================================
            SCENE 0: HOOK (Frames 0 to 125 / 0:00 - 0:04.1)
            ======================================================== */}
        <Sequence from={0} durationInFrames={125}>
          <HookScene />
        </Sequence>

        {/* ========================================================
            SCENE 1: TOOL 1 — PERPLEXITY MCP (Frames 125 to 455)
            ======================================================== */}
        <Sequence from={125} durationInFrames={70}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TactileFloatingPill
              ordinalText="First is"
              title="PERPLEXITY MCP"
              badgeIcon={<PerplexityLogo size={46} />}
              badgeBg="#121820"
            />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={195} durationInFrames={260}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'This lets Claude search the internet', isEmphasis: false },
                { text: 'IN REAL TIME', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={58}
            />
            <TactileWindowMockup
              videoSrc="claude_mcp_short/assets/footage/official_perplexity_demo.mp4"
            />
            <KineticShortTitle
              lines={[
                { text: 'without you ever leaving', isEmphasis: false },
                { text: 'Your Terminal', isEmphasis: true, color: '#71717A' },
              ]}
              fontSize={56}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 2: TOOL 2 — PLAYWRIGHT MCP (Frames 455 to 805)
            ======================================================== */}
        <Sequence from={455} durationInFrames={70}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TactileFloatingPill
              ordinalText="Second is"
              title="PLAYWRIGHT MCP"
              badgeIcon={<PlaywrightLogo size={46} />}
              badgeBg="#141E16"
            />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={525} durationInFrames={280}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'This gives Claude full control of', isEmphasis: false },
                { text: 'ANY BROWSER', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={58}
            />
            <TactileWindowMockup
              videoSrc="claude_mcp_short/assets/footage/official_playwright_demo.mp4"
            />
            <PlaywrightChecklist />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 3: TOOL 3 — FIRECRAWL MCP (Frames 805 to 1195)
            ======================================================== */}
        <Sequence from={805} durationInFrames={75}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TactileFloatingPill
              ordinalText="Third is"
              title="FIRECRAWL MCP"
              badgeIcon={<FirecrawlLogo size={46} />}
              badgeBg="#241410"
            />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={880} durationInFrames={315}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'Give Claude any website link', isEmphasis: false },
                { text: 'PULLS ALL CONTENT', isEmphasis: true, color: '#FF5C35' },
              ]}
              fontSize={58}
            />
            <TactileWindowMockup
              videoSrc="claude_mcp_short/assets/footage/official_firecrawl_demo.mp4"
            />
            <KineticShortTitle
              lines={[
                { text: 'clean into your conversation', isEmphasis: false },
                { text: 'Zero Messy HTML', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={56}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 4: TOOL 4 — HIGGSFIELD MCP (Frames 1195 to 1525)
            ======================================================== */}
        <Sequence from={1195} durationInFrames={75}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TactileFloatingPill
              ordinalText="Fourth is"
              title="HIGGSFIELD MCP"
              badgeIcon={<HiggsfieldLogo size={46} />}
              badgeBg="#192014"
            />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={1270} durationInFrames={255}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'Connects Claude to over', isEmphasis: false },
                { text: '30 IMAGE & VIDEO MODELS', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={56}
            />
            <TactileWindowMockup
              videoSrc="claude_mcp_short/assets/footage/official_higgsfield_demo.mp4"
            />
            <KineticShortTitle
              lines={[
                { text: 'Just describe what you want', isEmphasis: false },
                { text: 'Creates It Automatically', isEmphasis: true, color: '#71717A' },
              ]}
              fontSize={54}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 5: TOOL 5 — CHROME DEVTOOLS MCP (Frames 1525 to 1910)
            ======================================================== */}
        <Sequence from={1525} durationInFrames={75}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TactileFloatingPill
              ordinalText="Fifth is"
              title="CHROME DEVTOOLS"
              badgeIcon={<ChromeDevToolsLogo size={46} />}
              badgeBg="#151722"
            />
          </AbsoluteFill>
        </Sequence>
        <Sequence from={1600} durationInFrames={310}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'This lets Claude', isEmphasis: false },
                { text: 'SEE & INTERACT', isEmphasis: true, color: '#4285F4' },
                { text: 'with whatever you have open in Chrome', isEmphasis: false },
              ]}
              fontSize={54}
            />
            <TactileWindowMockup
              videoSrc="claude_mcp_short/assets/footage/official_devtools_demo.mp4"
            />
            <KineticShortTitle
              lines={[
                { text: 'Debug & Automate', isEmphasis: true, color: '#18181B' },
                { text: 'without leaving your terminal', isEmphasis: false },
              ]}
              fontSize={54}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 6: OUTRO / DREAMS UNTOLD CTA (Frames 1910 to 2087)
            ======================================================== */}
        <Sequence from={1910} durationInFrames={177}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <IsometricDossierCTA />
          </AbsoluteFill>
        </Sequence>
      </PerspectiveGridBacking>

      {/* ========================================================
          MASTER VOICE OVER AUDIO (AndrewMultilingualNeural -14 LUFS)
          ======================================================== */}
      <Audio src={staticFile('claude_mcp_short/audio/master_vo.mp3')} volume={1.0} />

      {/* Ambient Lo-Fi Background Score (Gentle ducked bed @ 0.08) */}
      <Audio
        src={staticFile('genie4/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          // Fade in over 15 frames, sit comfortably at 0.09, fade out at end
          if (f < 15) return interpolate(f, [0, 15], [0, 0.09]);
          if (f > CLAUDE_MCP_SHORT_DURATION - 25) {
            return interpolate(f, [CLAUDE_MCP_SHORT_DURATION - 25, CLAUDE_MCP_SHORT_DURATION], [0.09, 0]);
          }
          return 0.09;
        }}
      />
    </AbsoluteFill>
  );
};

// Hook Component
const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const scale = interpolate(spr, [0, 1], [0.85, 1]);
  const opacity = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 60px',
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div style={{ marginBottom: 36 }}>
        <ClaudeLogo size={140} color="#D97757" />
      </div>

      <div
        style={{
          fontSize: 52,
          fontWeight: 700,
          color: '#71717A',
          letterSpacing: '-0.01em',
          marginBottom: 10,
          textAlign: 'center',
        }}
      >
        If you use
      </div>

      <div
        style={{
          fontSize: 88,
          fontWeight: 900,
          color: '#18181B',
          letterSpacing: '-0.03em',
          marginBottom: 28,
          textAlign: 'center',
        }}
      >
        CLAUDE CODE
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#FFFFFF',
          padding: '20px 48px',
          borderRadius: 44,
          boxShadow: '0 24px 54px rgba(0, 0, 0, 0.12), inset 0 2px 3px rgba(255, 255, 255, 1)',
          border: '1.5px solid rgba(255, 255, 255, 0.9)',
          marginBottom: 32,
        }}
      >
        <span
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: '#D97757',
            letterSpacing: '0.02em',
          }}
        >
          5 MCP SERVERS
        </span>
      </div>

      <div
        style={{
          fontSize: 50,
          fontWeight: 800,
          color: '#18181B',
          letterSpacing: '-0.01em',
          textAlign: 'center',
        }}
      >
        You Need Right Now.
      </div>
    </AbsoluteFill>
  );
};

// Playwright Checklist Component
const PlaywrightChecklist: React.FC = () => {
  const frame = useCurrentFrame();

  const items = [
    { text: 'opens pages', delay: 10 },
    { text: 'clicks buttons', delay: 40 },
    { text: 'tests web apps', delay: 70 },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 22,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {items.map((it, idx) => {
        const isRevealed = frame >= it.delay;
        const opacity = interpolate(frame, [it.delay, it.delay + 6], [0.35, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const color = isRevealed ? '#18181B' : '#A1A1AA';

        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity,
            }}
          >
            {/* 4-point star icon */}
            <svg width="34" height="34" viewBox="0 0 24 24" fill={color}>
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
            <span
              style={{
                fontSize: 52,
                fontWeight: isRevealed ? 800 : 600,
                color,
                letterSpacing: '-0.01em',
              }}
            >
              {it.text}
            </span>
          </div>
        );
      })}
    </div>
  );
};
