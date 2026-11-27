---
name: soundbite-mastering
description: Mastering and audio-visual engineering for primary-source keynote soundbites in Dreams Untold documentaries. Eliminates truncated syllables, prevents digital crop distortion, and enforces the dynamic ducking matrix.
---

# SOUNDBITE MASTERING — Dreams Untold Standard

## 1. THE SOUNDBITE INTEGRITY MANDATE
Soundbites are the emotional and evidential anchor of investigative documentaries (15% to 20% of act runtime, 6s to 15s per soundbite). They must be treated with broadcast acoustic perfection.

---

## 2. THE THREE CRITICAL SOUNDBITE RULES

### RULE 1: THE SYLLABLE 1 LOCK & NATURAL ENDING
- The soundbite audio MUST start cleanly on Syllable 1. Never cut off the initial consonant.
- Never truncate the speaker mid-thought. The sentence must conclude naturally with full vocal decay.
- **The Broadcast Card Bypass**: If the source video has a lower-third title card on frame 0 that fades out after 1 second, hold/freeze the speaker's first clean frame for 0.8s while playing audio from syllable 1.
- **The Mandatory Breath Pause**: Every soundbite MUST have an 18–24 frame (0.6s–0.8s) natural room-tone breath pause AFTER the speaker finishes before the narrator voiceover resumes.

### RULE 2: THE DIGITAL ZOOM-IN CROP BAN
- **NEVER** digitally crop or zoom into a speaker's face or torso. Digital crops create pixelated, blurry, amateur framing.
- Preserve the natural wide/medium 16:9 stage context and original studio lighting.
- Transcode cleanly without cropping:
  ```bash
  ffmpeg -y -ss [START] -i [RAW_INPUT] -t [DURATION] \
    -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
    -c:v libx264 -preset veryfast -tune fastdecode -bf 0 -g 30 -crf 18 -pix_fmt yuv420p -an OUTPUT_VIDEO.mp4
  ```

### RULE 3: AUDIO MASTERING & DUCKING MATRIX
- Extract uncompressed 48,000 Hz, stereo 16-bit WAV:
  ```bash
  ffmpeg -y -ss [START] -i [RAW_INPUT] -t [DURATION] -ar 48000 -ac 2 OUTPUT_AUDIO.wav
  ```
- **Ducking Matrix**:
  - Keynote Speaker Audio: `@ 1.0`
  - Narrator Voiceover: **PAUSED (Muted)**
  - Ambient Soundtrack: Ducked to `0.05` (from normal `0.08`)
  - Attribution Badge: Top-left `AUTHENTIC RECORDING · UNMUTED SPEECH` with speaker name and event date.
