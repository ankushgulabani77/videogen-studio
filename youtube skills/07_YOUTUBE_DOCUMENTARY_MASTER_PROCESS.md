# Dreams Untold — Master YouTube Video Production Process
*The exact end-to-end blueprint to produce million-view investigative documentaries*

---

## The Golden Editorial Ratio (Per 10-Minute Video)
Every high-retention Dreams Untold documentary follows this strict visual distribution:
- **70% to 80% Authentic B-Roll Footage**: 2.5s to 4.5s rapid cuts with subtle Ken Burns camera drift (`scale 1.0 -> 1.05`). 100% real event broadcast captures (Bloomberg, CNBC, Reuters, C-SPAN). Zero stock libraries (no Pexels, no Storyblocks).
- **10% to 15% Unmuted Primary-Source Speech**: 4 to 6 high-stakes authentic spoken moments (Senate testimonies, depositions, press conferences, leaked calls), unmuted at `volume={1.0}` with 15-frame ease-in/ease-out. Background tension score ducked to `0.02 - 0.08`. Narration VO paused (zero speech collision). Display badge: `AUTHENTIC RECORDING · UNMUTED SPEECH`.
- **10% to 15% Precision Motion Graphics (The 100 Arsenal)**: Micro-burst animations lasting 2.5s to 4.5s (75 to 135 frames) selected from `src/components/motion/library/`. Tactile paper dossiers, live highlighter strokes, red rubber stamps, Vox spline charts, flight arcs, and interactive conversion cards.

---

## The 7-Phase Production Workflow

```mermaid
flowchart TD
    P1["Phase 1: Topic Viability Gatekeeper<br>(Visual Proof Audit)"] --> P2["Phase 2: Download & Read Assets FIRST<br>(Date Checks, Whisper Transcription & Catalog)"]
    P2 --> P3["Phase 3: Evidence-Locked Scriptwriting<br>(Script Literally Proves What Screen Shows)"]
    P3 --> P4["Phase 4: Narration & Audio Master Scoring<br>(en-US-AndrewMultilingualNeural & Loudness -18 LUFS)"]
    P4 --> P5["Phase 5: Remotion Assembly & Motion Graphics<br>(100-Component Arsenal Integration)"]
    P5 --> P6["Phase 6: Visual QA & Safe-Zone Audit<br>(Still Snapshots in Remotion Studio)"]
    P6 --> P7["Phase 7: Studio Review & Master Render<br>(Absolute Windows Path Outside Repo)"]
```

---

## The Director's Pre-Production Rule: Second-by-Second Planning
No top film director starts rolling cameras without a complete, frame-by-frame storyboard. In documentary YouTube, **zero code or narration is generated until every second has been mapped**:
1. **Viral Video Deconstruction**: When a base topic YouTube link is provided, immediately analyze the highest-viewed (multi-million-view) videos on that exact subject. Identify:
   - What was their opening 15-second hook that stopped the scroll?
   - What core emotional question drove viewer curiosity?
   - Where did they place their evidence revelations and tension peaks?
2. **Second-by-Second Narrative Architecture**:
   - Every single second is accounted for. Zero dead time, zero static holds.
   - For every spoken line, determine the exact visual proof: authentic 1080p b-roll, unmuted subject speech, or a specific component from the 100-motion-graphics library.
3. **Anti-AI Human Design Standard (STRICTLY ENFORCED)**:
   - **Absolute Ban on Blue/Black Neon Bot Themes**: Never use dark cyan-on-black `#000000` sci-fi templates. It looks like an AI bot created it and instantly kills viewer retention.
   - **Human Editorial Aesthetics**:
     - Warm manila archival paper (`#F5EFEB`), aged dossier manila (`#EFE8D8`), deep FT navy (`#0A131F`), warm salmon (`#FFF1E5`).
     - Real human typography: Editorial Serifs (`Playfair Display`, `Georgia`) for quotes and leaked files; Heavy Grotesques (`Bebas Neue`, `Anton`) for power headline punch; Monospace (`Space Mono`) for dates and telemetry.
     - Physical real-world metaphors: yellow highlighter sweeps, red rubber stamps, pushpins, red yarn threads, and desk paper clips.

---

## The Multi-Agent Production Division of Labor
Always deploy specialized agents working concurrently:
- **Agent 1: Director & Script Architect**: Researches highest-viewed videos, drafts second-by-second script (140-155 WPM), human emotional stakes, common-person impact.
- **Agent 2: Real Asset Manager & Date Auditor**: Sourcing strictly within the present-time window (months to max 1 year), metadata date checks, 1080p authentic footage only, GOP 1 transcoding.
- **Agent 3: Motion Graphics Curator**: Selects and customizes components from the 100 library (`src/components/motion/library/`), synchronizing springs to narration emphasis.
- **Agent 4: Voiceover & Sound Designer**: Generates `en-US-AndrewMultilingualNeural` narration, exact ffprobe manifests, unmuted speech loudness calibration (`-18 LUFS`), and dynamic audio ducking (0.02-0.08).
- **Agent 5: Visual Styling & Safe-Zone Auditor**: Enforces human editorial palettes, purges any blue/black bot artifacts, audits still snapshots, verifies YouTube CC safe zone (bottom 160px clear).

---

### Phase 1: Topic Viability Gatekeeper (Rule 0)
**NEVER write line 1 of a script without answering YES to all 3**:
1. Does the core subject/villain speak on camera (Senate hearing, televised interview, deposition)?
2. Was the core event filmed in real life by broadcast or bystander cameras?
3. Can we source 20+ distinct, topic-specific 1080p authentic video clips BEFORE writing the script?
*If NO $\to$ Reject or pivot the topic immediately.*

