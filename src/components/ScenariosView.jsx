import React, { useState, useMemo } from "react";
import { Siren, Search, Copy, Check, Maximize2 } from "lucide-react";
import { resolvePhoto } from "../data/photosRegistry";

export default function ScenariosView({ scenarios = [], isDark, onOpenLightbox, onShowToast }) {
  const [filterPriority, setFilterPriority] = useState("Wszystkie");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scenarios.filter((s) => {
      if (filterPriority !== "Wszystkie" && s.priority !== filterPriority) return false;
      if (!q) return true;
      return `${s.title} ${s.category} ${s.dispatch} ${(s.units || []).join(" ")} ${(s.steps || []).join(" ")}`.toLowerCase().includes(q);
    });
  }, [scenarios, filterPriority, search]);

  const copyRadio = (id, text, title) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    onShowToast?.(`Skopiowano meldunek: ${title}`);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
              <Siren className="w-3 h-3" /> SOP 601 - Sytuacyjne wezwania
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Karty wezwań alarmowych ({scenarios.length})
            </h2>
            <p className="text-xs sm:text-sm opacity-75 mt-1">Samo mięso: zgłoszenie, siły, 4 krótkie kroki i gotowy meldunek radiowy.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Szukaj wezwania..." className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs" />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["Wszystkie", "Alarmowy", "Priorytet", "Krytyczny"].map((p) => (
            <button key={p} type="button" onClick={() => setFilterPriority(p)} className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${filterPriority === p ? "safd-glass-pill-active font-bold" : "safd-glass-tile"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((sc, idx) => {
          const photo = resolvePhoto(sc.photoId);
          return (
            <div key={sc.id || idx} className="safd-glass-card rounded-2xl overflow-hidden flex flex-col">
              {photo && (
                <button type="button" onClick={() => onOpenLightbox?.(photo)} className="aspect-[16/8] w-full overflow-hidden bg-black/50 relative block cursor-zoom-in group">
                  <img src={photo.url} alt={photo.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${sc.priority === "Krytyczny" || sc.priority === "Alarmowy" ? "bg-red-600 text-white" : "bg-amber-500 text-black"}`}>
                    {sc.priority}
                  </span>
                  <span className="absolute bottom-2 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                    {sc.category}
                  </span>
                  <span className="absolute bottom-2 right-2.5 p-1.5 rounded-full bg-black/65 text-white opacity-80 group-hover:opacity-100">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </button>
              )}
              <div className="p-4 flex-1 flex flex-col gap-2.5 text-xs">
                <h3 className={`text-sm font-black ${isDark ? "text-white" : "text-slate-900"}`}>{sc.title}</h3>
                <div className={`p-2.5 rounded-xl font-mono text-[11px] ${isDark ? "bg-red-950/35 border border-red-500/20 text-red-100" : "bg-red-50 border border-red-200 text-red-900"}`}>
                  <strong>Zgłoszenie:</strong> {sc.dispatch}
                </div>
                <div className="flex flex-wrap gap-1">
                  {(sc.units || []).map((u, ui) => (
                    <span key={ui} className="px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/10 font-mono text-[10.5px]">{u}</span>
                  ))}
                </div>
                <ol className="space-y-1 list-decimal list-inside opacity-90 flex-1 leading-relaxed">
                  {(sc.steps || []).map((s, si) => <li key={si}>{s}</li>)}
                </ol>
                {sc.radio && (
                  <div className={`pt-2 border-t flex items-start justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                    <p className="font-mono text-[11px] text-sky-300 leading-snug flex-1">{sc.radio}</p>
                    <button type="button" onClick={() => copyRadio(sc.id || idx, sc.radio, sc.title)} className="safd-glass-icon-btn p-1.5 rounded-lg cursor-pointer shrink-0" title="Kopiuj meldunek">
                      {copiedId === (sc.id || idx) ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
