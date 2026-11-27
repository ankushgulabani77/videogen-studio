# 🎬 THE COMPLETE VIDEO PRODUCTION MASTER FILE
### The Definitive Operating Manual — Paste This Anytime To Resume

---

```
════════════════════════════════════════════════════════════════
          VIDEO PRODUCTION STUDIO — MASTER OPERATIONS FILE
          Version: 3.0  |  Last Updated: July 2026
          Stack: Antigravity + Remotion + ElevenLabs + Pexels API
════════════════════════════════════════════════════════════════

PASTE THIS FILE AT THE START OF ANY SESSION TO RESUME INSTANTLY.
Every tool, every step, every rule is documented here.
Nothing is assumed. Nothing is left to memory.
```

---

# 📁 PART 1: THE COMPLETE TOOL STACK
### Every tool we use, why we use it, and exactly how

---

## 🖥️ TOOL 1 — ANTIGRAVITY IDE
**What it is:** Google Antigravity is an agent-first IDE, a fork of VS Code that Google shipped on November 18, 2025. Instead of autocompleting your next line, it lets you hand an autonomous agent a goal and watch it plan, write, run, and verify the work across your editor, terminal, and browser.

**Why we use it:** Unlike a standard chat request that produces a single output, an Antigravity interaction is an agentic workflow. A single request triggers an autonomous loop of reasoning, tool execution, code running, and file management.

**How it fits our pipeline:** AntiGravity handles logic, timing, and asset management. Remotion handles motion, rendering, and export. When combined, you can assign one AI agent to handle the visuals, another to test, and a third to optimize for web delivery.

```
ANTIGRAVITY — HOW WE USE IT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INSTALL:    antigravity.google → download IDE
OPEN:       Open workspace → videogen-studio folder
            Path: C:\Users\dell\Downloads\videogen-studio\

TWO VIEWS — know when to use each:
  EDITOR VIEW:       Writing and editing code files manually
                     Shortcut: CTRL+E (Windows)
  AGENT/MANAGER VIEW: Give agent a plain-language goal,
                      it plans, codes, runs, and verifies
                      Shortcut: CTRL+SHIFT+A

HOW WE GIVE GOALS TO THE AGENT:
  /goal [plain English instruction]
  Example: /goal "Download all B-roll footage for Scene 1
            from Pexels and save to public/assets/broll/"

  /grill-me [instruction]
  Use this when you want the agent to ask clarifying
  questions BEFORE executing — use for complex tasks

WORKSPACE STRUCTURE WE MAINTAIN:
  videogen-studio/
  ├── .agents/
  │   ├── agents.md          ← defines our AI team roles
  │   ├── workflows/
  │   │   ├── new_video.md   ← /newvideo slash command
  │   │   ├── gen_minute.md  ← /genminute slash command
  │   │   └── fetch_assets.md ← /fetchassets slash command
  │   └── skills/
  │       ├── script_writing.md
  │       ├── asset_sourcing.md
  │       ├── remotion_coding.md
  │       └── audio_sync.md
  ├── public/
  │   └── assets/
  │       ├── broll/         ← all video files (.mp4)
  │       ├── images/        ← all image files (.jpg/.png)
  │       ├── audio/         ← voiceover + SFX (.mp3/.wav)
  │       ├── papers/        ← research paper screenshots
  │       ├── scans/         ← medical/scientific scans
  │       └── charts/        ← built data visualizations
  ├── src/
  │   └── remotion/
  │       ├── compositions/  ← one file per scene
  │       ├── components/    ← reusable animation components
  │       └── Root.tsx       ← master composition
  ├── MANIFEST.json          ← live asset registry
  ├── SCRIPT.md              ← approved script file
  └── BIBLE.md               ← this file (production rules)
```

---

## 🎬 TOOL 2 — REMOTION
**What it is:** Remotion is a React-based framework that lets graphic designers and developers generate real MP4 videos programmatically, without touching timeline-based software like After Effects. Instead of manually keyframing animations frame by frame, you write React components that describe how your video should look and move.

**Why we use it:** The project solves the problem of generating videos at scale that we all face when traditional video editing software doesn't support automation or version control.

**Key capability:** By leveraging familiar web technologies such as CSS, SVG, Canvas, and WebGL, Remotion allows you to build highly customizable and data-driven videos as easily as you would build a website.

