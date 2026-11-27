/**
 * ============================================================
 *  nemotron-strategy.ts — NVIDIA Nemotron Phase 2 Director
 *                         (Asset-First Edition)
 *
 *  This module uses NVIDIA Nemotron to generate the complete
 *  video strategy. In the "Asset-First" workflow:
 *
 *  1. image_inventory.json (produced by Gemini Vision in Phase 1.5)
 *     is read from the project root and INJECTED into the prompt.
 *
 *  2. Nemotron is instructed to write voiceover that DIRECTLY
 *     REFERENCES the text and content found in the uploaded images.
 *
 *  3. Each manual-asset scene must include:
 *     - assetSource: "manual"
 *     - assetUrl: the exact filename from image_inventory.json
 *     - cameraMove: one of "pan-down" | "zoom-in" | "pan-right" |
 *                          "pan-left" | "pan-up" | "zoom-out" | "drift"
 *
 *  4. The resulting video uses full-screen Ken Burns shots for
 *     every user-uploaded image — no floating cards, no stock footage.
 *
 *  Hybrid API Strategy (reminder):
 *    - NVIDIA Nemotron  → Research + Script/Strategy (Phases 1 & 2)
 *    - Google Gemini    → Vision/image analysis (Phase 1.5)
 * ============================================================
 */

import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { DataCore, VideoStrategy, VideoStylePreset } from "./manifest-types";

const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
const NVIDIA_API_KEY =
  process.env.NVIDIA_API_KEY ||
  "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";
const MODEL = "nvidia/nemotron-3-super-120b-a12b";

function hintStyleFromTopic(topic: string): VideoStylePreset {
  const t = topic.toLowerCase();
  if (t.includes("3d") || t.includes("abstract") || t.includes("ai") || t.includes("tech")) return "pro-youtube";
  if (t.includes("history") || t.includes("documentary")) return "documentary";
  if (t.includes("tutorial") || t.includes("how to")) return "tutorial";
  return "pro-youtube";
}

/** Camera moves used in the Ken Burns engine — rotated per scene */
const CAMERA_MOVES = ["zoom-in", "pan-down", "pan-right", "drift", "pan-left", "pan-up", "zoom-out"] as const;

/**
 * BULLETPROOF JSON SALVAGE
 * Attempts 3 strategies to recover a valid strategy from Nemotron output:
 *  1. Direct JSON.parse (happy path)
 *  2. Close truncated JSON by injecting closing brackets and re-parse
 *  3. Regex-extract all complete scene objects and stitch them into a minimal strategy
 * If all 3 fail, builds a fully deterministic fallback strategy from dataCore.
 */
function salvageStrategyJSON(
  raw: string,
  dataCore: DataCore,
  targetDurationSeconds: number,
  fps: number,
  style: VideoStylePreset
): VideoStrategy {
  // ── Strategy 1: clean parse ──────────────────────────────────
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.scenes?.length > 0) {
      console.log("   ✅ JSON parsed cleanly");
      return parsed as VideoStrategy;
    }
  } catch (_) {}

  // ── Strategy 2: close truncated JSON ────────────────────────
  try {
    let repaired = raw;
    // Count unmatched { and [ and close them
    const openCurly = (raw.match(/{/g) || []).length;
    const closeCurly = (raw.match(/}/g) || []).length;
    const openSquare = (raw.match(/\[/g) || []).length;
    const closeSquare = (raw.match(/]/g) || []).length;
    // Remove any trailing comma before we close
    repaired = repaired.replace(/,\s*$/, "");
    // Close open arrays and objects
    for (let i = 0; i < openSquare - closeSquare; i++) repaired += "]";
    for (let i = 0; i < openCurly - closeCurly; i++) repaired += "}";

    const parsed = JSON.parse(repaired);
    if (parsed?.scenes?.length > 0) {
      console.log(`   ✅ JSON salvaged (repaired truncation — ${parsed.scenes.length} scenes recovered)`);
      return parsed as VideoStrategy;
    }
  } catch (_) {}

  // ── Strategy 3: regex-extract complete scene objects ─────────
  try {
    const topMatch = raw.match(/\{[\s\S]*"topic"[\s\S]*"scenes"\s*:\s*\[/);
    const sceneMatches = [...raw.matchAll(/\{\s*"id"\s*:\s*"[^"]+",[\s\S]*?"narrativeText"\s*:\s*"[^"]*"[^}]*\}/g)];
    if (sceneMatches.length > 0) {
      const scenes = sceneMatches.map(m => {
        try { return JSON.parse(m[0]); } catch { return null; }
      }).filter(Boolean);
      if (scenes.length > 0) {
        console.log(`   ⚡ JSON salvaged via regex — ${scenes.length} scenes extracted`);
        return {
          topic: dataCore.topic,
          generatedAt: new Date().toISOString(),
          recommendedStyle: style,
          totalDurationSeconds: targetDurationSeconds,
          totalFrames: targetDurationSeconds * fps,
          fps,
          scenes,
        } as VideoStrategy;
      }
    }
  } catch (_) {}

  // ── Strategy 4: Deterministic fallback from dataCore ─────────
  console.warn("   ⚠️  All JSON salvage attempts failed — using deterministic fallback");
  const facts = dataCore.research?.keyFacts || [];
  const hooks = dataCore.research?.hooks || [];
  const fallbackScenes: any[] = [
    hooks[0] || `${dataCore.topic} — LEAKED.`,
    facts[0] || "This changes everything.",
    facts[1] || "Here is what they found.",
    facts[2] || "The numbers are terrifying.",
    "Subscribe for more.",
  ].map((text, i) => ({
    id: `scene-${i + 1}`,
    narrativeText: typeof text === "string" ? text : (text as any).text || String(text),
    sceneType: i === 0 ? "hook" : i === 4 ? "cta" : "fact",
    durationInFrames: i === 0 ? 90 : 60,
    startFrame: i * 60,
    endFrame: (i + 1) * 60,
    assetSource: "3d",
    assetUrl: null,
    accentColor: "#FF3B30",
  }));

  return {
    topic: dataCore.topic,
    generatedAt: new Date().toISOString(),
    recommendedStyle: style,
    totalDurationSeconds: targetDurationSeconds,
    totalFrames: targetDurationSeconds * fps,
    fps,
    scenes: fallbackScenes,
  } as VideoStrategy;
}


