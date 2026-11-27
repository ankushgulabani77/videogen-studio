# VideoGen Studio — AI Context File
# Gemini reads this to understand the full project

## What This Project Does
This is an autonomous AI video production studio.
It takes a topic, generates animated video code, renders it to MP4, adds voiceover, and adds stock footage.

## Tech Stack
- **Remotion 4** — renders TypeScript/React components into MP4 videos
- **ElevenLabs** — AI text-to-speech voiceover
- **Pexels API** — stock footage and images
- **FFmpeg** — merges video + audio
- **Node.js 24 + TypeScript** — main runtime
- **Python 3.12** — voiceover + video processing scripts

## Key Files
- `remotion/` — all video animation components (.tsx files go HERE)
- `remotion/index.ts` — registers all video compositions
- `output/` — rendered MP4 files appear HERE
- `generate_voiceover.py` — creates audio from ElevenLabs
- `video_processor.py` — FFmpeg processing tools
- `davinci_ai_editor.py` — DaVinci Resolve automation
- `.env` — all API keys

## API Keys (already configured)
- NVIDIA_API_KEY — Nemotron AI model
- GEMINI_API_KEY — Google Gemini AI
- ELEVENLABS_API_KEY — Voice generation
- PEXELS_API_KEY — Stock footage

## How to Render a Video
```powershell
# Render any composition to MP4:
npx remotion render remotion/index.ts [CompositionName] output/[filename].mp4

# Generate voiceover:
python generate_voiceover.py --text "Your script here" --output output/voice.mp3

# Merge video + audio:
ffmpeg -i output/video.mp4 -i output/voice.mp3 -c:v copy output/final.mp4
```

## Remotion 4 Hard Rules (NEVER break these)
1. `const frame = useCurrentFrame();` — always a plain number
2. `const { fps, width, height } = useVideoConfig();`
3. `<Sequence from={N} durationInFrames={N}>` — NEVER use `duration=`
4. `spring({ frame, fps, config: { damping: 14, stiffness: 180 } })`
5. All sub-components at MODULE LEVEL outside the export function
6. Import ONLY from `'react'` and `'remotion'`
7. ONLY HTML: `div`, `span`, `svg` — NO React Native
8. Do NOT use `backdropFilter` or `filter: blur()`
9. Inside `<Sequence>`, frame resets to 0 — NEVER subtract scene offsets

## Current Compositions in remotion/index.ts
- UniversalVideo — main composition
- Various named scenes (Chunk01Hook, AIJobsShort15s, etc.)