```
REMOTION — HOW WE USE IT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

INSTALL (run once):
  cd C:\Users\dell\Downloads\videogen-studio
  npm create video@latest
  npm install

START PREVIEW:
  npx remotion studio
  → Opens at http://localhost:3000
  → Live preview updates as you code

RENDER ONE MINUTE:
  npx remotion render src/remotion/compositions/Scene01.tsx \
  Scene01 out/scene01.mp4 \
  --codec h264 \
  --fps 30 \
  --width 1920 \
  --height 1080

RENDER FULL VIDEO (after all scenes approved):
  npx remotion render src/remotion/Root.tsx \
  FullVideo out/final_video.mp4 \
  --codec h264

KEY REMOTION CONCEPTS WE USE EVERY TIME:
  useCurrentFrame()    → gets current frame number (drives ALL animation)
  interpolate()        → maps frame range to value range (our keyframes)
  spring()             → physics-based easing (replaces Bezier in AE)
  useVideoConfig()     → gets fps, width, height
  <Sequence>           → places a component at a specific start frame
  <Series>             → chains scenes back to back
  <Video src="">       → embeds a video file
  <Img src="">         → embeds an image
  <Audio src="">       → embeds audio with volume control

EASING IN REMOTION (replaces After Effects easing):
  // Ease Out (things snap in fast, decelerate)
  interpolate(frame, [0, 15], [0, 100], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  })

  // Spring (natural physics — our default for cards)
  spring({ frame, fps, config: {
    damping: 12,    // higher = less bounce
    stiffness: 180  // higher = faster
  }})
```

---

## 🎙️ TOOL 3 — ELEVENLABS
**What it is:** ElevenLabs is the undisputed leader of the AI voice generation world.

**Key settings:** ElevenLabs' interface presents three primary sliders that control voice characteristics. Stability governs emotional consistency versus natural variation. Clarity + Similarity Boost enhances pronunciation accuracy and maintains timbre consistency. Style Exaggeration amplifies emotional delivery but can introduce artifacts if pushed too far.

```
ELEVENLABS — HOW WE USE IT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WEBSITE:  elevenlabs.io
PLAN:     Creator ($22/mo) — needed for commercial use

OUR EXACT VOICE SETTINGS (Documentary/Educational Style):
  Voice:             "Adam" or "Antoni" (male, authoritative)
                     OR "Rachel" (female, clear and calm)
  Model:             Eleven Multilingual v2
                     (best emotional nuance for storytelling)
  Stability:         45%
    → Why: Avoids robotic flatness while keeping clarity
    → Per research: documentaries need 40-55% for natural arcs
  Similarity Boost:  78%
    → Why: Keeps voice consistent across all 5 minutes
    → Per research: 75-90% range is optimal
  Style Exaggeration: 20%
    → Why: Adds compelling emphasis without distortion
    → Per research: 15-25% for marketing/doc videos

HOW WE GENERATE AUDIO — STEP BY STEP:
  Step 1: Paste MINUTE 1 script text only (not full script)
  Step 2: Use SSML tags for emphasis:
          <emphasis level="strong">this word</emphasis>
          <break time="1.5s"/>  ← for dramatic pauses
          <prosody rate="slow">slow this down</prosody>
  Step 3: Generate → listen → if not right, regenerate
          (settings create a range, not exact output every time)
  Step 4: Download as MP3 at highest quality
          Filename format: vo_scene01_v1.mp3
  Step 5: Check duration against script timing
          If too fast/slow: adjust script word count

VOICEOVER NAMING CONVENTION:
  vo_scene01_v1.mp3   ← Scene 1, first version
  vo_scene01_v2.mp3   ← Scene 1, second version (if needed)
  vo_scene02_v1.mp3   ← Scene 2, second version
  sfx_whoosh_01.wav   ← SFX files
  sfx_boom_01.wav
  music_scene01.mp3   ← Background music per scene

IMPORTANT RULE:
  ALWAYS generate voiceover BEFORE writing Remotion code.
  Voiceover duration = exact scene duration.
  Code is built around the audio — never the reverse.
```

---

## 📹 TOOL 4 — PEXELS API (Primary Stock Source)
**What it is:** The Pexels API enables programmatic access to the full Pexels content library, including photos, videos. All content is available free of charge, and you are welcome to use Pexels content for anything you'd like, as long as it is within their terms.

**Rate limits:** By default, the API is rate-limited to 200 requests per hour and 20,000 requests per month. You may contact them to request a higher limit. If you meet their API terms, you can get unlimited requests for free.

