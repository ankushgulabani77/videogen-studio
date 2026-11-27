import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PipelinePanel } from './components/PipelinePanel';
import { CapitalFlowsPanel } from './components/CapitalFlowsPanel';
import { AppState } from './types';

export default function App() {
  // Default to Dashboard so the user starts at the beginning of the flow
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [state, setState] = useState<AppState>({
    generationType: 'topic',
    topicInput: '',
    youtubeUrl: '',
    script: '',
    voiceEngine: 'elevenlabs',
    elevenLabsVoiceId: 'EXAVITQu4vr4xnSDxMaL', // Rachel Default
    videoStyle: 'pro-youtube',
    targetDuration: 60,
    mediaSources: {
      images: true,
      videos: true
    },
    customInformation: '',
    customAssets: [],
    editingStyle: 'pro-youtube',
    isGeneratingScript: false,
    isGeneratingVideo: false,
    videoFormat: 'youtube-long-16:9',
    pacing: 'cinematic-documentary',
    awaitingAssetScan: false,
  });

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  // The critical trigger function that bridges the Dashboard to the Pipeline
  const handleStartPipeline = () => {
    setActiveTab('pipeline');
  };

  return (
    <div className="flex h-screen w-screen bg-[#0a0f1a] items-center justify-center font-sans">
      <div className="flex flex-col w-full h-full bg-[#0a0f1a] overflow-hidden text-[#1c1c1c] select-none">
        
        {/* Top Window Bar */}
        <div className="h-8 flex items-center justify-between bg-[#111827] text-gray-300 px-3 border-b border-[#1f2937] flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
            <span className="text-xs font-semibold opacity-80 uppercase tracking-tight">VidSynth Pro // Workspace</span>
          </div>
          <div className="flex gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="h-10 flex items-center bg-[#1f2937] text-gray-300 px-2 gap-4 border-b border-[#374151] text-xs flex-shrink-0">
          <button className="px-3 py-1 hover:bg-[#374151] rounded">File</button>
          <button className="px-3 py-1 hover:bg-[#374151] rounded">Edit</button>
          <button className="px-3 py-1 hover:bg-[#374151] rounded">Tools</button>
          <button className="px-3 py-1 hover:bg-[#374151] rounded font-medium text-blue-400">Integrations</button>
          <div className="h-4 w-[1px] bg-[#4b5563] mx-1"></div>
          <div className="flex items-center gap-2 ml-auto bg-green-900/30 px-2 py-1 border border-green-800/50 rounded text-green-400">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>{state.voiceEngine === 'elevenlabs' ? 'ElevenLabs Engine Connected' : 'Standard TTS Active'}</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-1 overflow-hidden bg-[#0a0f1a]">
          {activeTab !== 'pipeline' && <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} state={state} />}
          
          <main className="flex-1 flex flex-col bg-[#0a0f1a] overflow-hidden">
            {activeTab === 'dashboard' && (
              <Dashboard 
                state={state} 
                updateState={updateState} 
                onStartPipeline={handleStartPipeline} 
              />
            )}
            
            {activeTab === 'pipeline' && (
              <PipelinePanel 
                state={state} 
                updateState={updateState} 
              />
            )}

            {activeTab === 'capital-flows' && (
              <CapitalFlowsPanel />
            )}

            {activeTab === 'settings' && (
              <div className="p-6 max-w-4xl mx-auto w-full">
                <h2 className="text-xl font-bold text-gray-800 tracking-tight mb-4">Settings & Integrations</h2>
                <div className="p-5 border border-[#e5e5e5] rounded-lg bg-[#fcfcfc]">
                  <p className="text-sm text-gray-600 mb-2">API Keys are configured via environment variables (.env).</p>
                  <p className="text-sm text-gray-600 mb-4">ElevenLabs Voice integration is currently running in production mode.</p>
                  <div className="flex flex-col gap-3 max-w-md">
                    <div className="flex items-center justify-between p-3 bg-white border border-[#e5e5e5] rounded shadow-sm">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-800">ElevenLabs API Key</span>
                        <span className="text-[10px] text-gray-400">sk-***********************</span>
                      </div>
                      <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold border border-gray-300">Edit</button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white border border-[#e5e5e5] rounded shadow-sm">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-800">Pexels API Key</span>
                        <span className="text-[10px] text-gray-400">***************************</span>
                      </div>
                      <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold border border-gray-300">Edit</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Footer */}
        <footer className="h-6 bg-[#0078d4] text-white flex items-center px-3 justify-between text-[10px] flex-shrink-0">
          <span>{activeTab === 'capital-flows' ? 'Capital Flows // Smart Money Forensics Active' : 'Ready // Waiting for Generation Command'}</span>
          <div className="flex gap-4 uppercase font-medium">
            <span>Enc: H.265</span>
            <span>{activeTab === 'capital-flows' ? 'Part B: 13F Pipeline' : `Audio: ${state.voiceEngine === 'elevenlabs' ? 'ElevenLabs v2 (Flash)' : 'Standard Fallback'}`}</span>
            <span>Layout: {state.videoFormat === 'youtube-long-16:9' ? '16:9 Landscape' : '9:16 Vertical'}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
