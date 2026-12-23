import React, { useState } from "react";
import { Compass, Maximize2 } from "lucide-react";
import { SCHEMATICS_CATALOG, FireSchematicSvg } from "./FireSchematicsSvg";

export default function DiagramsView({ isDark, onOpenLightbox }) {
  const [activeId, setActiveId] = useState(SCHEMATICS_CATALOG[0].id);
  const current = SCHEMATICS_CATALOG.find((s) => s.id === activeId) || SCHEMATICS_CATALOG[0];

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-2">
              <Compass className="w-3 h-3" />
              Grafiki edukacyjne SVG
            </span>
            <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Interaktywne Schematy i Plansze Szkoleniowe
            </h2>
            <p className="text-xs sm:text-sm opacity-75 mt-1">
              {SCHEMATICS_CATALOG.length} autorskich plansz wektorowych opisanych po polsku - kliknij przycisk powiększenia, aby otworzyć schemat na pełnym ekranie.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenLightbox?.({
                alt: current.title,
                caption: current.desc,
                svgNode: <FireSchematicSvg id={current.id} />,
              })
            }
            className="safd-glass-pill-active px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Pełny ekran</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {SCHEMATICS_CATALOG.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                activeId === item.id ? "safd-glass-pill-active font-bold" : "safd-glass-tile"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#e5c158] font-bold">
                {current.category}
              </span>
              <h3 className="text-base font-extrabold">{current.title}</h3>
              <p className="text-xs opacity-75">{current.desc}</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <FireSchematicSvg id={current.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
