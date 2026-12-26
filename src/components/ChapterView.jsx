import React, { useState } from "react";
import {
  Star,
  Share2,
  AlertTriangle,
  Info,
  Copy,
  Check,
  Maximize2,
  Radio,
  Truck,
  Users,
  Siren,
} from "lucide-react";
import { HighlightText } from "../utils/textHighlighter";
import { resolvePhoto } from "../data/photosRegistry";
import { getAudiobookForChapter } from "../data/audiobooksData";
import InlineAudioBar from "./InlineAudioBar";
import FlowchartRenderer from "./FlowchartRenderer";
import { FireSchematicSvg } from "./FireSchematicsSvg";

function RadioSamplesBlock({ items = [], isDark, onShowToast }) {
  const [copiedIdx, setCopiedIdx] = useState(null);
  const copy = (idx, text, label) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedIdx(idx);
    onShowToast?.(`Skopiowano meldunek: ${label}`);
    setTimeout(() => setCopiedIdx(null), 1800);
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {items.map((item, idx) => (
        <div key={idx} className={`rounded-2xl border p-3.5 space-y-2 ${isDark ? "bg-black/35 border-sky-500/25" : "bg-sky-50/70 border-sky-200"}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold flex items-center gap-1.5 text-sky-400">
              <Radio className="w-3.5 h-3.5 shrink-0" />
              {item.label}
            </span>
            <button
              type="button"
              onClick={() => copy(idx, item.text, item.label)}
              className="safd-glass-icon-btn px-2.5 py-1 rounded-full text-[10.5px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
            >
              {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedIdx === idx ? "Skopiowano" : "Kopiuj"}
            </button>
          </div>
          <p className="font-mono text-xs leading-relaxed opacity-95">{item.text}</p>
          {item.note && <p className="text-[11px] opacity-65">{item.note}</p>}
        </div>
      ))}
    </div>
  );
}

function CalloutGridBlock({ items = [], isDark, onOpenLightbox, onShowToast }) {
  const [copiedId, setCopiedId] = useState(null);
  const copy = (id, text, title) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    onShowToast?.(`Skopiowano meldunek: ${title}`);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((c, idx) => {
        const photo = c.photoId ? resolvePhoto(c.photoId) : null;
        const badgeCls =
          c.priority === "Krytyczny" || c.priority === "Alarmowy"
            ? "bg-red-600 text-white"
            : c.priority === "Priorytet"
            ? "bg-amber-500 text-black"
            : "bg-sky-600 text-white";
        return (
          <div key={c.id || idx} id={c.id} className={`rounded-2xl border overflow-hidden flex flex-col scroll-mt-28 ${isDark ? "bg-black/35 border-white/12" : "bg-white border-slate-200"}`}>
            {photo && (
              <button
                type="button"
                onClick={() => onOpenLightbox?.(photo)}
                className="relative aspect-[16/8] w-full overflow-hidden bg-black/50 block cursor-zoom-in group"
              >
                <img src={photo.url} alt={photo.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <span className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${badgeCls}`}>
                  {c.priority}
                </span>
                <span className="absolute bottom-2 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                  {c.category}
                </span>
              </button>
            )}
            <div className="p-4 flex-1 flex flex-col gap-2.5 text-xs">
              <div className="flex items-start justify-between gap-2">
                <h4 className={`text-sm font-black leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>{c.title}</h4>
                <Siren className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              </div>

              <div className={`p-2.5 rounded-xl font-mono text-[11px] ${isDark ? "bg-red-950/35 border border-red-500/20 text-red-100" : "bg-red-50 border border-red-200 text-red-900"}`}>
                <strong>Zgłoszenie:</strong> {c.dispatch}
              </div>

              <div className="flex flex-wrap gap-1">
                {(c.units || []).map((u, ui) => (
                  <span key={ui} className="px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/10 font-mono text-[10.5px]">
                    {u}
                  </span>
                ))}
              </div>

              <ol className="space-y-1 list-decimal list-inside opacity-90 leading-relaxed flex-1">
                {(c.steps || []).map((s, si) => (
                  <li key={si}>{s}</li>
                ))}
              </ol>

              {c.radio && (
                <div className={`pt-2 border-t flex items-start justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                  <p className="font-mono text-[11px] text-sky-300 leading-snug flex-1">
                    {c.radio}
                  </p>
                  <button
                    type="button"
                    onClick={() => copy(c.id || idx, c.radio, c.title)}
                    className="safd-glass-icon-btn p-1.5 rounded-lg cursor-pointer shrink-0"
                    title="Kopiuj meldunek"
                  >
                    {copiedId === (c.id || idx) ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ChapterView({
  chapter,
  group,
  isDark = true,
  fontScale = "md",
  isPinned = false,
  onTogglePin,
  onOpenLightbox,
  onShowToast,
  onOpenAudiobooks,
  highlightQuery = "",
}) {
  if (!chapter) return null;

  const heroPhoto = chapter.heroPhotoId ? resolvePhoto(chapter.heroPhotoId) : null;
  const chapterAudio = getAudiobookForChapter(chapter.id);

  const fontClass =
    fontScale === "sm"
      ? "text-[14.5px] leading-[1.7]"
      : fontScale === "lg"
      ? "text-[17.5px] leading-[1.82]"
      : "text-[15.5px] leading-[1.75]";

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${chapter.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    onShowToast?.(`Skopiowano link: ${chapter.code} - ${chapter.shortTitle || chapter.title}`);
  };

  return (
    <article id={chapter.id} className="article-card safd-glass-card rounded-[26px] overflow-hidden mb-6 scroll-mt-28">
      {/* Header */}
      <div className={`px-4 py-5 sm:p-6 border-b ${isDark ? "bg-white/[0.02] border-white/10" : "bg-slate-50 border-slate-200"}`}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`font-mono text-[11px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full border ${
                isDark ? "bg-red-600/25 text-[#fde68a] border-red-400/35" : "bg-red-100 text-red-900 border-red-300"
              }`}>
                SOP {chapter.code}
              </span>
              {group && (
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold border ${
                  isDark ? "bg-white/[0.06] text-gray-200 border-white/10" : "bg-white text-slate-700 border-slate-200"
                }`}>
                  {group.title}
                </span>
              )}
              {chapter.badge && (
                <span className={`text-[10.5px] px-2.5 py-0.5 rounded-full font-mono font-bold border ${
                  isDark ? "bg-[#e5c158]/15 text-[#e5c158] border-[#e5c158]/30" : "bg-amber-50 text-amber-900 border-amber-300"
                }`}>
                  {chapter.badge}
                </span>
              )}
            </div>

            <h2 className={`text-xl sm:text-2xl font-black tracking-tight leading-tight mb-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
              <HighlightText text={chapter.title} query={highlightQuery} isDark={isDark} />
            </h2>
            <p className={`text-xs sm:text-sm max-w-3xl leading-relaxed ${isDark ? "text-gray-300" : "text-slate-600"}`}>
              <HighlightText text={chapter.summary} query={highlightQuery} isDark={isDark} />
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 no-print">
            {onTogglePin && (
              <button
                type="button"
                onClick={onTogglePin}
                title={isPinned ? "Odepnij rozdział" : "Przypnij rozdział"}
                className={`p-2.5 rounded-full cursor-pointer ${isPinned ? "safd-glass-pill-active" : "safd-glass-icon-btn"}`}
              >
                <Star className={`w-4 h-4 ${isPinned ? "fill-current" : ""}`} />
              </button>
            )}
            <button
              type="button"
              onClick={handleCopyLink}
              title="Kopiuj link"
              className="safd-glass-icon-btn p-2.5 sm:px-3.5 sm:py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Link</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inline Chapter Audiobook */}
      {chapterAudio && (
        <div className="px-4 pt-4 sm:px-6">
          <InlineAudioBar
            episode={chapterAudio}
            isDark={isDark}
            label={`Posłuchaj streszczenia • ${chapterAudio.badge}: ${chapterAudio.title}`}
            onOpenLibrary={onOpenAudiobooks}
          />
        </div>
      )}

      {/* Optional Hero Photo */}
      {heroPhoto && (
        <div className="px-4 pt-5 sm:px-6">
          <figure className={`rounded-2xl overflow-hidden border ${isDark ? "border-white/10 bg-black/35" : "border-slate-200 bg-slate-100"}`}>
            <button
              type="button"
              onClick={() => onOpenLightbox?.(heroPhoto)}
              className="group relative w-full block cursor-zoom-in overflow-hidden aspect-[16/7] max-h-[290px] bg-black/40"
            >
              <img src={heroPhoto.url} alt={heroPhoto.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold flex items-center gap-1">
                <Maximize2 className="w-3 h-3" /> Powiększ
              </span>
            </button>
          </figure>
        </div>
      )}

      {/* Dynamic Sections */}
      <div className={`px-4 py-5 sm:p-6 space-y-7 ${fontClass}`}>
        {(chapter.sections || []).map((sec, idx) => (
          <section
            key={sec.id || idx}
            id={sec.id}
            className={`${idx > 0 ? `pt-6 border-t ${isDark ? "border-white/10" : "border-slate-200"}` : ""} scroll-mt-28 space-y-3`}
          >
            {sec.title && (
              <h3 className={`text-base sm:text-lg font-extrabold flex items-center gap-2.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                <span className="w-6 h-6 rounded-md bg-red-900/80 text-[#e5c158] border border-red-500/45 text-[11px] font-mono font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span><HighlightText text={sec.title} query={highlightQuery} isDark={isDark} /></span>
              </h3>
            )}

            {sec.intro && (
              <p className={`text-xs sm:text-[13.5px] opacity-80 leading-relaxed`}>
                <HighlightText text={sec.intro} query={highlightQuery} isDark={isDark} />
              </p>
            )}

            {/* TEXT */}
            {sec.type === "text" && (
              <div className="space-y-2.5">
                {(Array.isArray(sec.content) ? sec.content : [sec.content]).filter(Boolean).map((p, pi) => (
                  <p key={pi} className={isDark ? "text-gray-200" : "text-slate-800"}>
                    <HighlightText text={p} query={highlightQuery} isDark={isDark} />
                  </p>
                ))}
              </div>
            )}

            {/* LIST */}
            {sec.type === "list" && (
              <ul className="space-y-2">
                {(sec.items || []).map((item, li) => (
                  <li key={li} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c158] mt-2.5 shrink-0" />
                    <span className={isDark ? "text-gray-200" : "text-slate-800"}>
                      {typeof item === "string" ? (
                        <HighlightText text={item} query={highlightQuery} isDark={isDark} />
                      ) : (
                        <>
                          <strong className={isDark ? "text-white" : "text-slate-950"}>{item.label}: </strong>
                          <HighlightText text={item.text} query={highlightQuery} isDark={isDark} />
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* TABLE */}
            {sec.type === "table" && sec.headers?.length > 0 && (
              <div className={`overflow-x-auto rounded-2xl border ${isDark ? "border-white/10" : "border-slate-200"}`}>
                <table className="w-full text-left text-xs border-collapse min-w-[520px]">
                  <thead className={isDark ? "bg-red-950/65 text-[#fde68a]" : "bg-red-50 text-red-900"}>
                    <tr>
                      {sec.headers.map((h, hi) => (
                        <th key={hi} className="px-3.5 py-2.5 font-bold border-b border-white/10">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(sec.rows || []).map((row, ri) => (
                      <tr key={ri} className={isDark ? "odd:bg-white/[0.02] hover:bg-white/[0.05]" : "odd:bg-slate-50 hover:bg-slate-100"}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-3.5 py-2.5 border-b ${ci === 0 ? "font-bold text-[#e5c158]" : ""} ${isDark ? "border-white/5 text-gray-200" : "border-slate-200 text-slate-800"}`}>
                            <HighlightText text={cell} query={highlightQuery} isDark={isDark} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* VISUAL CARDS (with optional real photos) */}
            {sec.type === "cards" && (
              <div className={`grid grid-cols-1 ${sec.cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"} gap-3.5`}>
                {(sec.items || []).map((card, ci) => {
                  const photo = card.photoId ? resolvePhoto(card.photoId) : null;
                  return (
                    <div key={ci} id={card.id} className={`rounded-2xl border overflow-hidden flex flex-col scroll-mt-28 ${isDark ? "bg-white/[0.03] border-white/10" : "bg-white border-slate-200"}`}>
                      {photo && (
                        <button
                          type="button"
                          onClick={() => onOpenLightbox?.(photo)}
                          className="relative aspect-[16/10] w-full overflow-hidden bg-black/50 block cursor-zoom-in group"
                        >
                          <img
                            src={photo.url}
                            alt={photo.alt}
                            loading="lazy"
                            className={
                              photo.fit === "contain"
                                ? "w-full h-full object-contain bg-[#0c0d11] transition-transform duration-300 group-hover:scale-105"
                                : "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            }
                          />
                          {card.badge && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                              {card.badge}
                            </span>
                          )}
                        </button>
                      )}
                      <div className="p-3.5 space-y-1.5 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className={`text-sm font-black leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>{card.title}</h4>
                          {!photo && card.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-600/20 text-[#e5c158] shrink-0">{card.badge}</span>
                          )}
                        </div>
                        {card.meta && (
                          <div className="text-[11px] font-mono text-[#e5c158]/90 flex items-center gap-1.5">
                            {card.meta.toLowerCase().includes("osob") || card.meta.toLowerCase().includes("obsad") ? (
                              <Users className="w-3 h-3 shrink-0" />
                            ) : (
                              <Truck className="w-3 h-3 shrink-0" />
                            )}
                            <span>{card.meta}</span>
                          </div>
                        )}
                        <p className="text-xs opacity-85 leading-relaxed">{card.desc}</p>
                        {card.bullets?.length > 0 && (
                          <ul className="pt-1 space-y-1 text-[11.5px] opacity-85">
                            {card.bullets.map((b, bi) => (
                              <li key={bi} className="flex items-start gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-[#e5c158] mt-1.5 shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {card.equipment?.length > 0 && (
                          <div className={`mt-2 pt-2 border-t space-y-1 text-[11px] ${isDark ? "border-white/10" : "border-slate-200"}`}>
                            <div className={`font-mono font-bold uppercase tracking-wider text-[10px] ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
                              Wyposażenie:
                            </div>
                            <ul className="space-y-0.5 opacity-90">
                              {card.equipment.map((eq, ei) => (
                                <li key={ei} className="flex items-start gap-1.5">
                                  <span className={`w-1 h-1 rounded-full mt-1.5 shrink-0 ${isDark ? "bg-[#e5c158]" : "bg-red-700"}`} />
                                  <span>{eq}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {card.mustCheck?.length > 0 && (
                          <div className={`mt-2 rounded-xl border p-2 space-y-1 text-[11px] ${
                            isDark ? "bg-emerald-950/30 border-emerald-500/30" : "bg-emerald-50 border-emerald-300"
                          }`}>
                            <div className={`font-mono font-bold uppercase tracking-wider text-[10px] ${isDark ? "text-emerald-300" : "text-emerald-800"}`}>
                              Kontrola skrytek:
                            </div>
                            <ul className="space-y-0.5 opacity-90">
                              {card.mustCheck.map((mc, mi) => (
                                <li key={mi} className="flex items-start gap-1.5">
                                  <span className={`w-1 h-1 rounded-full mt-1.5 shrink-0 ${isDark ? "bg-emerald-400" : "bg-emerald-700"}`} />
                                  <span>{mc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* STEPS */}
            {sec.type === "steps" && (
              <div className="space-y-3">
                {(sec.steps || []).map((st, si) => {
                  const stepPhoto = st.photoId ? resolvePhoto(st.photoId) : null;
                  return (
                    <div
                      key={si}
                      className={`p-3 sm:p-3.5 rounded-2xl border-l-2 border flex flex-col sm:flex-row sm:items-center gap-3 ${
                        isDark ? "border-white/10 border-l-red-500/75 bg-black/25" : "border-slate-200 border-l-red-500 bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-red-800 text-[#fde68a] border border-red-500/45 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {si + 1}
                        </span>
                        <div className="min-w-0">
                          <h4 className={`font-bold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>{st.title}</h4>
                          <p className="text-xs sm:text-[13.5px] opacity-85 mt-0.5 leading-relaxed">{st.desc}</p>
                        </div>
                      </div>
                      {stepPhoto && (
                        <button
                          type="button"
                          onClick={() => onOpenLightbox?.(stepPhoto)}
                          className="group relative w-full sm:w-44 aspect-[16/10] rounded-xl overflow-hidden bg-black/45 border border-white/10 shrink-0 cursor-zoom-in block"
                        >
                          <img
                            src={stepPhoto.url}
                            alt={stepPhoto.alt}
                            loading="lazy"
                            className={
                              stepPhoto.fit === "contain"
                                ? "w-full h-full object-contain bg-[#0c0d11] transition-transform duration-300 group-hover:scale-105"
                                : "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            }
                          />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* PHOTO GRID (no sources/credits, clean photos with short label) */}
            {sec.type === "photo_grid" && (
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${sec.cols === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"} gap-3`}>
                {(sec.items || []).map((item, pi) => {
                  const p = item.photoId ? resolvePhoto(item.photoId) : null;
                  if (!p) return null;
                  return (
                    <button
                      key={pi}
                      type="button"
                      onClick={() => onOpenLightbox?.(p)}
                      className={`group relative rounded-2xl overflow-hidden border aspect-[16/10] bg-black/45 block cursor-zoom-in text-left ${
                        isDark ? "border-white/12" : "border-slate-200"
                      }`}
                    >
                      <img
                        src={p.url}
                        alt={p.alt}
                        loading="lazy"
                        className={
                          p.fit === "contain"
                            ? "w-full h-full object-contain bg-[#0c0d11] transition-transform duration-300 group-hover:scale-105"
                            : "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        }
                      />
                      {item.label && (
                        <span className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-black/85 via-black/50 to-transparent text-white text-xs font-bold leading-snug">
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* FLOWCHART */}
            {sec.type === "flowchart" && <FlowchartRenderer flowchart={sec.flowchart} isDark={isDark} />}

            {/* SVG SCHEMATIC */}
            {sec.type === "schematic" && sec.schematicId && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-mono font-bold text-[#e5c158] uppercase tracking-wider min-w-0 leading-snug">{sec.caption || "Schemat wizualny SVG"}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox?.({
                        alt: sec.title || chapter.title,
                        caption: sec.caption || `Schemat do rozdziału SOP ${chapter.code}`,
                        svgNode: <FireSchematicSvg id={sec.schematicId} />,
                      })
                    }
                    className="text-[#e5c158] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" /> Powiększ
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <FireSchematicSvg id={sec.schematicId} />
                </div>
              </div>
            )}

            {/* ALERT */}
            {sec.type === "alert" && (
              <div className={`p-4 rounded-2xl border-l-4 flex items-start gap-3 text-xs sm:text-[13.5px] ${
                sec.level === "danger"
                  ? isDark ? "bg-red-950/45 border-red-500 text-red-50" : "bg-red-50 border-red-600 text-red-950"
                  : sec.level === "warning"
                  ? isDark ? "bg-amber-950/40 border-amber-400 text-amber-50" : "bg-amber-50 border-amber-500 text-amber-950"
                  : isDark ? "bg-sky-950/40 border-sky-400 text-sky-50" : "bg-sky-50 border-sky-500 text-sky-950"
              }`}>
                {sec.level === "info" ? (
                  <Info className="w-5 h-5 shrink-0 mt-0.5 text-sky-400" />
                ) : (
                  <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${sec.level === "danger" ? "text-red-400" : "text-amber-400"}`} />
                )}
                <div className="space-y-1 min-w-0 flex-1">
                  {sec.alertTitle && <strong className="block text-xs uppercase tracking-wider">{sec.alertTitle}</strong>}
                  {sec.content && <p className="leading-relaxed">{sec.content}</p>}
                  {sec.items?.length > 0 && (
                    <ul className="space-y-1 pt-0.5">
                      {sec.items.map((it, ii) => (
                        <li key={ii} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-current mt-2 shrink-0 opacity-75" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* RADIO SAMPLES */}
            {sec.type === "radio" && (
              <RadioSamplesBlock items={sec.items} isDark={isDark} onShowToast={onShowToast} />
            )}

            {/* CALLOUT SCENARIOS GRID */}
            {sec.type === "callout_grid" && (
              <CalloutGridBlock items={sec.items} isDark={isDark} onOpenLightbox={onOpenLightbox} onShowToast={onShowToast} />
            )}

            {/* SINGLE PHOTO */}
            {sec.type === "photo" && (() => {
              const p = resolvePhoto(sec.photoId);
              if (!p) return null;
              return (
                <figure className={`rounded-2xl overflow-hidden border ${isDark ? "border-white/10 bg-black/35" : "border-slate-200 bg-slate-100"}`}>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox?.(p)}
                    className="group relative w-full block cursor-zoom-in overflow-hidden aspect-[16/9] max-h-[340px]"
                  >
                    <img src={p.url} alt={p.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold flex items-center gap-1">
                      <Maximize2 className="w-3 h-3" /> Powiększ
                    </span>
                  </button>
                </figure>
              );
            })()}
          </section>
        ))}
      </div>
    </article>
  );
}
