import React, { useState, useMemo } from "react";
import { Clapperboard, Search, ArrowRight, AlertTriangle } from "lucide-react";
import { resolvePhoto } from "../data/photosRegistry";

export default function ScenariosView({ scenarios = [], isDark, onSelectArticle }) {
  const [filterPriority, setFilterPriority] = useState("Wszystkie");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scenarios.filter((s) => {
      if (filterPriority !== "Wszystkie" && s.scenarioMeta?.priority !== filterPriority) return false;
      if (!q) return true;
      return `${s.title} ${s.summary} ${(s.tags || []).join(" ")} ${s.scenarioMeta?.incidentType || ""}`.toLowerCase().includes(q);
    });
  }, [scenarios, filterPriority, search]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
              <Clapperboard className="w-3 h-3" /> Kategoria 15 • FiveM RolePlay
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Baza {scenarios.length} Scenariuszy RolePlay
            </h2>
            <p className="text-xs sm:text-sm opacity-75 mt-1">
              Każdy scenariusz ma własną specyfikę: zgłoszenie, siły, zagrożenia, schemat, dowodzenie ICS, korespondencję radiową, przebieg RP i błędy.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj scenariusza..."
              className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["Wszystkie", "Standard", "Priorytet", "Krytyczny"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${filterPriority === p ? "safd-glass-pill-active font-bold" : "safd-glass-tile"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((sc) => {
          const photo = resolvePhoto(sc.photoId);
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => onSelectArticle(sc.id)}
              className="safd-glass-bento rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer group"
            >
              {photo && (
                <div className="aspect-[16/9] w-full overflow-hidden bg-black/50 relative">
                  <img src={photo.url} alt={photo.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className={`absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    sc.scenarioMeta?.priority === "Krytyczny" ? "bg-red-600 text-white" : sc.scenarioMeta?.priority === "Priorytet" ? "bg-amber-500 text-black" : "bg-sky-600 text-white"
                  }`}>
                    {sc.scenarioMeta?.priority || "Standard"}
                  </span>
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[10.5px] font-mono">
                  <span className="text-[#e5c158] font-bold">SCENARIUSZ {sc.code}</span>
                  <span className="opacity-65 truncate ml-2">{sc.scenarioMeta?.incidentType}</span>
                </div>
                <h3 className={`text-sm font-black leading-snug ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                  {sc.title}
                </h3>
                <p className="text-xs opacity-75 line-clamp-2 flex-1">{sc.summary}</p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 opacity-75 truncate">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{(sc.scenarioMeta?.hazards || [])[0] || "Ocena zagrożeń"}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#e5c158] shrink-0" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
