---
name: dreams-untold-video-standard
description: Official production rules, motion graphics standards, YouTube safe zones, branding guidelines, and asset verification patterns for Dreams Untold investigative documentaries in Remotion.
---

# Dreams Untold: Documentary Production & Motion Graphics Standard

This skill defines the official production standards, motion graphics patterns, branding rules, and verification procedures for the **Dreams Untold** investigative documentary series built with Remotion.

---

## 1. Channel Identity & Branding Architecture

### Core Brand Values
- **Channel Name:** `Dreams Untold`
- **Focus:** High-stakes investigative documentaries uncovering the hidden physical, financial, and political systems behind technology and global capital.
- **Visual Aesthetic:** High-contrast Apple/Bloomberg liquid glass, obsidian dark frames, and signature coral/peach accents (`#FF6B4A`, `#FF8A65`).

### Channel Assets
- **Logo File:** `public/images/channel_logo.png` (or topic-specific path).
- **Logo Styling:** Framed inside a circular badge with a glowing coral/peach border:
  ```tsx
  <div style={{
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
  }}>
    <Img src={staticFile('images/channel_logo.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
  ```

### Channel Branding Restraint (Outro-Only Law)
- **STRICT BAN on Mid-Roll Branding Popups:** Do NOT place mid-roll corner popups (`DreamsUntoldCornerReminder`) or watermarks across the documentary timeline. Viewers find mid-roll subscriber popups distracting and amateurish.
- **Exclusive Outro Screen Standard:** The channel logo, name (`DREAMS UNTOLD`), subscribe CTA, and editorial attribution credits appear **exclusively on the final outro end card** (final 6–10 seconds of the video).
- **Official Outro End Card Standard:**
  - 48px circular glowing Dreams Untold emblem.
  - Channel title: `DREAMS UNTOLD` in bold Space Mono (`letterSpacing: '0.18em'`).
  - Documentary title in Playfair Display serif.
  - Call-to-Action button: Vibrant peach/coral pill (`#FF6B4A`).
  - Mandatory Fair Use Attribution: Space Mono small font crediting news and broadcast archives under 17 U.S.C. § 107.


---

## 2. Strict Zero-Emoji Policy (Absolute Law)

- **Zero Emojis Permitted:** Absolutely NO emojis are allowed anywhere in the motion graphics, overlays, captions, lower thirds, or end cards.
- **Replacement Rules:**
  - **Icons:** Always use clean, inline vector SVGs (`<svg viewBox="0 0 24 24">...</svg>`) with explicit `fill`, `stroke`, `strokeWidth`, and dimensions.
  - **Countries/Flags:** Never use flag emojis (e.g. 🇩🇪, 🇯🇵, 🇬🇧). Use sovereign typography badges (e.g. `[DEU]`, `[JPN]`, `[GBR]`).
  - **Alerts/Warnings:** Never use ⚡, 💡, ⚠️, 🔔. Use styled text badges (`CRITICAL BOTTLENECK`, `MACRO ALERT`, `RESEARCH NOTE`) or inline SVG icons.
- **Pre-Render Emoji Audit Script:**
  ```bash
  python -c "import os, re; ptn = re.compile(r'[\U00010000-\U0010ffff\u2600-\u27ff\u2300-\u23ff\u2b50-\u2b55\u203c-\u2049]'); matches = [(os.path.join(r, f), i) for r, _, fs in os.walk('src') for f in fs if f.endswith(('.ts', '.tsx')) for i, l in enumerate(open(os.path.join(r, f), 'r', encoding='utf-8', errors='ignore'), 1) if ptn.findall(l)]; assert len(matches) == 0, f'Found {len(matches)} emojis: {matches}'; print('ZERO EMOJIS CONFIRMED!')"
  ```

---

## 3. YouTube Safe Zones & Card Placement

### The 160px Bottom Rule
- The bottom 160px of the 1920x1080 canvas is strictly reserved for:
  1. YouTube video player progress bar and playback controls.
  2. YouTube auto-generated Closed Captions (CC).
  3. Mobile device navigation bars.
- **Placement Rules:**
  - **NEVER** place full-width motion graphics cards spanning the bottom screen (`bottom: 50`, `width: 100%`).
  - **Interactive & Telemetry Cards:** Anchor to **top corners** (`top: 75px` or `top: 80px`), either left or right.
  - **Card Width Limits:** Keep card width between 620px and 720px. This leaves half the screen completely open to showcase the primary video b-roll.
  - **Speech Subtitles & Kinetic Captions:** Position above the 160px barrier (`bottom: 80px` to `bottom: 120px`), centered, using high-contrast pills with semi-opaque glass backgrounds.

---

## 4. Design Tokens & White & Peach Liquid Glass Standard

