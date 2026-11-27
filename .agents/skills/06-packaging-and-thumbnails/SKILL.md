---
name: packaging-and-thumbnails
description: YouTube title linting, high-CTR thumbnail architecture, and visual packaging pairing for Dreams Untold documentaries. Integrates title.py and strict anti-AI thumbnail design.
---

# PACKAGING & THUMBNAILS — Dreams Untold Standard

## 1. THE TITLE-THUMBNAIL UNIFIED PAIRING LAW
A title and thumbnail must never be designed in isolation. They form a single cognitive puzzle:
- **The Thumbnail**: Creates the visual tension, shock, or question (The Curiosity Trigger).
- **The Title**: Validates the stakes and names the topic (The Clarity Promise).
- **The Cardinal Rule**: Never repeat the exact same words on the thumbnail that appear in the title. They must complement, not duplicate.

---

## 2. TITLE LINTING & INTEGRATION (`title.py`)
Run the title linter on all proposed title and thumbnail pairings:
```bash
python tools/title.py --title "YOUR TITLE" --thumb "YOUR THUMBNAIL TEXT"
```

### TITLE CRITERIA:
1. **Length Limit**: Under 55 characters (prevents truncation on mobile YouTube feeds).
2. **Conflict & Stakes**: Frame around a hidden truth, high-stakes battle, or unexpected discovery. Never name a video like corporate patch notes (*"Google AI Overview 2026"* ❌ ➔ *"How Google Secretly Built Modern AI"* ✅).
3. **Always Draft 3 Distinct Angles**:
   - *Angle 1 (The Investigative Secret)*: "How Google Built Every Pillar of AI (Then Lost Control)"
   - *Angle 2 (The Technological Shock)*: "The Invisible Empire Behind ChatGPT and Claude"
   - *Angle 3 (The Silicon Stakes)*: "Why Google's AI Monopoly Is Bigger Than You Think"

---

## 3. THUMBNAIL ARCHITECTURE (ANTI-AI STANDARD)
Dreams Untold thumbnails look like investigative documentary posters, not clickbait cartoon AI slop.

### COMPOSITION RULES
- **Focal Anchor (60% of Frame)**: One powerful real physical subject—e.g., an authentic blueprint schematic, an uncompressed macro photo of the TPU v7 die, or an archival photograph of Demis Hassabis / Larry Page.
- **Strict Ban on AI Humans**: Never use Midjourney/Flux-generated fake people with plastic skin or distorted hands.
- **Tactile Paper / Document Contrast**: If showing a confidential memo, render with realistic physical paper grain, edge fraying, and a dramatic rim light.
- **Mobile Readability Check**: The thumbnail text and subject must remain instantly decipherable when scaled down to 120x68 pixels (mobile phone browse feed).

### THUMBNAIL TYPOGRAPHY
- Maximum 2 to 4 words total.
- Font: Heavy, compressed grotesque (`Inter Tight Extra Bold`, `Bebas Neue`, or `Impact`).
- Color: Monochromatic `#FFFFFF` pure white or high-contrast warning yellow (`#FACC15`) with a solid black drop shadow.
- Zero floating digital pills or glowing neon outlines.
