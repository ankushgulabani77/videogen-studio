import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from 'remotion';

import { PremiumStudioShortBacking } from '../awesome_free_llms_short/PremiumStudioShortBacking';
import { FloatingVideoCard } from '../awesome_free_llms_short/FloatingVideoCard';
import { KineticBlurTranscript } from '../awesome_free_llms_short/KineticBlurTranscript';
import { TactilePromptInputCard } from './TactilePromptInputCard';
import { LivingAtlasInteractiveMap } from './LivingAtlasInteractiveMap';
import { FirstPersonWalkAndClaudeDialogue } from './FirstPersonWalkAndClaudeDialogue';
import { StudioEndCard } from '../awesome_free_llms_short/StudioEndCard';

export const NETA_ART_SHORT_DURATION = 1560; // 52.00s @ 30fps

export const NetaArtShortMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F6F6F4', overflow: 'hidden' }}>
      {/* Warm Editorial Studio Canvas with Persistent Footer */}
      <PremiumStudioShortBacking
        accentColor="#7C3AED"
        watermarkText="dreamsuntold.media"
        watermarkSvg={
          <svg width="460" height="460" viewBox="0 0 24 24" fill="#7C3AED">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        }
      >
        {/* ========================================================
            SCENE 1A (0 to 105 / 0.0s – 3.5s): Hook Part 1
            VO: "Text to video gives you 5 seconds of footage."
            ======================================================== */}
        <Sequence from={0} durationInFrames={105}>
          {/* Top Hook Setup: Y: 180 to Y: 420 */}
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
                    { word: 'Text', startFrame: 0 },
                    { word: 'to', startFrame: 8 },
                    { word: 'video', startFrame: 13, isBold: true },
                    { word: 'gives', startFrame: 20 },
                    { word: 'you', startFrame: 33 },
                  ],
                },
              ]}
            />
          </div>

          {/* Centered Floating Hero Video Card: Golden Center Y: 560 to Y: 1080 */}
          <FloatingVideoCard
            state="HERO"
            top={560}
            width={920}
            height={520}
            showAccents={true}
            accentColor="#7C3AED"
            videoSrc="neta_art/assets/footage/neta_scene1_prompt_pro.mp4"
            badgeText="NETA WORLD ENGINE"
          />

          {/* Bottom Climax: "5 SECONDS of footage." Spans Y: 1160 to Y: 1540 */}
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
                    {
                      word: '5 SECONDS',
                      startFrame: 41,
                      isHero: true,
                      isBold: true,
                    },
                    { word: 'of', startFrame: 77 },
                    { word: 'footage.', startFrame: 83, isBold: true },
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
                TRADITIONAL VIDEO: 5s CLIP
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 1B (105 to 235 / 3.5s – 7.83s): Hook Part 2
            VO: "Neta Art just gave us an entire playable universe from a single prompt."
            ======================================================== */}
        <Sequence from={105} durationInFrames={130}>
          {/* Top Hook Setup: Y: 180 to Y: 420 */}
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
              fontSize={54}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: 'Neta', startFrame: 6, isBold: true }, // 111 - 105
                    { word: 'Art', startFrame: 13, isBold: true }, // 118 - 105
                    { word: 'just', startFrame: 19 }, // 124 - 105
                    { word: 'gave', startFrame: 29 }, // 134 - 105
                    { word: 'us', startFrame: 35 }, // 140 - 105
                    { word: 'an', startFrame: 43 }, // 148 - 105
                    { word: 'entire', startFrame: 47 }, // 152 - 105
                  ],
                },
              ]}
            />
          </div>

          {/* Centered Floating Hero Video Card: Golden Center Y: 560 to Y: 1080 */}
          <FloatingVideoCard
            state="HERO"
            top={560}
            width={920}
            height={520}
            showAccents={true}
            accentColor="#7C3AED"
            videoSrc="neta_art/assets/footage/neta_scene1_prompt_pro.mp4"
            badgeText="NETA WORLD ENGINE"
          />

          {/* Bottom Climax: "PLAYABLE UNIVERSE from a single prompt." Spans Y: 1140 to Y: 1540 */}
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
              fontSize={52}
              align="center"
              gap={16}
              lines={[
                {
                  words: [
                    {
                      word: 'PLAYABLE UNIVERSE',
                      startFrame: 62, // 167 - 105
                      isHero: true,
                      isBold: true,
                    },
                  ],
                },
                {
                  words: [
                    { word: 'from', startFrame: 89 }, // 194 - 105
                    { word: 'a', startFrame: 98 }, // 203 - 105
                    { word: 'single', startFrame: 100, isBold: true }, // 205 - 105
                    { word: 'prompt.', startFrame: 108, isBold: true }, // 213 - 105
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
                border: '1.5px solid rgba(124, 58, 237, 0.3)',
                borderRadius: 100,
                padding: '12px 28px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                marginTop: 6,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7C3AED' }} />
              <span style={{ color: '#7C3AED', fontSize: 16, fontWeight: 800 }}>
                1 SENTENCE PROMPT ➔ FULL 3D CANON
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 2A (235 to 334 / 7.83s – 11.13s): Prompt Input Showcase
            VO: "Instead of spitting out generic paragraphs, this engine..."
            ======================================================== */}
        <Sequence from={235} durationInFrames={99}>
          {/* Top Title: Words 22-30 (239f to 334f -> local 4f to 87f) Spans Y: 150 to Y: 360 */}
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
              fontSize={52}
              align="center"
              gap={12}
              lines={[
                {
                  words: [
                    { word: 'Instead', startFrame: 4 },
                    { word: 'of', startFrame: 13 },
                    { word: 'generic paragraphs,', startFrame: 39, isPill: true, pillBg: '#1D1D1F', pillColor: '#FFF' },
                  ],
                },
                {
                  words: [
                    { word: 'this', startFrame: 81 },
                    { word: 'engine', startFrame: 87, isBold: true },
                    { word: 'SYNTHESIZES:', startFrame: 93, isBold: true },
                  ],
                },
              ]}
            />
          </div>

          {/* Centered Tactile Prompt Input Sample: Y: 420 to Y: 800 */}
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
            <TactilePromptInputCard
              promptText="Fantasy world: a dragon carries an adventurer over a black sea to a burning shore..."
              categoryLabel="PROMPT TO 3D UNIVERSE"
              modelBadge="CLAUDE OPUS 3.5"
              accentColor="#7C3AED"
            />
          </div>

          {/* Bottom Contrast Breakdown: Y: 880 to Y: 1540 (ZERO OVERLAP) */}
          <div
            style={{
              position: 'absolute',
              top: 880,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            {/* Card 1: Standard AI Limitation */}
            <div
              style={{
                width: 920,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(239, 68, 68, 0.25)',
                borderRadius: 20,
                padding: '20px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                boxShadow: '0 6px 18px rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  color: '#EF4444',
                  fontSize: 22,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                ✕
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ color: '#0F172A', fontSize: 20, fontWeight: 800 }}>
                  Standard Video AI: Isolated 5s Clip
                </span>
                <span style={{ color: '#64748B', fontSize: 15, fontWeight: 500 }}>
                  Zero world persistence, zero maps, zero lore memory
                </span>
              </div>
            </div>

            {/* Card 2: Neta World Engine Breakthrough */}
            <div
              style={{
                width: 920,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(124, 58, 237, 0.3)',
                borderRadius: 20,
                padding: '20px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                boxShadow: '0 6px 18px rgba(124, 58, 237, 0.08)',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: '#7C3AED',
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                ✦
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ color: '#7C3AED', fontSize: 20, fontWeight: 800 }}>
                  Neta Art World Engine
                </span>
                <span style={{ color: '#475569', fontSize: 15, fontWeight: 500 }}>
                  Generates geography, 5 connected chapters & faction history
                </span>
              </div>
            </div>

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                border: '1px solid rgba(124, 58, 237, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 10,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7C3AED' }} />
              <span style={{ color: '#7C3AED', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                ZERO PARAGRAPH DRIFT · FULL PROCEDURAL CANON
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 2B (334 to 505 / 11.13s – 16.83s): REAL SAMPLE ON SCREEN
            VO: "...synthesizes complete geography, five connected story chapters, and faction history."
            ======================================================== */}
        <Sequence from={334} durationInFrames={171}>
          {/* Top Docked Video: REAL FOOTAGE SAMPLE OF SYNTHESIZED ATLAS (Y: 170 to Y: 698) */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={170}
            width={920}
            height={528}
            badgeText="SYNTHESIZED LIVING WORLD SAMPLE"
            accentColor="#7C3AED"
            showAccents={true}
            startFrom={240}
            videoSrc="neta_art/assets/footage/neta_scene2_atlas_pro.mp4"
          />

          {/* Staggered ✦ Rows Below Real Sample Footage (Y: 760 to Y: 1520 - ZERO OVERLAP) */}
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
              gap={40}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#7C3AED',
                  words: [
                    { word: 'Synthesizes', startFrame: 0, isBold: true },
                    {
                      word: 'COMPLETE GEOGRAPHY',
                      startFrame: 24, // 358 - 334
                      isPill: true,
                      pillBg: '#7C3AED',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Interactive spatial terrain, mountain passes & sea routes',
                },
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'Five', startFrame: 79, isBold: true }, // 413 - 334
                    { word: 'connected', startFrame: 83 },
                    {
                      word: 'STORY CHAPTERS',
                      startFrame: 93, // 427 - 334
                      isPill: true,
                      pillBg: '#1D1D1F',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Procedural multi-arc lore progression and world events',
                },
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#059669',
                  words: [
                    { word: 'Living', startFrame: 129 }, // 463 - 334
                    {
                      word: 'FACTION HISTORY',
                      startFrame: 136, // 470 - 334
                      isPill: true,
                      pillBg: '#059669',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Rival kingdoms, dynamic leaders & cultural conflicts',
                },
              ]}
            />

            {/* Spec Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                border: '1px solid rgba(124, 58, 237, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 26,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7C3AED' }} />
              <span style={{ color: '#7C3AED', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                CLAUDE 3.5 OPUS · COMPLETE PROCEDURAL WORLD CANON
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 3 (505 to 821 / 16.83s – 27.37s): TEMPLATE 3: TopCardStarList
            VO: "But look at the Living Atlas map. It compiles a hand-painted interactive map where every landmark, trade route, and outpost has real spatial logic and ambient soundscapes."
            ======================================================== */}
        <Sequence from={505} durationInFrames={316}>
          {/* Docked Living Atlas Card: Y: 170 to Y: 698 */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={170}
            width={920}
            height={528}
            badgeText="THE LIVING ATLAS"
            accentColor="#D97706"
            showAccents={true}
            customComponent={<LivingAtlasInteractiveMap />}
          />

          {/* Staggered ✦ Feature Rows: Words 42-69 (506f to 821f -> local 1f to 316f)
              Spans Y: 760 to Y: 1520 (ZERO OVERLAP) */}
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
              gap={42}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#D97706',
                  words: [
                    { word: 'Compiles', startFrame: 60, isBold: true },
                    {
                      word: 'HAND-PAINTED MAP',
                      startFrame: 76,
                      isPill: true,
                      pillBg: '#D97706',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Interactive high-res cartography with pan, zoom & coordinates',
                },
                {
                  prefixIcon: 'star',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'Every', startFrame: 134 },
                    { word: 'landmark & trade route', startFrame: 149, isBold: true },
                    { word: 'has', startFrame: 225 },
                    {
                      word: 'SPATIAL LOGIC',
                      startFrame: 240,
                      isPill: true,
                      pillBg: '#1D1D1F',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Real travel distances, topological elevations & waypoints',
                },
                {
                  prefixIcon: 'bolt',
                  iconColor: '#000000',
                  iconBg: '#F59E0B',
                  words: [
                    { word: 'Real-time', startFrame: 266, isBold: true },
                    {
                      word: 'AMBIENT SOUNDSCAPES',
                      startFrame: 283,
                      isPill: true,
                      pillBg: '#D97706',
                      pillColor: '#FFF',
                    },
                  ],
                  subtext: 'Procedural wind currents, ocean tides & market bustle audio',
                },
              ]}
            />

            {/* Spec Footer Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(217, 119, 6, 0.08)',
                border: '1px solid rgba(217, 119, 6, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 26,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#D97706' }} />
              <span style={{ color: '#D97706', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                THE LIVING ATLAS · PROCEDURAL 4K CARTOGRAPHY ENGINE
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 4 (821 to 990 / 27.37s – 33.0s): TEMPLATE 4: TopCardArrowQueue
            VO: "Click any coordinate, and it drops you into a first-person 3D walking simulation."
            ======================================================== */}
        <Sequence from={821} durationInFrames={169}>
          {/* Docked 3D Walkthrough Card: Y: 170 to Y: 698 */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={170}
            width={920}
            height={528}
            badgeText="3D FIRST-PERSON SIMULATION"
            accentColor="#10B981"
            showAccents={true}
            customComponent={<FirstPersonWalkAndClaudeDialogue />}
          />

          {/* Staggered ➔ Narrative Rows: Words 70-84 (821f to 983f -> local 0f to 162f)
              Spans Y: 760 to Y: 1520 (ZERO OVERLAP) */}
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
              gap={52}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#10B981',
                  words: [
                    { word: 'Click', startFrame: 0, isBold: true },
                    { word: 'any', startFrame: 18 },
                    { word: 'coordinate,', startFrame: 32, isBold: true },
                  ],
                  subtext: 'Instant camera drop from 2D strategic map to ground terrain',
                },
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'Drops into', startFrame: 67 },
                    {
                      word: 'FIRST-PERSON 3D WALK',
                      startFrame: 93,
                      isPill: true,
                      pillBg: '#10B981',
                      pillColor: '#FFF',
                    },
                    { word: 'simulation', startFrame: 144, isBold: true },
                  ],
                  subtext: 'Full real-time 3D exploration across generated castle & ruins',
                },
              ]}
            />

            {/* Spec Footer Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 34,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
              <span style={{ color: '#10B981', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                ZERO-LATENCY WORLD TRANSITION · INSTANT 3D SIMULATION
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 5 (990 to 1150 / 33.0s – 38.33s): TEMPLATE 4: TopCardArrowQueue
            VO: "You can walk straight up to local characters, and Claude roleplays with persistent memory of your canon."
            ======================================================== */}
        <Sequence from={990} durationInFrames={160}>
          {/* Docked Claude NPC Roleplay Video: Y: 170 to Y: 698 */}
          <FloatingVideoCard
            state="DOCKED_TOP"
            top={170}
            width={920}
            height={528}
            badgeText="ANTHROPIC CLAUDE 3.5 CANON"
            accentColor="#7C3AED"
            showAccents={true}
            customComponent={<FirstPersonWalkAndClaudeDialogue />}
          />

          {/* Staggered ➔ Narrative Rows: Words 85-102 (990f to 1144f -> local 0f to 154f)
              Spans Y: 760 to Y: 1520 (ZERO OVERLAP) */}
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
              gap={52}
              previewUnspokenLines={true}
              lines={[
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#7C3AED',
                  words: [
                    { word: 'Walk', startFrame: 0, isBold: true },
                    { word: 'up', startFrame: 18 },
                    { word: 'to', startFrame: 22 },
                    { word: 'LOCAL CHARACTERS', startFrame: 27, isBold: true },
                  ],
                  subtext: 'Every blacksmith, guard, and wizard has distinct lore memory',
                },
                {
                  prefixIcon: 'arrow',
                  iconColor: '#FFFFFF',
                  iconBg: '#1D1D1F',
                  words: [
                    { word: 'Claude', startFrame: 57, isBold: true },
                    { word: 'roleplays', startFrame: 66 },
                    { word: 'with', startFrame: 79 },
                    {
                      word: 'PERSISTENT MEMORY',
                      startFrame: 84,
                      isPill: true,
                      pillBg: '#7C3AED',
                      pillColor: '#FFF',
                    },
                    { word: 'of', startFrame: 125 },
                    { word: 'your', startFrame: 128 },
                    { word: 'canon.', startFrame: 133, isBold: true },
                  ],
                  subtext: 'Zero memory drift — characters recall previous conversations',
                },
              ]}
            />

            {/* Spec Footer Tag */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                border: '1px solid rgba(124, 58, 237, 0.25)',
                borderRadius: 100,
                padding: '8px 22px',
                marginTop: 34,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7C3AED' }} />
              <span style={{ color: '#7C3AED', fontSize: 15, fontWeight: 800, letterSpacing: '0.04em' }}>
                ANTHROPIC CLAUDE 3.5 OPUS · STATEFUL CANON MEMORY
              </span>
            </div>
          </div>
        </Sequence>

        {/* ========================================================
            SCENE 6 (1150 to 1560 / 38.33s – 52.0s): TEMPLATE 6: BlueprintOutroCTA
            VO: "This is procedural world building for game dev. Link is pinned below. Subscribe to Dreams Untold for what AI is actually building."
            ======================================================== */}
        <Sequence from={1150} durationInFrames={410}>
          {/* Top Outro Punch Headline: Words 103-110 (1150f to 1239f -> local 0f to 89f) */}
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
                    { word: 'Procedural', startFrame: 0, isBold: true },
                    { word: 'world', startFrame: 22 },
                    { word: 'building', startFrame: 35 },
                  ],
                },
                {
                  words: [
                    {
                      word: 'FOR GAME DEVELOPERS',
                      startFrame: 50,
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
              repoUrl="neta.art"
              channelName="Dreams Untold"
              tagline="World-Building Engine Forensics"
              accentColor="#7C3AED"
            />
          </div>

          {/* Bottom Narrative Action & Subscribe CTA: Words 111-121 (1240f to 1424f -> local 90f to 274f)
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
                  iconBg: '#7C3AED',
                  words: [
                    { word: 'Link', startFrame: 90 },
                    { word: 'is', startFrame: 97 },
                    {
                      word: 'PINNED IN COMMENTS',
                      startFrame: 102,
                      isPill: true,
                      pillBg: '#7C3AED',
                      pillColor: '#FFF',
                    },
                  ],
                },
                {
                  prefixIcon: 'bolt',
                  iconColor: '#000000',
                  iconBg: '#F59E0B',
                  words: [
                    { word: 'Subscribe', startFrame: 142, isBold: true },
                    { word: 'to', startFrame: 160 },
                    { word: 'Dreams', startFrame: 164, isBold: true },
                    { word: 'Untold', startFrame: 177, isBold: true },
                  ],
                },
                {
                  words: [
                    { word: 'for', startFrame: 210 },
                    { word: 'what', startFrame: 215 },
                    { word: 'AI', startFrame: 221, isBold: true },
                    { word: 'is', startFrame: 236 },
                    { word: 'actually', startFrame: 242 },
                    { word: 'building.', startFrame: 260, isBold: true },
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
        src={staticFile('neta_art/assets/audio/neta_art_vo.mp3')}
        volume={1.0}
      />
    </AbsoluteFill>
  );
};
