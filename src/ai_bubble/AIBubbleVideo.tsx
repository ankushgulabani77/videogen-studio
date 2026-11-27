import React from 'react';
import { AbsoluteFill, Sequence, Audio, Video, Img, staticFile, useCurrentFrame, interpolate, spring } from 'remotion';
import { DocumentHighlighter } from './components/DocumentHighlighter';
import { DepreciationCliff2026 } from './components/DepreciationCliff2026';
import { EnterpriseRoiDropCard } from './components/EnterpriseRoiDropCard';
import { FinalEvidenceRecord } from './components/FinalEvidenceRecord';
import { KineticWordPunch } from './components/KineticWordPunch';
import { StrawberryPromptFail } from './components/StrawberryPromptFail';
import { SubscribeCallout } from './components/SubscribeCallout';

const WHITE = '#FFFFFF';
const CORAL = '#FF6B4A';
const PEACH = '#FF8A65';
const NAVY = '#060C1A';

// Top-tier YouTube Pacing: Master Timing Map (12,050 frames total @ 30fps = 6m 41.7s)
export const TIMING_V2 = {
  HOOK_START: 0,
  HOOK_DURATION: 1680,     // 0:00–0:56 (56.0s)
  ACT1_START: 1680,
  ACT1_DURATION: 1763,     // 0:56–1:54.8 (58.8s) — 245f unmuted Zitron + 1518f VO (full 50.6s, no cutoff)
  ACT2_START: 3443,        // 1:54.8–3:15.0 (80.2s) — 231f unmuted Nadella + 2175f VO
  ACT2_DURATION: 2406,
  ACT3_START: 5849,        // 3:15.0–4:29.0 (74.0s)
  ACT3_DURATION: 2220,
  ACT4_START: 8069,        // 4:29.0–5:27.3 (58.3s) — 1748f VO (Depreciation Cliff & SEC 10-K audit)
  ACT4_DURATION: 1748,
  ACT5_START: 9817,        // 5:27.3–6:33.3 (66.0s) — 1961f VO + 20f breathing cushion
  ACT5_DURATION: 1981,
  OUTRO_START: 11798,      // 6:33.3–6:41.7 (8.4s)
  OUTRO_DURATION: 252,
  TOTAL: 12050,
};

// Continuous Camera Drift Component for Archival Images (Eliminates dead frames)
const ArchivalCrop: React.FC<{ src: string; durationInFrames: number; dim?: number }> = ({ src, durationInFrames, dim = 0.25 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.10], { extrapolateRight: 'clamp' });
  const translateY = interpolate(frame, [0, durationInFrames], [0, -15], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      />
      {dim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(6, 12, 26, ${dim})` }} />
      )}
    </AbsoluteFill>
  );
};

// Cinematic B-Roll Footage Component with Subtle Pan Drift using Remotion Video
const Footage: React.FC<{ src: string; dim?: number; volume?: number }> = ({ src, dim = 0.20, volume = 0 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 300], [1.00, 1.05], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <Video
        src={staticFile(src)}
        volume={volume}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      {dim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(6, 12, 26, ${dim})` }} />
      )}
    </AbsoluteFill>
  );
};

// Corner Journalistic Source Credit
const SourceCredit: React.FC<{ text: string; from?: number; top?: number; right?: number; left?: number }> = ({ text, from = 5, top = 40, right, left }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [from, from + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top,
        right: left !== undefined ? undefined : (right ?? 60),
        left,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 14px',
        backgroundColor: 'rgba(6, 12, 26, 0.75)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: 6,
        opacity,
        fontFamily: 'Inter, sans-serif',
        fontSize: 12,
        fontWeight: 700,
        color: '#E2E8F0',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        zIndex: 30,
      }}
    >
      <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: CORAL }} />
      {text}
    </div>
  );
};

