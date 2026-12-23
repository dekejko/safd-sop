import React, { useState, useEffect, useMemo } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  X, Home, BookOpen, Truck, GraduationCap, Compass, CheckSquare,
  BookMarked, Brain, HelpCircle, Search, ChevronDown, ChevronRight, FileText,
} from "lucide-react";

const NAV_MODULES = [
  { id: "dashboard", title: "Panel Główny", desc: "Kategorie i szybkie skróty", icon: Home, accent: "#f87171" },
  { id: "vehicles", title: "Pojazdy SAFD", desc: "Baza 16 typów pojazdów", icon: Truck, accent: "#fb923c" },
  { id: "scenarios", title: "Scenariusze RP", desc: "30 gotowych interwencji FiveM", icon: HelpCircle, accent: "#fbbf24" },
  { id: "diagrams", title: "Schematy SVG", desc: "Grafiki edukacyjne i ICS", icon: Compass, accent: "#fb923c" },
  { id: "checklists", title: "Checklisty", desc: "Służba, pojazd, SCBA, dowódcy", icon: CheckSquare, accent: "#38bdf8" },
  { id: "glossary", title: "Słownik & FAQ", desc: "Pojęcia, skróty USA, pytania", icon: BookMarked, accent: "#a78bfa" },
  { id: "academy", title: "Szkolenia i Akademia", desc: "Fiszki, egzamin, instruktorzy", icon: GraduationCap, accent: "#34d399" },
  { id: "probie", title: "Dla nowych (Probie)", desc: "Wdrożenie nowego strażaka", icon: Brain, accent: "#facc15" },
];

export default function MobileDrawer({
  isOpen,
  onClose,
  categories = [],
  articles = [],
  activeArticleId,
  onSelectArticle,
  activeTab,
  setActiveTab,
  onOpenSpotlight,
  onOpenQuickTools,
  isDark,
  theme = "dark",
  setTheme,
}) {
  const [drawerTab, setDrawerTab] = useState(activeTab === "sop" ? "sop" : "menu");
  const [expandedCat, setExpandedCat] = useState("cat-01");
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
  const filteredCats = useMemo(() => {
    return categories
      .map((cat) => ({
        ...cat,
        items: articles.filter(
          (a) =>
            a.categoryId === cat.id &&
            (!q || `${cat.title} ${a.code} ${a.title} ${(a.tags || []).join(" ")}`.toLowerCase().includes(q))
        ),
      }))
      .filter((c) => !q || c.items.length > 0);
  }, [categories, articles, q]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end lg:hidden no-print" role="dialog" aria-modal="true" aria-label="Menu mobilne SAFD">
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative m-2 w-[calc(100vw-1rem)] max-w-[390px] h-[calc(100dvh-1rem)] rounded-[26px] safd-glass-sidebar flex flex-col z-10 overflow-hidden animate-fadeIn">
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
            <button
              type="button"
              onClick={() => setDrawerTab("menu")}
              className={`py-1.5 rounded-full text-xs font-bold cursor-pointer ${drawerTab === "menu" ? "bg-red-700 text-white" : "opacity-70"}`}
            >
              Moduły
            </button>
            <button
              type="button"
              onClick={() => setDrawerTab("sop")}
              className={`py-1.5 rounded-full text-xs font-bold cursor-pointer ${drawerTab === "sop" ? "bg-red-700 text-white" : "opacity-70"}`}
            >
              Spis SOP (16)
            </button>
          </div>
          <button
            type="button"
            onClick={() => { onClose?.(); onOpenSpotlight?.(); }}
            aria-label="Szukaj"
            className="safd-glass-icon-btn w-10 h-9 rounded-full flex items-center justify-center cursor-pointer"
          >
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
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => { setActiveTab(m.id); onClose?.(); }}
                    className={`w-full p-3 rounded-2xl text-left flex items-center gap-3 cursor-pointer ${active ? "safd-glass-tile-active" : "safd-glass-tile"}`}
                  >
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
              <button
                type="button"
                onClick={() => { onClose?.(); onOpenQuickTools?.("report"); }}
                className="w-full p-3 rounded-2xl text-left flex items-center gap-3 cursor-pointer safd-glass-tile mt-2"
              >
                <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[#e5c158]/20 text-[#e5c158]">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-tight">Generator Raportu & MIST</div>
                  <div className="text-[11px] opacity-65 truncate">Kopiuj na Discord / PDF / MAYDAY</div>
                </div>
              </button>
            </>
          ) : (
            <div className="space-y-2 pt-1">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Szukaj procedury..."
                  className="safd-glass-input w-full pl-9 pr-8 py-2 rounded-full text-xs"
                />
              </div>
              {filteredCats.map((cat) => {
                const open = !!q || expandedCat === cat.id;
                return (
                  <div key={cat.id} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setExpandedCat(open && !q ? null : cat.id)}
                      className="w-full px-3 py-2 rounded-xl safd-glass-tile flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-xs font-bold truncate">
                        <span className="font-mono text-[#e5c158] mr-1.5">{cat.number}.</span>
                        {cat.title}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] font-mono opacity-65">{cat.items.length}</span>
                        {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                    {open && (
                      <div className="pl-2 space-y-0.5">
                        {cat.items.map((art) => (
                          <button
                            key={art.id}
                            type="button"
                            onClick={() => { onSelectArticle(art.id); onClose?.(); }}
                            className={`w-full text-left px-2.5 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer ${
                              activeArticleId === art.id ? "safd-glass-tile-active font-bold" : "hover:bg-white/[0.06]"
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-60 shrink-0">{art.code}</span>
                            <span className="truncate">{art.shortTitle || art.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={`p-3 border-t ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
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
                className={`py-1.5 rounded-full text-[10.5px] font-mono font-bold cursor-pointer ${
                  theme === t.id ? "bg-red-700 text-white" : "opacity-75"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