---

### Phase 2: Authentic Asset Sourcing, Downloading & Inspection (READ EVIDENCE FIRST)
- **Zero Cook-Ups**: Do NOT write the script from thin air. Download the real primary-source clips FIRST.
- **Source exclusively from**: Bloomberg YouTube, CNBC YouTube, Reuters YouTube, C-SPAN, AP Archive, SEC filings, and official company livestreams.
- **Strict Era Alignment (Rule 0.5)**: Metadata check before downloading:
  ```bash
  yt-dlp --print "%(upload_date)s | %(title)s | %(channel)s" [URL]
  ```
  If covering the present moment, 100% of footage must be within the recent months window (max 1 year).
- **Mandatory All-Intra Transcoding (Zero B-Frames / GOP 1)**:
  ```bash
  ffmpeg -i INPUT.mp4 -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 1 -keyint_min 1 -r 30 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -y OUTPUT.mp4
  ```
  Every clip MUST have `has_b_frames = 0` to eliminate Remotion Chromium seek stutter.
- **Broadcast Audio Normalization**:
  ```bash
  ffmpeg -i INPUT.mp4 -af loudnorm=I=-18:TP=-1.5:LRA=11 -c:a libmp3lame -b:a 192k OUTPUT.mp3
  ```
- **Inspect the Evidence**: Transcribe dialogue (Whisper), catalog exact timestamps, and note what machine, document, or confrontation is physically happening on camera.

---

### Phase 3: Evidence-Locked Scriptwriting (The Script Follows the Screen)
- **The Voiceover Must Literally Prove the Screen**: The script is written directly around the cataloged assets:
  - If the downloaded clip shows Jensen Huang holding a Blackwell B200 chip on stage $\to$ the script describes that exact silicon wafer and its power draw.
  - If the downloaded clip shows a Senate hearing confrontation $\to$ the script sets up that exact spoken testimony word-for-word.
- **Zero Generic Fillers**: Ban vague claims like *"AI is accelerating worldwide."* Every claim is tethered to a real person, real date, real place, and real recorded event.
- **Cadence**: 140 to 155 words per minute target with built-in `[PAUSE]`, `[EMPHASIS]`, and `[UNMUTED SPEECH]` cues.

---

### Phase 4: Narration & Audio Master Scoring
- **Voiceover Model**: Microsoft Speech **`en-US-AndrewMultilingualNeural`** at `rate="-3%"`, `pitch="-2Hz"`. (ChristopherNeural is retired).
- **Audio Manifest**: Run `ffprobe` to determine exact sentence durations before setting Remotion sequence frames.
- **Audio Mixing DB Hierarchy**:
  - Narration Voiceover: `volume={1.0}`
  - Cinematic Score under Voiceover: `volume={0.10 - 0.16}`
  - Unmuted Archival Subject Speech: `volume={1.0}` (Music ducks to `0.02 - 0.08`, Voiceover paused)
  - SFX & Impact Slams: `volume={0.25 - 0.35}`

---

### Phase 5: Sentence-by-Sentence Rapid Cut Mapping & Motion Integration
- **Eradicate Monolithic Holds**: Never hold a single b-roll clip for >6 seconds. Every sentence is paired with a distinct 2.5s–4.5s cut.
- **100 Motion Graphics Injection**: For complex financial flows, declassified memos, global flight paths, or subscribe cards, inject the exact matching component from `src/components/motion/library/`.

---

### Phase 5: Precision Motion Graphics Integration (The 100 Arsenal)
Inject components from `src/components/motion/library/`:
- **Act 1 (The Hook)**: Manila paper card + `ScannedDossierHighlighter` (#021) + `RubberStampImpactSlam` (#023).
- **Act 2 (The Data & Money Trail)**: `VoxSplineAreaChart` (#001) + `BillionDollarDiscrepancyBar` (#004) + `CascadingSankeyCashFlow` (#003).
- **Act 3 (Geopolitics & Supply Routes)**: `GreatCircleFlightPath` (#041) + `ChokepointMaritimeStrait` (#042) + `UnderseaCableFiberPulse` (#043).
- **Act 4 (The Flywheel & Conversion)**: Flywheel mechanism + `InteractiveSubscribeBellCursor` (#061) + `LiveSubCounterOdometer` (#062).
- **Act 5 (The Climax & Resolution)**: `DetectiveCorkboardPins` (#024) + `MasterGrandFinaleShowcase` (#100) + `EndScreenDualVideoFrame` (#068).

---

### Phase 6: Continuous Visual QA & Snapshot Audit
- Take still snapshots across every scene entry and transition:
  ```bash
  npx remotion still src/index.ts [CompositionID] --frame=[frame] scratch/audit_[frame].jpg
  ```
- **Inspect**:
  1. [ ] Bottom 160px YouTube player and CC safe zone is 100% clear.
  2. [ ] Zero cards blocking subjects' faces, eyes, or mouths.
  3. [ ] Zero text clipping or font overlaps.
  4. [ ] Zero debug badges (`[07/15]`, `REC`, `EVIDENCE FILE #`).

---

### Phase 7: Remotion Studio Review & Final Render
1. Open Remotion Studio for live user review:
   ```powershell
   npm run studio:dreams
   ```
2. **Never trigger final MP4 render without user approval.**
3. Once approved, render to an **explicit absolute Windows path outside the repository**:
   ```powershell
   npx remotion render src/index.ts [CompositionID] "C:\Users\dell\Downloads\[Documentary_Name].mp4" --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=4
   ```
