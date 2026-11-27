/**
 * RemotionBuilderPanel.tsx
 *
 * Step 3 of the new pipeline.
 * Two modes:
 *   AUTO   — Nemotron auto-generates Remotion composition from script + assets
 *   MANUAL — User pastes external prompt; assets+script injected; Nemotron builds
 *
 * Persists state to localStorage so refreshes don't lose data.
 */
import React, { useState, useRef, useEffect } from "react";
import {
  Code2, Wand2, ClipboardPaste, FolderOpen, CheckCircle2,
  AlertCircle, Loader2, Terminal, ExternalLink, ChevronRight,
  RefreshCw, FileCode2, Layers,
} from "lucide-react";

interface Asset {
  filename: string;
  type: "image" | "video";
}

interface RemotionBuilderPanelProps {
  projectId: string;
  topic: string;
  dataCore: any; // DataCore from Phase 1
  onBack?: () => void;
}

type Mode = "auto" | "manual";
type Status = "idle" | "building" | "done" | "error";

const STORAGE_KEY = "vgs_remotion_builder_state";

function loadSaved(projectId: string) {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}_${projectId}`);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveToDisk(projectId: string, data: any) {
  try {
    localStorage.setItem(`${STORAGE_KEY}_${projectId}`, JSON.stringify(data));
  } catch {}
}

export function RemotionBuilderPanel({ projectId, topic, dataCore, onBack }: RemotionBuilderPanelProps) {
  const saved = loadSaved(projectId);

  const [mode, setMode] = useState<Mode>(saved?.mode || "manual");
  const [manualPrompt, setManualPrompt] = useState<string>(saved?.manualPrompt || "");
  const [status, setStatus] = useState<Status>(saved?.status === "done" ? "done" : "idle");
  const [logs, setLogs] = useState<string[]>(saved?.logs || []);
  const [result, setResult] = useState<{ compositionId: string; filesWritten: string[] } | null>(saved?.result || null);
  const [assets, setAssets] = useState<Asset[]>(saved?.assets || []);
  const [error, setError] = useState<string>("");
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Save state on any change
  useEffect(() => {
    saveToDisk(projectId, { mode, manualPrompt, status, logs, result, assets });
  }, [mode, manualPrompt, status, logs, result, assets]);

  // Fetch asset inventory on mount
  useEffect(() => {
    fetch(`/api/list-assets?projectId=${encodeURIComponent(projectId)}`)
      .then(r => r.json())
      .then(d => { if (d.assets) setAssets(d.assets); })
      .catch(() => {});
  }, [projectId]);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleBuild = async () => {
    if (mode === "manual" && !manualPrompt.trim()) {
      setError("Please paste your architectural prompt first.");
      return;
    }

    setStatus("building");
    setLogs([]);
    setError("");
    setResult(null);
    addLog(`🚀 Starting ${mode === "manual" ? "Manual" : "Auto"} build for "${topic}"...`);

    try {
      const res = await fetch("/api/build-remotion-composition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          dataCore,
          mode,
          manualPrompt: mode === "manual" ? manualPrompt : undefined,
        }),
      });

      if (!res.body) throw new Error("No streaming response");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const text = line.slice(6).trim();
            if (!text) continue;
            try {
              const event = JSON.parse(text);
              if (event.type === "log") addLog(event.message);
              if (event.type === "done") {
                if (event.error) {
                  setError(event.error);
                  setStatus("error");
                } else {
                  setResult({ compositionId: event.compositionId, filesWritten: event.filesWritten });
                  setStatus("done");
                  addLog(`🎉 Done! Composition: ${event.compositionId}`);
                }
              }
            } catch {}
          }
        }
      }
    } catch (err: any) {
      setError(err.message);
      setStatus("error");
      addLog(`❌ Error: ${err.message}`);
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setLogs([]);
    setError("");
    setResult(null);
    localStorage.removeItem(`${STORAGE_KEY}_${projectId}`);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0f1a] text-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-[#1f2937] bg-[#111827] flex-shrink-0">
        <Code2 size={18} className="text-blue-400" />
        <div>
          <p className="text-xs font-bold text-gray-100 uppercase tracking-widest">Step 3 — Remotion Builder</p>
          <p className="text-[10px] text-gray-500">Generates Remotion TypeScript composition from your script + assets</p>
        </div>
        {onBack && (
          <button onClick={onBack} className="ml-auto text-xs text-gray-500 hover:text-gray-300 transition-colors">
            ← Back
          </button>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Config panel */}
        <div className="w-72 flex-shrink-0 border-r border-[#1f2937] p-4 flex flex-col gap-4 overflow-y-auto">
          
          {/* Project info */}
          <div className="bg-[#111827] rounded-lg p-3 border border-[#1f2937]">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Project</p>
            <p className="text-xs font-semibold text-blue-300 truncate">{topic}</p>
            <p className="text-[10px] text-gray-600 font-mono mt-0.5">{projectId}</p>
          </div>

          {/* Assets */}
          <div className="bg-[#111827] rounded-lg p-3 border border-[#1f2937]">
            <div className="flex items-center gap-2 mb-2">
              <FolderOpen size={12} className="text-yellow-400" />
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                Assets ({assets.length})
              </p>
            </div>
            {assets.length === 0 ? (
              <p className="text-[10px] text-gray-600 italic">No assets in input_media/ yet.<br />Drop images/videos there first.</p>
            ) : (
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {assets.map(a => (
                  <div key={a.filename} className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.type === "video" ? "bg-purple-400" : "bg-green-400"}`} />
                    <span className="text-[10px] text-gray-400 font-mono truncate">{a.filename}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Script summary */}
          {dataCore?.research && (
            <div className="bg-[#111827] rounded-lg p-3 border border-[#1f2937]">
              <div className="flex items-center gap-2 mb-2">
                <FileCode2 size={12} className="text-cyan-400" />
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Script Data</p>
              </div>
              <p className="text-[10px] text-gray-500">
                {(dataCore.research.keyFacts || []).length} facts<br />
                {(dataCore.research.hooks || []).length} hooks<br />
                {(dataCore.research.statistics || []).length} statistics
              </p>
            </div>
          )}

          {/* Mode selector */}
          <div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 font-semibold">Build Mode</p>
            <div className="space-y-2">
              <button
                onClick={() => setMode("manual")}
                className={`w-full flex items-center gap-2 p-3 rounded-lg border text-left transition-all ${
                  mode === "manual"
                    ? "border-blue-500 bg-blue-500/10 text-blue-300"
                    : "border-[#1f2937] bg-[#111827] text-gray-400 hover:border-gray-600"
                }`}
              >
                <ClipboardPaste size={14} />
                <div>
                  <p className="text-xs font-semibold">Manual</p>
                  <p className="text-[9px] opacity-70">Paste your external prompt</p>
                </div>
                {mode === "manual" && <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full" />}
              </button>
              <button
                onClick={() => setMode("auto")}
                className={`w-full flex items-center gap-2 p-3 rounded-lg border text-left transition-all ${
                  mode === "auto"
                    ? "border-purple-500 bg-purple-500/10 text-purple-300"
                    : "border-[#1f2937] bg-[#111827] text-gray-400 hover:border-gray-600"
                }`}
              >
                <Wand2 size={14} />
                <div>
                  <p className="text-xs font-semibold">Auto</p>
                  <p className="text-[9px] opacity-70">Nemotron generates pattern</p>
                </div>
                {mode === "auto" && <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full" />}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* DONE state */}
          {status === "done" && result && (
            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="flex items-center gap-3 p-4 bg-green-900/20 border border-green-500/30 rounded-xl">
                <CheckCircle2 size={22} className="text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold text-green-300">Composition Built Successfully!</p>
                  <p className="text-xs text-green-500 font-mono mt-0.5">{result.compositionId}</p>
                </div>
                <button
                  onClick={handleReset}
                  className="ml-auto text-[10px] text-gray-500 hover:text-gray-300 flex items-center gap-1"
                >
                  <RefreshCw size={10} /> New Build
                </button>
              </div>

              <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3 font-semibold">Files Written</p>
                <div className="space-y-1.5">
                  {result.filesWritten.map(f => (
                    <div key={f} className="flex items-center gap-2">
                      <CheckCircle2 size={10} className="text-green-500 flex-shrink-0" />
                      <span className="text-[11px] text-gray-300 font-mono">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#111827] border border-blue-500/20 rounded-xl p-4">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3 font-semibold">Next Steps</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">1</span>
                    Open terminal → run <code className="bg-[#0a0f1a] px-1.5 py-0.5 rounded font-mono text-blue-300 text-[10px]">npm run studio-iphone18</code>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">2</span>
                    Open <a href="http://localhost:3000" target="_blank" rel="noreferrer" className="text-blue-400 underline">localhost:3000</a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">3</span>
                    Select <span className="font-mono text-purple-300 text-[10px] bg-[#0a0f1a] px-1.5 py-0.5 rounded">{result.compositionId}</span> from sidebar
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">4</span>
                    Scrub preview → fix any issues → render
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BUILDING / IDLE state */}
          {status !== "done" && (
            <div className="flex flex-col h-full p-4 gap-4">
              
              {/* Manual prompt textarea */}
              {mode === "manual" && status !== "building" && (
                <div className="flex flex-col gap-2 flex-1">
                  <div className="flex items-center gap-2">
                    <ClipboardPaste size={13} className="text-blue-400" />
                    <p className="text-xs font-semibold text-gray-300">Paste Your Architectural Prompt</p>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    Generate your prompt in Nemotron 3 / ChatGPT / Claude externally.
                    Paste it here — your <span className="text-green-400 font-semibold">{assets.length} assets</span> and script beats will be <span className="text-blue-400">automatically injected</span>.
                  </p>
                  <textarea
                    className="flex-1 min-h-[280px] bg-[#0a0f1a] border border-[#1f2937] rounded-lg p-3 text-xs text-gray-200 font-mono resize-none focus:outline-none focus:border-blue-500 transition-colors placeholder:text-gray-700"
                    placeholder={`Paste your full prompt here...\n\nExample structure:\n───────────────────────\n🎬 PROJECT: RTX_5090_LEAKS_2D_MASTER\nStack: Remotion v4 + TypeScript\nDuration: 60s @ 60fps\n\n[BEAT 1 - HOOK 0-90f]\n...\n[BEAT 2 - SILICON 90-300f]\n...`}
                    value={manualPrompt}
                    onChange={e => setManualPrompt(e.target.value)}
                  />
                </div>
              )}

              {/* Auto mode info */}
              {mode === "auto" && status !== "building" && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-4">
                  <Wand2 size={40} className="text-purple-400 opacity-70" />
                  <div>
                    <p className="text-sm font-bold text-gray-200">Auto Build Mode</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-xs">
                      Nemotron will analyze your <span className="text-green-400">{assets.length} assets</span> and script, then generate a Remotion composition automatically using the iPhone18 architecture as a template.
                    </p>
                    <p className="text-[10px] text-yellow-600 mt-3">
                      ⚠️ Auto mode produces a standard template pattern. Manual mode with a custom prompt always produces better results.
                    </p>
                  </div>
                </div>
              )}

              {/* Build logs */}
              {status === "building" && (
                <div className="flex-1 bg-[#050a10] rounded-xl border border-[#1f2937] overflow-hidden flex flex-col">
                  <div className="flex items-center gap-2 px-3 py-2 border-b border-[#1f2937] bg-[#0a0f1a]">
                    <Terminal size={12} className="text-green-400" />
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Build Log</p>
                    <Loader2 size={10} className="ml-auto text-blue-400 animate-spin" />
                  </div>
                  <div className="flex-1 overflow-y-auto p-3 space-y-1 font-mono">
                    {logs.map((log, i) => (
                      <p key={i} className="text-[11px] text-green-300 leading-relaxed">{log}</p>
                    ))}
                    <div ref={logsEndRef} />
                  </div>
                </div>
              )}

              {/* Error */}
              {error && status === "error" && (
                <div className="flex items-start gap-2 p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                  <AlertCircle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-red-300">Build Failed</p>
                    <p className="text-[11px] text-red-400 mt-0.5 font-mono">{error}</p>
                    <button onClick={handleReset} className="text-[10px] text-gray-400 hover:text-gray-200 mt-2 underline">
                      Reset and try again
                    </button>
                  </div>
                </div>
              )}

              {/* Action button */}
              {status !== "building" && (
                <button
                  onClick={handleBuild}
                  disabled={mode === "manual" && !manualPrompt.trim()}
                  className={`flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-sm transition-all ${
                    mode === "auto"
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white"
                      : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white"
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  {mode === "auto" ? <Wand2 size={16} /> : <Code2 size={16} />}
                  {status === "error" ? "Retry Build" : mode === "auto" ? "Auto-Generate Composition" : "Build from My Prompt"}
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