```
PEXELS API — HOW WE USE IT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

API KEY:   Get free at: pexels.com/api/
           Store in: videogen-studio/.env
           PEXELS_API_KEY=your_key_here

SEARCH SCRIPT (save as scripts/fetch_broll.js):
  const fetch = require('node-fetch');
  const fs = require('fs');
  const path = require('path');

  async function fetchBroll(query, count = 3, outputDir) {
    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${query}&per_page=${count}&size=large`,
      { headers: { Authorization: process.env.PEXELS_API_KEY } }
    );
    const data = await res.json();

    for (const video of data.videos) {
      const file = video.video_files
        .sort((a,b) => b.width - a.width)[0]; // highest res
      const filename = `${query.replace(/ /g,'_')}_${video.id}.mp4`;
      const filepath = path.join(outputDir, filename);

      const stream = await fetch(file.link);
      const buffer = await stream.buffer();
      fs.writeFileSync(filepath, buffer);
      console.log(`✅ Saved: ${filename} (${video.duration}s)`);
    }
  }

  // Usage:
  fetchBroll('hospital corridor slow motion', 3,
             './public/assets/broll/');

HOW WE USE THIS IN ANTIGRAVITY:
  /goal "Search Pexels API for 'hospital corridor' footage,
         download top 3 results to public/assets/broll/,
         check each file is minimum 5 seconds long,
         update MANIFEST.json with filename and duration"

PIXABAY (backup source when Pexels has nothing):
  API: pixabay.com/api/docs/
  Same approach — free, royalty-free, commercial use OK

ASSET QUALITY RULES:
  Minimum resolution:  1920×1080 (1080p)
  Preferred:           3840×2160 (4K) — downscale to 1080p
  Minimum duration:    5 seconds per clip (we use 3-5s cuts)
  Format:              MP4 (H.264)
  Frame rate:          24fps or 30fps only
```

---

## 📊 TOOL 5 — DATAWRAPPER / RECHARTS (Data Visualization)

```
FOR SIMPLE CHARTS (fast, no code):
  Tool:   datawrapper.de (free tier)
  Use:    Bar charts, line charts, maps
  Export: PNG at 2x resolution (1920px wide minimum)
  Save to: public/assets/charts/

FOR ANIMATED CHARTS (built into Remotion):
  Library: Recharts (npm install recharts)
  Why: Renders inside Remotion, so charts animate
       frame-by-frame with our interpolate() system
  Use for: Any chart that needs to animate/build on screen

CHART NAMING CONVENTION:
  chart_[topic]_[type]_v[version].png
  Example: chart_capex_bar_v1.png
           chart_survival_line_v1.png
           chart_market_growth_v2.png
```

---

## 🔬 TOOL 6 — PERPLEXITY / CLAUDE (Research)

```
RESEARCH TOOL:  perplexity.ai (real-time web search)
DEEP ANALYSIS:  claude.ai (long document analysis)
THIS CHAT:      Script writing, production bible, code review

HOW WE SPLIT WORK:
  Perplexity  → Find real stats, papers, citations, data
  Claude      → Analyze research papers we paste in
  This chat   → Script + Bible + Code generation
  Antigravity → Execute everything, manage files, render

RESEARCH OUTPUT FORMAT (save every stat as):
  {
    "stat": "10 million people die from cancer annually",
    "source": "WHO Global Cancer Report",
    "year": 2023,
    "url": "who.int/...",
    "used_in_scene": 1,
    "verified": true
  }
  → Save all stats to: research/stats.json
```

---

## 🎵 TOOL 7 — PIXABAY MUSIC / EPIDEMIC SOUND (Background Music)

```
FREE OPTION:
  pixabay.com/music — royalty free, no attribution
  Search terms: "documentary", "inspiring", "tension",
                "corporate technology", "emotional piano"

PAID OPTION (if monetizing):
  epidemicsound.com ($15/mo) — full commercial license

MUSIC NAMING:
  music_scene01_tension.mp3
  music_scene02_building.mp3
  music_scene03_hopeful.mp3

MUSIC RULES:
  Volume in dialogue sections:   -24dB (well under voice)
  Volume in b-roll sections:     -16dB
  Volume in title cards:         -12dB
  Always fade in: 1.5 seconds
  Always fade out: 2.0 seconds
  Never hard cut music — always cross-fade between tracks
```

---

# 📁 PART 2: THE COMPLETE WORKFLOW
### Step-by-step — what happens first, second, third, always

---

```
THE GOLDEN RULE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCRIPT → VOICEOVER → ASSETS → MANIFEST → CODE → RENDER
  ↑                                               ↓
  └───────────── if render fails, fix code ───────┘

NEVER skip a step.
NEVER write code before voiceover exists.
NEVER render before assets are confirmed present.
NEVER proceed to minute 2 before minute 1 is approved.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## STEP 1 — SCRIPT WRITING
**Tool: This Chat (Claude)**
**Time: 30–45 minutes**

