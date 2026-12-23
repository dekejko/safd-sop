import React, { useState, useMemo } from "react";
import { Truck, Search, ArrowRight, Users } from "lucide-react";
import { resolvePhoto } from "../data/photosRegistry";

export default function VehiclesView({ vehicles = [], isDark, onSelectArticle }) {
  const [filterCat, setFilterCat] = useState("Wszystkie");
  const [search, setSearch] = useState("");

  const cats = useMemo(() => {
    const set = new Set(vehicles.map((v) => v.vehicleMeta?.category || "Inne"));
    return ["Wszystkie", ...Array.from(set)];
  }, [vehicles]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (filterCat !== "Wszystkie" && (v.vehicleMeta?.category || "Inne") !== filterCat) return false;
      if (!q) return true;
      return `${v.title} ${v.summary} ${(v.tags || []).join(" ")} ${v.vehicleMeta?.primaryRole || ""}`.toLowerCase().includes(q);
    });
  }, [vehicles, filterCat, search]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
              <Truck className="w-3 h-3" /> Kategoria 04 • Flota SAFD
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Baza Pojazdów Pożarniczych i Ratowniczych
            </h2>
            <p className="text-xs sm:text-sm opacity-75 mt-1">
              {vehicles.length} typów pojazdów z fotografiami rzeczywistymi (IRL), obsadą, zadaniami i ograniczeniami operacyjnymi.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj pojazdu (np. Ladder, HazMat)..."
              className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilterCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${filterCat === c ? "safd-glass-pill-active font-bold" : "safd-glass-tile"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((veh) => {
          const photo = resolvePhoto(veh.photoId);
          return (
            <button
              key={veh.id}
              type="button"
              onClick={() => onSelectArticle(veh.id)}
              className="safd-glass-bento rounded-[22px] overflow-hidden text-left flex flex-col cursor-pointer group"
            >
              {photo && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-black/50 relative">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                    {veh.vehicleMeta?.category || "Pojazd"}
                  </span>
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-bold text-[#e5c158]">SOP {veh.code}</span>
                  <span className="text-[10.5px] opacity-65 font-mono">{veh.vehicleMeta?.callsignExample}</span>
                </div>
                <h3 className={`text-sm font-black leading-snug ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                  {veh.title}
                </h3>
                <p className="text-xs opacity-75 line-clamp-2 flex-1">{veh.summary}</p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 opacity-75 truncate">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{veh.vehicleMeta?.crew}</span>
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
