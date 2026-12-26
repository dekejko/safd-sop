import React, { useState, useMemo, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MobileDrawer from "./components/MobileDrawer";
import TacticalHeroSection from "./components/TacticalHeroSection";
import ChapterView from "./components/ChapterView";
import DashboardView from "./components/DashboardView";
import VehiclesView from "./components/VehiclesView";
import ReportsView from "./components/ReportsView";
import ScenariosView from "./components/ScenariosView";
import DiagramsView from "./components/DiagramsView";
import GlossaryView from "./components/GlossaryView";
import ChecklistsView from "./components/ChecklistsView";
import AcademyView from "./components/AcademyView";
import AudiobooksView from "./components/AudiobooksView";
import QuickToolsModal from "./components/QuickToolsModal";
import ToastNotification from "./components/ToastNotification";
import BadgeLogo from "./components/BadgeLogo";
import ImageLightbox from "./components/ImageLightbox";
import SpotlightSearchModal from "./components/SpotlightSearchModal";
import { SOP_GROUPS, ALL_CHAPTERS, VEHICLES_CATALOG, CALLOUT_SCENARIOS, SAFD_METADATA } from "./data/sopData";
import { ArrowUp, BookOpen, ChevronLeft, ChevronRight, FileText } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeChapterId, setActiveChapterId] = useState(() => ALL_CHAPTERS[0]?.id || "ch-101");
  const [activeReportId, setActiveReportId] = useState("");
  const [highlightQuery, setHighlightQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [quickToolsOpen, setQuickToolsOpen] = useState(false);
  const [quickToolsTab, setQuickToolsTab] = useState("report");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSecId, setActiveSecId] = useState("");

  const [fontScale, setFontScale] = useState(() => {
    try {
      const s = localStorage.getItem("safd_font_scale");
      return s === "sm" || s === "lg" ? s : "md";
    } catch { return "md"; }
  });

  const [pinnedIds, setPinnedIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("safd_pinned_chapters") || "[]"); } catch { return []; }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const urlTheme = new URLSearchParams(window.location.search).get("theme");
      if (["dark", "blood", "crimson", "mono", "light", "contrast"].includes(urlTheme)) return urlTheme;
      const s = localStorage.getItem("safd_theme");
      return ["dark", "blood", "crimson", "mono", "light", "contrast"].includes(s) ? s : "dark";
    } catch { return "dark"; }
  });

  const isDark = theme !== "light" && theme !== "crimson";

  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.remove("dark", "light", "theme-mono", "theme-contrast", "theme-crimson", "theme-blood");
      if (theme === "light") root.classList.add("light");
      else if (theme === "crimson") root.classList.add("light", "theme-crimson");
      else if (theme === "blood") root.classList.add("dark", "theme-blood");
      else if (theme === "mono") root.classList.add("dark", "theme-mono");
      else if (theme === "contrast") root.classList.add("dark", "theme-contrast");
      else root.classList.add("dark");
      localStorage.setItem("safd_theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem("safd_font_scale", fontScale); } catch {}
  }, [fontScale]);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      if (hash === "reports" || hash.startsWith("reports/")) {
        setActiveTab("reports");
        setActiveReportId(hash.startsWith("reports/") ? hash.slice("reports/".length) : "");
      } else if (ALL_CHAPTERS.some((c) => c.id === hash)) {
        setActiveChapterId(hash);
        setActiveTab("sop");
      } else if (["dashboard", "sop", "vehicles", "scenarios", "diagrams", "glossary", "checklists", "academy", "probie", "audiobooks"].includes(hash)) {
        setActiveTab(hash);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const currentIdx = useMemo(() => ALL_CHAPTERS.findIndex((c) => c.id === activeChapterId), [activeChapterId]);
  const currentChapter = ALL_CHAPTERS[currentIdx] || ALL_CHAPTERS[0];
  const currentGroup = useMemo(() => SOP_GROUPS.find((g) => g.id === currentChapter?.groupId), [currentChapter]);
  const prevChapter = currentIdx > 0 ? ALL_CHAPTERS[currentIdx - 1] : null;
  const nextChapter = currentIdx >= 0 && currentIdx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[currentIdx + 1] : null;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 380);
      if (activeTab === "sop" && currentChapter?.sections?.length) {
        let cur = currentChapter.sections[0].id;
        for (const s of currentChapter.sections) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= 165) cur = s.id;
        }
        setActiveSecId(cur);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeTab, currentChapter]);

  const showToast = (message) => setToast({ message });

  const togglePin = (id) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("safd_pinned_chapters", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const handleSelectChapter = (chapterId, query = "", sectionId = "") => {
    if (!chapterId) return;
    setActiveChapterId(chapterId);
    setHighlightQuery(query);
    setActiveTab("sop");
    try { window.history.replaceState(null, "", `#${chapterId}`); } catch {}
    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 40);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setHighlightQuery("");
    if (tabId !== "reports") setActiveReportId("");
    try { window.history.replaceState(null, "", tabId === "dashboard" ? window.location.pathname : `#${tabId}`); } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectReportId = (id) => {
    setActiveReportId(id || "");
    try { window.history.replaceState(null, "", id ? `#reports/${id}` : "#reports"); } catch {}
  };

  const handleOpenQuickTools = (tab = "report") => {
    setQuickToolsTab(tab);
    setQuickToolsOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col relative">
      <div className="safd-bg-photo" aria-hidden="true" />
      <div className="relative z-10 min-h-dvh flex flex-col">
      <Navbar
        isDark={isDark}
        theme={theme}
        setTheme={setTheme}
        onOpenQuickTools={handleOpenQuickTools}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        totalArticles={ALL_CHAPTERS.length}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        groups={SOP_GROUPS}
        chapters={ALL_CHAPTERS}
        activeChapterId={activeChapterId}
        onSelectChapter={handleSelectChapter}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onOpenQuickTools={handleOpenQuickTools}
        isDark={isDark}
        theme={theme}
        setTheme={setTheme}
      />

      <div className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 pt-3 pb-12">
        {activeTab === "sop" && <TacticalHeroSection isDark={isDark} theme={theme} setActiveTab={handleTabChange} />}

        <div className="flex items-start gap-4 lg:gap-5 xl:gap-6">
          {activeTab === "sop" && !sidebarCollapsed && (
            <Sidebar
              groups={SOP_GROUPS}
              chapters={ALL_CHAPTERS}
              activeChapterId={activeChapterId}
              pinnedIds={pinnedIds}
              onSelectChapter={handleSelectChapter}
              activeTab={activeTab}
              setActiveTab={handleTabChange}
              onOpenQuickTools={handleOpenQuickTools}
              isDark={isDark}
              theme={theme}
              setTheme={setTheme}
            />
          )}

          <main className="flex-1 min-w-0">
            {activeTab === "dashboard" && (
              <DashboardView
                isDark={isDark}
                theme={theme}
                groups={SOP_GROUPS}
                chapters={ALL_CHAPTERS}
                setActiveTab={handleTabChange}
                onSelectChapter={handleSelectChapter}
                onOpenSpotlight={() => setSpotlightOpen(true)}
                onShowToast={showToast}
              />
            )}

            {activeTab === "sop" && currentChapter && (
              <div className="max-w-[840px] mx-auto w-full">
                <div className="safd-glass-panel p-3 rounded-[20px] mb-4 flex flex-wrap items-center justify-between gap-2 no-print">
                  <div className="flex items-center gap-2 min-w-0 text-xs">
                    <button type="button" onClick={() => setSidebarCollapsed((v) => !v)} className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold safd-glass-icon-btn cursor-pointer shrink-0">
                      <BookOpen className="w-3.5 h-3.5 text-[#e5c158]" />
                      <span>{sidebarCollapsed ? "Pokaż spis" : "Zwiń spis"}</span>
                    </button>
                    <span className="font-mono font-bold text-[#e5c158] shrink-0">SOP {currentChapter.code}</span>
                    <span className="opacity-45">/</span>
                    <span className="truncate font-semibold">{currentChapter.shortTitle || currentChapter.title}</span>
                  </div>
                  <div className="safd-glass-segment inline-flex items-center rounded-full p-0.5 text-[10.5px] font-mono font-bold">
                    <button type="button" onClick={() => setFontScale((s) => (s === "lg" ? "md" : "sm"))} className="px-2 py-1 rounded-full cursor-pointer hover:bg-white/10">A-</button>
                    <span className="px-1.5 text-[#e5c158]">{fontScale === "sm" ? "Mała" : fontScale === "lg" ? "Duża" : "Średnia"}</span>
                    <button type="button" onClick={() => setFontScale((s) => (s === "sm" ? "md" : "lg"))} className="px-2 py-1 rounded-full cursor-pointer hover:bg-white/10">A+</button>
                  </div>
                </div>

                <div className="lg:hidden safd-glass-sticky sticky top-[62px] z-30 mb-4 p-1.5 rounded-full flex items-center gap-1.5 no-print">
                  <button type="button" disabled={!prevChapter} onClick={() => prevChapter && handleSelectChapter(prevChapter.id)} className="w-9 h-9 rounded-full safd-glass-icon-btn flex items-center justify-center disabled:opacity-35 cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => setMobileMenuOpen(true)} className="flex-1 min-w-0 px-3 py-1.5 rounded-full safd-glass-tile text-xs font-bold truncate text-center cursor-pointer">
                    {currentChapter.code} - {currentChapter.shortTitle || currentChapter.title}
                  </button>
                  <button type="button" disabled={!nextChapter} onClick={() => nextChapter && handleSelectChapter(nextChapter.id)} className="w-9 h-9 rounded-full safd-glass-icon-btn flex items-center justify-center disabled:opacity-35 cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div key={currentChapter.id} className="animate-fadeIn">
                  <ChapterView
                    chapter={currentChapter}
                    group={currentGroup}
                    isDark={isDark}
                    fontScale={fontScale}
                    isPinned={pinnedIds.includes(currentChapter.id)}
                    onTogglePin={() => togglePin(currentChapter.id)}
                    onOpenLightbox={setLightboxItem}
                    onShowToast={showToast}
                    onOpenAudiobooks={() => handleTabChange("audiobooks")}
                    highlightQuery={highlightQuery}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 no-print">
                  {prevChapter ? (
                    <button type="button" onClick={() => handleSelectChapter(prevChapter.id)} className="safd-glass-tile p-4 rounded-2xl text-left cursor-pointer group">
                      <span className="text-[10px] font-mono text-[#e5c158] uppercase tracking-wider block mb-1">← Poprzedni rozdział</span>
                      <span className={`text-sm font-bold block ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>{prevChapter.code}: {prevChapter.shortTitle || prevChapter.title}</span>
                    </button>
                  ) : <div />}
                  {nextChapter ? (
                    <button type="button" onClick={() => handleSelectChapter(nextChapter.id)} className="safd-glass-tile p-4 rounded-2xl text-right cursor-pointer group">
                      <span className="text-[10px] font-mono text-[#e5c158] uppercase tracking-wider block mb-1">Następny rozdział →</span>
                      <span className={`text-sm font-bold block ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>{nextChapter.code}: {nextChapter.shortTitle || nextChapter.title}</span>
                    </button>
                  ) : <div />}
                </div>
              </div>
            )}

            {activeTab === "vehicles" && (
              <VehiclesView
                vehicles={VEHICLES_CATALOG}
                isDark={isDark}
                onOpenLightbox={setLightboxItem}
                onOpenAudiobooks={() => handleTabChange("audiobooks")}
              />
            )}

            {activeTab === "reports" && (
              <ReportsView
                isDark={isDark}
                initialReportId={activeReportId}
                onSelectReportId={handleSelectReportId}
                onOpenLightbox={setLightboxItem}
                onShowToast={showToast}
              />
            )}

            {activeTab === "scenarios" && (
              <ScenariosView scenarios={CALLOUT_SCENARIOS} isDark={isDark} onOpenLightbox={setLightboxItem} onShowToast={showToast} />
            )}

            {activeTab === "diagrams" && (
              <DiagramsView isDark={isDark} onOpenLightbox={setLightboxItem} />
            )}

            {activeTab === "glossary" && (
              <GlossaryView isDark={isDark} />
            )}

            {activeTab === "checklists" && (
              <ChecklistsView isDark={isDark} />
            )}

            {(activeTab === "academy" || activeTab === "probie") && (
              <AcademyView
                isDark={isDark}
                initialTab={activeTab === "probie" ? "probie" : "divisions"}
                onOpenLightbox={setLightboxItem}
                onSelectChapter={handleSelectChapter}
                onShowToast={showToast}
                onOpenAudiobooks={() => handleTabChange("audiobooks")}
              />
            )}

            {activeTab === "audiobooks" && (
              <AudiobooksView
                isDark={isDark}
                onSelectChapter={handleSelectChapter}
                onOpenDivision={() => handleTabChange("academy")}
              />
            )}
          </main>

          {/* Dynamic Right TOC generated from currentChapter.sections */}
          {activeTab === "sop" && !sidebarCollapsed && currentChapter?.sections?.length > 1 && (
            <aside className="hidden xl:block w-[216px] shrink-0 sticky top-[78px] no-print">
              <div className="p-3.5 rounded-[22px] safd-glass-panel">
                <div className="text-[10px] font-mono font-black uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-[#e5c158]">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Na tej stronie</span>
                </div>
                <nav className="space-y-1">
                  {currentChapter.sections.map((s, idx) => {
                    const isAct = activeSecId === s.id;
                    return (
                      <a
                        key={s.id || idx}
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveSecId(s.id);
                          const el = document.getElementById(s.id);
                          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
                        }}
                        className={`block text-xs py-1.5 px-2.5 rounded-xl leading-snug transition-colors ${isAct ? "safd-glass-pill-active font-bold" : "opacity-75 hover:opacity-100 hover:bg-white/[0.06]"}`}
                      >
                        <span className="font-mono mr-1.5 text-[#e5c158]">{idx + 1}.</span>
                        {s.title}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </div>

      <footer className="safd-glass-panel mt-auto border-x-0 border-b-0 py-6 no-print">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
          <div className="mx-auto w-14 h-14">
            <BadgeLogo className="w-full h-full" />
          </div>
          <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#e5c158]">
            {SAFD_METADATA.name} • {SAFD_METADATA.station} • {SAFD_METADATA.documentType}
          </h4>
          <p className="text-[11px] opacity-75 max-w-2xl mx-auto leading-relaxed">{SAFD_METADATA.rpDisclaimer}</p>
          <div className="text-[10.5px] font-mono opacity-65">
            Site by <span className="text-[#e5c158] font-bold">Dekejko</span> • {SAFD_METADATA.version} • {SAFD_METADATA.lastUpdated}
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Wróć na górę strony" className="w-11 h-11 flex items-center justify-center safd-glass-sticky fixed bottom-5 right-4 z-30 rounded-full text-[#e5c158] cursor-pointer no-print">
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <ToastNotification toast={toast} onClose={() => setToast(null)} />
      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>
      <SpotlightSearchModal
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        chapters={ALL_CHAPTERS}
        groups={SOP_GROUPS}
        onSelectChapter={handleSelectChapter}
        onNavigateTab={handleTabChange}
        isDark={isDark}
      />
      {quickToolsOpen && (
        <QuickToolsModal
          isOpen={quickToolsOpen}
          onClose={() => setQuickToolsOpen(false)}
          initialTab={quickToolsTab}
          isDark={isDark}
          onShowToast={showToast}
          onReportPublished={(rep) => {
            setQuickToolsOpen(false);
            setActiveTab("reports");
            setActiveReportId(rep.id);
            try { window.history.replaceState(null, "", `#reports/${rep.id}`); } catch {}
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
    </div>
  );
}
