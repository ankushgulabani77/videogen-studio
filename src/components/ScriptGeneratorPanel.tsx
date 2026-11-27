import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles, RefreshCw, Send, Edit2, Check, X, Film, ChevronDown, ChevronUp, Zap,
} from "lucide-react";
import { SceneItem } from "../types";

interface ScriptGeneratorPanelProps {
  topicInput: string;
  targetDuration: number;
  editingStyle: string;
  videoFormat: string;
  onScriptReady: (scenes: SceneItem[], title: string) => void;
}

const SCENE_TYPE_COLORS: Record<string, string> = {
  hook: "bg-red-100 text-red-700 border-red-200",
  fact: "bg-blue-100 text-blue-700 border-blue-200",
  stat: "bg-purple-100 text-purple-700 border-purple-200",
  revelation: "bg-orange-100 text-orange-700 border-orange-200",
  cta: "bg-green-100 text-green-700 border-green-200",
  default: "bg-gray-100 text-gray-600 border-gray-200",
};

const BG_MODE_EMOJI: Record<string, string> = {
  "3d-torus": "🌀",
  "3d-orb": "🔮",
  "plasma-wave": "🌊",
  "particle-network": "✨",
};

export function ScriptGeneratorPanel({
  topicInput, targetDuration, editingStyle, videoFormat, onScriptReady,
}: ScriptGeneratorPanelProps) {
  const [topic, setTopic] = useState(topicInput);
  const [sceneCount, setSceneCount] = useState(20);
  const [style, setStyle] = useState(editingStyle || "pro-youtube");
  const [isGenerating, setIsGenerating] = useState(false);
  const [scenes, setScenes] = useState<SceneItem[]>([]);
  const [title, setTitle] = useState("");
  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Script-level chat
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "👋 I'm your Script Director. Once your script is generated, I can modify scenes, adjust the tone, add statistics, rewrite hooks, or restructure the entire script. Just describe what you want!" },
  ]);
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const generateScript = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setScenes([]);
    try {
      const res = await fetch("/api/generate-scene-script-nemotron", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, targetDuration, style, sceneCount, videoFormat }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setScenes(data.scenes);
      setTitle(data.title);
      setChatMessages((prev) => [
        ...prev,
        { role: "ai", text: `✅ Generated ${data.scenes.length} scenes for "${data.title}". Review each scene below — you can edit text inline, or ask me to restructure the whole script.` },
      ]);
    } catch (err: any) {
      setChatMessages((prev) => [...prev, { role: "ai", text: `❌ Error: ${err.message}` }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim() || isChatting || scenes.length === 0) return;
    const msg = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { role: "user", text: msg }]);
    setIsChatting(true);
    try {
      const res = await fetch("/api/chat-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenes, message: msg, title }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setScenes(data.scenes);
      setChatMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    } catch (err: any) {
      setChatMessages((prev) => [...prev, { role: "ai", text: `❌ Error: ${err.message}` }]);
    } finally {
      setIsChatting(false);
    }
  };

  const startInlineEdit = (scene: SceneItem) => {
    setEditingSceneId(scene.id);
    setEditText(scene.narrativeText);
  };

  const saveInlineEdit = (sceneId: string) => {
    setScenes((prev) => prev.map((s) => s.id === sceneId ? { ...s, narrativeText: editText } : s));
    setEditingSceneId(null);
  };

  const totalSeconds = scenes.reduce((acc, s) => acc + s.durationInFrames / 30, 0);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Config + Scene List */}
      <div className="flex flex-col w-full overflow-hidden">
        {/* Header Config */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-gray-800 text-base flex items-center gap-2">
                <Film size={18} className="text-blue-600" />
                Step 1 — Generate Scene Script
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">AI will write your full video script, scene by scene.</p>
            </div>
            {scenes.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{scenes.length} scenes · {totalSeconds.toFixed(0)}s total</span>
                <button
                  onClick={() => onScriptReady(scenes, title)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-sm transition-all"
                >
                  <Zap size={15} className="fill-current" />
                  Build Video Scene by Scene →
                </button>
              </div>
            )}
          </div>

          <div className="flex items-end gap-3 flex-wrap">
            <div className="flex-1 min-w-48">
              <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. How AI is changing healthcare in 2025"
                className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Scenes</label>
              <select
                value={sceneCount}
                onChange={(e) => setSceneCount(Number(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
              >
                {[10, 15, 20, 25, 30].map((n) => (
                  <option key={n} value={n}>{n} scenes ({((targetDuration / n)).toFixed(1)}s each)</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
              >
                <option value="pro-youtube">Pro YouTube</option>
                <option value="cinematic">Cinematic</option>
                <option value="documentary">Documentary</option>
                <option value="minimalist">Minimalist</option>
              </select>
            </div>
            <button
              onClick={generateScript}
              disabled={!topic.trim() || isGenerating}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow transition-all"
            >
              {isGenerating ? <RefreshCw size={15} className="animate-spin" /> : <Sparkles size={15} />}
              {isGenerating ? "Generating..." : "Generate Script"}
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Scene List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50">
            {isGenerating && (
              <div className="flex flex-col items-center justify-center h-48 gap-3">
                <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
                <p className="text-sm text-gray-600 font-medium">Nemotron is writing your {sceneCount}-scene script...</p>
                <p className="text-xs text-gray-400">This takes about 10–20 seconds</p>
              </div>
            )}

            {scenes.length === 0 && !isGenerating && (
              <div className="flex flex-col items-center justify-center h-48 gap-2 text-gray-400">
                <Film size={36} className="opacity-30" />
                <p className="text-sm">Click "Generate Script" to create your scenes.</p>
              </div>
            )}

            {scenes.map((scene) => {
              const isEditing = editingSceneId === scene.id;
              const isExpanded = expandedId === scene.id;
              const secDuration = (scene.durationInFrames / 30).toFixed(1);

              return (
                <div
                  key={scene.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-3 p-3">
                    {/* Scene number */}
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center flex-shrink-0 text-xs font-bold text-blue-700">
                      {scene.index + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Badges row */}
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${SCENE_TYPE_COLORS[scene.sceneType] || SCENE_TYPE_COLORS.default}`}>
                          {scene.sceneType}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {BG_MODE_EMOJI[scene.backgroundMode]} {scene.backgroundMode}
                        </span>
                        <span className="text-[10px] text-gray-400 ml-auto">{secDuration}s</span>
                      </div>

                      {/* Narrative text */}
                      {isEditing ? (
                        <div className="flex flex-col gap-2">
                          <textarea
                            autoFocus
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            rows={3}
                            className="w-full px-2 py-1.5 border border-blue-400 rounded text-xs text-gray-800 focus:outline-none resize-none"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveInlineEdit(scene.id)}
                              className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-semibold flex items-center gap-1"
                            >
                              <Check size={12} /> Save
                            </button>
                            <button
                              onClick={() => setEditingSceneId(null)}
                              className="px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs font-semibold flex items-center gap-1"
                            >
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className={`text-xs text-gray-700 leading-relaxed ${!isExpanded ? "line-clamp-2" : ""}`}>
                          {scene.narrativeText}
                        </p>
                      )}

                      {/* Visual cue (collapsible) */}
                      {isExpanded && scene.visualCue && (
                        <p className="text-[11px] text-gray-400 italic mt-1">🎬 {scene.visualCue}</p>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!isEditing && (
                        <button
                          onClick={() => startInlineEdit(scene)}
                          className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-700 transition-colors"
                          title="Edit narrative text"
                        >
                          <Edit2 size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : scene.id)}
                        className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-700 transition-colors"
                      >
                        {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </button>
                    </div>
                  </div>

                  {/* Color strip */}
                  {scene.accentColor && (
                    <div className="h-0.5" style={{ backgroundColor: scene.accentColor, opacity: 0.6 }} />
                  )}
                </div>
              );
            })}

            {scenes.length > 0 && (
              <div className="pt-2 pb-4 flex justify-center">
                <button
                  onClick={() => onScriptReady(scenes, title)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg transition-all"
                >
                  <Zap size={16} className="fill-current" />
                  Start Building Video Scene by Scene →
                </button>
              </div>
            )}
          </div>

          {/* Right: Chat Panel */}
          <div className="w-72 flex flex-col bg-white border-l border-gray-200 flex-shrink-0">
            <div className="p-3 border-b border-gray-100 bg-gray-50 flex-shrink-0">
              <h3 className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <Sparkles size={13} className="text-blue-600" /> Script Director AI
              </h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Chat to modify scenes, tone, or structure.</p>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-lg text-xs leading-relaxed max-w-[90%] ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white ml-auto rounded-br-none"
                      : "bg-white border border-gray-200 text-gray-800 mr-auto rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isChatting && (
                <div className="bg-blue-50 border border-blue-100 text-blue-600 p-2.5 rounded-lg text-xs flex items-center gap-2 animate-pulse">
                  <RefreshCw size={11} className="animate-spin" /> Rewriting script...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div className="p-2.5 border-t border-gray-200 bg-white flex-shrink-0">
              <form
                onSubmit={(e) => { e.preventDefault(); sendChatMessage(); }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={scenes.length > 0 ? "e.g. Make scene 1 more dramatic..." : "Generate a script first..."}
                  disabled={scenes.length === 0 || isChatting}
                  className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:border-blue-500 disabled:bg-gray-100 disabled:text-gray-400"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || scenes.length === 0 || isChatting}
                  className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded disabled:opacity-40 transition-colors"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
