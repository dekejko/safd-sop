import React, { useState, useEffect } from "react";
import BadgeLogo from "./BadgeLogo";
import {
  Shield, Flame, HardHat, Truck, Radio, Network, Building2, Car,
  AlertTriangle, HeartPulse, Trees, Biohazard, Compass, Handshake,
  Clapperboard, GraduationCap, Search, Clock, Layers, Copy, Check,
  ChevronRight, ChevronDown, ChevronUp, Info,
} from "lucide-react";

const ICON_MAP = {
  Shield, Flame, HardHat, Truck, Radio, Network, Building2, Car,
  AlertTriangle, HeartPulse, Trees, Biohazard, Compass, Handshake,
  Clapperboard, GraduationCap,
};

function FireQuickRefWidget({ isDark, onSelectArticle, onShowToast }) {
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState("radio");
  const [copiedKey, setCopiedKey] = useState(null);

  const copyText = (key, text, label) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    onShowToast?.(`Skopiowano: ${label}`);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="safd-glass-card rounded-[24px] overflow-hidden">
      <div className={`p-4 space-y-3 ${expanded ? `border-b ${isDark ? "border-white/10" : "border-slate-200"}` : ""}`}>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="p-2 rounded-xl bg-red-600/20 text-[#e5c158]">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-xs sm:text-sm font-black uppercase tracking-wider ${isDark ? "text-white" : "text-slate-900"}`}>
                Szybka ściąga operacyjna Station 18
              </h3>
              <p className="text-[11px] opacity-65">Meldunki radiowe, MAYDAY LUNAR, NFPA 704, RKO/LCES</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>{expanded ? "Zwiń" : "Rozwiń"}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="safd-glass-segment p-1 rounded-2xl grid grid-cols-3 gap-1">
          {[
            { id: "radio", label: "Radio & CAN" },
            { id: "hazmat", label: "NFPA 704" },
            { id: "safety", label: "LCES / ABCDE" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setTab(t.id); setExpanded(true); }}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                expanded && tab === t.id ? "safd-glass-pill-active" : "opacity-75 hover:opacity-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="p-4 sm:p-5 space-y-3 text-xs animate-fadeIn">
          {tab === "radio" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  k: "sizeup",
                  label: "Raport wstępny (Initial Size-Up)",
                  text: "Engine 18 na miejscu. Widoczny gęsty dym z dachu budynku jednorodzinnego, 2 kondygnacje. Przeprowadzam 360°. Engine 18 obejmuje dowodzenie jako Station 18 IC.",
                },
                {
                  k: "mayday",
                  label: "MAYDAY - schemat LUNAR",
                  text: "MAYDAY, MAYDAY, MAYDAY! Engine 18, strażak [Nazwisko], parter tylna ściana, przygnieciony przez element sufitu, powietrze 1500 PSI, potrzebuję ekipy RIT.",
                },
              ].map((m) => (
                <div key={m.k} className="safd-glass-callout p-3.5 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-[#e5c158]">{m.label}</strong>
                    <button
                      type="button"
                      onClick={() => copyText(m.k, m.text, m.label)}
                      className="safd-glass-icon-btn px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === m.k ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copiedKey === m.k ? "Skopiowano" : "Kopiuj"}
                    </button>
                  </div>
                  <p className="font-mono text-[11.5px] leading-relaxed opacity-90">{m.text}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "hazmat" && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-xl bg-blue-950/50 border border-blue-400/40"><strong className="text-blue-300 block">Niebieski - Zdrowie</strong>0 minimalne → 4 śmiertelne</div>
              <div className="p-3 rounded-xl bg-red-950/50 border border-red-400/40"><strong className="text-red-300 block">Czerwony - Palność</strong>0 niepalny → 4 bardzo palny</div>
              <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/40"><strong className="text-amber-300 block">Żółty - Reaktywność</strong>0 stabilny → 4 ryzyko detonacji</div>
              <div className="p-3 rounded-xl bg-white/10 border border-white/25"><strong className="block">Biały - Specjalne</strong>OX utleniacz • W̶ bez wody • SA duszący</div>
            </div>
          )}

          {tab === "safety" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="safd-glass-callout p-3.5 rounded-2xl">
                <strong className="text-emerald-400 block mb-1">LCES (Wildland - CAL FIRE / NWCG)</strong>
                <p className="opacity-90 leading-relaxed"><strong>L</strong>ookouts (obserwatorzy) • <strong>C</strong>ommunications (łączność) • <strong>E</strong>scape Routes (min. 2 drogi odwrotu) • <strong>S</strong>afety Zones (strefa bezpieczeństwa).</p>
              </div>
              <div className="safd-glass-callout p-3.5 rounded-2xl">
                <strong className="text-rose-400 block mb-1">ABCDE (Ocena pacjenta)</strong>
                <p className="opacity-90 leading-relaxed"><strong>A</strong>irway (drogi oddechowe) • <strong>B</strong>reathing (oddech) • <strong>C</strong>irculation (krążenie/krwotok) • <strong>D</strong>isability (neurologia) • <strong>E</strong>xposure (urazy/temperatura).</p>
              </div>
            </div>
          )}

          {onSelectArticle && (
            <div className="flex flex-wrap gap-2 pt-1">
              <button type="button" onClick={() => onSelectArticle("cat05-komunikaty-alarmowe")} className="text-[11px] text-[#e5c158] hover:underline cursor-pointer">→ Procedura MAYDAY</button>
              <button type="button" onClick={() => onSelectArticle("cat12-nfpa-704")} className="text-[11px] text-[#e5c158] hover:underline cursor-pointer">→ System NFPA 704</button>
              <button type="button" onClick={() => onSelectArticle("cat11-lces")} className="text-[11px] text-[#e5c158] hover:underline cursor-pointer">→ System LCES</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DashboardView({
  isDark,
  theme = "dark",
  categories = [],
  articles = [],
  setActiveTab,
  onSelectArticle,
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

  const quickProcedures = [
    { label: "Aparat SCBA", id: "cat03-scba", desc: "Ochrona dróg oddechowych" },
    { label: "Fire Engine", id: "cat04-fire-engine", desc: "Podstawowy wóz gaśniczy" },
    { label: "Incident Command System", id: "cat06-ics", desc: "Struktura ICS / NIMS" },
    { label: "Pożar budynku - przyjazd", id: "cat07-przyjazd-pierwszej", desc: "Size-Up 360° i dowodzenie" },
    { label: "RKO i AED (AHA)", id: "cat10-rko-aed", desc: "Zasady BLS i defibrylacji" },
    { label: "System LCES (Wildland)", id: "cat11-lces", desc: "Bezpieczeństwo w lesie" },
    { label: "System NFPA 704", id: "cat12-nfpa-704", desc: "Diament zagrożeń" },
    { label: "Pożar pojazdu EV", id: "cat08-pojazd-elektryczny", desc: "Zagrożenia akumulatorowe" },
  ];

  return (
    <div className="space-y-6 pb-4 animate-fadeIn">
      {/* HERO BANNER */}
      <div className="rounded-[28px] p-5 sm:p-7 relative overflow-hidden safd-glass-hero">
        <div className="absolute -right-8 -bottom-10 opacity-[0.07] pointer-events-none w-56 h-56 sm:w-80 sm:h-80">
          <BadgeLogo className="w-full h-full" alt="" />
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border flex items-center justify-center p-2 shrink-0 ${
              isDark ? "bg-black/35 border-[#e5c158]/40 shadow-[0_8px_28px_rgba(220,38,38,0.22)]" : "bg-white border-red-200 shadow-md"
            }`}>
              <BadgeLogo className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isDark ? "bg-red-600/25 text-red-200 border-red-400/35" : "bg-red-100 text-red-900 border-red-300"
                }`}>
                  FIRE STATION 18 • SAN ANDREAS
                </span>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                  isDark ? "bg-[#e5c158]/15 text-[#e5c158] border-[#e5c158]/35" : "bg-amber-100 text-amber-900 border-amber-300"
                }`}>
                  {articles.length} artykułów • {categories.length} kategorii
                </span>
              </div>
              <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                San Andreas <span className={theme === "mono" ? "text-gray-300" : isDark ? "text-[#e5c158]" : "text-red-700"}>Fire Department</span>
              </h1>
              <p className={`text-xs sm:text-sm font-mono uppercase tracking-widest mt-1 ${isDark ? "text-red-200/90" : "text-red-800"}`}>
                Standard Operating Procedures (SOP)
              </p>
              <p className="text-xs sm:text-sm opacity-80 mt-2 max-w-2xl leading-relaxed">
                Kompletne kompendium procedur operacyjnych, wyposażenia, floty pojazdów, łączności radiowej i scenariuszy FiveM RolePlay - opracowane po polsku w oparciu o amerykańskie standardy FEMA, NFPA, OSHA, USFA, CAL FIRE, AHA, NHTSA i DOT.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <div className="safd-glass-tile flex items-center justify-center gap-2 text-xs sm:text-sm font-mono font-bold px-4 py-2 rounded-full text-[#e5c158]">
              <Clock className="w-4 h-4 text-red-400" />
              <span>{clock || "00:00:00"}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenSpotlight?.()}
              className="safd-glass-input px-4 py-2.5 rounded-full text-xs flex items-center gap-2.5 cursor-pointer hover:border-[#e5c158]/60 min-w-[230px]"
            >
              <Search className="w-4 h-4 text-[#e5c158] shrink-0" />
              <span className="opacity-70 flex-1 text-left">Szukaj: SCBA, ICS, RKO...</span>
              <kbd className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-white/10 opacity-70">Ctrl K</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* RP & SOURCES NOTICE */}
      <div className={`safd-glass-callout rounded-2xl p-3.5 sm:p-4 flex items-start gap-3 text-xs ${isDark ? "border-l-4 border-l-[#e5c158]" : "border-l-4 border-l-red-600"}`}>
        <Info className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
        <p className="leading-relaxed opacity-90">
          <strong>Dokumentacja SAFD Station 18 (FiveM RP):</strong> Każdy artykuł wyraźnie rozróżnia rzeczywiste standardy amerykańskich służb pożarniczych (oznaczone jako <em>Standard rzeczywisty</em>) od uproszczeń przyjętych na potrzeby rozgrywki serwerowej (<em>Uproszczenie na potrzeby FiveM RP</em>). Treści medyczne wyraźnie oddzielają uprawnienia <strong>Firefighter/EMT (BLS)</strong> od <strong>Paramedic (ALS)</strong>.
        </p>
      </div>

      {/* QUICK ACCESS */}
      <div>
        <div className="flex items-center justify-between mb-2.5 px-1">
          <span className={`text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            <Layers className="w-4 h-4" />
            Szybki dostęp do kluczowych procedur
          </span>
          <button type="button" onClick={() => setActiveTab("sop")} className="text-xs font-semibold text-[#e5c158] hover:underline cursor-pointer">
            Otwórz pełny spis SOP →
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {quickProcedures.map((qp) => (
            <button
              key={qp.id}
              type="button"
              onClick={() => onSelectArticle(qp.id)}
              className="safd-glass-bento p-3.5 rounded-2xl text-left cursor-pointer group flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className={`text-xs sm:text-[13px] font-bold truncate ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>{qp.label}</div>
                <div className="text-[11px] opacity-65 truncate mt-0.5">{qp.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* 16 CATEGORIES GRID */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className={`text-xs sm:text-sm font-mono font-black uppercase tracking-wider ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            Wszystkie 16 kategorii SOP
          </h2>
          <span className="text-[11px] font-mono opacity-65">{articles.length} opracowanych artykułów</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Shield;
            const catArticles = articles.filter((a) => a.categoryId === cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (cat.id === "cat-04") setActiveTab("vehicles");
                  else if (cat.id === "cat-15") setActiveTab("scenarios");
                  else if (catArticles[0]) onSelectArticle(catArticles[0].id);
                  else setActiveTab("sop");
                }}
                style={{ "--tile-accent-rgb": "220, 38, 38" }}
                className="safd-glass-bento p-4 rounded-[22px] text-left cursor-pointer flex flex-col gap-2.5 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${cat.accent}22`, color: cat.accent }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${isDark ? "bg-white/10 text-gray-200" : "bg-slate-100 text-slate-700"}`}>
                    Kat. {cat.number} • {catArticles.length} art.
                  </span>
                </div>
                <div>
                  <h3 className={`text-sm font-black leading-snug ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                    {cat.title}
                  </h3>
                  <p className="text-[11.5px] opacity-70 mt-1 line-clamp-2 leading-relaxed">{cat.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* QUICK REFERENCE WIDGET */}
      <FireQuickRefWidget isDark={isDark} onSelectArticle={onSelectArticle} onShowToast={onShowToast} />
    </div>
  );
}