```
WHAT HAPPENS:
  1a. Provide topic + audience + voiceover type
  1b. Claude runs PHASE 1 research (6+ real cited stats)
  1c. Claude writes FULL script split into 1-minute blocks
  1d. Each block has:
        - Exact word count (target: 140-155 words per minute)
        - Read time estimate
        - [PAUSE] markers with duration
        - [EMPHASIS] markers on key words
        - [VISUAL CUE] for every 3-5 second window
        - Emotion target per section
  1e. Review each minute — approve or request changes
  1f. When all 5 minutes approved → save to SCRIPT.md

SCRIPT FORMAT (every minute looks like this):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MINUTE 1 | WORDS: 147 | DURATION: ~59 sec
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[0:00-0:06] — 6 sec — ~14 words
"Every two minutes, someone dies from a cancer
 that was caught too late."
[PAUSE: 1.5 sec] [VISUAL: hospital corridor]
[EMOTION: shock/gravity]

[0:07-0:13] — 6 sec — ~16 words
"Not because the treatment doesn't exist.
 Because the scan happened [EMPHASIS]six months[/EMPHASIS] too late."
[PAUSE: 0.5 sec] [VISUAL: CT scan image]
[EMOTION: concern]

[0:14-0:20] — 6 sec — ~15 words
"Artificial intelligence is about to change
 every single part of that sentence."
[PAUSE: 1.0 sec] [VISUAL: neural network animation]
[EMOTION: possibility/curiosity]
...continues to 1:00
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SAVE LOCATION: videogen-studio/SCRIPT.md
GATE: Do not proceed to Step 2 without full
      script approval for the current minute.
```

---

## STEP 2 — VOICEOVER GENERATION
**Tool: ElevenLabs**
**Time: 15–20 minutes per minute of video**

```
WHAT HAPPENS:
  2a. Open elevenlabs.io
  2b. Select approved voice (Adam/Rachel)
  2c. Set exact slider values (see Tool 3 above)
  2d. Paste MINUTE 1 script text — add SSML tags:
        <break time="1.5s"/> at every [PAUSE] marker
        <emphasis level="strong">word</emphasis> at every [EMPHASIS]
  2e. Generate — listen from start to finish
  2f. If timing is wrong (too fast/slow):
        Too fast → add <break time="0.5s"/> between sentences
        Too slow → remove some <break> tags
  2g. Target duration: within 2 seconds of script estimate
  2h. Download → save as vo_scene01_v1.mp3
  2i. Import to Audacity (free) — check:
        Peak level: should not exceed -6dB
        If it does: Effect → Normalize → -6dB
  2j. Export final as: vo_scene01_FINAL.mp3
  2k. Record EXACT duration in milliseconds

DURATION RECORD (critical for Remotion):
  vo_scene01_FINAL.mp3 → duration: 58,420ms → 1752 frames at 30fps

SAVE LOCATION: public/assets/audio/vo_scene01_FINAL.mp3

GATE: Know the EXACT frame count before writing any code.
      All Remotion <Sequence> timings are in FRAMES, not seconds.
      Formula: seconds × 30 = frames
```

---

## STEP 3 — ASSET SOURCING
**Tool: Antigravity + Pexels API + Manual download**
**Time: 20–30 minutes per minute of video**

```
WHAT HAPPENS:
  3a. From the approved script, extract every [VISUAL CUE]
  3b. Create an asset wishlist for this minute:

  MINUTE 1 ASSET WISHLIST:
  ┌─────┬────────────────────────┬──────────────┬──────────┐
  │  #  │ Description            │ Duration Need│ Source   │
  ├─────┼────────────────────────┼──────────────┼──────────┤
  │  1  │ Hospital corridor      │ min 6 sec    │ Pexels   │
  │  2  │ CT scan image          │ static image │ Existing │
  │  3  │ Neural network anim    │ min 5 sec    │ Existing │
  │  4  │ Cancer cells microscope│ min 4 sec    │ Existing │
  │  5  │ Bar chart (stat data)  │ build in AE  │ Build it │
  └─────┴────────────────────────┴──────────────┴──────────┘

  3c. CHECK EXISTING ASSETS FIRST:
      /goal "Scan public/assets/ folder, list all files
             with name, size, and duration for video files,
             output as asset_check.json"

  3d. FOR MISSING VIDEO ASSETS → Pexels API:
      /goal "Search Pexels for 'hospital corridor slow motion',
             download top 3 results to public/assets/broll/,
             verify each is min 5 seconds, log to MANIFEST.json"

  3e. FOR MISSING IMAGES → Pexels or Unsplash:
      Manual download OR:
      /goal "Search Pexels photos for 'CT scan radiology',
             download 2 high-res images to public/assets/images/"

  3f. FOR CHARTS → Build in Datawrapper:
      Go to datawrapper.de → New Chart
      Enter data manually from stats.json
      Export as PNG 2x → save to public/assets/charts/

  3g. VERIFY EVERY ASSET before proceeding:
      File exists: ✅
      Correct resolution (min 1080p): ✅
      Correct format (MP4/JPG/PNG): ✅
      Duration sufficient: ✅
      Content matches what script needs: ✅

GATE: ALL assets for minute 1 must be ✅ confirmed.
      No code written until this gate passes.
```

