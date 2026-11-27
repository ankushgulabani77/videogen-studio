# VIDEO PRODUCTION TEAM — Dreams Untold
# Master Production Standard (November 2026)

---

## 1. CLOUD-FIRST STORAGE & REPOSITORY MANDATE
- **Portable Repository Root**: All code, scenes, skills, and Remotion scripts live in `<repo-root>` (`D:\videogen-studio` locally, or the cloud Remote Agent workspace in GitHub/cloud mode).
- **Cloud-First Heavy Processing**: Run asset harvesting (`yt-dlp`), FFmpeg transcoding, Whisper, TTS, QA stills, and Remotion rendering in the cloud so the local PC is never overloaded and jobs run while the PC is shut down.
- **Zero Heavy Assets on C: Drive or in Git**: Never commit or store raw footage, transcoded clips, rendered videos, `node_modules/`, or scratch files in Git or on `C:\`.
- **Google Drive Cloud Sync (`VideoGen-Studio-Cloud`)**:
  * Root (`VideoGen-Studio-Cloud`): `18rqNxlhVVHFuqgNBQg57L9ldu22UA-dM`
  * Projects media (`projects/`): `1Dv0y4-Z9ALjFry3Gdf06Zl9a-YLHDFWD`
  * Shared brand assets (`brand-assets/`): `1et2DGvqsDH9Eeg3DSWf8Juz7gl36OYkM`
  * Approved renders (`renders/`): `1UQR5e6dVkzN0f284LPoALADuK-q9F1RD`
- **Mandatory Asset Storage Paths (Repo-Relative)**:
  * Public footage: `public/<project>/assets/footage/`
  * Public audio: `public/<project>/assets/audio/`
  * Scratch & downloads: `scratch/<project>/`
  * Cloud render staging: `output/<project>_final.mp4` (uploaded to Drive `renders/` on completion)
  * Local PC final delivery (pulled only on user request): `D:\Generated_Videos\<project>_final.mp4`

---

## 2. MILLION-VIEW SCRIPT & RETENTION DOCTRINE
1. **Always Draft 3–4 Distinct Scripts for User Selection**:
   - *Script 1 (Dave2D Direct Breakthrough Breakdown — Recommended Default)*: Zero fluff, immediate specs & capabilities, structured around 3 core superpowers + architecture + benchmark verdict.
   - *Script 2 (MKBHD Live Demo Blitz)*: 3–4 live visual demos in the first 60 seconds ("Show, Don't Tell").
   - *Script 3 (Matt Wolfe Autonomous Workflows)*: 5–6 real-world practical team tasks viewers can use today.
   - *Script 4 (Fireship High-Density Technical Deep Dive)*: Rapid-fire developer mechanics, CLI commands, and token math.
2. **ZERO Storytelling Fluff or Corporate History in Beginning**:
   - BANNED: Opening with backstory (*"Six months ago..."*, *"The company spent $14B..."*).
   - Jump straight from frame 0 into the product's immediate live capabilities and screen proof.
3. **ZERO Competitor Comparisons in Opening (Hero Spotlight Law)**:
   - Keep 100% of the spotlight on the HERO product in the first 75%–80% of the video.
   - Save head-to-head competitor matrices and limitations strictly for the Final Act.
4. **ZERO Early Subscribe Calls (0:00 to 3:00 Cliff Law)**:
   - Strictly banned in the first 3 minutes. Only ask after delivering a major "aha!" moment (min 3:30–4:30) or in outro.
5. **Instant Visual-to-Verbal Proof (0:00 to 0:15 / 8-Second Payoff Law)**:
   - Open *in media res* on raw demo footage: match visual proof to verbal hook immediately.
6. **Lean Runtime Discipline (5 to 7 Minutes Standard)**:
   - Keep breakdowns dense and fast-paced rather than padding with fluff.

---

## 3. THE GOLDEN EDITORIAL RATIO & ZERO FROZEN SLIDES MANDATE
Every documentary must strictly follow this balanced editorial composition:

| Content Type | Target Ratio | Rhythm | Rules & Execution |
| :--- | :--- | :--- | :--- |
| **Muted 1080p B-roll / UI Video** | **70% – 80%** | Rapid cuts: 2.5s – 5.5s | Subtle continuous Ken Burns drift (`scale: 1.0` ➔ `1.04`). Narrator VO @ `1.0`, music ducked to `0.08`. Keeps cinematic velocity high. |
| **Unmuted Keynote Soundbites** | **10% – 15%** | 6s – 15s each | Executive voice @ `1.0`, VO paused, music ducked to `0.08`. Badge: `AUTHENTIC RECORDING · UNMUTED SPEECH`. |
| **Tactile 3D Motion Graphics** | **10% – 15%** | 3.0s – 4.5s max per reveal | Ready-made components from `src/motion_master`. Continuous subtle camera drift (`interpolate(frame, [0, dur], [1.0, 1.04])`). **ZERO STATIC HOLDS**. |

### THE LITERAL "WHAT WE SAY IS ON THE SCREEN" LAW:
1. **100% Literal Visual-to-Verbal Sync**: What we say MUST be literally on the screen at that exact frame. If the narrator says "TypeScript build error", the terminal must show the build error. If the narrator says "spreadsheet cells", the screen must show spreadsheet cells. Zero metaphorical b-roll.
2. **STRICT BAN ON MUTED TALKING HEADS**:
   - **NEVER** show a human face mouthing words silently while the narrator talks in the background. It looks amateur and distracting.
   - If a person is on screen, it MUST BE an **UNMUTED KEYNOTE SOUNDBITE**: their actual voice speaks at volume `1.0`, voiceover is paused, and background music is ducked to `0.05`.
   - Under narrator voiceover, visuals must strictly be: pure terminal, code editor, OS screen, browser, architecture diagram, or hardware demo (100% face-free).

### STRICT BAN ON FROZEN SLIDES (>3.5s Hold Ban):
- **NEVER** hold a static presentation bullet slide, flat HTML card, or text box on screen for >3.5 seconds. It looks like an amateur slideshow and causes immediate viewer bounce.
- If showing software architecture, use animated interactive UI workflows (`TactileMacWindow`, `InteractiveCursorFlyover`), live terminal commands, or continuous Z-axis camera drift.

---

## 4. MASTER ANTI-AI MOTION DESIGN & BRAND INTEGRITY
1. **Strict Ban on Neon Glows, Multi-Color Text & Sci-Fi Clutter**:
   - BANNED: Fluorescent cyan (`#00FFFF`), radioactive lime (`#76B900`), glowing CSS drop shadows (`box-shadow: 0 0 50px ...`).
   - BANNED: Multi-line, multi-color text stacking (e.g. cyan tag + white title + orange subtitle + white paragraph + boxed badge). It looks like amateur AI slop.
   - BANNED: Procedural SVG dot grids, fake circuit board traces, animated laser lines, and fake hex telemetry.
   - MANDATORY PRO STANDARD: Grounded matte physical drop shadows (`0 24px 60px rgba(0, 0, 0, 0.8)`), clean 1px hairline borders (`rgba(255, 255, 255, 0.12)`), solid matte brand colors.
