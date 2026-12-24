import React, { useState, useEffect } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  Shield, Flame, Radio, HeartPulse, Biohazard, Siren,
  Search, Clock, FileText, Truck, Compass, CheckSquare,
  GraduationCap, BookMarked, Brain, ChevronRight,
} from "lucide-react";

const ICON_MAP = { Shield, Flame, Radio, HeartPulse, Biohazard, Siren };

const MODULE_TILES = [
  { id: "reports", title: "Raporty", desc: "Archiwum i nowy", icon: FileText, color: "#e5c158", highlight: true },
  { id: "vehicles", title: "Pojazdy", desc: "9 wozów + EMS", icon: Truck, color: "#fb923c" },
  { id: "scenarios", title: "Wezwania", desc: "16 kart akcji", icon: Siren, color: "#f472b6" },
  { id: "diagrams", title: "Schematy", desc: "Plansze SVG", icon: Compass, color: "#38bdf8" },
  { id: "checklists", title: "Checklisty", desc: "Dyżur i SCBA", icon: CheckSquare, color: "#a78bfa" },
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
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().split(" ")[0]);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-4 pb-4 animate-fadeIn">
      {/* 1. COMPACT HERO */}
      <div className="rounded-[26px] p-4 sm:p-6 relative overflow-hidden safd-glass-hero">
        <div className="absolute -right-8 -bottom-10 opacity-[0.06] pointer-events-none w-52 h-52 sm:w-64 sm:h-64">
          <BadgeLogo className="w-full h-full" alt="" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center p-1.5 shrink-0 ${isDark ? "bg-black/35 border-[#e5c158]/40" : "bg-white border-red-200"}`}>
              <BadgeLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${isDark ? "bg-red-600/25 text-red-200 border-red-400/35" : "bg-red-100 text-red-900 border-red-300"}`}>
                  FIRE STATION 18 • SAN ANDREAS
                </span>
              </div>
              <h1 className={`text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                San Andreas <span className={theme === "mono" ? "text-gray-300" : isDark ? "text-[#e5c158]" : "text-red-700"}>Fire Department</span>
              </h1>
              <p className={`text-[11px] sm:text-xs font-mono uppercase tracking-widest mt-0.5 ${isDark ? "text-red-200/85" : "text-red-800"}`}>
                Standard Operating Procedures (SOP)
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2 shrink-0">
            <div className="safd-glass-tile flex items-center justify-center gap-2 text-xs font-mono font-bold px-3.5 py-1.5 rounded-full text-[#e5c158]">
              <Clock className="w-3.5 h-3.5 text-red-400" />
              <span>{clock || "00:00:00"}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenSpotlight?.()}
              className="safd-glass-input px-4 py-2 rounded-full text-xs flex items-center gap-2.5 cursor-pointer hover:border-[#e5c158]/60 min-w-[235px]"
            >
              <Search className="w-3.5 h-3.5 text-[#e5c158] shrink-0" />
              <span className="opacity-70 flex-1 text-left">Szukaj w SOP, pojazdach, hasłach...</span>
              <kbd className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white/10 opacity-70">Ctrl K</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* 2. QUICK ACCESS: 6 MODULE TILES */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <span className={`text-[11px] font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            Szybki dostęp
          </span>
          <button
            type="button"
            onClick={() => setActiveTab("glossary")}
            className="text-xs font-semibold text-[#e5c158] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <BookMarked className="w-3.5 h-3.5" /> Słownik & FAQ
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {MODULE_TILES.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`safd-glass-bento p-3 rounded-2xl text-left cursor-pointer group flex items-center gap-2.5 ${m.highlight ? "border-[#e5c158]/35" : ""}`}
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${m.color}22`, color: m.color }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className={`text-xs sm:text-[13px] font-black truncate leading-tight ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                    {m.title}
                  </div>
                  <div className="text-[10.5px] opacity-65 truncate mt-0.5">{m.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. COMPACT 3x2 SOP DIRECTORY */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className={`text-[11px] font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            Spis rozdziałów SOP ({chapters.length})
          </h2>
          <button
            type="button"
            onClick={() => setActiveTab("sop")}
            className="text-xs font-semibold text-[#e5c158] hover:underline cursor-pointer"
          >
            Otwórz podręcznik →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {groups.map((grp) => {
            const Icon = ICON_MAP[grp.icon] || Shield;
            const grpChs = chapters.filter((c) => c.groupId === grp.id);
            return (
              <div key={grp.id} className="safd-glass-card rounded-[20px] p-3.5 flex flex-col gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${grp.accent}22`, color: grp.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="text-[9.5px] font-mono font-bold text-[#e5c158] block leading-none">
                      SEKCJA {grp.code}
                    </span>
                    <h3 className={`text-[13px] font-black truncate mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                      {grp.title}
                    </h3>
                  </div>
                </div>
                <div className="space-y-0.5 pt-1.5 border-t border-white/10">
                  {grpChs.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectChapter(ch.id)}
                      className="w-full text-left px-2 py-1.5 rounded-lg text-xs hover:bg-white/[0.08] flex items-center justify-between gap-2 cursor-pointer group"
                    >
                      <span className="truncate">
                        <span className="font-mono text-[#e5c158] font-bold mr-1.5">{ch.code}</span>
                        {ch.shortTitle || ch.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. SINGLE-LINE STATUS STRIP */}
      <div className="safd-glass-panel rounded-2xl px-4 py-2.5 flex flex-col xl:flex-row xl:items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono">
          <span className="text-[#e5c158] font-black inline-flex items-center gap-1">
            <Radio className="w-3.5 h-3.5" /> Kody:
          </span>
          <span><strong className="text-sky-300">Kod 1</strong> Rutynowy</span>
          <span className="opacity-40">•</span>
          <span><strong className="text-amber-200">Kod 2</strong> Pilny</span>
          <span className="opacity-40">•</span>
          <span><strong className="text-red-400">Kod 3</strong> Alarmowy</span>
          <span className="opacity-40">•</span>
          <span><strong className="text-emerald-300">Kod 4</strong> Opanowane</span>
          <span className="opacity-40">•</span>
          <span><strong className={isDark ? "text-white" : "text-slate-900"}>Kod 6</strong> Na miejscu</span>
          <span className="opacity-40">•</span>
          <span><strong className="text-gray-300">Kod 7</strong> Posiłek</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0 font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("glossary")}
            className="text-[#e5c158] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <BookMarked className="w-3.5 h-3.5" /> Słownik & FAQ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("probie")}
            className="text-[#e5c158] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Brain className="w-3.5 h-3.5" /> Podręcznik Probie
          </button>
        </div>
      </div>
    </div>
  );
}
