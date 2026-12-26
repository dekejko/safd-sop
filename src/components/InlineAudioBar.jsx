import React, { useState, useEffect, useRef } from "react";
import { Headphones, Play, Pause } from "lucide-react";

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}

export default function InlineAudioBar({
  episode,
  isDark = true,
  label = null,
  onOpenLibrary = null,
}) {
  const ref = useRef(null);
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
  }, [episode?.id]);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = rate;
  }, [rate]);

  if (!episode) return null;

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className={`safd-inline-audio rounded-2xl border p-2.5 sm:p-3 flex items-center gap-3 no-print ${
        isDark
          ? "bg-black/35 border-[#e5c158]/30 text-gray-100"
          : "bg-red-50/75 border-red-200 text-slate-900"
      }`}
    >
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
        aria-label={playing ? "Pauza audio" : "Odtwórz nagranie audio"}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-700 hover:bg-red-600 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-sm"
      >
        {playing ? (
          <Pause className="w-4 h-4 fill-current" />
        ) : (
          <Play className="w-4 h-4 fill-current ml-0.5" />
        )}
      </button>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className={`font-bold flex items-center gap-1.5 truncate ${isDark ? "text-[#e5c158]" : "text-red-800"}`}>
            <Headphones className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{label || `Audiobook • ${episode.badge}: ${episode.title}`}</span>
          </span>
          <span className="font-mono opacity-75 shrink-0">
            {fmtTime(time)} / {dur > 0 ? fmtTime(dur) : episode.durationHint}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={dur || 100}
          step={0.1}
          value={time}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (ref.current && Number.isFinite(v)) {
              ref.current.currentTime = v;
              setTime(v);
            }
          }}
          className={`w-full cursor-pointer h-1 rounded-full ${isDark ? "accent-[#e5c158]" : "accent-red-700"}`}
          aria-label="Przewiń nagranie audio"
        />
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1))}
          className="safd-glass-icon-btn px-2 py-1 rounded-full text-[10.5px] font-mono font-bold cursor-pointer"
          title="Zmień prędkość odtwarzania"
        >
          {rate}x
        </button>
        {onOpenLibrary && (
          <button
            type="button"
            onClick={onOpenLibrary}
            className="hidden sm:inline-flex safd-glass-icon-btn px-2.5 py-1 rounded-full text-[10.5px] font-semibold cursor-pointer"
          >
            Wszystkie
          </button>
        )}
      </div>
    </div>
  );
}