2. **Minimalist Human Typography (The 5-Word Readability Law)**:
   - **Maximum 1 to 2 short lines on screen at once** (3 to 6 words total).
   - **Single-Color Text Rule**: All typography strictly monochromatic (crisp white `#FFFFFF`).
   - **The Single Red Punch Exception**: If very important, ONLY that single critical punch word can be in red (`#EF4444`).
   - **Zero Paragraphs**: No one pauses the video to read. If human eyes cannot read it at full speed in 1.0–1.5 seconds, DELETE IT.
3. **100% Literal Eye-to-Ear Brand Synchronization**:
   - Whenever any company, lab, or model is spoken (OpenAI, ChatGPT, Google, Meta, Microsoft, Amazon, TSMC, Sega), its **official vector SVG logo + brand name** MUST appear on screen at that exact frame.
   - Never show text without its official vector logo when referring to frontier AI labs or hyperscalers.
4. **The 3 Walls Clear Spotlight Law**:
   - When introducing or stress-testing the 3 walls, each wall must have its own distinct, clean spotlight (Wall 1, then Wall 2, then Wall 3) synchronized to narration words, with zero dashboard card clutter.
5. **Mobile-First Readability**:
   - Minimum font size for badges/labels: **28px–32px**.
   - Main punch titles / head-to-head labels: **56px–72px**.
   - High contrast with solid backing; zero tiny micro-pill clusters.

---

## 5. THE 25 MASTER MOTION GRAPHICS SYSTEM (`src/motion_master`)
Always import and use the pre-built motion components from `src/motion_master/patterns/` instead of hand-coding flat static cards:
- **Workflows & Agents**: `TactileMacWindow`, `CinematicTerminal3D`, `InteractiveCursorFlyover`, `ParallaxToolOrbit`, `WorkflowAssemblyLine`.
- **Hardware & Hands-On**: `Dave2DSpecsTable`, `AppleHardwareHeroTurnaround`, `PortAndConnectivityHUD`, `SpecTelemetryHUD`.
- **Benchmarks & Faceoffs**: `RivalrySplitScreenFaceoff`, `BenchmarkLeaderboardBarChart`, `PricingSaaSKillerMatrix`, `TokenContextVisualizer`.
- **Evidence & Architecture**: `DocumentHighlighter3D`, `SiliconFloorplanLithography`, `DualBrainNeuralFlow`, `TimelineMilestoneScroller`.
- **Conversion & Retention**: `NaturalActionPromptBar`, `BroadcastTelemetryHUD`, `DecisionVerdictMatrix`, `EndScreenBridgePortal`.

