import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Headphones,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  CheckCircle2,
  BookOpen,
  FileText,
  ExternalLink,
  Repeat,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { AUDIOBOOKS_DATA } from "../data/audiobooksData";
import { resolvePhoto } from "../data/photosRegistry";

const DONE_KEY = "safd_audio_done_v1";
const SPEEDS = [0.85, 1, 1.25, 1.5, 2];

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function AudiobooksView({
  isDark = true,
  onSelectChapter,
  onOpenDivision,
  initialEpisodeId = null,
}) {
  const audioRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [currentId, setCurrentId] = useState(() => initialEpisodeId || AUDIOBOOKS_DATA[0].id);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [autoNext, setAutoNext] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [doneIds, setDoneIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(doneIds));
    } catch {}
  }, [doneIds]);

  useEffect(() => {
    if (initialEpisodeId && AUDIOBOOKS_DATA.some((a) => a.id === initialEpisodeId)) {
      setCurrentId(initialEpisodeId);
    }
  }, [initialEpisodeId]);

  const currentIdx = useMemo(
    () => Math.max(0, AUDIOBOOKS_DATA.findIndex((a) => a.id === currentId)),
    [currentId]
  );
  const currentEp = AUDIOBOOKS_DATA[currentIdx] || AUDIOBOOKS_DATA[0];
  const currentPhoto = currentEp?.photoId ? resolvePhoto(currentEp.photoId) : null;

  const filtered = useMemo(() => {
    if (filter === "sop") return AUDIOBOOKS_DATA.filter((a) => a.category === "sop");
    if (filter === "division") return AUDIOBOOKS_DATA.filter((a) => a.category === "division");
    return AUDIOBOOKS_DATA;
  }, [filter]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
    el.volume = muted ? 0 : volume;
  }, [speed, volume, muted, currentId]);

  const playEpisode = (epId) => {
    const el = audioRef.current;
    if (epId === currentId && el) {
      if (el.paused) {
        el.play().then(() => setPlaying(true)).catch(() => {});
      } else {
        el.pause();
        setPlaying(false);
      }
      return;
    }
    setCurrentId(epId);
    setCurrentTime(0);
    setDuration(0);
    setTimeout(() => {
      audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
    }, 40);
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const stepEpisode = (delta) => {
    const nextIdx = (currentIdx + delta + AUDIOBOOKS_DATA.length) % AUDIOBOOKS_DATA.length;
    playEpisode(AUDIOBOOKS_DATA[nextIdx].id);
  };

  const handleEnded = () => {
    setPlaying(false);
    setDoneIds((prev) => (prev.includes(currentEp.id) ? prev : [...prev, currentEp.id]));
    if (autoNext && currentIdx < AUDIOBOOKS_DATA.length - 1) {
      stepEpisode(1);
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    if (audioRef.current && Number.isFinite(val)) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const donePct = Math.round((doneIds.length / Math.max(1, AUDIOBOOKS_DATA.length)) * 100);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="w-full min-w-0 max-w-6xl mx-auto space-y-5 animate-fadeIn pb-6">
      <audio
        ref={audioRef}
        src={`/audio/${currentEp.file}`}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          e.currentTarget.playbackRate = speed;
          e.currentTarget.volume = muted ? 0 : volume;
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={handleEnded}
      />

      {/* GLASS HERO */}
      <div className="safd-glass-hero rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/35 text-[#e5c158] inline-flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5" /> Audiobooki SAFD Station 18
          </span>
          <h1 className={`text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            Słuchaj procedur zamiast czytać
          </h1>
          <p className="text-xs sm:text-sm opacity-80 leading-relaxed">
            {AUDIOBOOKS_DATA.length} nagrań głosowych po polsku: {AUDIOBOOKS_DATA.filter((a) => a.category === "sop").length} odcinków ogólnego SOP oraz {AUDIOBOOKS_DATA.filter((a) => a.category === "division").length} odcinków dla każdej dywizji. Idealne do słuchania w trakcie jazdy albo przed egzaminem.
          </p>
        </div>

        <div className="safd-glass-panel rounded-2xl p-3.5 sm:p-4 w-full lg:w-[260px] shrink-0 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-[#e5c158]">Odsłuchane</span>
            <span className="font-mono font-black text-emerald-400">{doneIds.length} / {AUDIOBOOKS_DATA.length}</span>
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? "bg-black/45" : "bg-slate-200"}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-600 via-[#e5c158] to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.max(doneIds.length > 0 ? 8 : 0, donePct)}%` }}
            />
          </div>
          <button
            type="button"
            onClick={() => playEpisode(AUDIOBOOKS_DATA[0].id)}
            className="w-full py-2 rounded-full bg-red-700 hover:bg-red-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Odtwórz od początku
          </button>
        </div>
      </div>

      {/* NOW PLAYING GLASS PLAYER */}
      <div className="safd-glass-card rounded-[26px] overflow-hidden border border-[#e5c158]/25">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 relative aspect-[16/9] md:aspect-auto md:min-h-[220px] bg-black/50">
            {currentPhoto && (
              <img
                src={currentPhoto.url}
                alt={currentPhoto.alt}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-700/90 text-white border border-white/20">
                TERAZ GRA
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/70 text-[#e5c158] border border-white/15">
                {currentEp.badge}
              </span>
            </div>
          </div>

          <div className="md:col-span-8 p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className={`text-lg sm:text-xl font-black leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                  {currentEp.title}
                </h2>
                {doneIds.includes(currentEp.id) && (
                  <span className="text-[10.5px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-700/80 text-white inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Odsłuchano
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-[13px] opacity-75">{currentEp.shortDesc}</p>
            </div>

            {/* Seek Bar */}
            <div className="space-y-1.5">
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Przewiń odcinek"
                  className="w-full accent-[#e5c158] cursor-pointer h-1.5 rounded-full"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono opacity-70">
                <span>{fmtTime(currentTime)}</span>
                <span>{duration > 0 ? fmtTime(duration) : currentEp.durationHint}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepEpisode(-1)}
                  aria-label="Poprzedni odcinek"
                  className="safd-glass-icon-btn w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pauza" : "Odtwórz"}
                  className="w-12 h-12 rounded-full bg-red-700 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer shadow-lg transition-colors"
                >
                  {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => stepEpisode(1)}
                  aria-label="Następny odcinek"
                  className="safd-glass-icon-btn w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAutoNext((v) => !v)}
                  title="Automatycznie odtwórz następny odcinek"
                  className={`px-3 py-1.5 rounded-full text-[11px] font-mono font-bold inline-flex items-center gap-1 cursor-pointer border ${
                    autoNext ? "safd-glass-pill-active" : "safd-glass-icon-btn opacity-65"
                  }`}
                >
                  <Repeat className="w-3.5 h-3.5" /> Auto
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Speed */}
                <div className="safd-glass-segment p-0.5 rounded-full inline-flex items-center">
                  {SPEEDS.map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeed(sp)}
                      className={`px-2 py-1 rounded-full text-[10.5px] font-mono font-bold cursor-pointer ${
                        speed === sp ? "bg-red-700 text-white" : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>

                {/* Volume */}
                <div className="hidden sm:flex items-center gap-1.5 px-2">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label="Wycisz"
                    className="opacity-80 hover:opacity-100 cursor-pointer"
                  >
                    {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setMuted(false);
                      setVolume(Number(e.target.value));
                    }}
                    aria-label="Głośność"
                    className="w-16 accent-[#e5c158] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Links + Transcript toggle */}
            <div className={`pt-2 border-t flex flex-wrap items-center justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
              <div className="flex flex-wrap gap-2">
                {currentEp.sopChapterId && onSelectChapter && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(currentEp.sopChapterId)}
                    className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#e5c158]" /> Otwórz w SOP
                  </button>
                )}
                {currentEp.divisionId && onOpenDivision && (
                  <button
                    type="button"
                    onClick={() => onOpenDivision(currentEp.divisionId)}
                    className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" /> Otwórz kurs dywizji
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="text-xs font-bold text-[#e5c158] inline-flex items-center gap-1 cursor-pointer hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                {showTranscript ? "Ukryj tekst" : "Pokaż tekst odcinka"}
                {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        {showTranscript && (
          <div className={`px-5 py-4 border-t text-xs sm:text-[13.5px] leading-relaxed ${isDark ? "bg-black/30 border-white/10 text-gray-200" : "bg-slate-50 border-slate-200 text-slate-800"}`}>
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#e5c158] mb-1.5">
              Transkrypt odcinka ({Math.round(progressPct)}% odsłuchane)
            </div>
            <p>{currentEp.script}</p>
          </div>
        )}
      </div>

      {/* FILTER BAR */}
      <div className="safd-glass-segment p-1 rounded-2xl sm:rounded-full flex sm:inline-flex flex-wrap gap-1 max-w-full">
        {[
          { id: "all", label: `Wszystkie (${AUDIOBOOKS_DATA.length})` },
          { id: "sop", label: `Ogólny SOP (${AUDIOBOOKS_DATA.filter((a) => a.category === "sop").length})` },
          { id: "division", label: `Dywizje (${AUDIOBOOKS_DATA.filter((a) => a.category === "division").length})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              filter === f.id ? "bg-red-700 text-white" : "opacity-75 hover:opacity-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* EPISODE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((ep) => {
          const p = ep.photoId ? resolvePhoto(ep.photoId) : null;
          const isActive = ep.id === currentId;
          const isDone = doneIds.includes(ep.id);
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => playEpisode(ep.id)}
              className={`p-3 rounded-2xl text-left flex items-center gap-3.5 cursor-pointer transition-all ${
                isActive ? "safd-glass-tile-active" : "safd-glass-bento"
              }`}
            >
              <div className="relative w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden bg-black/50 shrink-0">
                {p && <img src={p.url} alt={p.alt} loading="lazy" className="w-full h-full object-cover" />}
                <div className={`absolute inset-0 flex items-center justify-center transition-colors ${isActive ? "bg-black/45" : "bg-black/30 hover:bg-black/45"}`}>
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center border border-white/30 ${isActive ? "bg-red-700 text-white" : "bg-black/65 text-[#e5c158]"}`}>
                    {isActive && playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#e5c158] uppercase">{ep.badge}</span>
                  <span className="text-[10px] font-mono opacity-55">• {ep.durationHint}</span>
                  {isDone && (
                    <span className="text-[10px] font-mono font-bold text-emerald-400 inline-flex items-center gap-0.5">
                      <CheckCircle2 className="w-3 h-3" /> Gotowe
                    </span>
                  )}
                </div>
                <h3 className={`text-sm font-black leading-snug truncate ${isDark ? "text-white" : "text-slate-900"}`}>
                  {ep.title}
                </h3>
                <p className="text-xs opacity-70 line-clamp-2 leading-snug">{ep.shortDesc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
