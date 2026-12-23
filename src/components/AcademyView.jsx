import React, { useState, useEffect } from "react";
import { GraduationCap, Brain, ClipboardCheck, CheckCircle2, XCircle, RotateCcw, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { PROBIE_HANDBOOK, FLASHCARDS_DATA, EXAM_QUESTIONS, INSTRUCTOR_CHECKLISTS } from "../data/academyData";

const KNOWN_KEY = "safd_academy_known_cards";

export default function AcademyView({ isDark, initialTab = "probie" }) {
  const [tab, setTab] = useState(initialTab);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KNOWN_KEY) || "[]"); } catch { return []; }
  });
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { setTab(initialTab); }, [initialTab]);
  useEffect(() => {
    try { localStorage.setItem(KNOWN_KEY, JSON.stringify(known)); } catch {}
  }, [known]);

  const card = FLASHCARDS_DATA[cardIdx] || FLASHCARDS_DATA[0];
  const score = EXAM_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;
  const passPct = Math.round((score / Math.max(1, EXAM_QUESTIONS.length)) * 100);

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 space-y-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5 mb-1.5">
            <GraduationCap className="w-3 h-3" /> Akademia SAFD Station 18
          </span>
          <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Materiały szkoleniowe, fiszki, egzamin i arkusze instruktorskie
          </h2>
        </div>

        <div className="safd-glass-segment p-1 rounded-full inline-flex flex-wrap gap-1">
          {[
            { id: "probie", label: "Dla nowych (Probie)", icon: BookOpen },
            { id: "flashcards", label: `Fiszki (${FLASHCARDS_DATA.length})`, icon: Brain },
            { id: "exam", label: `Egzamin (${EXAM_QUESTIONS.length} pytań)`, icon: ClipboardCheck },
            { id: "instructors", label: "Checklisty instruktorskie", icon: GraduationCap },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer ${tab === t.id ? "safd-glass-pill-active" : "opacity-75"}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "probie" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROBIE_HANDBOOK.map((sec, i) => (
            <div key={i} className="safd-glass-card rounded-2xl p-5 space-y-2.5">
              <span className="text-[10px] font-mono font-bold text-[#e5c158] uppercase">Moduł {i + 1}</span>
              <h3 className="text-base font-black">{sec.title}</h3>
              <p className="text-xs sm:text-[13px] opacity-80 leading-relaxed">{sec.desc}</p>
              <ul className="space-y-1.5 text-xs sm:text-[13px]">
                {sec.points.map((p, pi) => (
                  <li key={pi} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === "flashcards" && card && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span>Karta {cardIdx + 1} / {FLASHCARDS_DATA.length}</span>
            <span className="text-emerald-400 font-bold">Opanowane: {known.length} / {FLASHCARDS_DATA.length}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            className="w-full min-h-[240px] safd-glass-card rounded-[28px] p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3 cursor-pointer border-2 border-[#e5c158]/30 hover:border-[#e5c158]/60 transition-colors"
          >
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/25 text-[#fde68a]">
              {card.category} • {flipped ? "ODPOWIEDŹ" : "PYTANIE"}
            </span>
            <p className="text-base sm:text-lg font-bold leading-relaxed max-w-xl">
              {flipped ? card.a : card.q}
            </p>
            <span className="text-[11px] opacity-55 mt-2">Kliknij kartę, aby odwrócić</span>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button type="button" onClick={() => { setFlipped(false); setCardIdx((i) => (i - 1 + FLASHCARDS_DATA.length) % FLASHCARDS_DATA.length); }} className="safd-glass-icon-btn px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer">
              <ChevronLeft className="w-4 h-4" /> Poprzednia
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setKnown((k) => k.filter((id) => id !== card.id)); setFlipped(false); setCardIdx((i) => (i + 1) % FLASHCARDS_DATA.length); }} className="px-3.5 py-2 rounded-full bg-red-900/50 border border-red-500/40 text-xs font-bold cursor-pointer">
                Powtórzę
              </button>
              <button type="button" onClick={() => { setKnown((k) => (k.includes(card.id) ? k : [...k, card.id])); setFlipped(false); setCardIdx((i) => (i + 1) % FLASHCARDS_DATA.length); }} className="px-3.5 py-2 rounded-full bg-emerald-800/60 border border-emerald-400/40 text-xs font-bold cursor-pointer">
                Umiem
              </button>
            </div>
            <button type="button" onClick={() => { setFlipped(false); setCardIdx((i) => (i + 1) % FLASHCARDS_DATA.length); }} className="safd-glass-icon-btn px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer">
              Następna <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {tab === "exam" && (
        <div className="space-y-4">
          {submitted && (
            <div className={`p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
              passPct >= 80 ? "bg-emerald-950/50 border-emerald-400/40" : "bg-red-950/50 border-red-400/40"
            }`}>
              <div>
                <h3 className="text-lg font-black">
                  Wynik egzaminu: {score} / {EXAM_QUESTIONS.length} ({passPct}%) - {passPct >= 80 ? "ZALICZONY" : "DO POPRAWY (wymagane 80%)"}
                </h3>
                <p className="text-xs opacity-80">Sprawdź wyjaśnienia pod pytaniami poniżej.</p>
              </div>
              <button type="button" onClick={() => { setAnswers({}); setSubmitted(false); }} className="safd-glass-icon-btn px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" /> Zacznij ponownie
              </button>
            </div>
          )}

          {EXAM_QUESTIONS.map((q, idx) => {
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="safd-glass-card rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold leading-snug">
                    <span className="font-mono text-[#e5c158] mr-2">{idx + 1}.</span>
                    {q.question}
                  </h4>
                  <span className="text-[10px] font-mono opacity-65 shrink-0">{q.category}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isRight = submitted && oi === q.correct;
                    const isWrong = submitted && isPicked && oi !== q.correct;
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: oi }))}
                        className={`p-3 rounded-xl text-left text-xs border transition-colors cursor-pointer disabled:cursor-default ${
                          isRight
                            ? "bg-emerald-900/55 border-emerald-400 text-emerald-100 font-bold"
                            : isWrong
                            ? "bg-red-900/55 border-red-400 text-red-100"
                            : isPicked
                            ? "bg-[#e5c158]/20 border-[#e5c158] font-bold"
                            : "safd-glass-tile"
                        }`}
                      >
                        <span className="font-mono mr-2 opacity-75">{String.fromCharCode(65 + oi)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="text-xs pt-2 border-t border-white/10 flex items-start gap-2 opacity-90">
                    {chosen === q.correct ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                    <span><strong>Wyjaśnienie:</strong> {q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <button
              type="button"
              onClick={() => { setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="w-full py-3.5 rounded-2xl bg-red-700 hover:bg-red-600 text-white font-black text-sm cursor-pointer transition-colors"
            >
              Zakończ i sprawdź wynik egzaminu ({Object.keys(answers).length}/{EXAM_QUESTIONS.length})
            </button>
          )}
        </div>
      )}

      {tab === "instructors" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INSTRUCTOR_CHECKLISTS.map((cl, i) => (
            <div key={i} className="safd-glass-card rounded-2xl p-5 space-y-2.5">
              <h3 className="text-sm font-black text-[#e5c158]">{cl.title}</h3>
              <p className="text-xs opacity-75">{cl.criteria}</p>
              <ul className="space-y-1.5 text-xs">
                {cl.items.map((it, ii) => (
                  <li key={ii} className="flex items-start gap-2">
                    <span className="w-3.5 h-3.5 rounded border border-[#e5c158]/60 inline-block shrink-0 mt-0.5" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
