import { Settings, LayoutDashboard, Zap, TrendingUp } from "lucide-react";
import { AppState } from "../types";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  state: AppState;
}

export function Sidebar({ activeTab, setActiveTab, state }: SidebarProps) {
  const tabs = [
    { id: "dashboard",     label: "Dashboard",          icon: LayoutDashboard },
    { id: "pipeline",      label: "⚡ Pipeline",         icon: Zap            },
    { id: "capital-flows", label: "📊 Capital Flows",    icon: TrendingUp     },
    { id: "settings",      label: "Settings",            icon: Settings       },
  ];

  return (
    <aside className="w-56 bg-[#f9f9f9] border-r border-[#e5e5e5] flex flex-col p-4 flex-shrink-0 overflow-y-auto">
      <div className="mb-6">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Project Explorer</h3>
        <div className="space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isCapFlows = tab.id === "capital-flows";
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded transition-colors text-sm ${
                  isActive
                    ? isCapFlows
                      ? "bg-purple-100 text-purple-800 border border-purple-200 font-medium"
                      : "bg-blue-100 text-blue-800 border border-blue-200 font-medium"
                    : "text-gray-600 hover:bg-gray-100 border border-transparent"
                }`}
              >
                <Icon size={14} className={isActive ? (isCapFlows ? "text-purple-600" : "text-blue-600") : "text-gray-500"} />
                {tab.label}
                {isCapFlows && (
                  <span className="ml-auto text-[8px] font-bold bg-purple-100 text-purple-600 px-1 py-0.5 rounded border border-purple-200">
                    PART B
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto border-t pt-4 border-[#e5e5e5]">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">API Integration Status</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[11px]">
            <span>ElevenLabs</span>
            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded font-medium">ACTIVE</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span>YouTube API</span>
            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded font-medium">ACTIVE</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span>SEC EDGAR</span>
            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded font-medium">Part B</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span>FRED API</span>
            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded font-medium">Part B</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span>Video Core</span>
            {state.structuredScript ? (
              <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded font-medium">ACTIVE</span>
            ) : (
              <span className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded font-medium">PENDING</span>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
