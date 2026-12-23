import React, { useState, useEffect, useMemo, useRef } from "react";
import { Search, X, BookOpen, Truck, Compass, BookMarked, ArrowRight } from "lucide-react";
import { normalizeText } from "../utils/textHighlighter";
import { GLOSSARY_TERMS, US_ACRONYMS } from "../data/glossaryData";
import { SCHEMATICS_CATALOG } from "./FireSchematicsSvg";

export default function SpotlightSearchModal({
  isOpen,
  onClose,
  articles = [],
  categories = [],
  onSelectArticle,
  onNavigateTab,
  isDark,
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const catMap = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);

  const results = useMemo(() => {
    const q = normalizeText(query);
    if (!q) {
      return [
        { type: "article", id: "cat03-scba", title: "Aparat ochrony dróg oddechowych SCBA", sub: "Kat. 03 • Wyposażenie strażaka", code: "3.6" },
        { type: "article", id: "cat04-fire-engine", title: "Fire Engine (Podstawowy wóz gaśniczy)", sub: "Kat. 04 • Pojazdy SAFD", code: "4.1" },
        { type: "article", id: "cat06-ics", title: "Incident Command System (ICS / NIMS)", sub: "Kat. 06 • System dowodzenia", code: "6.1" },
        { type: "article", id: "cat10-rko-aed", title: "RKO i defibrylator AED (wytyczne AHA)", sub: "Kat. 10 • Ratownictwo medyczne", code: "10.7" },
        { type: "article", id: "cat11-lces", title: "System bezpieczeństwa LCES (Wildland)", sub: "Kat. 11 • Pożary lasów", code: "11.9" },
        { type: "article", id: "cat12-nfpa-704", title: "System oznakowania NFPA 704", sub: "Kat. 12 • HazMat", code: "12.4" },
      ].filter((item) => articles.some((a) => a.id === item.id));
    }

    const words = q.split(/\s+/).filter(Boolean);
    const matches = [];

    for (const art of articles) {
      const cat = catMap[art.categoryId];
      const titleN = normalizeText(art.title);
      const tagsN = normalizeText((art.tags || []).join(" "));
      const bodyN = normalizeText(`${art.summary || ""} ${(art.equipment || []).map((e) => e.name).join(" ")} ${cat?.title || ""}`);
      let score = 0;
      let ok = true;
      for (const w of words) {
        if (titleN.includes(w)) score += 10;
        else if (tagsN.includes(w)) score += 7;
        else if (bodyN.includes(w)) score += 3;
        else { ok = false; break; }
      }
      if (ok) {
        matches.push({
          type: art.categoryId === "cat-04" ? "vehicle" : "article",
          id: art.id,
          code: art.code,
          title: art.title,
          sub: `Kat. ${cat?.number || "??"} • ${cat?.title || ""} - ${art.summary}`,
          score,
        });
      }
    }

    for (const sc of SCHEMATICS_CATALOG) {
      const hay = normalizeText(`${sc.title} ${sc.category} ${sc.desc}`);
      if (words.every((w) => hay.includes(w))) {
        matches.push({ type: "diagram", id: sc.id, code: "SVG", title: sc.title, sub: `Schemat edukacyjny • ${sc.category}`, score: 4 });
      }
    }

    for (const ac of US_ACRONYMS) {
      const hay = normalizeText(`${ac.code} ${ac.full} ${ac.pl}`);
      if (words.every((w) => hay.includes(w))) {
        matches.push({ type: "glossary", id: ac.code, code: ac.code, title: `${ac.code} - ${ac.full}`, sub: ac.pl, score: 5 });
      }
    }

    for (const tm of GLOSSARY_TERMS) {
      const hay = normalizeText(`${tm.term} ${tm.en || ""} ${tm.def}`);
      if (words.every((w) => hay.includes(w))) {
        matches.push({ type: "glossary", id: tm.term, code: "SŁOW", title: tm.term, sub: tm.def, score: 3 });
      }
    }

    return matches.sort((a, b) => b.score - a.score).slice(0, 24);
  }, [query, articles, catMap]);

  const handleChoose = (item) => {
    if (!item) return;
    if (item.type === "article" || item.type === "vehicle") {
      onSelectArticle?.(item.id, query.trim());
    } else if (item.type === "diagram") {
      onNavigateTab?.("diagrams");
    } else {
      onNavigateTab?.("glossary");
    }
    onClose?.();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
      else if (e.key === "ArrowDown") { e.preventDefault(); setActiveIdx((i) => Math.min(results.length - 1, i + 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActiveIdx((i) => Math.max(0, i - 1)); }
      else if (e.key === "Enter" && results[activeIdx]) { e.preventDefault(); handleChoose(results[activeIdx]); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, results, activeIdx]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[105] flex items-start justify-center pt-[8vh] px-3 sm:px-5 no-print" role="dialog" aria-modal="true" aria-label="Wyszukiwarka SAFD SOP">
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl safd-glass-modal rounded-3xl overflow-hidden flex flex-col max-h-[78dvh] animate-fadeIn">
        <div className={`p-3.5 sm:p-4 border-b flex items-center gap-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <Search className="w-5 h-5 text-[#e5c158] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            placeholder="Wpisz np. SCBA, Fire Engine, flashover, RKO, NFPA 704, MAYDAY..."
            className="flex-1 bg-transparent outline-none text-sm sm:text-[15px] placeholder:opacity-55"
          />
          <button type="button" onClick={onClose} aria-label="Zamknij wyszukiwarkę" className="safd-glass-icon-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs opacity-65">Brak wyników dla „{query}”. Spróbuj innego słowa lub skrótu.</div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.type === "vehicle" ? Truck : item.type === "diagram" ? Compass : item.type === "glossary" ? BookMarked : BookOpen;
              const isSel = idx === activeIdx;
              return (
                <button
                  key={`${item.type}-${item.id}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => handleChoose(item)}
                  className={`w-full px-3.5 py-2.5 rounded-2xl text-left flex items-center justify-between gap-3 cursor-pointer ${
                    isSel ? "safd-glass-tile-active" : "hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="w-8 h-8 rounded-xl bg-red-600/20 text-[#e5c158] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13.5px] font-bold truncate">
                        <span className="font-mono text-[10.5px] text-[#e5c158] mr-1.5">{item.code}</span>
                        {item.title}
                      </div>
                      <div className="text-[11px] opacity-65 truncate">{item.sub}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-50 shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div className={`px-4 py-2 border-t text-[10.5px] font-mono opacity-60 flex items-center justify-between ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <span>↑↓ Nawigacja • Enter Otwórz • Esc Zamknij</span>
          <span>{articles.length} art. SOP</span>
        </div>
      </div>
    </div>
  );
}
