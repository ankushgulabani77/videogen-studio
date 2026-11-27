---
name: forensic-asset-hunter
description: Forensic primary-source asset harvesting and visual auditing for Dreams Untold documentaries. Enforces the Inverted Assets-First rule, sample frame extraction, and the strict ban on disguised muted talking heads.
---

# FORENSIC ASSET HUNTER — Dreams Untold Standard

## 1. THE INVERTED ASSETS-FIRST MANDATE
Never write an abstract script before physical footage exists on disk. An ungrounded script forces editors to scramble for generic stock footage, repeat clips, or mask talking heads. 

All assets reside strictly in:
`public/<project>/assets/footage/` (relative to repo root; synced to Google Drive `VideoGen-Studio-Cloud/projects/<project>/` in cloud mode)

---

## 2. FOUR MANDATORY SOURCING TARGETS
Every documentary act must draw from these four physical reality pillars:
1. **Primary Executive Keynotes & Demos**: Official stage presentations (Google I/O, Apple, Anthropic, Nvidia GTC, AWS re:Invent) in uncompressed 1080p.
2. **Real Hardware Engineering & Fabrication**: Cleanrooms, silicon lithography (ASML, TSMC), robotic assembly lines, subsea cable ships, datacenter cooling manifolds.
3. **Real Developer Hands-On Screen Proof**: Live terminal execution, VS Code, Google AI Studio, LiDAR feeds, CAD models, real spreadsheet datasets.
4. **Primary Historical & Government Documents**: SEC filings, Senate hearing transcripts, patents, scientific PDFs (arXiv, Nature), original press scans.

---

## 3. THE FORENSIC ASSET AUDIT (ZERO FILENAME TRUST)
Never trust a downloaded file's name. A clip named `broll_terminal_git_pull_request.mp4` might actually be an external YouTuber mouthing words in a gaming chair.

For EVERY harvested clip:
1. Extract a verification sample frame:
   ```bash
   ffmpeg -y -ss 00:00:02 -i INPUT.mp4 -vframes 1 frame_audit.jpg
   ```
2. Inspect the frame using `read_file`:
   - **THE DISGUISED MUTED TALKING HEAD BAN**: If a human face is mouthing words silently under voiceover, **PURGE IT IMMEDIATELY**. Under narrator voiceover, visuals must be 100% FACE-FREE.
   - **WATERMARK & BUG CHECK**: If the footage has TV broadcast bugs (CNBC, Bloomberg, CNN), reposition text or crop cleanly to prevent visual collisions.

---

## 4. FAST-DECODE CRF 18 TRANSCODING
All B-roll must be pre-sliced into short, rapid cuts (2.5s to 3.5s) using fast-decode All-Intra H.264:
```bash
ffmpeg -y -ss [START] -i [RAW_INPUT] -t [DURATION] \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -an OUTPUT.mp4
```
Ensure available physical frames strictly exceed timeline sequence duration (`clip_frames >= sequence_frames`).
