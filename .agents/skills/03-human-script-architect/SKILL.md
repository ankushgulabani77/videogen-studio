---
name: human-script-architect
description: Human spoken retention scripting and forensic visual-to-verbal synchronization for Dreams Untold documentaries. Enforces 5-8 word spoken beats, the Literal Screen Sync Law, zero corporate fluff, and edge-tts mastering.
---

# HUMAN SCRIPT ARCHITECT — Dreams Untold Standard

## 1. THE INVERTED SCRIPTWRITING MANDATE
**Never write a script in a vacuum.**
Every sentence, beat, and timing mark must be locked directly to the physical assets harvested on disk in `public/<project>/assets/footage/`.
Writing script lines before verifying the visual proof leads to stock B-roll, repeated clips, and audience bounce.

---

## 2. THE LITERAL VISUAL-TO-VERBAL SYNC LAW
What is spoken **MUST** be literally on the screen at that exact frame:
- If the narrator says *"a 12-page confidential memo"*, the screen must display the actual confidential memo with tactile 3D paper tilt and cyan highlighter.
- If the narrator says *"42.5 exaflops of custom silicon"*, the screen must display the actual TPU die floorplan or server rack manifold.
- If the narrator says *"spreadsheet cells"*, the screen must display the exact spreadsheet data.
- **ZERO METAPHORICAL B-ROLL**: No generic tech montages, no random glowing server rooms, and strictly **ZERO MUTED FACES** under narrator voiceover.

---

## 3. SPOKEN CADENCE & RETENTION ARCHITECTURE
Viewers do not read your script; they hear it. Write for the human ear:

### THE 5–8 WORD SPOKEN BEAT RULE
Break ideas into short, conversational punchlines. Avoid complex multi-clause academic sentences.
- ❌ *Bad (Robotic/Academic)*: "Furthermore, the architectural scalability of the monolithic model resulted in unprecedented computational overhead across distributed clusters."
- ✅ *Good (Human/Direct)*: "It worked. But there was a catch. Running it burned through four million dollars a month."

### MANDATORY SPOKEN CONTRACTIONS & NATURAL Cadence
- Always use natural contractions: *it's*, *wasn't*, *they'd*, *didn't*, *here's*.
- Write like a sharp documentary director explaining the truth over coffee, not an AI summarizing a textbook.
- **BANNED BUZZWORDS**: *delve*, *testament*, *tapestry*, *groundbreaking*, *revolutionize*, *unprecedented*, *seamlessly*.

### THE 1:30 OPEN LOOP RETENTION LOCK
Every 90 seconds (2,700 frames @ 30 FPS), plant a new unanswered question or forensic clue to bridge into the next beat before the viewer drops off.

---

## 4. HOOK SCORING (FIRST 15 SECONDS)
Before finalizing the cold open, evaluate the opening hook against the 5 retention criteria using `tools/hookscore.py`:
```bash
python tools/hookscore.py --hook "YOUR OPENING HOOK SCRIPT"
```
- **Passing Threshold**: Score must be **≥ 80/100**.
- **The 8-Second Payoff**: Deliver visual proof of the hook promise within the first 8 seconds.

---

## 5. VOICEOVER GENERATION & MASTERING
All narration uses `edge-tts` with broadcast-grade audio mastering:

### TTS GENERATION COMMAND
```bash
edge-tts --voice en-US-AndrewMultilingualNeural --text "YOUR SCRIPT TEXT" --rate="+3%" --pitch="-1Hz" --write-media temp_vo.mp3
```

### BROADCAST NORMALIZATION (-14.0 LUFS)
Every VO track must be normalized to YouTube standard -14 LUFS integrated:
```bash
ffmpeg -y -i temp_vo.mp3 -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 public/<project>/assets/audio/vo_act_clean.wav
```
Verify audio length and calculate the exact timeline frame count (`frames = round(duration_seconds * 30)`).
