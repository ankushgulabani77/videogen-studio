/**
 * ============================================================
 *  nemotron-script.ts  — Nemotron-powered Script Generator
 *  Replaces step1-script.ts (Gemini). Uses same NVIDIA API
 *  client already wired in nemotron-brain.ts.
 * ============================================================
 */

import OpenAI from "openai";
import { SceneItem } from "../types";

const NVIDIA_BASE_URL = "https://integrate.api.nvidia.com/v1";
const NVIDIA_API_KEY =
  process.env.NVIDIA_API_KEY ||
  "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";
const MODEL = "nvidia/nemotron-3-super-120b-a12b";

export interface ScriptOutput {
  title: string;
  scenes: SceneItem[];
}

export async function generateScriptWithNemotron(
  topic: string,
  targetDuration: number,
  style: string,
  sceneCount: number,
  videoFormat: string
): Promise<ScriptOutput> {
  const isShort = videoFormat === "youtube-short-9:16";
  const fps = 30;
  const totalFrames = targetDuration * fps;
  const framesPerScene = Math.floor(totalFrames / sceneCount);

  const prompt = `You are an elite YouTube scriptwriter. Generate a ${sceneCount}-scene script for a viral YouTube ${isShort ? "Short (9:16)" : "video (16:9)"} about:

TOPIC: "${topic}"
TARGET DURATION: ${targetDuration} seconds (${totalFrames} frames at 30fps)
STYLE: ${style}
SCENE COUNT: ${sceneCount}

YouTube Algorithm Rules:
- First scene MUST hook in under 3 seconds with a shocking stat or question
- Use pattern interrupts every 10-15 seconds
- Emotional arcs: Shock → Curiosity → Revelation → Action
- Last scene = strong CTA (Save, Like, Subscribe)
- Short sentences. High energy. No filler.

Return ONLY valid JSON (no markdown, no code blocks):
{
  "title": "Clickbait-optimized YouTube title",
  "scenes": [
    {
      "id": "scene-1",
      "narrativeText": "The spoken voiceover text (15-40 words)",
      "visualCue": "What should appear on screen",
      "sceneType": "hook | fact | stat | revelation | cta | default",
      "layoutType": "FullScreenPan | SplitScreen | PictureInPicture | TextOnly",
      "mediaType": "image | video | none",
      "assetQuery": "Pexels search query if media needed",
      "accentColor": "#hex color for this scene",
      "ambientIntensity": 0.7,
      "durationInFrames": ${framesPerScene},
      "emphasizedWords": ["key", "words"],
      "overlayEffect": "glitch | flash | particles | none",
      "cameraShake": false,
      "transitionIn": "cut | fade | zoom-in | slide-left"
    }
  ]
}

Make every fact SHOCKING and SPECIFIC. Real numbers. Real stakes.`;

  const client = new OpenAI({ baseURL: NVIDIA_BASE_URL, apiKey: NVIDIA_API_KEY });

  let fullContent = "";

  try {
    const stream = await (client.chat.completions.create(
      {
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        top_p: 0.95,
        max_tokens: 8192,
        stream: true,
      },
      { extra_body: { chat_template_kwargs: { enable_thinking: false } } } as any
    ) as any);

    for await (const chunk of stream) {
      if (!chunk.choices?.length) continue;
      const delta = chunk.choices[0].delta as any;
      if (delta.content) fullContent += delta.content;
    }
  } catch (err: any) {
    throw new Error(`Nemotron script generation failed: ${err.message}`);
  }

  // Clean JSON
  let jsonText = fullContent.trim();
  if (jsonText.startsWith("```")) {
    jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
  }

  try {
    const parsed = JSON.parse(jsonText);
    return {
      title: parsed.title || topic,
      scenes: (parsed.scenes || []).map((s: any, i: number) => ({
        ...s,
        id: s.id || `scene-${i + 1}`,
        narrativeText: s.narrativeText || "",
        sceneType: s.sceneType || "default",
        durationInFrames: s.durationInFrames || framesPerScene,
        backgroundMode: "plasma-wave",
        assetSource: "pexels",
        assetUrl: null,
      })),
    };
  } catch {
    // Fallback: extract scenes with regex
    const sceneMatches = [...fullContent.matchAll(/\{[^{}]*"narrativeText"[^{}]*\}/gs)];
    const fallbackScenes: SceneItem[] = sceneMatches.slice(0, sceneCount).map((m, i) => {
      try {
        const s = JSON.parse(m[0]);
        return {
          id: `scene-${i + 1}`,
          index: i,
          narrativeText: s.narrativeText || `${topic} — fact ${i + 1}`,
          sceneType: i === 0 ? "hook" : i === sceneCount - 1 ? "cta" : "fact",
          durationInFrames: framesPerScene,
          backgroundMode: "plasma-wave",
          assetSource: "pexels",
          assetUrl: null,
          accentColor: "#00D4FF",
          ambientIntensity: 0.7,
          transitionIn: "fade",
          status: "pending",
        };
      } catch {
        return {
          id: `scene-${i + 1}`,
          index: i,
          narrativeText: `${topic} — point ${i + 1}`,
          sceneType: "default",
          durationInFrames: framesPerScene,
          backgroundMode: "plasma-wave",
          assetSource: "pexels",
          assetUrl: null,
          accentColor: "#00D4FF",
          ambientIntensity: 0.7,
          transitionIn: "fade",
          status: "pending",
        };
      }
    });

    return { title: topic, scenes: fallbackScenes };
  }
}
