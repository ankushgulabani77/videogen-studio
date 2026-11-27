---
name: human-motion-graphics
description: Master human documentary motion graphics standard for Dreams Untold. Strictly enforces the ankushskillmg standard, bans floating UI boxes and fake camera shake, locks direct-on-footage typography, and enforces tactile 3D paper documents.
---

# HUMAN MOTION GRAPHICS — Dreams Untold Standard

## 1. THE ANTI-AI MOTION DESIGN DOCTRINE
Viewers immediately sense amateur AI-generated videos by their floating glassmorphic cards, fake circuit-board grids, fluorescent neon glows, and jarring artificial camera shake.
Dreams Untold videos look like high-budget investigative broadcast journalism (*Bloomberg Originals*, *Vox*, *ColdFusion*).

### STRICT BANS (NEVER USE THESE)
- ❌ **NO Floating UI Boxes or Glass Cards**: Text and data sit directly over high-contrast footage. Never trap typography in frosted-glass rounded rectangles.
- ❌ **NO Artificial Camera Shake / Handheld Jitter**: Cheap mathematical shake screams amateur AI slop. Use pure cinematic micro-zooms (`scale: 1.0` ➔ `1.04`).
- ❌ **NO Neon Colors or Multi-Color Rainbow Text**: Fluorescent cyan/lime text stacks look cheap. All typography is crisp monochromatic pure white (`#FFFFFF`).
- ❌ **NO Frozen Slides (>1.5s Hold Ban)**: Never hold a static graphic or document on screen for more than 45–50 frames (1.5 seconds) without cutting to live motion B-roll or starting an interactive camera sweep.

---

## 2. DIRECT-ON-FOOTAGE TYPOGRAPHY STANDARD

### FONT PAIRING & SIZING
- **Punch Headlines**: `Inter Tight Bold` or `Helvetica Now Display` (`64px`–`88px`, tracking `-2%`, `#FFFFFF`).
- **Archival Metadata / Timestamps**: `JetBrains Mono Regular` (`24px`–`32px`, tracking `+6%`, `#A1A1AA`).

### THE MANDATORY DUAL-TIER DROP SHADOW
To guarantee 100% legibility over any bright or shifting video footage without needing background boxes:
```css
text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95), 0 4px 24px rgba(0, 0, 0, 0.85);
```

### THE SINGLE RED PUNCH WORD EXCEPTION
Only the single most critical tension or stakes word in a headline may be colored crimson red (`#EF4444`). All other words remain crisp `#FFFFFF`.
- Example: *"GOOGLE SECRETLY BUILT THE `<span style={{color: '#EF4444'}}>PILLARS</span>` OF MODERN AI"*

---

## 3. THE 5 HUMAN VISUAL PATTERNS

### PATTERN 1: DIRECT PUNCH WORDS
- Appears on screen synchronized to the exact syllable spoken by the narrator.
- Maximum 1 to 2 lines (3 to 6 words total). Never show multi-line paragraphs.
- Instant cut in, smooth 8-frame fade or scale drift, cuts immediately when speech ends.

### PATTERN 2: CLEAN CORNER ATTRIBUTION (UNMUTED KEYNOTE BADGE)
- Top-left subtle badge during unmuted soundbites:
  - Font: `JetBrains Mono` (`22px`, `#FFFFFF`).
  - Content: `AUTHENTIC RECORDING · UNMUTED SPEECH` | `SPEAKER NAME · EVENT DATE`.
  - Zero glass containers; clean 1px bottom divider line (`rgba(255, 255, 255, 0.2)`).

### PATTERN 3: TACTILE 3D DOCUMENT & INK HIGHLIGHTER
- When citing memos, patents, or research papers:
  - Base document texture: `#F4F1EA` (tactile off-white paper) with subtle `6°` 3D Z-tilt and natural soft contact shadow.
  - Ink Highlighter: Organic cyan stroke (`rgba(56, 189, 248, 0.45)`) that animates `0%` to `100%` width across the target line using `mix-blend-mode: multiply`.
  - Max on-screen duration: 45–60 frames (1.5s–2.0s), then cut directly to motion B-roll demonstrating the claim.

### PATTERN 4: JOURNALISTIC NEWSPAPER MASTHEADS
- Archival articles (The New York Times, Financial Times, Wired) animate with a stepped 12 FPS slide-in with subtle paper foley, while the camera drifts smoothly at 30 FPS.

### PATTERN 5: MINIMALIST HARDWARE CUTOUT CHARTS
- Hardware specs (die size, TFLOPS, memory bandwidth) rendered with razor-sharp tabular numbers and subtle clean dividers. No cartoonish neon gauges.

---

## 4. PRE-BUILT REMOTION MOTION MASTER SYSTEM
Always import and use the pre-built motion components from `src/motion_master/patterns/`:
- `TactileMacWindow`: Clean code and browser sweeps without floating boxes.
- `CinematicTerminal3D`: Pure terminal execution for developer workflows.
- `RivalrySplitScreenFaceoff`: Head-to-head architectural comparisons.
- `DocumentHighlighter3D`: Primary source research paper callouts.
