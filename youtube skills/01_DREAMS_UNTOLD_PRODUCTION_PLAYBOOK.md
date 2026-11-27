---
name: dreams-untold-production-playbook
description: >
  Complete step-by-step production playbook for Dreams Untold investigative
  documentaries. Covers research, authentic footage sourcing (NO stock),
  motion graphics rules, audio mixing, render QA, thumbnail design, and
  YouTube upload. Learned from the BlackRock documentary production.
  Use this for every new video to avoid repeating past mistakes.
---

# Dreams Untold — Production Playbook
*Living document — updated after every video*

---

## VIDEO HISTORY
| # | Title | Date | Key New Lessons |
|---|---|---|---|
| 1 | BlackRock: The Company That Owns Everything | Sep 2025 | No debug badges; bottom dock cards; transcode footage; AI mockup first for thumbnail; music 0.20 |
| 2 | Meta AI Feed Documentary (SHELVED / POST-MORTEM) | Sep 2026 | **Topic Viability Rule #0**: Never greenlight a topic without 70%+ direct camera footage of the core event. A story based on deleted social profiles, audio calls, and text articles is a written article, not a video. Using proxy b-roll (random traders, general news anchors, generic union rallies) makes the video feel fake. Fast stream extraction (`yt-dlp -g` + `ffmpeg`) trims 1080p clips in 8 seconds; `en-US-AndrewMultilingualNeural` replaces robotic ChristopherNeural; CEO Webcast Terminal solves audio-only webcasts; enforce strict pre-render user Studio review. |
| 3 | The $100 Billion Stargate Scandal | Sep 2026 | Tactile 3D document reveals (`DocumentHighlighter.tsx`), kinetic word punch (`KineticWordPunch.tsx`), split-screen faceoffs (`RivalrySplitScreen.tsx`), camera drift 1.0 -> 1.09, and speech ducking to 0.08. |
| 4 | The AI Bubble Documentary | Sep 2026 | Audio duration audit via `ffprobe` before sequence duration. Ban blank pause cards. Contextual unmuted alignment matching scene themes. |
| 5 | The Meta Muse Investigation | Sep 2026 | Intra-frame GOP 1 transcoding mandate (`-bf 0 -g 1`). Always render to absolute path outside repo. Real brand icons and physical interaction thumbnail dominance. |
| 6 | Why Big Tech Wants You Terrified of AI | Sep 2026 | **Rapid Cut Architecture & Frame 0 Cold Open Protocol (The 5x Speed Breakthrough)**: Eradicated monolithic 30-75s silent b-roll holds and mismatched silent talking heads. Using Whisper word-level timestamps (`whisper.transcribe(vo, word_timestamps=True)`), every act is mapped sentence-by-sentence into rapid 2.5–4.5s cuts (75-135 frames) where every cut directly proves that exact spoken line. Opens at Frame 0 with an unmuted 3.5s sworn testimony soundbite (`volume={1.0}`), a sub-bass blackout silence, and a 2.0s Title Slam before narrator drops. Remotion Studio preview at `http://localhost:3000` prevents 25GB bundling bottlenecks. |
| 7 | The AI Apocalypse Lie | Sep 2026 | **Master Production System (Rapid Photo Tick + Public Pruning + Deep Asset Audit + Audio Master Scoring)**: (1) **Public Pruning (10x Speed)**: Pruned public bundle from 26.8 GB to 2.6 GB by archiving prior projects to `scratch/archived_public/`, cutting bundling and frame rendering from hours to minutes. (2) **Deep Asset Audit (`scratch/deep_asset_audit.py`)**: Pre-render regex scan of 100% of `.tsx` asset paths ensures zero missing files and zero mid-render `CancelledError` crashes. (3) **Soundtrack Master Scoring**: Assembled 4 user tracks with 4s triangular crossfades (`acrossfade=d=4:c1=tri:c2=tri`) and dynamic volume curves (0.20 VO baseline, 0.08 unmuted speech ducking, 0.25 slam/outro). (4) **All-Intra Zero-B-Frames Mandate**: Every video strictly transcoded to `-bf 0 -g 1` (`has_b_frames = 0`) guarantees zero temporal seek lag or stutter. (5) **High-CTR Multi-Logo Thumbnails**: Gemini cinematic portraits combined with authentic vector brand logos (ChatGPT, Gemini, Claude, NVIDIA) with glowing ambient rims. |
| 8 | The AI Tax Documentary | Sep 2026 | **The Contextual Script-to-Footage Law, The Golden Editorial Ratio, and Modern Hardware Mandate**: (1) **Zero News Anchors & Literal Script Proof**: STRICT BAN on news studio anchor talking heads. When narration covers fab capex and memory reconversion, display real semiconductor machines (ASML High-NA EUV cleanroom, sub-nanometer lithography wafer stages), NOT a TV news anchor reading stock updates. The visual MUST literally prove the exact VO sentence at that exact second. (2) **Zero Duplicate Cut Ranges**: Caught and eliminated identical cut repeats (e.g. 8:41–8:50 vs 9:13–9:22); every visual transition must be 100% unique across the entire timeline. (3) **The Golden Editorial Ratio**: 70–80% Muted 1080p B-roll (2.5–5.5s rapid cuts with Ken Burns drift), 10–15% Unmuted Primary-Source Speech (4–6 high-stakes moments across 10 min, 6–15s each, volume 1.0, music ducked to 0.08, VO paused with zero speech collision), 10–15% Tactile 3D Documents & Motion Graphics (3.0–5.0s max, animated highlighter sweeps and verified mastheads). (4) **Modern Hardware Recency Law**: Strict ban on outdated tech. In 2024–2026 tech inflation scripts, never show older notched iPhone models or dated laptops; use official Apple press kit assets (iPhone 16 Pro titanium lineup, M4 Max MacBook Pro). (5) **All-Intra Zero-B-Frames Mandate (`-bf 0 -g 1`)**: Mandatory on every new clip download, verified via ffprobe `has_b_frames: 0`, completely eradicating Remotion Chromium seek lag during the 19,270-frame render. (6) **Component Prop Interface Integrity**: Always inspect TypeScript interfaces before passing props to avoid silent fallbacks. |
| 9 | The Physical AI War: Tesla Optimus vs Google Gemini Robotics 2 | Sep 2026 | **Master Production Protocols (Speech Boundary Integrity, Outro-Only Branding, Audio Mix Calibration, Anti-Obsolete Audit & YouTube Description Hashtags)**: (1) **Unmuted Natural Speech Boundary & Hook Architecture**: Never cut unmuted subject clips mid-sentence or mid-breath; verify exact boundary frames via ffprobe/Whisper so thoughts complete naturally. First 15s cold open unmuted subject hook with heavy music ducking (0.02) establishes immediate documentary gravitas. Secondary unmuted clips spaced across acts (60-90s breathing room). (2) **Audio Mixing Standards**: Narration VO 1.0; Music under VO calibrated low (0.10–0.16) to avoid YouTube mobile compression bloat; Unmuted Live Speech 1.0 with 15-frame ease, background score ducked to 0.02–0.08, narration VO paused (0.0); Slams/Outro 0.25–0.35. (3) **Era Alignment & Anti-Obsolete Asset Audit (Rule 0.5)**: Purge all pre-2024 footage (Atlas 2021 parkour, 2023 prototype yoga); show current 2025–2026 production hardware (Figure 02 tactile assembly at BMW, Tesla Fremont Gigafactory navigation, Gemini Robotics 2 22-DoF dexterity). Adjust `startFrom` offsets to skip fan titles or intro overlays. (4) **Channel Branding Restraint (Outro-Only Law)**: Zero mid-roll corner popups or watermark badges; glowing channel emblem appears exclusively at final outro screen with subscribe CTA and fair use credits. (5) **YouTube Metadata Package**: Every description MUST include focused `#` hashtags at the bottom, exact 30fps-synchronized chapter timestamps, and 17 U.S.C. § 107 Fair Use attribution. (6) **Master Render Protocol**: Kill Remotion Studio server before render to free threads; render to absolute Windows path outside repo (`C:\Users\dell\Downloads\...`); verify final file with ffprobe and outro still snapshot. |
| 10 | The Death of Software: OpenAI Dots 2026 | Oct 2026 | **The Strict Event-Year Verification Law, Demonstrator Sync & Broadcast Loudness Calibration**: (1) **Zero Pre-Era / Past-Year Contamination**: Never download clips based purely on general title keywords (e.g. "Sam Altman DevDay interview"). Always verify exact upload date (`yt-dlp --print "%(upload_date)s | %(title)s"`). Using an October 2, 2024 DevDay interview on Nvidia guardrails in a 2026 DevDay documentary makes the production look foolish; 100% of footage must match the exact event year unless an explicit historical comparison is narrated. (2) **Audio-to-Video Demonstrator Match**: Spoken unmuted audio must 100% match the person, mouth movements, and physical/digital demo on screen (never play browser automation speech over an engineer holding a physical robot duck). (3) **Broadcast Loudness Normalization (`-18 LUFS`)**: Raw live-stream broadcast audio often records as low as -35 dB mean volume. Every unmuted clip MUST be processed with `ffmpeg -af loudnorm=I=-18:TP=-1.5:LRA=11` so live dialogue matches narrator punch. |