### Color Palette & Aesthetic Tokens
- **Liquid Glass Container:** `rgba(255, 255, 255, 0.22)`
- **Backdrop Filter:** `blur(30px) saturate(190%)` (Webkit: `blur(30px) saturate(190%)`)
- **Container Border:** `1.5px solid rgba(255, 255, 255, 0.55)`
- **Signature Accent Border:** `borderLeft: '6px solid #FF6B4A'`
- **Signature Peach/Coral Accent:** `#FF6B4A`
- **Secondary Peach/Orange Accent:** `#FF8A65`
- **Glass Pill Background:** `rgba(255, 255, 255, 0.35)` with `1px solid rgba(255, 255, 255, 0.60)`
- **Primary Text:** `#FFFFFF` with drop shadow (`textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)'`)
- **Muted Subtext:** `rgba(255, 255, 255, 0.90)` with drop shadow (`textShadow: '0 1px 6px rgba(0, 0, 0, 0.75)'`)
- **Zero Bot Look Law:** Absolutely NO solid dark navy `#0F172A` / `#000` / `#111` containers, and NO heavy dark box-shadows (`boxShadow: 'none'`). Motion graphics must look like luminous, high-end Apple/Bloomberg frosted liquid glass.

### Standard White & Peach Liquid Glass Component Spec
```tsx
const liquidGlassCardStyle: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.22)',
  backdropFilter: 'blur(30px) saturate(190%)',
  WebkitBackdropFilter: 'blur(30px) saturate(190%)',
  borderRadius: 24,
  border: '1.5px solid rgba(255, 255, 255, 0.55)',
  borderLeft: '6px solid #FF6B4A',
  boxShadow: 'none',
  padding: '24px 32px',
};
```

### Typography Hierarchy
- **Header Titles:** `fontSize: 22`–`26`, `fontWeight: 900`, `letterSpacing: '-0.02em'`, `textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)'`.
- **Key Metrics / Big Numbers:** `fontSize: 36`–`48`, `fontWeight: 900`, `color: '#FFFFFF'`.
- **Body & Bullet Points:** `fontSize: 14`–`16`, `fontWeight: 600`, `lineHeight: 1.45`, `color: '#FFFFFF'`.
- **Category Pills:** `fontSize: 11`–`12`, `fontWeight: 900`, `letterSpacing: '0.08em'`, uppercase, padding `4px 10px`, `borderRadius: 6`.
- **Source Credits:** Small glass pill in bottom-right (`bottom: 36, right: 48`), `fontSize: 12`, with coral `●` indicator.

---

