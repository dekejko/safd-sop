import React, { useState, useEffect } from "react";
import { X, FileText, HeartPulse, Radio, Copy, Check, Printer } from "lucide-react";

export default function QuickToolsModal({ isOpen, onClose, initialTab = "report", isDark, onShowToast }) {
  const [tab, setTab] = useState(initialTab);
  const [copied, setCopied] = useState(false);

  const [report, setReport] = useState({
    incidentType: "",
    dateTime: "",
    location: "",
    ic: "",
    units: "",
    patients: "",
    actions: "",
    hazards: "",
  });

  const [mist, setMist] = useState({
    m: "",
    i: "",
    s: "",
    t: "",
    sample: "",
  });

  useEffect(() => {
    if (isOpen && initialTab) setTab(initialTab);
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildReportMd = () => `**RAPORT ZE ZDARZENIA — SAFD STATION 18**
• Typ interwencji: ${report.incidentType || "—"}
• Data i godzina: ${report.dateTime || "—"}
• Lokalizacja: ${report.location || "—"}
• Dowódca (IC): ${report.ic || "—"}
• Zadysponowane jednostki: ${report.units || "—"}
• Poszkodowani: ${report.patients || "brak"}
• Zagrożenia: ${report.hazards || "—"}
• Podjęte działania: ${report.actions || "—"}
*(Dokumentacja RP — FiveM)*`;

  const buildMistMd = () => `**PRZEKAZANIE PACJENTA (MIST) — SAFD STATION 18**
• M (Mechanizm urazu): ${mist.m || "—"}
• I (Urazy/objawy): ${mist.i || "—"}
• S (Parametry/stan): ${mist.s || "—"}
• T (Postępowanie/czas): ${mist.t || "—"}
• SAMPLE (alergie, leki, wywiad): ${mist.sample || "—"}
*(Uproszczenie na potrzeby FiveM RP)*`;

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onShowToast?.("Skopiowano do schowka (format Discord Markdown).");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 no-print" role="dialog" aria-modal="true" aria-label="Szybkie narzędzia SAFD">
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl max-h-[90dvh] safd-glass-modal rounded-3xl flex flex-col overflow-hidden animate-fadeIn">
        <div className={`px-5 py-3.5 border-b flex items-center justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <h3 className="text-base font-black text-[#e5c158]">Narzędzia Operacyjne SAFD Station 18</h3>
          <button type="button" onClick={onClose} aria-label="Zamknij" className="safd-glass-icon-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 flex flex-wrap gap-1.5">
          {[
            { id: "report", label: "Raport ze zdarzenia", icon: FileText },
            { id: "mist", label: "Przekazanie MIST", icon: HeartPulse },
            { id: "mayday", label: "MAYDAY / LUNAR", icon: Radio },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${tab === t.id ? "safd-glass-pill-active" : "safd-glass-tile"}`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {tab === "report" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  ["incidentType", "Typ zdarzenia", "np. Pożar domu jednorodzinnego"],
                  ["dateTime", "Data i godzina", "np. 23.12.2026 21:15"],
                  ["location", "Lokalizacja", "np. Mirror Park Blvd 412"],
                  ["ic", "Dowódca (IC)", "np. Battalion 18 / Capt. Kowalski"],
                  ["units", "Jednostki", "np. Engine 18, Truck 18, RA 18"],
                  ["patients", "Poszkodowani", "np. 1 osoba przekazana do EMS"],
                ].map(([k, label, ph]) => (
                  <label key={k} className="block space-y-1">
                    <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">{label}</span>
                    <input
                      type="text"
                      value={report[k]}
                      onChange={(e) => setReport((p) => ({ ...p, [k]: e.target.value }))}
                      placeholder={ph}
                      className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </label>
                ))}
              </div>
              <label className="block space-y-1">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Zagrożenia na miejscu</span>
                <input type="text" value={report.hazards} onChange={(e) => setReport((p) => ({ ...p, hazards: e.target.value }))} placeholder="np. Gęsty dym, butla LPG w garażu" className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs" />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Przebieg i podjęte działania</span>
                <textarea rows={3} value={report.actions} onChange={(e) => setReport((p) => ({ ...p, actions: e.target.value }))} placeholder="Krótki opis akcji, przekazania dowodzenia i zakończenia..." className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs" />
              </label>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => handleCopy(buildReportMd())} className="px-4 py-2 rounded-full bg-red-700 hover:bg-red-600 text-white font-bold flex items-center gap-1.5 cursor-pointer">
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Kopiuj na Discorda
                </button>
                <button type="button" onClick={() => window.print()} className="safd-glass-icon-btn px-4 py-2 rounded-full font-bold flex items-center gap-1.5 cursor-pointer">
                  <Printer className="w-3.5 h-3.5" /> Drukuj
                </button>
              </div>
            </>
          )}

          {tab === "mist" && (
            <>
              <div className="space-y-3">
                {[
                  ["m", "M — Mechanizm zdarzenia", "np. Zderzenie boczne 40 mph, poduszki zadziałały"],
                  ["i", "I — Urazy / dolegliwości", "np. Ból szyi, rozcięcie przedramienia"],
                  ["s", "S — Parametry życiowe / stan", "np. Przytomny, drogi oddechowe drożne, tętno wyczuwalne"],
                  ["t", "T — Podjęte działania i czas", "np. Opatrunek uciskowy, kołnierz, tlen (21:10)"],
                  ["sample", "SAMPLE (Alergie, leki, wywiad)", "np. Brak znanych alergii, nadciśnienie"],
                ].map(([k, label, ph]) => (
                  <label key={k} className="block space-y-1">
                    <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">{label}</span>
                    <input type="text" value={mist[k]} onChange={(e) => setMist((p) => ({ ...p, [k]: e.target.value }))} placeholder={ph} className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs" />
                  </label>
                ))}
              </div>
              <button type="button" onClick={() => handleCopy(buildMistMd())} className="px-4 py-2 rounded-full bg-red-700 hover:bg-red-600 text-white font-bold flex items-center gap-1.5 cursor-pointer">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Kopiuj MIST
              </button>
            </>
          )}

          {tab === "mayday" && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-red-950/60 border border-red-500/60 text-red-100 space-y-1.5">
                <strong className="text-sm font-black block">„MAYDAY, MAYDAY, MAYDAY!”</strong>
                <p className="leading-relaxed">Wciśnij przycisk alarmowy na radiostacji i podaj spokojnie dane według schematu <strong>LUNAR</strong>. Wszystkie inne jednostki utrzymują ciszę radiową.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  ["L — Location", "Dokładna lokalizacja (piętro, strona A/B/C/D, pomieszczenie)."],
                  ["U — Unit", "Znak wywoławczy jednostki (np. Engine 18)."],
                  ["N — Name", "Imię i nazwisko lub numer ratownika."],
                  ["A — Assignment & Air", "Wykonywane zadanie oraz pozostałe ciśnienie powietrza SCBA."],
                  ["R — Resources", "Czego potrzebujesz natychmiast (RIT, narzędzia, wsparcie medyczne)."],
                ].map(([h, d]) => (
                  <div key={h} className="safd-glass-tile p-3 rounded-xl">
                    <strong className="text-[#e5c158] block">{h}</strong>
                    <span className="opacity-85">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
