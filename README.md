# VideoGen Studio 🎬

> AI-powered short-form video generator — Remotion + Nemotron + Gemini + ElevenLabs

---

## 📁 Project Structure

```
videogen-studio/
│
├── 📁 src/                  ← Remotion video source code
│   ├── engine/              ← AI brain (Nemotron, Gemini, script builders)
│   ├── components/          ← Reusable Remotion UI components
│   ├── scenes/              ← Individual scene components
│   ├── compositions/        ← Multi-scene video compositions
│   └── *.tsx                ← Full video templates
│
├── 📁 remotion/             ← Remotion entry point & composition registry
│
├── 📁 pipeline/             ← Python automation scripts
│   ├── generate_voiceover.py   ← ElevenLabs TTS voice generation
│   ├── video_processor.py      ← FFmpeg video processing
│   ├── video_cloner.py         ← Reference video replication
│   ├── director.py             ← Director orchestration pipeline
│   ├── extract_scenes.py       ← Scene frame extraction
│   ├── convert_images.py       ← Image format conversion
│   ├── record_site.py          ← Puppeteer screen recording
│   └── check_elevenlabs.py     ← ElevenLabs API health check
│
├── 📁 tools/                ← Utility scripts (PowerShell / bat)
│   ├── download_broll.ps1      ← Download Pexels b-roll videos
│   ├── download_assets.cjs     ← Download media assets
│   ├── trim_broll.ps1          ← Trim b-roll clips to length
│   ├── merge_audio.bat         ← Merge audio tracks
│   └── ...                     ← Other utilities
│
├── 📁 server/               ← Backend server & desktop app
│   ├── server.ts               ← Express API server (npm run dev)
│   ├── editor-server.cjs       ← Video editor backend
│   └── electron.cjs            ← Electron desktop shell
│
├── 📁 public/               ← All media assets for Remotion renders
│   ├── broll/               ← B-roll video clips (25+ clips)
│   ├── images/              ← Images, thumbnails, backgrounds
│   ├── audio/               ← Music & voiceover files
│   ├── reference/           ← Reference videos for style matching
│   └── aria/                ← Aria character videos
│
├── 📁 docs/                 ← Documentation & guides
│   ├── README.md
│   ├── CLAUDE.md
│   └── NEMOTRON_PROMPT_TEMPLATE.md
│
├── 📁 output/               ← Rendered videos go here (gitignored)
├── 📁 input_media/          ← Drop source clips here to process
│
├── package.json             ← NPM config & render scripts
├── tsconfig.json            ← TypeScript config
├── vite.config.ts           ← Vite build config
├── remotion.config.ts       ← Remotion config
├── .env                     ← API keys (never commit this)
└── .gitignore
```

---

## 🚀 How to Generate a Video

### 1. Start Remotion Studio (visual editor)
```bash
npm run studio
```
Opens at `http://localhost:3000` — drag & preview compositions.

### 2. Render a specific composition
```bash
npm run render
# or render a specific one:
npx remotion render remotion/index.ts BloombergSample30s output/my_video.mp4
```

### 3. Start the API server (for AI script generation)
```bash
npm run dev
```

---

## 🔑 API Keys (set in `.env`)

| Key | Used For |
|-----|---------|
| `NVIDIA_API_KEY` | Nemotron AI brain (script generation) |
| `GEMINI_API_KEY` | Gemini strategy director |
| `ELEVENLABS_API_KEY` | Voice generation |
| `PEXELS_API_KEY` | B-roll video downloads |

---

## 🎬 Video Generation Flow

```
Topic / Idea
    ↓
Nemotron (AI Script)     ← src/engine/nemotron-brain.ts
    ↓
Gemini (Strategy)        ← src/engine/nemotron-strategy.ts
    ↓
Remotion Builder         ← src/engine/nemotron-remotion-builder.ts
    ↓
ElevenLabs (Voice)       ← pipeline/generate_voiceover.py
    ↓
Remotion Render          ← npm run render
    ↓
output/final_video.mp4   ✅
```
