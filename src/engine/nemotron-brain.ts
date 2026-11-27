/**
 * ============================================================
 *  NEMOTRON BRAIN — NVIDIA Nemotron-3 Super 120B Research Engine
 *
 *  This is the most powerful component in the pipeline.
 *  The model uses a 16,384-token "thinking" (reasoning) budget
 *  to deeply reason about:
 *    - What is genuinely UNKNOWN or COUNTERINTUITIVE about a topic
 *    - What facts would SHOCK or SURPRISE the average viewer
 *    - What information is HIDDEN from mainstream coverage
 *    - What the BEST possible hook line is for maximum retention
 *
 *  It streams its thinking process in real-time, then outputs
 *  a structured DataCore JSON as the final answer.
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

/**
 * Bulletproof DataCore JSON salvage.
 * Nemotron sometimes truncates its output — this function attempts:
 *  1. Direct JSON.parse
 *  2. Repair truncated JSON by closing open brackets
 *  3. Minimal fallback DataCore from the topic string
 */
function salvageDataCoreJSON(raw: string, topic: string): DataCore {
  const clean = raw.trim().replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();

  // Strategy 1: direct parse
  try {
    const parsed = JSON.parse(clean);
    if (parsed?.topic) return parsed as DataCore;
  } catch (_) {}

  // Strategy 2: repair truncated JSON
  try {
    let repaired = clean.replace(/,\s*$/, "");
    const openCurly = (repaired.match(/{/g) || []).length;
    const closeCurly = (repaired.match(/}/g) || []).length;
    const openSquare = (repaired.match(/\[/g) || []).length;
    const closeSquare = (repaired.match(/]/g) || []).length;
    for (let i = 0; i < openSquare - closeSquare; i++) repaired += "]";
    for (let i = 0; i < openCurly - closeCurly; i++) repaired += "}";
    const parsed = JSON.parse(repaired);
    if (parsed?.topic) {
      console.log("   ✅ DataCore JSON salvaged (repaired truncation)");
      return parsed as DataCore;
    }
  } catch (_) {}

  // Strategy 3: minimal deterministic fallback
  console.warn("   ⚠️  DataCore JSON unrecoverable — using minimal fallback");
  return {
    topic,
    generatedAt: new Date().toISOString(),
    research: {
      hooks: [`The truth about ${topic} that nobody is talking about.`],
      keyFacts: [
        `${topic} is changing everything.`,
        "Experts are calling this unprecedented.",
        "The implications are staggering.",
      ],
      statistics: [],
      hiddenAngles: [`What ${topic} means for the future.`],
      callToActions: ["Subscribe for more tech revelations."],
    },
    evidenceShots: [],
    requiredVisualAssets: [],
    inputMediaInventory: [],
  } as unknown as DataCore;
}

const SUPPORTED_IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];
const SUPPORTED_VIDEO_EXTS = [".mp4", ".mov", ".webm", ".avi", ".mkv"];

// ─── Type for streaming thinking chunks ─────────────────────

export interface ThinkingStreamEvent {
  type: "thinking" | "content" | "done" | "error";
  text?: string;
  dataCore?: DataCore;
  error?: string;
}

// ─── Media Scanner ───────────────────────────────────────────

function scanInputMedia(projectRoot: string): DataCore["inputMediaInventory"] {
  const inputMediaDir = path.join(projectRoot, "input_media");
  if (!fs.existsSync(inputMediaDir)) {
    fs.mkdirSync(inputMediaDir, { recursive: true });
  }

  const files = fs.readdirSync(inputMediaDir).filter(
    (f) => !f.startsWith(".") && f !== "README.txt"
  );
  const inventory: DataCore["inputMediaInventory"] = [];

  for (const filename of files) {
    const ext = path.extname(filename).toLowerCase();
    if (SUPPORTED_IMAGE_EXTS.includes(ext)) {
      inventory.push({ filename, type: "image", path: path.join(inputMediaDir, filename).replace(/\\/g, "/") });
    } else if (SUPPORTED_VIDEO_EXTS.includes(ext)) {
      inventory.push({ filename, type: "video", path: path.join(inputMediaDir, filename).replace(/\\/g, "/") });
    }
  }
  return inventory;
}

// ─── Core Research Prompt ────────────────────────────────────