---

## STEP 4 — ASSET MANIFEST UPDATE
**Tool: Antigravity**
**Time: 5–10 minutes**

```
WHAT HAPPENS:
  4a. Agent updates MANIFEST.json with all confirmed assets

  4b. MANIFEST.json FORMAT:
  {
    "last_updated": "2026-07-30T10:00:00Z",
    "assets": [
      {
        "id": "broll_001",
        "filename": "hospital_corridor.mp4",
        "path": "public/assets/broll/hospital_corridor.mp4",
        "type": "video",
        "duration_ms": 9700,
        "duration_frames": 291,
        "resolution": "1920x1080",
        "fps": 30,
        "scene_assignment": [1, 5],
        "used_at_seconds": [3, 196],
        "color_grade": "+5 warmth, clean clinical whites",
        "verified": true,
        "verified_date": "2026-07-30"
      },
      {
        "id": "img_001",
        "filename": "lung-ct-clean.png",
        "path": "public/assets/scans/lung-ct-clean.png",
        "type": "image",
        "resolution": "1920x1080",
        "scene_assignment": [1, 3],
        "used_at_seconds": [14, 89],
        "border_applied": true,
        "shadow_applied": true,
        "verified": true,
        "verified_date": "2026-07-30"
      }
    ],
    "missing_assets": [],
    "minute_1_ready": true,
    "minute_2_ready": false
  }

  4c. MANIFEST RULE:
      minute_X_ready only becomes TRUE when:
      - All video assets for that minute are verified
      - All image assets verified
      - All charts built and verified
      - Voiceover for that minute is confirmed

GATE: MANIFEST shows minute_1_ready: true
      ONLY THEN does code generation begin.
```

---

## STEP 5 — CODE GENERATION
**Tool: Antigravity + This Chat**
**Time: 30–45 minutes per minute**