---

## RULE 0: TOPIC SELECTION & VIABILITY GATEKEEPER (THE VISUAL PROOF TEST)
NEVER greenlight a video topic or write line 1 of a script without FIRST verifying that 70%+ of the core narrative beats have DIRECT, AUTHENTIC, 1080p CAMERA/BROADCAST FOOTAGE of the actual subject, event, or confrontation.
- **The "Story vs Video" Reality**: If an investigative topic exists primarily as deleted social accounts, telephone calls, text articles, or court filings, it is a WRITTEN ARTICLE or PODCAST, not a YouTube video.
- **The Proxy Video Fallacy (STRICTLY BANNED)**: Never use generic b-roll (e.g. trading floor brokers, generic news anchors talking about general models, generic phone scrolls, general union rallies) to compensate for missing topic footage. Viewers immediately detect that the footage does not prove the narrator's claim.
- **Pre-Production Feasibility Audit (Must Answer YES to all 3)**:
  1. Does the core subject/villain/whistleblower speak on camera (Senate hearing, televised interview, deposition, press conference)?
  2. Was the core event/failure filmed in real life by broadcast cameras or bystander video?
  3. Can we source 20+ distinct, topic-specific 1080p video clips BEFORE writing the script?
  *If NO -> REJECT OR PIVOT THE TOPIC IMMEDIATELY.*

---

## THE #1 RULE — ZERO STOCK FOOTAGE & ZERO SYNTHETIC CARDS
**No Pexels. No Storyblocks. No Artgrid. No B-roll libraries. No pixel/generic clips. No AI images in video.**
**Zero bot-generated or synthetic cards in assets:** Never use PIL or Python graphics scripts to bake fake news cards or screenshots. News reports and articles must be authentic archive captures (e.g. Wayback, news agency web captures), or rendered natively in Remotion TSX components.
Every frame shown to the viewer = real identifiable event or native broadcast motion graphic.

---

## MULTI-AGENT CONCURRENT PRODUCTION SYSTEM
Always deploy specialized autonomous subagents to execute in parallel:
1. **Voiceover & Audio Specialist**: Generates narration using approved documentary voice (**`en-US-AndrewMultilingualNeural`** at `rate="-3%"`, `pitch="-2Hz"`; ChristopherNeural is retired), measures exact durations with `ffprobe`, builds `audio_manifest.json`, and balances audio levels.
2. **Archival Audio Cutter & Unmute Sound Designer**:
   - Scans and transcribes all raw archival footage (using Whisper or speech recognition) to find high-impact, authentic spoken statements by subjects (hearings, press conferences, earnings calls, keynotes).
   - Transcodes unmuted broadcast clips with full 1080p video and crystal-clear AAC audio (`-c:a aac -b:a 192k`).
   - Unmutes footage in the Remotion timeline (`volume={1.0}`) with audio ducking on background music (`volume={0.08}`) and zero narration voiceover collision.
   - Renders the authentic evidence badge: `AUTHENTIC RECORDING · UNMUTED SPEECH` in White & Peach Liquid Glass, with synchronized kinetic subtitles matching the subject's exact cadence.
3. **Strict Real-Asset Manager & Verifier**: Audits all media assets, purges stock/synthetic files, verifies authentic provenance (Bloomberg, CNBC, Reuters, AP, C-SPAN), transcodes video (`-c:v libx264 -pix_fmt yuv420p -r 30 -g 30`), and syncs to `public/<project>/assets/`.
4. **Remotion UI & Motion Graphics Developer (White & Peach Liquid Glass)**: Codes native TSX motion graphics (liquid glass `rgba(255, 255, 255, 0.22)`, blur 30px, peach `#FF6B4A` accents, bottom dock cards, spring animations, zero emojis, safe zones).
5. **Continuous Visual QA & Snapshot Auditor**: Captures still frames (`npx remotion still`), inspects every frame with `view_file`, verifies framing, typography, and ensures zero card collisions with faces or CC safe zones.
6. **Mandatory Constraint**: NEVER render final MP4 (`out/video.mp4`) before user reviews timeline in Remotion Studio.

### Real Footage Sources
| Need | Source |
|---|---|
| CEO interviews | Bloomberg YouTube, CNBC YouTube |
| Company earnings calls | Bloomberg Television, CNBC |
| Corporate HQ buildings | AP Archive, local news |
| Government hearings | C-SPAN YouTube (free) |
| NYSE / financial events | NYSE YouTube, AP Archive |
| Ports, infrastructure | Reuters YouTube, AP Archive |
| Official announcements | Company official YouTube channels |

---

## PHASE 1 — SCRIPT
- 140-155 words per minute
- Every stat: source + year inline [Bloomberg, 2025]
- No jargon — no bare "ETF", "AUM", "401k" without plain-English explanation
- Title must work for someone who has never heard of the subject
- Confirm footage exists BEFORE writing script around it

### RULE: GLOBAL VIEWER UNIVERSALITY & ZERO WALL-STREET MANDATE
Dreams Untold videos are built for maximum organic reach and retention across a diverse, global YouTube audience.
1. **Zero Wall Street / Financialized Angles**: Strictly ban framing videos around stock prices, hedge funds, quarterly earnings, P/E ratios, or Wall Street trading desks. Viewers find financial trading commentary dry, boring, and alienating.
2. **The Common-Person Reality**: Every script must be anchored in the daily life, tools, work, and future of regular human beings worldwide (students, freelancers, office workers drowning in admin, small business owners, anyone holding a smartphone).
3. **Feature-Deep & Tangible Impact**: When covering breakthroughs (e.g. OpenAI Dev Day 2026), dive deep into what the features actually DO: answering real telephone calls, writing working software, generating 3D worlds from photos, clicking web buttons in 80ms. Explain how this permanently eliminates tedious manual work.
4. **Universal Emotion & Pacing**: Build high-retention cinematic curiosity, empowerment, and mind-bending realization. Explain complex computer science concepts through crisp, visceral metaphors that anyone in the world immediately grasps.


---

### Fast Stream Extraction Protocol (Trim 1080p Clips in <10 Seconds)
Never download full-length 2-hour YouTube DASH streams. Instead, resolve direct stream URLs and pipe directly into ffmpeg:
```powershell
$streamUrl = (yt-dlp --js-runtimes node:"C:\Program Files\nodejs\node.exe" --remote-components ejs:github -g <YOUTUBE_URL>)[0]
ffmpeg -ss 00:01:30 -i $streamUrl -t 15 -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -c:v libx264 -pix_fmt yuv420p -r 30 -g 30 -keyint_min 30 -movflags +faststart -c:a aac -b:a 192k -y output.mp4
```

Transcode ALL footage before any coding:
```
ffmpeg -i INPUT.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -g 30 -keyint_min 30 -movflags +faststart -c:a copy -y OUTPUT.mp4
```
Render crash "No frame found at position X" fix:
```
ffmpeg -i INPUT.mp4 -c:v libx264 -g 1 -keyint_min 1 -pix_fmt yuv420p -r 30 -movflags +faststart -y OUTPUT.mp4
```
Naming: [topic]_[source]_[descriptor].mp4
MANIFEST.json: never set minute_ready:true until all assets verified + transcoded

