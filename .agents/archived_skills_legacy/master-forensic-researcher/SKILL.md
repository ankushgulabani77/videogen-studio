---
name: master-forensic-researcher
description: Master investigative research engine for longform YouTube tech and AI documentaries (15+ minutes). Executes massive, multi-layered, timeline-based forensic research in minutes that typically takes human production teams days. Enforces zero shortcuts, primary-source verification, official YouTube channel playlist harvesting, automated Whisper audio transcription, visual contact sheet auditing, real token/dollar cost modeling, and 50/50 unmuted keynote structuring.
---

# MASTER FORENSIC RESEARCHER
### *The Investigative Research Operating System for 15+ Minute Tech & AI Documentaries*

This skill codifies the elite research standard required to produce blockbuster, high-retention longform documentaries (15 to 25 minutes) that earn millions of views, deep viewer trust, and top-tier CPM/RPM.

---

## 1. THE CORE CREED: THE "ZERO SHORTCUT" MANDATE

A video will fail if the research is a surface-level shortcut.
- **BANNED:** Grabbing the first 3 search results and stopping.
- **BANNED:** Repeating second-hand blog posts, Twitter/X hype threads, or AI-generated news recaps.
- **BANNED:** Presenting specs without calculating the real-world dollar cost and token economics.
- **MANDATORY:** Trace every single claim to its **primary source**:
  1. Official engineering channels and developer keynotes (e.g., `@googleantigravity`, `@GoogleCloudTech`, `@GoogleDevelopers`).
  2. Official API documentation, pricing matrices, and context caching rate cards.
  3. arXiv technical whitepapers, system architecture diagrams, and GitHub repositories.
  4. Primary-source live product demos (real terminals, code refactors, benchmark logs).

---

## 2. THE 6-LAYER FORENSIC RESEARCH PROTOCOL (IN MINUTES)

When tasked with researching any AI model, developer tool, or tech conflict, execute these 6 layers systematically:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        THE 6-LAYER FORENSIC RESEARCH ENGINE                            │
├─────────┬──────────────────────────────┬───────────────────────────────────────────────┤
│ Layer   │ Operation                    │ Tools & Methodology                           │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 1 │ Ecosystem Channel Harvesting │ `yt-dlp --flat-playlist` on official channels  │
│         │ (Map the entire series)      │ Find the root developer playlists & keynotes  │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 2 │ Automated Audio Extraction   │ `ffmpeg -vn -acodec pcm_s16le -ar 16000`      │
│         │ & Whisper Transcription      │ Local OpenAI-Whisper (`base`/`small.en`)      │
│         │                              │ Extract exact primary quotes with timestamps  │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 3 │ Visual Frame & Contact Sheet │ `ffmpeg -vf fps=1/2 ...` + `tile=5x5`         │
│         │ Forensic Audit               │ Agent visual inspection (`read_file` binary)  │
│         │                              │ Audit UI, code lines, filter boring cuts      │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 4 │ Financial & Token Economics  │ Scrape official pricing documentation          │
│         │ Ground Truth                 │ Model 3 real production tasks ($ per run)     │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 5 │ Benchmark Audit & The Catch  │ Independent lab tests (Plotly, Artificial     │
│         │ (Failure modes & taxes)      │ Analysis) · Uncover "thinking budget taxes"   │
├─────────┼──────────────────────────────┼───────────────────────────────────────────────┤
│ Layer 6 │ Timeline & Chronology Build  │ Map chronological evolution: paper ➔ alpha    │
│         │ (Narrative arc formulation)  │ ➔ keynote ➔ developer backlash ➔ verdict      │
└─────────┴──────────────────────────────┴───────────────────────────────────────────────┘
```

---

## 3. STEP-BY-STEP EXECUTION PLAYBOOK

### Step 1: Ecosystem Channel & Playlist Harvesting
Never search for an isolated video title. Find the **root publishing authority**:
```bash
# Query the entire channel playlist to see all episodes
yt-dlp --flat-playlist --print "%(id)s | %(title)s | %(duration_string)s" "https://www.youtube.com/@<official_channel>/videos"
```
*Audit the full library:* Identify developer tutorials, feature drops, deep dives, and executive interviews.

### Step 2: Audio Extraction & Whisper Transcription
Download candidate clips and transcribe them directly to get word-for-word primary quotes:
```bash
# 1. Download candidate video to scratch
yt-dlp -o "D:/videogen-studio/scratch/raw_clip.mp4" "<YOUTUBE_URL>"

# 2. Extract 16kHz mono WAV
ffmpeg -i "D:/videogen-studio/scratch/raw_clip.mp4" -vn -acodec pcm_s16le -ar 16000 -ac 1 "D:/videogen-studio/scratch/audio.wav" -y

# 3. Transcribe with Whisper Python script
python -c "
import whisper
model = whisper.load_model('base')
result = model.transcribe('D:/videogen-studio/scratch/audio.wav')
for seg in result['segments']:
    print(f'[{seg[\"start\"]:.2f} - {seg[\"end\"]:.2f}] {seg[\"text\"]}')
