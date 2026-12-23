import React, { useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

export default function ToastNotification({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => onClose?.(), 3000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-[110] animate-fadeIn">
      <div className="safd-glass-modal flex items-center gap-3 p-3 px-4 rounded-2xl max-w-sm border-red-500/35">
        <div className="p-2 rounded-xl shrink-0 bg-red-600/20 text-[#e5c158]">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#e5c158] font-bold block">
            SAFD • STATION 18
          </span>
          <p className="text-xs font-medium mt-0.5 leading-snug">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Zamknij powiadomienie"
          className="safd-glass-icon-btn p-1.5 rounded-full cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