```
WHAT HAPPENS:
  5a. Paste MANIFEST.json into this chat for the minute
  5b. Paste the approved script minute into this chat
  5c. Provide voiceover frame count
  5d. Claude generates complete Remotion component code
  5e. Code is ONLY for this one minute — nothing else
  5f. Copy code → paste into Antigravity Editor View
  5g. Save as: src/remotion/compositions/Scene01.tsx
  5h. If errors in Antigravity terminal:
        Paste error back here → get fix → repeat

CODE STRUCTURE WE ALWAYS FOLLOW:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Scene01.tsx — MINUTE 1 (0:00 - 1:00)
// Voiceover: 1752 frames at 30fps (58.4 sec)

import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  Sequence,
  staticFile
} from 'remotion';

// ─── DESIGN TOKENS ───────────────────────────────────
const COLORS = {
  canvas:     '#FFFFFF',
  canvasAlt:  '#F4F4F4',
  voxRed:     '#E63329',
  voxBlue:    '#1A6FE8',
  voxYellow:  '#F5C518',
  voxGreen:   '#2EAF6E',
  voxPurple:  '#7B3FE4',
  textPrimary:'#1A1A1A',
  textGrey:   '#444444',
  border:     '#E0E0E0',
};

const FONTS = {
  display: 'Freight Display Black, Georgia, serif',
  heading: 'Source Serif Pro, Georgia, serif',
  body:    'Source Sans Pro, Arial, sans-serif',
  data:    'Bebas Neue, Impact, sans-serif',
};

// ─── HELPER: CLAMP INTERPOLATE ────────────────────────
const anim = (frame, [f0, f1], [v0, v1], easing = Easing.out(Easing.cubic)) =>
  interpolate(frame, [f0, f1], [v0, v1], {
    easing,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// ─── COMPONENT: SLIDE-UP TEXT (ANIM 06) ───────────────
const SlideUpText = ({ frame, startFrame, children, style }) => {
  const opacity = anim(frame, [startFrame, startFrame + 10], [0, 1]);
  const y       = anim(frame, [startFrame, startFrame + 10], [20, 0]);
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

// ─── COMPONENT: CARD SLIDE-UP (ANIM 02) ───────────────
const StatCard = ({ frame, startFrame, number, label, color, source }) => {
  const s = spring({ frame: frame - startFrame, fps: 30,
                     config: { damping: 12, stiffness: 180 }});
  const y = interpolate(s, [0, 1], [60, 0]);
  const o = interpolate(s, [0, 1], [0, 1]);
  return (
    <div style={{
      opacity: o,
      transform: `translateY(${y}px)`,
      background: COLORS.canvas,
      border: `2px solid ${COLORS.border}`,
      borderRadius: 12,
      padding: '24px 32px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.10)',
    }}>
      <div style={{ fontSize: 72, fontFamily: FONTS.display,
                    color: color || COLORS.voxRed,
                    lineHeight: 1 }}>{number}</div>
      <div style={{ fontSize: 24, fontFamily: FONTS.body,
                    color: COLORS.textGrey, marginTop: 8 }}>{label}</div>
      {source && (
        <div style={{ fontSize: 16, fontFamily: FONTS.body,
                      color: '#999', marginTop: 4,
                      fontStyle: 'italic' }}>{source}</div>
      )}
    </div>
  );
};

// ─── COMPONENT: VOX UNDERLINE (ANIM 01) ───────────────
const VoxUnderline = ({ frame, startFrame, width }) => {
  const w = anim(frame, [startFrame, startFrame + 14], [0, width]);
  return (
    <div style={{
      height: 4,
      width: w,
      background: COLORS.voxYellow,
      borderRadius: 2,
      marginTop: 4,
    }}/>
  );
};

// ─── MAIN SCENE COMPONENT ─────────────────────────────
export const Scene01 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Voiceover duration: 1752 frames (58.4 sec)
  // All Sequence startFrom values are in FRAMES

  return (
    <AbsoluteFill style={{ background: COLORS.canvas }}>

      {/* VOICEOVER — drives all timing */}
      <Audio src={staticFile('assets/audio/vo_scene01_FINAL.mp3')}
             volume={1.0} />

      {/* BACKGROUND MUSIC — under everything */}
      <Audio src={staticFile('assets/audio/music_scene01.mp3')}
             volume={0.12} />

      {/* ── CUT 1: Hospital Corridor (frames 0-180 / 0:00-6:00) ── */}
      <Sequence from={0} durationInFrames={180}>
        <AbsoluteFill>
          <Video src={staticFile('assets/broll/hospital_corridor.mp4')}
                 style={{ width: '100%', height: '100%',
                           objectFit: 'cover', filter: 'brightness(1.05) warmth(1.1)' }}
                 startFrom={0} />
          {/* White gradient overlay at bottom */}
          <div style={{
            position:'absolute', bottom:0, left:0, right:0, height:300,
            background:'linear-gradient(transparent, rgba(255,255,255,0.95))'
          }}/>
          {/* Text in bottom white zone */}
          <SlideUpText frame={frame} startFrame={30} style={{
            position:'absolute', bottom:80, left:80, right:80,
            fontFamily: FONTS.display, fontSize: 68,
            color: COLORS.textPrimary, lineHeight:1.2
          }}>
            Every two minutes, someone dies from a cancer
            that was caught too late.
          </SlideUpText>
        </AbsoluteFill>
      </Sequence>

      {/* ── CUT 2: CT Scan Split Screen (frames 180-360 / 6:00-12:00) ── */}
      <Sequence from={180} durationInFrames={180}>
        ...
      </Sequence>

      {/* continues for all cuts in minute 1 */}

    </AbsoluteFill>
  );
};
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANTIGRAVITY COMMAND FOR CODE:
  /goal "Create the Remotion Scene01.tsx component using
         the code I've pasted in. Save to
         src/remotion/compositions/Scene01.tsx.
         Run 'npx remotion studio' and confirm it loads."

GATE: Remotion Studio preview loads Scene01 without errors.
      Visual check — does it look approximately right?
      If yes → proceed to test render.
      If no → fix errors, repeat.
```

---

## STEP 6 — TEST RENDER
**Tool: Antigravity terminal + Remotion**
**Time: 5–15 minutes per minute**

