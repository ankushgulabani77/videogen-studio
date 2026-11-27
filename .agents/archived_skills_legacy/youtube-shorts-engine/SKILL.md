---
name: youtube-shorts-engine
description: Master production standard and Remotion architecture for high-retention, 100% monetizable YouTube Shorts (9:16 vertical 1080x1920). Covers two specialized production tracks (Human/Executive Keynote Short and Pure Motion Graphics Short), the edge-tts AndrewMultilingualNeural voiceover pipeline, YouTube Shorts UI safe zones, and reusable tactile components.
---

# YOUTUBE SHORTS MASTER ENGINE — Dreams Untold
### Production Standard for 1M+ View Vertical Shorts (November 2026)

---

## 1. PURPOSE & MONETIZATION MANDATE (100% REUSED CONTENT SHIELD)
YouTube Shorts are the fastest engine to scale channel subscribers and funnel viewers into long-form documentaries. However, YouTube's Partner Program (YPP) strictly rejects unedited reposts of keynotes as **"Reused Content"**.

### The Golden Rule of Shorts Monetization:
- **BANNED**: Raw unedited podcast/keynote clips with auto-captions and background music.
- **MANDATORY**: **Transformative Commentary Architecture**. Every short must feature original voiceover analysis, fact-checking, proprietary 3D/tactile motion graphics, or live benchmark telemetry.

---

## 2. THE TWO PRODUCTION TRACKS

### TRACK A: THE HUMAN / EXECUTIVE KEYNOTE SHORT ("Shock & Check")
*Used for: Jensen Huang, Sam Altman, Satya Nadella, Tim Cook, Elon Musk announcements.*

```
┌────────────────────────────────────────────────────────┐
│  TOP HALF (Y: 0 – 960): 4K KEYNOTE / SOUNDBITE         │
│  - Authentic 1080p/4K keynote delivery                 │
│  - Speaker Badge: [NVIDIA CES 2025 · JENSEN HUANG]     │
│  - Audio: Primary soundbite @ 1.0 (music ducked @ 0.05)│
├────────────────────────────────────────────────────────┤
│  KINETIC POPPING CAPTIONS (Y: 960 – 1100)              │
│  - High-contrast 2-word reveal with yellow highlights   │
├────────────────────────────────────────────────────────┤
│  BOTTOM HALF (Y: 1100 – 1760): TACTILE MOTION GRAPHICS │
│  - Dave2D Frosted Spec Clash Matrix                    │
│  - Real-time Hardware Telemetry HUD (VRAM, Bus, TDP)   │
│  - DLSS/AI Multi-Frame vs Native Benchmark Bar         │
└────────────────────────────────────────────────────────┘
```

#### Timeline Structure (50s – 58s):
1. **0:00 – 0:12 (The Keynote Shock Hook)**:
   - Jensen/executive drops the price/capability bomb on stage.
   - Badge: `AUTHENTIC RECORDING · UNMUTED SPEECH`.
   - Bottom half shows live price clash ($1,599 vs $549).
2. **0:12 – 0:32 (The Reality Check / Host VO)**:
   - Narrator voiceover interrupts: *"Hold on. Before you sell your card, look at what NVIDIA didn't say on stage..."*
   - Dave2D Spec Clash reveals the hidden bottleneck (e.g. 12GB vs 24GB VRAM buffer).
3. **0:32 – 0:45 (The Technical Catch & Telemetry)**:
   - Explains the mechanism (DLSS 4 Multi-Frame Generation vs raw rasterization).
   - Telemetry HUD shows the real performance delta.
4. **0:45 – 0:54 (The Definitive Verdict)**:
   - Clean buying advice matrix: Who should buy the new card vs who should keep the old card.

---

### TRACK B: THE PURE MOTION GRAPHICS SHORT ("Workflow & Tool Killer")
*Used for: Claude Code, Open-Source LLMs, Dev Tools, Terminal Automation, SaaS Killers.*

