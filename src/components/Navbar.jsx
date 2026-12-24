import React, { useState, useRef, useEffect } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  Home,
  BookOpen,
  Truck,
  GraduationCap,
  Layers,
  ChevronDown,
  Search,
  FileText,
  Palette,
  Menu,
  X,
  Compass,
  Brain,
  BookMarked,
  CheckSquare,
  HelpCircle,
} from "lucide-react";

const PRIMARY_TABS = [
  { id: "dashboard", label: "Panel", fullLabel: "Panel Główny", icon: Home, accent: "#f87171", accentRgb: "248, 113, 113" },
  { id: "sop", label: "SOP", fullLabel: "Procedury SOP", icon: BookOpen, accent: "#e5c158", accentRgb: "229, 193, 88" },
  { id: "reports", label: "Raporty", fullLabel: "Raporty SAFD", icon: FileText, accent: "#e5c158", accentRgb: "229, 193, 88" },
  { id: "vehicles", label: "Pojazdy", fullLabel: "Baza Pojazdów SAFD", icon: Truck, accent: "#fb923c", accentRgb: "251, 146, 60" },
  { id: "academy", label: "Szkolenia", fullLabel: "Akademia & Szkolenia", icon: GraduationCap, accent: "#34d399", accentRgb: "52, 211, 153" },
];

const SECONDARY_TABS = [
  { id: "diagrams", label: "Schematy", desc: "Grafiki edukacyjne SVG", icon: Compass, accent: "#fb923c", accentRgb: "251, 146, 60" },
  { id: "checklists", label: "Checklisty", desc: "Służba, pojazd, SCBA, dowódcy", icon: CheckSquare, accent: "#38bdf8", accentRgb: "56, 189, 248" },
  { id: "glossary", label: "Słownik & FAQ", desc: "Pojęcia, skróty USA i pytania", icon: BookMarked, accent: "#a78bfa", accentRgb: "167, 139, 250" },
  { id: "probie", label: "Dla nowych", desc: "Podręcznik Probie Firefighter", icon: Brain, accent: "#facc15", accentRgb: "250, 204, 21" },
  { id: "scenarios", label: "Wezwania", desc: "16 kart wezwań alarmowych", icon: HelpCircle, accent: "#f472b6", accentRgb: "244, 114, 182" },
];

const ALL_TABS = [...PRIMARY_TABS, ...SECONDARY_TABS];

const THEME_OPTIONS = [
  { id: "dark", label: "Station 18", desc: "Czerwień, bordo i złoto", swatch: "#dc2626" },
  { id: "mono", label: "Czerń", desc: "Monochromatyczny", swatch: "#a1a1aa" },
  { id: "light", label: "Jasny", desc: "Dzienny biały", swatch: "#0ea5e9" },
  { id: "contrast", label: "Kontrast", desc: "Wysoki kontrast AAA", swatch: "#facc15" },
];

function GlassNavPill({ item, isActive, onClick, compact = false, showDesktopTooltip = true }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      aria-label={item.fullLabel || item.label}
      style={isActive ? { "--item-accent": item.accent, "--item-accent-rgb": item.accentRgb } : undefined}
      className={`group relative flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer select-none shrink-0 ${
        isActive
          ? compact
            ? "safd-glass-pill-active px-3 py-2"
            : "safd-glass-pill-active px-4 py-2"
          : "safd-glass-pill p-2.5"
      }`}
    >
      <Icon className="shrink-0 w-[17px] h-[17px]" strokeWidth={isActive ? 2.15 : 1.9} />
      <span
        className={`overflow-hidden whitespace-nowrap font-semibold tracking-wide transition-all duration-200 ${
          compact ? "text-[12px]" : "text-[12.5px]"
        } ${isActive ? "max-w-[120px] opacity-100 ml-1.5" : "max-w-0 opacity-0 ml-0"}`}
      >
        {item.label}
      </span>
      {showDesktopTooltip && !isActive && (
        <span
          role="tooltip"
          className="safd-glass-tooltip pointer-events-none hidden lg:block absolute top-full left-1/2 -translate-x-1/2 mt-2.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50"
        >
          {item.fullLabel || item.label}
        </span>
      )}
    </button>
  );
}