## 5. Footage Integrity & Video Continuity
- **Topic Viability Gatekeeper (The Visual Proof Test) [RULE #0]:**
  - Never greenlight a video topic without verifying that 70%+ of the core narrative beats have direct, authentic camera/broadcast footage of the actual subject, event, or confrontation.
  - If an investigative story exists primarily as deleted social accounts, phone calls, or article text, it is a written article, NOT a YouTube documentary.
  - **Proxy Video Fallacy Banned:** Never use generic b-roll (trading floors, unrelated news anchors, generic phone scrolls) to compensate for missing topic footage.
- **Strict Event-Year Verification & Era Matching (Rule 0.5):**
  - Never download footage based solely on search keywords. Inspect `upload_date` and broadcast timestamp (`yt-dlp --print "%(upload_date)s | %(title)s"`) before downloading.
  - 100% of footage and audio must match the exact event year (e.g. 2026 for DevDay 2026) unless an explicit historical comparison is narrated. Never introduce past-year footage (e.g. 2024 DevDay interview in a 2026 documentary).
- **Audio-to-Video Demonstrator Match:**
  - In all unmuted sequences, spoken dialogue must 100% match the human on screen, their gestures, and the exact physical or digital demo shown (never cross-play audio from one demo over another).
- **100% Authentic Real-World Footage Only:**
  - Real keynotes, real corporate headquarters, real press conferences, real port operations, real trading floors.
  - Zero fake stock, zero cartoon animations, zero generic AI renders.
- **Zero Video Repetition (The Uniqueness Rule):**
  - Every single video cut across the entire documentary timeline must be completely distinct.
  - Never repeat a clip (e.g. repeating a ship transit or stock bell ring). If a topic is revisited, use an alternate camera angle or recent event footage.
- **Dynamic Ending Sequence (No Static Lingering):**
  - Never hold on a single image for more than 3.5–4.0 seconds.
  - For corporate headquarters reveals, cross-cut between 4 to 5 verified real buildings every 100–120 frames (3.3s–4.0s) with architectural location badges (`[CITY] Building Name · Role`) and gentle Ken Burns pushes (`scale: 1.0 -> 1.07`).

---

## 6. Audio Engineering Architecture

- **Multi-Track Mixing:**
  1. **Voiceover Track:** Edge TTS `en-US-AndrewMultilingualNeural` at `-3%` rate and `-2Hz` pitch, volume `1.0`. Add natural breathing pauses (`...`, `,`, `—`) in the script.
  2. **Tension Drone Bed:** Low-frequency ambient tension sound bed (`documentary_tension_bed.mp3`) at volume `0.18` to `0.22` throughout the entire video.
  3. **Unmuted Live Footage Audio:** When narration takes a deliberate pause (e.g. historical speech clip, stock exchange bell ring, crowd clapping), unmute the footage audio with a 15-frame volume ease-in/ease-out. Ensure zero collision with narration.
  4. **Broadcast Loudness Normalization (`-18 LUFS` Mandate):** Raw live stream captures often register as low as -35 dB mean volume. Every unmuted clip MUST be normalized before timeline entry using `ffmpeg -af loudnorm=I=-18:TP=-1.5:LRA=11` so speech matches narrator power.
- **Timeline Synchronization:** Always compute audio file durations using `ffprobe` down to the exact millisecond and frame count (at 30fps), recording cumulative offsets in an `audio_manifest.json`.

---

## 7. Pre-Render 10-Point QA Verification Checklist

Before initiating any full video render (`npx remotion render`), execute this verification:

1. [ ] **Asset Existence:** All `staticFile()` references verified on disk (0 missing files).
2. [ ] **Montage Uniqueness:** All montage images in data arrays verified 100% unique (0 duplicate paths).
3. [ ] **Video Cut Uniqueness:** Every video cut verified distinct (0 repeated video files).
4. [ ] **Zero Emoji Audit:** Codebase scanned via Unicode codepoint inspection (`TOTAL EMOJIS: 0`).
5. [ ] **25-Second Reminder:** `DreamsUntoldCornerReminder` scheduled at Frame 750 (25.0s, duration 180 frames) with animated Subscribe button.
6. [ ] **End Card Branding:** Final card verified with official Dreams Untold glowing logo, title, and SVG subscribe button.
7. [ ] **YouTube Safe Zone:** All cards anchored to top corners (`top: 75px` or `top: 80px`), keeping the bottom 160px completely open.
8. [ ] **Typography Scale:** No text below 14px; high-contrast white text with drop shadows on glass.
9. [ ] **Ending Dynamic Pacing:** Ending sequence verified to cycle through verified offices every ~3.5s with location badges.
10. [ ] **TypeScript Build:** Project compiles with zero errors (`npx tsc --noEmit`).

---

## 8. Video Footage Transcoding & Remotion Render Stability (Zero-Lag Mandate)

### All-Intra Transcoding Standard for Remotion Rust Compositor
To completely eliminate Chromium seek lag, frame oscillating stutter, and compositor seek errors (`Compositor error: No frame found at position X`), all MP4 video footage must be standardized to:
- **Zero B-Frames & All-Intra GOP:** Every frame is an independent I-frame (`-bf 0 -g 1 -keyint_min 1`). Never allow B-frames (`has_b_frames > 0`). Chromium's frame-by-frame seek oscillates on B-frames, baking micro-stutters and seek lag into the render.
- **Constant Frame Rate (CFR):** 30.0 fps (`-r 30`).
- **Pixel Format:** 8-bit YUV 4:2:0 progressive (`-pix_fmt yuv420p`).
- **Color Standards:** Full broadcast BT.709 (`-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709`).
- **Faststart MOOV Atom:** Relocated to the start of the container (`-movflags +faststart`).
- **Audio:** High-clarity AAC 48kHz (`-c:a aac -b:a 192k -ar 48000`).

#### Mandatory Footage Normalization Command
```powershell
ffmpeg -i INPUT.mp4 `
  -c:v libx264 -preset veryfast -tune fastdecode `
  -bf 0 -g 1 -keyint_min 1 -r 30 -pix_fmt yuv420p `
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 `
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -y OUTPUT.mp4
```

#### Mandatory Pre-Render B-Frame Verification
```powershell
ffprobe -v error -select_streams v:0 -show_entries stream=has_b_frames -of csv=p=0 OUTPUT.mp4
# MUST RETURN: 0
```

### Render Concurrency Guidelines
- Full long-form compositions (e.g. >10,000 frames) with all-intra footage render cleanly with `--concurrency=4`:
  ```bash
  npx remotion render src/index.ts AiTax "C:\Users\dell\Downloads\AiTax_v2.mp4" --concurrency=4
  ```

---

## 9. Multi-Agent Production Architecture & Zero-Synthetic Assets Law

### Concurrent Agent Roles
Documentaries are built by orchestrating specialized autonomous subagents concurrently:
1. **Voiceover & Audio Specialist**: Generates narration with approved voice **`en-US-AndrewMultilingualNeural`** at `rate="-3%"`, `pitch="-2Hz"` (ChristopherNeural is retired), times pauses, runs `ffprobe` calibration, and builds `audio_manifest.json`.
2. **Archival Audio Cutter & Unmute Sound Designer**:
   - Scans raw archival footage (hearings, press conferences, earnings calls) using speech recognition / Whisper to extract high-impact spoken moments.
   - Transcodes unmuted broadcast clips with full 1080p video and crystal-clear AAC audio (`-c:a aac -b:a 192k`).
   - Unmutes footage in Remotion (`volume={1.0}`) with audio ducking on background music (`volume={0.08}`) and deliberate pause on narration VO.
   - Integrates `AUTHENTIC RECORDING · UNMUTED SPEECH` badge and kinetic subtitles synchronized to spoken words.
3. **Strict Real-Asset Manager & Verifier**:
   - Zero stock, zero Pexels, zero B-roll libraries.
   - **Zero Synthetic Cards in Assets**: Never use PIL or Python scripts to fake news cards, tweet cards, or article screenshots. Authentic evidence must be genuine web/archive screenshots (Wayback, news archives, SEC portals) or built natively as Remotion React components.
   - Standardizes and transcodes all footage to All-Intra 30fps CFR (`-bf 0 -g 1 -keyint_min 1`).
4. **Remotion UI & Motion Graphics Developer (White & Peach Liquid Glass)**:
   - Codes native TSX motion graphics in the White & Peach Liquid Glass design system (`rgba(255, 255, 255, 0.22)`, blur 30px, peach accents, zero dark HUD shadows).
   - Keeps YouTube bottom 160px safe zone clear.
   - Checks TypeScript zero error compliance (`npx tsc --noEmit`).
5. **Continuous Visual QA & Snapshot Auditor**:
   - **CRITICAL — Windows ENOSPC Rule**: NEVER use `npx remotion still` on Windows. The CLI copies the entire `public/` folder (can be 26 GB+) to `AppData\Local\Temp` before bundling, instantly filling the disk with an `ENOSPC` error. Use the Puppeteer dev server pattern exclusively (see Section 10).
   - Takes still snapshots via Puppeteer connected to the Remotion Studio dev server at `http://localhost:3000`.
   - Inspects snapshots with `view_file` to audit face occlusions, text wrapping, and contrast.
   - Verifies broadcast perfection before the user reviews in Remotion Studio.
6. **Absolute Golden Rule**: NEVER trigger final MP4 rendering until the user has reviewed the timeline in Remotion Studio and granted explicit approval.

---

## 10. Video #7: The AI Apocalypse Lie — Full Production Post-Mortem & Lessons Learned

> This is the most detailed production log in Dreams Untold history. Every agent running future productions MUST read this section in full before starting work on any new video.

---

### 10.1 Production Vital Statistics

| Parameter | Value |
|---|---|
| Title | The AI Apocalypse Lie |
| Target runtime | 8 min 42 s |
| Total frames | 15,661 frames @ 30 fps |
| Structure | Cold Open + 7 Acts + 8 Unmuted Moments + Outro |
| Voiceover files | 8 MP3s: `vo_cold_open.mp3`, `vo_act1.mp3` … `vo_act7.mp3` |
| Voice | `en-US-AndrewMultilingualNeural` · rate `"-3%"` · pitch `"-2Hz"` |
| Images in catalog | 95 authentic 1080p still images |
| Unmuted moments | 8 (Senate hearings, keynotes, earnings calls) |
| Music zones | 9-zone dynamic ducking system in `AiApocalypseSoundtrack.tsx` |
| Words per minute | 140–155 wpm |

---

### 10.2 RapidPhotoTickSequence.tsx — Complete Standard

This component is the primary visual vehicle for information-dense acts. 95 authentic 1080p still images drive the entire narrative at documentary pace.

#### Component Contract
```tsx
interface RapidPhotoTickSequenceProps {
  photos: string[];           // array of staticFile() paths
  framesPerPhoto?: number;    // default 22 (0.73s per photo)
  startFrame?: number;        // local frame offset within parent Sequence
  totalFrames: number;        // must match parent Sequence durationInFrames exactly
}
```

#### Rule 1 — Modulo Looping (Critical Bug Prevention)
```tsx
// WRONG — freezes on black screen when photoIndex >= photos.length
const photoIndex = Math.floor(localFrame / framesPerPhoto);

// CORRECT — loops perpetually, never undefined
const photoIndex = Math.floor(localFrame / framesPerPhoto) % photos.length;
```
This exact bug caused black-screen freezes in Video #7 production. `% photos.length` is mandatory on every photo index calculation.

#### Rule 2 — Alternating Ken Burns
```tsx
const isPushIn = photoIndex % 2 === 0;
const kenBurnsProgress = (localFrame % framesPerPhoto) / framesPerPhoto;
const scale = isPushIn
  ? interpolate(kenBurnsProgress, [0, 1], [1.0, 1.09])
  : interpolate(kenBurnsProgress, [0, 1], [1.09, 1.0]);
```

#### Rule 3 — Camera Flash on Cut
```tsx
const frameWithinPhoto = localFrame % framesPerPhoto;
const flashOpacity = interpolate(frameWithinPhoto, [0, 1, 2, 3], [0.30, 0.15, 0.0, 0.0], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});
// <div style={{ position:'absolute', inset:0, backgroundColor:'#FFFFFF', opacity: flashOpacity }} />
```

#### Rule 4 — Image Filter Limits
```tsx
// CORRECT — cinematic without crushing shadows
filter: 'contrast(1.06) brightness(0.96) saturate(1.05)'

// BANNED — images become near-black
filter: 'contrast(1.15) brightness(0.70) saturate(1.1)'
// HARD FLOOR: brightness must never go below 0.80
```

#### Rule 5 — Vignette Opacity Cap
```tsx
// CORRECT — subtle editorial depth
background: 'radial-gradient(ellipse at center, transparent 55%, rgba(6, 11, 22, 0.35) 100%)'

// BANNED — "black hole" edges
background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.80) 100%)'
// HARD CAP: fourth value rgba alpha must never exceed 0.35
// Enforce in code: const MAX_VIGNETTE_OPACITY = 0.35;
```

#### Rule 6 — Background Color
```tsx
// CORRECT
backgroundColor: '#070C16'
// BANNED
backgroundColor: '#000000'  // harsh contrast during image load
```

#### Pacing Guide
| Documentary Feel | framesPerPhoto | Duration/photo |
|---|---|---|
| Slow reveal | 28 | 0.93 s |
| Standard | 22 | 0.73 s |
| Visceral rapid-cut | 18 | 0.60 s |
| Extreme (use sparingly) | 12 | 0.40 s |

Video #7 used 22 fps/photo for Acts 1–5 and 18 fps/photo for the climactic Act 6.

---

### 10.3 Anti-AI Editorial Design Standard — The FT/Bloomberg Palette

The AI Apocalypse Lie retired the White & Peach Liquid Glass system for contexts where motion graphics overlay on footage or photo ticks. A new editorial palette was established:

#### BANNED (The AI-Generated SaaS Look)
- `#0F172A` / `#000000` / `#111111` opaque card backgrounds
- `font-family: system-ui, -apple-system` — generic tech dashboard aesthetic
- Neon glowing cyan borders: `box-shadow: 0 0 20px rgba(56, 189, 248, 0.8)`
- `Inter` font for headlines or body text
- Full-screen radial dark vignette overlays

#### REQUIRED Editorial Fonts

| Role | Font | Example Usage |
|---|---|---|
| Investigative headlines, pull quotes | `Playfair Display` / `Georgia` | Act title cards, subject quotes |
| Power word slams | `Impact` / `Bebas Neue` / `Oswald` | KineticWordPunch, breaking news bars |
| Data, citations, metadata | `Space Mono` | Timestamps, source tags, frame citations |
| Body text, card subheads | `Source Serif Pro` / `Garamond` | Editorial card body |

#### REQUIRED Color Tokens — Video #7 Standard

```typescript
const AGED_LINEN      = '#FAF7F0'; // warm off-white — card backgrounds
const NEWSPRINT_DOCK  = '#14171F'; // near-black — dock bars, letterbox
const OXBLOOD_RED     = '#991B1B'; // editorial red — act labels, critical alerts
const ANTIQUE_GOLD    = '#D97706'; // amber gold — stat highlights, source tags
const AMBER_HIGHLIGHT = '#F59E0B'; // bright amber — felt-tip highlighter
const DEEP_CHARCOAL   = '#1C1F24'; // text on light backgrounds
const PARCHMENT_WASH  = '#EFE8D8'; // dossier / Vox aesthetic background
const BLUEPRINT_BLUE  = '#00A3E0'; // Bloomberg industrial data accents

// Retained for channel branding only:
const CORAL           = '#FF6B4A'; // subscribe button, channel logo accent
```

#### KineticWordPunch Overlay Rule
```tsx
// When overlaying KineticWordPunch on RapidPhotoTickSequence — ALWAYS transparentBg
<KineticWordPunch word="APOCALYPSE" transparentBg={true} />
// transparentBg={false} creates a dark vignette that fights the photo background
```

#### EditorialChyron Bottom Safe Zone
```tsx
// Use bottom: 180 — not 160 — when placing chyrons
// 160px = YouTube controls minimum
// 20px breathing room = 180px total
style={{ position: 'absolute', bottom: 180, left: 80, right: 80 }}
```

---

### 10.4 Puppeteer Visual QA Standard (Replaces CLI `still` Forever on Windows)

**ABSOLUTE LAW: `npx remotion still` is banned on Windows.**

The CLI command copies the entire `public/` directory into `AppData\Local\Temp` before bundling. When `public/` contains 26 GB of footage and images, this fills the system drive and triggers `ENOSPC`, crashing the entire environment. This happened in Video #7 production and cost 2 hours of recovery time.

**The only approved QA method on Windows is Puppeteer connected to the Remotion Studio dev server.**

```javascript
// scratch/puppeteer_audit.cjs — commit this on DAY 1 of every project
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const COMPOSITION_URL = 'http://localhost:3000/AiApocalypse'; // change per project
const OUTPUT_DIR = path.join(__dirname, 'audit_frames');
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR);

async function captureFrame(frameNumber, label) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  // ALWAYS domcontentloaded — NEVER networkidle0 (causes timeout loop with hot-reload)
  await page.goto(COMPOSITION_URL, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1200));

  // Navigate frame-by-frame
  // ArrowRight = +1 frame in Remotion Studio scrubber
  for (let f = 0; f < frameNumber; f++) {
    await page.keyboard.press('ArrowRight');
    if (f % 100 === 0) await new Promise(r => setTimeout(r, 50)); // avoid key queue overflow
  }
  await new Promise(r => setTimeout(r, 600));

  const outPath = path.join(OUTPUT_DIR, `audit_${label}_f${frameNumber}.jpg`);
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 92 });
  console.log(`Captured: ${outPath}`);
  await browser.close();
  return outPath;
}

// Audit 25+ checkpoints
const checkpoints = [
  { frame: 0,     label: 'cold_open_start' },
  { frame: 90,    label: 'cold_open_title_slam' },
  { frame: 372,   label: 'act1_start' },
  { frame: 800,   label: 'act1_mid_graphic' },
  { frame: 1600,  label: 'unmuted_1_entry' },
  { frame: 1750,  label: 'unmuted_1_peak' },
  { frame: 1900,  label: 'unmuted_1_exit' },
  // ... add all act starts, unmuted entries/exits, subscribe moment, end card
  { frame: 15500, label: 'end_card_start' },
  { frame: 15660, label: 'end_card_final' },
];

(async () => {
  for (const cp of checkpoints) {
    await captureFrame(cp.frame, cp.label);
    // After each capture, use view_file to inspect the JPG
  }
  console.log('Audit complete. Inspect all frames in scratch/audit_frames/');
})();
```

**Visual Checklist for Every Captured Frame:**
- [ ] Bottom 160px completely clear (YouTube controls safe zone)
- [ ] No card or overlay blocking any face, eyes, or mouth
- [ ] No dark vignette alpha exceeding 0.35
- [ ] No AI-generated / SaaS card look (no dark navy opaque boxes)
- [ ] No emoji visible in rendered output
- [ ] Text readable at mobile thumbnail size (116x65px simulated)
- [ ] Editorial font hierarchy respected (not system-ui)
- [ ] All FT/Bloomberg palette colors — no rogue cyan or navy

---

### 10.5 Image Repetition Audit — `count_images.cjs` Standard

Run before EVERY preview and EVERY QA session. Maximum 2x usage per image across the entire documentary.

```javascript
// scratch/count_images.cjs
const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
const imageUsage = {};

function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const matches = content.match(/'[^']+\.(jpg|jpeg|png|webp)'/g) || [];
  matches.forEach(m => {
    const imgPath = m.replace(/'/g, '');
    imageUsage[imgPath] = (imageUsage[imgPath] || 0) + 1;
  });
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) walkDir(full);
    else if (f.endsWith('.tsx') || f.endsWith('.ts')) scanFile(full);
  });
}

walkDir(srcDir);

let violations = 0;
console.log('\n=== IMAGE USAGE AUDIT ===\n');
Object.entries(imageUsage)
  .sort(([, a], [, b]) => b - a)
  .forEach(([img, count]) => {
    const flag = count > 2 ? 'VIOLATION' : count === 2 ? 'WARNING ' : 'OK      ';
    console.log(`[${flag}] x${count} — ${img}`);
    if (count > 2) violations++;
  });

console.log(`\n${violations === 0 ? 'PASS: No image used more than 2x' : `FAIL: ${violations} images exceed 2x limit — replace before proceeding`}\n`);
process.exit(violations > 0 ? 1 : 0);
```

**Most Repeated Images in Video #7 (all required replacement):**

| Image | Peak Usage | Root Cause |
|---|---|---|
| `wiki_nyse.jpg` | 11x | Used as generic financial b-roll in every act |
| `ftc_doj_court_docket.jpg` | 9x | Used as generic "legal" filler |
| `datacenter_cooling_towers.jpg` | 8x | Became default "AI infrastructure" image |
| `altman_fears_closeup.jpg` | 7x | Default "Altman" image used without variety |

**Prevention:** Maintain `scratch/tick_photos_manifest.json` with live `usageCount` tracking. Increment the counter every time an image is added to any act's `photos[]` array.

```json
{
  "images": [
    {
      "file": "altman_senate_testifying.jpg",
      "caption": "Sam Altman — Senate Judiciary Committee, May 16 2023",
      "resolution": "1920x1080",
      "source": "CNBC YouTube screenshot",
      "era": "2023",
      "usageCount": 2,
      "acts": ["act1", "act4"]
    }
  ]
}
```

---

### 10.6 Unmuted Speech System — 9-Zone Dynamic Music Ducking

#### AiApocalypseSoundtrack.tsx Volume Zone Pattern
```typescript
// Compute music volume as a function of frame — 9 zones
function getMusicVolume(frame: number): number {
  // Zone 1: cold open unmuted
  if (frame < 200) return interpolate(frame, [0, 30, 170, 200], [0.0, 0.08, 0.08, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Zone 2: act 1 narration
  if (frame < 1600) return 0.20;
  // Zone 3: unmuted moment 1
  if (frame < 1900) return interpolate(frame, [1600, 1615, 1885, 1900], [0.20, 0.08, 0.08, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // ... zones 4–9 follow the same pattern for each unmuted moment
  return 0.20;
}

// Apply in AudioTrack component:
<Audio src={staticFile('audio/soundtrack.mp3')} volume={(f) => getMusicVolume(f)} />
```

#### Unmuted Moment Template
```tsx
<Sequence from={unmutedStart} durationInFrames={unmutedDuration}>
  {/* Footage with 15-frame ease-in/out volume envelope */}
  <Video
    src={staticFile('footage/altman_cnbc_senate_testimony.mp4')}
    volume={(f) => interpolate(
      f, [0, 15, unmutedDuration - 15, unmutedDuration],
      [0.0, 1.0, 1.0, 0.0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    )}
  />
  {/* Badge: top-right, NEVER bottom screen */}
  <UnmutedSpeechBadge
    speakerName="SAM ALTMAN"
    citation="Senate Judiciary Committee · May 2023"
  />
</Sequence>
```

#### UnmutedSpeechBadge Component Spec
| Property | Value |
|---|---|
| Position | `top: 80, right: 80` — top-right corner always |
| Spectrum meter | 8 bands, `Math.sin(frame/4 + band * 0.8) * 0.5 + 0.5` per band |
| Speaker name font | `Playfair Display`, 18px, `#FAF7F0` |
| Citation font | `Space Mono`, 11px, `#D97706` |
| Background | `rgba(20, 23, 31, 0.85)`, `borderLeft: '4px solid #D97706'` |
| VO narration | Deliberately paused — ZERO voice collision with live speech |

---

### 10.7 Audio Manifest & Timeline Synchronization

#### Building audio_manifest.json
```powershell
# Generate all VO files first
edge-tts --voice "en-US-AndrewMultilingualNeural" --rate "-3%" --pitch "-2Hz" --text "..." --write-media vo_act1.mp3

# Measure every file to millisecond precision
ffprobe -v error -show_entries format=duration -of csv=p=0 vo_act1.mp3
# Example output: 47.823456

# Frame calculation — ALWAYS ceil, never floor
# Math.ceil(47.823456 * 30) = Math.ceil(1434.70368) = 1435 frames
```

```json
{
  "cold_open": { "file": "vo_cold_open.mp3",  "duration_s": 12.4,  "frames": 372,  "cumulative_start": 0    },
  "act1":      { "file": "vo_act1.mp3",        "duration_s": 47.8,  "frames": 1434, "cumulative_start": 372  },
  "act2":      { "file": "vo_act2.mp3",        "duration_s": 65.2,  "frames": 1956, "cumulative_start": 1806 },
  "act3":      { "file": "vo_act3.mp3",        "duration_s": 61.7,  "frames": 1851, "cumulative_start": 3762 }
}
```

**Lock Rule:** Once `audio_manifest.json` is built and the timeline coded, NO voiceover file may be regenerated. A 1.7-second script change cascades into 5 wrong `from` offsets downstream. If a re-take is needed: measure the new duration, propagate all cumulative_start values forward, and rebuild the entire `<Sequence>` layout.

---

### 10.8 Pre-Render 6-Step Mandatory Checklist (V7 Standard)

This supersedes the 10-point checklist from Section 7 for any project using RapidPhotoTickSequence.

| # | Check | Command | Pass Condition |
|---|---|---|---|
| 1 | Image repetition | `node scratch/count_images.cjs` | `PASS: No image used more than 2x` |
| 2 | TypeScript | `npx tsc --noEmit` | Zero output (zero errors) |
| 3 | Audio frame totals | `ffprobe` on all MP3s | Sum of frames == `durationInFrames` |
| 4 | Puppeteer 25-point audit | `node scratch/puppeteer_audit.cjs` | All JPGs pass visual review |
| 5 | Watermark + B-frames | `ffmpeg -ss 3` + `ffprobe has_b_frames` | All footage: `has_b_frames=0`, no watermark |
| 6 | Audio mixing levels | Code review of volume props | VO=1.0, music=0.20, unmuted=0.08 |

---

### 10.9 What We Would Do Differently

Eight honest lessons from the Video #7 build that cost real production time:

1. **Run `count_images.cjs` live while building each act's `photos[]` array** — not at QA. The 11x NYSE repetition was invisible until the audit ran. Make it a pre-commit hook.

2. **Build `scratch/tick_photos_manifest.json` before writing any TSX component** — pre-assign images to acts to prevent cross-act duplication structurally.

3. **Commit `scratch/puppeteer_audit.cjs` on project Day 1** — in Video #7, we built it mid-QA. The script must exist before any component is written so audits can run incrementally.

4. **Verify `has_b_frames` at download time, not render time** — three clips required emergency re-transcoding after seek errors appeared during a test render. Add `ffprobe has_b_frames` to the mandatory watermark check flow.

5. **Default `KineticWordPunch` to `transparentBg={true}`** — 14 instances required back-patching because the dark vignette default fought the photo tick backgrounds. The prop default in the component source should be `true`.

6. **Lock `audio_manifest.json` before writing a single `<Sequence>` tag** — a script revision to Act 3 changed the MP3 duration by 1.7s, cascading wrong `from` values into Acts 4–7. Audio is immutable after measurement.

7. **Add `const MAX_VIGNETTE_OPACITY = 0.35` to every RapidPhotoTickSequence component** — two copy-pasted sequences shipped with `rgba(0,0,0,0.65)` vignettes. A named constant prevents copy-paste drift.

8. **Use `domcontentloaded` + `setTimeout(1200)` exclusively in Puppeteer** — `networkidle0` caused 40 minutes of timeout errors because Remotion Studio's webpack hot-reload fires continuous network events, preventing the idle state from ever being reached.

---

### 10.10 Render & Delivery Commands

```powershell
# MANDATORY: absolute output path — relative paths are deleted with the temp bundle
npx remotion render src/index.ts AiApocalypse "C:\Users\dell\Downloads\AiApocalypse_Final.mp4" --concurrency=4

# concurrency guide:
# --concurrency=4  →  standard for compositions < 20,000 frames
# --concurrency=2  →  if system RAM < 16 GB or disk I/O is saturated
```

---

## 11. The Script-to-Footage Literal Proof Law (Zero News Anchors)

Every video cut on screen must **physically and literally prove the spoken voiceover line at that exact second**.

### Strict Ban on News Anchors
- **Never show TV news anchors** sitting behind studio desks or reading teleprompters. Studio talking heads with unrelated network stock chyrons (e.g. an anchor discussing Amazon stock drop while the VO discusses semiconductor fab line reconversion) ruin documentary credibility and feel like lazy filler.
- **The Physical Reality Rule**: Show the actual physical subject matter:
  - **Capex & Semiconductor Fabs**: Show ASML High-NA EUV cleanroom facilities with cleanroom-suited engineers operating EUV machines, and sub-nanometer laser wafer stages (`asml_wafer_stage_lithography.mp4`), NOT news anchors.
  - **Electric Utility Bills**: Show residential digital kilowatt-hour meters mounted on residential house walls, NOT an industrial transmission substation.
  - **Consumer Hardware Prices**: Show active modern retail floors and official current-generation devices (iPhone 16 Pro, M4 MacBook Pro), NOT stock generic tech.
  - **Antitrust Enforcement**: Show genuine foundries (Samsung Pyeongtaek, SK Hynix M16) or official federal court dockets.

---

## 12. The Golden Editorial Ratio: Mute B-Roll vs. Unmute Speech vs. Stills/Documents

To guarantee high viewer retention and prevent drop-off, every 10-minute documentary must follow this exact structural balance:

| Media Type | Target Share | Rhythm / Duration | Execution Rules & Rationale |
|---|---|---|---|
| **Muted 1080p B-roll Video** | **70% – 80%** | Rapid cuts: 2.5s – 5.5s (75–165 frames) | Continuous subtle Ken Burns drift (`scale: 1.0` ➔ `1.05+`). Narrator VO at `1.0`, background tension music at `0.18–0.22`. Keeps cinematic velocity high. |
| **Unmuted Primary-Source Speech** | **10% – 15%** | 4 to 6 moments per 10 min; 6s – 15s (180–450 frames) each | High-stakes testimony, CEO confessions, keynotes, or executive orders. Subject voice at `1.0`, music ducked to `0.08`, narrator VO paused (zero collision). Badge: `AUTHENTIC RECORDING · UNMUTED SPEECH`. Resets viewer attention dopamine clock every 90–120s. |
| **Tactile 3D Documents & Graphics** | **10% – 15%** | 3.0s – 5.0s max per reveal (90–150 frames) | Tactile 3D document reveals (`DocumentHighlighter.tsx`) with animated yellow highlighter sweep and pen foley. Rapid photo ticks (`RapidPhotoTickSequence.tsx`) at 22 frames/photo. Strict journalistic cropping (masthead + headline + key evidence paragraph only). Zero static holds. |

### Why This Ratio Works:
1. **Pacing Velocity**: 70%+ fast-cut 1080p video keeps visual velocity high so the video never drags.
2. **Attention Resets**: Unmuted primary soundbites every 90–120 seconds break the monologue rhythm and reset audience attention.
3. **Hard Evidence Receipts**: Tactile document reveals provide incontrovertible proof for investigative claims without turning the documentary into a slideshow.

---

## 13. Modern Hardware Recency & Era Matching Law

- **Strict Era Matching**: All footage, images, and hardware must match the exact time period of the event being covered (2024–2026 for AI infrastructure and device inflation).
- **Zero Outdated Hardware**: When narrating modern device inflation, NEVER show older generation smartphones (iPhone 11/12/13 with display notches) or outdated laptops. Use official manufacturer press kit assets:
  - Apple: iPhone 16 Pro / Pro Max titanium lineup (`official_apple/`), M4 Max MacBook Pro.
  - Gaming: Current-generation consoles (PS5 Pro, Xbox Series X).
- **Date Verification**: Check the published/filmed date of every clip before downloading with `yt-dlp`. If an event occurred in 2021, it cannot be used to represent a 2026 crisis.

---

## 14. Component Prop Interface Verification & Zero Duplicate Cut Ranges

### Component Prop Integrity (Zero Silent Fallbacks)
- Prior to calling any shared Remotion component (e.g. `DocumentHighlighter`, `EditorialChyron`, `KineticWordPunch`), developers MUST inspect the component's TypeScript interface definition.
- Never guess prop names (e.g. passing `title`, `source`, `documentText` to a component whose interface expects `publication`, `headline`, `quote`, `byline`).
- When props mismatch, React falls back to default component values, causing incorrect text (e.g. displaying antitrust legal text during a Wall Street capex scene).

### Zero Duplicate Cut Ranges
- Caught and eliminated identical cut repeats (e.g. 8:41–8:50 vs 9:13–9:22 in Video #8); every visual transition and cut range must be 100% unique across the entire timeline.
- Pre-render uniqueness audit (`scratch/audit_mp4_usage.cjs`) is mandatory before every render.

# BANNED — relative path resolves inside temp dir, file deleted on exit:
npx remotion render src/index.ts AiApocalypse out/video.mp4
```