### Evidence Purge & Journalistic Cropping Protocol
- **Zero Web Noise**: Raw full-page browser screenshots must NEVER be added to the video. Strip away all ads ("67% off", "DeleteMe", subscription prompts), navigation banners, login buttons, search bars, and unrelated sidebars (e.g. celebrity news).
- **Core Evidentiary Crop**: Every news capture or archive must be cropped strictly to its core journalistic proof:
  `[Publication Masthead / Logo] + [Article Headline] + [Byline & Date] + [Key Investigative Paragraph / Chart]`
- **Composite Clarity**: If masthead and article body are separated by web gutters or banner ads, create a clean composite card that keeps 100% authentic typography while giving full focus and readability to the headline and quote.
- **Dossier Frame**: Wrap documentary evidence in a subtle dark dossier frame (`radial-gradient` background with 1.5px white border and soft coral glow) so evidence floats cleanly without harsh letterbox edges.

---

## PHASE 3 — MOTION GRAPHICS

### Card Placement (NEVER block faces)
```
Bottom dock:  bottom:45, left:80, right:80, height:165
Max width:    720px
Safe zone:    Keep 50%+ of screen visible at all times
YouTube zone: Bottom 160px ALWAYS clear
```

### Debug Badges — STRIP BEFORE RENDER
[07/15], CUT SPEED, REC [00:00], EVIDENCE FILE #, any telemetry text

### One Rule Per Zone
ONE card per screen zone per frame. Never two overlapping elements.

### Animation
Entrance: spring({ frame, fps, config: { damping:14, stiffness:180 } })
Exit:     interpolate(frame, [exitStart, exitStart+20], [1, 0], { extrapolateRight: 'clamp' })

### Design Tokens (White & Peach Liquid Glass)
```
CORAL        = #FF6B4A   (primary accent, border-left)
CORAL_BRIGHT = #FF5020   (thumbnail power word)
PEACH        = #FF8A65   (secondary data highlight)
NAVY         = #060C1A   (dark canvas background)
WHITE        = #FFFFFF   (pure white typography with drop shadow)

White & Peach Liquid Glass:
  backgroundColor: rgba(255, 255, 255, 0.22)
  backdropFilter: blur(30px) saturate(190%)
  WebkitBackdropFilter: blur(30px) saturate(190%)
  border: 1.5px solid rgba(255, 255, 255, 0.55)
  borderLeft: 6px solid #FF6B4A
  borderRadius: 20
  boxShadow: none  (NO heavy dark HUD shadows)
  textShadow: 0 2px 10px rgba(0, 0, 0, 0.85)
```

---

## PHASE 4 — AUDIO MIXING
```
Voiceover:                 1.0   (always loudest)
Music under VO:            0.18–0.22
Music no VO (transition):  0.35–0.45
Live footage unmuted:      0.85  (music ducks to 0.08)
Sound effects:             0.30–0.40
```
Check audio collisions especially at 1:00-1:47 and 4:00-5:00 ranges.

---