// Broadcast-Grade Unmuted Speech Overlay (Top-Left Speaker Dossier + Large High-Visibility Centered Subtitles)
const ExhibitBadge: React.FC<{
  subject: string;
  source: string;
  quote?: string;
  enterFrame?: number;
  subtitleBottom?: number;
  subtitleFontSize?: number;
}> = ({
  subject,
  source,
  quote,
  enterFrame = 0,
  subtitleBottom = 335,
  subtitleFontSize = 34,
}) => {
  const frame = useCurrentFrame();
  const relFrame = Math.max(0, frame - enterFrame);

  // Smooth cinematic spring entrance
  const badgeSpring = spring({
    frame: relFrame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });
  const opacity = interpolate(badgeSpring, [0, 1], [0, 1]);
  const translateY = interpolate(badgeSpring, [0, 1], [24, 0]);

  // Subtitle entrance spring (slightly offset for natural editorial cadence)
  const subSpring = spring({
    frame: Math.max(0, relFrame - 4),
    fps: 30,
    config: { damping: 15, stiffness: 130 },
  });
  const subOpacity = interpolate(subSpring, [0, 1], [0, 1]);
  const subTranslateY = interpolate(subSpring, [0, 1], [20, 0]);

  // Live audio pulse
  const audioPulse = Math.sin(frame / 6) * 0.2 + 0.8;

  return (
    <>
      {/* 1. TOP-LEFT SPEAKER DOSSIER CARD */}
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 70,
          zIndex: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          backgroundColor: 'rgba(6, 12, 26, 0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${CORAL}`,
          borderRadius: 12,
          padding: '12px 22px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.75)',
          opacity,
          transform: `translateY(${translateY}px)`,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          {/* Live pulsing audio indicator dot */}
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: CORAL,
              boxShadow: `0 0 ${8 * audioPulse}px ${CORAL}`,
              transform: `scale(${audioPulse})`,
            }}
          />
          <span
            style={{
              backgroundColor: CORAL,
              color: WHITE,
              fontSize: 11,
              fontWeight: 900,
              padding: '2px 8px',
              borderRadius: 4,
              letterSpacing: '0.10em',
            }}
          >
            AUTHENTIC RECORDING · UNMUTED SPEECH
          </span>
        </div>
        <div
          style={{
            color: WHITE,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.01em',
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            marginBottom: 2,
          }}
        >
          {subject}
        </div>
        <div
          style={{
            color: '#94A3B8',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.03em',
          }}
        >
          {source}
        </div>
      </div>

      {/* 2. LARGE, HIGH-VISIBILITY CENTERED SUBTITLE BANNER */}
      {quote && (
        <div
          style={{
            position: 'absolute',
            bottom: subtitleBottom,
            left: '50%',
            transform: `translateX(-50%) translateY(${subTranslateY}px)`,
            zIndex: 60,
            maxWidth: 1420,
            width: 'calc(100% - 160px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: 'rgba(4, 8, 18, 0.94)',
            backdropFilter: 'blur(30px) saturate(180%)',
            WebkitBackdropFilter: 'blur(30px) saturate(180%)',
            border: '2px solid rgba(255, 255, 255, 0.32)',
            borderRadius: 16,
            padding: '16px 36px 18px 36px',
            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.9), 0 0 24px rgba(255, 107, 74, 0.22)',
            opacity: subOpacity,
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {/* Subtitle Header Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 8,
            }}
          >
            <span
              style={{
                color: CORAL,
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              LIVE AUDIO TRANSCRIPTION
            </span>
            {/* Live waveform animation bars */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              {[0, 1, 2, 3].map((i) => {
                const barHeight = 4 + Math.abs(Math.sin((frame + i * 5) / 3)) * 10;
                return (
                  <div
                    key={i}
                    style={{
                      width: 3,
                      height: barHeight,
                      backgroundColor: CORAL,
                      borderRadius: 2,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Big, Visible Subtitle Text */}
          <div
            style={{
              color: WHITE,
              fontSize: subtitleFontSize,
              fontWeight: 800,
              lineHeight: 1.35,
              textAlign: 'center',
              letterSpacing: '0.01em',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.95)',
            }}
          >
            &ldquo;{quote}&rdquo;
          </div>
        </div>
      )}
    </>
  );
};

// Dreams Untold Channel Watermark Bug (Clean Broadcast Bug to mask AI watermark)
const ChannelWatermarkBug: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame / 15) * 0.15 + 0.85;

  return (
    <div
      style={{
        position: 'absolute',
        right: 116,
        bottom: 116,
        width: 130,
        height: 130,
        borderRadius: '50%',
        backgroundColor: '#060C1A',
        border: `3px solid rgba(255, 107, 74, ${pulse})`,
        boxShadow: `0 8px 32px rgba(0, 0, 0, 0.85), 0 0 ${22 * pulse}px rgba(255, 107, 74, 0.45)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 50,
      }}
    >
      <Img
        src={staticFile('ai_bubble/images/dreams_untold_logo.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
    </div>
  );
};

// ==========================================
// SCENE 0: THE VIRAL HOOK (Frames 0–1680)
// ==========================================
const HookScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <Audio src={staticFile('ai_bubble/audio/vo_v2_hook_gaslighting.mp3')} volume={1.0} />

      {/* 0–90: Rapid Triple Shutter Eye Flash (30f each = 1.0s) */}
      <Sequence from={0} durationInFrames={30}>
        <ArchivalCrop src="ai_bubble/images/senate_judiciary_panel_hearing.jpg" durationInFrames={30} dim={0.2} />
        <Audio src={staticFile('ai_bubble/audio/camera_shutter_tick.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={30} durationInFrames={30}>
        <ArchivalCrop src="ai_bubble/images/jensen_huang_keynote_presentation_wide.jpg" durationInFrames={30} dim={0.2} />
        <Audio src={staticFile('ai_bubble/audio/camera_shutter_tick.wav')} volume={0.6} />
      </Sequence>
      <Sequence from={60} durationInFrames={30}>
        <ArchivalCrop src="ai_bubble/images/nadella_msft_build_keynote_wide.jpg" durationInFrames={30} dim={0.2} />
        <Audio src={staticFile('ai_bubble/audio/camera_shutter_tick.wav')} volume={0.6} />
      </Sequence>

      {/* 90–240: 3-Way CEO Split Screen (150f = 5.0s) */}
      <Sequence from={90} durationInFrames={150}>
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'row' }}>
          <div style={{ flex: 1, position: 'relative', borderRight: '3px solid #FF6B4A', overflow: 'hidden' }}>
            <ArchivalCrop src="ai_bubble/images/sam_altman_senate_portrait.jpg" durationInFrames={150} dim={0.20} />
            <div style={{ position: 'absolute', bottom: 40, left: 24, padding: '6px 16px', backgroundColor: 'rgba(6,12,26,0.85)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 6, color: '#FFF', fontSize: 16, fontWeight: 900, letterSpacing: '0.06em' }}>
              SAM ALTMAN · OPENAI
            </div>
          </div>
          <div style={{ flex: 1, position: 'relative', borderRight: '3px solid #FF6B4A', overflow: 'hidden' }}>
            <ArchivalCrop src="ai_bubble/images/jensen_huang_keynote_real.jpg" durationInFrames={150} dim={0.20} />
            <div style={{ position: 'absolute', bottom: 40, left: 24, padding: '6px 16px', backgroundColor: 'rgba(6,12,26,0.85)', border: '1px solid #FF6B4A', borderRadius: 6, color: '#FFF', fontSize: 16, fontWeight: 900, letterSpacing: '0.06em' }}>
              JENSEN HUANG · NVIDIA
            </div>
          </div>
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <ArchivalCrop src="ai_bubble/images/satya_nadella_keynote_2024.jpg" durationInFrames={150} dim={0.25} />
            <div style={{ position: 'absolute', bottom: 40, left: 24, padding: '6px 16px', backgroundColor: 'rgba(6,12,26,0.85)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 6, color: '#FFF', fontSize: 16, fontWeight: 900, letterSpacing: '0.06em' }}>
              SATYA NADELLA · MICROSOFT
            </div>
          </div>
        </AbsoluteFill>
        <SourceCredit text="Big Tech Leadership · Silicon Valley AI Keynote Circuit" from={10} top={50} right={80} />
      </Sequence>

      {/* 240–345: Document Reveal (105f = 3.5s) */}
      <Sequence from={240} durationInFrames={105}>
        <ArchivalCrop src="ai_bubble/images/aws_datacenter_ashburn_campus.jpg" durationInFrames={105} dim={0.4} />
        <DocumentHighlighter
          publication="BLOOMBERG TECHNOLOGY"
          date="SPECIAL REPORT"
          badge="PROMISE RECORD"
          headline="AI Will Transform Medicine and Cure Diseases in Our Lifetime"
          highlightedText="Artificial intelligence will automate office labor, write software, and cure cancer within a decade"
          tailText=", according to statements by venture-backed founders."
          delay={5}
          highlightDelay={20}
          duration={95}
        />
      </Sequence>

      {/* 345–450: Hyperscale Datacenter Aerial Cut (105f = 3.5s) */}
      <Sequence from={345} durationInFrames={105}>
        <Footage src="ai_bubble/assets/footage/datacenter_aerial_hyperscale.mp4" dim={0.25} />
        <SourceCredit text="Ashburn Data Center Alley · Hyperscale Expansion Corridor" from={10} top={50} right={80} />
      </Sequence>

      {/* 450–660: Kinetic Word Slams (70f each = 2.3s) */}
      <Sequence from={450} durationInFrames={70}>
        <Footage src="ai_bubble/assets/footage/blackwell_gpu_hall.mp4" dim={0.45} />
        <KineticWordPunch word="WRITE YOUR CODE" badge="THE SILICON VALLEY PITCH" enterFrame={0} durationInFrames={65} />
        <Audio src={staticFile('ai_bubble/audio/cinematic_sub_boom.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={520} durationInFrames={70}>
        <Footage src="ai_bubble/assets/footage/nvidia_hgx_h100_assembly.mp4" dim={0.45} />
        <KineticWordPunch word="AUTOMATE YOUR OFFICE" badge="THE CORPORATE MANDATE" enterFrame={0} durationInFrames={65} />
        <Audio src={staticFile('ai_bubble/audio/cinematic_sub_boom.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={590} durationInFrames={70}>
        <Footage src="ai_bubble/assets/footage/nvl72_liquid_cooled_gpu_racks.mp4" dim={0.45} />
        <KineticWordPunch word="REPLACE YOUR JOB" badge="THE FEAR CAMPAIGN" enterFrame={0} durationInFrames={65} />
        <Audio src={staticFile('ai_bubble/audio/cinematic_sub_boom.wav')} volume={0.5} />
      </Sequence>

      {/* 660–750: Bloomberg MSFT Copilot $30 Enterprise Pricing (90f = 3.0s) */}
      <Sequence from={660} durationInFrames={90}>
        <Footage src="ai_bubble/assets/footage/msft_copilot_bloomberg_pricing.mp4" dim={0.20} />
        <SourceCredit text="Bloomberg Technology · Microsoft Copilot $30/User Pricing" from={10} top={50} right={80} />
      </Sequence>

      {/* 750–840: Microsoft 365 Copilot Enterprise Demo (90f = 3.0s) */}
      <Sequence from={750} durationInFrames={90}>
        <Footage src="ai_bubble/assets/footage/msft_copilot_word_prompt_demo.mp4" dim={0.20} />
        <SourceCredit text="Microsoft 365 Copilot · Enterprise AI Integration Demo" from={10} top={50} right={80} />
      </Sequence>

      {/* 840–1080: Strawberry Prompt Fail (240f = 8.0s) */}
      <Sequence from={840} durationInFrames={240}>
        <ArchivalCrop src="ai_bubble/images/bloomberg_terminal_screen_chart.jpg" durationInFrames={240} dim={0.55} />
        <StrawberryPromptFail enterFrame={5} stampFrame={55} />
      </Sequence>

      {/* 1080–1200: Altman Hearing Deliberation Cut (120f = 4.0s) */}
      <Sequence from={1080} durationInFrames={120}>
        <Footage src="ai_bubble/assets/footage/altman_cspan_close_deliberation.mp4" dim={0.20} />
        <SourceCredit text="U.S. Senate Oversight · Frontier Model Accuracy Testimony" from={10} top={50} right={80} />
      </Sequence>

      {/* 1200–1330: Document Reveal: OpenAI $5B Cash Burn (130f = 4.3s) */}
      <Sequence from={1200} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/ashburn_datacenters_aerial.jpg" durationInFrames={130} dim={0.45} />
        <DocumentHighlighter
          publication="WALL STREET JOURNAL"
          date="FINANCIAL AUDIT"
          badge="INTERNAL LEDGER"
          headline="OpenAI Projected to Lose Upwards of $5 Billion in Cash"
          highlightedText="Operating expenses skyrocketed while enterprise customer retention stalled across generative pilots"
          tailText=", forcing management to seek continuous emergency capital injections."
          delay={5}
          highlightDelay={20}
          duration={120}
        />
      </Sequence>

      {/* 1330–1440: Wall Street Bond Documents Cut (110f = 3.7s) */}
      <Sequence from={1330} durationInFrames={110}>
        <Footage src="ai_bubble/assets/footage/wall_street_debt_bond_documents.mp4" dim={0.25} />
        <SourceCredit text="SEC Filings · Convertible Note & Private Debt Facilities" from={10} top={50} right={80} />
      </Sequence>

      {/* 1440–1560: Kinetic Word Slam: YOU ARE BEING GASLIT (120f = 4.0s) */}
      <Sequence from={1440} durationInFrames={120}>
        <Footage src="ai_bubble/assets/footage/wall_street_liquidity_crisis_archival.mp4" dim={0.5} />
        <KineticWordPunch word="YOU ARE BEING GASLIT" badge="THE COLD REALITY" enterFrame={0} durationInFrames={110} />
        <Audio src={staticFile('ai_bubble/audio/cinematic_sub_boom.wav')} volume={0.6} />
      </Sequence>

      {/* 1560–1680: Cold Open Climax Title: THE $750 BILLION LIE (120f = 4.0s) */}
      <Sequence from={1560} durationInFrames={120}>
        <Footage src="ai_bubble/assets/footage/coreweave_blackwell_server_hall.mp4" dim={0.4} />
        <KineticWordPunch word="THE $750 BILLION LIE" subtitle="Silicon Valley's Most Expensive Shell Game" badge="AN INVESTIGATIVE REPORT" enterFrame={0} durationInFrames={115} />
        <SubscribeCallout enterFrame={15} durationInFrames={100} />
        {/* Click SFX for Subscribe Button at frame 57 */}
        <Sequence from={57} durationInFrames={30}>
          <Audio src={staticFile('ai_bubble/audio/camera_shutter_tick.wav')} volume={0.45} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 1: THE EMPEROR HAS NO CLOTHES (Frames 1680–3360)
// ==========================================
const ActOneScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {/* 0–245: Ed Zitron Unmuted Speech (8.1s) */}
      <Sequence from={0} durationInFrames={245}>
        <Footage src="ai_bubble/assets/footage/zitron_doac_misleading.mp4" dim={0.05} volume={0.85} />
        <ExhibitBadge
          subject="Ed Zitron · Technology Journalist & Analyst"
          source="The Diary of a CEO · AI Industry Accountability Audit"
          quote="They overstate what it can do and the underlying financials to the point that they are misleading the entire world."
          enterFrame={5}
        />
      </Sequence>

      {/* 245–1763: Rapid 3-5s Paced Cuts for Act 1 VO (1518f = 50.6s — full audio, no cutoff) */}
      <Sequence from={245} durationInFrames={1518}>
        <Audio src={staticFile('ai_bubble/audio/vo_v2_act1_no_clothes.mp3')} volume={1.0} />

        {/* Cut 1: NVIDIA H100 Rack (120f = 4.0s) */}
        <Sequence from={0} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/nvidiaH100_datacenter_rack.mp4" dim={0.20} />
          <SourceCredit text="NVIDIA H100 Supercluster · Thermal Load" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 2: B200 Superchip Macro (120f = 4.0s) */}
        <Sequence from={120} durationInFrames={120}>
          <ArchivalCrop src="ai_bubble/images/nvidia_blackwell_b200_superchip_2024.jpg" durationInFrames={120} dim={0.25} />
          <SourceCredit text="NVIDIA Blackwell B200 · 208 Billion Transistors" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 3: CoreWeave Liquid GPU Racks (120f = 4.0s) */}
        <Sequence from={240} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/coreweave_liquid_gpu_racks.mp4" dim={0.20} />
          <SourceCredit text="CoreWeave Specialized Cloud · Liquid Compute" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 4: Google TPU Cluster (120f = 4.0s) */}
        <Sequence from={360} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/google_tpu_v5p_cluster.mp4" dim={0.20} />
          <SourceCredit text="Google Cloud TPU v5p Pods · Custom Silicon" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 5: Google Cloud Datacenter Exterior (120f = 4.0s) */}
        <Sequence from={480} durationInFrames={120}>
          <ArchivalCrop src="ai_bubble/images/google_cloud_datacenter_2024.jpg" durationInFrames={120} dim={0.30} />
          <SourceCredit text="Google Cloud Hyperzone · Council Bluffs Campus" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 6: Meta Server Corridors (120f = 4.0s) */}
        <Sequence from={600} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/meta_server_corridors_bloomberg.mp4" dim={0.20} />
          <SourceCredit text="Meta Platforms · Grand Teton AI Cluster Corridor" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 7: Meta Menlo Park Headquarters (120f = 4.0s) */}
        <Sequence from={720} durationInFrames={120}>
          <ArchivalCrop src="ai_bubble/images/meta_1_hacker_way_menlo_park.jpg" durationInFrames={120} dim={0.30} />
          <SourceCredit text="Meta 1 Hacker Way · Silicon Valley Headquarters" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 8: Enterprise ROI Drop Card (200f = 6.6s) */}
        <Sequence from={840} durationInFrames={200}>
          <ArchivalCrop src="ai_bubble/images/institutional_trading_floor_desks.jpg" durationInFrames={200} dim={0.35} />
          <EnterpriseRoiDropCard enterFrame={10} />
        </Sequence>

        {/* Cut 9: BlackRock Trading Floor (120f = 4.0s) */}
        <Sequence from={1040} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/blackrock_trading_floor.mp4" dim={0.25} />
          <SourceCredit text="Institutional Asset Management · Enterprise IT Budget Audits" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 10: Gartner Research Document Reveal (170f = 5.6s) */}
        <Sequence from={1160} durationInFrames={170}>
          <ArchivalCrop src="ai_bubble/images/meta_headquarters_sign.jpg" durationInFrames={170} dim={0.4} />
          <DocumentHighlighter
            publication="GARTNER RESEARCH"
            date="ENTERPRISE AUDIT"
            badge="PILOT TERMINATION"
            headline="Corporate CIOs Cancel Generative AI Pilot Seats Over Zero ROI"
            highlightedText="Fewer than 24% of enterprise generative AI projects reached commercial production"
            tailText=", as organizations shifted IT spending toward local open-source models."
            delay={5}
            highlightDelay={20}
            duration={160}
          />
        </Sequence>

        {/* Cut 11: Datacenter Heavy Construction (188f = 6.3s — covers through end of Act 1 VO) */}
        <Sequence from={1330} durationInFrames={188}>
          <Footage src="ai_bubble/assets/footage/datacenter_heavy_construction.mp4" dim={0.20} />
          <SourceCredit text="Hyperscale Datacenter Construction · Capex Overhang" from={10} top={50} right={80} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 2: THE CIRCULAR SHELL GAME (Frames 3360–6020)
// ==========================================
const ActTwoScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {/* 0–231: Satya Nadella Unmuted Speech (7.7s) */}
      <Sequence from={0} durationInFrames={231}>
        <Footage src="ai_bubble/assets/footage/nadella_cnbc_stargate_openai.mp4" dim={0.05} volume={0.85} />
        <ExhibitBadge
          subject="Satya Nadella · CEO, Microsoft"
          source="CNBC Television · Stargate AI Partnership Briefing"
          quote="OpenAI APIs are exclusive to Azure going forward — nothing changes there."
          enterFrame={5}
        />
      </Sequence>

      {/* 231–2406: Fast Paced Cuts for Act 2 VO (2175f = 72.5s) */}
      <Sequence from={231} durationInFrames={2175}>
        <Audio src={staticFile('ai_bubble/audio/vo_v2_act2_shell_game.mp3')} volume={1.0} />

        {/* Cut 1: Nadella & Altman Handshake (120f = 4.0s) */}
        <Sequence from={0} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/msft_openai_devday_handshake.mp4" dim={0.20} />
          <SourceCredit text="OpenAI DevDay Keynote · Microsoft Cloud Exclusivity" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 2: MSFT OpenAI Partnership Archival Photo (120f = 4.0s) */}
        <Sequence from={120} durationInFrames={120}>
          <ArchivalCrop src="ai_bubble/images/msft_openai_partnership_briefing_2023.jpg" durationInFrames={120} dim={0.25} />
          <SourceCredit text="Microsoft & OpenAI Executive Briefing · $13B Investment" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 3: Altman Senate Deliberation (120f = 4.0s) */}
        <Sequence from={240} durationInFrames={120}>
          <Footage src="ai_bubble/assets/footage/altman_cspan_hearing_pan.mp4" dim={0.20} />
          <SourceCredit text="Capitol Hill · Non-Profit Board Restructuring" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 4: The Circular Shell Game (User AI Motion Animation - 900f = 30.0s) */}
        <Sequence from={360} durationInFrames={900}>
          <Video
            src={staticFile('ai_bubble/assets/footage/gemini_circular_shell_game.mp4')}
            volume={0}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <ChannelWatermarkBug />
          <SourceCredit text="Investigative Breakdown · The Circular Cloud Capital Loop" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 5: REAL 2024 NYSE Trading Floor (180f = 6.0s) */}
        <Sequence from={1260} durationInFrames={180}>
          <Footage src="ai_bubble/assets/footage/nyse_floor_timelapse.mp4" dim={0.20} />
          <SourceCredit text="New York Stock Exchange · Tech Multiple Expansion 2024" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 6: NYSE Traders Cheering (150f = 5.0s) */}
        <Sequence from={1440} durationInFrames={150}>
          <ArchivalCrop src="ai_bubble/images/nyse_closing_bell_traders_cheering.jpg" durationInFrames={150} dim={0.30} />
          <SourceCredit text="Wall Street Floor Traders · Tech Earnings Rally" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 7: Nasdaq Times Square Ticker Display (150f = 5.0s) */}
        <Sequence from={1590} durationInFrames={150}>
          <ArchivalCrop src="ai_bubble/images/nasdaq_marketsite_times_square_2024.jpg" durationInFrames={150} dim={0.30} />
          <SourceCredit text="NASDAQ MarketSite · Times Square Tech Index" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 8: CNBC Capex Spend Outpaces Growth (150f = 5.0s) */}
        <Sequence from={1740} durationInFrames={150}>
          <Footage src="ai_bubble/assets/footage/cnbc_ai_capex_spend_outpaces_growth.mp4" dim={0.25} />
          <SourceCredit text="CNBC Market Watch · AI Capital Expenditure Outpaces Revenue" from={10} top={50} right={80} />
        </Sequence>

        {/* Cut 9: OpenAI $21B Loss Document Highlighter (210f = 7.0s) */}
        <Sequence from={1890} durationInFrames={210}>
          <ArchivalCrop src="ai_bubble/images/openai_sf_mission_hq_2024.jpg" durationInFrames={210} dim={0.45} />
          <DocumentHighlighter
            publication="AUDITED INCOME STATEMENT"
            date="FISCAL RECORD"
            badge="DISCLOSED FILING"
            headline="OpenAI Operating Expenses Exceed $34 Billion in 12 Months"
            highlightedText="Core operating loss reached $20.92 Billion against $13.07 Billion in reported revenue"
            tailText=", with over $17 Billion flowing directly to Microsoft Azure server compute."
            delay={5}
            highlightDelay={20}
            duration={200}
          />
        </Sequence>

        {/* Cut 10: Goldman Sachs Manhattan Tower Climax (75f = 2.5s) */}
        <Sequence from={2100} durationInFrames={75}>
          <ArchivalCrop src="ai_bubble/images/goldman_sachs_200_west_facade_2024.jpg" durationInFrames={75} dim={0.30} />
          <SourceCredit text="Goldman Sachs Global Headquarters · 200 West Street Manhattan" from={10} top={50} right={80} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 3: THE HOSTAGE POWER GRID (Frames 6020–8240)
// ==========================================
const ActThreeScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <Audio src={staticFile('ai_bubble/audio/vo_v2_act3_power_bill.mp3')} volume={1.0} />

      {/* Cut 1: Dominion Energy 500kV Power Grid Lines (130f = 4.3s) */}
      <Sequence from={0} durationInFrames={130}>
        <Footage src="ai_bubble/assets/footage/power_substation_grid.mp4" dim={0.18} />
        <SourceCredit text="Dominion Energy 500kV Transmission Corridor · Virginia Grid" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 2: Power Substation Transformers Close (130f = 4.3s) */}
      <Sequence from={130} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/power_substation_500kv_transformers.jpg" durationInFrames={130} dim={0.25} />
        <SourceCredit text="High-Voltage Step-Down Substation · Data Center Alley" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 3: City Power Grid Night Drone (130f = 4.3s) */}
      <Sequence from={260} durationInFrames={130}>
        <Footage src="ai_bubble/assets/footage/city_power_grid_night.mp4" dim={0.20} />
        <SourceCredit text="PJM Regional Grid · Urban Baseload Capacity" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 4: Dominion Power Transmission Pylons Sunset (130f = 4.3s) */}
      <Sequence from={390} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/dominion_power_500kv_transmission_grid.jpg" durationInFrames={130} dim={0.25} />
        <SourceCredit text="Dominion Energy High-Capacity Pylon Lines" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 5: Three Mile Island Nuclear Plant Drone (150f = 5.0s) */}
      <Sequence from={520} durationInFrames={150}>
        <Footage src="ai_bubble/assets/footage/threemileisland_drone_news.mp4" dim={0.18} />
        <SourceCredit text="Constellation Energy · Three Mile Island Crane Clean Energy Center" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 6: TMI Unit 1 Reactor Drone Photo (130f = 4.3s) */}
      <Sequence from={670} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/tmi_unit1_drone_aerial.jpg" durationInFrames={130} dim={0.25} />
        <SourceCredit text="TMI Unit 1 Nuclear Reactor · 835 Megawatt Facility" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 7: Constellation Deal CNBC Breakdown (130f = 4.3s) */}
      <Sequence from={800} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/constellation_deal_cnbc_graphic.jpg" durationInFrames={130} dim={0.30} />
        <SourceCredit text="CNBC Broadcast · Microsoft 20-Year Nuclear Power Agreement" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 8: Constellation Energy CEO Press Announcement (150f = 5.0s) */}
      <Sequence from={930} durationInFrames={150}>
        <Footage src="ai_bubble/assets/footage/constellation_tmi_presser.mp4" dim={0.20} />
        <SourceCredit text="Constellation Energy Press Briefing · Nuclear Restart Plan" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 9: Substation High-Angle Aerial (120f = 4.0s) */}
      <Sequence from={1080} durationInFrames={120}>
        <ArchivalCrop src="ai_bubble/images/substation_high_angle_aerial.jpg" durationInFrames={120} dim={0.25} />
        <SourceCredit text="Substation Interconnection Facility · Transformer Yard" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 10: FERC Docket Rejection Document Reveal (220f = 7.3s) */}
      <Sequence from={1200} durationInFrames={220}>
        <ArchivalCrop src="ai_bubble/images/us_capitol_dusk_illuminated.jpg" durationInFrames={220} dim={0.45} />
        <DocumentHighlighter
          publication="FEDERAL ENERGY REGULATORY COMMISSION"
          date="DOCKET NO. ER24-2172"
          badge="FEDERAL ORDER"
          headline="Commission Rejects Behind-the-Meter Co-Location Agreement"
          highlightedText="Interconnection agreement would divert baseload nuclear power and shift transmission costs to residential consumers"
          tailText=", threatening regional grid reliability across PJM territory."
          delay={5}
          highlightDelay={20}
          duration={210}
        />
      </Sequence>

      {/* Cut 11: FERC Commission Hearing Room (140f = 4.6s) */}
      <Sequence from={1420} durationInFrames={140}>
        <ArchivalCrop src="ai_bubble/images/us_capitol_hearing_room_2023.jpg" durationInFrames={140} dim={0.30} />
        <SourceCredit text="Federal Regulatory Hearing Room · Washington D.C." from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 12: Meta Datacenter Steel Construction (150f = 5.0s) */}
      <Sequence from={1560} durationInFrames={150}>
        <Footage src="ai_bubble/assets/footage/meta_datacenter_construction_bloomberg.mp4" dim={0.20} />
        <SourceCredit text="Hyperscale Substation Tie-In Construction · Bloomberg Report" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 13: Residential Electric Smart Meter (150f = 5.0s) */}
      <Sequence from={1710} durationInFrames={150}>
        <ArchivalCrop src="ai_bubble/images/residential_electric_smart_meter.jpg" durationInFrames={150} dim={0.25} />
        <SourceCredit text="Residential Electric Meter · Grid Surcharge Impact" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 14: Substation Transformer Macro (150f = 5.0s) */}
      <Sequence from={1860} durationInFrames={150}>
        <ArchivalCrop src="ai_bubble/images/substation_transformer_close.jpg" durationInFrames={150} dim={0.25} />
        <SourceCredit text="Industrial Cooling Systems & Transformer Load" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 15: Endless Virginia Datacenter Field Campus (210f = 7.0s) */}
      <Sequence from={2010} durationInFrames={210}>
        <Footage src="ai_bubble/assets/footage/hyperscale_datacenter_field_campus.mp4" dim={0.20} />
        <SourceCredit text="Data Center Alley Campus Drone · Northern Virginia" from={10} top={50} right={80} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 4: THE 2026 DEPRECIATION CLIFF (Frames 8240–9987)
// ==========================================
const ActFourScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <Audio src={staticFile('ai_bubble/audio/vo_v2_act4_depreciation_cliff.mp3')} volume={1.0} />

      {/* Cut 1: "Every company is building, but here is the dirty accounting secret nobody wants to say out loud..." (207f = 6.9s) */}
      <Sequence from={0} durationInFrames={207}>
          <ArchivalCrop src="ai_bubble/images/silicon_valley_tech_campus_2024.jpg" durationInFrames={207} dim={0.35} />
          <DocumentHighlighter
            publication="U.S. SECURITIES & EXCHANGE COMMISSION"
            date="FORM 10-K · STATUTORY DISCLOSURE"
            badge="DIRTY ACCOUNTING SECRET"
            headline="Big Tech Extends Server Useful Life to Artificially Inflate Reported Profits"
            leadText="Facing massive GPU datacenter capex, hyperscalers quietly altered depreciation schedules on their balance sheets:"
            highlightedText="increased estimated useful life of server equipment from 3 to 6 years, saving $3.9 Billion in depreciation"
            tailText=", inflating quarterly earnings while masking physical hardware burn rates."
            sourceNote="SEC EDGAR Disclosures · Alphabet & Microsoft Annual Financial Statements"
            delay={8}
            highlightDelay={30}
            duration={195}
          />
        </Sequence>

        {/* Cut 2: "...when an airline buys an airplane, that jet flies for 25 years." (144f = 4.8s) */}
        <Sequence from={207} durationInFrames={144}>
          <Footage src="ai_bubble/assets/footage/commercial_airliner_flight.mp4" dim={0.15} />
          <SourceCredit text="Commercial Aviation · 25-Year Airframe Operating Life" from={8} top={50} right={80} />
        </Sequence>

        {/* Cut 3: "When an energy company builds a hydroelectric dam, it lasts 50 years." (159f = 5.3s) */}
        <Sequence from={351} durationInFrames={159}>
          <Footage src="ai_bubble/assets/footage/hydroelectric_dam_turbines.mp4" dim={0.15} />
          <SourceCredit text="Baseload Infrastructure · 50-Year Hydroelectric Dam Life" from={8} top={50} right={80} />
        </Sequence>

        {/* Cut 4: "An AI chip lasts three years. These $40,000 processors..." (121f = 4.0s) */}
        <Sequence from={510} durationInFrames={121}>
          <Footage src="ai_bubble/assets/footage/nvidia_blackwell_die_macro_2024.mp4" dim={0.15} />
          <SourceCredit text="NVIDIA AI Silicon Wafer · $40,000 Unit Cost · 3-Year Physical Life" from={8} top={50} right={80} />
        </Sequence>

        {/* Cut 5: "...run at boiling temperatures 24 hours a day, seven days a week. By year three, thermal fatigue and obsolescence make them useless." (296f = 9.9s) */}
        <Sequence from={631} durationInFrames={296}>
          <Footage src="ai_bubble/assets/footage/datacenter_high_density_gpu_racks_active.mp4" dim={0.20} />
          <SourceCredit text="High-Density Compute Clusters · 24/7 Thermal Operating Load" from={8} top={50} right={80} />
        </Sequence>

        {/* Cut 6: "Big tech has bought over $700 billion of these chips, but instead of expensing them over three years, they've stretched the accounting out to five and six years to keep their reported profits looking high." (403f = 13.4s) */}
        <Sequence from={927} durationInFrames={403}>
          <ArchivalCrop src="ai_bubble/images/msft_azure_cloud_server_hall.jpg" durationInFrames={403} dim={0.45} />
          <DepreciationCliff2026 enterFrame={10} />
        </Sequence>

        {/* Cut 7: "Around 2027, that hardware dies. Hundreds of billions of dollars of server hardware will have to be written off the books at once." (257f = 8.6s) */}
        <Sequence from={1330} durationInFrames={257}>
          <Footage src="ai_bubble/assets/footage/datacenter_hardware_decommission.mp4" dim={0.18} />
          <SourceCredit text="Hyperscale Datacenter Decommissioning · Massive Hardware Write-Downs" from={8} top={50} right={80} />
        </Sequence>

        {/* Cut 8: "When that depreciation cliff hits, the paper profits will vanish overnight." (161f = 5.4s) */}
        <Sequence from={1587} durationInFrames={161}>
          <Footage src="ai_bubble/assets/footage/cnbc_market_ai_contradictions_plunge.mp4" dim={0.15} />
          <SourceCredit text="CNBC Markets · Real-Time Tech Plunge & Multiple Compression" from={8} top={50} left={80} />
        </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 5: THE RECKONING & FINAL VERDICT (Frames 9987–12200)
// ==========================================
const ActFiveScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <Audio src={staticFile('ai_bubble/audio/vo_v2_act5_reckoning.mp3')} volume={1.0} />

      {/* Cut 1: Jensen Huang with Blackwell B200 on Stage at Computex 2025 (130f = 4.3s) */}
      <Sequence from={0} durationInFrames={130}>
        <Footage src="ai_bubble/assets/footage/huang_computex_blackwell_stage.mp4" dim={0.15} />
        <SourceCredit text="Jensen Huang · Computex Keynote — Blackwell GPU Platform" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 2: Jensen Huang Keynote Presentation Wide (130f = 4.3s) */}
      <Sequence from={130} durationInFrames={130}>
        <Footage src="ai_bubble/assets/footage/jensen_huang_b200_keynote_presentation.mp4" dim={0.18} />
        <SourceCredit text="NVIDIA GTC Stage · AI Enterprise Adoption Pitch" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 3: Hyperscale GPU Supercluster Photo (130f = 4.3s) */}
      <Sequence from={260} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/hyperscale_gpu_supercluster_2024.jpg" durationInFrames={130} dim={0.25} />
        <SourceCredit text="Hyperscale AI Supercluster · Tens of Thousands of GPUs" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 4: Fiber Optic Internet Cable Historical Comparison (130f = 4.3s) */}
      <Sequence from={390} durationInFrames={130}>
        <Footage src="ai_bubble/assets/footage/history_internet_fiber_cables.mp4" dim={0.18} />
        <SourceCredit text="Telecom Dark Fiber Bubble · Historical Infrastructure Parallel" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 5: Global Subsea Fiber Optic Cable Map (130f = 4.3s) */}
      <Sequence from={520} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/subsea_fiber_optic_global_cable.jpg" durationInFrames={130} dim={0.25} />
        <SourceCredit text="Global Subsea Optical Grid · 20-Year Useful Life" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 6: Goldman Sachs Tower Manhattan (130f = 4.3s) */}
      <Sequence from={650} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/goldman_sachs_tower_manhattan.jpg" durationInFrames={130} dim={0.30} />
        <SourceCredit text="Goldman Sachs Tower · 200 West Street Manhattan" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 7: NYSE Broad Facade Pan (150f = 5.0s) */}
      <Sequence from={780} durationInFrames={150}>
        <Footage src="ai_bubble/assets/footage/nyse_broad_facade_pan.mp4" dim={0.20} />
        <SourceCredit text="New York Stock Exchange · Wall Street Financial Hub" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 8: CNBC Hardware Studio Inspection (150f = 5.0s) */}
      <Sequence from={930} durationInFrames={150}>
        <Footage src="ai_bubble/assets/footage/nvidia_vs_cloud_chips_cnbc.mp4" dim={0.20} />
        <SourceCredit text="CNBC Broadcast · Enterprise GPU Architecture Inspection" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 9: NYSE Closing Bell Podium Shot (130f = 4.3s) */}
      <Sequence from={1080} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/nyse_closing_bell_podium_shot.jpg" durationInFrames={130} dim={0.30} />
        <SourceCredit text="NYSE Closing Bell Balcony · Corporate Executives" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 10: Federal Reserve Bank of New York (130f = 4.3s) */}
      <Sequence from={1210} durationInFrames={130}>
        <ArchivalCrop src="ai_bubble/images/federal_reserve_ny_liberty_street.jpg" durationInFrames={130} dim={0.30} />
        <SourceCredit text="Federal Reserve Bank of New York · Liberty Street" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 11: Final Evidence Dossier Card (200f = 6.6s) */}
      <Sequence from={1340} durationInFrames={200}>
        <ArchivalCrop src="ai_bubble/images/federal_hall_wall_street_washington.jpg" durationInFrames={200} dim={0.35} />
        <FinalEvidenceRecord enterFrame={10} />
      </Sequence>

      {/* Cut 12: Aligned Datacenter Drone Exterior (140f = 4.6s) */}
      <Sequence from={1540} durationInFrames={140}>
        <Footage src="ai_bubble/assets/footage/aligned_datacenter_exterior.mp4" dim={0.20} />
        <SourceCredit text="Hyperscale AI Datacenter · Physical Infrastructure Sunk Cost" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 13: Meta Datacenter Broadcast News (140f = 4.6s) */}
      <Sequence from={1680} durationInFrames={140}>
        <Footage src="ai_bubble/assets/footage/meta_datacenter_news.mp4" dim={0.20} />
        <SourceCredit text="Financial News Broadcast · Technology Cycle Reckoning" from={10} top={50} right={80} />
      </Sequence>

      {/* Cut 14: Stark Blackout Climax: IT WILL BE YOU. (161f = 5.4s) */}
      <Sequence from={1820} durationInFrames={161}>
        <AbsoluteFill style={{ backgroundColor: '#000000' }}>
          <KineticWordPunch word="IT WILL BE YOU." badge="THE FINAL VERDICT" enterFrame={5} durationInFrames={150} />
          <Audio src={staticFile('ai_bubble/audio/cinematic_sub_boom.wav')} volume={0.7} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// ==========================================
// OUTRO END CARD (Frames 11948–12200)
// ==========================================
const OutroScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <Audio src={staticFile('ai_bubble/audio/vo_end_card.mp3')} volume={1.0} />
      <Img
        src={staticFile('ai_bubble/images/dreams_untold_logo.jpg')}
        style={{ width: 140, height: 140, borderRadius: '50%', border: '3px solid #FF6B4A', marginBottom: 24 }}
      />
      <div style={{ fontSize: 36, fontWeight: 900, color: WHITE, letterSpacing: '0.04em', fontFamily: 'Inter, sans-serif' }}>
        DREAMS UNTOLD
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: PEACH, marginTop: 8, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        INVESTIGATIVE DOCUMENTARIES
      </div>
      <div style={{ marginTop: 28, padding: '12px 32px', backgroundColor: CORAL, borderRadius: 30, color: WHITE, fontSize: 18, fontWeight: 800 }}>
        SUBSCRIBE FOR NEXT INVESTIGATION
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// MASTER EXPORT COMPOSITION
// ==========================================
export const AIBubbleVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {/* Background Cinematic Soundtrack */}
      <Sequence from={0} durationInFrames={3443}>
        <Audio src={staticFile('ai_bubble/audio/track_01_midnight_audit.mp3')} volume={0.20} />
      </Sequence>
      <Sequence from={3443} durationInFrames={4626}>
        <Audio src={staticFile('ai_bubble/audio/track_02_analytical_ledger.mp3')} volume={0.20} />
      </Sequence>
      <Sequence from={8069} durationInFrames={3981}>
        <Audio src={staticFile('ai_bubble/audio/track_04_weight_of_evidence.mp3')} volume={0.22} />
      </Sequence>

      {/* Acts Structured Sequences */}
      <Sequence from={TIMING_V2.HOOK_START} durationInFrames={TIMING_V2.HOOK_DURATION}>
        <HookScene />
      </Sequence>

      <Sequence from={TIMING_V2.ACT1_START} durationInFrames={TIMING_V2.ACT1_DURATION}>
        <ActOneScene />
      </Sequence>

      <Sequence from={TIMING_V2.ACT2_START} durationInFrames={TIMING_V2.ACT2_DURATION}>
        <ActTwoScene />
      </Sequence>

      <Sequence from={TIMING_V2.ACT3_START} durationInFrames={TIMING_V2.ACT3_DURATION}>
        <ActThreeScene />
      </Sequence>

      <Sequence from={TIMING_V2.ACT4_START} durationInFrames={TIMING_V2.ACT4_DURATION}>
        <ActFourScene />
      </Sequence>

      <Sequence from={TIMING_V2.ACT5_START} durationInFrames={TIMING_V2.ACT5_DURATION}>
        <ActFiveScene />
      </Sequence>

      <Sequence from={TIMING_V2.OUTRO_START} durationInFrames={TIMING_V2.OUTRO_DURATION}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