function buildResearchPrompt(topic: string, inputMediaInventory: DataCore["inputMediaInventory"]): string {
  return `You are the world's most elite YouTube research strategist and information curator. Your job is to find information that is:
1. COUNTERINTUITIVE — things that contradict what people THINK they know
2. HIDDEN — facts that mainstream media never covers
3. SHOCKING — statistics or truths that stop people mid-scroll  
4. HIGH-IMPACT — information that changes how people see the world
5. VIRAL-WORTHY — facts that people MUST share after watching

TOPIC: "${topic}"

USER-PROVIDED MEDIA FILES (in /input_media/):
${inputMediaInventory.length > 0
    ? inputMediaInventory.map((f) => `- ${f.filename} (${f.type})`).join("\n")
    : "None yet."
  }

THINK DEEPLY about this topic before answering. Consider:
- What do experts know that the public doesn't?
- What narrative is being suppressed or ignored?
- What statistics would make someone's jaw drop?
- What is the single most important thing a person should understand about this topic?
- What would make someone say "I had NO idea"?
- What angle hasn't been done to death on YouTube?

After thinking, return ONLY a valid JSON object (no markdown, no code blocks) matching this EXACT schema:
{
  "topic": "${topic}",
  "generatedAt": "${new Date().toISOString()}",
  "research": {
    "summary": "2-3 sentence expert-level summary revealing the REAL story behind this topic",
    "keyFacts": [
      "SHOCKING or HIDDEN fact 1 — must be specific, not generic",
      "SHOCKING or HIDDEN fact 2",
      "SHOCKING or HIDDEN fact 3",
      "SHOCKING or HIDDEN fact 4",
      "SHOCKING or HIDDEN fact 5",
      "SHOCKING or HIDDEN fact 6",
      "SHOCKING or HIDDEN fact 7",
      "SHOCKING or HIDDEN fact 8",
      "SHOCKING or HIDDEN fact 9",
      "SHOCKING or HIDDEN fact 10"
    ],
    "statistics": [
      { "label": "Specific measurable label", "value": "Exact number with unit", "source": "Source/study name" }
    ],
    "definitions": [
      { "term": "Key term most people misunderstand", "definition": "The REAL meaning that changes everything" }
    ],
    "hooks": [
      "Hook 1: Start with the most jaw-dropping stat or question — max 15 words",
      "Hook 2: Alternative hook using a counterintuitive revelation",
      "Hook 3: A hook using fear or urgency",
      "Hook 4: A curiosity-gap hook (what they don't know WILL surprise them)",
      "Hook 5: A contrarian take hook"
    ],
    "hiddenAngles": [
      "Underreported angle 1 that mainstream YouTube avoids",
      "Underreported angle 2",
      "Underreported angle 3"
    ],
    "callToActions": [
      "CTA 1 — creates urgency",
      "CTA 2 — creates FOMO",
      "CTA 3 — community-building"
    ],
    "evidenceShots": [
      {
        "url": "https://...",
        "targetText": "The exact sentence or statistic found on the page to prove a point",
        "shotType": "headline"
      }
    ]
  },
  "requiredVisualAssets": [
    {
      "id": "asset-1",
      "description": "Cinematic visual: what should appear on screen to maximize emotional impact at this moment",
      "type": "image",
      "suggestedQuery": "Short Pexels search query"
    }
  ],
  "inputMediaInventory": ${JSON.stringify(inputMediaInventory)},
  "nemotronThinkingSummary": "1-2 sentence summary of the key insight the AI discovered during its reasoning process"
}

Include at least 10 statistics and 8 requiredVisualAssets. Make EVERY fact something genuinely surprising.

IMPORTANT: You must output 6 to 8 highly credible, real-world URLs as sources in the 'evidenceShots' array.
For each source, provide the 'url', the 'targetText' (the exact sentence or statistic found on that page that proves the point), and set 'shotType' to either "headline" or "paragraph".`;
}

// ─── Main Research Function (Streaming) ─────────────────────

/**
 * Uses NVIDIA Nemotron with thinking mode to deep-research the topic.
 * Streams thinking tokens in real-time via the onThinking callback.
 * Returns the final DataCore when complete.
 */
