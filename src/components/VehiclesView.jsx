import React, { useState, useMemo } from "react";
import { Truck, Search, Users, Maximize2 } from "lucide-react";
import { resolvePhoto } from "../data/photosRegistry";

export default function VehiclesView({ vehicles = [], isDark, onOpenLightbox }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => !q || `${v.title} ${v.badge || ""} ${v.desc || ""} ${v.meta || ""}`.toLowerCase().includes(q));
  }, [vehicles, search]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
            <Truck className="w-3 h-3" /> SOP 104 - Flota SAFD
          </span>
          <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Pojazdy Pożarnicze i Ratownicze ({vehicles.length})
          </h2>
          <p className="text-xs sm:text-sm opacity-75 mt-1">Konkretny opis roli i typowej obsady każdego pojazdu ze zdjęciami z naszego serwera i floty SAFD.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Szukaj pojazdu (np. Ladder, HazMat)..." className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((veh, idx) => {
          const photo = resolvePhoto(veh.photoId);
          return (
            <div key={veh.id || idx} className="safd-glass-bento rounded-[22px] overflow-hidden flex flex-col">
              {photo && (
                <button type="button" onClick={() => onOpenLightbox?.(photo)} className="aspect-[16/10] w-full overflow-hidden bg-black/50 relative block cursor-zoom-in group">
                  <img src={photo.url} alt={photo.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                    {veh.badge}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-black/65 text-white opacity-80 group-hover:opacity-100">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
              )}
              <div className="p-4 flex-1 flex flex-col gap-2">
                <h3 className={`text-sm font-black leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>{veh.title}</h3>
                <p className="text-xs opacity-80 leading-relaxed flex-1">{veh.desc}</p>
                {veh.meta && (
                  <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-[#e5c158] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>{veh.meta}</span>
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
