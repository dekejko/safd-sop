import React, { useState, useEffect, useMemo } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  X, Home, Truck, GraduationCap, Compass, CheckSquare,
  BookMarked, Brain, Siren, Search, ChevronDown, ChevronRight, FileText, Headphones,
} from "lucide-react";

const NAV_MODULES = [
  { id: "dashboard", title: "Panel Główny", desc: "7 sekcji i szybkie skróty", icon: Home, accent: "#f87171" },
  { id: "reports", title: "Raporty SAFD", desc: "Archiwum zdarzeń i kart MIST", icon: FileText, accent: "#e5c158" },
  { id: "vehicles", title: "Pojazdy SAFD", desc: "Flota 9 wozów + EMT", icon: Truck, accent: "#fb923c" },
  { id: "audiobooks", title: "Audiobooki SAFD", desc: "23 nagrania głosowe po polsku", icon: Headphones, accent: "#e5c158" },
  { id: "scenarios", title: "Wezwania Alarmowe", desc: "16 szybkich kart wezwań", icon: Siren, accent: "#fbbf24" },
  { id: "diagrams", title: "Schematy SVG", desc: "14 grafik edukacyjnych", icon: Compass, accent: "#fb923c" },
  { id: "checklists", title: "Checklisty", desc: "Służba, pojazd, SCBA, dowódcy", icon: CheckSquare, accent: "#38bdf8" },
  { id: "glossary", title: "Słownik & FAQ", desc: "Pojęcia, skróty USA, pytania", icon: BookMarked, accent: "#a78bfa" },
  { id: "academy", title: "Szkolenia i Akademia", desc: "8 dywizji, kursy, fiszki, egzamin", icon: GraduationCap, accent: "#34d399" },
  { id: "probie", title: "Dla nowych (Probie)", desc: "Wdrożenie nowego strażaka", icon: Brain, accent: "#facc15" },
];