```
WHAT HAPPENS:
  6a. Antigravity runs render command:
      /goal "Render Scene01.tsx to out/scene01_test.mp4
             at 1080p 30fps using npx remotion render"

  6b. Watch for errors in terminal — common ones:
      "Cannot find module" → check import paths
      "File not found"     → check staticFile() path
      "Duration mismatch"  → check frame counts

  6c. Open out/scene01_test.mp4 in VLC / Windows Media Player

  6d. REVIEW CHECKLIST for test render:
      □ Voiceover starts at right moment
      □ No cut exceeds 5 seconds
      □ No text overlaps other text
      □ All videos play (not black frames)
      □ All images appear (not broken)
      □ Music is audible but not loud
      □ VOX yellow underlines appear on key terms
      □ Transitions between cuts are smooth
      □ White background — zero dark backgrounds
      □ No jarring audio cuts

  6e. If anything fails → note exact timestamp
      → bring back here for surgical fix (VIDFIX)
      → Antigravity applies the fix
      → Re-render → Re-review

  6f. When render passes all checks:
      → Mark MANIFEST.json: minute_1_approved: true
      → Move on to Minute 2 SCRIPT (Step 1 again)

RENDER SETTINGS (always use these):
  --codec h264
  --fps 30
  --width 1920
  --height 1080
  --crf 18      ← quality level (lower = better quality)
  --pixel-format yuv420p  ← max compatibility

GATE: Human eyes watch the full minute.
      All checklist items pass.
      ONLY THEN: minute_1_approved: true
```

---

## STEP 7 — FINAL ASSEMBLY (After all 5 minutes approved)
**Tool: Antigravity + Remotion**
**Time: 30–60 minutes**

```
WHAT HAPPENS:
  7a. Update Root.tsx to include all 5 scenes in Series:

  // Root.tsx
  import {Composition, Series} from 'remotion';
  import {Scene01} from './compositions/Scene01';
  import {Scene02} from './compositions/Scene02';
  import {Scene03} from './compositions/Scene03';
  import {Scene04} from './compositions/Scene04';
  import {Scene05} from './compositions/Scene05';

  export const RemotionRoot = () => (
    <Composition
      id="FullVideo"
      component={() => (
        <Series>
          <Series.Sequence durationInFrames={1752}>
            <Scene01 />
          </Series.Sequence>
          <Series.Sequence durationInFrames={1710}>
            <Scene02 />
          </Series.Sequence>
          ...
        </Series>
      )}
      durationInFrames={8964}  // sum of all scenes
      fps={30}
      width={1920}
      height={1080}
    />
  );

  7b. Final render command:
      npx remotion render src/remotion/Root.tsx FullVideo \
      out/FINAL_VIDEO.mp4 --codec h264 --crf 18

  7c. Final review — watch full 5 minutes
  7d. Export for platform:
      YouTube: H.264, 1080p, 20Mbps, AAC 320kbps
      Instagram: H.264, 1080x1080 or 1080x1920, 15Mbps
```

---

# 📁 PART 3: THE RULES — NON-NEGOTIABLE
### These never change, no matter the topic

---

```
VISUAL RULES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ❌ ZERO dark backgrounds — minimum is #F4F4F4
  ❌ ZERO cuts longer than 5 seconds
  ❌ ZERO linear animations — always spring() or Easing.out()
  ❌ ZERO overlapping text elements at same Y position
  ❌ ZERO raw rectangular images — always with border + shadow
  ❌ ZERO empty seconds — every frame has an assigned asset
  ✅ Every key term gets a VOX Yellow underline (#F5C518)
  ✅ Pattern interrupt every 15–20 seconds
  ✅ Every chapter opens with a chapter title card
  ✅ Minimum 3 text stagger delays per screen (8 frames each)
  ✅ Maximum 4 text elements on screen simultaneously

AUDIO RULES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ❌ ZERO graphic events without a sound event
  ❌ ZERO hard music cuts — always cross-fade
  ✅ Voiceover: -6dB peak
  ✅ Background music in dialogue: -24dB
  ✅ Background music in b-roll: -16dB
  ✅ SFX: -10dB to -14dB (never louder than voice)

WORKFLOW RULES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ❌ Never write code before voiceover exists
  ❌ Never render before assets are verified in MANIFEST
  ❌ Never proceed to next minute before current is approved
  ❌ Never use placeholder assets in final code
  ✅ Always check MANIFEST.json before starting code
  ✅ Always render test at 1080p before final render
  ✅ Always watch the full minute before approving

NAMING RULES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Videos:     broll_[description]_[id].mp4
  Images:     img_[description]_[id].jpg/.png
  Charts:     chart_[topic]_[type]_v[n].png
  Voiceover:  vo_scene[n]_FINAL.mp3
  Music:      music_scene[n]_[mood].mp3
  SFX:        sfx_[type]_[n].wav
  Components: Scene[n].tsx (01, 02, 03, 04, 05)
```

---

# 📁 PART 4: THE ANTIGRAVITY AGENTS FILE
### Save this as `.agents/agents.md` in your workspace

---

