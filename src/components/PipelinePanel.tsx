/**
 * PipelinePanel.tsx
 *
 * Simplified 3-step pipeline (+ Stitch):
 *   Step 1 → ScriptGeneratorPanel  (Nemotron writes scene-by-scene script)
 *   Step 2 → Asset Fetch notice    (user drops assets into input_media/)
 *   Step 3 → RemotionBuilderPanel  (Auto or Manual — Nemotron builds Remotion code)
 *
 * Session state is persisted to localStorage so refresh/back never loses work.
 */

import React, { useState, useEffect } from "react";
import {
  Film, Code2, FolderOpen, Layers, ArrowLeft, CheckCircle2, ChevronRight
} from "lucide-react";
import { AppState, SceneItem } from "../types";
import { ScriptGeneratorPanel } from "./ScriptGeneratorPanel";
import { RemotionBuilderPanel } from "./RemotionBuilderPanel";

interface PipelinePanelProps {
  state?: AppState;
  updateState?: (updates: Partial<AppState>) => void;
}

type StudioStep = "script" | "assets" | "remotion";

const SESSION_KEY = "vgs_pipeline_session";

function makeProjectId(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "project";
}

function saveSession(data: any) {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(data)); } catch {}
}

function loadSession(): any {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// ── Step Indicator ─────────────────────────────────────────────────────────────
function StepIndicator({ step }: { step: StudioStep }) {
  const steps: { key: StudioStep; label: string; icon: React.ReactNode; num: number }[] = [
    { key: "script", label: "Script", icon: <Film size={11} />, num: 1 },
    { key: "assets", label: "Assets", icon: <FolderOpen size={11} />, num: 2 },
    { key: "remotion", label: "Remotion Builder", icon: <Code2 size={11} />, num: 3 },
  ];
  const active = steps.findIndex((s) => s.key === step);

  return (
    <div className="flex items-center gap-0 bg-[#111827] border-b border-[#1f2937] px-6 py-2.5 flex-shrink-0">
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < active
                  ? "bg-green-600 text-white"
                  : i === active
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-500"
              }`}
            >
              {i < active ? <CheckCircle2 size={13} /> : s.num}
            </div>
            <span
              className={`text-xs font-semibold tracking-wide ${
                i === active ? "text-blue-400" : i < active ? "text-green-500" : "text-gray-600"
              }`}
            >
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-px mx-3 transition-colors ${i < active ? "bg-green-600/50" : "bg-gray-800"}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// STEP 2: Assets Guide
// ═════════════════════════════════════════════════════════════════════════════
function AssetsStep({
  projectId,
  onNext,
  onBack,
}: {
  projectId: string;
  onNext: () => void;
  onBack: () => void;
}) {
  const [assetCount, setAssetCount] = useState(0);
  const assetPath = `video-projects\\${projectId}\\input_media\\`;

  useEffect(() => {
    fetch(`/api/list-assets?projectId=${encodeURIComponent(projectId)}`)
      .then(r => r.json())
      .then(d => setAssetCount((d.assets || []).length))
      .catch(() => {});
  }, [projectId]);

  return (
    <div className="flex flex-col h-full bg-[#0a0f1a] text-gray-200 overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-3 border-b border-[#1f2937] bg-[#111827] flex-shrink-0">
        <FolderOpen size={18} className="text-yellow-400" />
        <div>
          <p className="text-xs font-bold text-gray-100 uppercase tracking-widest">Step 2 — Add Your Assets</p>
          <p className="text-[10px] text-gray-500">Drop images & videos into the folder below, then continue</p>
        </div>
        <button onClick={onBack} className="ml-auto text-xs text-gray-500 hover:text-gray-300">← Back</button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
        <div className="w-full max-w-lg bg-[#111827] border border-[#1f2937] rounded-2xl p-6 space-y-5">

          <div className="text-center">
            <FolderOpen size={36} className="text-yellow-400 mx-auto mb-2" />
            <h3 className="text-base font-bold text-gray-100">Drop your assets here</h3>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP, MP4, MOV, WEBM — anything relevant to your topic</p>
          </div>

          <div className="bg-[#0a0f1a] border border-[#374151] rounded-xl p-4 font-mono">
            <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-1">Folder Path</p>
            <p className="text-xs text-green-400 break-all select-all">{assetPath}</p>
          </div>

          <div className="flex items-center gap-2 p-3 bg-[#0a0f1a] rounded-xl border border-[#1f2937]">
            <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${assetCount > 0 ? "bg-green-400" : "bg-yellow-400"}`} />
            <p className="text-xs text-gray-300">
              {assetCount > 0
                ? <><span className="text-green-400 font-bold">{assetCount} assets</span> detected — ready to continue</>
                : "No assets detected yet — drop files into the folder above"
              }
            </p>
            <button
              onClick={() => {
                fetch(`/api/list-assets?projectId=${encodeURIComponent(projectId)}`)
                  .then(r => r.json())
                  .then(d => setAssetCount((d.assets || []).length))
                  .catch(() => {});
              }}
              className="ml-auto text-[10px] text-gray-500 hover:text-blue-400 transition-colors"
            >
              Refresh
            </button>
          </div>

          <div className="bg-blue-900/20 border border-blue-500/20 rounded-xl p-3 text-[11px] text-blue-300 space-y-1.5">
            <p className="font-semibold text-blue-200">💡 Tips for best results:</p>
            <p>• Use 8–12 high-res images related to your topic</p>
            <p>• Pixel-style dark backgrounds work best (OLED black)</p>
            <p>• Name files descriptively: <span className="font-mono">chip_closeup.png</span>, <span className="font-mono">benchmark_chart.png</span></p>
            <p>• You can also continue with zero assets (SVG-only mode)</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl font-bold text-sm transition-all"
          >
            Continue to Remotion Builder <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═════════════════════════════════════════════════════════════════════════════
export function PipelinePanel({ state, updateState }: PipelinePanelProps) {
  const saved = loadSession();

  const [studioStep, setStudioStep] = useState<StudioStep>(saved?.studioStep || "script");
  const [studioScenes, setStudioScenes] = useState<SceneItem[]>(saved?.studioScenes || []);
  const [studioTitle, setStudioTitle] = useState<string>(saved?.studioTitle || "");
  const [dataCore, setDataCore] = useState<any>(saved?.dataCore || state?.dataCore || null);

  const projectId = makeProjectId(state?.topicInput || studioTitle || "video");
  const topic = state?.topicInput || studioTitle || "My Video";

  // Persist session on every state change
  useEffect(() => {
    saveSession({ studioStep, studioScenes, studioTitle, dataCore });
  }, [studioStep, studioScenes, studioTitle, dataCore]);

  const handleScriptReady = (scenes: SceneItem[], title: string) => {
    setStudioScenes(scenes);
    setStudioTitle(title);
    // Build a minimal dataCore from scenes for RemotionBuilderPanel
    const dc = {
      topic: title,
      generatedAt: new Date().toISOString(),
      research: {
        hooks: scenes.filter(s => s.sceneType === "hook").map(s => s.narrativeText),
        keyFacts: scenes.filter(s => s.sceneType !== "hook" && s.sceneType !== "cta").map(s => s.narrativeText),
        statistics: [],
        callToActions: scenes.filter(s => s.sceneType === "cta").map(s => s.narrativeText),
      },
    };
    setDataCore(dc);
    updateState?.({ dataCore: dc });
    setStudioStep("assets");
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#0a0f1a]">
      {/* Step indicator */}
      <StepIndicator step={studioStep} />

      {/* Step content */}
      <div className="flex-1 overflow-hidden">
        {studioStep === "script" && (
          <ScriptGeneratorPanel
            topicInput={state?.topicInput || ""}
            targetDuration={state?.targetDuration || 60}
            editingStyle={state?.editingStyle || "pro-youtube"}
            videoFormat={state?.videoFormat || "youtube-long-16:9"}
            onScriptReady={handleScriptReady}
          />
        )}

        {studioStep === "assets" && (
          <AssetsStep
            projectId={projectId}
            onNext={() => setStudioStep("remotion")}
            onBack={() => setStudioStep("script")}
          />
        )}

        {studioStep === "remotion" && (
          <RemotionBuilderPanel
            projectId={projectId}
            topic={topic}
            dataCore={dataCore || state?.dataCore}
            onBack={() => setStudioStep("assets")}
          />
        )}
      </div>

      {/* Session banner at bottom */}
      {saved?.studioStep && (
        <div className="flex items-center gap-2 px-4 py-1.5 bg-[#111827] border-t border-[#1f2937] flex-shrink-0">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          <span className="text-[10px] text-gray-500">Session saved — data persists across refreshes</span>
          <button
            onClick={() => {
              localStorage.removeItem(SESSION_KEY);
              setStudioStep("script");
              setStudioScenes([]);
              setStudioTitle("");
              setDataCore(null);
            }}
            className="ml-auto text-[10px] text-gray-600 hover:text-red-400 transition-colors"
          >
            Clear Session
          </button>
        </div>
      )}
    </div>
  );
}
