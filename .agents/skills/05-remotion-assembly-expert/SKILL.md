---
name: remotion-assembly-expert
description: Remotion 4 architecture, multi-track audio ducking, fast-decode video sequencing, and pre-render QA audits for Dreams Untold documentaries. Strictly enforces the Zero Render Gate (Rule 10).
---

# REMOTION ASSEMBLY EXPERT — Dreams Untold Standard

## 1. THE ARCHITECTURAL COMPOSITION MANDATE
All Remotion compositions live in `<repo-root>` (`src/`) and follow the Remotion 4 engine standard:
- Resolution: `1920x1080`
- Frame Rate: `30 FPS`
- Video Component: **`<OffthreadVideo>` ONLY**. Using standard `<Video>` causes Chromium thread deadlocks and frame skipping.

---

## 2. THE MATHEMATICAL HEADROOM RULE (ZERO FROZEN FRAMES)
A frozen frame occurs when Remotion requests a frame beyond the end of a video clip.
- For every `<Sequence durationInFrames={Y}>`, the source video file **MUST** contain at least `X` frames where `X >= Y`.
- Verify duration of every transcoded clip before placing it in the timeline:
  ```bash
  ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 clip.mp4
  ```
- Always leave 15–30 safety frames of physical headroom in the source video file.

---

## 3. MULTI-TRACK AUDIO DUCKING MATRIX
Every documentary act uses three synchronized audio layers:

```tsx
// 1. Narrator Voiceover (Active during B-roll and Motion Graphics)
<Sequence from={voStart} durationInFrames={voDuration}>
  <Audio src={staticFile("assets/audio/vo_act.wav")} volume={1.0} />
</Sequence>

// 2. Unmuted Keynote Soundbites (VO pauses, Keynote speaks)
<Sequence from={sbStart} durationInFrames={sbDuration}>
  <Audio src={staticFile("assets/audio/soundbite_01.wav")} volume={1.0} />
</Sequence>

// 3. Dynamic Soundtrack Music Bed
<Audio
  src={staticFile("assets/audio/soundtrack.mp3")}
  volume={(frame) => {
    // Under unmuted soundbite: duck aggressively to 0.04
    if (isSoundbiteActive(frame)) return 0.04;
    // Under voiceover: duck cleanly to 0.08
    if (isVoiceoverActive(frame)) return 0.08;
    // During pure visual transitions: swell to 0.20
    return 0.20;
  }}
/>
```

### SOUNDBITE TIMING RULES
1. **6-Frame Music Duck Pre-Roll**: Duck music 6 frames before speech starts.
2. **Syllable 1 Lock**: Soundbite audio begins on frame 0 of the sequence.
3. **Mandatory 18–24 Frame Breath Pause**: After the soundbite ends, leave a 0.6s–0.8s acoustic tail before the narrator voiceover resumes.

---

## 4. PRE-RENDER VISUAL AUDIT WORKFLOW
Before declaring any act ready or proposing a review:
1. Run TypeScript check to eliminate build errors:
   ```bash
   npx tsc --noEmit
   ```
2. Extract audit still frames across key visual moments:
   ```bash
   npx remotion still src/index.ts <CompositionId> output/audit_frame_100.jpg --frame=100
   ```
3. Inspect the image with `read_file` to verify typography contrast, alignment, and lack of visual bugs.
4. Launch the local Remotion preview studio so the user can review in the browser:
   ```bash
   npm run studio
   ```

---

## 5. THE ZERO RENDER GATE (STRICT RULE 10 MANDATE)
**NEVER TRIGGER FULL VIDEO RENDERING AUTOMATICALLY.**
- The agent **MUST NEVER** execute `npx remotion render`, `renderMedia`, or full export scripts on its own.
- Full video rendering consumes extensive CPU/GPU resources and disk space.
- The agent must finish timeline assembly, audit still frames, run the Studio preview, and present the completed act to the user.
- **WAIT FOR 100% EXPLICIT USER INSTRUCTION** (*"proceed to render"*, *"start render"*, or *"render now"*) before triggering any full render command.
