import React from "react";
import {
  Star, Share2, Shield, AlertTriangle, CheckCircle2, Wrench,
  Radio, ExternalLink, Maximize2, BookOpen, Truck, Users, Info,
  XCircle, ArrowRight, Stethoscope, GraduationCap,
} from "lucide-react";
import { HighlightText } from "../utils/textHighlighter";
import { resolvePhoto } from "../data/photosRegistry";
import { resolveSources } from "../data/sourcesRegistry";
import FlowchartRenderer from "./FlowchartRenderer";
import { FireSchematicSvg } from "./FireSchematicsSvg";

export default function ArticleView({
  article,
  category,
  allArticles = [],
  isDark = true,
  fontScale = "md",
  isPinned = false,
  onTogglePin,
  onSelectArticle,
  onOpenLightbox,
  onShowToast,
  highlightQuery = "",
}) {
  if (!article) return null;

  const photo = resolvePhoto(article.photoId);
  const sources = resolveSources(article.sourceIds || []);
  const relatedArticles = (article.relatedIds || [])
    .map((id) => allArticles.find((a) => a.id === id))
    .filter(Boolean);

  const fontClass =
    fontScale === "sm"
      ? "text-[13.5px] leading-[1.72]"
      : fontScale === "lg"
      ? "text-[16.5px] leading-[1.85]"
      : "text-[15px] leading-[1.78]";

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${article.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    onShowToast?.(`Skopiowano link: ${article.code} — ${article.shortTitle || article.title}`);
  };

  const secId = (num) => `${article.id}-sec-${num}`;

  return (
    <article id={article.id} className="article-card safd-glass-card rounded-[26px] overflow-hidden mb-8 scroll-mt-28">
      {/* HEADER */}
      <div className={`px-4 py-5 sm:p-7 border-b ${isDark ? "bg-white/[0.02] border-white/10" : "bg-slate-50 border-slate-200"}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
              <span className={`font-mono text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${
                isDark ? "bg-red-600/20 text-[#fde68a] border-red-400/35" : "bg-red-100 text-red-900 border-red-300"
              }`}>
                SOP {article.code}
              </span>
              {category && (
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold border ${
                  isDark ? "bg-white/[0.06] text-gray-200 border-white/10" : "bg-white text-slate-700 border-slate-200"
                }`}>
                  Kat. {category.number}: {category.shortTitle}
                </span>
              )}
              <span className={`text-[10.5px] px-2.5 py-0.5 rounded-full font-mono font-bold border ${
                article.standardType === "rp"
                  ? isDark ? "bg-amber-500/15 text-amber-200 border-amber-400/35" : "bg-amber-100 text-amber-900 border-amber-300"
                  : article.standardType === "hybrid"
                  ? isDark ? "bg-sky-500/15 text-sky-200 border-sky-400/30" : "bg-sky-50 text-sky-900 border-sky-200"
                  : isDark ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/30" : "bg-emerald-50 text-emerald-900 border-emerald-200"
              }`}>
                {article.standardType === "rp"
                  ? "Uproszczenie FiveM RP"
                  : article.standardType === "hybrid"
                  ? "Standard USA + RP"
                  : "Standard rzeczywisty"}
              </span>
              {article.emsScope && (
                <span className={`text-[10.5px] px-2.5 py-0.5 rounded-full font-mono font-bold border inline-flex items-center gap-1 ${
                  article.emsScope === "Paramedic"
                    ? "bg-rose-600/25 text-rose-200 border-rose-400/40"
                    : "bg-cyan-600/20 text-cyan-200 border-cyan-400/35"
                }`}>
                  <Stethoscope className="w-3 h-3" />
                  Zakres: {article.emsScope}
                </span>
              )}
            </div>

            <h2 className={`text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-tight mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
              <HighlightText text={article.title} query={highlightQuery} isDark={isDark} />
            </h2>
            <p className={`text-xs sm:text-sm max-w-3xl leading-relaxed ${isDark ? "text-gray-300" : "text-slate-600"}`}>
              <HighlightText text={article.summary} query={highlightQuery} isDark={isDark} />
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 no-print">
            {onTogglePin && (
              <button
                type="button"
                onClick={onTogglePin}
                title={isPinned ? "Odepnij procedurę" : "Przypnij procedurę"}
                className={`p-2.5 rounded-full cursor-pointer ${isPinned ? "safd-glass-pill-active" : "safd-glass-icon-btn"}`}
              >
                <Star className={`w-4 h-4 ${isPinned ? "fill-current" : ""}`} />
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyLink}
              title="Kopiuj link do artykułu"
              className="safd-glass-icon-btn p-2.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Link</span>
            </button>
          </div>
        </div>

        {article.trainingRequired && (
          <div className={`mt-3.5 px-3.5 py-2.5 rounded-xl border flex items-start gap-2.5 text-xs ${
            isDark ? "bg-amber-950/45 border-amber-500/40 text-amber-100" : "bg-amber-50 border-amber-300 text-amber-950"
          }`}>
            <GraduationCap className="w-4 h-4 shrink-0 mt-0.5 text-[#e5c158]" />
            <span><strong>Wymagane przeszkolenie:</strong> {article.trainingRequired}</span>
          </div>
        )}
      </div>

      {/* BODY */}
      <div className={`px-4 py-5 sm:p-7 space-y-7 ${fontClass}`}>
        {/* Thematic Real-World Photo */}
        {photo && (
          <figure className={`rounded-2xl overflow-hidden border ${isDark ? "border-white/10 bg-black/35" : "border-slate-200 bg-slate-100"}`}>
            <button
              type="button"
              onClick={() => onOpenLightbox?.(photo)}
              className="group relative w-full block cursor-zoom-in overflow-hidden aspect-[16/9] max-h-[380px] bg-black/40"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                <Maximize2 className="w-3 h-3" />
                Powiększ
              </span>
            </button>
            <figcaption className={`px-3.5 py-2.5 text-[11px] flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${isDark ? "text-gray-400" : "text-slate-600"}`}>
              <span className="truncate">{photo.caption}</span>
              <a
                href={photo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#e5c158] hover:underline shrink-0 font-medium"
              >
                {photo.license} • {photo.provider}
                <ExternalLink className="w-3 h-3" />
              </a>
            </figcaption>
          </figure>
        )}

        {/* Vehicle Metadata Card (Kat. 4) */}
        {article.vehicleMeta && (
          <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${isDark ? "bg-red-950/20 border-red-500/25" : "bg-red-50/70 border-red-200"}`}>
            <div className="flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-[#e5c158]">
              <Truck className="w-4 h-4" />
              <span>Karta Pojazdu — {article.vehicleMeta.category}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="safd-glass-callout p-3 rounded-xl">
                <span className="block text-[10px] font-mono opacity-65 uppercase">Przykładowy znak</span>
                <strong className="text-sm">{article.vehicleMeta.callsignExample}</strong>
              </div>
              <div className="safd-glass-callout p-3 rounded-xl">
                <span className="block text-[10px] font-mono opacity-65 uppercase">Typowa obsada</span>
                <strong>{article.vehicleMeta.crew}</strong>
              </div>
              <div className="safd-glass-callout p-3 rounded-xl">
                <span className="block text-[10px] font-mono opacity-65 uppercase">Główne przeznaczenie</span>
                <strong>{article.vehicleMeta.primaryRole}</strong>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <h5 className="font-bold mb-1.5 text-[#e5c158]">Różnice względem innych pojazdów</h5>
                <ul className="space-y-1">
                  {article.vehicleMeta.differences?.map((d, i) => (
                    <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#e5c158] mt-1.5 shrink-0" /><span>{d}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-bold mb-1.5 text-red-400">Ograniczenia operacyjne</h5>
                <ul className="space-y-1">
                  {article.vehicleMeta.limitations?.map((d, i) => (
                    <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" /><span>{d}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Scenario Metadata Card (Kat. 15) */}
        {article.scenarioMeta && (
          <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${isDark ? "bg-amber-950/20 border-[#e5c158]/30" : "bg-amber-50 border-amber-200"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-mono font-black uppercase tracking-wider text-[#e5c158]">
                <Users className="w-4 h-4" />
                Karta Scenariusza RP — {article.scenarioMeta.incidentType}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-mono font-bold ${
                article.scenarioMeta.priority === "Krytyczny"
                  ? "bg-red-600 text-white"
                  : article.scenarioMeta.priority === "Priorytet"
                  ? "bg-amber-500 text-black"
                  : "bg-sky-600 text-white"
              }`}>
                Priorytet: {article.scenarioMeta.priority}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <strong className="block mb-1 opacity-80">Potrzebne jednostki:</strong>
                <div className="flex flex-wrap gap-1.5">
                  {article.scenarioMeta.units?.map((u, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-lg bg-white/[0.07] border border-white/10 font-mono text-[11px]">{u}</span>
                  ))}
                </div>
              </div>
              <div>
                <strong className="block mb-1 opacity-80">Współpraca ze służbami:</strong>
                <p className="opacity-90">{(article.scenarioMeta.agencies || []).join(" • ")}</p>
              </div>
              <div className="md:col-span-2">
                <strong className="block mb-1 opacity-80">Struktura dowodzenia (ICS):</strong>
                <p className="opacity-90">{article.scenarioMeta.commandStructure}</p>
              </div>
            </div>
            {article.scenarioMeta.completionCriteria?.length > 0 && (
              <div className="text-xs pt-2 border-t border-white/10">
                <strong className="block mb-1 text-emerald-400">Warunki zakończenia interwencji:</strong>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {article.scenarioMeta.completionCriteria.map((c, i) => (
                    <span key={i} className="inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />{c}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SECTION 1: BASIC INFO & PURPOSE */}
        <section id={secId(1)} className="scroll-mt-28 space-y-3">
          <SectionHeader num="1" title="Podstawowe informacje i cel" isDark={isDark} />
          <div className="space-y-3">
            {(article.basicInfo || []).map((p, i) => (
              <p key={i} className={isDark ? "text-gray-200" : "text-slate-800"}>
                <HighlightText text={p} query={highlightQuery} isDark={isDark} />
              </p>
            ))}
          </div>
          {article.purpose && (
            <div className={`safd-glass-callout p-4 rounded-2xl border-l-4 border-l-[#e5c158] flex items-start gap-3`}>
              <Info className="w-5 h-5 text-[#e5c158] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <strong className="block font-mono text-[10.5px] uppercase tracking-wider text-[#e5c158] mb-0.5">Cel procedury</strong>
                <HighlightText text={article.purpose} query={highlightQuery} isDark={isDark} />
              </div>
            </div>
          )}
        </section>

        {/* SECTION 2: WHEN TO USE */}
        <section id={secId(2)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <SectionHeader num="2" title="Zastosowanie — kiedy stosujemy" isDark={isDark} />
          <ul className="space-y-2">
            {(article.whenToUse || []).map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span><HighlightText text={item} query={highlightQuery} isDark={isDark} /></span>
              </li>
            ))}
          </ul>
        </section>

        {/* SECTION 3: EQUIPMENT */}
        <section id={secId(3)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <SectionHeader num="3" title="Wymagane wyposażenie" isDark={isDark} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(article.equipment || []).map((eq, i) => (
              <div key={i} className="safd-glass-tile p-3 rounded-xl flex items-start gap-2.5 text-xs sm:text-[13px]">
                <Wrench className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  {eq.linkId && onSelectArticle ? (
                    <button
                      type="button"
                      onClick={() => onSelectArticle(eq.linkId)}
                      className="font-bold text-[#e5c158] hover:underline text-left cursor-pointer"
                    >
                      {eq.name}
                    </button>
                  ) : (
                    <strong className="block">{eq.name}</strong>
                  )}
                  {eq.note && <span className="block opacity-75 text-[11.5px] mt-0.5">{eq.note}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: FLOWCHART & OPTIONAL SVG SCHEMATIC */}
        <section id={secId(4)} className={`pt-6 border-t scroll-mt-28 space-y-4 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <SectionHeader num="4" title="Schemat postępowania" isDark={isDark} />
          <FlowchartRenderer flowchart={article.flowchart} isDark={isDark} />
          {article.schematicId && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-[#e5c158] uppercase tracking-wider">Grafika edukacyjna SVG</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox?.({
                      alt: article.title,
                      caption: `Ilustracja edukacyjna do procedury SOP ${article.code}`,
                      svgNode: <FireSchematicSvg id={article.schematicId} />,
                    })
                  }
                  className="text-[#e5c158] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> Powiększ schemat
                </button>
              </div>
              <div className="overflow-x-auto">
                <FireSchematicSvg id={article.schematicId} />
              </div>
            </div>
          )}
        </section>

        {/* SECTION 5: DETAILED STEPS + OPTIONAL TABLE */}
        <section id={secId(5)} className={`pt-6 border-t scroll-mt-28 space-y-4 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <SectionHeader num="5" title="Szczegółowy opis etapów" isDark={isDark} />
          <div className="space-y-3.5">
            {(article.steps || []).map((st, idx) => (
              <div key={idx} className={`pl-3.5 py-1 border-l-2 flex items-start gap-3 ${isDark ? "border-red-600/60" : "border-red-400"}`}>
                <span className="w-6 h-6 rounded-full bg-red-800 text-[#fde68a] border border-red-500/50 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <h4 className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                    <HighlightText text={st.title} query={highlightQuery} isDark={isDark} />
                  </h4>
                  <p className={`text-xs sm:text-[14px] ${isDark ? "text-gray-200" : "text-slate-700"}`}>
                    <HighlightText text={st.desc} query={highlightQuery} isDark={isDark} />
                  </p>
                  {st.checklist?.length > 0 && (
                    <ul className="pt-1 space-y-1 text-xs">
                      {st.checklist.map((c, ci) => (
                        <li key={ci} className="flex items-start gap-2 opacity-90">
                          <span className="w-3.5 h-3.5 rounded border border-[#e5c158]/60 inline-block shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {article.table && article.table.headers?.length > 0 && (
            <div className="space-y-2 pt-2">
              {article.table.caption && (
                <div className="text-xs font-mono font-bold text-[#e5c158] uppercase tracking-wider">{article.table.caption}</div>
              )}
              <div className={`overflow-x-auto rounded-2xl border ${isDark ? "border-white/10" : "border-slate-200"}`}>
                <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                  <thead className={isDark ? "bg-red-950/60 text-[#fde68a]" : "bg-red-50 text-red-900"}>
                    <tr>
                      {article.table.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-bold border-b border-white/10">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.table.rows.map((row, ri) => (
                      <tr key={ri} className={isDark ? "odd:bg-white/[0.02] hover:bg-white/[0.05]" : "odd:bg-slate-50 hover:bg-slate-100"}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-3.5 py-2.5 border-b ${isDark ? "border-white/5 text-gray-200" : "border-slate-200 text-slate-800"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* SECTION 6: SAFETY */}
        {article.safety && (
          <section id={secId(6)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
            <SectionHeader num="6" title="Bezpieczeństwo i ograniczenia" isDark={isDark} />
            <div className={`p-4 sm:p-5 rounded-2xl border-l-4 flex items-start gap-3 ${
              article.safety.level === "danger"
                ? isDark ? "bg-red-950/45 border-red-500 text-red-50" : "bg-red-50 border-red-600 text-red-950"
                : article.safety.level === "warning"
                ? isDark ? "bg-amber-950/40 border-amber-400 text-amber-50" : "bg-amber-50 border-amber-500 text-amber-950"
                : isDark ? "bg-sky-950/40 border-sky-400 text-sky-50" : "bg-sky-50 border-sky-500 text-sky-950"
            }`}>
              <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${
                article.safety.level === "danger" ? "text-red-400" : article.safety.level === "warning" ? "text-amber-400" : "text-sky-400"
              }`} />
              <div className="space-y-2 min-w-0 flex-1">
                <h4 className="font-black text-xs sm:text-sm uppercase tracking-wider">{article.safety.title}</h4>
                <ul className="space-y-1.5 text-xs sm:text-[13.5px]">
                  {(article.safety.items || []).map((it, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-current mt-2 shrink-0 opacity-75" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7: ROLEPLAY EXAMPLE */}
        {article.rpExample && (
          <section id={secId(7)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
            <SectionHeader num="7" title="Przykład sytuacji RolePlay (FiveM)" isDark={isDark} />
            <div className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${isDark ? "bg-black/35 border-[#e5c158]/30" : "bg-slate-50 border-slate-300"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-black text-sm text-[#e5c158]">{article.rpExample.title}</h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#e5c158]/15 border border-[#e5c158]/35 text-[#e5c158]">
                  Uproszczenie na potrzeby FiveM RP
                </span>
              </div>
              <div className={`p-3 rounded-xl text-xs font-mono ${isDark ? "bg-red-950/35 border border-red-500/25 text-red-100" : "bg-red-50 border border-red-200 text-red-900"}`}>
                <strong className="block text-[10px] uppercase tracking-wider opacity-75 mb-1">Zgłoszenie (Dispatch):</strong>
                {article.rpExample.dispatch}
              </div>
              {article.rpExample.radio?.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10.5px] font-mono uppercase tracking-wider opacity-75 flex items-center gap-1.5 font-bold">
                    <Radio className="w-3.5 h-3.5 text-sky-400" />
                    Przykładowa korespondencja radiowa
                  </div>
                  <div className="space-y-1 font-mono text-xs">
                    {article.rpExample.radio.map((line, i) => (
                      <div key={i} className={`px-3 py-1.5 rounded-lg ${isDark ? "bg-white/[0.04] text-sky-100" : "bg-white border border-slate-200 text-slate-800"}`}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <ol className="space-y-1.5 text-xs sm:text-[13.5px] list-decimal list-inside">
                {(article.rpExample.narrative || []).map((n, i) => (
                  <li key={i} className={isDark ? "text-gray-200" : "text-slate-800"}>{n}</li>
                ))}
              </ol>
              {article.rpExample.rpNote && (
                <p className="text-[11.5px] italic opacity-75 pt-1 border-t border-white/10">
                  Uwaga RP: {article.rpExample.rpNote}
                </p>
              )}
            </div>
          </section>
        )}

        {/* SECTION 8: COMMON MISTAKES */}
        {article.commonMistakes?.length > 0 && (
          <section id={secId(8)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
            <SectionHeader num="8" title="Najczęstsze błędy" isDark={isDark} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {article.commonMistakes.map((m, i) => (
                <div key={i} className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs sm:text-[13px] ${
                  isDark ? "bg-red-950/20 border-red-500/20 text-red-100" : "bg-red-50/70 border-red-200 text-red-950"
                }`}>
                  <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 9: SOURCES */}
        <section id={secId(9)} className={`pt-6 border-t scroll-mt-28 space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <SectionHeader num="9" title="Źródła informacji" isDark={isDark} />
          <div className="space-y-2">
            {sources.map((src) => (
              <div key={src.id} className="safd-glass-tile p-3 rounded-xl text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold flex items-center gap-1.5 flex-wrap">
                    <Shield className="w-3.5 h-3.5 text-[#e5c158] shrink-0" />
                    <span>{src.institution}</span>
                    {src.isRpNote && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/35">
                        RP
                      </span>
                    )}
                  </div>
                  <div className="opacity-80 mt-0.5">{src.title}</div>
                  <div className="text-[10.5px] opacity-60 font-mono mt-0.5">
                    Publikacja: {src.published} • Data weryfikacji: {src.verifiedDate}
                  </div>
                </div>
                {src.url && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-600/20 hover:bg-red-600/35 border border-red-400/30 text-[#fde68a] font-semibold shrink-0"
                  >
                    Otwórz
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* RELATED ARTICLES */}
        {relatedArticles.length > 0 && onSelectArticle && (
          <div className={`pt-5 border-t space-y-2.5 no-print ${isDark ? "border-white/10" : "border-slate-200"}`}>
            <div className="text-[10.5px] font-mono uppercase tracking-wider font-bold text-[#e5c158] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Powiązane procedury
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedArticles.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectArticle(rel.id)}
                  className="safd-glass-tile px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:border-[#e5c158]/50"
                >
                  <span className="font-mono text-[10px] text-[#e5c158]">{rel.code}</span>
                  <span>{rel.shortTitle || rel.title}</span>
                  <ArrowRight className="w-3 h-3 opacity-60" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function SectionHeader({ num, title, isDark }) {
  return (
    <h3 className={`text-base sm:text-lg font-extrabold flex items-center gap-2.5 ${isDark ? "text-white" : "text-slate-900"}`}>
      <span className="w-6 h-6 rounded-md bg-red-900/80 text-[#e5c158] border border-red-500/45 text-[11px] font-mono font-black flex items-center justify-center shrink-0">
        {num}
      </span>
      <span>{title}</span>
    </h3>
  );
}
