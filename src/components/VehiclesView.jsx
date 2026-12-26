import React, { useState, useMemo } from "react";
import { Truck, Search, Users, Maximize2, PackageCheck, Wrench } from "lucide-react";
import { resolvePhoto } from "../data/photosRegistry";
import { getAudiobookById } from "../data/audiobooksData";
import InlineAudioBar from "./InlineAudioBar";

export default function VehiclesView({ vehicles = [], isDark, onOpenLightbox, onOpenAudiobooks }) {
  const [search, setSearch] = useState("");
  const fleetAudio = getAudiobookById("sop-104-flota");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (!q) return true;
      const hay = [
        v.title,
        v.badge || "",
        v.desc || "",
        v.meta || "",
        ...(v.equipment || []),
        ...(v.mustCheck || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [vehicles, search]);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1.5 mb-1.5 ${
              isDark ? "bg-red-600/20 border-red-400/30 text-[#e5c158]" : "bg-red-100 border-red-300 text-red-900"
            }`}>
              <Truck className="w-3 h-3" /> SOP 104 - Flota SAFD
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Pojazdy Pożarnicze i Ratownicze ({vehicles.length})
            </h2>
            <p className="text-xs sm:text-sm opacity-75 mt-1">
              Rola, obsada, wymagane wyposażenie ze skrytek oraz lista kontrolna przed wyjazdem dla każdego pojazdu SAFD.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Szukaj pojazdu lub sprzętu..."
              className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs"
            />
          </div>
        </div>

        {fleetAudio && (
          <InlineAudioBar
            episode={fleetAudio}
            isDark={isDark}
            label="Posłuchaj: Flota SAFD i kontrola skrytek (SOP 104)"
            onOpenLibrary={onOpenAudiobooks}
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((veh, idx) => {
          const photo = resolvePhoto(veh.photoId);
          return (
            <div key={veh.id || idx} className="safd-glass-bento rounded-[22px] overflow-hidden flex flex-col">
              {photo && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox?.(photo)}
                  className="aspect-[16/9] w-full overflow-hidden bg-black/50 relative block cursor-zoom-in group"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                    {veh.badge}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-black/65 text-white opacity-80 group-hover:opacity-100">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </button>
              )}
              <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`text-base font-black leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>
                      {veh.title}
                    </h3>
                    {veh.meta && (
                      <span className={`text-[11px] font-mono font-bold inline-flex items-center gap-1 ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
                        <Users className="w-3.5 h-3.5 shrink-0" />
                        {veh.meta}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] opacity-85 leading-relaxed">{veh.desc}</p>
                </div>

                {veh.equipment?.length > 0 && (
                  <div className={`rounded-2xl border p-3 space-y-1.5 ${
                    isDark ? "bg-white/[0.03] border-white/10" : "bg-white/75 border-red-200/80"
                  }`}>
                    <div className={`text-[10.5px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 ${
                      isDark ? "text-[#e5c158]" : "text-red-800"
                    }`}>
                      <Wrench className="w-3.5 h-3.5 shrink-0" /> Wyposażenie na pojeździe
                    </div>
                    <ul className="space-y-1 text-xs leading-snug opacity-90">
                      {veh.equipment.map((eq, ei) => (
                        <li key={ei} className="flex items-start gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${isDark ? "bg-[#e5c158]" : "bg-red-700"}`} />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {veh.mustCheck?.length > 0 && (
                  <div className={`rounded-2xl border p-3 space-y-1.5 mt-auto ${
                    isDark ? "bg-emerald-950/30 border-emerald-500/30" : "bg-emerald-50/90 border-emerald-300"
                  }`}>
                    <div className={`text-[10.5px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 ${
                      isDark ? "text-emerald-300" : "text-emerald-800"
                    }`}>
                      <PackageCheck className="w-3.5 h-3.5 shrink-0" /> Kontrola bagażnika / skrytek przed wyjazdem
                    </div>
                    <ul className="space-y-1 text-xs leading-snug opacity-90">
                      {veh.mustCheck.map((mc, mi) => (
                        <li key={mi} className="flex items-start gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${isDark ? "bg-emerald-400" : "bg-emerald-700"}`} />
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
    </div>
  );
}