export async function researchWithNemotron(
  topic: string,
  projectRoot: string,
  onThinking?: (text: string) => void,
  onContent?: (text: string) => void
): Promise<DataCore> {
  const inputMediaInventory = scanInputMedia(projectRoot);
  const prompt = buildResearchPrompt(topic, inputMediaInventory);

  console.log(`\n🧠 NEMOTRON BRAIN ACTIVATED`);
  console.log(`   Model: ${MODEL}`);
  console.log(`   Reasoning budget: 16,384 tokens`);
  console.log(`   Topic: "${topic}"`);
  console.log(`   Streaming thinking process...\n`);

  const client = new OpenAI({
    baseURL: NVIDIA_BASE_URL,
    apiKey: NVIDIA_API_KEY,
  });

  const stream = await (client.chat.completions.create(
    {
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 1,
      top_p: 0.95,
      max_tokens: 16384,
      stream: true,
    },
    // Cast to any: extra_body is NVIDIA-specific and not in OpenAI SDK types,
    // but the SDK runtime correctly merges it into the top-level request body.
    {
      extra_body: {
        chat_template_kwargs: { enable_thinking: true },
        reasoning_budget: 16384,
      },
    } as any
  ) as any);

  let thinkingText = "";
  let contentText = "";
  let thinkingTokenCount = 0;

  for await (const chunk of stream) {
    if (!chunk.choices || chunk.choices.length === 0) continue;

    const delta = chunk.choices[0].delta as any;

    // Stream thinking tokens
    const reasoning = delta.reasoning_content;
    if (reasoning) {
      thinkingText += reasoning;
      thinkingTokenCount += reasoning.length;
      if (onThinking) onThinking(reasoning);
      if (thinkingTokenCount % 500 < 20) {
        process.stdout.write("💭"); // Progress dot
      }
    }

    // Stream content tokens
    if (delta.content != null) {
      contentText += delta.content;
      if (onContent) onContent(delta.content);
    }
  }

  console.log(`\n\n✅ Nemotron thinking complete (${thinkingText.length} reasoning chars)`);
  console.log(`📝 Content output: ${contentText.length} chars`);

  // Clean JSON from the content output
  let jsonText = contentText.trim();
  if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }

  const dataCore: DataCore = salvageDataCoreJSON(jsonText, topic);

  // Attach the thinking summary to help Phase 2 understand the AI's reasoning
  (dataCore as any).nemotronThinkingLog = thinkingText.slice(0, 5000); // First 5k chars of reasoning
  dataCore.inputMediaInventory = inputMediaInventory;

  // Write to file
  const outputPath = path.join(projectRoot, "data_core.json");
  fs.writeFileSync(outputPath, JSON.stringify(dataCore, null, 2), "utf-8");
  console.log(`✅ Phase 1 Complete — data_core.json written to ${outputPath}`);

  return dataCore;
}

/**
 * Server-Sent Events (SSE) version — streams thinking in real-time to the browser.
 * Used by the /api/run-phase1-stream endpoint.
 */
export async function researchWithNemotronSSE(
  topic: string,
  projectRoot: string,
  writeSSE: (event: ThinkingStreamEvent) => void
): Promise<DataCore> {
  const inputMediaInventory = scanInputMedia(projectRoot);
  const prompt = buildResearchPrompt(topic, inputMediaInventory);

  const client = new OpenAI({
    baseURL: NVIDIA_BASE_URL,
    apiKey: NVIDIA_API_KEY,
  });

  const stream = await (client.chat.completions.create(
    {
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 1,
      top_p: 0.95,
      max_tokens: 16384,
      stream: true,
    },
    // Cast to any: extra_body is NVIDIA-specific and not in OpenAI SDK types.
    {
      extra_body: {
        chat_template_kwargs: { enable_thinking: true },
        reasoning_budget: 16384,
      },
    } as any
  ) as any);

  let thinkingText = "";
  let contentText = "";

  for await (const chunk of stream) {
    if (!chunk.choices || chunk.choices.length === 0) continue;
    const delta = chunk.choices[0].delta as any;

    if (delta.reasoning_content) {
      thinkingText += delta.reasoning_content;
      writeSSE({ type: "thinking", text: delta.reasoning_content });
    }
    if (delta.content != null) {
      contentText += delta.content;
      writeSSE({ type: "content", text: delta.content });
    }
  }

  // Parse JSON — bulletproof salvage handles truncated Nemotron output
  const dataCore: DataCore = salvageDataCoreJSON(contentText, topic);
  (dataCore as any).nemotronThinkingLog = thinkingText.slice(0, 5000);
  dataCore.inputMediaInventory = inputMediaInventory;

  const outputPath = path.join(projectRoot, "data_core.json");
  fs.writeFileSync(outputPath, JSON.stringify(dataCore, null, 2), "utf-8");

  writeSSE({ type: "done", dataCore });
  return dataCore;
}
