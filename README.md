# VideoGen Studio

> Open-source AI video production workspace for **Google Antigravity** (`Gemini 4 Hydrogen Medium`), **Remotion 4**, **HeyGen HyperFrames**, local **Edge TTS (`-14 LUFS`)**, and **FFmpeg**.

Create fast-paced YouTube explainers, tech breakdowns, and vertical `9:16` Shorts on everyday laptops (`8GB RAM`-safe) without expensive monthly video editors or cloud API credit burn.

---

## 3-Step Quickstart (Free Local Workflow)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/ankushgulabani77/videogen-studio.git
cd videogen-studio
npm install
pip install -r requirements.txt
```
Open this folder in **Google Antigravity** and select **`Gemini 4 Hydrogen (Medium)`** in the model picker.

### 2. Install Companion HyperFrames Skill (Optional HTML-to-MP4 Engine)
```bash
npx skills add heygen-com/hyperframes
```

### 3. Run the `/ankush` Production Prompt
Paste any YouTube reference video link (for pacing cues only — scripts and visuals are generated 100% originally) in Antigravity Chat:
```text
/ankush Create a 5-act video (up to 30 min) matching the pacing of https://www.youtube.com/watch?v=jYWQtG8BBSY — original narration, official clips staged safely, verify soundbite endings with Whisper, and preview before render.
```

---

## What Is Included

### Antigravity Agent Skills (`.agents/skills/`)
When opened in Antigravity, these skills load automatically:
- **`/ankush`** (`.agents/skills/ankush/SKILL.md`) — Master YouTube documentary engine enforcing literal visual-to-verbal sync, zero muted talking heads under narration, copyright-safe primary sourcing, and a pre-render QA inspection gate.
- **Modular Pipeline Skills (`01`–`07`)**:
  - `01-forensic-asset-hunter` — Official demo capture + frame contact-sheet auditing
  - `02-soundbite-mastering` — Clean syllable-1 & full-sentence keynote cuts (`-14 LUFS`)
  - `03-human-script-architect` — Short spoken beats & Edge TTS normalization
  - `04-human-motion-graphics` — High-contrast mobile-legible overlays & UI scenes
  - `05-remotion-assembly-expert` — `<OffthreadVideo>` timelines & dynamic audio ducking
  - `06-packaging-and-thumbnails` — Hybrid mobile-safe titles & high-CTR packaging
  - `07-publishing-and-retention` — YouTube chapter formatting, SEO tags & retention checks

### Reference Templates (`src/`) & Media Note
- Working multi-act Remotion TSX templates live under `src/ag_editor/`, `src/claude_os/`, and `src/gta6_master/` (`npx tsc --noEmit` & Remotion bundling work out of the box).
- Heavy video/audio assets under `public/` and `scratch/` are intentionally gitignored to keep `git clone` fast. When you run `/ankush`, the agent generates fresh `public/<project>/` footage and voiceovers cleanly on your machine.

### Creator QA & YouTube Tools (`tools/`)
Run locally from Python:
```bash
# Score opening hooks before generating voiceover
python tools/hookscore.py --hook "Your opening line here..."

# Check mobile 40-char survival and zero title/thumbnail word repetition
python tools/title.py --title "Free Antigravity Video Editor (1 Prompt)" --thumb "GEMINI 4 HYDROGEN $0 STUDIO"

# Validate YouTube chapters from an SRT/VTT/Whisper JSON transcript
python tools/chapters.py transcript.srt

# Classify outlier video formulas against tools/hooks.json
python tools/swipe.py collected.json
```
Additional helpers live in `tools/` (`deadair.py`, `retention.py`, `voice.md`) alongside Python/Node build utilities in `scripts/` and `pipeline/`.

---

## Smooth Preview & Render Tips (8GB RAM Laptops)

1. **Pre-Bake All-Intra Fast-Decode Clips** (prevents Chromium seek stalls):
   ```bash
   ffmpeg -i input.mp4 -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 1 -crf 18 -pix_fmt yuv420p -an output.mp4
   ```
2. **Isolate Active Project Assets for Instant Studio Reloads**:
   - **Windows (cmd)**:
     ```cmd
     mkdir scratch\<project>\mini_public
     mklink /J "scratch\<project>\mini_public\<project>" "public\<project>"
     ```
   - **macOS / Linux**:
     ```bash
     mkdir -p scratch/<project>/mini_public
     ln -s "$(pwd)/public/<project>" "scratch/<project>/mini_public/<project>"
     ```
   - Launch preview Studio:
     ```bash
     npx remotion studio src/index.ts --public-dir scratch/<project>/mini_public --port 3005
     ```
3. **Inspect Key Stills & Export Final MP4**:
   ```bash
   npx remotion still src/index.ts <CompositionId> output/preview.jpg --public-dir scratch/<project>/mini_public --frame 120
   npx remotion render src/index.ts <CompositionId> output/<project>_final.mp4
   ```

---

## Prerequisites

- **Node.js 18+** & **npm** (for Remotion Studio and CLI skills)
- **Python 3.10+** (`pip install -r requirements.txt`)
- **FFmpeg & FFprobe** available on system `PATH`
- **Google Antigravity** desktop IDE (`Gemini 4 Hydrogen Medium`)
- **Optional `.env` keys**: Only needed if running legacy API integrations inside `pipeline/` (`GEMINI_API_KEY`, `ELEVENLABS_API_KEY`, `PEXELS_API_KEY`) or optional Google Drive sync (`VIDEOGEN_DRIVE_*`). Copy `.env.example` to `.env` if needed — `.gitignore` excludes `.env*`, `public/`, `scratch/`, `output/`, and raw media files cleanly.

---

## Content ID & Attribution Note

- Background music should always come from properly cleared royalty-free sources (for example **Karl Casey @ White Bat Audio**, including the required `Music: <Track> by Karl Casey @ White Bat Audio` line in your video description).
- Keep every script original and attribute official product footage clearly under fair-use commentary/tutorial standards.
