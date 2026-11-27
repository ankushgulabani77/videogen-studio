/**
 * ============================================================
 *  nemotron-remotion-builder.ts
 *  
 *  Builds a Remotion composition from:
 *    - A DataCore (script beats, research, asset inventory)
 *    - Asset files already in video-projects/{projectId}/input_media/
 *
 *  TWO MODES:
 *    "auto"   — Nemotron generates architecture from the iphone18 template
 *    "manual" — User pasted external prompt; we inject assets+script then call Nemotron
 *
 *  OUTPUT: writes TypeScript files to src/{slug}/ and registers
 *          the composition in remotion/Root.tsx
 * ============================================================
 */

import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { DataCore } from "./manifest-types";

const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
const NVIDIA_API_KEY =
  process.env.NVIDIA_API_KEY ||
  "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";
const MODEL = "nvidia/nemotron-3-super-120b-a12b";

export interface BuildResult {
  compositionId: string;
  compositionSlug: string;
  filesWritten: string[];
  error?: string;
}

export interface BuildOptions {
  projectId: string;
  dataCore: DataCore;
  mode: "auto" | "manual";
  manualPrompt?: string;
  onProgress?: (msg: string) => void;
}

// ─── Slug helper ────────────────────────────────────────────
function makeSlug(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30) || "video";
}

// ─── Pascal case for component name ─────────────────────────
function makePascalId(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("") + "Composition";
}

// ─── Read asset files from input_media ──────────────────────
function readAssetInventory(projectId: string): string[] {
  const dir = path.join(process.cwd(), "video-projects", projectId, "input_media");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith(".") && /\.(png|jpg|jpeg|webp|mp4|mov|webm)$/i.test(f));
}

// ─── Build the AUTO prompt ───────────────────────────────────
function buildAutoPrompt(dataCore: DataCore, assets: string[], slug: string, compositionId: string): string {
  const beats = dataCore.research?.hooks?.slice(0, 3) || [];
  const facts = dataCore.research?.keyFacts?.slice(0, 6) || [];
  const assetList = assets.map((f, i) => `  [${i + 1}] ${f}`).join("\n");

  return `You are a Senior Remotion Developer. Generate a complete Remotion composition in TypeScript.

TOPIC: "${dataCore.topic}"
COMPOSITION ID: "${compositionId}"
FOLDER: "src/${slug}/"

ASSETS (files in src/${slug}/assets/):
${assetList || "  (no assets — use SVG-only visuals)"}

SCRIPT BEATS:
HOOKS: ${JSON.stringify(beats)}
KEY FACTS: ${JSON.stringify(facts)}

REQUIREMENTS:
- Composition: 1080x1920, 60fps, 3600 frames (60 seconds)
- Dark OLED theme (#000000 background)
- Pure 2D — NO Three.js, NO @react-three/fiber, NO .glb files
- Use ONLY: SVG, CSS animations, Remotion interpolate/spring/sequence
- 5-layer architecture:
    Layer 0: BackgroundPlateSequence — Ken Burns pan+zoom on assets using <Img> from remotion
    Layer 1: Scene content (charts, text, UI components)
    Layer 2: Flash wipe transitions between beats
    Layer 3: CaptionLayer — word-by-word captions
    Layer 4: SafeAreaOverlay — branding badge top-right

OUTPUT: Return exactly 3 JSON objects separated by the delimiter "---FILE---":

FILE 1: { "path": "src/${slug}/assets/BackgroundPlateSequence.tsx", "content": "...full TypeScript..." }
---FILE---
FILE 2: { "path": "src/${slug}/assets/transcript.json", "content": "...JSON string..." }
---FILE---
FILE 3: { "path": "src/${slug}/compositions/${compositionId}.tsx", "content": "...full TypeScript master composition..." }

IMPORTANT RULES:
- Use import { Img, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion'
- Never use inset: 0 — always use top: 0, left: 0, right: 0, bottom: 0
- Never use width: fit-content — use alignSelf: 'center'
- All interpolate() inputRange arrays must be strictly monotonically increasing
- Asset imports use: import assetName from '../assets/filename.png'
- The master composition must export: export const ${compositionId}: React.FC = () => { ... }
`;
}

