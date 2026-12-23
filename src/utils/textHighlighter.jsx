import React from "react";

export function normalizeText(str) {
  if (!str) return "";
  return str
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[łŁ]/g, "l")
    .toLowerCase()
    .trim();
}

const DIACRITIC_MAP = {
  a: "[aąĄA]",
  c: "[cćĆC]",
  e: "[eęĘE]",
  l: "[lłŁL]",
  n: "[nńŃN]",
  o: "[oóÓO]",
  s: "[sśŚS]",
  z: "[zźżŹŻZ]",
};

export function HighlightText({ text, query, isDark = true }) {
  if (!text) return null;
  if (!query || !query.toString().trim()) return <>{text}</>;

  const str = text.toString();
  const normalizedQuery = normalizeText(query);
  const words = normalizedQuery.split(/\s+/).filter((w) => w.length >= 2);
  if (words.length === 0) return <>{str}</>;

  try {
    const regexParts = words.map((w) =>
      w
        .split("")
        .map((ch) => DIACRITIC_MAP[ch] || ch.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"))
        .join("")
    );
    const regex = new RegExp(`(${regexParts.join("|")})`, "gi");
    const tokens = str.split(regex);
    return (
      <>
        {tokens.map((token, i) => {
          if (!token) return null;
          const isMatch = words.some((w) => normalizeText(token) === w);
          if (isMatch) {
            return (
              <mark
                key={i}
                className={
                  isDark
                    ? "bg-[#e5c158]/30 text-[#fde68a] font-semibold px-0.5 rounded border border-[#e5c158]/40"
                    : "bg-amber-200 text-amber-950 font-semibold px-0.5 rounded border border-amber-300"
                }
              >
                {token}
              </mark>
            );
          }
          return <span key={i}>{token}</span>;
        })}
      </>
    );
  } catch {
    return <>{str}</>;
  }
}
