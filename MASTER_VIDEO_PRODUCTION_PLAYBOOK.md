# 🎬 DREAMS UNTOLD — Master Video Production Playbook & SOP
> **The Definitive End-to-End Blueprint for High-Retention YouTube Documentaries**  
> *Developed & Battle-Tested on "The Living Computer" Documentary*

---

## 📌 Executive Summary
This playbook distills every lesson, technical breakthrough, and directorial principle discovered during production into a repeatable, automated **6-Step Workflow**. Following this guide will eliminate duplicate work, prevent video lag/stutter, guarantee 100% audio-visual synchronization, and produce broadcast-grade YouTube documentary videos in a fraction of the time.

---

## 🗺️ The 6-Step Production Pipeline

```mermaid
graph TD
    A["Step 1: Script & Narration Design"] --> B["Step 2: Neural Voiceover & Precise Pacing"]
    B --> C["Step 3: Asset Sourcing & Fast Transcoding"]
    C --> D["Step 4: ReVideo Single-Decoder Architecture"]
    D --> E["Step 5: Directorial Layout & Editorial Graphics"]
    E --> F["Step 6: High-Speed Render & Verification"]
```

---

## Step 1: Script & Documentary Structure

A high-retention documentary follows a strict 6-part narrative arc:

| Time | Narrative Block | Purpose | Directorial Rule |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:10** | **The Shock Hook** | Immediate curiosity hook + bold question | Fast cuts (< 2s), high-impact question card |
| **0:10 – 0:30** | **The Core Paradox** | Introduce the facility, hardware, and central dilemma | Real footage, clean editorial lower-third |
| **0:30 – 1:30** | **The Physical Problem** | Explain the energetic / physical bottleneck | Stark statistics, comparison cards |
| **1:30 – 3:00** | **The Mechanism & Proof** | Step-by-step science + landmark experiments | Real telemetry, peer-reviewed citations |
| **3:00 – 4:30** | **The Deep Theory & Ethics** | Deeper principles + bioethics implications | Interview clips with lower-third quote bars |
| **4:30 – 5:30** | **Epoch Shift & Outro** | Big picture conclusion + channel CTA | Channel logo, core question, pulsing subscribe button |

### ✍️ Script Formatting Rule:
* Break the script into **numbered sentence units** (`line_00.mp3`, `line_01.mp3`, etc.).
* Tag each line with its parent `scene_id` and intended visual event.

---

## Step 2: Neural Voiceover & Precise Pacing

Unnatural pauses or robotic voiceovers kill viewer retention immediately.

### 🎙️ Audio Generation Rules:
1. **TTS Engine:** Use high-fidelity natural neural models (e.g., `en-US-BrianMultilingualNeural` via Edge-TTS or Kokoro TTS with realistic breathing and cadence).
2. **Pacing Rules:**
   - **Sentence-to-Sentence Gap:** Exactly **`0.50s`** (fast-paced documentary cadence).
   - **Major Scene Transition Gap:** Exactly **`0.80s`** (gives visual graphics a clean beat to register).
   - **Zero Dead Pauses:** Never allow silence > 1.0s.
3. **Master Timeline Ledger:**
   - Always stitch individual lines into a single master audio track (`master_voiceover.mp3`).
   - Export a `timing_plan.json` recording the exact start, duration, and end of each line and scene.

---

## Step 3: Asset Sourcing, Transcoding & The Zero-Duplicate Rule

### 📹 Video Asset Rules:
1. **Transcoding (Crucial for Speed):**
   - Raw downloaded footage must be transcoded to standardized intra-frame H.264 MP4:
     ```bash
     ffmpeg -y -i input.mp4 -c:v libx264 -pix_fmt yuv420p -g 15 -an output_ready.mp4
     ```
2. **The Zero-Duplicate Law:**
   - Never repeat a video clip across the documentary.
   - Run the automated duplicate checker:
     ```python
     # scratch/check_revideo_dupes.py
     # Verifies that total clips == unique clips
     ```
3. **Cropping Raw Archival Watermarks:**
   - When using archival clips with burned-in YouTube graphics or third-party titles, always set `scale={1.08}` to `1.12` in ReVideo to cleanly crop out borders.

---

## Step 4: ReVideo Single-Decoder Architecture (Zero-Lag)

### ⚠️ The #1 Performance Mistake to Avoid:
* **The Mistake:** Placing 5 `<Video>` tags in one scene with `play={true}`. This forces the browser GPU to decode 5 concurrent 1080p video streams simultaneously, causing severe stutter and browser lag.
* **The Solution:** Use **a single hardware-accelerated video layer** per scene and swap its source reactively:

```tsx
// ✅ Correct Zero-Lag ReVideo Pattern
const mainVideo = createRef<Video>();
const videoSrc = createSignal('/assets/clip1.mp4');
const videoTime = createSignal(0);

view.add(
  <Video
    ref={mainVideo}
    src={videoSrc}
    time={videoTime}
    play={true}
    loop={true}
    width={1920}
    height={1080}
    scale={1.08}
  />
);

// Switch clips cleanly in choreography generator:
yield* waitFor(5.5);
videoSrc('/assets/clip2.mp4');
videoTime(0);
```

### 🎨 Canvas 2D Color Rule:
* Do NOT pass CSS string `radial-gradient(...)` into Canvas 2D `fill`.
* Use solid RGBA values: `fill={'rgba(8, 12, 20, 0.94)'}` with `shadowColor` and `shadowBlur`.

---

## Step 5: Directorial Art & Editorial Typography (Vox / Bloomberg Style)

### 🚫 Banned "AI Bot" Clichés:
- ❌ NO neon glowing cyan/magenta gradient circles.
- ❌ NO fake sci-fi scan lines or particle grid meshes.
- ❌ NO floating rounded pills with unrelated icons.

### ✅ Authentic Editorial Documentary Style:
1. **Curated Color Tokens:**
   - **Background Matte:** `#080C14` (Deep matte charcoal/slate)
   - **Headline Text:** `#FFFFFF` (Crisp surgical white)
   - **Highlight Marker:** `#FFC800` (Vox-style editorial amber/yellow)
   - **Alert / Stat Marker:** `#E11D48` (Editorial crimson red)
   - **Subtext:** `#94A3B8` (Muted slate gray)
2. **Typography:** Heavy modern grotesk sans (`Inter`, `Arial Black`, `Bebas Neue`) with proper letter tracking.

### 👤 The Face Protection Directorial Rule:
* **NEVER** place a large card in the center (`x=0, y=0`) over a human speaker or interviewee.
* **Always anchor graphics:**
  - **Bottom-Left:** `x={-460}, y={280}`
  - **Bottom-Right:** `x={460}, y={280}`
  - **Lower-Third Quote Bar:** `y={380}, width={1300}, height={130}` (leaves the speaker's face 100% unobstructed above).

### ⏳ Graphic Lifecycle Rule:
* Every card must have an explicit **entrance animation** AND an explicit **exit fade (`opacity(0)`)** before the next shot starts.

---

## Step 6: Channel Outro & Fast Multi-Threaded Export

### 🌟 "Dreams Untold" Standard Outro (Scene 12):
1. **Channel Logo (`logo.png`):** Scaled with smooth spring entrance.
2. **Typography:** `DREAMS UNTOLD` | `STORIES AT THE FRONTIER OF TECHNOLOGY`.
3. **Core Community Question:** Climax prompt asking viewers for their perspective.
4. **Subscribe Button:** YouTube-red pill with pulsing animation.
5. **Recommended End-Screen Card:** Standard 16:9 container for YouTube annotations.

### 🚀 Production Export Commands:
* **Interactive Studio Preview:**
  ```bash
  npm run dev      # Opens http://localhost:9000/ for instant 60 FPS scrubbing
  ```
* **Type-Check Verification:**
  ```bash
  npm run build    # Validates TypeScript compilation (0 errors)
  ```
* **Full Multi-Threaded MP4 Export:**
  ```bash
  npm run render   # Renders full 1080p MP4 in ~3 minutes to ./out/
  ```

---

## 📋 Quick-Check Production Checklist

Before rendering any future video, check off these 8 items:

- [ ] **Script Timed:** All voiceover lines numbered and stitched into `master_voiceover.mp3`.
- [ ] **No Dead Pauses:** Gaps between sentences capped at `0.50s`.
- [ ] **Zero Duplicate Clips:** Audit script confirms 100% unique video clips across timeline.
- [ ] **No Raw Watermarks:** Scale set to `1.08`–`1.12` on third-party archival clips.
- [ ] **Single Video Decoder:** Each scene uses one `<Video>` layer with reactive `videoSrc`.
- [ ] **No Face Blocking:** All cards anchored in bottom corners or lower thirds.
- [ ] **Exit Animations:** Every card fades out cleanly before subsequent cuts.
- [ ] **Channel Outro:** "Dreams Untold" logo and subscribe button in final scene.