// ─── Build the MANUAL prompt (inject assets+script into user's prompt) ───────
function buildManualPrompt(
  userPrompt: string,
  dataCore: DataCore,
  assets: string[],
  slug: string,
  compositionId: string
): string {
  const assetList = assets.map((f, i) => `  [${i + 1}] ${f}`).join("\n");
  const beats = (dataCore.research?.hooks || []).concat(dataCore.research?.keyFacts || []).slice(0, 10);

  return `${userPrompt}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
INJECTED BY VIDEOGEN STUDIO — USE THIS DATA:

TOPIC: "${dataCore.topic}"
COMPOSITION ID: "${compositionId}"
FOLDER: src/${slug}/

AVAILABLE ASSETS (files in src/${slug}/assets/):
${assetList || "  (no assets — use SVG-only visuals)"}

SCRIPT BEATS (from research):
${beats.map((b, i) => `  Beat ${i + 1}: ${b}`).join("\n")}

CRITICAL OUTPUT FORMAT:
Return exactly 3 JSON objects separated by "---FILE---":

FILE 1: { "path": "src/${slug}/components/BackgroundPlateSequence.tsx", "content": "...TypeScript..." }
---FILE---
FILE 2: { "path": "src/${slug}/data/transcript.json", "content": "...JSON string..." }
---FILE---  
FILE 3: { "path": "src/${slug}/compositions/${compositionId}.tsx", "content": "...TypeScript master composition..." }

The master composition must export: export const ${compositionId}: React.FC = () => { ... }
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
}

// ─── Parse Nemotron output into files ────────────────────────
function parseFilesFromOutput(raw: string): Array<{ path: string; content: string }> {
  const files: Array<{ path: string; content: string }> = [];
  const blocks = raw.split(/---FILE---/i);

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    // Try to extract JSON object
    const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
    if (!jsonMatch) continue;

    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (parsed.path && parsed.content) {
        files.push({ path: parsed.path, content: parsed.content });
      }
    } catch {
      // Try extracting path and content separately
      const pathMatch = trimmed.match(/"path"\s*:\s*"([^"]+)"/);
      const contentStart = trimmed.indexOf('"content"');
      if (pathMatch && contentStart !== -1) {
        const afterContent = trimmed.slice(contentStart + 11);
        const contentMatch = afterContent.match(/^:\s*"([\s\S]*)"\s*\}?\s*$/);
        if (contentMatch) {
          files.push({
            path: pathMatch[1],
            content: contentMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\"),
          });
        }
      }
    }
  }

  return files;
}

// ─── Copy assets from input_media to src/{slug}/assets/ ──────
function copyAssetsToComposition(projectId: string, slug: string, assets: string[]): void {
  const srcDir = path.join(process.cwd(), "video-projects", projectId, "input_media");
  const destDir = path.join(process.cwd(), "src", slug, "assets");
  fs.mkdirSync(destDir, { recursive: true });

  for (const asset of assets) {
    const srcPath = path.join(srcDir, asset);
    const destPath = path.join(destDir, asset);
    if (fs.existsSync(srcPath) && !fs.existsSync(destPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// ─── Register composition in remotion/Root.tsx ───────────────
function registerCompositionInRoot(compositionId: string, slug: string): void {
  const rootPath = path.join(process.cwd(), "remotion", "Root.tsx");
  let content = fs.readFileSync(rootPath, "utf-8");

  const importLine = `import { ${compositionId} } from "../src/${slug}/compositions/${compositionId}";`;
  const compositionJsx = `
      {/* ── ${compositionId} ────────────────────────── */}
      <Composition
        id="${compositionId}"
        component={${compositionId}}
        durationInFrames={3600}
        fps={60}
        width={1080}
        height={1920}
      />`;

  // Only add if not already there
  if (!content.includes(importLine)) {
    // Add import after last import line
    content = content.replace(
      /^(import .+;\n)(?!import)/m,
      `$1${importLine}\n`
    );
  }

  if (!content.includes(`id="${compositionId}"`)) {
    // Add before closing fragment
    content = content.replace("    </>\n  );", `${compositionJsx}\n    </>\n  );`);
  }

  fs.writeFileSync(rootPath, content, "utf-8");
}

// ─── Main Build Function ─────────────────────────────────────
export async function buildRemotionComposition(options: BuildOptions): Promise<BuildResult> {
  const { projectId, dataCore, mode, manualPrompt, onProgress } = options;
  const log = (msg: string) => { onProgress?.(msg); console.log(msg); };

  const slug = makeSlug(dataCore.topic);
  const compositionId = makePascalId(slug);

  log(`🎬 Starting ${mode === "manual" ? "Manual" : "Auto"} Remotion Builder`);
  log(`📁 Target folder: src/${slug}/`);
  log(`🆔 Composition ID: ${compositionId}`);

  // 1. Read assets
  const assets = readAssetInventory(projectId);
  log(`📸 Found ${assets.length} asset(s) in input_media/`);

  // 2. Copy assets into composition folder
  if (assets.length > 0) {
    copyAssetsToComposition(projectId, slug, assets);
    log(`✅ Copied ${assets.length} assets to src/${slug}/assets/`);
  }

  // 3. Build prompt
  const prompt = mode === "manual" && manualPrompt
    ? buildManualPrompt(manualPrompt, dataCore, assets, slug, compositionId)
    : buildAutoPrompt(dataCore, assets, slug, compositionId);

  log(`🧠 Sending to Nemotron (${mode} mode)...`);

  // 4. Call Nemotron
  const client = new OpenAI({ baseURL: NVIDIA_BASE_URL, apiKey: NVIDIA_API_KEY });
  let fullContent = "";

  try {
    const stream = await (client.chat.completions.create(
      {
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
        top_p: 0.9,
        max_tokens: 32768,
        stream: true,
      },
      { extra_body: { chat_template_kwargs: { enable_thinking: false } } } as any
    ) as any);

    for await (const chunk of stream) {
      if (!chunk.choices?.length) continue;
      const delta = chunk.choices[0].delta as any;
      if (delta.content) {
        fullContent += delta.content;
        if (fullContent.length % 2000 < 50) {
          log(`⏳ Generating... (${fullContent.length} chars)`);
        }
      }
    }
  } catch (err: any) {
    return { compositionId, compositionSlug: slug, filesWritten: [], error: `Nemotron API error: ${err.message}` };
  }

  log(`✅ Nemotron complete (${fullContent.length} chars)`);

  // 5. Parse files from output
  const parsedFiles = parseFilesFromOutput(fullContent);
  log(`📄 Parsed ${parsedFiles.length} file(s) from output`);

  if (parsedFiles.length === 0) {
    // Fallback: save raw output for debugging
    const debugPath = path.join(process.cwd(), "src", slug, "nemotron_raw_output.txt");
    fs.mkdirSync(path.dirname(debugPath), { recursive: true });
    fs.writeFileSync(debugPath, fullContent, "utf-8");
    return {
      compositionId,
      compositionSlug: slug,
      filesWritten: [],
      error: `Could not parse files from Nemotron output. Raw saved to src/${slug}/nemotron_raw_output.txt`,
    };
  }

  // 6. Write files to disk
  const filesWritten: string[] = [];
  for (const file of parsedFiles) {
    const fullPath = path.join(process.cwd(), file.path);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, file.content, "utf-8");
    filesWritten.push(file.path);
    log(`✍️  Written: ${file.path}`);
  }

  // 7. Register in Root.tsx
  try {
    registerCompositionInRoot(compositionId, slug);
    log(`🔗 Registered ${compositionId} in remotion/Root.tsx`);
  } catch (err: any) {
    log(`⚠️  Could not auto-register in Root.tsx: ${err.message} (register manually)`);
  }

  log(`🎉 Build complete! Open Remotion Studio → select "${compositionId}"`);

  return { compositionId, compositionSlug: slug, filesWritten };
}
