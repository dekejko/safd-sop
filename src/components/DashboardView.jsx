import React, { useState, useEffect } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  Shield, Flame, Radio, HeartPulse, Biohazard, Siren,
  Search, Clock, Layers, Copy, Check, ChevronRight, ChevronDown, ChevronUp,
} from "lucide-react";

const ICON_MAP = { Shield, Flame, Radio, HeartPulse, Biohazard, Siren };

function QuickCheatSheet({ isDark, onSelectChapter, onShowToast }) {
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState("codes");
  const [copied, setCopied] = useState(null);

  const copy = (k, text, label) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(k);
    onShowToast?.(`Skopiowano: ${label}`);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <div className="safd-glass-card rounded-[24px] overflow-hidden">
      <div className={`p-4 space-y-3 ${expanded ? `border-b ${isDark ? "border-white/10" : "border-slate-200"}` : ""}`}>
        <div className="flex items-center justify-between gap-2">
          <button type="button" onClick={() => setExpanded((v) => !v)} className="flex items-center gap-2.5 text-left cursor-pointer">
            <div className="p-2 rounded-xl bg-red-600/20 text-[#e5c158]">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-xs sm:text-sm font-black uppercase tracking-wider ${isDark ? "text-white" : "text-slate-900"}`}>
                Szybka ściąga służbowa Station 18
              </h3>
              <p className="text-[11px] opacity-65">Clear Speech, NFPA 704, 3S + c-ABCDE i LCES</p>
            </div>
          </button>
          <button type="button" onClick={() => setExpanded((v) => !v)} className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1 cursor-pointer">
            <span>{expanded ? "Zwiń" : "Rozwiń"}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="safd-glass-segment p-1 rounded-2xl grid grid-cols-3 gap-1">
          {[{ id: "codes", label: "Clear Speech & MAYDAY" }, { id: "nfpa", label: "NFPA 704" }, { id: "ems", label: "c-ABCDE / LCES" }].map((t) => (
            <button key={t.id} type="button" onClick={() => { setTab(t.id); setExpanded(true); }} className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${expanded && tab === t.id ? "safd-glass-pill-active" : "opacity-75 hover:opacity-100"}`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="p-4 sm:p-5 space-y-3 text-xs animate-fadeIn">
          {tab === "codes" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="safd-glass-callout p-3.5 rounded-2xl space-y-1 font-mono text-[11.5px]">
                <div><strong className="text-[#e5c158]">Clear Speech</strong> (bez kodów 10-x) + 6 kodów statusu:</div>
                <div><strong className="text-sky-300">Kod 1</strong> Rutynowy • <strong className="text-amber-200">Kod 2</strong> Pilny bez syreny • <strong className="text-red-400">Kod 3</strong> Światła + syrena</div>
                <div><strong className="text-emerald-300">Kod 4</strong> Opanowane • <strong className="text-white">Kod 6</strong> Na miejscu / w terenie • <strong className="text-gray-300">Kod 7</strong> Posiłek</div>
              </div>
              <div className="safd-glass-callout p-3.5 rounded-2xl space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-red-400">MAYDAY (LUNAR)</strong>
                  <button type="button" onClick={() => copy("m", "MAYDAY, MAYDAY, MAYDAY! [Unit], [Nazwisko], [Lokalizacja], [Zadanie + PSI], [Czego potrzebuję].", "MAYDAY")} className="safd-glass-icon-btn px-2.5 py-1 rounded-full text-[11px] flex items-center gap-1 cursor-pointer">
                    {copied === "m" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />} Kopiuj
                  </button>
                </div>
                <p className="font-mono text-[11px] opacity-90">L-Location • U-Unit • N-Name • A-Assignment & Air • R-Resources</p>
              </div>
            </div>
          )}
          {tab === "nfpa" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-blue-950/50 border border-blue-400/40"><strong className="text-blue-300 block">Niebieski - Zdrowie</strong>0-4</div>
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-400/40"><strong className="text-red-300 block">Czerwony - Palność</strong>0-4</div>
              <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/40"><strong className="text-amber-300 block">Żółty - Reaktywność</strong>0-4</div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/25"><strong className="block">Biały - Specjalne</strong>OX • W przekreślone • SA</div>
            </div>
          )}
          {tab === "ems" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="safd-glass-callout p-3.5 rounded-2xl"><strong className="text-rose-400 block mb-1">3S + c-ABCDE</strong>Situation/Safety/Sitrep → krwotok → Airway → Breathing → Circulation → Disability → Exposure</div>
              <div className="safd-glass-callout p-3.5 rounded-2xl"><strong className="text-emerald-400 block mb-1">LCES (Wildland)</strong>Lookouts (obserwatorzy) • Communications • Escape Routes (min. 2) • Safety Zones</div>
            </div>
          )}
          <div className="flex flex-wrap gap-3 text-[11px]">
            <button type="button" onClick={() => onSelectChapter("ch-201")} className="text-[#e5c158] hover:underline cursor-pointer">→ 201 Radio (Clear Speech)</button>
            <button type="button" onClick={() => onSelectChapter("ch-401")} className="text-[#e5c158] hover:underline cursor-pointer">→ 401 BLS / RKO</button>
            <button type="button" onClick={() => onSelectChapter("ch-502")} className="text-[#e5c158] hover:underline cursor-pointer">→ 502 HazMat</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardView({
  isDark,
  theme = "dark",
  groups = [],
  chapters = [],
  setActiveTab,
  onSelectChapter,
  onOpenSpotlight,
  onShowToast,
}) {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().split(" ")[0]);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const quickLinks = [
    { label: "101 Stopnie i Struktura", id: "ch-101", desc: "Chain of Command" },
    { label: "103 PPE / SCBA i Sprzęt", id: "ch-103", desc: "Zdjęcia i schematy" },
    { label: "201 Radio (Clear Speech)", id: "ch-201", desc: "Callsigns i MAYDAY" },
    { label: "302 Pożary Budynków", id: "ch-302", desc: "Engine vs Truck, 2-In/2-Out" },
    { label: "401 BLS, RKO i AED", id: "ch-401", desc: "3S + c-ABCDE" },
    { label: "502 HazMat i NFPA 704", id: "ch-502", desc: "Strefy i ERG" },
    { label: "601 Sytuacyjne Wezwania", id: "ch-601", desc: "16 szybkich kart" },
    { label: "104 Flota Pojazdów", id: "ch-104", desc: "16 typów wozów" },
  ];

  return (
    <div className="space-y-6 pb-4 animate-fadeIn">
      {/* HERO */}
      <div className="rounded-[28px] p-5 sm:p-7 relative overflow-hidden safd-glass-hero">
        <div className="absolute -right-8 -bottom-10 opacity-[0.07] pointer-events-none w-56 h-56 sm:w-80 sm:h-80">
          <BadgeLogo className="w-full h-full" alt="" />
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border flex items-center justify-center p-2 shrink-0 ${isDark ? "bg-black/35 border-[#e5c158]/40" : "bg-white border-red-200"}`}>
              <BadgeLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${isDark ? "bg-red-600/25 text-red-200 border-red-400/35" : "bg-red-100 text-red-900 border-red-300"}`}>
                  FIRE STATION 18 - SAN ANDREAS
                </span>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${isDark ? "bg-[#e5c158]/15 text-[#e5c158] border-[#e5c158]/35" : "bg-amber-100 text-amber-900 border-amber-300"}`}>
                  {groups.length} sekcji • {chapters.length} rozdziałów
                </span>
              </div>
              <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                San Andreas <span className={theme === "mono" ? "text-gray-300" : isDark ? "text-[#e5c158]" : "text-red-700"}>Fire Department</span>
              </h1>
              <p className={`text-xs sm:text-sm font-mono uppercase tracking-widest mt-1 ${isDark ? "text-red-200/90" : "text-red-800"}`}>
                Standard Operating Procedures (SOP)
              </p>
              <p className="text-xs sm:text-sm opacity-80 mt-2 max-w-2xl leading-relaxed">
                Krótko, konkretnie i wizualnie: wiedza potrzebna do służby w SAFD. Tabele, zdjęcia operacyjne, schematy i 16 kart wezwań alarmowych.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <div className="safd-glass-tile flex items-center justify-center gap-2 text-xs sm:text-sm font-mono font-bold px-4 py-2 rounded-full text-[#e5c158]">
              <Clock className="w-4 h-4 text-red-400" />
              <span>{clock || "00:00:00"}</span>
            </div>
            <button type="button" onClick={() => onOpenSpotlight?.()} className="safd-glass-input px-4 py-2.5 rounded-full text-xs flex items-center gap-2.5 cursor-pointer hover:border-[#e5c158]/60 min-w-[230px]">
              <Search className="w-4 h-4 text-[#e5c158] shrink-0" />
              <span className="opacity-70 flex-1 text-left">Szukaj: SCBA, 1.75&quot;, RKO...</span>
              <kbd className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white/10 opacity-70">Ctrl K</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* BEGINNER 4-STEP STARTER */}
      <div className="safd-glass-card rounded-[24px] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-600/20 text-emerald-300 border border-emerald-500/35">
              Start dla początkujących
            </span>
            <h2 className={`text-sm sm:text-base font-black mt-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
              Nowy w SAFD? Naucz się podstaw w 4 prostych krokach
            </h2>
          </div>
          <button type="button" onClick={() => setActiveTab("diagrams")} className="text-xs font-semibold text-[#e5c158] hover:underline cursor-pointer">
            Wszystkie schematy obrazkowe →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { n: "1", id: "ch-101", title: "Remiza, dyżur i stopnie", desc: "Jak wygląda zwykła zmiana i kto dowodzi", c: "#ef4444" },
            { n: "2", id: "ch-201", title: "Radio - co i jak mówić", desc: "Clear Speech + Kody 1, 2, 3, 4, 6, 7", c: "#38bdf8" },
            { n: "3", id: "ch-301", title: "Węże, hydranty i gaszenie", desc: "Linie 1\" / 1.75\" / 2.5\" / 5\" LDH, hydranty, gaśnica", c: "#f97316" },
            { n: "4", id: "ch-501", title: "Wypadek auta - słupki i aku", desc: "Gdzie są akumulatory, jak odpiąć, gdzie ciąć", c: "#22c55e" },
          ].map((st) => (
            <button
              key={st.n}
              type="button"
              onClick={() => onSelectChapter(st.id)}
              className="safd-glass-bento p-3.5 rounded-2xl text-left cursor-pointer group flex items-start gap-3"
            >
              <span
                className="w-8 h-8 rounded-xl text-sm font-mono font-black flex items-center justify-center shrink-0 text-[#0b0708]"
                style={{ backgroundColor: st.c }}
              >
                {st.n}
              </span>
              <div className="min-w-0">
                <div className={`text-xs sm:text-[13px] font-black leading-snug ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                  {st.title}
                </div>
                <p className="text-[11px] opacity-70 mt-0.5 leading-snug">{st.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* QUICK ACCESS */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className={`text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            <Layers className="w-4 h-4" /> Najważniejsze rozdziały
          </span>
          <button type="button" onClick={() => setActiveTab("sop")} className="text-xs font-semibold text-[#e5c158] hover:underline cursor-pointer">
            Otwórz spis SOP →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2.5">
          <button type="button" onClick={() => setActiveTab("reports")} className="safd-glass-bento p-3.5 rounded-2xl text-left cursor-pointer group flex items-center justify-between gap-2 border-[#e5c158]/30">
            <div className="min-w-0">
              <div className={`text-xs sm:text-[13px] font-black truncate ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>Raporty ze zdarzeń i MIST</div>
              <div className="text-[11px] opacity-70 truncate mt-0.5">Archiwum na stronie + automatyczna kompresja zdjęć</div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#e5c158] shrink-0" />
          </button>
          <button type="button" onClick={() => setActiveTab("scenarios")} className="safd-glass-bento p-3.5 rounded-2xl text-left cursor-pointer group flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className={`text-xs sm:text-[13px] font-bold truncate ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>16 kart wezwań alarmowych</div>
              <div className="text-[11px] opacity-65 truncate mt-0.5">Szybkie kroki działania i meldunki radiowe</div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 shrink-0" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {quickLinks.map((ql) => (
            <button key={ql.id} type="button" onClick={() => onSelectChapter(ql.id)} className="safd-glass-bento p-3.5 rounded-2xl text-left cursor-pointer group flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className={`text-xs sm:text-[13px] font-bold truncate ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>{ql.label}</div>
                <div className="text-[11px] opacity-65 truncate mt-0.5">{ql.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* 6 SECTIONS GRID */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className={`text-xs sm:text-sm font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            6 sekcji podręcznika SOP
          </h2>
          <span className="text-[11px] font-mono opacity-65">Wzór: DOSARP / LSFD / FEMA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {groups.map((grp) => {
            const Icon = ICON_MAP[grp.icon] || Shield;
            const grpChs = chapters.filter((c) => c.groupId === grp.id);
            return (
              <div key={grp.id} className="safd-glass-card rounded-[22px] p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${grp.accent}22`, color: grp.accent }}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold text-[#e5c158] block leading-none">SEKCJA {grp.code}</span>
                      <h3 className={`text-sm font-black truncate mt-0.5 ${isDark ? "text-white" : "text-slate-900"}`}>{grp.title}</h3>
                    </div>
                  </div>
                </div>
                <p className="text-xs opacity-75 leading-relaxed">{grp.description}</p>
                <div className="space-y-1 pt-1 border-t border-white/10">
                  {grpChs.map((ch) => (
                    <button key={ch.id} type="button" onClick={() => onSelectChapter(ch.id)} className="w-full text-left px-2.5 py-1.5 rounded-xl text-xs hover:bg-white/[0.07] flex items-center justify-between gap-2 cursor-pointer group">
                      <span className="truncate"><span className="font-mono text-[#e5c158] font-bold mr-2">{ch.code}</span>{ch.shortTitle || ch.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <QuickCheatSheet isDark={isDark} onSelectChapter={onSelectChapter} onShowToast={onShowToast} />
    </div>
  );
}
