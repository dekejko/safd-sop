import React, { useState, useEffect } from "react";
import { CheckSquare, RotateCcw, Shield, AlertTriangle, ClipboardList } from "lucide-react";
import { DUTY_CHECKLISTS, COMMANDER_CARDS, INCIDENT_MATRIX } from "../data/checklistsData";

const STORAGE_KEY = "safd_checklists_state";

export default function ChecklistsView({ isDark }) {
  const [section, setSection] = useState("checklists");
  const [activeListId, setActiveListId] = useState(DUTY_CHECKLISTS[0].id);
  const [checked, setChecked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(checked)); } catch {}
  }, [checked]);

  const activeList = DUTY_CHECKLISTS.find((l) => l.id === activeListId) || DUTY_CHECKLISTS[0];
  const listChecked = checked[activeList.id] || {};
  const doneCount = activeList.items.filter((_, idx) => !!listChecked[idx]).length;
  const pct = activeList.items.length ? Math.round((doneCount / activeList.items.length) * 100) : 0;

  const toggle = (idx) => {
    setChecked((prev) => ({
      ...prev,
      [activeList.id]: { ...(prev[activeList.id] || {}), [idx]: !prev[activeList.id]?.[idx] },
    }));
  };

  const resetCurrent = () => {
    setChecked((prev) => ({ ...prev, [activeList.id]: {} }));
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
            <CheckSquare className="w-3 h-3" /> Narzędzia służbowe Station 18
          </span>
          <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Checklisty operacyjne, materiały dla dowódców i matryca interwencji
          </h2>
        </div>

        <div className="safd-glass-segment p-1 rounded-full inline-flex flex-wrap gap-1">
          {[
            { id: "checklists", label: "Checklisty służbowe (4)" },
            { id: "commanders", label: "Materiały dla dowódców" },
            { id: "matrix", label: "Zestawienie typów interwencji" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${section === t.id ? "safd-glass-pill-active" : "opacity-75"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {section === "checklists" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {DUTY_CHECKLISTS.map((cl) => (
              <button
                key={cl.id}
                type="button"
                onClick={() => setActiveListId(cl.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer ${activeListId === cl.id ? "safd-glass-pill-active" : "safd-glass-tile"}`}
              >
                {cl.title}
              </button>
            ))}
          </div>

          <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black">{activeList.title}</h3>
                <p className="text-xs opacity-75">{activeList.desc}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#e5c158]">{doneCount} / {activeList.items.length} ({pct}%)</span>
                <button
                  type="button"
                  onClick={resetCurrent}
                  className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Resetuj
                </button>
              </div>
            </div>

            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-600 to-[#e5c158] transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>

            <div className="space-y-2">
              {activeList.items.map((item, idx) => {
                const isDone = !!listChecked[idx];
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      isDone
                        ? isDark ? "bg-emerald-950/35 border-emerald-500/35" : "bg-emerald-50 border-emerald-300"
                        : isDark ? "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]" : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggle(idx)}
                      className="mt-1 accent-red-600 w-4 h-4 shrink-0"
                    />
                    <div className="text-xs sm:text-[13.5px]">
                      <span className={isDone ? "line-through opacity-65" : "font-semibold"}>{item.label}</span>
                      {item.note && <span className="block text-[11px] opacity-65 mt-0.5">{item.note}</span>}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {section === "commanders" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMMANDER_CARDS.map((card, i) => (
            <div key={i} className="safd-glass-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-[#e5c158] font-black text-sm">
                <Shield className="w-4 h-4 shrink-0" />
                {card.title}
              </div>
              <p className="text-xs opacity-75">{card.desc}</p>
              <ul className="space-y-1.5 text-xs sm:text-[13px]">
                {card.points.map((p, pi) => (
                  <li key={pi} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {section === "matrix" && (
        <div className="safd-glass-card rounded-2xl overflow-hidden overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[680px]">
            <thead className={isDark ? "bg-red-950/60 text-[#fde68a]" : "bg-red-50 text-red-900"}>
              <tr>
                <th className="px-4 py-3 font-bold">Typ interwencji</th>
                <th className="px-4 py-3 font-bold">Priorytet</th>
                <th className="px-4 py-3 font-bold">Sugerowane siły (RP)</th>
                <th className="px-4 py-3 font-bold">Kluczowe zagrożenia</th>
                <th className="px-4 py-3 font-bold">Wsparcie zewnętrzne</th>
              </tr>
            </thead>
            <tbody>
              {INCIDENT_MATRIX.map((r, i) => (
                <tr key={i} className={isDark ? "odd:bg-white/[0.02] border-t border-white/5" : "odd:bg-slate-50 border-t border-slate-200"}>
                  <td className="px-4 py-2.5 font-bold flex items-center gap-1.5"><ClipboardList className="w-3.5 h-3.5 text-[#e5c158] shrink-0" />{r.type}</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-[#e5c158]">{r.priority}</td>
                  <td className="px-4 py-2.5">{r.units}</td>
                  <td className="px-4 py-2.5"><span className="inline-flex items-start gap-1"><AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />{r.hazards}</span></td>
                  <td className="px-4 py-2.5 opacity-80">{r.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
