---
name: publishing-and-retention
description: YouTube chapter generation, SEO metadata, 30 targeted tags, and retention curve optimization for Dreams Untold documentaries. Integrates chapters.py and retention.py.
---

# PUBLISHING & RETENTION — Dreams Untold Standard

## 1. YOUTUBE CHAPTER VALIDATION (`chapters.py`)
YouTube requires strict compliance for video chapters to render as clickable scrub-bar markers.
Validate your timeline chapters from a `.srt`, `.vtt`, or Whisper `.json` transcript before publishing:
```bash
python tools/chapters.py transcript.srt
```

### MANDATORY YOUTUBE CHAPTER RULES:
1. **Rule 1 (The 0:00 Start)**: The first timestamp MUST be `00:00` or `0:00`.
2. **Rule 2 (Minimum Chapter Count)**: Must have at least 3 chapters listed in ascending chronological order.
3. **Rule 3 (Minimum Duration)**: Each chapter must be at least 10 seconds long.
4. **Editorial Framing**: Name chapters with curiosity and investigative tension, not passive labels:
   - ❌ *Boring*: "02:15 - Transformer History"
   - ✅ *Engaging*: "02:15 - The 8 Researchers Who Changed Everything"

---

## 2. METADATA & 30 TARGETED SEO TAGS

### DESCRIPTION TEMPLATE:
```text
[Two-sentence punchy hook highlighting the stakes and the central revelation, placed strictly above the YouTube "Show More" fold]

Official investigation into how Google's foundational 1998–2026 breakthroughs secretly power ChatGPT, Claude, and frontier AI.

TIMESTAMPS:
00:00 - The Cold Open
02:15 - The Forgotten $100M Research Gamble
...

PRIMARY SOURCES & CITATIONS:
- Vaswani et al. (2017) "Attention Is All You Need" (arXiv:1706.03762)
- US Dept of Justice v. Google (2024 Antitrust Exhibits)
- AlphaFold 3 Architecture & Nobel Prize Chemistry Report (2024)

CREDITS:
Produced & Directed by Dreams Untold (@Dreamsuntoldyt)
All visuals verified primary-source stage keynotes, silicon dies, and developer workflows.
```

### 30 TARGETED TAGS MATRIX:
Provide 30 high-relevance tags categorized into:
1. **Primary Entities (10 tags)**: Model names, companies, hardware (e.g. `Google AI`, `DeepMind`, `Gemini 3`, `TPU v7 Ironwood`, `Transformers`).
2. **Search Queries (10 tags)**: High-intent viewer questions (e.g. `who invented transformers`, `how does gemini work`, `tpu vs nvidia gpu`).
3. **Broad Documentary Keywords (10 tags)**: Channel and genre anchors (e.g. `Dreams Untold`, `AI documentary`, `tech documentary`, `computer history`).

---

## 3. RETENTION CURVE FORENSICS (`retention.py`)
After publication, analyze YouTube Studio retention analytics using:
```bash
python tools/retention.py audience_retention.csv
```
- **0:00 – 0:30 Cliff Check**: Target >70% viewer retention at the 30-second mark.
- **Dip Identification**: Flag any drop-off >3% within a 15-second window to detect repetitive B-roll or slow pacing.
- **Re-cut Feedback Loop**: Use insights to tighten future acts and eliminate dead air.
