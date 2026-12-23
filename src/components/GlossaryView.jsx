import React, { useState, useMemo } from "react";
import { BookMarked, Search, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { GLOSSARY_TERMS, US_ACRONYMS, FAQ_ITEMS } from "../data/glossaryData";

export default function GlossaryView({ isDark }) {
  const [tab, setTab] = useState("terms");
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(0);

  const q = query.trim().toLowerCase();
  const terms = useMemo(() => GLOSSARY_TERMS.filter((t) => !q || `${t.term} ${t.en || ""} ${t.def}`.toLowerCase().includes(q)), [q]);
  const acronyms = useMemo(() => US_ACRONYMS.filter((a) => !q || `${a.code} ${a.full} ${a.pl}`.toLowerCase().includes(q)), [q]);
  const faqs = useMemo(() => FAQ_ITEMS.filter((f) => !q || `${f.q} ${f.a}`.toLowerCase().includes(q)), [q]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
              <BookMarked className="w-3 h-3" /> Materiały pomocnicze
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Słownik pojęć, skróty USA i najczęstsze pytania
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Szukaj pojęcia lub skrótu..."
              className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs"
            />
          </div>
        </div>

        <div className="safd-glass-segment p-1 rounded-full inline-flex flex-wrap gap-1">
          {[
            { id: "terms", label: `Słownik pojęć (${terms.length})` },
            { id: "acronyms", label: `Skróty USA (${acronyms.length})` },
            { id: "faq", label: `FAQ (${faqs.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${tab === t.id ? "safd-glass-pill-active" : "opacity-75"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "terms" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {terms.map((t, i) => (
            <div key={i} className="safd-glass-card rounded-2xl p-4 space-y-1">
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <h3 className={`text-sm font-black ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>{t.term}</h3>
                {t.en && <span className="text-[11px] font-mono opacity-65">{t.en}</span>}
              </div>
              <p className="text-xs sm:text-[13px] opacity-85 leading-relaxed">{t.def}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "acronyms" && (
        <div className={`safd-glass-card rounded-2xl overflow-hidden overflow-x-auto`}>
          <table className="w-full text-left text-xs min-w-[540px]">
            <thead className={isDark ? "bg-red-950/60 text-[#fde68a]" : "bg-red-50 text-red-900"}>
              <tr>
                <th className="px-4 py-3 font-bold">Skrót</th>
                <th className="px-4 py-3 font-bold">Pełna nazwa (EN)</th>
                <th className="px-4 py-3 font-bold">Znaczenie i wyjaśnienie (PL)</th>
              </tr>
            </thead>
            <tbody>
              {acronyms.map((a, i) => (
                <tr key={i} className={isDark ? "odd:bg-white/[0.02] border-t border-white/5" : "odd:bg-slate-50 border-t border-slate-200"}>
                  <td className="px-4 py-2.5 font-mono font-black text-[#e5c158]">{a.code}</td>
                  <td className="px-4 py-2.5 opacity-85">{a.full}</td>
                  <td className="px-4 py-2.5">{a.pl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "faq" && (
        <div className="space-y-2.5">
          {faqs.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className="safd-glass-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-sm font-bold flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#e5c158] shrink-0" />
                    {f.q}
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs sm:text-[13.5px] opacity-85 leading-relaxed border-t border-white/10">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