---

## 6. SOURCING RULES: ZERO ADS, ZERO NEWS ANCHORS, ZERO EXTERNAL CREATORS
1. **STRICT BAN ON COMMERCIAL TV ADS**: Never download or cut 30s/60s promotional TV commercials or product launch sizzle reels with logo bumpers or ad slogans.
2. **STRICT BAN ON NEWS ANCHORS & EXTERNAL YOUTUBERS**:
   - NEVER show TV news anchors (Bloomberg, CNBC, CNN).
   - NEVER show external YouTube creators (MKBHD, Dave2D, Just Josh, Linus).
3. **THE MANDATORY PRO FOOTAGE STANDARD**:
   - Official executive keynotes & developer demos (live on stage with engineering slides).
   - Real hardware engineering, cleanrooms, and robotic fabrication.
   - Real developer hands-on workflows (VS Code, terminal, Blender, Premiere).
   - Real benchmarks and live frame telemetry.

---

## 7. FAST-DECODE CRF 18 TRANSCODING & ZERO-FREEZE HEADROOM
1. **Always Use `<OffthreadVideo>` (Strict Ban on `<Video>`)**:
   - Guarantees zero-lag multi-threaded Chromium frame extraction in Remotion.
2. **Mathematical Headroom Rule (Zero Frozen Frames)**:
   - `<Sequence durationInFrames={Y}>` must NEVER exceed the available frames `X` of the underlying video file (`Y <= X`).
3. **Retina Quality Transcode Command**:
   ```bash
   ffmpeg -i INPUT.mp4 \
     -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
     -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -an -y OUTPUT.mp4
   ```

---

## 8. AUDIO ENGINEERING & MASTERING STANDARD
1. **Master Voiceover**: Normalized strictly to **-14 LUFS integrated** (`loudnorm=I=-14:TP=-1.5:LRA=7`), 48,000 Hz, stereo 192kbps.
2. **Soundtrack Scoring**: Ambient tension music ducked to `volume={0.08}` under narration; fades in and out smoothly.
3. **Primary-Source Soundbites**: When executive keynotes speak, voiceover pauses and keynote audio plays at `volume={1.0}` with music ducked to `0.05`.

---

## 9. YOUTUBE UPLOAD PROTOCOL (STUDIO STANDARDS)
- Render output strictly to `output/<project>_final.mp4` in the cloud, upload it to Google Drive `renders/` (`python scripts/cloud_drive_sync.py upload-render output/<project>_final.mp4`), and pull locally to `D:\Generated_Videos\<project>_final.mp4` only when saving to PC (`python scripts/cloud_drive_sync.py pull-render <project>_final.mp4`).
- Generate 3 high-CTR title variations based on conflict/stakes (never patch notes).
- Draft complete YouTube metadata: description with chapter timestamps, 30 SEO tags, and thumbnail brief.
- Pre-render visual audit: extract sample frame with `npx remotion still` and verify before rendering.

---

## 10. STRICT USER APPROVAL MANDATE BEFORE RENDERING
- **NEVER Trigger Full Video Rendering Automatically**:
  - All script drafting, asset downloading, transcoding, timeline assembly, and QA still audits must be completed and presented to the user first.
  - The agent MUST NEVER initiate any full video render (`renderMedia`, `npx remotion render`, or master render scripts) without the user explicitly instructing: *"proceed to render"*, *"start render"*, or *"render now"*.
  - Render commands must wait for 100% explicit user instruction every single time.

---

## 11. UNIFIED PRODUCTION PIPELINE & CONSOLIDATED SKILL MATRIX
Every video strictly follows the 7-step human documentary production pipeline. All skills and Python validation tools live permanently in `.agents/skills/` and `tools/` inside the repository (mirrored from `D:\youtube-skills-master` for cloud portability):

