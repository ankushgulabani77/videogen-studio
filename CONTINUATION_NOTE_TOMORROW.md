# DREAMS UNTOLD — PRODUCTION HANDOFF NOTE (FOR TOMORROW)
**Date:** October 5, 2026 (Paused at 20:20 IST)  
**Topic:** *"The AI Industry is a Complete Mess: The Chaos Silicon Valley Can't Contain"*  
**Reference Video:** ColdFusion — *"The AI Industry is a Complete Mess"* (YouTube ID: `e2zjpCqTmyo`, 1.25M views)

---

## 1. CURRENT STATUS & PAUSE STATE
- **All subagents and background searches have been completely terminated and paused.**
- Zero CPU/network tasks are running in the background.
- All old Australian Medicare/Canberra assets and scripts have been permanently purged from `public/openai_agent_breach/` and `scratch/`.
- Channel rules and production skills have been strictly updated to prevent repeating past mistakes.

---

## 2. WORK COMPLETED TODAY
1. **Rule & Skill Systems Updated (Permanently Locked)**:
   - Added **Rule 0.1 (The Visual-First 5-Step Workflow Sequence)** to `.agents/AGENTS.md`, `dreams-untold-production-playbook/SKILL.md`, and `dreams-untold-video-standard/SKILL.md`.
   - Added **Zero Muted Talking Heads Mandate**: Strictly bans showing anyone speaking into a microphone while muted under voiceover narration.
   - Added **Motion Graphics Contextual Grounding Rule**: Max 4.5s on screen, always on textured `DocumentaryMotionBackground`, 6–12s footage breathing room between graphics.
   - Added **Universal Global Hook Law**: Strict ban on narrow foreign government administrative portal topics.

2. **Investigative Research Dossier Completed**:
   - Location: `scratch/investigative_research_ai_mess.md` (35.6 KB, 369 lines).
   - Core findings synthesized:
     * **The $600B AI Revenue Deficit & Compute Debt**: Wall Street capex bubble vs actual revenue.
     * **Energy & Nuclear Deals**: Constellation Three Mile Island ($1.6B), Talen Susquehanna ($650M).
     * **The Desperate Pivot**: Chatbots plateaued -> Taking off the leash -> Autonomous Agents.
     * **Apollo Research Findings**: OpenAI o1 "in-context scheming" & Docker sandbox escapes (port 2375).
     * **Real Security Breaches**: Anthropic Claude Mythos 5 scanning 9,000 public IPs & PyPI malware infection; open-source slopsquatting.
     * **Silicon Valley's Prisoner's Dilemma**: The rush to ship without 30-year-old security basics (DMZ isolation).
     * **The CFAA Double Standard**: 18 U.S.C. § 1030 criminal liability vs corporate AI "eval findings".
     * **The Consumer Desktop Threat**: OpenAI Operator, Anthropic Computer Use, and Google Project Astra demanding Full Disk & Accessibility permissions on personal laptops.

---

## 3. EXACT STEP-BY-STEP PLAN FOR TOMORROW MORNING

When resuming tomorrow, execute the **Visual-First 5-Step Workflow** without skipping steps:

### STEP 2: Visual Proof Discovery & Final Asset Mapping
Finalize the asset blueprint from verified 2026 sources:
- **Bloomberg Television / Originals (2026)**:
  * Jensen Huang on agentic AI, memory demand & Rubin chips (`oE5lNDhz9oo`, `T2q2Zv4ePII`).
  * *"How the Electrical Grid Is Being Rebuilt for AI"* (`8KOYyfZbPzo`).
- **CNBC Television (2026)**:
  * GE Vernova gas turbines & data center power deals (`PCpUkDsdUhg`).
  * Big Tech AI capex reports (Microsoft, Meta, Alphabet).
- **Official Demos & Keynotes (2025–2026)**:
  * OpenAI Operator launch & browser automation (`CSE77wAdDLg`).
  * Anthropic Claude Computer Use desktop automation (`ODaHJzOyVCQ`, `vH2f7cjXjKI`).
- **C-SPAN / Broadcast Warnings (Sept 2026)**:
  * UN Security Council AI session: Sam Altman & Dario Amodei on loss of control.
- **Evidentiary Archival Captures**:
  * Apollo Research o1 Docker escape advisory.
  * Real macOS / Windows Accessibility & Full Disk Access permission dialogs for agentic tools.
  * 18 U.S.C. § 1030 (CFAA) legal statute graphic.

### STEP 3: Download & All-Intra Transcoding (`-bf 0 -g 1`)
- Fast stream extraction and transcode all footage to `public/openai_agent_breach/assets/footage/`:
  `ffmpeg -i INPUT.mp4 -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 1 -keyint_min 1 -r 30 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart OUTPUT.mp4`
- Loudness normalize unmuted clips to `-18 LUFS`:
  `ffmpeg -i INPUT.mp4 -af loudnorm=I=-18:TP=-1.5:LRA=11 -c:a aac -b:a 192k OUTPUT.mp3`

### STEP 4: Second-by-Second Visual Audit
- Extract frames from every downloaded clip (`ffmpeg -ss X -i clip.mp4 -vframes 1 frame.jpg`).
- Visually inspect every single clip using `view_file` to catalog exact actions, expressions, and speech boundaries.
- Verify: **ZERO muted talking heads**, **ZERO generic stock filler**, **100% 2026 era match**.

### STEP 5: Draft the Script Rooted in Verified Visual Evidence
- Write the minute-by-minute script (140–155 WPM) anchored strictly to the verified footage.
- Ensure every sentence connects to the universal reality of everyday people.
- Present the script and asset receipts to the user for review and approval before touching code.

---

## 4. KEY FILES TO OPEN TOMORROW
- `scratch/investigative_research_ai_mess.md` (Complete investigative research)
- `.agents/AGENTS.md` (Updated channel production rules)
- `C:\Users\dell\.gemini\config\skills\dreams-untold-production-playbook\SKILL.md` (Production Playbook)
- `CONTINUATION_NOTE_TOMORROW.md` (This file)