## PHASE 5 — PRE-RENDER NETFLIX-GRADE QA CHECKLIST
- [ ] **Authentic Evidence Cropping**: 100% of article/dossier screenshots cropped to masthead + headline + quote (zero ads, navbars, or unrelated sidebars)
- [ ] **Unmuted Speech Moments**: High-impact clips unmuted at 1.0, music ducked to 0.08, VO paused (zero audio collision), badge & kinetic subtitles displayed
- [ ] **Safe Zones**: Bottom 160px 100% clear on all frames for YouTube UI & CC; minimum 20px edge padding
- [ ] **White & Peach Liquid Glass**: 100% of cards use liquid glass styling with peach accent; zero opaque dark boxes (#0F172A/#000); zero bracketed debug badges
- [ ] **Subject Framing**: Real persons framed cleanly (contain or properly framed cover); zero facial occlusion by lower thirds
- [ ] **No Overlapping Elements**: Only one card per screen zone per frame
- [ ] **No Emoji in Code**: Inline SVG or clean typography only
- [ ] **TypeScript Zero Errors**: `npx tsc --noEmit` cleanly passes
- [ ] **Timeline Review First**: Never trigger final render before user inspection in Remotion Studio

---

## PHASE 6 — RENDER
```
Full video:  npx remotion render src/index.ts BlackRockAI out/Video.mp4 --concurrency=4
Still QA:    npx remotion still src/index.ts BlackRockAI --frame=XXXX scratch/check.jpg
```

---

## PHASE 7 — THUMBNAIL
Formula:
- LEFT 55%:  Real press photo (Bloomberg TV, Reuters, AP Images — NOT stock)
             Cinematic grade: contrast(1.35) brightness(0.78) + orange overlay + vignette
             Serious expression, news/financial context background
- RIGHT 45%: Dark navy #060C1A
             Brand logo + name: small, clear, ABOVE headline
             Headline: 3 words, 100-120px, UPPERCASE white
             Power word: #FF5020, largest element on screen
             Bottom: company logos row, real branded icons

Process:
1. AI concept mockup FIRST using generate_image tool
2. Get user approval on concept
3. Then refine — never code Remotion thumbnail before concept approved
4. Use generate_image with reference image to make targeted edits

Photo sources: Bloomberg TV screenshots, Reuters wire, AP Images, C-SPAN

---

## PHASE 8 — YOUTUBE UPLOAD
Title formula: [Company/Subject Name]: [Bold Universal Claim]
- No jargon in title
- Universal — anyone must understand it

Description structure:
1. Hook paragraph (what happened + why it matters)
2. Arrow list of what video covers
3. Chapter timestamps (auto-detected by YouTube)
4. Educational disclaimer (not financial advice)
5. Credits: footage, music, data sources
6. Subscribe CTA + tags

Files in out/ folder:
- VideoName_Documentary.mp4
- VideoName_Thumbnail.jpg

---

## HOW TO UPDATE THIS FILE
After every new video, add a row to VIDEO HISTORY and append any new lessons
to the relevant phase section with the video number as reference e.g. [V2].

---

## Video #7: The AI Apocalypse Lie — Full Production Post-Mortem & Lessons Learned

> This is the most detailed production log in Dreams Untold history. Every agent running future productions MUST read this section in full before starting work on any new video.

---

### 1. Production Vital Statistics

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

### 2. Multi-Agent Concurrent Workflow — The Fastest Build Ever

Launch ALL six agents simultaneously at project kickoff. Do NOT wait for one to finish before starting the next.

#### Agent 1 — Script Writer
- Writes the script **only after** confirming footage exists for every beat.
- Targets 140–155 wpm. At 8 min 42 s that's ~1,200–1,350 words total.
- Tags every statistic with source + year: `[Bloomberg, Sep 2026]`.
- Marks every unmuted moment in the script body: `[UNMUTED: Sam Altman — Senate AI Safety Hearing, May 2023]`.
- Marks `[VISUAL CUE]`, `[PAUSE]`, `[EMPHASIS]` throughout.
- Reads script aloud before finalizing — if any sentence causes a stumble, rewrite it.

#### Agent 2 — Asset Manager
- Sources ONLY: Bloomberg YouTube, CNBC YouTube, Reuters YouTube, C-SPAN, AP Archive, official company channels.
- **Fast stream extraction** (trims 1080p clips in < 10 seconds without downloading full DASH):
  ```powershell
  $url = (yt-dlp -g "YOUTUBE_URL")[0]
  ffmpeg -ss 00:02:30 -i $url -t 18 `
    -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" `
    -c:v libx264 -preset veryfast -tune fastdecode `
    -bf 0 -g 1 -keyint_min 1 -r 30 -pix_fmt yuv420p `
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 `
    -c:a aac -b:a 192k -ar 48000 -movflags +faststart -y OUTPUT.mp4
  ```
- **ZERO B-FRAMES MANDATE** — this is non-negotiable. Chromium's internal frame-seeker oscillates on B-frames, causing visible stutter baked into the final render. Every transcode must include `-bf 0 -g 1 -keyint_min 1`. Verify with:
  ```powershell
  ffprobe -v error -select_streams v:0 -show_entries stream=has_b_frames -of csv=p=0 INPUT.mp4
  # Must output: 0
  ```
- **Watermark check** on every file before use:
  ```powershell
  ffmpeg -ss 3 -i INPUT.mp4 -vframes 1 -update 1 -y check_frame.jpg
  # Then: view_file check_frame.jpg — scan centre, corners, bottom edge
  # Reject: "Collection", "Getty", "Shutterstock", diagonal text overlays
  # OK: CNBC/Bloomberg broadcast chyrons (network graphics, not watermarks)
  ```
- Log every asset to `MANIFEST.json`:
  ```json
  {
    "file": "altman_senate_cnbc_testimony_2023.mp4",
    "duration_seconds": 18.4,
    "resolution": "1920x1080",
    "real_event": "Sam Altman testifying before Senate Judiciary Committee, May 2023",
    "source": "CNBC YouTube",
    "copyright_checked": true,
    "watermark_clear": true,
    "has_b_frames": 0,
    "transcoded": true
  }
  ```
- Naming convention: `[subject]_[source]_[descriptor].mp4`
  - e.g. `altman_cnbc_senate_testimony.mp4`, `huang_nvidia_gtc_keynote_bloomberg.mp4`
- Store footage: `public/ai_apocalypse/assets/footage/`
- Store images: `public/ai_apocalypse/assets/images/`

#### Agent 3 — Voiceover & Audio Specialist
- Generate TTS with Edge TTS:
  ```powershell
  edge-tts --voice "en-US-AndrewMultilingualNeural" --rate "-3%" --pitch "-2Hz" `
    --text "YOUR SCRIPT TEXT" --write-media vo_act1.mp3
  ```
- Measure EXACT duration of every MP3 with ffprobe (millisecond precision):
  ```powershell
  ffprobe -v error -show_entries format=duration -of csv=p=0 vo_act1.mp3
  # e.g. 47.823
  ```
- Convert to frames: `Math.ceil(duration * 30)` — never floor, always ceil.
- Build `audio_manifest.json`:
  ```json
  {
    "cold_open": { "file": "vo_cold_open.mp3", "duration_s": 12.4, "frames": 372, "cumulative_start": 0 },
    "act1":      { "file": "vo_act1.mp3",      "duration_s": 47.8, "frames": 1434, "cumulative_start": 372 },
    "act2":      { "file": "vo_act2.mp3",      "duration_s": 65.2, "frames": 1956, "cumulative_start": 1806 }
  }
  ```
- Set `durationInFrames` on every `<Sequence>` using these exact frame counts. NEVER estimate or hardcode guesses.
- Pause narration voiceover deliberately during every unmuted section. Zero voice collision.

#### Agent 4 — Motion Graphics Developer
- Never touches a `.tsx` file until the MANIFEST.json is approved.
- See Section 5 (RapidPhotoTickSequence) and Section 6 (Anti-AI Editorial Design) below for mandatory component patterns.
- Runs `npx tsc --noEmit` after EVERY save — zero TypeScript errors tolerated at any point.
- Strips all debug badges before first preview: `[07/15]`, `CUT SPEED`, `REC [00:00]`, `EVIDENCE FILE #`.
- Previews in Remotion Studio at `http://localhost:3000` — **never** uses CLI `npx remotion still` on Windows.

#### Agent 5 — Timeline Synchronization Agent
- Ingests `audio_manifest.json` and maps every act's `cumulative_start` + `frames` into Remotion `<Sequence from={X} durationInFrames={Y}>` blocks.
- Keeps a running `frameOffset` counter. Cross-checks: `sum of all act frames == total composition durationInFrames`.
- Handles inter-act gaps (transition frames, title slams, pause beats) as explicitly counted frame blocks.
- If total calculated frames ≠ 15,661 (the target for this video), recheck every act measurement. Do not pad with silence.

#### Agent 6 — Visual QA Auditor
- **CRITICAL: NEVER use `npx remotion still` on Windows.** The Remotion CLI `still` command copies the entire `public/` folder (26 GB in this project) into `AppData\Local\Temp` before bundling, instantly filling the disk and triggering `ENOSPC` errors that crash the entire system.
- **ALWAYS use Puppeteer** via the Remotion Studio dev server instead:
  ```javascript
  const puppeteer = require('puppeteer');
  
  async function auditFrame(frameNumber, label) {
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
  
    // Navigate to composition — use domcontentloaded, NOT networkidle0
    await page.goto('http://localhost:3000/AiApocalypse', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 1200)); // let React paint
  
    // Navigate to target frame using keyboard
    // Shift+ArrowRight = +30 frames (1 second), ArrowRight = +1 frame
    const seconds = Math.floor(frameNumber / 30);
    const remainingFrames = frameNumber % 30;
    for (let i = 0; i < seconds; i++) {
      await page.keyboard.press('ArrowRight', { delay: 20 });
      // (using 1-frame steps for precision; or implement multi-key combos)
    }
    for (let i = 0; i < remainingFrames; i++) {
      await page.keyboard.press('ArrowRight', { delay: 20 });
    }
    await new Promise(r => setTimeout(r, 600)); // settle after navigation
  
    await page.screenshot({ path: `scratch/audit_${label}_f${frameNumber}.jpg`, type: 'jpeg', quality: 90 });
    await browser.close();
  }
  ```
- Run audits at minimum 25 checkpoints: every act start, every unmuted moment entry/exit, every major graphic card entry, the subscribe button moment, and the end card.
- Visually inspect EVERY screenshot with `view_file`:
  - Bottom 160px completely clear (YouTube controls safe zone)
  - No card overlapping any face, eyes, or mouth
  - No dark vignette covering more than 35% of corners
  - No AI-generated / SaaS-card visual look
  - No emoji in rendered output
  - All text readable at mobile thumbnail size

---

### 3. RapidPhotoTickSequence.tsx — Complete Implementation Guide

This component replaced traditional b-roll video clips as the primary visual vehicle for high-density information acts. It takes 95 authentic still images and creates a visceral, rapid-cut documentary montage.

#### Component Contract
```tsx
interface RapidPhotoTickSequenceProps {
  photos: string[];           // array of staticFile() paths
  framesPerPhoto?: number;    // default 22 (0.73s per photo)
  startFrame?: number;        // local frame offset within parent Sequence
  totalFrames: number;        // must match parent Sequence durationInFrames exactly
}
```

#### Critical Implementation Rules

**1. Modulo Looping — MANDATORY**
```tsx
// WRONG — causes freeze when photoIndex >= photos.length
const photoIndex = Math.floor(localFrame / framesPerPhoto);
const photo = photos[photoIndex]; // undefined when photoIndex hits end!

// CORRECT — loops perpetually
const photoIndex = Math.floor(localFrame / framesPerPhoto) % photos.length;
const photo = photos[photoIndex]; // always valid
```
This was the most damaging bug in the Video #7 production. Sequences froze on a black screen at the end because the photoIndex exceeded the array length. Always use modulo.

**2. Alternating Ken Burns — Push-In on Even, Pull-Out on Odd**
```tsx
const isPushIn = photoIndex % 2 === 0;
const frameWithinPhoto = localFrame % framesPerPhoto;
const kenBurnsProgress = frameWithinPhoto / framesPerPhoto; // 0.0 → 1.0

const scale = isPushIn
  ? interpolate(kenBurnsProgress, [0, 1], [1.0, 1.09])
  : interpolate(kenBurnsProgress, [0, 1], [1.09, 1.0]);
```

**3. Camera Flash on Cut**
```tsx
// 2-frame white flash at every photo cut
const frameWithinPhoto = localFrame % framesPerPhoto;
const flashOpacity = interpolate(frameWithinPhoto, [0, 1, 2, 3], [0.30, 0.15, 0.0, 0.0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
// Render as: <div style={{ position:'absolute', inset:0, backgroundColor:'#FFFFFF', opacity: flashOpacity }} />
```

**4. Image Filter — Never Drop Below 0.80 Brightness**
```tsx
// CORRECT — subtle cinematic grade
filter: 'contrast(1.06) brightness(0.96) saturate(1.05)'

// BANNED — images become near-black, viewer loses all detail
filter: 'contrast(1.15) brightness(0.70) saturate(1.1)'
```

**5. Vignette — Never Darker Than rgba(6,11,22,0.35)**
```tsx
// CORRECT — subtle depth frame, preserves image
background: 'radial-gradient(ellipse at center, transparent 55%, rgba(6, 11, 22, 0.35) 100%)'

// BANNED — turns edges into a black hole, kills the image
background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.80) 100%)'
```

**6. Background Colour — Never Pure Black**
```tsx
// CORRECT
backgroundColor: '#070C16'

// BANNED — creates harsh flash contrast during load
backgroundColor: '#000000'
```

**7. Pacing — Frames Per Photo Guide**
| Feel | framesPerPhoto | Duration/photo |
|---|---|---|
| Slow documentary reveal | 28 | 0.93 s |
| Standard documentary | 22 | 0.73 s |
| Visceral rapid-cut | 18 | 0.60 s |
| Extreme fast-cut (use sparingly) | 12 | 0.40 s |

Video #7 used 22 frames per photo for Acts 1–5 and 18 frames per photo for the climactic Act 6 revelation sequence.

---

### 4. Image Repetition Enforcement — `count_images.cjs`

Run this BEFORE every preview, every render, and every QA session.

```javascript
// scratch/count_images.cjs
const fs = require('fs');
const path = require('path');

// Scan all .tsx files for image path references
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
console.log('\n=== IMAGE USAGE REPORT ===\n');
Object.entries(imageUsage)
  .sort(([,a],[,b]) => b - a)
  .forEach(([img, count]) => {
    const flag = count > 2 ? '🚨 VIOLATION' : count === 2 ? '⚠️  WARNING' : '✅';
    console.log(`${flag} x${count} — ${img}`);
    if (count > 2) violations++;
  });

console.log(`\n${violations === 0 ? '✅ PASS: No image used more than 2x' : `🚨 FAIL: ${violations} images exceed 2x limit`}\n`);
process.exit(violations > 0 ? 1 : 0);
```

**Most Repeated Images Found in Video #7 (Fixed Before Release):**
| Image | Times Used | Problem |
|---|---|---|
| `wiki_nyse.jpg` | 11x | Used in every act's background tick — viewers noticed the same NYSE trading floor |
| `ftc_doj_court_docket.jpg` | 9x | Repeated court filing used as generic "legal" filler |
| `datacenter_cooling_towers.jpg` | 8x | Became the video's visual cliché |
| `altman_fears_closeup.jpg` | 7x | Same Sam Altman face in 7 different acts |

**Fix Protocol:** When an image exceeds 2x, replace every instance after the first two with unique alternates from the 95-image catalog. Keep a `scratch/tick_photos_manifest.json` tracking caption + usage count per image:
```json
{
  "images": [
    {
      "file": "altman_senate_testifying.jpg",
      "caption": "Sam Altman testifying before Senate Judiciary Committee, May 2023",
      "resolution": "1920x1080",
      "source": "CNBC screenshot",
      "usageCount": 2,
      "acts": ["act1", "act4"]
    }
  ]
}
```

---

### 5. Anti-AI Editorial Design Standard — Bloomberg/WSJ/FT Palette

The Liquid Glass system from Videos #1–#6 is RETIRED for overlay-on-footage contexts. The AI Apocalypse Lie established a new editorial documentary palette that feels like Financial Times / Bloomberg Terminal / Wall Street Journal — not a SaaS product dashboard.

#### BANNED Elements (The AI-Generated SaaS Look — Instant Channel Credibility Killer)
- ❌ Dark navy `#0F172A` / `#000000` / `#111111` opaque card backgrounds
- ❌ `font-family: system-ui, -apple-system, sans-serif` (generic tech look)
- ❌ Neon glowing RGB borders: `box-shadow: 0 0 20px rgba(56, 189, 248, 0.8)`
- ❌ Cyan `#38BDF8` as primary accent on dark backgrounds
- ❌ `Inter` font for anything except metadata/monospace contexts
- ❌ Full-screen dark radial vignette overlays

#### REQUIRED Editorial Fonts

| Role | Font | Usage |
|---|---|---|
| Investigative headlines & quotes | `Playfair Display` (serif) / `Georgia` | Pull quotes, editorial headers |
| Power slam words | `Impact` / `Bebas Neue` / `Oswald` | Kinetic word punch, act titles |
| Data & metadata | `Space Mono` (monospace) | Timestamps, citations, frame numbers, data tags |
| Subheads & body | `Source Serif Pro` / `Garamond` | Card body text |

#### REQUIRED Editorial Colors — The FT/Bloomberg Palette

```typescript
// Video #7 design token constants
const AGED_LINEN     = '#FAF7F0'; // warm off-white — card backgrounds, aged paper feel
const NEWSPRINT_DOCK = '#14171F'; // near-black with blue undertone — bottom dock bar
const OXBLOOD_RED    = '#991B1B'; // deep editorial red — act labels, critical data
const ANTIQUE_GOLD   = '#D97706'; // amber gold — statistic highlights, source tags
const AMBER_HIGHLIGHT= '#F59E0B'; // bright amber — felt-tip highlighter sweeps
const DEEP_CHARCOAL  = '#1C1F24'; // card text on light backgrounds
const PARCHMENT_WASH = '#EFE8D8'; // Vox/dossier background wash
const BLUEPRINT_BLUE = '#00A3E0'; // Bloomberg industrial — data overlay accents

// Kept from Liquid Glass system (branding only, not card backgrounds):
const CORAL          = '#FF6B4A'; // subscribe button, channel accents
```

#### KineticWordPunch.tsx — Critical Prop for Photo Tick Context
When `KineticWordPunch` overlays on top of `RapidPhotoTickSequence`, **always** set `transparentBg={true}`:
```tsx
// WRONG — dark vignette fights the photo tick, looks muddy
<KineticWordPunch word="APOCALYPSE" />

// CORRECT — word punches over the photo with no background interference
<KineticWordPunch word="APOCALYPSE" transparentBg={true} />
```

#### EditorialChyron Placement Rule
The `EditorialChyron` lower-third must always be anchored **above 180px from bottom** — not 160px:
```tsx
// 160px = YouTube player controls minimum
// 180px = adds 20px breathing room between CC and the chyron border
style={{ position: 'absolute', bottom: 180, left: 80, right: 80 }}
```

---

### 6. Unmuted Speech System — 9-Zone Dynamic Ducking Architecture

#### Zone Map for AiApocalypseSoundtrack.tsx
The music track has 9 distinct volume zones mapped to exact frame ranges:

```typescript
// Example zone definition pattern
function getMusicVolume(frame: number): number {
  // Zone 1: Cold open — low music under unmuted moment
  if (frame >= 0 && frame < 200) return interpolate(frame, [0, 30, 170, 200], [0.0, 0.08, 0.08, 0.20]);
  // Zone 2: Act 1 narration — music under VO
  if (frame >= 200 && frame < 1600) return 0.20;
  // Zone 3: Act 1 unmuted moment
  if (frame >= 1600 && frame < 1900) return interpolate(frame, [1600, 1615, 1885, 1900], [0.20, 0.08, 0.08, 0.20]);
  // ... repeat for all 9 zones
  return 0.20; // default
}
```

#### Unmuted Moment Integration Pattern
```tsx
// In the composition timeline:
<Sequence from={unmutedStart} durationInFrames={unmutedDuration}>
  {/* 1. Footage with audio unmuted */}
  <Video
    src={staticFile('footage/altman_cnbc_senate_testimony.mp4')}
    volume={(f) => interpolate(f, [0, 15, unmutedDuration - 15, unmutedDuration], [0.0, 1.0, 1.0, 0.0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    })}
  />
  
  {/* 2. Unmuted badge */}
  <UnmutedSpeechBadge
    speakerName="SAM ALTMAN"
    citation="Senate Judiciary Committee · May 2023"
    isActive={true}
  />
  
  {/* 3. Kinetic subtitles (word-by-word) */}
  <KineticSubtitles words={altmanWords} frame={useCurrentFrame()} />
</Sequence>

{/* 4. Music ducked during this window — handled by AiApocalypseSoundtrack */}
```

#### UnmutedSpeechBadge Spec
- 8-band LED spectrum meter: animated bar chart using `Math.sin(frame/4 + band * 0.8) * 0.5 + 0.5` for each band
- Speaker name: `Playfair Display`, 18px, `#FAF7F0`
- Citation: `Space Mono`, 11px, `#D97706` (antique gold)
- Badge background: `rgba(20, 23, 31, 0.85)` + `borderLeft: '4px solid #D97706'`
- Position: top-right corner, `top: 80, right: 80` — never bottom of screen

---

### 7. Pre-Render Mandatory Checklist (V7 Upgraded)

Run all six steps before presenting to user for Studio review:

#### Step 1 — Image Repetition Audit
```powershell
node scratch/count_images.cjs
# Must output: "PASS: No image used more than 2x"
# Any FAIL: replace overused images before proceeding
```

#### Step 2 — TypeScript Zero-Error Verification
```powershell
npx tsc --noEmit
# Must output nothing (zero errors, zero warnings)
# Common errors in Video #7:
#   - Imported CORAL, WHITE from design-tokens but renamed component before cleanup
#   - Wrong Remotion API: useCurrentFrame() called outside component (must be inside)
#   - AbsoluteFill missing import after refactor
```

#### Step 3 — Audio Frame Count Cross-Check
```powershell
# Re-measure every MP3 to catch any re-generation that changed durations
ffprobe -v error -show_entries format=duration -of csv=p=0 public/ai_apocalypse/assets/audio/vo_act1.mp3
# Verify: matches audio_manifest.json entry for act1
# Sum all act frames + transition frames = 15661 (or target durationInFrames)
```

#### Step 4 — Puppeteer 25-Point Visual Audit
```powershell
node scratch/puppeteer_audit.cjs
# Audits: frame 0, cold open, every act start, every unmuted entry/exit,
#         subscribe button moment, end card first/last frame
# Saves JPGs to scratch/audit_*.jpg
# Review every JPG with view_file before declaring pass
```

#### Step 5 — Watermark & Copyright Check (All Footage)
```powershell
Get-ChildItem "public/ai_apocalypse/assets/footage/*.mp4" | ForEach-Object {
  ffmpeg -ss 3 -i $_.FullName -vframes 1 -update 1 -y "scratch/wm_check_$($_.BaseName).jpg"
}
# Then view_file each scratch/wm_check_*.jpg
# Reject any frame showing: "Collection", "Getty", diagonal overlays, "Preview"
```

#### Step 6 — Audio Mixing Level Verification
```
VO narration:          1.0   (absolute loudest at all times)
Music under VO:        0.20  (±0.02 tolerance)
Music during unmuted:  0.08  (9-zone ducking system enforced)
Music no VO (bridge):  0.35–0.45
SFX / impact sounds:   0.30–0.40
Live speech (unmuted): 1.0 with 15-frame ease-in/ease-out
```

---

### 8. Image Sourcing Workflow

#### Puppeteer Screenshot Method (For YouTube Still Captures)
```javascript
// Pause YouTube at exact timestamp and capture frame
const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
await page.goto('https://www.youtube.com/watch?v=VIDEO_ID', { waitUntil: 'domcontentloaded' });

// Dismiss consent
await page.keyboard.press('Escape');
await new Promise(r => setTimeout(r, 500));

// Seek to timestamp using URL fragment
await page.goto(`https://www.youtube.com/watch?v=VIDEO_ID&t=143s`, { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 2000));

// Click to pause, then screenshot
await page.click('video');
await new Promise(r => setTimeout(r, 300));
await page.screenshot({ path: 'altman_senate_testifying.jpg', type: 'jpeg', quality: 95 });
await browser.close();
```

#### Naming Convention
`[subject]_[source]_[descriptor].jpg`
- `altman_senate_testifying.jpg` — Sam Altman at Senate, CNBC capture
- `huang_nvidia_gtc_keynote.jpg` — Jensen Huang at GTC 2024
- `openai_hq_exterior_reuters.jpg` — OpenAI Mission St building exterior

#### Resolution Verification
```powershell
ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 IMAGE.jpg
# Must output: 1920x1080 or higher
# If lower: discard and find higher-resolution source
```

#### Manifest Entry
```json
{
  "file": "altman_senate_testifying.jpg",
  "caption": "Sam Altman testifying before Senate Judiciary Committee, May 16 2023",
  "resolution": "1920x1080",
  "source": "CNBC YouTube screenshot",
  "era": "2023",
  "usageCount": 1,
  "acts": ["act2"]
}
```

---

### 9. End Card Standard (Video #7 Specification)

```tsx
// End card structure — always last 15–20s of video
<AbsoluteFill style={{ backgroundColor: '#070C16' }}>

  {/* Background: rapid tick of 3–6 thematic summary images at 90 frames/photo */}
  <RapidPhotoTickSequence
    photos={summaryImages}
    framesPerPhoto={90}
    totalFrames={endCardDuration}
  />

  {/* Dark overlay for readability */}
  <AbsoluteFill style={{ backgroundColor: 'rgba(7, 12, 22, 0.72)' }} />

  {/* Channel emblem — top centre */}
  <div style={{ position: 'absolute', top: 120, left: '50%', transform: 'translateX(-50%)' }}>
    <div style={{
      width: 80, height: 80, borderRadius: '50%',
      backgroundColor: '#991B1B',  // oxblood red square (or use channel_logo.jpg)
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '3px solid #D97706',
      boxShadow: '0 0 24px rgba(153, 27, 27, 0.60)',
    }}>
      <span style={{ color: '#FAF7F0', fontSize: 38, fontFamily: 'Impact', letterSpacing: 2 }}>D</span>
    </div>
  </div>

  {/* Channel name */}
  <div style={{
    position: 'absolute', top: 220, width: '100%', textAlign: 'center',
    fontFamily: 'Impact', fontSize: 32, letterSpacing: 3,
    color: '#FAF7F0', textShadow: '0 2px 12px rgba(0,0,0,0.90)',
  }}>DREAMS UNTOLD</div>

  {/* Tagline */}
  <div style={{
    position: 'absolute', top: 270, width: '100%', textAlign: 'center',
    fontFamily: 'Space Mono', fontSize: 13, letterSpacing: 1.5,
    color: '#D97706', textShadow: '0 1px 8px rgba(0,0,0,0.80)',
  }}>INVESTIGATIVE DOCUMENTARIES · AI & TECHNOLOGY</div>

  {/* Subscribe CTA — must be above bottom 180px */}
  <div style={{ position: 'absolute', bottom: 200, left: '50%', transform: 'translateX(-50%)' }}>
    <div style={{
      backgroundColor: '#FF6B4A', borderRadius: 50, padding: '16px 40px',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      {/* SVG bell icon — NO emoji */}
      <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth={2.2}>
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
      <span style={{ fontFamily: 'Impact', fontSize: 22, letterSpacing: 2, color: '#FFFFFF' }}>
        SUBSCRIBE
      </span>
    </div>
  </div>

</AbsoluteFill>
```

**Mid-Video Subscribe Button Timing:** Show the subscribe button at the emotional peak of the video — typically 50–60% through runtime. For a 15,661-frame video, place it between frames 7,800 and 9,400. Choose the exact frame where the most powerful revelation lands.

---

### 10. What We Would Do Differently

These are honest post-production lessons that cost real time during Video #7's build:

1. **Start `count_images.cjs` from Day 1, not after QA.** The 11x NYSE image repetition was discovered at QA. If we had run the audit while building each act's `photos[]` array, we would have caught it at 3x and replaced it immediately.

2. **Pre-compile the full 95-image manifest before writing any TSX.** We built image arrays act by act and lost track of cross-act reuse. A single `scratch/tick_photos_manifest.json` with `usageCount` tracked live would have prevented all repetition violations.

3. **Puppeteer audit script should be committed to the repo on Day 1.** We built it midway through QA. Future videos: `scratch/puppeteer_audit.cjs` is created before any TSX component is written.

4. **Never discover B-frames at render time.** In Video #7, three footage clips had `has_b_frames: 1` discovered only when the compositor reported seek errors mid-render. The watermark check must include `ffprobe has_b_frames` as a mandatory step, not optional.

5. **KineticWordPunch `transparentBg={true}` should be the default, not the exception.** We had to go back and fix 14 KineticWordPunch instances that were creating dark vignettes on top of the photo tick. The prop should default to `true`; only explicitly set `transparentBg={false}` when punching over a solid background.

6. **Audio manifest must be locked BEFORE building the timeline.** We regenerated `vo_act3.mp3` after adjusting the script, which changed its duration from 63.4s to 61.7s. This cascaded into 5 downstream act `from` offsets being wrong. Lock the audio, measure once, build the timeline.

7. **Vignette values need a red-line review.** Two photo tick sequences shipped with `rgba(0,0,0,0.65)` vignettes from copy-paste. They looked correct on a bright monitor but appeared as black-bordered photo frames on any calibrated display. Hard-code a component-level `MAX_VIGNETTE_OPACITY = 0.35` constant.

8. **`domcontentloaded` over `networkidle0` in Puppeteer is non-negotiable.** We lost 40 minutes to a Puppeteer timeout storm when an agent used `networkidle0` and the dev server's hot-reload kept re-firing network events, preventing the idle state from being reached. `domcontentloaded` + `setTimeout(1200)` is the only reliable pattern.

---

### 11. Render Command (Absolute Path Mandate)

```powershell
# CORRECT — absolute output path outside repo (temporary bundle dir is cleaned up)
npx remotion render src/index.ts AiApocalypse "C:\Users\dell\Downloads\AiApocalypse_Final.mp4" --concurrency=4

# BANNED — relative path gets written inside the temp bundle directory and deleted
npx remotion render src/index.ts AiApocalypse out/video.mp4
```

Always use `--concurrency=4` for compositions under 20,000 frames. Drop to `--concurrency=2` if the system has less than 16 GB RAM available during the render.

---

### 12. YouTube Description Template (Video #7 Format)

```
The AI industry's biggest players have been telling you to be afraid.
They want you terrified of killer robots, existential threats, and AI apocalypse.
Here's why — and who profits from your fear.

CHAPTERS:
0:00 — The Fear Machine Starts
1:24 — Sam Altman's Senate Performance
3:10 — The $100 Billion Safety Theater
5:02 — Who Actually Benefits
6:45 — The Real Danger Nobody Talks About
8:10 — What You Can Do

⚠️ This video is for educational and informational purposes only.
This is not financial, political, or investment advice.

FOOTAGE CREDITS:
All news footage sourced from Bloomberg, CNBC, Reuters, C-SPAN, and AP Archive
under editorial commentary and fair use (17 U.S.C. § 107).
Music: Original composition by Dreams Untold.

DATA SOURCES:
[List every Bloomberg/Reuters/Senate record cited in the video]

Subscribe for weekly investigative documentaries on AI, technology, and global capital.
```

---

### 13. Advanced Master Production Rules (Post-Video #7 Refinements)

#### A. Complete Purge of CNN Assets (Copyright Safety Gate)
- **The Threat**: CNN employs aggressive automated YouTube Content ID fingerprinting that can trigger instant strikes or copyright claims within hours of upload, even on fair-use commentary.
- **The Protocol**: STRICT BAN on all CNN footage, thumbnails, broadcast banners, or graphics (`amodei_cnn_headline.jpg`, etc.).
- **Approved Replacements**: Source exclusively from C-SPAN (US Government public domain), Bloomberg Television, CNBC Squawk Box, Reuters, and AP Archive.
- **Automated Pre-Build Verification**: Run an automated audit script before every build to verify `CNN files found: 0`.

#### B. Network Bumper & Intro Reel Bypassing for Archival Footage
- **The Problem**: Archival clips downloaded from YouTube news channels (e.g. BBC Newsnight, CBS 60 Minutes) often start with a 10–25s promo teaser reel containing network channel bumpers, animated subscribe buttons, and YouTube play icons (as seen in raw BBC clips).
- **The Solution**: NEVER guess the `startFrom` frame offset (e.g. setting `startFrom={210}` often lands right on the animated YouTube subscribe bumper).
- **The Protocol**:
  1. Extract frames across the video using `ffmpeg -ss [time] -i input.mp4 -vframes 1 frame.jpg`.
  2. Locate the EXACT second where the real broadcast interview begins in full-screen clarity.
  3. Set `startFrom` to that precise frame (e.g., second 608.5 = frame 18,255 in `11_hinton_bbc.mp4`).
  4. Audit the exact unmuted frame in Puppeteer before greenlighting.

#### C. Channel Identity & Conversion Architecture
- **Mid-Video Subscribe Callout (`SubscribeCallout.tsx`)**:
  - Insert at the exact narrative midpoint (~4m 14s, Act 4 Cut 1) during a natural speech cadence break.
  - White & Peach Liquid Glass design (`backgroundColor: 'rgba(255, 255, 255, 0.22)'`, `backdropFilter: 'blur(30px) saturate(190%)'`).
  - Official Dreams Untold glowing brain/circuit logo (`images/channel_logo.jpg`), coral `#FF6B4A` button.
  - Animated button scale spring at frame 42, transitioning to a checkmark with a decaying sine wave bell wobble (`Math.sin(bellFrame * 0.8) * Math.exp(-bellFrame * 0.1) * 18`).
  - Safe zone: strictly docked above the bottom 160px YouTube player zone.
- **End Card Architecture (`AiApocalypseEndCard.tsx`)**:
  - Positioned during the Outro sequence (frames 15,181–15,661).
  - Top-docked liquid glass container featuring official glowing channel logo, editorial punchline (*"Do Not Fear The Intelligence. Fear The Monopoly."*), next-investigation teaser, and glowing subscribe button.
- **Dedicated Outro VO Sign-Off**:
  - Never merge the subscribe call-to-action into the final act's voiceover file. Keep the final investigative act VO clean (ending on the strong thematic punchline).
  - Generate a separate `vo_outro.mp3` that plays directly over the visual End Card, eliminating silence and giving a seamless transition into the call to action.

#### D. Windows Remotion Studio Puppeteer Seeking Protocol
- **The Windows ENOSPC Trap**: NEVER run `npx remotion still` on Windows repositories with large asset directories (copies the entire 26+ GB `public/` directory to temporary paths, crashing with `ENOSPC`).
- **The Studio Puppeteer Solution**: Target the live Remotion Studio at `http://localhost:3000`.
- **Accurate Frame Seeking Protocol**:
  - Target the timecode `<span>` displaying `MM:SS.FF` (e.g., `08:19.11`).
  - Click the span to spawn the text input.
  - Focus input, send `Control+A`, press `Backspace` (prevents appending digits to previous frame numbers).
  - Type target frame number, press `Enter`.
  - Wait 2.5–3.0s for video frame decoding before taking screenshot.

#### E. Strict Asset Uniqueness (Maximum 2x Image Reuse)
- Viewers immediately notice repeated still images, which makes a documentary feel cheap or unresearched.
- **Rule**: No image may be used more than 2 times across the entire documentary timeline.
- Run `audit_apocalypse_assets.cjs` before every render to verify image frequency counts.
- Utilize unused 1080p archival stills from the asset library to replace over-used images.

#### F. Subtitle & Caption Guidance for Unmuted Speeches
- High-impact unmuted moments must display the editorial `UnmutedSpeechBadge` containing:
  - Speaker Name (e.g. `DR. GEOFFREY HINTON`)
  - Official Title & Organization (e.g. `TURING AWARD LAUREATE • FORMER VP AT GOOGLE`)
  - Broadcast Source & Date (e.g. `BBC NEWSNIGHT BROADCAST · JAN 2026`)
  - Core Quote in quotation marks
  - Animated audio equalizer visualizer.
- For full word-by-word subtitles, use YouTube's closed captioning system (uploading a synchronized `.srt` or using YouTube automatic captions). This ensures viewers who need captions can toggle them on, while maintaining a cinematic, uncluttered 1080p documentary presentation.

---

## 14. Video #8: The AI Tax — Full Production Post-Mortem & Master Lessons Learned

> **Mandatory reading for all future video productions.** The AI Tax production uncovered critical insights regarding script-to-footage alignment, the golden editorial ratio, hardware recency, and Remotion component prop safety.

---

### 1. Production Vital Statistics

| Parameter | Value |
|---|---|
| Title | The AI Tax: Why Your Everyday Tech Costs More |
| Total runtime | 10 min 42 s |
| Total frames | 19,270 frames @ 30 fps |
| Render file | `C:\Users\dell\Downloads\AiTax_v2.mp4` (989.5 MB) |
| Structure | Cold Open + 7 Acts + 5 Unmuted Primary Speeches + Branded Outro |
| Voiceover voice | `en-US-AndrewMultilingualNeural` · rate `"-3%"` · pitch `"-2Hz"` |
| Audio balance | VO: 1.0, Music under VO: 0.20–0.22, Unmuted speech: 1.0 (music ducked to 0.08) |
| Total video clips | 28 distinct, verified 1080p broadcast and corporate clips |
| Render performance | 19,270 frames rendered in ~40 min with zero temporal lag or stutter |

---

### 2. The Contextual Script-to-Footage Proof Law (STRICT BAN ON NEWS ANCHORS)

#### The Blunder:
During Path 3 ("Wall Street Deflation & Fab Reconversion"), the timeline initially included a CNBC clip (`cnbc_bigtech_ai_capex.mp4`) showing a studio news anchor talking about Amazon shares dropping 5%.
The user immediately called this out:
> *"this video is complete unrelated to what our vo is saying, i had told no news anchors, get something related to the vo and the script in that part"*

#### The Law:
1. **ZERO NEWS ANCHORS**: Absolutely NO news studio anchors sitting at broadcast desks, smiling at cameras, or reading teleprompter updates with unrelated stock tickers. TV studio talking heads break documentary immersion and feel like lazy filler.
2. **THE PHYSICAL REALITY PRINCIPLE**: Every video clip must depict the **exact physical subject matter** being discussed:
   - When VO discusses: **Semiconductor capex scrutiny & fab line conversion** ➔ Show real ASML High-NA EUV cleanrooms (`asml_euv_cleanroom_fab.mp4`) with white-suited engineers operating EUV machines, and sub-nanometer lithography wafer stages (`asml_wafer_stage_lithography.mp4`).
   - When VO discusses: **Utility bills & electricity rates** ➔ Show a residential digital kilowatt-hour meter mounted on an exterior home wall, NOT an industrial transmission substation.
   - When VO discusses: **Consumer device inflation** ➔ Show real modern retail stores, active customer purchasing, and official modern devices (iPhone 16 Pro, M4 MacBook Pro), NOT stock generic tech.
   - When VO discusses: **DRAM oligopoly cartel** ➔ Show authentic Samsung Pyeongtaek or SK Hynix M16 cleanrooms, and official federal court dockets.

---

### 3. The Golden Editorial Ratio: Mute B-Roll vs. Unmute Primary Speech vs. Stills/Documents

To maintain maximum viewer retention and authority, every 10-minute documentary must adhere to this exact structural breakdown:

#### A. 70% – 80% Muted 1080p B-Roll Video (The Cinematic Velocity Vehicle)
- **Role**: Drives visual rhythm, shows scale, and maintains momentum under narrator voiceover.
- **Cut Pace**: 2.5 to 5.5 seconds per cut (75–165 frames). Never hold silent footage longer than 6 seconds without a graphic punch or visual transition.
- **Motion**: Subtle continuous Ken Burns drift (`scale: 1.0` ➔ `1.05+`) on every clip to eliminate dead, static frames.
- **Audio Mix**: Narrator VO at `volume={1.0}`, background tension score at `0.18–0.22`.

#### B. 10% – 15% Unmuted Primary-Source Soundbites (The Retention Spikes)
- **Role**: High-stakes primary evidence that resets the viewer's dopamine clock every 90–120 seconds.
- **Frequency & Length**: 4 to 6 moments per 10-minute documentary, each lasting 6 to 15 seconds (180–450 frames).
- **Examples from AI Tax**:
  1. Akash Ambani hook (6s / 180f)
  2. Bloomberg HBM wafer drain broadcast report (37s / 1110f)
  3. Sanjay Mehrotra Micron CEO live statement (14s / 418f)
  4. Jensen Huang keynote statement (8.5s / 255f)
  5. Governor Kathy Hochul executive order announcement (11s / 336f)
- **Audio Ducking**: Subject voice at `volume={1.0}`, tension music ducked down to `0.08`, narrator VO deliberately paused (zero voice collision).
- **Visual Presentation**: `UnmutedSpeechBadge` in White & Peach Liquid Glass with speaker name, official title, broadcast source, and synchronized subtitles.

#### C. 10% – 15% Tactile 3D Documents & Motion Graphics (The Evidentiary Receipts)
- **Role**: Provides undisputable journalistic proof (court dockets, SEC filings, Wall Street research notes) so claims are backed by hard documentation.
- **Hold Duration**: 3.0 to 5.0 seconds maximum per reveal (90–150 frames). Never hold a document on screen for more than 5 seconds.
- **Tactile Treatment**: Use `DocumentHighlighter.tsx` with animated yellow felt-tip highlighter sweeps and pen foley sounds.
- **Journalistic Cropping**: Purge all browser frames, ads, and search bars. Show only: `[Masthead Logo] + [Headline] + [Byline & Date] + [Key Evidence Paragraph]`.

---

### 4. Modern Hardware Recency & Era Matching Law

- **Strict Era Matching**: All b-roll and hardware imagery must be from the exact timeline of the topic (2024–2026 for AI infrastructure and device inflation).
- **Ban on Outdated Hardware**: When narrating modern smartphone and laptop price inflation, NEVER use older models (iPhone 11/12/13/14 with screen notches or pre-M-series MacBooks). Tech-savvy viewers spot older hardware in milliseconds and lose respect for the channel.
- **Approved Hardware Assets**: Use official manufacturer press kit assets from `official_apple/`:
  - Apple iPhone 16 Pro / Pro Max (Desert Titanium, Natural Titanium)
  - Apple M4 Max MacBook Pro
  - Sony PS5 Pro & Xbox Series X
- **Temporal Verification**: Always verify the upload date and filming date of source footage before downloading.

---

### 5. Zero Duplicate Cut Ranges Across the Timeline

- In Video #8, the user caught an identical cut range repeated at 8:41–8:50 and 9:13–9:22:
  > *"see from 8.41 to to 8.50 and 9.13 to 9.22 both are same, the cut is exatly the same, need to change one of them find a perfect cut to fit in"*
- **Rule**: Every single cut across the entire documentary timeline must be 100% unique.
- **Pre-Render Check**: Always run `scratch/audit_mp4_usage.cjs` and verify that no clip or timestamp segment is reused across multiple scenes.

---

### 6. Component Prop Interface Verification (Zero Silent Fallbacks)

- **The Bug**: In `Scene6_ThreePaths.tsx`, `DocumentHighlighter` was passed non-existent props:
  ```tsx
  // WRONG — these props do NOT exist in DocumentHighlighter.tsx!
  <DocumentHighlighter
    title="GOLDMAN SACHS EQUITY RESEARCH"
    source="JIM COVELLO"
    documentText="..."
    highlightText="..."
    stampText="CAPEX SCRUTINY"
  />
  ```
- **The Consequence**: Because the component had internal defaults for `headline` and `quote`, it silently rendered the default Sherman Act docket text instead of the Goldman Sachs \$760B capex research note!
- **The Fix**: Always inspect the component's TypeScript interface before using it:
  ```tsx
  // CORRECT — matches DocumentHighlighterProps interface
  <DocumentHighlighter
    publication="GOLDMAN SACHS EQUITY RESEARCH · TOP OF MIND (ISSUE 129)"
    headline="Gen AI: Too Much Spend, Too Little Benefit?"
    byline="JIM COVELLO, HEAD OF GLOBAL EQUITY RESEARCH · GOLDMAN SACHS"
    quote="What $1 trillion problem will AI solve? Replacing low-cost jobs with tremendously expensive technology is the polar opposite of prior tech transitions."
    date="July 2024"
    sourceTag="CAPEX SCRUTINY"
    color="#00A3E0"
    duration={185}
  />
  ```

---

### 7. All-Intra Zero-B-Frames Transcoding Protocol (The Anti-Lag Solution)

- Multi-frame GOPs and B-frames cause Chromium's internal frame seeker to oscillate temporally during frame-by-frame rendering, baking severe micro-stutter and seek lag into the final MP4.
- **Mandatory Transcode Command for 100% of Clips**:
  ```powershell
  ffmpeg -i INPUT.mp4 `
    -c:v libx264 -preset veryfast -tune fastdecode `
    -bf 0 -g 1 -keyint_min 1 -r 30 -pix_fmt yuv420p `
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 `
    -c:a aac -b:a 192k -ar 48000 -movflags +faststart -y OUTPUT.mp4
  ```
- **Mandatory Verification**:
  ```powershell
  ffprobe -v error -select_streams v:0 -show_entries stream=has_b_frames -of csv=p=0 OUTPUT.mp4
  # MUST RETURN: 0
  ```
- In Video #8, applying this to all ASML and archive clips resulted in a 19,270-frame render with zero seek lag and a flawless final playback at `C:\Users\dell\Downloads\AiTax_v2.mp4`.