export default function Navbar({
  isDark,
  theme = "dark",
  setTheme,
  onOpenQuickTools,
  onOpenSpotlight,
  activeTab,
  setActiveTab,
  mobileMenuOpen,
  setMobileMenuOpen,
  totalArticles = 0,
}) {
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const moreRef = useRef(null);
  const themeRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreMenuOpen(false);
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeMenuOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setMoreMenuOpen(false);
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const activeMeta = ALL_TABS.find((t) => t.id === activeTab) || PRIMARY_TABS[0];
  const activeSecondary = SECONDARY_TABS.find((t) => t.id === activeTab);
  const isMono = theme === "mono";

  const handleSelect = (tabId) => {
    setActiveTab(tabId);
    setMoreMenuOpen(false);
  };

  return (
    <div
      className="safd-glass-nav-wrap sticky top-0 z-40 w-full px-2.5 sm:px-4 lg:px-6 pb-1.5 pointer-events-none no-print"
      style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))" }}
    >
      <nav
        aria-label="Główna nawigacja SAFD"
        style={isMono ? undefined : { "--nav-accent": activeMeta.accent, "--nav-accent-rgb": activeMeta.accentRgb }}
        className="safd-glass-nav pointer-events-auto max-w-[1380px] mx-auto rounded-full px-2 sm:px-3 py-1.5 flex items-center justify-between gap-1.5 sm:gap-2.5"
      >
        {/* LEFT: Brand */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              handleSelect("dashboard");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="SAFD Station 18 - Panel główny"
            className="flex items-center gap-2 rounded-full pl-0.5 pr-1 sm:pr-2 py-0.5 cursor-pointer select-none hover:opacity-95"
          >
            <BadgeLogo className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <div className="hidden sm:flex items-center gap-1.5">
              <span
                className="font-black tracking-tight text-sm lg:text-[15px] leading-none"
                style={
                  isMono
                    ? { color: "#f4f4f5" }
                    : isDark
                    ? { color: "#e5c158" }
                    : { color: "#991b1b" }
                }
              >
                SAFD
              </span>
              <span
                className={`hidden md:inline-block text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider border ${
                  isMono
                    ? "bg-white/10 border-white/15 text-zinc-200"
                    : isDark
                    ? "bg-red-600/20 border-red-400/30 text-red-200"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                ST. 18
              </span>
            </div>
          </button>
          <div className="hidden sm:block h-5 w-px safd-glass-divider shrink-0" />
        </div>

        {/* CENTER: Desktop pills */}
        <div className="hidden lg:flex items-center gap-1">
          {PRIMARY_TABS.map((item) => (
            <GlassNavPill
              key={item.id}
              item={item}
              isActive={activeTab === item.id}
              onClick={() => handleSelect(item.id)}
            />
          ))}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => {
                setMoreMenuOpen((v) => !v);
                setThemeMenuOpen(false);
              }}
              aria-expanded={moreMenuOpen}
              aria-haspopup="menu"
              style={
                activeSecondary
                  ? { "--item-accent": activeSecondary.accent, "--item-accent-rgb": activeSecondary.accentRgb }
                  : undefined
              }
              className={`flex items-center gap-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer select-none whitespace-nowrap ${
                activeSecondary ? "safd-glass-pill-active px-3.5 py-2" : "safd-glass-pill px-3 py-2"
              }`}
            >
              {activeSecondary ? (
                <>
                  <activeSecondary.icon className="w-4 h-4 shrink-0" />
                  <span>{activeSecondary.label}</span>
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Więcej</span>
                </>
              )}
              <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${moreMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {moreMenuOpen && (
              <div
                role="menu"
                className="safd-glass-popover absolute left-1/2 -translate-x-1/2 mt-3 w-64 p-1.5 rounded-2xl z-50 animate-fadeIn"
              >
                <div className={`px-2.5 py-1.5 flex items-center justify-between border-b mb-1 ${isDark ? "border-white/10" : "border-slate-900/10"}`}>
                  <span className="text-[10px] font-mono uppercase tracking-wider font-bold opacity-65">
                    Moduły SAFD
                  </span>
                  <span className="text-[10px] font-mono opacity-55">{totalArticles} rozdz. SOP</span>
                </div>
                <div className="space-y-0.5">
                  {SECONDARY_TABS.map((item) => {
                    const Icon = item.icon;
                    const isItemActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelect(item.id)}
                        style={isItemActive ? { "--item-accent": item.accent, "--item-accent-rgb": item.accentRgb } : undefined}
                        className={`w-full px-2.5 py-2 rounded-xl text-xs transition-all flex items-center justify-between gap-2 text-left cursor-pointer ${
                          isItemActive
                            ? "safd-glass-pill-active font-bold"
                            : isDark
                            ? "hover:bg-white/[0.07] text-gray-200"
                            : "hover:bg-slate-900/5 text-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `rgba(${item.accentRgb}, 0.16)`, color: item.accent }}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <div className="min-w-0">
                            <div className="font-semibold leading-tight truncate">{item.label}</div>
                            <div className="text-[10px] opacity-65 truncate mt-0.5">{item.desc}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CENTER: Mobile compact dock */}
        <div className="flex lg:hidden items-center gap-1 min-w-0">
          <GlassNavPill item={PRIMARY_TABS[0]} isActive={activeTab === "dashboard"} onClick={() => handleSelect("dashboard")} compact showDesktopTooltip={false} />
          <GlassNavPill item={PRIMARY_TABS[1]} isActive={activeTab === "sop"} onClick={() => handleSelect("sop")} compact showDesktopTooltip={false} />
          <GlassNavPill item={PRIMARY_TABS[2]} isActive={activeTab === "vehicles"} onClick={() => handleSelect("vehicles")} compact showDesktopTooltip={false} />
        </div>

        {/* RIGHT: Utilities */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenSpotlight?.()}
            aria-label="Szukaj w bazie SOP (Ctrl+K)"
            title="Szukaj w SOP [Ctrl + K]"
            className="safd-glass-icon-btn flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-2 cursor-pointer"
          >
            <Search className={`w-4 h-4 shrink-0 ${isDark && !isMono ? "text-[#e5c158]" : ""}`} />
            <span className="hidden xl:inline text-xs font-medium opacity-80">Szukaj</span>
            <kbd className="hidden xl:inline text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-black/25 border border-white/10 opacity-75">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => onOpenQuickTools?.("report")}
            aria-label="Szybkie narzędzia i raport"
            title="Generator raportu, MIST, MAYDAY"
            className="hidden sm:flex safd-glass-icon-btn items-center gap-1.5 rounded-full px-3 py-2 cursor-pointer text-xs font-semibold"
          >
            <FileText className={`w-4 h-4 shrink-0 ${isDark && !isMono ? "text-red-400" : ""}`} />
            <span className="hidden md:inline">Narzędzia</span>
          </button>

          {/* Theme Switcher */}
          <div className="relative" ref={themeRef}>
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((v) => !v);
                setMoreMenuOpen(false);
              }}
              aria-label="Zmień motyw kolorystyczny"
              title="Motyw kolorystyczny"
              className="safd-glass-icon-btn p-2 rounded-full cursor-pointer flex items-center justify-center"
            >
              <Palette className="w-4 h-4" />
            </button>
            {themeMenuOpen && (
              <div className="safd-glass-popover absolute right-0 mt-3 w-52 p-1.5 rounded-2xl z-50 animate-fadeIn">
                <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider font-bold opacity-60">
                  Motyw
                </div>
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setTheme?.(opt.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-2 rounded-xl text-left text-xs flex items-center gap-2.5 cursor-pointer ${
                      theme === opt.id ? "safd-glass-pill-active font-bold" : isDark ? "hover:bg-white/[0.07]" : "hover:bg-slate-900/5"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full shrink-0 border border-white/25" style={{ backgroundColor: opt.swatch }} />
                    <div className="min-w-0">
                      <div className="font-semibold leading-tight">{opt.label}</div>
                      <div className="text-[10px] opacity-65">{opt.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen?.(!mobileMenuOpen)}
            aria-label="Otwórz menu mobilne"
            className="lg:hidden safd-glass-icon-btn p-2 rounded-full cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>
    </div>
  );
}