```markdown
# VIDEO PRODUCTION TEAM

## Agent: Script Writer
Role: Writes video scripts minute by minute
Rules:
  - 140-155 words per minute target
  - Include [PAUSE], [EMPHASIS], [VISUAL CUE] markers
  - Every stat must have source + year
  - Must identify emotion target per section

## Agent: Asset Manager
Role: Sources, downloads, and verifies all assets
Rules:
  - Use Pexels API for video footage
  - Verify minimum resolution 1920x1080
  - Verify minimum duration 5 seconds for video
  - Update MANIFEST.json after every download
  - Never mark minute_ready: true unless all assets verified

## Agent: Remotion Developer
Role: Writes Scene components in TypeScript/React
Rules:
  - Never start coding without approved MANIFEST
  - Never use hardcoded timing — always frame-based
  - Always import from staticFile() — never absolute paths
  - Follow design tokens in COLORS and FONTS objects
  - Every animation uses spring() or Easing.out()
  - No dark backgrounds (#000 or #111) ever

## Agent: QA Reviewer
Role: Watches rendered video and reports issues
Rules:
  - Check all 10 items in review checklist
  - Report exact timestamp of each issue
  - Never approve with any checklist item failing
```

---

# 📁 PART 5: QUICK REFERENCE — SESSION STARTUP
### Paste this at the START of every new chat session

---

```
═══════════════════════════════════════════════════════
SESSION STARTUP — READ THIS FIRST
═══════════════════════════════════════════════════════

PROJECT: [Video Topic Here]
CURRENT STATUS: [Step X of 7 — Minute Y of 5]

TOOLS IN USE:
  Antigravity IDE:  videogen-studio/ workspace open ✅
  Remotion:         npm installed ✅ / needs install ❌
  ElevenLabs:       logged in ✅ / need to login ❌
  Pexels API Key:   stored in .env ✅ / need to set ❌

CURRENT MINUTE STATUS:
  Minute 1: Script ✅ | VO ✅ | Assets ✅ | Code ✅ | Render ✅ | APPROVED ✅
  Minute 2: Script ✅ | VO ❌ | Assets ❌ | Code ❌ | Render ❌ | PENDING ⏳
  Minute 3: Not started ❌
  Minute 4: Not started ❌
  Minute 5: Not started ❌

ASSETS LOCATION:
  C:\Users\dell\Downloads\videogen-studio\public\assets\

MANIFEST LOCATION:
  C:\Users\dell\Downloads\videogen-studio\MANIFEST.json

NEXT ACTION: [e.g., "Generate voiceover for Minute 2"]

ACTIVE COMMAND: [VIDGEN / VIDCODE / VIDFIX / VIDTEST]
═══════════════════════════════════════════════════════
```

---

# 📁 PART 6: COMMAND REFERENCE CARD

```
┌─────────────────────────────────────────────────────────────────────┐
│                    COMPLETE COMMAND CARD                            │
├──────────────────────────┼──────────────────────────────────────────┤
│ COMMAND                  │ WHAT I DELIVER                           │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDGEN: [topic]          │ Full research + 5-min script + bible     │
│                          │ Audience: [public/investor/medical]      │
│                          │ Voice: [AI/human/host/text-only]         │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDSCRIPT: M[n]          │ Script for minute N only                 │
│                          │ Includes word count + visual cues        │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDASSETS: M[n]          │ Full asset wishlist for minute N         │
│                          │ With Pexels search terms for each        │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDCODE: M[n]            │ Remotion Scene0N.tsx code                │
│                          │ Paste: script + manifest + VO frames     │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDFIX: [issue]          │ Surgical fix to exact problem            │
│                          │ Include timestamp of issue               │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDTEST: M[n]            │ 15-second pilot sequence code only       │
│                          │ Quick sanity check before full minute    │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDMANIFEST              │ Generate MANIFEST.json template          │
│                          │ Ready to fill with your assets           │
├──────────────────────────┼──────────────────────────────────────────┤
│ VIDASSEMBLE              │ Root.tsx assembly code                   │
│                          │ Joins all approved minutes               │
└──────────────────────────┴──────────────────────────────────────────┘

ANTIGRAVITY SLASH COMMANDS (type in Agent Manager):
  /goal "..."      → Give agent a task to execute
  /grill-me "..."  → Agent asks questions before executing
  /schedule "..."  → Schedule recurring task
```

---

> 🎯 **This file IS your studio.** Save it as `MASTER_OPERATIONS.md` in your videogen-studio root folder. Paste the Session Startup block at the beginning of every new chat. Use the command card for every action. Follow the 7 steps in order, one minute at a time, and the video builds itself correctly every single time — no failed renders, no missing assets, no overlapping text, no dark backgrounds, no wasted hours.
>
> **Ready to start? Type:** `VIDSCRIPT: M1` and paste your topic + audience + voice preference. We build Minute 1 right now. 🎬
