import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  interpolate,
} from 'remotion';

import { THEME, ACTS_METADATA } from './constants';
import { BackgroundVideoLayer } from './BackgroundVideoLayer';
import { HUDOverlayCard } from './HUDOverlayCard';

// Authentic Brand Logos
import {
  ClaudeLogo,
  OpenRouterLogo,
  LinuxLogo,
  TelegramLogo,
  WisprLogo,
  TriggerDevLogo,
  AppleLogo,
  GoogleLogo,
  OpenAILogo,
  TerminalIcon,
} from '../motion_master/shared/BrandLogos';

// Motion Master 25 Patterns
import { PricingSaaSKillerMatrix } from '../motion_master/patterns/benchmarks/PricingSaaSKillerMatrix';
import { ParallaxToolOrbit } from '../motion_master/patterns/workflows/ParallaxToolOrbit';
import { Dave2DSpecsTable } from '../motion_master/patterns/hardware/Dave2DSpecsTable';
import { SpeedAndThroughputTachometer } from '../motion_master/patterns/benchmarks/SpeedAndThroughputTachometer';
import { NaturalActionPromptBar } from '../motion_master/patterns/conversion/NaturalActionPromptBar';
import { DecisionVerdictMatrix } from '../motion_master/patterns/conversion/DecisionVerdictMatrix';
import { EndScreenBridgePortal } from '../motion_master/patterns/conversion/EndScreenBridgePortal';
import { THEMES } from '../motion_master/themes';

// Total video duration: 10,968 frames (365.6s @ 30 FPS = 6m 05s)
export const AI_TOOLS_ZERO_SAAS_DURATION = 10968;

