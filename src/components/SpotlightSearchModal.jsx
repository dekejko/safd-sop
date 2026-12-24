import React, { useState, useEffect, useMemo, useRef } from "react";
import { Search, X, BookOpen, Truck, Compass, BookMarked, ArrowRight, Siren } from "lucide-react";
import { normalizeText } from "../utils/textHighlighter";
import { GLOSSARY_TERMS, US_ACRONYMS } from "../data/glossaryData";
import { SCHEMATICS_CATALOG } from "./FireSchematicsSvg";
import { VEHICLES_CATALOG, CALLOUT_SCENARIOS } from "../data/sopData";

export default function SpotlightSearchModal({
  isOpen,
  onClose,
  chapters = [],
  groups = [],
  onSelectChapter,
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

  const grpMap = useMemo(() => Object.fromEntries(groups.map((g) => [g.id, g])), [groups]);

  const results = useMemo(() => {
    const q = normalizeText(query);
    if (!q) {
      return chapters.slice(0, 8).map((ch) => ({
        type: "chapter",
        id: ch.id,
        code: ch.code,
        title: ch.title,
        sub: `${grpMap[ch.groupId]?.title || ""} - ${ch.summary}`,
      }));
    }

    const words = q.split(/\s+/).filter(Boolean);
    const out = [];

    for (const ch of chapters) {
      const grp = grpMap[ch.groupId];
      const titleN = normalizeText(`${ch.code} ${ch.title}`);
      const tagsN = normalizeText((ch.tags || []).join(" "));
      const secsN = normalizeText(`${ch.summary || ""} ${(ch.sections || []).map((s) => JSON.stringify(s)).join(" ")}`);
      let score = 0;
      let ok = true;
      for (const w of words) {
        if (titleN.includes(w)) score += 10;
        else if (tagsN.includes(w)) score += 8;
        else if (secsN.includes(w)) score += 4;
        else { ok = false; break; }
      }
      if (ok) {
        out.push({ type: "chapter", id: ch.id, code: ch.code, title: ch.title, sub: `${grp?.title || "SOP"} - ${ch.summary}`, score });
      }
    }

    for (const v of VEHICLES_CATALOG) {
      const hay = normalizeText(`${v.title} ${v.badge || ""} ${v.desc || ""}`);
      if (words.every((w) => hay.includes(w))) {
        out.push({ type: "vehicle", id: v.id, code: v.badge || "WOZ", title: v.title, sub: `Flota SAFD - ${v.desc}`, score: 7 });
      }
    }

    for (const s of CALLOUT_SCENARIOS) {
      const hay = normalizeText(`${s.title} ${s.category} ${s.dispatch} ${(s.steps || []).join(" ")}`);
      if (words.every((w) => hay.includes(w))) {
        out.push({ type: "scenario", id: s.id, code: s.priority, title: s.title, sub: `Wezwanie - ${s.dispatch}`, score: 6 });
      }
    }

    for (const sc of SCHEMATICS_CATALOG) {
      const hay = normalizeText(`${sc.title} ${sc.category} ${sc.desc}`);
      if (words.every((w) => hay.includes(w))) {
        out.push({ type: "diagram", id: sc.id, code: "SVG", title: sc.title, sub: `Schemat - ${sc.category}`, score: 4 });
      }
    }

    for (const ac of US_ACRONYMS) {
      const hay = normalizeText(`${ac.code} ${ac.full} ${ac.pl}`);
      if (words.every((w) => hay.includes(w))) {
        out.push({ type: "glossary", id: ac.code, code: ac.code, title: `${ac.code} - ${ac.full}`, sub: ac.pl, score: 5 });
      }
    }

    for (const tm of GLOSSARY_TERMS) {
      const hay = normalizeText(`${tm.term} ${tm.en || ""} ${tm.def}`);
      if (words.every((w) => hay.includes(w))) {
        out.push({ type: "glossary", id: tm.term, code: "SŁOW", title: tm.term, sub: tm.def, score: 3 });
      }
    }

    return out.sort((a, b) => b.score - a.score).slice(0, 22);
  }, [query, chapters, grpMap]);

  const handleChoose = (item) => {
    if (!item) return;
    if (item.type === "chapter") onSelectChapter?.(item.id, query.trim());
    else if (item.type === "vehicle") onNavigateTab?.("vehicles");
    else if (item.type === "scenario") onNavigateTab?.("scenarios");
    else if (item.type === "diagram") onNavigateTab?.("diagrams");
    else onNavigateTab?.("glossary");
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
          <input ref={inputRef} type="text" value={query} onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }} placeholder='Szukaj: SCBA, 1.75", Fire Engine, RKO, NFPA 704, MAYDAY...' className="flex-1 bg-transparent outline-none text-sm sm:text-[15px] placeholder:opacity-55" />
          <button type="button" onClick={onClose} aria-label="Zamknij wyszukiwarkę" className="safd-glass-icon-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs opacity-65">Brak wyników dla „{query}”.</div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.type === "vehicle" ? Truck : item.type === "scenario" ? Siren : item.type === "diagram" ? Compass : item.type === "glossary" ? BookMarked : BookOpen;
              return (
                <button key={`${item.type}-${item.id}-${idx}`} type="button" onMouseEnter={() => setActiveIdx(idx)} onClick={() => handleChoose(item)} className={`w-full px-3.5 py-2.5 rounded-2xl text-left flex items-center justify-between gap-3 cursor-pointer ${idx === activeIdx ? "safd-glass-tile-active" : "hover:bg-white/[0.06]"}`}>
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
          <span>{chapters.length} rozdziałów SOP</span>
        </div>
      </div>
    </div>
  );
}