export async function generateVideoStrategyWithNemotron(
  dataCore: DataCore,
  targetDurationSeconds: number,
  projectRoot: string,
  forceStyle?: VideoStylePreset,
  videoFormat: "youtube-short-9:16" | "youtube-long-16:9" = "youtube-long-16:9",
  pacing: "hyper-fast-tiktok" | "cinematic-documentary" = "cinematic-documentary"
): Promise<VideoStrategy> {
  const hintedStyle = forceStyle || hintStyleFromTopic(dataCore.topic);
  const fps = 30;
  const totalFrames = targetDurationSeconds * fps;
  // Calculate target scenes — cap hyper-fast at 10 to prevent Nemotron truncation
  const averageSceneLength = pacing === 'hyper-fast-tiktok' ? 3 : 4;
  const targetSceneCount = Math.min(Math.round(targetDurationSeconds / averageSceneLength), pacing === 'hyper-fast-tiktok' ? 10 : 18);

  // ─── Load image_inventory.json if it exists ──────────────────
  const inventoryPath = path.join(projectRoot, "image_inventory.json");
  let imageInventory: { filename: string; description: string; extractedText: string }[] = [];
  let hasManualAssets = false;

  if (fs.existsSync(inventoryPath)) {
    try {
      imageInventory = JSON.parse(fs.readFileSync(inventoryPath, "utf-8"));
      hasManualAssets = imageInventory.length > 0;
      console.log(`📸 Loaded ${imageInventory.length} asset(s) from image_inventory.json`);
    } catch (e) {
      console.warn("⚠️ Could not parse image_inventory.json:", e);
    }
  }

  // ─── Build the image inventory section for the prompt ────────
  const inventorySection = hasManualAssets
    ? `
IMAGE INVENTORY (from Gemini Vision Analysis):
These are the ACTUAL images the user has uploaded. You MUST build scenes around them.
${imageInventory
  .map((item, i) => `  [${i + 1}] filename: "${item.filename}"
        description: "${item.description}"
        extracted_text: "${item.extractedText || "(no text detected)"}"`)
  .join("\n\n")}

CRITICAL: For scenes using these images:
- Set assetSource to "manual"
- Set assetUrl to EXACTLY the filename listed above (e.g. "screenshot.png")
- Write narrativeText that directly references the content: if a headline says "Revenue Up 47%", say "As you can see in this report, revenue is up 47%"
- Assign a cameraMove from: "zoom-in", "pan-down", "pan-right", "pan-left", "pan-up", "zoom-out", "drift"
- Rotate through different camera moves so no two consecutive manual scenes have the same move
`
    : `
NO MANUAL ASSETS UPLOADED.
All scenes should use assetSource: "3d" and cameraMove: null.
`;

  // ─── Scene example — changes based on whether assets exist ───
  const exampleScene = hasManualAssets
    ? `    {
      "id": "scene-1",
      "startSecond": 0,
      "endSecond": 3,
      "startFrame": 0,
      "durationInFrames": 90,
      "narrativeText": "As you can see in this headline, [reference text from image]",
      "visualCue": "Full-screen Ken Burns shot of [filename], camera slowly pushing in",
      "assetType": "image",
      "assetSource": "manual",
      "assetUrl": "${imageInventory[0]?.filename || "image.png"}",
      "manualAssetFilename": "${imageInventory[0]?.filename || "image.png"}",
      "cameraMove": "zoom-in",
      "transitionIn": "cut",
      "textAnimation": "kinetic-word",
      "accentColor": "#FFD700",
      "emphasizedWords": ["headline", "key"]
    }`
    : `    {
      "id": "scene-1",
      "startSecond": 0,
      "endSecond": 3,
      "startFrame": 0,
      "durationInFrames": 90,
      "narrativeText": "Hook line — max 12 words",
      "visualCue": "Procedural 3D abstract background — torus or plasma",
      "assetType": "none",
      "assetSource": "3d",
      "assetUrl": null,
      "manualAssetFilename": null,
      "cameraMove": null,
      "transitionIn": "cut",
      "textAnimation": "kinetic-word",
      "accentColor": "#FFD700",
      "emphasizedWords": ["key", "word"]
    }`;

  const prompt = `You are an elite YouTube scriptwriter and video editor (like SunnyV2 or MagnatesMedia). Create a highly viral, frame-accurate video strategy for a ${targetDurationSeconds}-second ${videoFormat === "youtube-short-9:16" ? "YouTube Shorts / TikTok vertical" : "YouTube"} documentary.

TOPIC: "${dataCore.topic}"
STYLE: "${hintedStyle}"
VIDEO FORMAT: ${videoFormat} — ${videoFormat === "youtube-short-9:16" ? "VERTICAL format (1080x1920). Write concise, punchy text." : "LANDSCAPE format (1920x1080). Standard documentary spacing."}
PACING: ${pacing} — ${pacing === "hyper-fast-tiktok" ? "HYPER-FAST pacing. Scenes must be 1.5 to 3 seconds max. Write extremely punchy, 3-to-6 word sentences per scene so the TTS audio matches rapid visual cuts." : "CINEMATIC pacing. Scenes can be 3 to 6 seconds. Write descriptive, engaging narrative."}
DURATION: ${targetDurationSeconds} seconds = ${totalFrames} frames at ${fps}fps
TARGET SCENES: ${targetSceneCount} scenes

RESEARCH SUMMARY: ${dataCore.research.summary}

TOP HOOKS TO USE:
${dataCore.research.hooks.slice(0, 3).join("\n")}

KEY FACTS TO FEATURE:
${dataCore.research.keyFacts.slice(0, 6).map((f, i) => `${i + 1}. ${f}`).join("\n")}

TOP STATISTIC: ${dataCore.research.statistics?.[0] ? `${dataCore.research.statistics[0].label}: ${dataCore.research.statistics[0].value} (${dataCore.research.statistics[0].source})` : "N/A"}

HIDDEN ANGLES:
${(dataCore.research as any).hiddenAngles?.slice(0, 2).join("\n") || "N/A"}
${inventorySection}
Return ONLY valid JSON (no markdown, no code fences) matching this EXACT schema:
{
  "topic": "${dataCore.topic}",
  "generatedAt": "${new Date().toISOString()}",
  "recommendedStyle": "${hintedStyle}",
  "styleRationale": "Why this style maximizes retention for this topic",
  "totalDurationSeconds": ${targetDurationSeconds},
  "totalFrames": ${totalFrames},
  "fps": ${fps},
  "videoFormat": "${videoFormat}",
  "pacing": "${pacing}",
  "colorPalette": {
    "primary": "#0078d4",
    "secondary": "#00e5ff",
    "accent": "#FFD700",
    "background": "#0a0a0a",
    "text": "#ffffff"
  },
  "typography": {
    "headlineFont": "Outfit",
    "bodyFont": "Inter",
    "accentFont": "Space Grotesk"
  },
  "retentionTactics": [
    "Tactic 1 specific to this video",
    "Tactic 2",
    "Tactic 3",
    "Tactic 4",
    "Tactic 5"
  ],
  "openingHook": "Exact first sentence shown on screen — use the strongest hook",
  "closingCTA": "Exact call to action shown at video end",
  "scenes": [
${exampleScene}
  ]
}

DIRECTOR RULES:
1. Create EXACTLY ${targetSceneCount} scenes covering all ${targetDurationSeconds} seconds
2. Each scene's startSecond = previous scene's endSecond
3. Last scene endSecond = ${targetDurationSeconds}
4. Sum of all durationInFrames = ${totalFrames}
5. RULE 1: The first 3 seconds (Scene 1) MUST be a massive hook. No intros, no 'Welcome back'. Start with a shocking fact or bold statement.
6. RULE 2: Use 'Open Loops'. Hint at something crazy that will be revealed later in the video to keep retention high.
7. RULE 3: If pacing is 'hyper-fast-tiktok', scenes must be 1.5 to 3 seconds max. If 'cinematic-documentary', scenes can be 3 to 6 seconds.
8. RULE 4: You MUST use the image_inventory.json to build the story. Tell the viewer to 'Look at this screenshot' or 'Notice this detail' to force them to look at the screen.
9. For non-manual scenes: set assetSource to "3d", assetUrl to null, cameraMove to null
10. cameraMove values MUST be one of: "zoom-in", "pan-down", "pan-right", "pan-left", "pan-up", "zoom-out", "drift", or null`;

  console.log(`\n🎬 NEMOTRON YOUTUBE RETENTION STRATEGY DIRECTOR`);
  console.log(`   Topic: "${dataCore.topic}"`);
  console.log(`   Video Format: ${videoFormat}`);
  console.log(`   Pacing: ${pacing}`);
  console.log(`   Manual Assets: ${imageInventory.length}`);
  console.log(`   Generating ${targetSceneCount} scenes for ${targetDurationSeconds}s video...`);

  const client = new OpenAI({
    baseURL: NVIDIA_BASE_URL,
    apiKey: NVIDIA_API_KEY,
  });

  const stream = await (client.chat.completions.create(
    {
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.75,
      top_p: 0.9,
      max_tokens: 8192,
      stream: true,
    },
    {
      extra_body: {
        chat_template_kwargs: { enable_thinking: true },
        reasoning_budget: 4096,
      },
    } as any
  ) as any);

  let contentText = "";
  let thinkingChars = 0;

  for await (const chunk of stream) {
    if (!chunk.choices || chunk.choices.length === 0) continue;
    const delta = chunk.choices[0].delta as any;
    if (delta.reasoning_content) {
      thinkingChars += delta.reasoning_content.length;
      if (thinkingChars % 1000 < 50) process.stdout.write("💭");
    }
    if (delta.content != null) {
      contentText += delta.content;
    }
  }

  console.log(`\n   Strategy stream complete — ${contentText.length} chars`);
  const text = contentText.trim();

  const jsonText = text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();

  let strategy: VideoStrategy;
  strategy = salvageStrategyJSON(jsonText, dataCore, targetDurationSeconds, fps, hintedStyle);
  if (!strategy) {
    throw new Error(`Nemotron returned unrecoverable strategy output`);
  }

  // ─── Validate & repair scene frame math ──────────────────────
  let currentFrame = 0;
  if (strategy.scenes) {
    strategy.scenes = strategy.scenes.map((scene, i) => {
      const isLast = i === strategy.scenes.length - 1;
      const remainingFrames = totalFrames - currentFrame;
      const sceneFrames = isLast
        ? remainingFrames
        : scene.durationInFrames || Math.round((scene.endSecond - scene.startSecond) * fps);
      const corrected = {
        ...scene,
        startFrame: currentFrame,
        durationInFrames: Math.max(sceneFrames, 1),
      };
      currentFrame += corrected.durationInFrames;
      return corrected;
    });

    strategy.totalFrames = totalFrames;
    strategy.fps = fps;
    strategy.totalDurationSeconds = targetDurationSeconds;
  }

  // ─── Validate and Enforce manual asset references ──────────────
  if (hasManualAssets && imageInventory.length > 0) {
    let manualCount = 0;
    
    strategy.scenes?.forEach(scene => {
      // Forcibly inject our manual images into the first N scenes
      // because the LLM often ignores the mapping instruction for complex scene counts
      if (manualCount < imageInventory.length) {
        const item = imageInventory[manualCount];
        scene.assetSource = "manual";
        scene.assetType = "image";
        (scene as any).assetUrl = item.filename;
        scene.manualAssetFilename = item.filename;
        
        if (!(scene as any).cameraMove) {
          (scene as any).cameraMove = CAMERA_MOVES[manualCount % CAMERA_MOVES.length];
        }
        console.log(`  📸 Forcibly mapped manual asset [${item.filename}] to scene [${scene.id}]`);
        manualCount++;
      } else if (scene.assetSource !== "manual") {
        // Default the rest to 3d if they are missing manual assets
        scene.assetSource = "3d";
        (scene as any).assetUrl = null;
      }
    });
    console.log(`   Total manual asset scenes mapped: ${manualCount} / ${imageInventory.length} assets`);
  }

  const outputPath = path.join(projectRoot, "video_strategy.json");
  fs.writeFileSync(outputPath, JSON.stringify(strategy, null, 2), "utf-8");
  console.log(`✅ Phase 2 (Nemotron Asset-First) Complete — video_strategy.json written`);
  console.log(`   Scenes: ${strategy.scenes?.length || 0} | Style: ${strategy.recommendedStyle} | Format: ${videoFormat}`);

  return strategy;
}
