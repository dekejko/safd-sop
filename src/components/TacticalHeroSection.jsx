import React from "react";
import BadgeLogo from "./BadgeLogo";
import { Activity, ChevronRight } from "lucide-react";

export default function TacticalHeroSection({ isDark, theme = "dark", setActiveTab }) {
  return (
    <section className="mb-5 no-print">
      <div className="rounded-[24px] p-4 sm:p-5 relative overflow-hidden safd-glass-hero">
        <div className="absolute -right-6 -bottom-6 opacity-[0.06] pointer-events-none w-48 h-48 sm:w-64 sm:h-64">
          <BadgeLogo className="w-full h-full" alt="" />
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className={`w-14 h-14 sm:w-18 sm:h-18 rounded-2xl border flex items-center justify-center p-1.5 shrink-0 ${
              isDark ? "bg-black/35 border-[#e5c158]/35" : "bg-white border-red-200"
            }`}>
              <BadgeLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <span className={`text-[9.5px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  theme === "mono"
                    ? "bg-white/10 text-white border-white/20"
                    : isDark
                    ? "bg-[#e5c158]/15 text-[#e5c158] border-[#e5c158]/35"
                    : "bg-amber-100 text-amber-900 border-amber-300"
                }`}>
                  STATE OF SAN ANDREAS • FIRE &amp; RESCUE
                </span>
                <span className={`text-[9.5px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${
                  isDark ? "bg-red-600/20 text-red-200 border-red-400/30" : "bg-red-50 text-red-800 border-red-200"
                }`}>
                  STATION 18
                </span>
              </div>
              <h1 className={`text-lg sm:text-2xl font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                Standard Operating Procedures{" "}
                <span className={theme === "mono" ? "text-gray-300" : isDark ? "text-[#e5c158]" : "text-red-700"}>(SOP)</span>
              </h1>
              <p className={`text-xs sm:text-[13px] mt-0.5 italic ${isDark ? "text-red-200/85" : "text-slate-600"}`}>
                „Odwaga, Służba, Ochrona — Gotowi do działania”
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab("dashboard");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="safd-glass-pill-active px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer self-start lg:self-auto shrink-0"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Panel Główny</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
