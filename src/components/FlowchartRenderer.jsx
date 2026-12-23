import React, { useState } from "react";
import { ArrowDown, AlertTriangle, CheckCircle2, Play, GitBranch, Info } from "lucide-react";

const NODE_STYLES = {
  start: {
    dark: "bg-red-900/55 border-red-400/60 text-white",
    light: "bg-red-600 border-red-700 text-white",
    badge: "START",
    icon: Play,
  },
  process: {
    dark: "bg-[#1a0f12] border-white/20 text-gray-100",
    light: "bg-white border-slate-300 text-slate-900",
    badge: "KROK",
    icon: null,
  },
  decision: {
    dark: "bg-amber-950/55 border-[#e5c158]/65 text-amber-100",
    light: "bg-amber-50 border-amber-500 text-amber-950",
    badge: "DECYZJA",
    icon: GitBranch,
  },
  warning: {
    dark: "bg-orange-950/60 border-orange-400/70 text-orange-100",
    light: "bg-orange-50 border-orange-500 text-orange-950",
    badge: "UWAGA",
    icon: AlertTriangle,
  },
  end: {
    dark: "bg-emerald-950/55 border-emerald-400/60 text-emerald-100",
    light: "bg-emerald-50 border-emerald-600 text-emerald-950",
    badge: "KONIEC",
    icon: CheckCircle2,
  },
};

export default function FlowchartRenderer({ flowchart, isDark = true }) {
  const [selectedId, setSelectedId] = useState(null);
  if (!flowchart || !Array.isArray(flowchart.nodes) || flowchart.nodes.length === 0) return null;

  const selectedNode = flowchart.nodes.find((n) => n.id === selectedId);

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${isDark ? "bg-black/30 border-white/10" : "bg-slate-50 border-slate-200"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#e5c158] block">
            Interaktywny schemat postępowania
          </span>
          <h4 className={`text-sm font-black ${isDark ? "text-white" : "text-slate-900"}`}>
            {flowchart.title}
          </h4>
        </div>
        <span className="text-[10.5px] opacity-65 flex items-center gap-1">
          <Info className="w-3.5 h-3.5" />
          Kliknij etap, aby zobaczyć szczegóły
        </span>
      </div>

      <div className="flex flex-col items-center">
        {flowchart.nodes.map((node, idx) => {
          const style = NODE_STYLES[node.type] || NODE_STYLES.process;
          const Icon = style.icon;
          const isSelected = selectedId === node.id;
          const isDecision = node.type === "decision";

          return (
            <React.Fragment key={node.id || idx}>
              <button
                type="button"
                onClick={() => setSelectedId(isSelected ? null : node.id)}
                className={`w-full max-w-xl text-left px-4 py-3 border-2 transition-all cursor-pointer relative ${
                  isDecision ? "rounded-2xl border-dashed" : node.type === "start" || node.type === "end" ? "rounded-full" : "rounded-xl"
                } ${isDark ? style.dark : style.light} ${
                  isSelected ? "ring-2 ring-[#e5c158] scale-[1.01]" : "hover:brightness-110"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-black/25 border border-white/20 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider opacity-75 block leading-none mb-0.5">
                        {style.badge}
                      </span>
                      <span className="text-xs sm:text-[13px] font-bold leading-snug block">
                        {node.label}
                      </span>
                    </div>
                  </div>
                  {Icon && <Icon className="w-4 h-4 shrink-0 opacity-85" />}
                </div>

                {isDecision && (node.yesTo || node.noTo) && (
                  <div className="mt-2 pt-2 border-t border-current/20 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                    {node.yesTo && (
                      <div className={`px-2 py-1 rounded-lg ${isDark ? "bg-emerald-950/70 text-emerald-200" : "bg-emerald-100 text-emerald-900"}`}>
                        <strong>TAK:</strong> {node.yesTo}
                      </div>
                    )}
                    {node.noTo && (
                      <div className={`px-2 py-1 rounded-lg ${isDark ? "bg-red-950/70 text-red-200" : "bg-red-100 text-red-900"}`}>
                        <strong>NIE:</strong> {node.noTo}
                      </div>
                    )}
                  </div>
                )}

                {isSelected && node.detail && (
                  <div className={`mt-2.5 pt-2 border-t border-current/20 text-xs leading-relaxed ${isDark ? "text-gray-200" : "text-slate-800"}`}>
                    {node.detail}
                  </div>
                )}
              </button>

              {idx < flowchart.nodes.length - 1 && (
                <div className="flex flex-col items-center py-0.5 opacity-60">
                  <div className={`w-0.5 h-2.5 ${isDark ? "bg-[#e5c158]" : "bg-red-600"}`} />
                  <ArrowDown className={`w-3.5 h-3.5 -mt-1 ${isDark ? "text-[#e5c158]" : "text-red-600"}`} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {selectedNode && !selectedNode.detail && (
        <div className="text-xs text-center opacity-70">
          Wybrano etap: <strong>{selectedNode.label}</strong>
        </div>
      )}
    </div>
  );
}
