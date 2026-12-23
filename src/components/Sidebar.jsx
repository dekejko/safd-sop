import React, { useState, useEffect, useRef } from "react";
import {
  Shield, Flame, HardHat, Truck, Radio, Network, Building2, Car,
  AlertTriangle, HeartPulse, Trees, Biohazard, Compass, Handshake,
  Clapperboard, GraduationCap, Search, X, ChevronDown, ChevronRight,
  Brain, FileCheck, Star, Wrench,
} from "lucide-react";

const ICON_MAP = {
  Shield, Flame, HardHat, Truck, Radio, Network, Building2, Car,
  AlertTriangle, HeartPulse, Trees, Biohazard, Compass, Handshake,
  Clapperboard, GraduationCap,
};

export default function Sidebar({
  categories = [],
  articles = [],
  activeArticleId,
  pinnedIds = [],
  onSelectArticle,
  activeTab,
  setActiveTab,
  onOpenQuickTools,
  isDark,
  theme = "dark",
  setTheme,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCatIds, setExpandedCatIds] = useState({ "cat-01": true });
  const activeBtnRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!activeArticleId) return;
    const found = articles.find((a) => a.id === activeArticleId);
    if (found?.categoryId) {
      setExpandedCatIds((prev) => ({ ...prev, [found.categoryId]: true }));
    }
  }, [activeArticleId, articles]);

  useEffect(() => {
    if (activeBtnRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const el = activeBtnRef.current;
      const top = el.offsetTop - container.offsetTop;
      const bottom = top + el.offsetHeight;
      if (top < container.scrollTop) container.scrollTop = Math.max(0, top - 16);
      else if (bottom > container.scrollTop + container.clientHeight) {
        container.scrollTop = bottom - container.clientHeight + 16;
      }
    }
  }, [activeArticleId]);

  const q = searchQuery.trim().toLowerCase();

  const toggleCat = (catId) => {
    setExpandedCatIds((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  return (
    <aside className="lg:w-[276px] xl:w-[300px] 2xl:w-[320px] flex-shrink-0 h-[calc(100dvh-5.6rem)] sticky top-[76px] sm:top-[82px] hidden lg:flex flex-col rounded-[24px] overflow-hidden z-20 safd-glass-sidebar no-print">
      {/* Search */}
      <div className={`p-3.5 border-b space-y-2 ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
        <div className="relative">
          <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${isDark ? "text-gray-400" : "text-slate-400"}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filtruj kategorie i procedury..."
            className="safd-glass-input w-full pl-9 pr-8 py-2 rounded-full text-[12.5px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Wyczyść filtr"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 cursor-pointer opacity-70 hover:opacity-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories Accordion */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2">
        {!q && pinnedIds.length > 0 && (() => {
          const pinned = pinnedIds.map((id) => articles.find((a) => a.id === id)).filter(Boolean);
          if (!pinned.length) return null;
          return (
            <div className="safd-glass-tile-active mb-3 p-2.5 rounded-2xl">
              <div className={`px-1 pb-1.5 flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-amber-800"}`}>
                <Star className="w-3 h-3 fill-current" />
                <span>Przypięte ({pinned.length})</span>
              </div>
              <div className="space-y-1">
                {pinned.map((art) => (
                  <button
                    key={`pin-${art.id}`}
                    type="button"
                    onClick={() => onSelectArticle(art.id)}
                    className={`w-full text-left px-2 py-1.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer ${
                      activeArticleId === art.id
                        ? isDark ? "bg-white/10 text-[#fde68a] font-bold" : "bg-white text-slate-950 font-bold"
                        : isDark ? "hover:bg-white/[0.06] text-gray-200" : "hover:bg-white/70 text-slate-800"
                    }`}
                  >
                    <span className="text-[10px] font-mono opacity-75 shrink-0">{art.code}</span>
                    <span className="truncate">{art.shortTitle || art.title}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })()}

        {categories.map((cat) => {
          const catArticles = articles.filter((a) => {
            if (a.categoryId !== cat.id) return false;
            if (!q) return true;
            const hay = `${cat.title} ${a.code} ${a.title} ${a.shortTitle || ""} ${(a.tags || []).join(" ")}`.toLowerCase();
            return hay.includes(q);
          });
          if (q && catArticles.length === 0) return null;

          const Icon = ICON_MAP[cat.icon] || Shield;
          const isOpen = !!q || !!expandedCatIds[cat.id];
          const hasActive = catArticles.some((a) => a.id === activeArticleId);

          return (
            <div key={cat.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleCat(cat.id)}
                className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left cursor-pointer border transition-colors ${
                  hasActive
                    ? isDark
                      ? "bg-red-950/55 border-red-500/40 text-[#fde68a]"
                      : "bg-red-50 border-red-300 text-red-900"
                    : isDark
                    ? "bg-white/[0.035] hover:bg-white/[0.08] border-white/[0.08] text-gray-100"
                    : "bg-slate-900/[0.035] hover:bg-slate-900/[0.07] border-slate-900/10 text-slate-900"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${cat.accent}22`, color: cat.accent }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[9.5px] font-mono opacity-65 uppercase leading-none">KAT. {cat.number}</div>
                    <div className="text-[12px] font-bold truncate leading-snug mt-0.5">{cat.shortTitle || cat.title}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${isDark ? "bg-white/10 text-gray-200" : "bg-white text-slate-700"}`}>
                    {catArticles.length}
                  </span>
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </div>
              </button>

              {isOpen && (
                <div className="pl-2 space-y-0.5 pb-1">
                  {catArticles.map((art) => {
                    const isActive = activeTab === "sop" && activeArticleId === art.id;
                    return (
                      <button
                        key={art.id}
                        ref={isActive ? activeBtnRef : null}
                        type="button"
                        onClick={() => onSelectArticle(art.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-xl text-[12px] flex items-center gap-2 transition-colors cursor-pointer ${
                          isActive
                            ? "safd-glass-tile-active font-bold"
                            : isDark
                            ? "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                            : "text-slate-700 hover:text-slate-950 hover:bg-slate-900/[0.05]"
                        }`}
                        title={art.title}
                      >
                        <span className={`text-[10px] font-mono shrink-0 ${isActive ? (isDark ? "text-[#e5c158]" : "text-red-800") : "opacity-55"}`}>
                          {art.code}
                        </span>
                        <span className="truncate leading-snug">{art.shortTitle || art.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Tools & Theme Switcher */}
      <div className={`p-3 border-t space-y-2 ${isDark ? "border-white/10 bg-black/20" : "border-slate-900/10 bg-slate-900/[0.02]"}`}>
        <div className="flex items-center gap-1.5 px-1 text-[10px] font-mono font-bold uppercase tracking-wider opacity-65">
          <Wrench className="w-3 h-3 text-[#e5c158]" />
          <span>Szybkie narzędzia</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("academy")}
            className={`px-2.5 py-2 rounded-xl text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer ${
              activeTab === "academy" ? "safd-glass-pill-active" : "safd-glass-tile"
            }`}
          >
            <Brain className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">Akademia</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenQuickTools?.("report")}
            className="safd-glass-tile px-2.5 py-2 rounded-xl text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <FileCheck className={`w-3.5 h-3.5 shrink-0 ${isDark ? "text-[#e5c158]" : "text-red-700"}`} />
            <span className="truncate">Raport</span>
          </button>
        </div>

        <div className="safd-glass-segment p-0.5 rounded-full grid grid-cols-4 gap-0.5">
          {[
            { id: "dark", label: "SAFD" },
            { id: "mono", label: "Czerń" },
            { id: "light", label: "Jasny" },
            { id: "contrast", label: "AAA" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme?.(t.id)}
              className={`py-1 rounded-full text-[10px] font-mono font-bold cursor-pointer transition-colors ${
                theme === t.id
                  ? isDark ? "bg-red-700 text-white" : "bg-red-700 text-white"
                  : isDark ? "text-gray-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