| Phase | Dedicated Master Skill | Folder / Skill Name | Core Tools & Enforced Standards |
| :--- | :--- | :--- | :--- |
| **1. Asset Hunting & Audit** | `forensic-asset-hunter` | `01-forensic-asset-hunter` | Inverted Assets-First pipeline. Official 1080p keynotes, silicon fabrication, terminal screen proof. `ffmpeg -vframes 1` sample frame inspection. **Zero muted talking heads**. Fast-decode CRF 18 All-Intra transcoding. |
| **2. Soundbite Engineering** | `soundbite-mastering` | `02-soundbite-mastering` | Syllable 1 lock, untruncated sentence decay, uncropped 16:9 natural stage framing, **mandatory 18–24 frame natural breath pause**, and 48kHz WAV audio mastering. |
| **3. Script & Retention** | `human-script-architect` | `03-human-script-architect` | Script written directly to physical assets. **The Literal Screen Sync Law** (spoken word = on-screen visual). 5–8 word spoken beats, contractions, zero corporate jargon. `hookscore.py` (≥80 threshold). `edge-tts` AndrewMultilingualNeural normalized to -14.0 LUFS. |
| **4. Human Motion Graphics** | `human-motion-graphics` | `04-human-motion-graphics` | Pure `ankushskillmg` standard. **Zero container boxes**, zero floating UI cards, zero artificial camera shake. Direct-on-footage `#FFFFFF` typography with dual-tier drop shadow and max ONE `#EF4444` red punch word. 3D tactile paper documents. **Max 1.5s hold on still graphics**. |
| **5. Remotion Assembly & QA** | `remotion-assembly-expert` | `05-remotion-assembly-expert` | Remotion 4 clean build with **`<OffthreadVideo>` ONLY**. Strict Mathematical Headroom Rule (clip frames >= sequence frames). Dynamic audio ducking matrix. Still frame visual audit (`npx remotion still`). **Strict Rule 10 Render Gate (zero auto-renders)**. |
| **6. Packaging & Thumbnails** | `packaging-and-thumbnails` | `06-packaging-and-thumbnails` | Title-thumbnail cognitive pairing. `title.py` linter. 3 high-stakes conflict angles. Anti-AI thumbnail architecture (real physical subject, 2–4 punch words, extreme contrast, mobile-first legibility). |
| **7. Publishing & Retention** | `publishing-and-retention` | `07-publishing-and-retention` | `chapters.py` YouTube validation (0:00 start, >=3 chapters, >=10s each). 30 targeted SEO tags. Post-publish `retention.py` curve diagnostics. |

---

## 12. MASTER ACT PRODUCTION TRIGGER: `PRODUCE ACT [X]`
Whenever the user issues the command **`PRODUCE ACT [X]`** (e.g. `PRODUCE ACT 3`), the agent MUST immediately execute the following master protocol:

1. **Editorial Development Mode Only**: Never rush or batch multiple acts. Produce strictly Act [X] alone.
2. **Reference Documentary Forensic Scan**:
   - Parse subtitle cues and timecodes from the reference documentary (e.g. Bloomberg Originals).
   - Extract the core investigative conflict and key metrics, updating them to today's frontier reality in strict chronological order.
3. **Primary-Source Asset Harvesting (Zero Trailer Re-use / Zero Duplicates)**:
   - Extract authentic unmuted interview soundbites directly from master sources.
   - Harvest 100% unique, high-resolution physical B-roll and real gameplay from top creators and official dev archives.
   - BANNED: Slicing the same official 90-second teaser trailer over and over across acts.
   - ZERO clip reuse within the act, and ZERO overlap with any asset used in previous acts (verified against `scratch/used_assets_master.txt`).
4. **Soundbite Sentence Integrity (Zero Mid-Sentence Cuts)**:
   - Audio and video MUST originate from the exact same master timecode (locked lip-sync).
   - Start cleanly on Syllable 1.
   - Complete the FULL grammatical sentence and thought (verified with Whisper word-level timestamps). Never cut off on a comma or trailing word.
   - Mandatory 18–24 frame (0.6s–0.8s) natural acoustic breath decay before narrator voiceover resumes.
   - Scaled 10%–15% (`crop=1280:500:0:0`) on broadcast news clips to eliminate burned-in TV lower thirds.
5. **Literal Screen Sync & Script Approval**:
   - Narration is written directly to physical assets ("what we say is on the screen at that exact frame").
   - 5–8 word spoken beats with phonetic TTS mastering.
   - Present the script and asset harvest list for user review before timeline assembly.
6. **Remotion 4 Assembly & QA Frame Audit**:
   - Build cleanly with `<OffthreadVideo>` ONLY, positive mathematical headroom (+60f to +90f minimum).
   - Render and visually inspect key QA still frames via `npx remotion still`.
7. **Strict Rule 10 Render Gate**:
   - NEVER trigger full video renders (`npx remotion render`) without explicit user instruction: "proceed to render".