```
┌────────────────────────────────────────────────────────┐
│  TOP HALF (Y: 0 – 720): PUNCHY PROMPT & HOOK           │
│  - Bold Kinetic Hook Title (56px)                      │
│  - Token / Pricing Shock Card or Terminal Command      │
├────────────────────────────────────────────────────────┤
│  CENTER STAGE (Y: 720 – 1480): TACTILE 3D UI           │
│  - TactileMacWindow with Safari/Terminal chrome        │
│  - Interactive Cursor Flyover clicking active menus    │
│  - Live API / Model / Code pass execution              │
├────────────────────────────────────────────────────────┤
│  BOTTOM (Y: 1480 – 1800): LEADERBOARD & CTA           │
│  - Benchmark leaderboard comparison                    │
│  - Persistent Studio Watermark: dreamsuntold.media     │
└────────────────────────────────────────────────────────┘
```

#### Timeline Structure (45s – 55s):
1. **0:00 – 0:08 (The Cost/Capability Shock)**:
   - Strike-through retail pricing ($50/mo ➔ $0.00 / Free).
2. **0:08 – 0:32 (The Interactive Walkthrough)**:
   - Cursor flies through real UI, triggering actions, terminal outputs, or config files.
3. **0:32 – 0:45 (The Faceoff / Benchmark)**:
   - Side-by-side leaderboard proving speed, latency, or token efficiency.
4. **0:45 – 0:52 (Studio End Card)**:
   - Direct bookmark prompt or repo link.

---

## 3. MASTER VOICEOVER & AUDIO SPECIFICATION

All Dreams Untold Short voiceovers must strictly use the proven channel voice pipeline:

### 1. Engine & Voice ID:
```bash
edge-tts --text "YOUR SCRIPT HERE" \
  --voice "en-US-AndrewMultilingualNeural" \
  --rate="-3%" \
  --pitch="-2Hz" \
  --write-media output.mp3
```

### 2. Audio Mastering & Normalization (-14 LUFS):
```bash
ffmpeg -i output.mp3 \
  -af "loudnorm=I=-14:TP=-1.5:LRA=7" \
  -ar 48000 -b:a 192k -y master_vo.mp3
```

### 3. Word-Level Timestamp Alignment (Whisper):
- Run Whisper (`base` or `small`) to extract exact start and end seconds for every spoken word.
- Feed word timestamps into `<KineticPopCaptions />` for perfect visual-to-audio synchronization.

### 4. Soundtrack Scoring:
- Ambient tension track ducked to `volume={0.08}` under narration.
- Ducked further to `volume={0.05}` during unmuted keynote clips so executive speech is 100% intelligible.

---

## 4. YOUTUBE SHORTS UI SAFE ZONES (1080 x 1920)

YouTube overlays native mobile buttons on top of vertical videos. Always respect these safe zones:

| Vertical Zone | Y-Coordinate Range | Allowed Content | Prohibited Content |
| :--- | :--- | :--- | :--- |
| **Top Header Zone** | `Y: 0 – 180px` | Subtle background gradient, stage lighting | Titles, critical text, logos |
| **Hero Stage Zone** | `Y: 180 – 960px` | Keynote footage, hero UI mockups, punch headlines | Cluttered micro-text |
| **Subtitles Safe Zone**| `Y: 960 – 1200px` | High-contrast kinetic popping captions | Fixed HUD elements |
| **Bottom Motion Zone** | `Y: 1200 – 1640px`| Dave2D spec tables, benchmarks, telemetry HUD | Subtitles |
| **Native UI Hazard Zone**| `Y: 1640 – 1920px`| Subtle footer watermark (`dreamsuntold.media`) | ANY important text, buttons, specs |
| **Right Edge Hazard** | `X: 920 – 1080px` (Right 160px) | Clean margins | Action buttons (Like, Comment, Share sit here!) |

---

## 5. DESIGN PRINCIPLES (ANTI-AI POLISH)
1. **Dave2D Translucent Backing**: Frosted glass backing `rgba(10, 15, 25, 0.85)` with `backdrop-filter: blur(20px)` and 1px hairline border `rgba(255, 255, 255, 0.12)`.
2. **Typography**:
   - Punch Titles: `64px – 72px` Inter Display / SF Pro Display Black.
   - Spec Labels: `28px – 32px` Monospace (JetBrains Mono / SF Mono).
   - Captions: `44px – 52px` Extra Bold with `#EAB308` (Yellow) or `#10B981` (Emerald) active word highlight.
3. **Spring Motion**: Always wrap state changes in Disney spring physics (`damping: 14`, `mass: 0.8`, `stiffness: 120`). Zero linear robotic easing.