"
```

### Step 3: Visual Frame & Contact Sheet Audit
Never put a clip into the timeline without visually inspecting what is on screen:
```bash
# 1. Extract frames every 2 seconds
ffmpeg -i "D:/videogen-studio/scratch/raw_clip.mp4" -vf "fps=1/2" "D:/videogen-studio/scratch/frames/frame_%03d.jpg" -y

# 2. Stitch into a 5x5 contact sheet
ffmpeg -i "D:/videogen-studio/scratch/frames/frame_%03d.jpg" -vf "tile=5x5" "D:/videogen-studio/scratch/contact_sheet.jpg" -y
```
*Visual Inspection Checklist:*
- Is this authentic software/code/terminal, or generic stock b-roll? (Reject generic stock).
- Is a human face mouthing words silently? (Banned under narrator voiceover; allowed only for unmuted keynotes).
- Are code lines crisp and legible at 1080p?

### Step 4: Real Token Economics & Financial Modeling
Translate abstract token pricing into tangible dollar amounts for developers:
- **Input Tokens:** Cost per 1M tokens (Standard vs Cached with 95% discount).
- **Output Tokens:** Cost per 1M tokens.
- **Real Task Modeling:** Calculate exact dollar cost for:
  1. *Task A:* 100,000-line repository refactor (e.g., 800k cached tokens + 40k output).
  2. *Task B:* Autonomous media pipeline (shot selection, Whisper audio sync, FFmpeg rendering).
  3. *Task C:* 24/7 autonomous multi-agent swarm (10M tokens/day).

### Step 5: Benchmark Verification & The "Hidden Catch"
Always find the counter-narrative:
- If a budget model beats a flagship frontier model, **find out why and what broke**.
- *Example:* Gemini 4 Hydrogen scores 54 on Artificial Analysis Index with high thinking, but collapses to 27 on low thinking. That means **you must spend thinking tokens to get accuracy**—the "Thinking Budget Tax."

---

## 4. THE 15+ MINUTE DOCUMENTARY STRUCTURE (8-ACT FORMULA)

A 15-minute video cannot just be a long tutorial; it must be an **investigative narrative with escalating stakes**:

| Act | Time Range | Narrative Purpose | Composition (The 50/50 Rule) |
| :--- | :---: | :--- | :--- |
| **Act 1: The Inciting Disruption** | 0:00 – 1:50 | The hook: High-stakes claim, the $1.50 shock, the billing paradox. | 50% Hook & Live Dashboards / 50% Unmuted Executive Keynote. |
| **Act 2: The Fast Workhorse** | 1:50 – 3:45 | Deep dive into daily execution (dependency refactors, video assembly). | 50% Unmuted Developer Demo / 50% Narrator Proof + Floating HUD. |
| **Act 3: The Heavyweight Muscle** | 3:45 – 6:00 | Modernizing 40-year legacy systems into Rust; procedural 3D synthesis. | 50% Unmuted Engineering Clip / 50% Forensic Code Comparison HUD. |
| **Act 4: The Orchestration Brain** | 6:00 – 8:15 | Multi-agent coordination: Chief Architect vs. Worker Subagents. | 50% Unmuted Multi-Agent Trace / 50% System Architecture Flow. |
| **Act 5: The Benchmark Conspiracy** | 8:15 – 10:30 | The Plotly 43/43 shock vs. the 27 low-budget collapse. | 50% Unmuted Benchmark Lab / 50% Token Burn Rate Floating Graph. |
| **Act 6: The Forensic Financial Audit** | 10:30 – 12:45 | What it actually costs to run in production (The Dave2D Spec Table). | 50% Live Cloud Billing Screen / 50% Translucent Dollar Cost Spec HUD. |
| **Act 7: The Production Playbook** | 12:45 – 14:30 | The 72% cost-cutting hybrid architecture used by top enterprise teams. | 50% Unmuted Architecture Demo / 50% Exact Implementation Guide. |
| **Act 8: The Final Verdict** | 14:30 – 16:30 | Strategic industry implications, future roadmap, and channel verdict. | 50% Unmuted Founder Statement / 50% Final Analytical Conclusion. |

---

## 5. THE NON-INTRUSIVE MOTION OVERLAY STANDARD

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│  MANDATORY: Video NEVER stops playing in the background.                               │
│  MANDATORY: Floating HUDs sit on the right 35% of the screen.                          │
│  MANDATORY: Translucent frosted glass (rgba(10, 15, 25, 0.82), border: 1px hairline). │
│  BANNED: Full-screen isolated slides or card interruptions.                            │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. PRE-PRODUCTION RESEARCH DELIVERABLE CHECKLIST

Before writing a single line of script or Remotion code, the research phase must deliver:
1. **Primary Asset Directory:** Verified, downloaded 1080p/4K footage in `D:\videogen-studio\scratch\`.
2. **Transcript Log:** Word-for-word transcript with start/end timestamps of all primary keynote soundbites.
3. **Contact Sheet Audit:** Visual verification that all B-roll contains authentic code/UI with zero boring cuts.
4. **Dollar Economics Matrix:** Verified input, output, caching, and real-task dollar amounts.
5. **8-Act 15-Minute Blueprint:** Complete scene breakdown respecting the 50/50 unmuted ratio.
