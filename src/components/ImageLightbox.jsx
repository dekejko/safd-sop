import React, { useEffect } from "react";
import { X, Camera } from "lucide-react";

export default function ImageLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt || "Podgląd obrazu"}
    >
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative z-10 max-w-5xl w-full max-h-[92dvh] safd-glass-modal rounded-3xl overflow-hidden flex flex-col animate-fadeIn">
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Camera className="w-4 h-4 text-[#e5c158] shrink-0" />
            <h3 className="text-sm font-bold truncate">{item.alt || "Podgląd materiału"}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij podgląd"
            className="safd-glass-icon-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-black/70 flex items-center justify-center p-3 sm:p-6 min-h-[260px]">
          {item.svgNode ? (
            <div className="w-full max-w-4xl bg-[#120b0d] rounded-2xl p-4 border border-white/10">
              {item.svgNode}
            </div>
          ) : (
            <img
              src={item.url}
              alt={item.alt || ""}
              className="max-w-full max-h-[78dvh] object-contain rounded-xl"
            />
          )}
        </div>

        {item.svgNode && item.caption && (
          <div className="px-4 py-3 border-t border-white/10 text-xs opacity-85">
            <p className="leading-snug">{item.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
