import React, { useState, useMemo, useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MobileDrawer from "./components/MobileDrawer";
import TacticalHeroSection from "./components/TacticalHeroSection";
import ArticleView from "./components/ArticleView";
import DashboardView from "./components/DashboardView";
import ToastNotification from "./components/ToastNotification";
import BadgeLogo from "./components/BadgeLogo";
import ImageLightbox from "./components/ImageLightbox";
import SpotlightSearchModal from "./components/SpotlightSearchModal";
import { CATEGORIES, ALL_ARTICLES, VEHICLES_LIST, SCENARIOS_LIST, SAFD_METADATA } from "./data/sopData";
import { ArrowUp, BookOpen, ChevronLeft, ChevronRight, FileText } from "lucide-react";

const VehiclesView = lazy(() => import("./components/VehiclesView"));
const ScenariosView = lazy(() => import("./components/ScenariosView"));
const DiagramsView = lazy(() => import("./components/DiagramsView"));
const GlossaryView = lazy(() => import("./components/GlossaryView"));
const ChecklistsView = lazy(() => import("./components/ChecklistsView"));
const AcademyView = lazy(() => import("./components/AcademyView"));
const QuickToolsModal = lazy(() => import("./components/QuickToolsModal"));

const ARTICLE_TOC = [
  { num: 1, title: "Podstawowe informacje i cel" },
  { num: 2, title: "Zastosowanie" },
  { num: 3, title: "Wymagane wyposażenie" },
  { num: 4, title: "Schemat postępowania" },
  { num: 5, title: "Szczegółowy opis etapów" },
  { num: 6, title: "Bezpieczeństwo i ograniczenia" },
  { num: 7, title: "Przykład RolePlay (FiveM)" },
  { num: 8, title: "Najczęstsze błędy" },
  { num: 9, title: "Źródła informacji" },
];

function ModuleLoader() {
  return (
    <div className="py-20 flex flex-col items-center justify-center gap-3 text-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#e5c158] border-t-transparent animate-spin" />
      <span className="text-xs font-mono uppercase tracking-wider text-[#e5c158]/80">Ładowanie modułu SAFD...</span>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeArticleId, setActiveArticleId] = useState(() => ALL_ARTICLES[0]?.id || "cat01-czym-jest-safd");
  const [highlightQuery, setHighlightQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [quickToolsOpen, setQuickToolsOpen] = useState(false);
  const [quickToolsTab, setQuickToolsTab] = useState("report");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSecNum, setActiveSecNum] = useState(1);

  const [fontScale, setFontScale] = useState(() => {
    try {
      const s = localStorage.getItem("safd_font_scale");
      return s === "sm" || s === "lg" ? s : "md";
    } catch { return "md"; }
  });

  const [pinnedIds, setPinnedIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("safd_pinned_articles") || "[]"); } catch { return []; }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const s = localStorage.getItem("safd_theme");
      return ["dark", "mono", "light", "contrast"].includes(s) ? s : "dark";
    } catch { return "dark"; }
  });

  const isDark = theme !== "light";

  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.remove("dark", "light", "theme-mono", "theme-contrast");
      if (theme === "light") root.classList.add("light");
      else if (theme === "mono") root.classList.add("dark", "theme-mono");
      else if (theme === "contrast") root.classList.add("dark", "theme-contrast");
      else root.classList.add("dark");
      localStorage.setItem("safd_theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem("safd_font_scale", fontScale); } catch {}
  }, [fontScale]);

  // Restore article from URL hash on load
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    if (ALL_ARTICLES.some((a) => a.id === hash)) {
      setActiveArticleId(hash);
      setActiveTab("sop");
    } else if (["dashboard", "sop", "vehicles", "scenarios", "diagrams", "glossary", "checklists", "academy", "probie"].includes(hash)) {
      setActiveTab(hash);
    }
  }, []);

  // Ctrl+K / Cmd+K global search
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

  // Back to top & right TOC scroll spy
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 380);
      if (activeTab === "sop") {
        let cur = 1;
        for (const t of ARTICLE_TOC) {
          const el = document.getElementById(`${activeArticleId}-sec-${t.num}`);
          if (el && el.getBoundingClientRect().top <= 165) cur = t.num;
        }
        setActiveSecNum(cur);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeTab, activeArticleId]);

  const showToast = (message) => setToast({ message });

  const togglePin = (id) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("safd_pinned_articles", JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const handleSelectArticle = (articleId, query = "") => {
    if (!articleId) return;
    setActiveArticleId(articleId);
    setHighlightQuery(query);
    setActiveTab("sop");
    try { window.history.replaceState(null, "", `#${articleId}`); } catch {}
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setHighlightQuery("");
    try { window.history.replaceState(null, "", tabId === "dashboard" ? window.location.pathname : `#${tabId}`); } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenQuickTools = (tab = "report") => {
    setQuickToolsTab(tab);
    setQuickToolsOpen(true);
  };

  const currentIdx = useMemo(() => ALL_ARTICLES.findIndex((a) => a.id === activeArticleId), [activeArticleId]);
  const currentArticle = ALL_ARTICLES[currentIdx] || ALL_ARTICLES[0];
  const currentCategory = useMemo(() => CATEGORIES.find((c) => c.id === currentArticle?.categoryId), [currentArticle]);
  const prevArticle = currentIdx > 0 ? ALL_ARTICLES[currentIdx - 1] : null;
  const nextArticle = currentIdx >= 0 && currentIdx < ALL_ARTICLES.length - 1 ? ALL_ARTICLES[currentIdx + 1] : null;

  return (
    <div className="min-h-dvh flex flex-col relative z-10">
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
        totalArticles={ALL_ARTICLES.length}
      />

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categories={CATEGORIES}
        articles={ALL_ARTICLES}
        activeArticleId={activeArticleId}
        onSelectArticle={handleSelectArticle}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onOpenQuickTools={handleOpenQuickTools}
        isDark={isDark}
        theme={theme}
        setTheme={setTheme}
      />

      <div className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 pt-3 pb-12">
        {activeTab === "sop" && (
          <TacticalHeroSection isDark={isDark} theme={theme} setActiveTab={handleTabChange} />
        )}

        <div className="flex items-start gap-4 lg:gap-5 xl:gap-6">
          {activeTab === "sop" && !sidebarCollapsed && (
            <Sidebar
              categories={CATEGORIES}
              articles={ALL_ARTICLES}
              activeArticleId={activeArticleId}
              pinnedIds={pinnedIds}
              onSelectArticle={handleSelectArticle}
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
                categories={CATEGORIES}
                articles={ALL_ARTICLES}
                setActiveTab={handleTabChange}
                onSelectArticle={handleSelectArticle}
                onOpenSpotlight={() => setSpotlightOpen(true)}
                onShowToast={showToast}
              />
            )}

            {activeTab === "sop" && currentArticle && (
              <div className="max-w-[820px] mx-auto w-full">
                {/* Reading Controls Bar */}
                <div className="safd-glass-panel p-3 rounded-[20px] mb-4 flex flex-wrap items-center justify-between gap-2 no-print">
                  <div className="flex items-center gap-2 min-w-0 text-xs">
                    <button
                      type="button"
                      onClick={() => setSidebarCollapsed((v) => !v)}
                      className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold safd-glass-icon-btn cursor-pointer shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#e5c158]" />
                      <span>{sidebarCollapsed ? "Pokaż spis" : "Zwiń spis"}</span>
                    </button>
                    <span className="font-mono font-bold text-[#e5c158] shrink-0">Kat. {currentCategory?.number}</span>
                    <span className="opacity-45">/</span>
                    <span className="truncate font-semibold">{currentArticle.shortTitle || currentArticle.title}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="safd-glass-segment inline-flex items-center rounded-full p-0.5 text-[10.5px] font-mono font-bold">
                      <button type="button" onClick={() => setFontScale((s) => (s === "lg" ? "md" : "sm"))} className="px-2 py-1 rounded-full cursor-pointer hover:bg-white/10">A-</button>
                      <span className="px-1.5 text-[#e5c158]">{fontScale === "sm" ? "Mała" : fontScale === "lg" ? "Duża" : "Średnia"}</span>
                      <button type="button" onClick={() => setFontScale((s) => (s === "sm" ? "md" : "lg"))} className="px-2 py-1 rounded-full cursor-pointer hover:bg-white/10">A+</button>
                    </div>
                  </div>
                </div>

                {/* Mobile sticky prev/next */}
                <div className="lg:hidden safd-glass-sticky sticky top-[62px] z-30 mb-4 p-1.5 rounded-full flex items-center gap-1.5 no-print">
                  <button type="button" disabled={!prevArticle} onClick={() => prevArticle && handleSelectArticle(prevArticle.id)} className="w-9 h-9 rounded-full safd-glass-icon-btn flex items-center justify-center disabled:opacity-35 cursor-pointer">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button type="button" onClick={() => setMobileMenuOpen(true)} className="flex-1 min-w-0 px-3 py-1.5 rounded-full safd-glass-tile text-xs font-bold truncate text-center cursor-pointer">
                    {currentArticle.code} — {currentArticle.shortTitle || currentArticle.title}
                  </button>
                  <button type="button" disabled={!nextArticle} onClick={() => nextArticle && handleSelectArticle(nextArticle.id)} className="w-9 h-9 rounded-full safd-glass-icon-btn flex items-center justify-center disabled:opacity-35 cursor-pointer">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <ArticleView
                  article={currentArticle}
                  category={currentCategory}
                  allArticles={ALL_ARTICLES}
                  isDark={isDark}
                  fontScale={fontScale}
                  isPinned={pinnedIds.includes(currentArticle.id)}
                  onTogglePin={() => togglePin(currentArticle.id)}
                  onSelectArticle={handleSelectArticle}
                  onOpenLightbox={setLightboxItem}
                  onShowToast={showToast}
                  highlightQuery={highlightQuery}
                />

                {/* Prev / Next Navigation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 no-print">
                  {prevArticle ? (
                    <button type="button" onClick={() => handleSelectArticle(prevArticle.id)} className="safd-glass-tile p-4 rounded-2xl text-left cursor-pointer group">
                      <span className="text-[10px] font-mono text-[#e5c158] uppercase tracking-wider block mb-1">← Poprzedni artykuł</span>
                      <span className={`text-sm font-bold block ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                        {prevArticle.code}: {prevArticle.shortTitle || prevArticle.title}
                      </span>
                    </button>
                  ) : <div />}
                  {nextArticle ? (
                    <button type="button" onClick={() => handleSelectArticle(nextArticle.id)} className="safd-glass-tile p-4 rounded-2xl text-right cursor-pointer group">
                      <span className="text-[10px] font-mono text-[#e5c158] uppercase tracking-wider block mb-1">Następny artykuł →</span>
                      <span className={`text-sm font-bold block ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                        {nextArticle.code}: {nextArticle.shortTitle || nextArticle.title}
                      </span>
                    </button>
                  ) : <div />}
                </div>
              </div>
            )}

            {activeTab === "vehicles" && (
              <Suspense fallback={<ModuleLoader />}>
                <VehiclesView vehicles={VEHICLES_LIST} isDark={isDark} onSelectArticle={handleSelectArticle} />
              </Suspense>
            )}

            {activeTab === "scenarios" && (
              <Suspense fallback={<ModuleLoader />}>
                <ScenariosView scenarios={SCENARIOS_LIST} isDark={isDark} onSelectArticle={handleSelectArticle} />
              </Suspense>
            )}

            {activeTab === "diagrams" && (
              <Suspense fallback={<ModuleLoader />}>
                <DiagramsView isDark={isDark} onOpenLightbox={setLightboxItem} />
              </Suspense>
            )}

            {activeTab === "glossary" && (
              <Suspense fallback={<ModuleLoader />}>
                <GlossaryView isDark={isDark} />
              </Suspense>
            )}

            {activeTab === "checklists" && (
              <Suspense fallback={<ModuleLoader />}>
                <ChecklistsView isDark={isDark} />
              </Suspense>
            )}

            {(activeTab === "academy" || activeTab === "probie") && (
              <Suspense fallback={<ModuleLoader />}>
                <AcademyView isDark={isDark} initialTab={activeTab === "probie" ? "probie" : "flashcards"} />
              </Suspense>
            )}
          </main>

          {/* Right TOC "Na tej stronie" (1:1 SASPR layout) */}
          {activeTab === "sop" && !sidebarCollapsed && (
            <aside className="hidden xl:block w-[216px] shrink-0 sticky top-[78px] no-print">
              <div className="p-3.5 rounded-[22px] safd-glass-panel">
                <div className="text-[10px] font-mono font-black uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-[#e5c158]">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Na tej stronie</span>
                </div>
                <nav className="space-y-1">
                  {ARTICLE_TOC.map((t) => {
                    const isAct = activeSecNum === t.num;
                    return (
                      <a
                        key={t.num}
                        href={`#${activeArticleId}-sec-${t.num}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveSecNum(t.num);
                          const el = document.getElementById(`${activeArticleId}-sec-${t.num}`);
                          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
                        }}
                        className={`block text-xs py-1.5 px-2.5 rounded-xl leading-snug transition-colors ${
                          isAct ? "safd-glass-pill-active font-bold" : "opacity-75 hover:opacity-100 hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className="font-mono mr-1.5 text-[#e5c158]">{t.num}.</span>
                        {t.title}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="safd-glass-panel mt-auto border-x-0 border-b-0 py-6 no-print">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
          <div className="mx-auto w-14 h-14">
            <BadgeLogo className="w-full h-full" />
          </div>
          <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#e5c158]">
            {SAFD_METADATA.name} • {SAFD_METADATA.station} • {SAFD_METADATA.documentType}
          </h4>
          <p className="text-[11px] opacity-70 max-w-2xl mx-auto leading-relaxed">
            {SAFD_METADATA.rpDisclaimer}
          </p>
          <div className="text-[10px] font-mono opacity-55">
            {SAFD_METADATA.version} • Aktualizacja: {SAFD_METADATA.lastUpdated} • Zdjęcia rzeczywiste: Wikimedia Commons (licencje CC / Public Domain)
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Wróć na górę strony"
          className="w-11 h-11 flex items-center justify-center safd-glass-sticky fixed bottom-5 right-4 z-30 rounded-full text-[#e5c158] cursor-pointer no-print"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <ToastNotification toast={toast} onClose={() => setToast(null)} />
      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <SpotlightSearchModal
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        articles={ALL_ARTICLES}
        categories={CATEGORIES}
        onSelectArticle={handleSelectArticle}
        onNavigateTab={handleTabChange}
        isDark={isDark}
      />
      {quickToolsOpen && (
        <Suspense fallback={null}>
          <QuickToolsModal
            isOpen={quickToolsOpen}
            onClose={() => setQuickToolsOpen(false)}
            initialTab={quickToolsTab}
            isDark={isDark}
            onShowToast={showToast}
          />
        </Suspense>
      )}
    </div>
  );
}
