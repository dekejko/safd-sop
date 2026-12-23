import React from "react";

export default function BadgeLogo({ className = "w-10 h-10", alt = "SAFD Station 18 Logo" }) {
  return (
    <div className={`relative flex items-center justify-center flex-shrink-0 ${className}`}>
      <img
        src="/logo.png"
        alt={alt}
        className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)]"
      />
    </div>
  );
}
