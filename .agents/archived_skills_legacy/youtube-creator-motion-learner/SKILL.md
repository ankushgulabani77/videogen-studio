---
name: youtube-creator-motion-learner
description: Automatically reverse-engineers the visual DNA, color palette, and motion graphics patterns of any reference YouTube video. Captures strategic frame snaps, quantizes color themes into typed Remotion MotionTheme objects, classifies creator visual archetypes, and synthesizes bespoke Remotion scenes so every documentary has a distinct, fresh look without repeating the same pattern.
---

# YouTube Creator Motion Learner & Style Synthesizer
*Reverse-engineering reference YouTube videos to generate bespoke visual themes and diverse motion graphics for Dreams Untold documentaries.*

---

## 1. Executive Purpose & The Anti-Repetition Doctrine

When video channels rely on a single rigid template or the exact same background colors for every video, audiences experience visual fatigue and mid-video drop-off. 

To ensure **every video looks distinct, fresh, and authentically tailored to its subject matter**, the studio maintains two complementary motion systems:
1. **The Professional Motion Engine ([`youtube-motion-graphics-master-25`](file:///C:/Users/dell/.gemini/config/skills/youtube-motion-graphics-master-25/SKILL.md))**:
   - The authoritative library of 25 broadcast-grade Remotion components (Hardware, Workflows, Benchmarks, Architecture, Conversion) and Disney spring physics.
2. **The Creator Motion Learner (`youtube-creator-motion-learner`)**:
   - The adaptive ingestion engine that analyzes any reference YouTube video provided for a new topic, snaps keyframe visuals, extracts the creator's color palette, identifies unique layout motifs, and generates a **custom Remotion theme and bespoke scene configuration**.

---

## 2. The 4-Step Reverse Engineering Workflow

Whenever the user provides a YouTube link for a new topic or reference style (e.g. `https://youtu.be/hgLI491ajG0`):

```mermaid
flowchart LR
    A["YouTube Reference URL"] --> B["1. Direct Stream Snapping (yt-dlp + ffmpeg)"]
    B --> C["2. Adaptive Color Quantization (Pillow)"]
    C --> D["3. Visual Archetype Classification"]
    D --> E["4. Custom Remotion Theme & Scene Synthesis"]
```

### Step 1: Strategic Keyframe Snapping (Direct Stream Sniffing)
Never download full gigabyte video files to inspect styling. The ingestion engine probes the video stream URL directly and captures high-resolution frames at key retention moments:
- **0:03**: Opening visual hook & title layout
- **0:15**: First payoff & graphic card reveal
- **0:30**: Main topic headline card
- **0:45 – 1:30**: Software demonstration windows, browser frames, or 3D cards
- **2:00 – 4:00**: Benchmark charts, feature comparison matrices, and telemetry HUDs
- **Chapter Markers**: Section stingers and milestone transitions

### Step 2: Adaptive Palette Extraction & Contrast Ramping
The learner samples edge, center, and high-frequency pixels across all extracted snaps:
- **Background Mode Detection**:
  * Light Mode ($\text{Luminance} > 0.65$): Apple Keynote porcelain white (`#F5F5F7`), warm paper ivory, or cool gray.
  * Dark Mode ($\text{Luminance} \le 0.65$): Deep obsidian, cyber slate, carbon black, or deep navy.
- **Accent Isolation**: Filters for vibrant hues ($0.35 < \text{Luminance} < 0.82$ and $\text{Saturation} > 0.40$) to extract the creator's signature brand highlight color (e.g. Cyan `#06B6D4`, Terracotta `#D97757`, Emerald `#10A37F`, Gold `#F59E0B`).
- **Contrast Guardrails**: Ensures WCAG AAA compliance ($> 7:1$ text-to-background contrast) so all mobile screens read cleanly.

### Step 3: Visual Archetype & Pattern Classification
The learner matches the reference video against 5 core YouTuber aesthetic archetypes:

| Creator Archetype | Visual Characteristics | Best Matched Patterns | Recommended Physics |
| :--- | :--- | :--- | :--- |
| **Tactile 3D Cards** *(Nate Herk, Figma)* | Floating squircles, macOS window chrome, subtle isometric tilt, blurred locks | `TactileMacWindow`, `ParallaxToolOrbit`, `InteractiveCursorFlyover` | `SPR.smooth` (damping: 18, stiffness: 120) |
| **Minimalist Transparent** *(Dave2D, Just Josh)* | Zero vertical box lines, 100% transparent dark backing, cyan highlights | `Dave2DSpecsTable`, `ChassisThermalTeardown`, `DecisionVerdictMatrix` | `SPR.snappy` (damping: 12, stiffness: 180) |
| **Clean Hardware Keynote** *(Apple, MKBHD)* | Pure white canvas, aluminum reflections, gold chip traces, floating callouts | `AppleHardwareHeroTurnaround`, `PortAndConnectivityHUD`, `DisplayLayerStack` | `SPR.calm` (damping: 24, stiffness: 90) |
| **Developer Velocity** *(Fireship, Primeagen)* | Terminal CLI, braille spinners, rapid code diffs, neon green on dark slate | `CinematicTerminal3D`, `WorkflowAssemblyLine`, `KineticWordPunchSlam` | `SPR.punch` (damping: 10, stiffness: 220) |
| **Investigative Archival** *(Vox, Johnny Harris)* | Distressed paper texture, redaction bars, rubber stamp slam, yellow highlighter | `DocumentHighlighter3D`, `RedactedEvidenceStamp`, `TimelineMilestoneScroller` | `SPR.punch` (mass: 1.2, stiffness: 220) |

### Step 4: Bespoke Remotion Theme & Scene Synthesis
The script automatically outputs:
1. `theme.ts`: A fully typed `MotionTheme` object exported for use across all 25 master components.
2. `creator_motion_dna.md`: A visual dossier containing embedded carousel frames, exact HEX codes, and component pairing recommendations.

---

## 3. Automated Command Execution

To reverse-engineer any reference video, run:

```powershell
python D:\videogen-studio\scripts\learn_creator_motion.py --url "<YOUTUBE_URL>" --samples 8
```

### Script Arguments:
- `--url`: Full YouTube video URL or shortened `youtu.be` link.
- `--samples`: Number of keyframes to extract (default: 12).
- `--project`: Custom project name slug (optional; auto-derived from video title if omitted).
- `--output-dir`: Custom target directory (defaults to `D:\videogen-studio\scratch\creator_dna\<project>\`).

---

## 4. How to Use the Generated Theme in Production

Once the script completes, import the newly reverse-engineered theme directly into your Remotion scene:

```tsx
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';

// 1. Import the bespoke theme reverse-engineered from the creator's video
import { nate_herk_ai_automationTheme } from '../../scratch/creator_dna/nate_herk_ai_automation/theme';

// 2. Import components from the master 25 library
import { 
  TactileMacWindow, 
  ParallaxToolOrbit, 
  RivalrySplitScreenFaceoff,
  KineticWordPunchSlam 
} from '../../motion_master';

export const BespokeCreatorScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: nate_herk_ai_automationTheme.bgGradient }}>
      {/* 0–90f: Opening 3D Tactile Window using Creator's Palette */}
      <Sequence from={0} durationInFrames={90}>
        <TactileMacWindow 
          theme={nate_herk_ai_automationTheme}
          windowTitle="TOP 7 AUTONOMOUS AI AGENTS"
        />
      </Sequence>

      {/* 90–180f: 3D Floating Tool Cloud */}
      <Sequence from={90} durationInFrames={90}>
        <ParallaxToolOrbit 
          theme={nate_herk_ai_automationTheme}
          heroTitle="CLAUDE 3.7 CODE"
          heroSubtitle="Autonomous Terminal Execution Engine"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
```

---

## 5. Production Checklist for New Topics

Whenever starting a new video topic with a reference YouTube video:
1. **Run the Learner**: `python scripts/learn_creator_motion.py --url "<URL>" --samples 10`.
2. **Review the Visual DNA Report**: Inspect `scratch/creator_dna/<project>/creator_motion_dna.md` to review extracted snaps and the color palette.
3. **Select 3–4 Patterns**: Pick components from `motion_master` that best fit the creator archetype (e.g. `TactileMacWindow` for software, `Dave2DSpecsTable` for hardware).
4. **Pass the Custom Theme**: Pass the generated theme into the components via the `theme` prop.
5. **Verify in Studio**: Open `http://localhost:3000` to review the rendered scene before finalizing the timeline.
