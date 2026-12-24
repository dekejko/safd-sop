import React, { useState, useEffect, useRef } from "react";
import {
  Shield, Flame, Radio, HeartPulse, Biohazard, Siren,
  Search, X, ChevronDown, ChevronRight, Brain, FileCheck, Star, Wrench,
} from "lucide-react";

const ICON_MAP = { Shield, Flame, Radio, HeartPulse, Biohazard, Siren };

export default function Sidebar({
  groups = [],
  chapters = [],
  activeChapterId,
  pinnedIds = [],
  onSelectChapter,
  activeTab,
  setActiveTab,
  onOpenQuickTools,
  isDark,
  theme = "dark",
  setTheme,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openGroupId, setOpenGroupId] = useState(() => {
    const ch = chapters.find((c) => c.id === activeChapterId);
    return ch?.groupId || groups[0]?.id || "admin";
  });
  const [openChapterId, setOpenChapterId] = useState(() => activeChapterId || null);
  const activeBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!activeChapterId) return;
    const ch = chapters.find((c) => c.id === activeChapterId);
    if (ch) {
      setOpenGroupId(ch.groupId);
      setOpenChapterId(ch.id);
    }
  }, [activeChapterId, chapters]);

  useEffect(() => {
    if (activeBtnRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const el = activeBtnRef.current;
      const top = el.offsetTop - container.offsetTop;
      if (top < container.scrollTop) container.scrollTop = Math.max(0, top - 16);
      else if (top + el.offsetHeight > container.scrollTop + container.clientHeight) {
        container.scrollTop = top + el.offsetHeight - container.clientHeight + 16;
      }
    }
  }, [activeChapterId]);

  const q = searchQuery.trim().toLowerCase();

  return (
    <aside className="lg:w-[276px] xl:w-[300px] flex-shrink-0 h-[calc(100dvh-5.6rem)] sticky top-[76px] sm:top-[82px] hidden lg:flex flex-col rounded-[24px] overflow-hidden z-20 safd-glass-sidebar no-print">
      <div className={`p-3.5 border-b ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
        <div className="relative">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${isDark ? "text-gray-400" : "text-slate-400"}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Szukaj w SOP (np. 1.75", SCBA)...'
            className="safd-glass-input w-full pl-9 pr-8 py-2 rounded-full text-[12.5px]"
          />
          {searchQuery && (
            <button type="button" onClick={() => setSearchQuery("")} aria-label="Wyczyść" className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 cursor-pointer opacity-70 hover:opacity-100">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {!q && pinnedIds.length > 0 && (() => {
          const pinned = pinnedIds.map((id) => chapters.find((c) => c.id === id)).filter(Boolean);
          if (!pinned.length) return null;
          return (
            <div className="safd-glass-tile-active p-2.5 rounded-2xl">
              <div className="px-1 pb-1.5 flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-wider text-[#e5c158]">
                <Star className="w-3 h-3 fill-current" />
                <span>Przypięte ({pinned.length})</span>
              </div>
              <div className="space-y-0.5">
                {pinned.map((ch) => (
                  <button key={`pin-${ch.id}`} type="button" onClick={() => onSelectChapter(ch.id)} className="w-full text-left px-2 py-1 rounded-lg text-xs flex items-center gap-2 hover:bg-white/[0.07] cursor-pointer">
                    <span className="font-mono text-[10px] text-[#e5c158]">{ch.code}</span>
                    <span className="truncate">{ch.shortTitle || ch.title}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}

        {groups.map((grp) => {
          const grpChapters = chapters.filter((ch) => {
            if (ch.groupId !== grp.id) return false;
            if (!q) return true;
            const hay = `${grp.title} ${ch.code} ${ch.title} ${ch.shortTitle || ""} ${(ch.tags || []).join(" ")} ${(ch.sections || []).map((s) => s.title || "").join(" ")}`.toLowerCase();
            return hay.includes(q);
          });
          if (q && grpChapters.length === 0) return null;

          const Icon = ICON_MAP[grp.icon] || Shield;
          const isGrpOpen = !!q || openGroupId === grp.id;

          return (
            <div key={grp.id} className="space-y-1">
              <button
                type="button"
                onClick={() => setOpenGroupId((prev) => (prev === grp.id ? null : grp.id))}
                className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left cursor-pointer border transition-colors ${
                  isDark ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-gray-100" : "bg-slate-900/[0.035] hover:bg-slate-900/[0.07] border-slate-900/10 text-slate-900"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${grp.accent}22`, color: grp.accent }}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[9.5px] font-mono opacity-60 leading-none">SEKCJA {grp.code}</div>
                    <div className="text-[12px] font-bold truncate mt-0.5">{grp.shortTitle || grp.title}</div>
                  </div>
                </div>
                {isGrpOpen ? <ChevronRight className="w-3.5 h-3.5 shrink-0 safd-chevron" data-open="true" /> : <ChevronRight className="w-3.5 h-3.5 shrink-0 safd-chevron" data-open="false" />}
              </button>

              <div className="safd-accordion" data-open={isGrpOpen ? "true" : "false"}>
                <div className="safd-accordion-inner">
                  <div className="pl-1.5 space-y-1 pt-0.5 pb-1">
                    {grpChapters.map((ch) => {
                      const isActive = activeTab === "sop" && activeChapterId === ch.id;
                      const isChOpen = openChapterId === ch.id;
                      const hasSecs = (ch.sections || []).length > 1;
                      return (
                        <div key={ch.id} ref={isActive ? activeBtnRef : null} className={`rounded-xl overflow-hidden transition-colors duration-200 ${isActive ? "safd-glass-tile-active" : "safd-glass-tile"}`}>
                          <div className="flex items-center gap-1 pr-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectChapter(ch.id)}
                              className="flex-1 min-w-0 text-left px-2.5 py-2 text-[12px] flex items-center gap-2 cursor-pointer"
                            >
                              <span className={`font-mono text-[10px] font-bold shrink-0 ${isActive ? "text-[#e5c158]" : "opacity-65"}`}>{ch.code}</span>
                              <span className={`truncate leading-snug ${isActive ? "font-bold" : "font-medium"}`}>{ch.shortTitle || ch.title}</span>
                            </button>
                            {hasSecs && (
                              <button
                                type="button"
                                onClick={() => setOpenChapterId((prev) => (prev === ch.id ? null : ch.id))}
                                aria-label="Rozwiń sekcje"
                                className="p-1 opacity-65 hover:opacity-100 cursor-pointer"
                              >
                                <ChevronRight className="w-3.5 h-3.5 safd-chevron" data-open={isChOpen ? "true" : "false"} />
                              </button>
                            )}
                          </div>
                          {hasSecs && (
                            <div className="safd-accordion" data-open={isChOpen ? "true" : "false"}>
                              <div className="safd-accordion-inner">
                                <div className={`pl-6 pr-2 pb-1.5 pt-1 space-y-0.5 border-t ${isDark ? "border-white/10 bg-black/20" : "border-slate-200 bg-white/50"}`}>
                                  {ch.sections.map((sec, si) => (
                                    <button
                                      key={sec.id || si}
                                      type="button"
                                      onClick={() => onSelectChapter(ch.id, "", sec.id)}
                                      className="w-full text-left py-1 px-1.5 rounded-lg text-[11px] opacity-80 hover:opacity-100 hover:text-[#e5c158] truncate block cursor-pointer transition-colors"
                                    >
                                      {si + 1}. {sec.title}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`p-3 border-t space-y-2 ${isDark ? "border-white/10 bg-black/20" : "border-slate-900/10 bg-slate-900/[0.02]"}`}>
        <div className="flex items-center gap-1.5 px-1 text-[10px] font-mono font-bold uppercase tracking-wider opacity-65">
          <Wrench className="w-3 h-3 text-[#e5c158]" /> Szybkie narzędzia
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button type="button" onClick={() => setActiveTab("academy")} className={`px-2.5 py-2 rounded-xl text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer ${activeTab === "academy" ? "safd-glass-pill-active" : "safd-glass-tile"}`}>
            <Brain className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">Akademia</span>
          </button>
          <button type="button" onClick={() => onOpenQuickTools?.("report")} className="safd-glass-tile px-2.5 py-2 rounded-xl text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer">
            <FileCheck className="w-3.5 h-3.5 shrink-0 text-[#e5c158]" />
            <span className="truncate">Raport</span>
          </button>
        </div>
        <div className="safd-glass-segment p-0.5 rounded-full grid grid-cols-4 gap-0.5">
          {[{ id: "dark", label: "SAFD" }, { id: "mono", label: "Czerń" }, { id: "light", label: "Jasny" }, { id: "contrast", label: "AAA" }].map((t) => (
            <button key={t.id} type="button" onClick={() => setTheme?.(t.id)} className={`py-1 rounded-full text-[10px] font-mono font-bold cursor-pointer ${theme === t.id ? "bg-red-700 text-white" : "opacity-75"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
