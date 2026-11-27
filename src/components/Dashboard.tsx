import React from "react";
import { Link2, Sparkles, Youtube, Mic, Zap, Monitor, Smartphone } from "lucide-react";
import { AppState } from "../types";

interface DashboardProps {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  onStartPipeline?: () => void;
}

export function Dashboard({ state, updateState, onStartPipeline }: DashboardProps) {
  const handleStart = () => {
    updateState({ 
      shouldStartPipeline: true,
      activePhase: 1 
    });
    if (onStartPipeline) {
      onStartPipeline();
    }
  };

  return (
    <div className="p-6 flex flex-col gap-6 h-full max-w-4xl mx-auto w-full">
      <header className="mb-2">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">Source & Voice Configuration</h2>
        <p className="text-xs text-gray-500 mt-1">Provide a topic or YouTube URL, and select your vocal engine to begin production.</p>
      </header>

      <div className="grid grid-cols-2 gap-6">
        <button
          onClick={() => updateState({ generationType: "topic" })}
          className={`p-4 rounded-lg border text-left transition-all flex items-start gap-4 ${
            state.generationType === "topic"
              ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
              : "border-[#d1d1d1] bg-[#fcfcfc] hover:bg-white"
          }`}
        >
          <div className={`p-2 rounded ${state.generationType === 'topic' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
            <Sparkles size={16} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-gray-800">Generate from Topic</h3>
            <p className="text-[11px] text-gray-500 mt-1">Synthesize a new script from scratch based on a specific subject.</p>
          </div>
        </button>

        <button
          onClick={() => updateState({ generationType: "youtube" })}
          className={`p-4 rounded-lg border text-left transition-all flex items-start gap-4 ${
            state.generationType === "youtube"
              ? "border-blue-500 bg-blue-50/50 ring-1 ring-blue-500"
              : "border-[#d1d1d1] bg-[#fcfcfc] hover:bg-white"
          }`}
        >
          <div className={`p-2 rounded ${state.generationType === 'youtube' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
            <Youtube size={16} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-gray-800">Clone YouTube Video</h3>
            <p className="text-[11px] text-gray-500 mt-1">Extract and remix an existing video script into a fresh design.</p>
          </div>
        </button>
      </div>

      <section className="p-5 border border-[#e5e5e5] rounded-lg bg-[#fcfcfc]">
        {state.generationType === "topic" ? (
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-2">
              Content Topic / Focus
            </label>
            <textarea
              value={state.topicInput}
              onChange={(e) => updateState({ topicInput: e.target.value })}
              placeholder="e.g. How Artificial Intelligence is revolutionizing renewable energy..."
              className="w-full px-3 py-2 border border-[#d1d1d1] rounded bg-white text-sm focus:outline-none focus:border-blue-500 resize-none h-20 text-gray-800"
            />
          </div>
        ) : (
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
              <Link2 size={12} />
              YouTube URL Reference
            </label>
            <input
              type="text"
              value={state.youtubeUrl}
              onChange={(e) => updateState({ youtubeUrl: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3 py-2 border border-[#d1d1d1] rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
            />
          </div>
        )}

        {/* ── Video Format Toggle ─────────────────────────────────────── */}
        <div className="mt-6 pt-4 border-t border-[#e5e5e5]">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
            <Monitor size={14} className="text-blue-600" />
            YouTube Video Format
          </label>
          <div className="grid grid-cols-2 gap-4 mt-2">
            {/* 16:9 Landscape */}
            <button
              id="video-format-16-9"
              onClick={() => updateState({ videoFormat: 'youtube-long-16:9' })}
              className={`p-3 rounded border text-left transition-all flex items-center gap-3 ${
                state.videoFormat === 'youtube-long-16:9'
                  ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500 text-blue-900'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Monitor
                size={20}
                className={state.videoFormat === 'youtube-long-16:9' ? 'text-blue-600 flex-shrink-0' : 'text-gray-400 flex-shrink-0'}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">Long-Form Video</div>
                <div className="text-[10px] text-gray-500 mt-0.5">YouTube Widescreen · 16:9</div>
              </div>
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${state.videoFormat === 'youtube-long-16:9' ? 'bg-blue-600' : 'bg-gray-300'}`} />
            </button>

            {/* 9:16 Vertical */}
            <button
              id="video-format-9-16"
              onClick={() => updateState({ videoFormat: 'youtube-short-9:16' })}
              className={`p-3 rounded border text-left transition-all flex items-center gap-3 ${
                state.videoFormat === 'youtube-short-9:16'
                  ? 'border-purple-500 bg-purple-50/60 ring-1 ring-purple-500 text-purple-900'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <Smartphone
                size={20}
                className={state.videoFormat === 'youtube-short-9:16' ? 'text-purple-600 flex-shrink-0' : 'text-gray-400 flex-shrink-0'}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">YouTube Short</div>
                <div className="text-[10px] text-gray-500 mt-0.5">Viral Retention · 9:16</div>
              </div>
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${state.videoFormat === 'youtube-short-9:16' ? 'bg-purple-600' : 'bg-gray-300'}`} />
            </button>
          </div>
        </div>

        {/* ── Content Pacing ─────────────────────────────────────── */}
        <div className="mt-6 pt-4 border-t border-[#e5e5e5]">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
            <Zap size={14} className="text-blue-600" />
            Algorithmic Pacing
          </label>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <button
              onClick={() => updateState({ pacing: 'hyper-fast-tiktok' })}
              className={`p-3 rounded border text-left transition-all flex items-center gap-3 ${
                state.pacing === 'hyper-fast-tiktok'
                  ? 'border-red-500 bg-red-50/60 ring-1 ring-red-500 text-red-900'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">Hyper-Fast (Retention)</div>
                <div className="text-[10px] text-gray-500 mt-0.5">1.5s - 3s cuts. High adrenaline.</div>
              </div>
            </button>
            <button
              onClick={() => updateState({ pacing: 'cinematic-documentary' })}
              className={`p-3 rounded border text-left transition-all flex items-center gap-3 ${
                state.pacing === 'cinematic-documentary'
                  ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500 text-blue-900'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">Cinematic Documentary</div>
                <div className="text-[10px] text-gray-500 mt-0.5">3s - 6s cuts. Story-driven.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Voice Synthesis Engine Selection */}
        <div className="mt-6 pt-4 border-t border-[#e5e5e5]">
          <label className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
            <Mic size={14} className="text-blue-600" />
            Voice Synthesis Engine
          </label>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <button
              onClick={() => updateState({ voiceEngine: 'elevenlabs' })}
              className={`p-3 rounded border text-left transition-all ${
                state.voiceEngine === 'elevenlabs'
                  ? 'border-blue-500 bg-blue-50/60 font-medium text-blue-900 ring-1 ring-blue-500'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">ElevenLabs Engine</span>
                <span className={`w-2 h-2 rounded-full ${state.voiceEngine === 'elevenlabs' ? 'bg-blue-600' : 'bg-gray-300'}`} />
              </div>
              <p className="text-[10px] text-gray-500 mt-1">High-fidelity neural voice generation</p>
            </button>
            <button
              onClick={() => updateState({ voiceEngine: 'standard' })}
              className={`p-3 rounded border text-left transition-all ${
                state.voiceEngine === 'standard'
                  ? 'border-blue-500 bg-blue-50/60 font-medium text-blue-900 ring-1 ring-blue-500'
                  : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Standard Web TTS</span>
                <span className={`w-2 h-2 rounded-full ${state.voiceEngine === 'standard' ? 'bg-blue-600' : 'bg-gray-300'}`} />
              </div>
              <p className="text-[10px] text-gray-500 mt-1">Basic browser-native fallback synthesis</p>
            </button>
          </div>

          {state.voiceEngine === 'elevenlabs' && (
            <div className="mt-4">
              <label className="text-[10px] font-bold text-gray-500 uppercase block mb-2">
                ElevenLabs Profile Selection
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Rachel', desc: 'American, Calm' },
                  { id: '29vD33N1CtxCmqQRPOHJ', name: 'Drew', desc: 'American, News' },
                  { id: '2EiwWnXFnvU5JabPnv8n', name: 'Clyde', desc: 'British, Documentary' }
                ].map((voice) => (
                  <button
                    key={voice.id}
                    onClick={() => updateState({ elevenLabsVoiceId: voice.id })}
                    className={`p-2.5 rounded border text-left transition-all ${
                      state.elevenLabsVoiceId === voice.id
                        ? 'border-blue-500 bg-blue-50 text-blue-900 font-semibold ring-1 ring-blue-500'
                        : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="text-xs">{voice.name}</div>
                    <div className="text-[10px] text-gray-400 font-normal mt-0.5">{voice.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-[#e5e5e5]">
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-2">
              Target Duration (Seconds)
            </label>
            <input
              type="number"
              min="15"
              max="600"
              value={state.targetDuration}
              onChange={(e) => updateState({ targetDuration: parseInt(e.target.value) || 60 })}
              className="w-full px-3 py-2 border border-[#d1d1d1] rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-2">
              Editing Style
            </label>
            <select
              value={state.editingStyle}
              onChange={(e) => updateState({ editingStyle: e.target.value })}
              className="w-full px-3 py-2 border border-[#d1d1d1] rounded bg-white text-sm focus:outline-none focus:border-blue-500 text-gray-800"
            >
              <option value="minimalist">Minimalist</option>
              <option value="pro-youtube">Pro YouTube Edits</option>
              <option value="cinematic">Cinematic</option>
              <option value="documentary">Documentary</option>
            </select>
          </div>
        </div>

        <div className="mt-6 border-t border-[#e5e5e5] pt-4 flex justify-between items-center">
          <div className="text-[11px] text-gray-500">
            * Instantly boots the unified research, script, and render pipeline.
          </div>
          <button
            onClick={handleStart}
            disabled={state.generationType === 'topic' ? !state.topicInput : !state.youtubeUrl}
            className="px-5 py-2.5 bg-[#0078d4] text-white rounded text-sm font-semibold hover:bg-[#0068b8] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-md"
          >
            <Zap size={16} className="fill-current" />
            Start Production Pipeline
          </button>
        </div>
      </section>
    </div>
  );
}
