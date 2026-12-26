import React, { useState, useEffect, useMemo } from "react";
import {
  GraduationCap,
  Brain,
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Award,
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Maximize2,
  Shield,
  Truck,
  Shirt,
  Users,
  CheckSquare,
  Square,
  Sparkles,
  ExternalLink,
  Ban,
  Lightbulb,
  Radio,
  Copy,
  Check,
  BookMarked,
  Headphones,
  Play,
  Pause,
} from "lucide-react";
import {
  PROBIE_HANDBOOK,
  FLASHCARDS_DATA,
  EXAM_QUESTIONS,
  INSTRUCTOR_CHECKLISTS,
} from "../data/academyData";
import { DIVISIONS_ACADEMY } from "../data/divisionsAcademyData";
import { AUDIOBOOKS_DATA, AUDIOBOOKS_BY_DIVISION, getAudiobookById } from "../data/audiobooksData";
import InlineAudioBar from "./InlineAudioBar";
import { resolvePhoto } from "../data/photosRegistry";

function DivisionInlineAudio({ episode, isDark }) {
  const ref = React.useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    setPlaying(false);
    setTime(0);
    setDur(0);
    if (ref.current) {
      ref.current.pause();
      ref.current.load();
    }
  }, [episode.id]);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = rate;
  }, [rate]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
    else { el.pause(); setPlaying(false); }
  };

  const fmt = (s) => {
    if (!Number.isFinite(s) || s < 0) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  return (
    <div className={`rounded-2xl border p-3 flex items-center gap-3 ${isDark ? "bg-black/35 border-[#e5c158]/30" : "bg-amber-50/70 border-amber-200"}`}>
      <audio
        ref={ref}
        src={`/audio/${episode.file}`}
        preload="metadata"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDur(e.currentTarget.duration || 0);
          e.currentTarget.playbackRate = rate;
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pauza audio" : "Odtwórz streszczenie audio"}
        className="w-10 h-10 rounded-full bg-red-700 hover:bg-red-600 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
      >
        {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
      </button>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold text-[#e5c158] flex items-center gap-1 truncate">
            <Headphones className="w-3.5 h-3.5 shrink-0" /> Posłuchaj streszczenia tej dywizji
          </span>
          <span className="font-mono opacity-70 shrink-0">{fmt(time)} / {dur > 0 ? fmt(dur) : episode.durationHint}</span>
        </div>
        <input
          type="range"
          min={0}
          max={dur || 100}
          step={0.1}
          value={time}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (ref.current) { ref.current.currentTime = v; setTime(v); }
          }}
          className="w-full accent-[#e5c158] cursor-pointer h-1"
          aria-label="Przewiń streszczenie audio"
        />
      </div>
      <button
        type="button"
        onClick={() => setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1))}
        className="safd-glass-icon-btn px-2 py-1 rounded-full text-[10.5px] font-mono font-bold shrink-0 cursor-pointer"
        title="Zmień prędkość"
      >
        {rate}x
      </button>
    </div>
  );
}

const KNOWN_KEY = "safd_academy_known_cards";
const DIV_QUIZ_KEY = "safd_div_quiz_v1";
const DIV_CHECK_KEY = "safd_div_check_v1";
const INST_CHECK_KEY = "safd_inst_check_v1";

function safeReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function AcademyView({
  isDark = true,
  initialTab = "divisions",
  onOpenLightbox,
  onSelectChapter,
  onShowToast,
  onOpenAudiobooks,
}) {
  const [tab, setTab] = useState(initialTab);
  const [divFilter, setDivFilter] = useState("all");
  const [selectedDivId, setSelectedDivId] = useState(null);
  const [divSubTab, setDivSubTab] = useState("lessons");
  const [copiedRadioIdx, setCopiedRadioIdx] = useState(null);

  // Division quiz & checklist state
  const [divQuizResults, setDivQuizResults] = useState(() => safeReadJson(DIV_QUIZ_KEY, {}));
  const [divQuizAnswers, setDivQuizAnswers] = useState({});
  const [divQuizSubmitted, setDivQuizSubmitted] = useState(false);
  const [divChecks, setDivChecks] = useState(() => safeReadJson(DIV_CHECK_KEY, {}));

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => safeReadJson(KNOWN_KEY, []));

  // General exam state
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Instructor checklists interactive state
  const [instChecks, setInstChecks] = useState(() => safeReadJson(INST_CHECK_KEY, {}));

  useEffect(() => {
    setTab(initialTab);
    if (initialTab !== "divisions") setSelectedDivId(null);
  }, [initialTab]);

  useEffect(() => {
    try { localStorage.setItem(KNOWN_KEY, JSON.stringify(known)); } catch {}
  }, [known]);

  useEffect(() => {
    try { localStorage.setItem(DIV_QUIZ_KEY, JSON.stringify(divQuizResults)); } catch {}
  }, [divQuizResults]);

  useEffect(() => {
    try { localStorage.setItem(DIV_CHECK_KEY, JSON.stringify(divChecks)); } catch {}
  }, [divChecks]);

  useEffect(() => {
    try { localStorage.setItem(INST_CHECK_KEY, JSON.stringify(instChecks)); } catch {}
  }, [instChecks]);

  const selectedDiv = useMemo(
    () => DIVISIONS_ACADEMY.find((d) => d.id === selectedDivId) || null,
    [selectedDivId]
  );

  const passedCount = useMemo(
    () => DIVISIONS_ACADEMY.filter((d) => divQuizResults[d.id]?.passed).length,
    [divQuizResults]
  );
  const overallPct = Math.round((passedCount / DIVISIONS_ACADEMY.length) * 100);

  const filteredDivs = useMemo(() => {
    if (divFilter === "division") return DIVISIONS_ACADEMY.filter((d) => d.kind === "division");
    if (divFilter === "certification") return DIVISIONS_ACADEMY.filter((d) => d.kind === "certification");
    return DIVISIONS_ACADEMY;
  }, [divFilter]);

  const openDivision = (id) => {
    setSelectedDivId(id);
    setDivSubTab("lessons");
    setDivQuizAnswers({});
    setDivQuizSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleDivCheck = (divId, idx) => {
    setDivChecks((prev) => {
      const cur = prev[divId] || [];
      const next = cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx];
      return { ...prev, [divId]: next };
    });
  };

  const resetDivCheck = (divId) => {
    setDivChecks((prev) => ({ ...prev, [divId]: [] }));
  };

  const toggleInstCheck = (clIdx, itIdx) => {
    const key = `${clIdx}-${itIdx}`;
    setInstChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const card = FLASHCARDS_DATA[cardIdx] || FLASHCARDS_DATA[0];
  const score = EXAM_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;
  const passPct = Math.round((score / Math.max(1, EXAM_QUESTIONS.length)) * 100);

  const submitDivQuiz = () => {
    if (!selectedDiv) return;
    const total = selectedDiv.quiz.length;
    const right = selectedDiv.quiz.filter((q, idx) => divQuizAnswers[idx] === q.correct).length;
    const pct = Math.round((right / Math.max(1, total)) * 100);
    const passed = pct >= 75;
    setDivQuizSubmitted(true);
    setDivQuizResults((prev) => ({
      ...prev,
      [selectedDiv.id]: {
        score: right,
        total,
        pct,
        passed: passed || Boolean(prev[selectedDiv.id]?.passed),
        lastDate: new Date().toISOString().slice(0, 10),
      },
    }));
  };

  return (
    <div className="w-full min-w-0 space-y-5 max-w-6xl mx-auto animate-fadeIn pb-6">
      {/* GLASS HERO PANEL */}
      <div className="safd-glass-hero rounded-[24px] sm:rounded-[28px] p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl min-w-0">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/35 text-[#e5c158] inline-flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> Akademia i Szkolenia SAFD Station 18
            </span>
            <h1 className={`text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
              Centrum Szkoleń i 8 Dywizji SAFD
            </h1>
            <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
              Prosta, obrazkowa nauka podziału operacyjnego i certyfikacji według standardów USA. Wybierz ścieżkę poniżej, przejrzyj zdjęcia i sprawdź się w mini-quizie.
            </p>
          </div>

          {/* Glass Progress Pill */}
          <div className="safd-glass-panel rounded-2xl p-3.5 sm:p-4 w-full lg:w-[260px] shrink-0 space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-mono font-bold uppercase tracking-wider text-[#e5c158] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" /> Postęp ścieżek
              </span>
              <span className="font-mono font-black text-emerald-400">{passedCount} / {DIVISIONS_ACADEMY.length}</span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? "bg-black/45" : "bg-slate-200"}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-600 via-[#e5c158] to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.max(passedCount > 0 ? 8 : 0, overallPct)}%` }}
              />
            </div>
            <div className="text-[11px] opacity-70 flex items-center justify-between">
              <span>Ukończone mini-quizy (min. 75%)</span>
              <span className="font-mono">{overallPct}%</span>
            </div>
          </div>
        </div>

        {/* 5 GLASS MODE SWITCHER */}
        <div className="safd-glass-segment p-1 rounded-2xl sm:rounded-full flex sm:inline-flex flex-wrap gap-1 w-full sm:w-auto">
          {[
            { id: "divisions", label: "Dywizje (8)", icon: Award },
            { id: "probie", label: "Probie", icon: BookOpen },
            { id: "flashcards", label: `Fiszki (${FLASHCARDS_DATA.length})`, icon: Brain },
            { id: "exam", label: `Egzamin (${EXAM_QUESTIONS.length})`, icon: ClipboardCheck },
            { id: "instructors", label: "Instruktorzy", icon: CheckSquare },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  if (t.id === "divisions") setSelectedDivId(null);
                }}
                className={`px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                  active ? "safd-glass-pill-active" : "opacity-75 hover:opacity-100 hover:bg-white/[0.06]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
          {onOpenAudiobooks && (
            <button
              type="button"
              onClick={onOpenAudiobooks}
              className="px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all text-[#e5c158] hover:bg-white/[0.06]"
            >
              <Headphones className="w-3.5 h-3.5 shrink-0" />
              <span>Audiobooki ({AUDIOBOOKS_DATA.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* =================================================================
          TAB 1: 8 NUMBERED DIVISIONS & CERTIFICATIONS
          ================================================================= */}
      {tab === "divisions" && !selectedDiv && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="safd-glass-segment p-1 rounded-2xl sm:rounded-full flex sm:inline-flex flex-wrap gap-1 max-w-full">
              {[
                { id: "all", label: "Wszystkie (8)" },
                { id: "division", label: "Wydziały SOP (6)" },
                { id: "certification", label: "Certyfikaty (2)" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDivFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                    divFilter === f.id ? "bg-red-700 text-white" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono opacity-65">
              Kliknij kartę, aby otworzyć obrazkowy kurs
            </span>
          </div>

          {/* 8 Illustrated Glass Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDivs.map((d) => {
              const photo = resolvePhoto(d.heroPhotoId);
              const res = divQuizResults[d.id];
              const doneChecks = (divChecks[d.id] || []).length;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => openDivision(d.id)}
                  style={{ "--tile-accent-rgb": d.accentRgb }}
                  className="safd-glass-bento w-full min-w-0 rounded-[22px] sm:rounded-[24px] overflow-hidden text-left flex flex-col cursor-pointer group"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/50">
                    {photo && (
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-black text-white border border-white/30 backdrop-blur-md shadow-lg"
                        style={{ backgroundColor: `rgba(${d.accentRgb}, 0.72)` }}
                      >
                        {d.number}
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wide backdrop-blur-md border border-white/20 bg-black/60 text-white">
                          {d.kind === "division" ? "Wydział SOP" : "Certyfikat"}
                        </span>
                        {res?.passed && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-600/90 border border-emerald-300/50 text-white inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Zaliczono
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom overlay title */}
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#e5c158] block">
                        {d.standard}
                      </span>
                      <h2 className="text-lg sm:text-xl font-black text-white leading-tight mt-0.5">
                        {d.title}
                      </h2>
                      <p className="text-xs text-gray-200/90 mt-0.5 line-clamp-1">{d.subtitle}</p>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <p className="text-xs sm:text-[13px] opacity-85 leading-relaxed flex-1">
                      {d.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 text-[10.5px] font-mono">
                      <span className="px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 opacity-90 inline-flex items-center gap-1">
                        <Truck className="w-3 h-3 text-[#e5c158]" /> {d.fleet}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 opacity-90 inline-flex items-center gap-1">
                        <Shirt className="w-3 h-3 text-[#e5c158]" /> {d.uniform}
                      </span>
                    </div>

                    <div className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${isDark ? "border-white/10" : "border-slate-200"}`}>
                      <span className="text-[11px] font-mono opacity-65 min-w-0">
                        {d.lessons.length} {d.lessons.length === 4 ? "lekcje" : "lekcji"} • Quiz {d.quiz.length} pytań • {doneChecks}/{d.practicalChecklist.length}
                      </span>
                      <span className="text-[#e5c158] inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                        Otwórz <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================
          DIVISION LEARNING STUDIO (Selected 01..08)
          ================================================================= */}
      {tab === "divisions" && selectedDiv && (() => {
        const hero = resolvePhoto(selectedDiv.heroPhotoId);
        const divRes = divQuizResults[selectedDiv.id];
        const doneList = divChecks[selectedDiv.id] || [];
        const qRight = selectedDiv.quiz.filter((q, idx) => divQuizAnswers[idx] === q.correct).length;
        const qPct = Math.round((qRight / Math.max(1, selectedDiv.quiz.length)) * 100);

        return (
          <div className="space-y-4 animate-fadeIn">
            {/* Back + Quick Switcher 01..08 */}
            <div className="safd-glass-panel rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedDivId(null)}
                className="safd-glass-icon-btn px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Wszystkie 8 dywizji
              </button>

              <div className="flex items-center gap-1 flex-wrap">
                {DIVISIONS_ACADEMY.map((d) => {
                  const isCur = d.id === selectedDiv.id;
                  const isPassed = divQuizResults[d.id]?.passed;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => openDivision(d.id)}
                      title={`${d.number}. ${d.title}`}
                      className={`w-8 h-8 rounded-full font-mono text-[11px] font-black cursor-pointer transition-all border ${
                        isCur
                          ? "bg-red-700 border-[#e5c158] text-white scale-105"
                          : isPassed
                          ? "bg-emerald-900/50 border-emerald-400/50 text-emerald-200 hover:bg-emerald-800/60"
                          : "safd-glass-tile opacity-75 hover:opacity-100"
                      }`}
                    >
                      {d.number}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Division Hero Banner */}
            <div className="safd-glass-card rounded-[28px] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[280px] bg-black/50">
                  {hero && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox?.(hero)}
                      className="w-full h-full block cursor-zoom-in group relative"
                    >
                      <img
                        src={hero.url}
                        alt={hero.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold inline-flex items-center gap-1 border border-white/15">
                        <Maximize2 className="w-3 h-3" /> Powiększ
                      </span>
                    </button>
                  )}
                </div>

                <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-black text-white border border-white/25"
                        style={{ backgroundColor: `rgba(${selectedDiv.accentRgb}, 0.78)` }}
                      >
                        Dywizja {selectedDiv.number}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-bold bg-white/[0.08] border border-white/15">
                        {selectedDiv.kindLabel}
                      </span>
                      {divRes?.passed && (
                        <span className="px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-bold bg-emerald-700/80 border border-emerald-400/40 text-white inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Quiz zaliczony ({divRes.pct}%)
                        </span>
                      )}
                    </div>

                    <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                      {selectedDiv.title}
                    </h2>
                    <p className="text-xs sm:text-sm opacity-85 leading-relaxed">
                      {selectedDiv.shortDesc}
                    </p>
                  </div>

                  {/* 4 Glass Meta Tiles */}
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="safd-glass-tile rounded-xl p-2.5">
                      <div className="text-[10px] font-mono opacity-60 flex items-center gap-1 uppercase"><Users className="w-3 h-3 text-[#e5c158]" /> Dowództwo</div>
                      <div className="font-bold mt-0.5 truncate">{selectedDiv.supervisor}</div>
                    </div>
                    <div className="safd-glass-tile rounded-xl p-2.5">
                      <div className="text-[10px] font-mono opacity-60 flex items-center gap-1 uppercase"><Truck className="w-3 h-3 text-[#e5c158]" /> Flota</div>
                      <div className="font-bold mt-0.5 truncate">{selectedDiv.fleet}</div>
                    </div>
                    <div className="safd-glass-tile rounded-xl p-2.5">
                      <div className="text-[10px] font-mono opacity-60 flex items-center gap-1 uppercase"><Shirt className="w-3 h-3 text-[#e5c158]" /> Strój</div>
                      <div className="font-bold mt-0.5 truncate">{selectedDiv.uniform}</div>
                    </div>
                    <div className="safd-glass-tile rounded-xl p-2.5">
                      <div className="text-[10px] font-mono opacity-60 flex items-center gap-1 uppercase"><Shield className="w-3 h-3 text-[#e5c158]" /> Standard USA</div>
                      <div className="font-bold mt-0.5 truncate">{selectedDiv.standard}</div>
                    </div>
                  </div>

                  {AUDIOBOOKS_BY_DIVISION[selectedDiv.id] && (
                    <DivisionInlineAudio
                      episode={AUDIOBOOKS_BY_DIVISION[selectedDiv.id]}
                      isDark={isDark}
                    />
                  )}

                  {selectedDiv.sopChapterId && onSelectChapter && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectChapter(selectedDiv.sopChapterId)}
                        className="px-4 py-2 rounded-full bg-red-700 hover:bg-red-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Otwórz pełny rozdział w SOP
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="safd-glass-segment p-1 rounded-2xl sm:rounded-full inline-flex flex-wrap gap-1">
              {[
                { id: "lessons", label: `1. Obrazkowy przewodnik (${selectedDiv.lessons.length})`, icon: Sparkles },
                { id: "cheat", label: "2. Ściągawka i role", icon: Shield },
                { id: "scenario", label: `3. Przebieg akcji (${(selectedDiv.scenarioSteps || []).length})`, icon: Radio },
                { id: "quiz", label: `4. Mini-Quiz (${selectedDiv.quiz.length})`, icon: ClipboardCheck },
                { id: "checklist", label: `5. Checklista (${doneList.length}/${selectedDiv.practicalChecklist.length})`, icon: CheckSquare },
              ].map((st) => {
                const Icon = st.icon;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setDivSubTab(st.id)}
                    className={`px-3.5 py-2 rounded-xl sm:rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                      divSubTab === st.id ? "safd-glass-pill-active" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{st.label}</span>
                  </button>
                );
              })}
            </div>

            {/* SUB-TAB 1: ILLUSTRATED LESSONS */}
            {divSubTab === "lessons" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedDiv.lessons.map((les, li) => {
                  const lp = resolvePhoto(les.photoId);
                  return (
                    <div key={li} className="safd-glass-card rounded-[24px] overflow-hidden flex flex-col">
                      {lp && (
                        <button
                          type="button"
                          onClick={() => onOpenLightbox?.(lp)}
                          className="relative aspect-[16/9] w-full overflow-hidden bg-black/50 block cursor-zoom-in group"
                        >
                          <img
                            src={lp.url}
                            alt={lp.alt}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/20 text-[#e5c158] font-mono text-[10.5px] font-bold">
                            Lekcja {li + 1}
                          </span>
                          <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center opacity-85 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
                        <h3 className={`text-base font-black leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>
                          {les.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] opacity-85 leading-relaxed">
                          {les.summary}
                        </p>

                        {les.explained && (
                          <div className={`p-3 rounded-xl border text-xs leading-relaxed space-y-1 ${
                            isDark ? "bg-white/[0.04] border-white/10 text-gray-200" : "bg-slate-50 border-slate-200 text-slate-800"
                          }`}>
                            <div className="text-[10px] font-mono font-black uppercase tracking-wider text-sky-400">
                              Jak to działa w praktyce
                            </div>
                            <p>{les.explained}</p>
                          </div>
                        )}

                        {les.terms?.length > 0 && (
                          <div className={`p-3 rounded-xl border space-y-1.5 ${
                            isDark ? "bg-black/30 border-[#e5c158]/20 text-gray-200" : "bg-amber-50/50 border-amber-200 text-slate-800"
                          }`}>
                            <div className="text-[10px] font-mono font-black uppercase tracking-wider text-[#e5c158]">
                              Pojęcia z tej lekcji
                            </div>
                            <div className="space-y-1 text-[11.5px] leading-snug">
                              {les.terms.map((t, ti) => (
                                <div key={ti}>
                                  <strong className="font-mono text-[#e5c158]">{t.term}:</strong> {t.meaning}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-2 mt-auto pt-1">
                          <div className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                            isDark ? "bg-emerald-950/35 border-emerald-500/30 text-emerald-50" : "bg-emerald-50 border-emerald-200 text-emerald-950"
                          }`}>
                            <div className="text-[10px] font-mono font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Rób tak
                            </div>
                            <ul className="space-y-1">
                              {les.doList.map((it, ii) => (
                                <li key={ii} className="flex items-start gap-1.5 leading-snug">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                                  <span>{it}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                            isDark ? "bg-red-950/35 border-red-500/30 text-red-50" : "bg-red-50 border-red-200 text-red-950"
                          }`}>
                            <div className="text-[10px] font-mono font-black uppercase tracking-wider text-red-400 flex items-center gap-1">
                              <Ban className="w-3.5 h-3.5" /> Unikaj
                            </div>
                            <ul className="space-y-1">
                              {les.dontList.map((it, ii) => (
                                <li key={ii} className="flex items-start gap-1.5 leading-snug">
                                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                                  <span>{it}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {les.tip && (
                            <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                              isDark ? "bg-amber-950/30 border-[#e5c158]/35 text-amber-100" : "bg-amber-50 border-amber-300 text-amber-950"
                            }`}>
                              <Lightbulb className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                              <span className="leading-snug"><strong className="text-[#e5c158]">Zapamiętaj:</strong> {les.tip}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SUB-TAB 2: CHEAT SHEET */}
            {divSubTab === "cheat" && (
              <div className="safd-glass-card rounded-[24px] p-5 space-y-4">
                <h3 className={`text-base font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                  Szybka ściągawka - {selectedDiv.title}
                </h3>

                <div className={`overflow-x-auto rounded-2xl border ${isDark ? "border-white/10" : "border-slate-200"}`}>
                  <table className="w-full text-left text-xs sm:text-[13px] border-collapse min-w-[480px]">
                    <thead className={isDark ? "bg-red-950/65 text-[#fde68a]" : "bg-red-50 text-red-900"}>
                      <tr>
                        {selectedDiv.cheatSheet.headers.map((h, hi) => (
                          <th key={hi} className="px-4 py-3 font-bold border-b border-white/10">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedDiv.cheatSheet.rows.map((row, ri) => (
                        <tr key={ri} className={isDark ? "odd:bg-white/[0.02] hover:bg-white/[0.05]" : "odd:bg-slate-50 hover:bg-slate-100"}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-3 border-b ${ci === 0 ? "font-bold text-[#e5c158]" : ""} ${
                                isDark ? "border-white/5 text-gray-200" : "border-slate-200 text-slate-800"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {selectedDiv.cheatSheet.warning && (
                  <div className={`p-4 rounded-2xl border-l-4 flex items-start gap-3 text-xs sm:text-[13.5px] ${
                    isDark ? "bg-amber-950/40 border-amber-400 text-amber-50" : "bg-amber-50 border-amber-500 text-amber-950"
                  }`}>
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
                    <div>
                      <strong className="block text-[11px] uppercase tracking-wider mb-0.5">Kluczowe ostrzeżenie</strong>
                      <span>{selectedDiv.cheatSheet.warning}</span>
                    </div>
                  </div>
                )}

                {selectedDiv.crewRoles?.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-mono font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Podział ról w załodze
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedDiv.crewRoles.map((cr, cri) => (
                        <div key={cri} className="safd-glass-tile rounded-2xl p-3.5 space-y-1.5">
                          <div className={`text-xs font-black ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>{cr.role}</div>
                          <p className="text-xs opacity-90 leading-snug">{cr.task}</p>
                          <div className="text-[11px] font-mono opacity-70 pt-1">
                            <strong>Sprzęt:</strong> {cr.gear}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDiv.cheatSheet.glossary?.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-mono font-black uppercase tracking-wider text-[#e5c158] flex items-center gap-1.5">
                      <BookMarked className="w-3.5 h-3.5" /> Słowniczek dywizji
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {selectedDiv.cheatSheet.glossary.map((g, gi) => (
                        <div key={gi} className="safd-glass-tile rounded-xl p-3 space-y-1">
                          <div className="text-xs font-mono font-black text-[#e5c158]">{g.term}</div>
                          <p className="text-xs opacity-85 leading-snug">{g.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedDiv.cheatSheet.radioSamples?.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-mono font-black uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5" /> Przykładowe meldunki radiowe (Clear Speech)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedDiv.cheatSheet.radioSamples.map((rs, ri) => (
                        <div
                          key={ri}
                          className={`rounded-2xl border p-3.5 space-y-2 ${
                            isDark ? "bg-black/35 border-sky-500/25" : "bg-sky-50/70 border-sky-200"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-sky-400">{rs.label}</span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard?.writeText(rs.text).catch(() => {});
                                setCopiedRadioIdx(`${selectedDiv.id}-${ri}`);
                                onShowToast?.(`Skopiowano meldunek: ${rs.label}`);
                                setTimeout(() => setCopiedRadioIdx(null), 1800);
                              }}
                              className="safd-glass-icon-btn px-2.5 py-1 rounded-full text-[10.5px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                            >
                              {copiedRadioIdx === `${selectedDiv.id}-${ri}`
                                ? <Check className="w-3 h-3 text-emerald-400" />
                                : <Copy className="w-3 h-3" />}
                              {copiedRadioIdx === `${selectedDiv.id}-${ri}` ? "Skopiowano" : "Kopiuj"}
                            </button>
                          </div>
                          <p className="font-mono text-xs leading-relaxed opacity-95">{rs.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SUB-TAB 3: FULL SCENARIO RUN-THROUGH */}
            {divSubTab === "scenario" && (
              <div className="safd-glass-card rounded-[24px] p-5 space-y-4">
                <div>
                  <h3 className={`text-base font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                    Wzorcowy przebieg akcji - {selectedDiv.title}
                  </h3>
                  <p className="text-xs opacity-75 mt-0.5">
                    5 kroków od dojazdu na miejsce zdarzenia do zakończenia interwencji i raportu w systemie SOP.
                  </p>
                </div>
                <div className="space-y-3">
                  {(selectedDiv.scenarioSteps || []).map((st, si) => (
                    <div
                      key={si}
                      className={`rounded-2xl border p-4 space-y-2 ${
                        isDark ? "bg-black/30 border-white/10" : "bg-white/80 border-red-200/80"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-full bg-red-700 text-white font-mono text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                          {st.step}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <h4 className={`text-sm font-black ${isDark ? "text-white" : "text-slate-900"}`}>{st.title}</h4>
                          <p className="text-xs sm:text-[13px] opacity-85 leading-relaxed">{st.action}</p>
                        </div>
                      </div>
                      {st.radio && (
                        <div className={`ml-10 p-2.5 rounded-xl border flex items-start justify-between gap-2 text-xs ${
                          isDark ? "bg-sky-950/30 border-sky-500/25 text-sky-100" : "bg-sky-50 border-sky-200 text-sky-950"
                        }`}>
                          <p className="font-mono text-[11px] leading-snug flex-1">
                            <strong className="uppercase tracking-wider mr-1.5 opacity-80">Radio:</strong>
                            {st.radio}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(st.radio).catch(() => {});
                              setCopiedRadioIdx(`sc-${selectedDiv.id}-${si}`);
                              onShowToast?.(`Skopiowano meldunek: Krok ${st.step}`);
                              setTimeout(() => setCopiedRadioIdx(null), 1800);
                            }}
                            className="safd-glass-icon-btn px-2 py-1 rounded-full text-[10px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                          >
                            {copiedRadioIdx === `sc-${selectedDiv.id}-${si}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            {copiedRadioIdx === `sc-${selectedDiv.id}-${si}` ? "OK" : "Kopiuj"}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUB-TAB 4: DIVISION MINI-QUIZ */}
            {divSubTab === "quiz" && (
              <div className="space-y-4">
                {divQuizSubmitted && (
                  <div className={`p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                    qPct >= 75
                      ? isDark ? "bg-emerald-950/55 border-emerald-400/45 text-emerald-50" : "bg-emerald-50 border-emerald-400 text-emerald-950"
                      : isDark ? "bg-red-950/55 border-red-400/45 text-red-50" : "bg-red-50 border-red-400 text-red-950"
                  }`}>
                    <div>
                      <h3 className="text-lg font-black">
                        Wynik: {qRight} / {selectedDiv.quiz.length} ({qPct}%) - {qPct >= 75 ? "ZALICZONE!" : "DO POPRAWY (min. 75%)"}
                      </h3>
                      <p className="text-xs opacity-80">
                        {qPct >= 75
                          ? "Twój wynik został zapisany jako ukończona ścieżka szkoleniowa."
                          : "Przeczytaj wyjaśnienia pod pytaniami i spróbuj ponownie."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setDivQuizAnswers({}); setDivQuizSubmitted(false); }}
                      className="safd-glass-icon-btn px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Spróbuj ponownie
                    </button>
                  </div>
                )}

                {selectedDiv.quiz.map((q, idx) => {
                  const chosen = divQuizAnswers[idx];
                  return (
                    <div key={idx} className="safd-glass-card rounded-2xl p-4 sm:p-5 space-y-3">
                      <h4 className="text-sm font-bold leading-snug">
                        <span className="font-mono text-[#e5c158] mr-2">{idx + 1}.</span>
                        {q.q}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => {
                          const isPicked = chosen === oi;
                          const isRight = divQuizSubmitted && oi === q.correct;
                          const isWrong = divQuizSubmitted && isPicked && oi !== q.correct;
                          return (
                            <button
                              key={oi}
                              type="button"
                              disabled={divQuizSubmitted}
                              onClick={() => setDivQuizAnswers((p) => ({ ...p, [idx]: oi }))}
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
                      {divQuizSubmitted && (
                        <div className="text-xs pt-2 border-t border-white/10 flex items-start gap-2 opacity-90">
                          {chosen === q.correct
                            ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            : <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />}
                          <span><strong>Wyjaśnienie:</strong> {q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {!divQuizSubmitted && (
                  <button
                    type="button"
                    onClick={submitDivQuiz}
                    className="w-full py-3.5 rounded-2xl bg-red-700 hover:bg-red-600 text-white font-black text-sm cursor-pointer transition-colors"
                  >
                    Sprawdź wynik mini-quizu ({Object.keys(divQuizAnswers).length}/{selectedDiv.quiz.length})
                  </button>
                )}
              </div>
            )}

            {/* SUB-TAB 4: PRACTICAL CHECKLIST */}
            {divSubTab === "checklist" && (
              <div className="safd-glass-card rounded-[24px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className={`text-base font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                      Checklista praktyczna - {selectedDiv.title}
                    </h3>
                    <p className="text-xs opacity-70 mt-0.5">
                      Odhaczaj punkty podczas ćwiczeń lub odbioru praktycznego z instruktorem.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetDivCheck(selectedDiv.id)}
                    className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Resetuj
                  </button>
                </div>

                <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? "bg-black/45" : "bg-slate-200"}`}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#e5c158] to-emerald-400 transition-all duration-300"
                    style={{
                      width: `${Math.round((doneList.length / Math.max(1, selectedDiv.practicalChecklist.length)) * 100)}%`,
                    }}
                  />
                </div>

                <div className="space-y-2">
                  {selectedDiv.practicalChecklist.map((item, ii) => {
                    const checked = doneList.includes(ii);
                    return (
                      <button
                        key={ii}
                        type="button"
                        onClick={() => toggleDivCheck(selectedDiv.id, ii)}
                        className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-[13px] flex items-start gap-3 cursor-pointer transition-colors ${
                          checked
                            ? isDark
                              ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-100"
                              : "bg-emerald-50 border-emerald-300 text-emerald-950"
                            : "safd-glass-tile"
                        }`}
                      >
                        {checked
                          ? <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          : <Square className="w-4 h-4 text-[#e5c158]/80 shrink-0 mt-0.5" />}
                        <span className={checked ? "line-through opacity-80" : ""}>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* =================================================================
          TAB 2: PROBIE HANDBOOK
          ================================================================= */}
      {tab === "probie" && (
        <div className="space-y-4">
          {getAudiobookById("sop-600") && (
            <InlineAudioBar
              episode={getAudiobookById("sop-600")}
              isDark={isDark}
              label="Posłuchaj: Akademia SAFD i droga do pełnego strażaka (SOP 600)"
              onOpenLibrary={onOpenAudiobooks}
            />
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROBIE_HANDBOOK.map((sec, i) => (
            <div key={i} className="safd-glass-card rounded-[24px] p-5 space-y-2.5">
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
              {sec.terms?.length > 0 && (
                <div className={`p-3 rounded-xl border space-y-1.5 text-xs ${
                  isDark ? "bg-black/30 border-[#e5c158]/20 text-gray-200" : "bg-amber-50/50 border-amber-200 text-slate-800"
                }`}>
                  <div className="text-[10px] font-mono font-black uppercase tracking-wider text-[#e5c158]">
                    Słowniczek modułu
                  </div>
                  <div className="space-y-1 leading-snug">
                    {sec.terms.map((t, ti) => (
                      <div key={ti}>
                        <strong className="font-mono text-[#e5c158]">{t.term}:</strong> {t.meaning}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          </div>
        </div>
      )}

      {/* =================================================================
          TAB 3: FLASHCARDS
          ================================================================= */}
      {tab === "flashcards" && card && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span>Karta {cardIdx + 1} / {FLASHCARDS_DATA.length}</span>
            <span className="text-emerald-400 font-bold">Opanowane: {known.length} / {FLASHCARDS_DATA.length}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            className="w-full min-h-[250px] safd-glass-card rounded-[28px] p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3 cursor-pointer border-2 border-[#e5c158]/30 hover:border-[#e5c158]/60 transition-colors"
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

      {/* =================================================================
          TAB 4: GENERAL EXAM (30 Q)
          ================================================================= */}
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

      {/* =================================================================
          TAB 5: INSTRUCTOR CHECKLISTS (Interactive)
          ================================================================= */}
      {tab === "instructors" && (
        <div className="space-y-4">
          <div className="safd-glass-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-black text-[#e5c158]">Arkusze FTD dla Biura Instruktorów</h3>
              <p className="text-xs opacity-75">Klikaj pozycje, aby odhaczać zaliczone elementy podczas egzaminu praktycznego kandydata.</p>
            </div>
            <button
              type="button"
              onClick={() => setInstChecks({})}
              className="safd-glass-icon-btn px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Resetuj wszystkie
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INSTRUCTOR_CHECKLISTS.map((cl, i) => {
              const done = cl.items.filter((_, ii) => instChecks[`${i}-${ii}`]).length;
              return (
                <div key={i} className="safd-glass-card rounded-[24px] p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-black text-[#e5c158]">{cl.title}</h3>
                    <span className="text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/10 shrink-0">
                      {done}/{cl.items.length}
                    </span>
                  </div>
                  <p className="text-xs opacity-75">{cl.criteria}</p>
                  {cl.guide && (
                    <div className={`p-2.5 rounded-xl border text-[11.5px] leading-relaxed ${
                      isDark ? "bg-white/[0.04] border-white/10 text-gray-200" : "bg-slate-50 border-slate-200 text-slate-800"
                    }`}>
                      {cl.guide}
                    </div>
                  )}
                  <div className="space-y-1.5">
                    {cl.items.map((it, ii) => {
                      const checked = Boolean(instChecks[`${i}-${ii}`]);
                      const itemText = typeof it === "string" ? it : it.text;
                      const itemHint = typeof it === "string" ? null : it.hint;
                      return (
                        <button
                          key={ii}
                          type="button"
                          onClick={() => toggleInstCheck(i, ii)}
                          className={`w-full text-left p-2.5 rounded-xl text-xs flex items-start gap-2.5 border cursor-pointer transition-colors ${
                            checked
                              ? isDark
                                ? "bg-emerald-950/40 border-emerald-500/35 text-emerald-100"
                                : "bg-emerald-50 border-emerald-300 text-emerald-950"
                              : "safd-glass-tile"
                          }`}
                        >
                          {checked
                            ? <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            : <Square className="w-4 h-4 text-[#e5c158]/80 shrink-0 mt-0.5" />}
                          <div className="min-w-0 flex-1">
                            <span className={checked ? "line-through opacity-80" : ""}>{itemText}</span>
                            {itemHint && (
                              <span className="text-[11px] opacity-75 block mt-0.5 leading-snug">
                                Na co zwracać uwagę: {itemHint}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
