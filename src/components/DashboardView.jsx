import React from "react";
import BadgeLogo from "./BadgeLogo";
import {
  Shield, Flame, Radio, HeartPulse, Biohazard, Siren,
  Search, FileText, Truck, GraduationCap, ChevronRight,
} from "lucide-react";

const ICON_MAP = { Shield, Flame, Radio, HeartPulse, Biohazard, Siren };

const MAIN_SHORTCUTS = [
  { id: "reports", title: "Raporty", desc: "Archiwum i nowy", icon: FileText, color: "#e5c158" },
  { id: "vehicles", title: "Pojazdy", desc: "Flota SAFD", icon: Truck, color: "#fb923c" },
  { id: "scenarios", title: "Wezwania", desc: "16 kart akcji", icon: Siren, color: "#f472b6" },
  { id: "academy", title: "Akademia", desc: "Fiszki i test", icon: GraduationCap, color: "#34d399" },
];

export default function DashboardView({
  isDark,
  theme = "dark",
  groups = [],
  chapters = [],
  setActiveTab,
  onSelectChapter,
  onOpenSpotlight,
}) {
  return (
    <div className="space-y-5 pb-4 max-w-5xl mx-auto animate-fadeIn">
      {/* 1. CLEAN HEADER + SEARCH */}
      <div className="rounded-[24px] p-5 sm:p-6 safd-glass-hero flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center p-1.5 shrink-0 ${isDark ? "bg-black/35 border-[#e5c158]/40" : "bg-white border-red-200"}`}>
            <BadgeLogo className="w-full h-full" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#e5c158] block">
              SAFD • Station 18
            </span>
            <h1 className={`text-xl sm:text-2xl font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              San Andreas <span className={theme === "mono" ? "text-gray-300" : isDark ? "text-[#e5c158]" : "text-red-700"}>Fire Department</span>
            </h1>
            <p className="text-xs opacity-70 mt-0.5">Procedury operacyjne (SOP)</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenSpotlight?.()}
          className="safd-glass-input px-4 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2.5 cursor-pointer hover:border-[#e5c158]/60 w-full sm:w-72 shrink-0"
        >
          <Search className="w-4 h-4 text-[#e5c158] shrink-0" />
          <span className="opacity-70 flex-1 text-left">Szukaj w SOP...</span>
          <kbd className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 opacity-65">Ctrl K</kbd>
        </button>
      </div>

      {/* 2. 4 MAIN SHORTCUTS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {MAIN_SHORTCUTS.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveTab(m.id)}
              className="safd-glass-bento p-4 rounded-2xl text-left cursor-pointer group flex items-center gap-3"
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${m.color}22`, color: m.color }}
              >
                <Icon className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className={`text-sm font-black truncate ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                  {m.title}
                </div>
                <div className="text-[11px] opacity-65 truncate">{m.desc}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. 6 CLEAN SOP SECTIONS */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <h2 className={`text-xs font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            Działy SOP
          </h2>
          <button
            type="button"
            onClick={() => setActiveTab("sop")}
            className="text-xs font-semibold text-[#e5c158] hover:underline cursor-pointer"
          >
            Pełny spis ({chapters.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {groups.map((grp) => {
            const Icon = ICON_MAP[grp.icon] || Shield;
            const grpChs = chapters.filter((c) => c.groupId === grp.id);
            const firstId = grpChs[0]?.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => firstId && onSelectChapter(firstId)}
                className="safd-glass-card rounded-[20px] p-4 flex items-center justify-between gap-3 text-left cursor-pointer group hover:border-[#e5c158]/40 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${grp.accent}22`, color: grp.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-bold text-[#e5c158] block leading-none">
                      {grp.code} • {grpChs.length} rozdz.
                    </span>
                    <div className={`text-sm font-black truncate mt-1 ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                      {grp.title}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 opacity-45 group-hover:opacity-100 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