export const AiToolsZeroSaasMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg, color: THEME.textPrimary }}>
      {/* 0. Low-volume subtle documentary background soundtrack (8% volume) */}
      <Audio
        src={staticFile('claude_duet/assets/audio/master_documentary_soundtrack.mp3')}
        volume={0.08}
        loop
      />

      {/* =========================================================================
          ACT 01: THE VALUE LOCK & $180/MO SAAS TAX AUDIT
          Frames: 0 -> 786 (26.2s)
          Audio: act01_hook_value_lock.mp3
          Visual: PricingSaaSKillerMatrix (frames 0-350) -> Real 1080p B-roll (350-786)
          ========================================================================= */}
      <Sequence from={0} durationInFrames={786}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act01_hook_value_lock.mp3')} />

        {/* 30% Motion Graphic: Pricing SaaS Killer Matrix */}
        <Sequence from={0} durationInFrames={360}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/00_intro_hook_broll.mp4"
            isFrosted={true}
            blurAmount={18}
            dimOpacity={0.78}
          />
          <PricingSaaSKillerMatrix
            theme={THEMES.openaiSlate}
            title="THE $180/MO AI SUBSCRIPTION TRAP"
            subtitle="WHY FIXED MONTHLY SEAT LICENSES ARE BURNING YOUR RUNWAY"
            categoryBadge="FINANCIAL AUDIT · 2026"
            saasStack={[
              { name: 'ChatGPT Plus', category: 'General Chat & Reasoning', price: 20, color: '#10A37F' },
              { name: 'Claude Pro', category: 'Artifacts & Coding Context', price: 20, color: '#D97757' },
              { name: 'Midjourney Std', category: 'Diffusion Media Rendering', price: 30, color: '#A855F7' },
              { name: 'Zapier Automation', category: 'Automated Webhook Runs', price: 50, color: '#FF4A00' },
              { name: 'Specialized SaaS', category: 'PDF & File Parser Tools', price: 60, color: '#6366F1' },
            ]}
            apiModel={{
              name: '7 Pay-Per-Use Tools',
              rateLabel: 'Claude Code + OpenRouter + Cloud VPS',
              actualMonthlyBill: 14.20,
              tokensPerMonth: 'Pay Only for Exact Seconds Used',
              latency: 'Instant Local Terminal Execution',
            }}
          />
        </Sequence>

        {/* 70% Real 1080p Hands-On Footage with HUD */}
        <Sequence from={350} durationInFrames={436}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/00_intro_hook_broll.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act01_hook_value_lock.badge}
            toolName={ACTS_METADATA.act01_hook_value_lock.toolName}
            headline={ACTS_METADATA.act01_hook_value_lock.headline}
            metricLabel={ACTS_METADATA.act01_hook_value_lock.metricLabel}
            metricValue={ACTS_METADATA.act01_hook_value_lock.metricValue}
            costLabel={ACTS_METADATA.act01_hook_value_lock.costLabel}
            costValue={ACTS_METADATA.act01_hook_value_lock.costValue}
            logoComponent={<OpenAILogo size={28} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 02: THE OPEN LOOP & 7-TOOL ORBIT
          Frames: 786 -> 1692 (30.2s, 906 frames)
          Audio: act02_open_loop_overview.mp3
          Visual: ParallaxToolOrbit with 7 authentic vector brand logos in 3D
          ========================================================================= */}
      <Sequence from={786} durationInFrames={906}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act02_open_loop_overview.mp3')} />
        <BackgroundVideoLayer isFrosted={false} />
        <ParallaxToolOrbit
          theme={THEMES.anthropicObsidian}
          heroTitle="7 PAY-PER-USE ENGINES"
          heroSubtitle="Replace $180/mo in bloated subscriptions with raw compute infrastructure."
          pillBadgeText="ZERO-SAAS STACK ARCHITECTURE"
          stats={[
            { label: 'Old SaaS Total', value: '$180.00 / mo', color: '#ef4444' },
            { label: 'Raw Compute Stack', value: '$14.20 / mo', color: '#10b981' },
            { label: 'Monthly Savings', value: '92.4%', color: '#06b6d4' },
          ]}
        />
      </Sequence>

      {/* =========================================================================
          ACT 03: TOOL 1 — CLAUDE CODE CLI
          Frames: 1692 -> 3116 (47.5s, 1424 frames)
          Audio: act03_tool1_claude_code.mp3
          Visual: Dave2D Spec Matrix (frames 0-380) -> Real 1080p Terminal Footage (380-1424)
          ========================================================================= */}
      <Sequence from={1692} durationInFrames={1424}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act03_tool1_claude_code.mp3')} />

        {/* 30% Motion Graphic: Dave2D Minimalist Spec Matrix */}
        <Sequence from={0} durationInFrames={400}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/01_claude_code_terminal.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.80}
          />
          <Dave2DSpecsTable
            theme={THEMES.anthropicObsidian}
            title="TOOL 01: ANTHROPIC CLAUDE CODE"
            subtitle="TERMINAL-NATIVE AUTONOMOUS SOFTWARE ENGINEERING AGENT"
            rows={[
              { label: 'Execution Environment', value: 'Direct Local Terminal / Shell', highlight: true },
              { label: 'Git & Repository Awareness', value: 'Full Monorepo Context & Commit Logs', highlight: false },
              { label: 'Invoice Parser Benchmark', value: 'Built & Debugged in 92 Seconds', highlight: true },
              { label: 'Total Task API Cost', value: '$0.12 in Input/Output Tokens', highlight: true },
              { label: 'Eliminated SaaS Fee', value: '-$80/mo Specialized Tools', highlight: false },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p Terminal Footage */}
        <Sequence from={380} durationInFrames={1044}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/01_claude_code_terminal.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act03_tool1_claude_code.badge}
            toolName={ACTS_METADATA.act03_tool1_claude_code.toolName}
            headline={ACTS_METADATA.act03_tool1_claude_code.headline}
            metricLabel={ACTS_METADATA.act03_tool1_claude_code.metricLabel}
            metricValue={ACTS_METADATA.act03_tool1_claude_code.metricValue}
            costLabel={ACTS_METADATA.act03_tool1_claude_code.costLabel}
            costValue={ACTS_METADATA.act03_tool1_claude_code.costValue}
            logoComponent={<ClaudeLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 04: TOOL 2 — OPENROUTER MULTI-MODEL ROUTING
          Frames: 3116 -> 4503 (46.2s, 1387 frames)
          Audio: act04_tool2_openrouter.mp3
          Visual: Dave2D Spec Matrix (frames 0-360) -> Real 1080p Dashboard Footage (360-1387)
          ========================================================================= */}
      <Sequence from={3116} durationInFrames={1387}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act04_tool2_openrouter.mp3')} />

        {/* 30% Motion Graphic: Dave2D Spec Table */}
        <Sequence from={0} durationInFrames={380}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/02_openrouter_dashboard.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.80}
          />
          <Dave2DSpecsTable
            theme={THEMES.devTerminal}
            title="TOOL 02: OPENROUTER UNIFIED API"
            subtitle="500+ MODELS · SINGLE API KEY · AUTOMATIC OUTAGE FAILOVER"
            rows={[
              { label: 'Supported AI Models', value: '500+ Frontier & Open-Source Models', highlight: true },
              { label: 'Provider Redundancy', value: '80+ Verified Infrastructure Providers', highlight: false },
              { label: 'Failover Mechanics', value: 'Zero-Downtime Fallback to Claude/Gemini', highlight: true },
              { label: 'Billing Model', value: 'Unified Wholesale Balance · Zero Subscriptions', highlight: true },
              { label: 'Savings vs Multiple SaaS', value: 'Pay Only for Exact Tokens Generated', highlight: false },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p OpenRouter Dashboard Footage */}
        <Sequence from={360} durationInFrames={1027}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/02_openrouter_dashboard.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act04_tool2_openrouter.badge}
            toolName={ACTS_METADATA.act04_tool2_openrouter.toolName}
            headline={ACTS_METADATA.act04_tool2_openrouter.headline}
            metricLabel={ACTS_METADATA.act04_tool2_openrouter.metricLabel}
            metricValue={ACTS_METADATA.act04_tool2_openrouter.metricValue}
            costLabel={ACTS_METADATA.act04_tool2_openrouter.costLabel}
            costValue={ACTS_METADATA.act04_tool2_openrouter.costValue}
            logoComponent={<OpenRouterLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 05: TOOL 3 — CLOUD VPS (ALWAYS-ON LINUX AGENT)
          Frames: 4503 -> 5652 (38.3s, 1149 frames)
          Audio: act05_tool3_cloud_vps.mp3
          Visual: Dave2D Spec Matrix (frames 0-250) -> Real 1080p Linux VPS Footage (250-1149)
          ========================================================================= */}
      <Sequence from={4503} durationInFrames={1149}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act05_tool3_cloud_vps.mp3')} />

        {/* 30% Motion Graphic */}
        <Sequence from={0} durationInFrames={280}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/03_cloud_vps_linux.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.82}
          />
          <Dave2DSpecsTable
            theme={THEMES.nvidiaFoundryCarbon}
            title="TOOL 03: DEDICATED CLOUD VPS"
            subtitle="ALWAYS-ON LINUX SERVER · RUNS WHEN YOUR LAPTOP IS ASLEEP"
            rows={[
              { label: 'Uptime Reliability', value: '24/7/365 Non-Stop Background Runtime', highlight: true },
              { label: 'Laptop Lid Problem', value: 'Solved: Automations Never Disconnect', highlight: true },
              { label: 'Monthly Compute Cost', value: '$5.99 / Month (Hetzner / Hostinger)', highlight: true },
              { label: 'Workloads Handled', value: 'Webhooks, Market Scrapers, Git Sync', highlight: false },
              { label: 'Equivalent Human Labor', value: 'Full-Time Digital Employee That Never Sleeps', highlight: false },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p Linux VPS Footage */}
        <Sequence from={250} durationInFrames={899}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/03_cloud_vps_linux.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act05_tool3_cloud_vps.badge}
            toolName={ACTS_METADATA.act05_tool3_cloud_vps.toolName}
            headline={ACTS_METADATA.act05_tool3_cloud_vps.headline}
            metricLabel={ACTS_METADATA.act05_tool3_cloud_vps.metricLabel}
            metricValue={ACTS_METADATA.act05_tool3_cloud_vps.metricValue}
            costLabel={ACTS_METADATA.act05_tool3_cloud_vps.costLabel}
            costValue={ACTS_METADATA.act05_tool3_cloud_vps.costValue}
            logoComponent={<LinuxLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 06: TOOL 4 — TELEGRAM AGENT BOT
          Frames: 5652 -> 6705 (35.1s, 1053 frames)
          Audio: act06_tool4_telegram_bot.mp3
          Visual: Mobile Spec HUD (frames 0-220) -> Real 1080p Telegram Footage (220-1053)
          ========================================================================= */}
      <Sequence from={5652} durationInFrames={1053}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act06_tool4_telegram_bot.mp3')} />

        {/* 30% Motion Graphic */}
        <Sequence from={0} durationInFrames={240}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/04_telegram_mobile_agent.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.82}
          />
          <Dave2DSpecsTable
            theme={THEMES.googleQuantum}
            title="TOOL 04: TELEGRAM AGENT BOT"
            subtitle="MOBILE CONTROL PLANE · DISPATCH CLOUD TASKS FROM YOUR PHONE"
            rows={[
              { label: 'Interface Architecture', value: 'Zero Custom Mobile App Bloat', highlight: false },
              { label: 'Trigger Mechanism', value: 'Audio Voice Memos & Instant Text Commands', highlight: true },
              { label: 'Airport Gate Example', value: 'Audit Logs & PDF Revenue Summary in 20s', highlight: true },
              { label: 'Platform Cost', value: '$0.00 (Native Telegram Bot API)', highlight: true },
              { label: 'Security Handshake', value: 'Direct SSH / WebSocket Cloud Bridge', highlight: false },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p Telegram Footage */}
        <Sequence from={220} durationInFrames={833}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/04_telegram_mobile_agent.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act06_tool4_telegram_bot.badge}
            toolName={ACTS_METADATA.act06_tool4_telegram_bot.toolName}
            headline={ACTS_METADATA.act06_tool4_telegram_bot.headline}
            metricLabel={ACTS_METADATA.act06_tool4_telegram_bot.metricLabel}
            metricValue={ACTS_METADATA.act06_tool4_telegram_bot.metricValue}
            costLabel={ACTS_METADATA.act06_tool4_telegram_bot.costLabel}
            costValue={ACTS_METADATA.act06_tool4_telegram_bot.costValue}
            logoComponent={<TelegramLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 07: RETENTION SUBSCRIBE PROMPT (AT MINUTE 3:43 — STUDIO STANDARD)
          Frames: 6705 -> 7102 (13.2s, 397 frames)
          Audio: act07_subscribe_prompt.mp3
          Visual: NaturalActionPromptBar (Broadcast prompt with animated bell)
          ========================================================================= */}
      <Sequence from={6705} durationInFrames={397}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act07_subscribe_prompt.mp3')} />
        <BackgroundVideoLayer isFrosted={false} />
        <NaturalActionPromptBar
          channelName="Dreams Untold"
          handle="@DreamsUntold"
          subscriberCount="Building the Future of Autonomous Code"
          promptText="Subscribe for weekly token economics, production architectures, and zero fluff"
          position="bottom-center"
          durationInFrames={397}
          subscribeFrame={60}
          bellRingFrame={100}
          autoConvert={true}
          theme={THEMES.anthropicObsidian}
        />
      </Sequence>

      {/* =========================================================================
          ACT 08: TOOL 5 — WISPR FLOW (180 WPM VOICE DICTATION)
          Frames: 7102 -> 8230 (37.6s, 1128 frames)
          Audio: act08_tool5_wispr_flow.mp3
          Visual: Speed & Throughput Tachometer (frames 0-280) -> Real 1080p Dictation (280-1128)
          ========================================================================= */}
      <Sequence from={7102} durationInFrames={1128}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act08_tool5_wispr_flow.mp3')} />

        {/* 30% Motion Graphic: Speed Tachometer */}
        <Sequence from={0} durationInFrames={300}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/05_wispr_flow_dictation.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.80}
          />
          <SpeedAndThroughputTachometer
            theme={THEMES.appleKeynoteWhite}
            title="HUMAN-AI BANDWIDTH COMPARISON"
            subtitle="ELIMINATING KEYBOARD FRICTION ACROSS SLACK, VS CODE & GMAIL"
            currentThroughput={184}
            maxThroughput={220}
            metricLabel="WORDS PER MINUTE"
            statusText="3.6X FASTER THAN MANUAL KEYBOARD TYPING"
            comparisonLabel="Average Human Keyboard Speed: 50 WPM"
          />
        </Sequence>

        {/* 70% Real 1080p Wispr Flow Dictation Footage */}
        <Sequence from={280} durationInFrames={848}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/05_wispr_flow_dictation.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act08_tool5_wispr_flow.badge}
            toolName={ACTS_METADATA.act08_tool5_wispr_flow.toolName}
            headline={ACTS_METADATA.act08_tool5_wispr_flow.headline}
            metricLabel={ACTS_METADATA.act08_tool5_wispr_flow.metricLabel}
            metricValue={ACTS_METADATA.act08_tool5_wispr_flow.metricValue}
            costLabel={ACTS_METADATA.act08_tool5_wispr_flow.costLabel}
            costValue={ACTS_METADATA.act08_tool5_wispr_flow.costValue}
            logoComponent={<WisprLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 09: TOOL 6 — KIE.AI GENERATIVE MEDIA WHOLESALE
          Frames: 8230 -> 9345 (37.2s, 1115 frames)
          Audio: act09_tool6_kie_ai.mp3
          Visual: Dave2D Spec Matrix (frames 0-260) -> Real 1080p Kie.ai Footage (260-1115)
          ========================================================================= */}
      <Sequence from={8230} durationInFrames={1115}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act09_tool6_kie_ai.mp3')} />

        {/* 30% Motion Graphic */}
        <Sequence from={0} durationInFrames={280}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/06_kie_ai_generation.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.80}
          />
          <Dave2DSpecsTable
            theme={THEMES.voxDossier}
            title="TOOL 06: KIE.AI MEDIA HUB"
            subtitle="PAY-PER-RENDER MEDIA GENERATION · ZERO MONTHLY LOCK-IN"
            rows={[
              { label: 'Available AI Models', value: 'Google Veo, Kling, Seedance, Flux Pro', highlight: true },
              { label: 'Per-Render Cost', value: '$0.08 Per Generation (Direct Token API)', highlight: true },
              { label: 'Traditional SaaS Cost', value: '$30 - $60 / Month (Midjourney, Runway)', highlight: false },
              { label: 'Utilization Reality', value: 'Used 3 Days/Week = Paying 70% Waste', highlight: false },
              { label: 'Monthly Savings', value: 'Saves ~$25-$50 / Mo on Idle Subscriptions', highlight: true },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p Kie.ai Footage */}
        <Sequence from={260} durationInFrames={855}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/06_kie_ai_generation.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act09_tool6_kie_ai.badge}
            toolName={ACTS_METADATA.act09_tool6_kie_ai.toolName}
            headline={ACTS_METADATA.act09_tool6_kie_ai.headline}
            metricLabel={ACTS_METADATA.act09_tool6_kie_ai.metricLabel}
            metricValue={ACTS_METADATA.act09_tool6_kie_ai.metricValue}
            costLabel={ACTS_METADATA.act09_tool6_kie_ai.costLabel}
            costValue={ACTS_METADATA.act09_tool6_kie_ai.costValue}
            logoComponent={<GoogleLogo size={28} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 10: TOOL 7 — TRIGGER.DEV V3 (SERVERLESS TYPESCRIPT)
          Frames: 9345 -> 10598 (41.8s, 1253 frames)
          Audio: act10_tool7_trigger_dev.mp3
          Visual: Dave2D Spec Matrix (frames 0-260) -> Real 1080p Trigger.dev (260-1253)
          ========================================================================= */}
      <Sequence from={9345} durationInFrames={1253}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act10_tool7_trigger_dev.mp3')} />

        {/* 30% Motion Graphic */}
        <Sequence from={0} durationInFrames={280}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/07_trigger_dev_pipelines.mp4"
            isFrosted={true}
            blurAmount={16}
            dimOpacity={0.80}
          />
          <Dave2DSpecsTable
            theme={THEMES.devTerminal}
            title="TOOL 07: TRIGGER.DEV V3"
            subtitle="TYPESCRIPT BACKGROUND JOB ORCHESTRATION & CRON QUEUES"
            rows={[
              { label: 'Language & Paradigm', value: '100% Native TypeScript · Deterministic Code', highlight: true },
              { label: 'DevOps Overhead', value: 'Zero Server Maintenance · Serverless Executions', highlight: false },
              { label: 'Generous Free Tier', value: '$5 Free Monthly Compute (100K+ Runs)', highlight: true },
              { label: 'Zapier Comparison', value: 'Replaces $50/mo Tier with Free Compute', highlight: true },
              { label: 'Architectural Role', value: 'Deterministic Spine That Calls AI Only When Needed', highlight: false },
            ]}
          />
        </Sequence>

        {/* 70% Real 1080p Trigger.dev Footage */}
        <Sequence from={260} durationInFrames={993}>
          <BackgroundVideoLayer
            videoSrc="ai_tools_zero_saas/assets/footage/07_trigger_dev_pipelines.mp4"
            isFrosted={false}
          />
          <HUDOverlayCard
            badge={ACTS_METADATA.act10_tool7_trigger_dev.badge}
            toolName={ACTS_METADATA.act10_tool7_trigger_dev.toolName}
            headline={ACTS_METADATA.act10_tool7_trigger_dev.headline}
            metricLabel={ACTS_METADATA.act10_tool7_trigger_dev.metricLabel}
            metricValue={ACTS_METADATA.act10_tool7_trigger_dev.metricValue}
            costLabel={ACTS_METADATA.act10_tool7_trigger_dev.costLabel}
            costValue={ACTS_METADATA.act10_tool7_trigger_dev.costValue}
            logoComponent={<TriggerDevLogo size={32} />}
          />
        </Sequence>
      </Sequence>

      {/* =========================================================================
          ACT 11: FINAL SCORECARD & NEXT VIDEO OUTRO BRIDGE
          Frames: 10598 -> 10968 (12.3s, 370 frames)
          Audio: act11_scorecard_bridge.mp3
          Visual: DecisionVerdictMatrix (frames 0-210) -> EndScreenBridgePortal (210-370)
          ========================================================================= */}
      <Sequence from={10598} durationInFrames={370}>
        <Audio src={staticFile('ai_tools_zero_saas/assets/audio/act11_scorecard_bridge.mp3')} />

        {/* Final Stack Scorecard Verdict */}
        <Sequence from={0} durationInFrames={220}>
          <BackgroundVideoLayer isFrosted={false} />
          <DecisionVerdictMatrix
            productName="ZERO-SAAS AI STACK (2026)"
            tagline="The 7-Tool Pay-Per-Use Engineering Architecture"
            score={9.8}
            maxScore={10}
            badge="FINAL VERDICT & SCORECARD"
            priceLabel="$14.20 / MO (SAVES $1,989 / YR)"
            pros={[
              'Replaces $180/mo fixed seat licenses with 100% pay-per-use APIs',
              'Claude Code CLI executes complex tasks in terminal under 92 seconds',
              'OpenRouter consolidates 500+ models with automatic outage failover',
              'Trigger.dev + Cloud VPS provides 24/7 background automation for <$6/mo',
            ]}
            cons={[
              'Requires basic command-line comfort (no point-and-click GUI wrapper)',
              'Must monitor API keys to prevent accidental infinite agent loops',
            ]}
            whoShouldBuy="Developers, solo founders, and technical creators paying >$100/mo for idle AI subscriptions"
            whoShouldSkip="Casual users who only ask 2 questions a day in a basic browser chat box"
            theme={THEMES.anthropicObsidian}
          />
        </Sequence>

        {/* Next Video Bridge (Eliminating the End Cliff) */}
        <Sequence from={215} durationInFrames={155}>
          <BackgroundVideoLayer isFrosted={false} />
          <EndScreenBridgePortal
            nextVideoTitle="Chaining Claude Code Directly Into Trigger.dev: Building 24/7 Agents"
            nextVideoDuration="11:45"
            nextVideoCategory="PRODUCTION ARCHITECTURE DEEP DIVE"
            bridgeDescription="Watch how we deploy Claude Code CLI as an autonomous webhook worker that builds and deploys code while we sleep."
            kicker="CLICK TO WATCH UP NEXT"
            countdownSeconds={5}
            channelName="Dreams Untold"
            durationInFrames={155}
            theme={THEMES.devTerminal}
          />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