export default function MobileDrawer({
  isOpen,
  onClose,
  groups = [],
  chapters = [],
  activeChapterId,
  onSelectChapter,
  activeTab,
  setActiveTab,
  onOpenSpotlight,
  onOpenQuickTools,
  isDark,
  theme = "dark",
  setTheme,
}) {
  const [drawerTab, setDrawerTab] = useState(activeTab === "sop" ? "sop" : "menu");
  const [expandedGrp, setExpandedGrp] = useState("admin");

  useEffect(() => {
    const ch = chapters.find((c) => c.id === activeChapterId);
    if (ch?.groupId) setExpandedGrp(ch.groupId);
  }, [activeChapterId, chapters]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    if (isOpen) setDrawerTab(activeTab === "sop" ? "sop" : "menu");
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const q = filter.trim().toLowerCase();
  const filteredGroups = useMemo(() => {
    return groups
      .map((g) => ({
        ...g,
        items: chapters.filter(
          (ch) => ch.groupId === g.id && (!q || `${g.title} ${ch.code} ${ch.title} ${(ch.tags || []).join(" ")}`.toLowerCase().includes(q))
        ),
      }))
      .filter((g) => !q || g.items.length > 0);
  }, [groups, chapters, q]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end lg:hidden no-print" role="dialog" aria-modal="true" aria-label="Menu mobilne SAFD">
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative m-2 w-[calc(100vw-1rem)] max-w-[390px] h-[calc(100dvh-1rem)] rounded-[26px] safd-glass-sidebar flex flex-col z-10 overflow-hidden animate-drawerIn">
        <div className={`px-4 pt-4 pb-3 border-b flex items-center justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <BadgeLogo className="w-9 h-9" />
            <div className="min-w-0">
              <div className="font-black text-sm tracking-tight flex items-center gap-1.5">
                <span className={isDark ? "text-[#e5c158]" : "text-red-800"}>SAFD</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold bg-red-600/20 border border-red-500/35 text-red-300">ST. 18</span>
              </div>
              <p className="text-[11px] opacity-65 truncate">Standard Operating Procedures</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Zamknij menu" className="safd-glass-icon-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pt-3 pb-2 flex gap-2">
          <div className="safd-glass-segment p-0.5 rounded-full grid grid-cols-2 flex-1">
            <button type="button" onClick={() => setDrawerTab("menu")} className={`py-1.5 rounded-full text-xs font-bold cursor-pointer ${drawerTab === "menu" ? "bg-red-700 text-white" : "opacity-70"}`}>
              Moduły
            </button>
            <button type="button" onClick={() => setDrawerTab("sop")} className={`py-1.5 rounded-full text-xs font-bold cursor-pointer ${drawerTab === "sop" ? "bg-red-700 text-white" : "opacity-70"}`}>
              Spis SOP ({chapters.length})
            </button>
          </div>
          <button type="button" onClick={() => { onClose?.(); onOpenSpotlight?.(); }} aria-label="Szukaj" className="safd-glass-icon-btn w-10 h-9 rounded-full flex items-center justify-center cursor-pointer">
            <Search className="w-4 h-4 text-[#e5c158]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1.5">
          {drawerTab === "menu" ? (
            <>
              {NAV_MODULES.map((m) => {
                const Icon = m.icon;
                const active = activeTab === m.id;
                return (
                  <button key={m.id} type="button" onClick={() => { setActiveTab(m.id); onClose?.(); }} className={`w-full p-3 rounded-2xl text-left flex items-center gap-3 cursor-pointer ${active ? "safd-glass-tile-active" : "safd-glass-tile"}`}>
                    <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${m.accent}22`, color: m.accent }}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold leading-tight">{m.title}</div>
                      <div className="text-[11px] opacity-65 truncate">{m.desc}</div>
                    </div>
                  </button>
                );
              })}
              <button type="button" onClick={() => { onClose?.(); onOpenQuickTools?.("report"); }} className="w-full p-3 rounded-2xl text-left flex items-center gap-3 cursor-pointer safd-glass-tile mt-2">
                <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#e5c158]/20 text-[#e5c158]">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-tight">Generator Raportu & MIST</div>
                  <div className="text-[11px] opacity-65 truncate">Zdjęcia, załączniki, raporty, PDF, HTML</div>
                </div>
              </button>
            </>
          ) : (
            <div className="space-y-2 pt-1">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                <input type="text" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Szukaj rozdziału..." className="safd-glass-input w-full pl-9 pr-8 py-2 rounded-full text-xs" />
              </div>
              {filteredGroups.map((g) => {
                const open = !!q || expandedGrp === g.id;
                return (
                  <div key={g.id} className="space-y-1">
                    <button type="button" onClick={() => setExpandedGrp(open && !q ? null : g.id)} className="w-full px-3 py-2 rounded-xl safd-glass-tile flex items-center justify-between text-left cursor-pointer">
                      <span className="text-xs font-bold truncate"><span className="font-mono text-[#e5c158] mr-1.5">{g.code}</span>{g.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 safd-chevron" data-open={open ? "true" : "false"} />
                    </button>
                    <div className="safd-accordion" data-open={open ? "true" : "false"}>
                      <div className="safd-accordion-inner">
                        <div className="pl-2 space-y-0.5 pt-0.5">
                          {g.items.map((ch) => (
                            <button key={ch.id} type="button" onClick={() => { onSelectChapter(ch.id); onClose?.(); }} className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors ${activeChapterId === ch.id ? "safd-glass-tile-active font-bold" : "hover:bg-white/[0.06]"}`}>
                              <span className="font-mono text-[10px] opacity-65 shrink-0">{ch.code}</span>
                              <span className="truncate">{ch.shortTitle || ch.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={`p-3 border-t ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
          <div className="safd-glass-segment p-1 rounded-2xl grid grid-cols-3 gap-1">
            {[{ id: "dark", label: "SAFD" }, { id: "blood", label: "Krew C" }, { id: "crimson", label: "Krew J" }, { id: "mono", label: "Czerń" }, { id: "light", label: "Jasny" }, { id: "contrast", label: "AAA" }].map((t) => (
              <button key={t.id} type="button" onClick={() => setTheme?.(t.id)} className={`py-1.5 rounded-xl text-[10px] font-mono font-bold cursor-pointer ${theme === t.id ? "bg-red-700 text-white" : "opacity-75"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
