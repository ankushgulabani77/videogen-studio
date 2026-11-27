import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { PremiumStudioShortBacking } from './PremiumStudioShortBacking';
import { FloatingVideoCard } from './FloatingVideoCard';
import { KineticBlurTranscript } from './KineticBlurTranscript';
import { TokenPriceShockCard } from './TokenPriceShockCard';
import { ThroughputAndContextFaceoff } from './ThroughputAndContextFaceoff';
import { InteractiveCursorConfigRouter } from './InteractiveCursorConfigRouter';
import { StudioEndCard } from './StudioEndCard';
import { DarkTactileWindowMockup } from './DarkTactileWindowMockup';

export const AWESOME_FREE_LLMS_SHORT_DURATION = 1680; // 56.00s @ 30fps

export const AwesomeFreeLlmShortMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F6F6F4', overflow: 'hidden' }}>
      {/* Warm Editorial Studio Canvas with Persistent Footer */}
      <PremiumStudioShortBacking
        accentColor="#059669"
        watermarkText="dreamsuntold.media"
        watermarkSvg={
          <svg width="480" height="480" viewBox="0 0 24 24" fill="#111111">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        }
      >
        {/* ========================================================
            SCENE 1A (0 to 134 / 0.0s – 4.46s): Hook Part 1
            VO: "You're probably burning $50 a month on AI API credits..."
            ======================================================== */}
        <Sequence from={0} durationInFrames={134}>
          {/* Top Hook Headline: Y: 180 to Y: 420 */}
          <div
            style={{
              position: 'absolute',
              top: 180,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={56}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: "You're", startFrame: 0 },
                    { word: 'probably', startFrame: 7 },
                    { word: 'burning', startFrame: 17 },
                  ],
                },
                {
                  words: [
                    {
                      word: '$50 A MONTH',
                      startFrame: 28,
                      isHero: true,
                      isBold: true,
                    },
                  ],
                },
              ]}
            />
          </div>

          {/* Centered Floating Hero Card: Golden Center Y: 560 to Y: 1080 */}
          <FloatingVideoCard
            state="HERO"
            top={560}
            width={860}
            height={520}
            showAccents={true}
            accentColor="#EF4444"
            customComponent={<TokenPriceShockCard />}
          />

          {/* Bottom Headline: "on AI API credits" Spans Y: 1160 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 1160,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <KineticBlurTranscript
              fontSize={54}
              align="center"
              gap={14}
              lines={[
                {
                  words: [
                    { word: 'on', startFrame: 67 },
                    { word: 'AI', startFrame: 86, isBold: true },
                    { word: 'API', startFrame: 100, isBold: true },
                    { word: 'credits', startFrame: 119, isBold: true },
                  ],
                },
              ]}
            />

            {/* Contrast Capsule */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(239, 68, 68, 0.3)',
                borderRadius: 100,
                padding: '12px 28px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                marginTop: 6,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <span style={{ color: '#EF4444', fontSize: 16, fontWeight: 800 }}>
                AVERAGE DEV BILL: $50/MO
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 1B (134 to 205 / 4.46s – 6.83s): Hook Part 2
            VO: "...for models that are literally free right now."
            ======================================================== */}
        <Sequence from={134} durationInFrames={71}>
          {/* Top Headline: Y: 200 to Y: 420 */}
          <div
            style={{
              position: 'absolute',
              top: 200,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={56}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: 'for', startFrame: 0 }, // 134 - 134
                    { word: 'models', startFrame: 6, isBold: true }, // 140 - 134
                    { word: 'that', startFrame: 15 }, // 149 - 134
                    { word: 'are', startFrame: 23 }, // 157 - 134
                  ],
                },
              ]}
            />
          </div>

          {/* Centered Floating Hero Card: Golden Center Y: 560 to Y: 1080 */}
          <FloatingVideoCard
            state="HERO"
            top={560}
            width={860}
            height={520}
            showAccents={true}
            accentColor="#059669"
            customComponent={<TokenPriceShockCard />}
          />

          {/* Bottom Headline: "LITERALLY FREE right now." Spans Y: 1140 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 1140,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <KineticBlurTranscript
              fontSize={54}
              align="center"
              gap={14}
              lines={[
                {
                  words: [
                    {
                      word: 'LITERALLY FREE',
                      startFrame: 25, // 159 - 134
                      isHero: true,
                      isBold: true,
                    },
                  ],
                },
                {
                  words: [
                    { word: 'right', startFrame: 47 }, // 181 - 134
                    { word: 'now.', startFrame: 54, isBold: true }, // 188 - 134
                  ],
                },
              ]}
            />

            {/* Contrast Capsule */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(5, 150, 105, 0.3)',
                borderRadius: 100,
                padding: '12px 28px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                marginTop: 6,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#059669' }} />
              <span style={{ color: '#059669', fontSize: 16, fontWeight: 800 }}>
                130+ ENDPOINTS ➔ $0.00 COST
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 2 (205 to 510 / 6.83s – 17.0s): TEMPLATE 3: TopCardStarList
            VO: "An open source collective catalogued over 130 production LLM endpoints across 40 infrastructure providers with permanent zero credit card tiers."
            ======================================================== */}
        <Sequence from={205} durationInFrames={305}>
          {/* Top Docked Video Window: Y: 180 to Y: 708 */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={180}
            width={940}
            height={528}
            badgeText="VERIFIED GITHUB DIRECTORY"
            accentColor="#059669"
            showAccents={true}
            customComponent={
              <DarkTactileWindowMockup
                videoSrc="awesome_free_llms/assets/footage/scene1_github_pro.mp4"
                width={940}
                height={528}
                urlPill="github.com/open-free-llm-api/awesome-freellm-apis"
                badgeText="130+ PRODUCTION ENDPOINTS"
              />
            }
          />

          {/* Staggered ✦ Rows Below Docked Card: Local frames relative to 205
              Comfortably fills Y: 760 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 760,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="left"
              gap={44}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#059669',
                  words: [
                    { word: 'Catalogued', startFrame: 43, isBold: true },
                    {
                      word: '130+ PRODUCTION ENDPOINTS',
                      startFrame: 69,
                      isPill: true,
                      pillBg: '#059669',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Verified open source directory updated daily with live health checks',
                },
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'Across', startFrame: 157 },
                    { word: '40', startFrame: 172, isBold: true },
                    {
                      word: 'INFRA PROVIDERS',
                      startFrame: 188,
                      isPill: true,
                      pillBg: '#1D1D1F',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Google Cloud, Groq, Cerebras, NVIDIA NIM, Cloudflare, DeepInfra',
                },
                {
                  prefixIcon: 'check',
                  iconColor: '#FFFFFF',
                  iconBg: '#10B981',
                  words: [
                    { word: 'Permanent', startFrame: 237, isBold: true },
                    {
                      word: 'ZERO CREDIT CARD TIERS',
                      startFrame: 253,
                      isPill: true,
                      pillBg: '#10B981',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'No 14-day expiration, zero silent billing, zero signup card requirements',
                },
              ]}
            />

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(5, 150, 105, 0.08)',
                border: '1px solid rgba(5, 150, 105, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 34,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#059669' }} />
              <span style={{ color: '#059669', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                OPEN-FREE-LLM-API · GLOBAL DEVELOPER COLLECTIVE
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 3 (510 to 808 / 17.0s – 26.93s): TEMPLATE 5: ThroughputAndContextFaceoff
            VO: "We're not talking about expiring trials either. Google Gemini 2.5 Pro gives you a 1 million token context window for research, and Groq serves Llama 3.3 at over 800 tokens per second."
            ======================================================== */}
        <Sequence from={510} durationInFrames={298}>
          {/* Top Title: Words 38-43 (510f to 563f -> local 0f to 53f) Spans Y: 140 to Y: 340 */}
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: "We're", startFrame: 0 },
                    { word: 'not', startFrame: 5 },
                    { word: 'talking', startFrame: 10 },
                    { word: 'about', startFrame: 17 },
                  ],
                },
                {
                  words: [
                    {
                      word: 'EXPIRING TRIALS EITHER',
                      startFrame: 23,
                      isPill: true,
                      pillBg: '#EF4444',
                      pillColor: '#FFF',
                    },
                  ],
                },
              ]}
            />
          </div>

          {/* Interactive Benchmark Faceoff Card: Y: 370 to Y: 980 */}
          <div
            style={{
              position: 'absolute',
              top: 370,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <ThroughputAndContextFaceoff />
          </div>

          {/* Staggered ⚡ Rows: Words 44-70 (563f to 804f -> local 53f to 294f)
              Comfortably fills Y: 1020 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 1020,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="left"
              gap={42}
              lines={[
                {
                  prefixIcon: 'bolt',
                  iconColor: '#000000',
                  iconBg: '#3B82F6',
                  words: [
                    { word: 'Gemini 2.5 Pro', startFrame: 53, isBold: true },
                    {
                      word: '1M TOKEN CONTEXT',
                      startFrame: 95,
                      isPill: true,
                      pillBg: '#3B82F6',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Ingest entire multi-repo codebases & research PDF libraries for free',
                },
                {
                  prefixIcon: 'bolt',
                  iconColor: '#000000',
                  iconBg: '#F59E0B',
                  words: [
                    { word: 'Groq Llama 3.3', startFrame: 178, isBold: true },
                    {
                      word: '800 TOKENS / SEC',
                      startFrame: 242,
                      isPill: true,
                      pillBg: '#F59E0B',
                      pillColor: '#000',
                    },
                  ],
                  subtext: 'Real-time ultra-low-latency code execution and agent tool calling',
                },
              ]}
            />

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 32,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#3B82F6' }} />
              <span style={{ color: '#3B82F6', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                GOOGLE GEMINI 2.5 PRO · GROQ LPU HARDWARE ACCELERATION
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 4 (808 to 1010 / 26.93s – 33.67s): TEMPLATE 4: TopCardArrowQueue
            VO: "And NVIDIA NIM hosting DeepSeek R1. The real breakthrough is the config generator."
            ======================================================== */}
        <Sequence from={808} durationInFrames={202}>
          {/* Docked NVIDIA NIM Video Card: Y: 180 to Y: 708 */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={180}
            width={940}
            height={528}
            badgeText="NVIDIA NIM ENTERPRISE CLOUD"
            accentColor="#10B981"
            showAccents={true}
            customComponent={
              <DarkTactileWindowMockup
                videoSrc="awesome_free_llms/assets/footage/scene2_freellm_table_pro.mp4"
                width={940}
                height={528}
                urlPill="build.nvidia.com/deepseek-ai/deepseek-r1"
                badgeText="NVIDIA NIM · DEEPSEEK R1"
                badgeColor="#76B900"
              />
            }
          />

          {/* Staggered ➔ Rows: Words 58-70 (808f to 1005f -> local 0f to 197f)
              Comfortably fills Y: 760 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 760,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={54}
              align="left"
              gap={50}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#76B900',
                  words: [
                    { word: 'NVIDIA NIM', startFrame: 8, isBold: true },
                    {
                      word: 'DEEPSEEK R1 HOSTING',
                      startFrame: 34,
                      isPill: true,
                      pillBg: '#76B900',
                      pillColor: '#000',
                    },
                  ],
                  subtext: 'Enterprise 671B reasoning cluster with 1,000 free daily API calls',
                },
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'The real breakthrough is the', startFrame: 97 },
                    {
                      word: 'CONFIG GENERATOR',
                      startFrame: 147,
                      isPill: true,
                      pillBg: '#1D1D1F',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Generates OpenAI-compatible environment configs for any IDE',
                },
              ]}
            />

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(118, 185, 0, 0.08)',
                border: '1px solid rgba(118, 185, 0, 0.3)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 38,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#76B900' }} />
              <span style={{ color: '#4D7C0F', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                NVIDIA NIM · ENTERPRISE REASONING CLUSTERS
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 5 (1010 to 1385 / 33.67s – 46.17s): TEMPLATE 5: InteractiveCursorConfigRouter
            VO: "You toggle OpenAI compatible, grab your free routing key, and paste it straight into Cursor, Claude Code, or VS Code. Zero credit card, zero surprise bills."
            ======================================================== */}
        <Sequence from={1010} durationInFrames={375}>
          {/* Top Title: Words 71-80 (1010f to 1098f -> local 0f to 88f) Spans Y: 140 to Y: 330 */}
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: 'Toggle', startFrame: 0, isBold: true },
                    {
                      word: 'OPENAI COMPATIBLE',
                      startFrame: 15,
                      isPill: true,
                      pillBg: '#10B981',
                      pillColor: '#FFF',
                    },
                  ],
                },
                {
                  words: [
                    { word: 'grab', startFrame: 49 },
                    { word: 'your', startFrame: 57 },
                    { word: 'free', startFrame: 62 },
                    { word: 'routing', startFrame: 67, isBold: true },
                    { word: 'key,', startFrame: 79, isBold: true },
                  ],
                },
              ]}
            />
          </div>

          {/* Interactive Router Animation: Y: 350 to Y: 960 */}
          <div
            style={{
              position: 'absolute',
              top: 350,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <InteractiveCursorConfigRouter />
          </div>

          {/* Staggered Rows: Words 81-107 (1098f to 1378f -> local 88f to 368f)
              Comfortably fills Y: 1000 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 1000,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="left"
              gap={44}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#059669',
                  words: [
                    { word: 'Paste into', startFrame: 88 },
                    {
                      word: 'CURSOR & CLAUDE CODE',
                      startFrame: 120,
                      isPill: true,
                      pillBg: '#059669',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Zero custom plugins needed — works natively with base URL overrides',
                },
                {
                  prefixIcon: 'check',
                  iconColor: '#FFFFFF',
                  iconBg: '#10B981',
                  words: [
                    { word: 'Zero credit card,', startFrame: 236, isBold: true },
                    {
                      word: 'ZERO SURPRISE BILLS',
                      startFrame: 284,
                      isPill: true,
                      pillBg: '#10B981',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Hard hardware quota enforcement prevents any surprise overage billing',
                },
              ]}
            />

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(5, 150, 105, 0.08)',
                border: '1px solid rgba(5, 150, 105, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 34,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#059669' }} />
              <span style={{ color: '#059669', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                CURSOR · CLAUDE CODE · VS CODE CLINE · LIBRECHAT
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 6 (1385 to 1680 / 46.17s – 56.0s): TEMPLATE 6: BlueprintOutroCTA
            VO: "The full repo is pinned in the comments. Subscribe to Dreams Untold for real developer forensics."
            ======================================================== */}
        <Sequence from={1385} durationInFrames={295}>
          {/* Top Outro Punch Headline: Words 108-114 (1385f to 1485f -> local 0f to 100f) */}
          <div
            style={{
              position: 'absolute',
              top: 150,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <KineticBlurTranscript
              fontSize={54}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: 'Full', startFrame: 0 },
                    { word: 'repository', startFrame: 9, isBold: true },
                    { word: 'is', startFrame: 32 },
                  ],
                },
                {
                  words: [
                    {
                      word: 'PINNED IN COMMENTS',
                      startFrame: 41,
                      isHero: true,
                      isBold: true,
                    },
                  ],
                },
              ]}
            />
          </div>

          {/* Central Interactive Studio Outro Card: Y: 420 to Y: 1120 */}
          <div
            style={{
              position: 'absolute',
              top: 420,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <StudioEndCard
              repoUrl="github.com/open-free-llm-api"
              channelName="Dreams Untold"
              tagline="Real Developer Forensics"
              accentColor="#059669"
            />
          </div>

          {/* Bottom Narrative Action & Subscribe CTA: Words 115-125 (1486f to 1675f -> local 101f to 290f)
              Spans Y: 1180 to Y: 1540 */}
          <div
            style={{
              position: 'absolute',
              top: 1180,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <KineticBlurTranscript
              fontSize={52}
              align="center"
              gap={16}
              lines={[
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#059669',
                  words: [
                    { word: 'Subscribe', startFrame: 101, isBold: true },
                    { word: 'to', startFrame: 120 },
                    { word: 'Dreams', startFrame: 125, isBold: true },
                    { word: 'Untold', startFrame: 139, isBold: true },
                  ],
                },
                {
                  words: [
                    { word: 'for', startFrame: 181 },
                    {
                      word: 'REAL DEVELOPER FORENSICS',
                      startFrame: 191,
                      isPill: true,
                      pillBg: '#1D1D1F',
                      pillColor: '#FFF',
                    },
                  ],
                },
              ]}
            />

            {/* Subscribe Action Button Capsule */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                backgroundColor: '#111111',
                borderRadius: 100,
                padding: '12px 32px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                marginTop: 10,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <span style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 800, letterSpacing: '0.04em' }}>
                SUBSCRIBE · DREAMS UNTOLD
              </span>
              <span style={{ color: '#94A3B8', fontSize: 18 }}>➔</span>
            </div>
          </div>
        </Sequence>
      </PremiumStudioShortBacking>

      {/* Primary Studio Voiceover Audio Track (Normalized -14 LUFS) */}
      <Audio
        src={staticFile('awesome_free_llms/assets/audio/awesome_free_llms_vo.mp3')}
        volume={1.0}
      />
    </AbsoluteFill>
  );
};
