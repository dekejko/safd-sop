import React, { useState, useEffect, useRef } from "react";
import {
  X,
  FileText,
  HeartPulse,
  Radio,
  Copy,
  Check,
  Printer,
  Download,
  ImagePlus,
  Trash2,
  Link as LinkIcon,
  Maximize2,
  RotateCcw,
  Plus,
  Sparkles,
  Clock,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { compressImageFile, formatBytes } from "../utils/imageOptimizer";
import { publishReport } from "../utils/reportsStore";

const MAX_PHOTOS = 10;
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const INCIDENT_CATEGORIES = [
  "Pożar budynku",
  "Pożar pojazdu",
  "Pożar lasu",
  "Wypadek drogowy",
  "Ratownictwo medyczne",
  "HAZMAT",
  "Ratownictwo specjalistyczne",
  "Inne",
];
const AGENCY_OPTIONS = ["LSPD", "LSSD", "SAHP", "SASPR", "EMT", "CAL FIRE", "Dispatch"];

const INITIAL_REPORT = {
  incidentNumber: "",
  category: INCIDENT_CATEGORIES[0],
  incidentType: "",
  dateTime: "",
  location: "",
  ic: "",
  author: "",
  units: "",
  patients: "",
  equipmentUsed: "",
  agencies: [],
  hazards: "",
  actions: "",
  notes: "",
};

const INITIAL_MIST = {
  m: "",
  i: "",
  s: "",
  t: "",
  sample: "",
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSafeUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isImageUrl(url) {
  if (!isSafeUrl(url)) return false;
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    return /\.(png|jpe?g|webp|gif|bmp|avif)$/.test(pathname);
  } catch {
    return false;
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Nie udało się odczytać pliku."));
    reader.readAsDataURL(file);
  });
}

function makeIncidentNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const seq = String(Math.floor(Math.random() * 900) + 100);
  return `SAFD-18-${y}-${seq}`;
}

function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function AttachmentsSection({
  photos,
  onAddFiles,
  onUpdateCaption,
  onRemovePhoto,
  onPreviewPhoto,
  links,
  onAddLink,
  onRemoveLink,
  isDark,
  onShowToast,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [brokenThumbs, setBrokenThumbs] = useState({});

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (e.dataTransfer?.files?.length) {
      onAddFiles(e.dataTransfer.files);
    }
  };

  const handleSubmitLink = (e) => {
    e?.preventDefault?.();
    const trimmed = linkUrl.trim();
    if (!trimmed) return;
    if (!isSafeUrl(trimmed)) {
      onShowToast?.("Podaj poprawny adres URL zaczynający się od https:// lub http://");
      return;
    }
    onAddLink({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      url: trimmed,
      label: linkLabel.trim(),
    });
    setLinkUrl("");
    setLinkLabel("");
  };

  return (
    <div className={`pt-4 border-t space-y-4 ${isDark ? "border-white/10" : "border-slate-200"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase tracking-wider flex items-center gap-1.5">
          <ImagePlus className="w-3.5 h-3.5" />
          Zdjęcia i dokumentacja wizualna ({photos.length}/{MAX_PHOTOS})
        </span>
        <span className="text-[10.5px] opacity-65">Obsługa: kliknięcie, przeciągnij i upuść lub Ctrl+V</span>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`rounded-2xl border-2 border-dashed p-4 text-center cursor-pointer transition-colors ${
          dragging
            ? "border-[#e5c158] bg-[#e5c158]/10"
            : isDark
            ? "border-white/20 bg-white/[0.025] hover:border-[#e5c158]/60 hover:bg-white/[0.05]"
            : "border-slate-300 bg-slate-50 hover:border-red-500"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) onAddFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <ImagePlus className="w-6 h-6 mx-auto mb-1.5 text-[#e5c158]" />
        <p className="text-xs font-bold">Kliknij, aby wybrać zdjęcia z dysku, upuść pliki lub wklej zrzut ekranu (Ctrl+V)</p>
        <p className="text-[10.5px] opacity-65 mt-0.5">Maksymalnie {MAX_PHOTOS} zdjęć • do 10 MB na plik (PNG, JPG, WebP, GIF)</p>
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className={`rounded-2xl border overflow-hidden flex flex-col ${
                isDark ? "bg-black/35 border-white/12" : "bg-white border-slate-200"
              }`}
            >
              <div className="relative aspect-[16/10] bg-black/50 overflow-hidden group">
                <img src={photo.dataUrl} alt={photo.caption || photo.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 flex gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreviewPhoto(photo);
                    }}
                    title="Powiększ zdjęcie"
                    aria-label="Powiększ zdjęcie"
                    className="w-7 h-7 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemovePhoto(photo.id);
                    }}
                    title="Usuń zdjęcie"
                    aria-label="Usuń zdjęcie"
                    className="w-7 h-7 rounded-full bg-red-700/90 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="p-2.5 space-y-1">
                <input
                  type="text"
                  value={photo.caption}
                  onChange={(e) => onUpdateCaption(photo.id, e.target.value)}
                  placeholder="Dodaj podpis zdjęcia (np. uszkodzenia przodu pojazdu)..."
                  className="safd-glass-input w-full px-2.5 py-1.5 rounded-lg text-[11px]"
                />
                <div className="text-[10px] opacity-55 truncate px-0.5">{photo.name}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* External Links */}
      <div className="space-y-2.5 pt-1">
        <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase tracking-wider flex items-center gap-1.5">
          <LinkIcon className="w-3.5 h-3.5" />
          Linki do zdjęć / nagrań (URL) - dokumentacja z miejsca zdarzenia
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_190px_auto] gap-2">
          <input
            type="url"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmitLink(e);
            }}
            placeholder="https://imgur.com/... lub inny link"
            className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
          />
          <input
            type="text"
            value={linkLabel}
            onChange={(e) => setLinkLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmitLink(e);
            }}
            placeholder="Opis (opcjonalnie)"
            className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
          />
          <button
            type="button"
            onClick={handleSubmitLink}
            className="px-3.5 py-2 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" /> Dodaj link
          </button>
        </div>

        {links.length > 0 && (
          <div className="space-y-2">
            {links.map((lk) => {
              const showThumb = isImageUrl(lk.url) && !brokenThumbs[lk.id];
              return (
                <div
                  key={lk.id}
                  className={`p-2.5 rounded-xl border flex items-center gap-3 ${
                    isDark ? "bg-white/[0.04] border-white/10" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  {showThumb ? (
                    <img
                      src={lk.url}
                      alt={lk.label || "Podgląd linku"}
                      onError={() => setBrokenThumbs((p) => ({ ...p, [lk.id]: true }))}
                      className="w-12 h-10 object-cover rounded-lg shrink-0 bg-black/40 border border-white/10"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-[#e5c158]/15 text-[#e5c158] flex items-center justify-center shrink-0">
                      <LinkIcon className="w-4 h-4" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    {lk.label && <div className="font-bold text-xs truncate">{lk.label}</div>}
                    <a
                      href={lk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#e5c158] hover:underline truncate inline-flex items-center gap-1 max-w-full"
                    >
                      <span className="truncate">{lk.url}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveLink(lk.id)}
                    title="Usuń link"
                    aria-label="Usuń link"
                    className="w-7 h-7 rounded-full safd-glass-icon-btn flex items-center justify-center text-red-400 hover:text-red-300 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuickToolsModal({ isOpen, onClose, initialTab = "report", isDark, onShowToast, onReportPublished }) {
  const [tab, setTab] = useState(initialTab);
  const [copied, setCopied] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const [report, setReport] = useState(INITIAL_REPORT);
  const [reportPhotos, setReportPhotos] = useState([]);
  const [reportLinks, setReportLinks] = useState([]);

  const [mist, setMist] = useState(INITIAL_MIST);
  const [mistPhotos, setMistPhotos] = useState([]);
  const [mistLinks, setMistLinks] = useState([]);

  useEffect(() => {
    if (isOpen && initialTab) setTab(initialTab);
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (previewPhoto) setPreviewPhoto(null);
        else onClose?.();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, previewPhoto, onClose]);

  if (!isOpen) return null;

  const isReportTab = tab === "report";
  const currentPhotos = isReportTab ? reportPhotos : mistPhotos;
  const setCurrentPhotos = isReportTab ? setReportPhotos : setMistPhotos;
  const currentLinks = isReportTab ? reportLinks : mistLinks;
  const setCurrentLinks = isReportTab ? setReportLinks : setMistLinks;

  const handleAddFiles = async (fileList, targetTab = tab) => {
    if (targetTab !== "report" && targetTab !== "mist") return;
    const targetPhotos = targetTab === "report" ? reportPhotos : mistPhotos;
    const setter = targetTab === "report" ? setReportPhotos : setMistPhotos;

    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith("image/"));
    if (!files.length) {
      onShowToast?.("Obsługiwane są wyłącznie pliki graficzne (PNG, JPG, WebP, GIF).");
      return;
    }

    const remaining = MAX_PHOTOS - targetPhotos.length;
    if (remaining <= 0) {
      onShowToast?.(`Osiągnięto limit maksymalnie ${MAX_PHOTOS} zdjęć.`);
      return;
    }

    const accepted = [];
    let skippedSize = 0;
    for (const file of files.slice(0, remaining)) {
      if (file.size > MAX_FILE_BYTES) {
        skippedSize++;
        continue;
      }
      try {
        const compressed = await compressImageFile(file, { maxWidth: 1400, maxHeight: 1400, quality: 0.80 });
        accepted.push(compressed);
      } catch {
        onShowToast?.(`Nie udało się skompresować pliku: ${file.name}`);
      }
    }

    if (accepted.length) {
      setter((prev) => [...prev, ...accepted].slice(0, MAX_PHOTOS));
      const orig = accepted.reduce((s, p) => s + (p.originalSize || 0), 0);
      const comp = accepted.reduce((s, p) => s + (p.compressedSize || 0), 0);
      const pct = orig > 0 ? Math.max(0, Math.round((1 - comp / orig) * 100)) : 0;
      onShowToast?.(`Zoptymalizowano ${accepted.length} zdj. (${formatBytes(orig)} -> ${formatBytes(comp)}, -${pct}%).`);
    }
    if (skippedSize > 0) {
      onShowToast?.(`Pominięto ${skippedSize} plik(ów) przekraczających 10 MB.`);
    }
    if (files.length > remaining) {
      onShowToast?.(`Limit ${MAX_PHOTOS} zdjęć - dodano tylko część plików.`);
    }
  };

  const handlePaste = (e) => {
    if (tab !== "report" && tab !== "mist") return;
    const items = Array.from(e.clipboardData?.items || []);
    const imageFiles = items
      .filter((it) => it.kind === "file" && it.type.startsWith("image/"))
      .map((it) => it.getAsFile())
      .filter(Boolean);
    if (imageFiles.length > 0) {
      e.preventDefault();
      handleAddFiles(imageFiles, tab);
    }
  };

  const toggleAgency = (agency) => {
    setReport((prev) => ({
      ...prev,
      agencies: prev.agencies.includes(agency)
        ? prev.agencies.filter((a) => a !== agency)
        : [...prev.agencies, agency],
    }));
  };

  const buildAttachmentsMarkdown = (photos, links) => {
    const parts = [];
    if (links.length > 0) {
      parts.push("", "**Załączniki / linki:**");
      links.forEach((lk, idx) => {
        parts.push(`• ${idx + 1}. ${lk.label ? `${lk.label}: ` : ""}${lk.url}`);
      });
    }
    if (photos.length > 0) {
      parts.push("", `**Zdjęcia dołączone lokalnie (${photos.length}):**`);
      photos.forEach((ph, idx) => {
        parts.push(`• Zdjęcie #${idx + 1}: ${ph.caption || ph.name}`);
      });
      parts.push("*(Dołącz załączniki lub pobierz raport HTML/PDF ze zdjęciami)*");
    }
    return parts.join("\n");
  };

  const buildReportMd = () => {
    const lines = [
      "**RAPORT ZE ZDARZENIA - SAFD STATION 18**",
      `• Numer CAD: ${report.incidentNumber || "-"}`,
      `• Kategoria: ${report.category || "-"}`,
      `• Typ interwencji: ${report.incidentType || "-"}`,
      `• Data i godzina: ${report.dateTime || "-"}`,
      `• Lokalizacja: ${report.location || "-"}`,
      `• Dowódca (IC): ${report.ic || "-"}`,
      `• Sporządzający: ${report.author || "-"}`,
      `• Zadysponowane jednostki: ${report.units || "-"}`,
      `• Współpracujące służby: ${report.agencies.length ? report.agencies.join(", ") : "-"}`,
      `• Poszkodowani: ${report.patients || "brak"}`,
      `• Użyty sprzęt / środki: ${report.equipmentUsed || "-"}`,
      `• Zagrożenia: ${report.hazards || "-"}`,
      `• Podjęte działania: ${report.actions || "-"}`,
      `• Świadkowie / uwagi końcowe: ${report.notes || "-"}`,
    ];
    const attach = buildAttachmentsMarkdown(reportPhotos, reportLinks);
    return `${lines.join("\n")}${attach}\n*(San Andreas Fire Department - Dokumentacja operacyjna)*`;
  };

  const buildMistMd = () => {
    const lines = [
      "**PRZEKAZANIE PACJENTA (MIST) - SAFD STATION 18**",
      `• M (Mechanizm urazu): ${mist.m || "-"}`,
      `• I (Urazy/objawy): ${mist.i || "-"}`,
      `• S (Parametry/stan): ${mist.s || "-"}`,
      `• T (Postępowanie/czas): ${mist.t || "-"}`,
      `• SAMPLE (alergie, leki, wywiad): ${mist.sample || "-"}`,
    ];
    const attach = buildAttachmentsMarkdown(mistPhotos, mistLinks);
    return `${lines.join("\n")}${attach}\n*(San Andreas Fire Department - Karta MIST)*`;
  };

  const buildPrintableHtml = (mode) => {
    const isReport = mode === "report";
    const origin = window.location.origin;
    const logoSrc = `${origin}/logo.png`;
    const title = isReport
      ? `Raport ze zdarzenia ${report.incidentNumber || ""}`.trim()
      : "Przekazanie pacjenta (MIST)";
    const photos = isReport ? reportPhotos : mistPhotos;
    const links = isReport ? reportLinks : mistLinks;

    const rows = isReport
      ? [
          ["Numer CAD", report.incidentNumber],
          ["Kategoria", report.category],
          ["Typ interwencji", report.incidentType],
          ["Data i godzina", report.dateTime],
          ["Lokalizacja", report.location],
          ["Dowódca (IC)", report.ic],
          ["Sporządzający", report.author],
          ["Jednostki", report.units],
          ["Współpracujące służby", report.agencies.join(", ")],
          ["Poszkodowani", report.patients || "brak"],
          ["Użyty sprzęt / środki", report.equipmentUsed],
          ["Zagrożenia na miejscu", report.hazards],
        ]
      : [
          ["M - Mechanizm zdarzenia", mist.m],
          ["I - Urazy / dolegliwości", mist.i],
          ["S - Parametry / stan", mist.s],
          ["T - Postępowanie i czas", mist.t],
          ["SAMPLE (alergie, leki, wywiad)", mist.sample],
        ];

    const tableRowsHtml = rows
      .map(
        ([label, val]) =>
          `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(val || "-")}</td></tr>`
      )
      .join("");

    const galleryHtml =
      photos.length > 0
        ? `<section class="section">
            <h2>Dokumentacja zdjęciowa (${photos.length})</h2>
            <div class="gallery">
              ${photos
                .map(
                  (ph, i) => `<figure>
                    <img src="${ph.dataUrl}" alt="${escapeHtml(ph.caption || ph.name)}" />
                    <figcaption><strong>Zdjęcie #${i + 1}:</strong> ${escapeHtml(ph.caption || ph.name)}</figcaption>
                  </figure>`
                )
                .join("")}
            </div>
          </section>`
        : "";

    const linksHtml =
      links.length > 0
        ? `<section class="section">
            <h2>Linki i nagrania zewnętrzne (${links.length})</h2>
            <ul class="links">
              ${links
                .filter((lk) => isSafeUrl(lk.url))
                .map(
                  (lk) =>
                    `<li>${lk.label ? `<strong>${escapeHtml(lk.label)}:</strong> ` : ""}<a href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.url)}</a></li>`
                )
                .join("")}
            </ul>
          </section>`
        : "";

    const narrativeHtml = isReport
      ? `<section class="section">
          <h2>Przebieg i podjęte działania</h2>
          <p class="block-text">${escapeHtml(report.actions || "-").replace(/\n/g, "<br/>")}</p>
        </section>
        ${
          report.notes
            ? `<section class="section">
                <h2>Świadkowie / uwagi końcowe</h2>
                <p class="block-text">${escapeHtml(report.notes).replace(/\n/g, "<br/>")}</p>
              </section>`
            : ""
        }`
      : "";

    return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} - SAFD Station 18</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; color: #111827; margin: 0; padding: 28px; background: #fff; }
    .header { display: flex; align-items: center; gap: 18px; border-bottom: 3px solid #991b1b; padding-bottom: 14px; margin-bottom: 20px; }
    .header img { width: 70px; height: 70px; object-fit: contain; }
    .header .org { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #991b1b; font-weight: 700; }
    .header h1 { margin: 4px 0 2px; font-size: 20px; color: #111827; }
    .header .sub { font-size: 12px; color: #4b5563; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 12.5px; }
    th, td { border: 1px solid #d1d5db; padding: 8px 10px; text-align: left; vertical-align: top; }
    th { width: 32%; background: #fef2f2; color: #7f1d1d; font-weight: 700; }
    .section { margin-top: 18px; page-break-inside: avoid; }
    h2 { font-size: 14px; color: #991b1b; border-left: 4px solid #d4af37; padding-left: 8px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.4px; }
    .block-text { font-size: 12.5px; line-height: 1.6; border: 1px solid #e5e7eb; padding: 10px 12px; border-radius: 6px; background: #f9fafb; margin: 0; }
    .gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    figure { margin: 0; border: 1px solid #d1d5db; border-radius: 6px; overflow: hidden; page-break-inside: avoid; background: #fff; }
    figure img { width: 100%; max-height: 240px; object-fit: contain; background: #f3f4f6; display: block; }
    figcaption { font-size: 11px; padding: 6px 8px; border-top: 1px solid #e5e7eb; color: #374151; }
    .links { font-size: 12px; padding-left: 18px; margin: 0; line-height: 1.6; }
    .links a { color: #991b1b; word-break: break-all; }
    .signature { margin-top: 32px; display: flex; justify-content: space-between; gap: 24px; page-break-inside: avoid; }
    .sig-box { flex: 1; border-top: 1px solid #374151; padding-top: 6px; font-size: 11px; color: #4b5563; }
    .footer { margin-top: 24px; font-size: 10px; color: #6b7280; text-align: center; border-top: 1px solid #e5e7eb; padding-top: 8px; }
    @media print { body { padding: 12px; } }
  </style>
</head>
<body>
  <header class="header">
    <img src="${logoSrc}" alt="SAFD Station 18" />
    <div>
      <div class="org">San Andreas Fire Department • Station 18</div>
      <h1>${escapeHtml(title)}</h1>
      <div class="sub">Wygenerowano: ${escapeHtml(formatNow())} • Dokumentacja operacyjna SAFD</div>
    </div>
  </header>
  <table><tbody>${tableRowsHtml}</tbody></table>
  ${narrativeHtml}
  ${galleryHtml}
  ${linksHtml}
  <div class="signature">
    <div class="sig-box">Podpis sporządzającego: ${escapeHtml(isReport ? report.author || "-" : "Ratownik SAFD")}</div>
    <div class="sig-box">Dowódca zmiany / IC: ${escapeHtml(isReport ? report.ic || "-" : "Przejmujący pacjent")}</div>
  </div>
  <div class="footer">San Andreas Fire Department • Station 18 • Dokumentacja wewnętrzna</div>
</body>
</html>`;
  };

  const handlePrint = (mode) => {
    const html = buildPrintableHtml(mode);
    const win = window.open("", "_blank", "width=960,height=800");
    if (!win) {
      onShowToast?.("Przeglądarka zablokowała nowe okno - użyj „Pobierz raport (.html)”.");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => {
      try { win.print(); } catch {}
    }, 350);
  };

  const handleDownloadHtml = (mode) => {
    const html = buildPrintableHtml(mode);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const slug = (mode === "report" ? report.incidentNumber || "raport-safd" : "mist-safd")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-");
    a.href = url;
    a.download = `${slug}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onShowToast?.("Pobrano samodzielny raport HTML z wbudowanymi zdjęciami.");
  };

  const handleCopy = (text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    onShowToast?.("Skopiowano raport do schowka (Markdown).");
    setTimeout(() => setCopied(false), 1800);
  };

  const handlePublishToSite = async (mode) => {
    const isRep = mode === "report";
    const payload = isRep
      ? { type: "incident", ...report, links: reportLinks }
      : { type: "mist", incidentNumber: makeIncidentNumber(), dateTime: formatNow(), ...mist, links: mistLinks };
    const localPhotos = isRep ? reportPhotos : mistPhotos;
    setPublishing(true);
    try {
      const { report: saved, storage } = await publishReport(payload, localPhotos);
      if (isRep) {
        setReport(INITIAL_REPORT);
        setReportPhotos([]);
        setReportLinks([]);
      } else {
        setMist(INITIAL_MIST);
        setMistPhotos([]);
        setMistLinks([]);
      }
      onShowToast?.(
        storage === "cloud"
          ? "Raport opublikowany w zakładce Raporty!"
          : "Raport zapisany lokalnie w zakładce Raporty."
      );
      onReportPublished?.(saved);
    } catch (err) {
      console.error("[QuickToolsModal] publish error:", err);
      onShowToast?.("Nie udało się opublikować raportu.");
    } finally {
      setPublishing(false);
    }
  };

  const handleClearCurrent = () => {
    if (tab === "report") {
      setReport(INITIAL_REPORT);
      setReportPhotos([]);
      setReportLinks([]);
      onShowToast?.("Wyczyszczono formularz raportu i załączniki.");
    } else if (tab === "mist") {
      setMist(INITIAL_MIST);
      setMistPhotos([]);
      setMistLinks([]);
      onShowToast?.("Wyczyszczono formularz MIST i załączniki.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Szybkie narzędzia SAFD"
      onPaste={handlePaste}
    >
      <div className="fixed inset-0 safd-glass-backdrop" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl max-h-[92dvh] safd-glass-modal rounded-3xl flex flex-col overflow-hidden animate-fadeIn">
        <div className={`px-5 py-3.5 border-b flex items-center justify-between gap-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
          <div>
            <h3 className="text-base font-black text-[#e5c158]">Narzędzia Operacyjne SAFD Station 18</h3>
            <p className="text-[11px] opacity-65">Raporty ze zdjęciami, linkami, eksportem HTML oraz drukiem/PDF</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Zamknij" className="safd-glass-icon-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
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
          {(tab === "report" || tab === "mist") && (
            <button
              type="button"
              onClick={handleClearCurrent}
              className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
              title="Wyczyść aktywny formularz"
            >
              <RotateCcw className="w-3 h-3" /> Wyczyść
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {tab === "report" && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Numer CAD</span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={report.incidentNumber}
                      onChange={(e) => setReport((p) => ({ ...p, incidentNumber: e.target.value }))}
                      placeholder="np. SAFD-18-2026-001"
                      className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setReport((p) => ({ ...p, incidentNumber: makeIncidentNumber() }))}
                      className="safd-glass-icon-btn px-2.5 py-2 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Generuj numer CAD"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#e5c158]" />
                      <span className="hidden sm:inline">Generuj nr</span>
                    </button>
                  </div>
                </label>

                <label className="block space-y-1">
                  <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Kategoria zdarzenia</span>
                  <select
                    value={report.category}
                    onChange={(e) => setReport((p) => ({ ...p, category: e.target.value }))}
                    className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                  >
                    {INCIDENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#180d10] text-white">
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Typ zdarzenia</span>
                  <input
                    type="text"
                    value={report.incidentType}
                    onChange={(e) => setReport((p) => ({ ...p, incidentType: e.target.value }))}
                    placeholder="np. Pożar domu jednorodzinnego"
                    className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Data i godzina</span>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={report.dateTime}
                      onChange={(e) => setReport((p) => ({ ...p, dateTime: e.target.value }))}
                      placeholder="np. 24.12.2026 00:15"
                      className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setReport((p) => ({ ...p, dateTime: formatNow() }))}
                      className="safd-glass-icon-btn px-2.5 py-2 rounded-xl text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Wstaw aktualną datę i godzinę"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#e5c158]" />
                      <span>Teraz</span>
                    </button>
                  </div>
                </label>

                {[
                  ["location", "Lokalizacja", "np. Mirror Park Blvd 412"],
                  ["ic", "Dowódca (IC)", "np. Battalion 18 / Capt. Kowalski"],
                  ["author", "Sporządzający (stopień, callsign)", "np. Firefighter J. Nowak [E-18]"],
                  ["units", "Jednostki", "np. Engine 18, Truck 18, RA 18"],
                  ["patients", "Poszkodowani", "np. 1 osoba przekazana do EMT"],
                  ["equipmentUsed", "Użyty sprzęt / środki", 'np. SCBA, linia 1.75", sprzęt hydrauliczny, AED'],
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

              <div className="space-y-1.5">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase block">Współpracujące służby</span>
                <div className="flex flex-wrap gap-1.5">
                  {AGENCY_OPTIONS.map((ag) => {
                    const active = report.agencies.includes(ag);
                    return (
                      <button
                        key={ag}
                        type="button"
                        onClick={() => toggleAgency(ag)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                          active
                            ? "bg-red-700 text-white border-red-400"
                            : isDark
                            ? "bg-white/[0.04] border-white/15 text-gray-300 hover:bg-white/[0.1]"
                            : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {ag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Zagrożenia na miejscu</span>
                <input
                  type="text"
                  value={report.hazards}
                  onChange={(e) => setReport((p) => ({ ...p, hazards: e.target.value }))}
                  placeholder="np. Gęsty dym, butla LPG w garażu, niestabilny dach"
                  className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Przebieg i podjęte działania</span>
                <textarea
                  rows={3}
                  value={report.actions}
                  onChange={(e) => setReport((p) => ({ ...p, actions: e.target.value }))}
                  placeholder="Krótki opis akcji, przekazania dowodzenia i zakończenia..."
                  className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">Świadkowie / uwagi końcowe</span>
                <textarea
                  rows={2}
                  value={report.notes}
                  onChange={(e) => setReport((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="np. Dane świadków, przekazanie miejsca policji, zalecenia po akcji..."
                  className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                />
              </label>

              <AttachmentsSection
                photos={currentPhotos}
                onAddFiles={(files) => handleAddFiles(files, "report")}
                onUpdateCaption={(id, caption) =>
                  setCurrentPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, caption } : p)))
                }
                onRemovePhoto={(id) => setCurrentPhotos((prev) => prev.filter((p) => p.id !== id))}
                onPreviewPhoto={setPreviewPhoto}
                links={currentLinks}
                onAddLink={(lk) => setCurrentLinks((prev) => [...prev, lk])}
                onRemoveLink={(id) => setCurrentLinks((prev) => prev.filter((l) => l.id !== id))}
                isDark={isDark}
                onShowToast={onShowToast}
              />

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  disabled={publishing}
                  onClick={() => handlePublishToSite("report")}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-black border border-[#e5c158]/50 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#fde68a]" /> {publishing ? "Publikowanie..." : "Opublikuj w zakładce Raporty"}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(buildReportMd())}
                  className="safd-glass-icon-btn px-4 py-2 rounded-full font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#e5c158]" />} Kopiuj tekst
                </button>
              </div>
            </>
          )}

          {tab === "mist" && (
            <>
              <div className="space-y-3">
                {[
                  ["m", "M - Mechanizm zdarzenia", "np. Zderzenie boczne 40 mph, poduszki zadziałały"],
                  ["i", "I - Urazy / dolegliwości", "np. Ból szyi, rozcięcie przedramienia"],
                  ["s", "S - Parametry życiowe / stan", "np. Przytomny, drogi oddechowe drożne, tętno wyczuwalne"],
                  ["t", "T - Podjęte działania i czas", "np. Opatrunek uciskowy, kołnierz, tlen (21:10)"],
                  ["sample", "SAMPLE (Alergie, leki, wywiad)", "np. Brak znanych alergii, nadciśnienie"],
                ].map(([k, label, ph]) => (
                  <label key={k} className="block space-y-1">
                    <span className="font-mono text-[10.5px] font-bold text-[#e5c158] uppercase">{label}</span>
                    <input
                      type="text"
                      value={mist[k]}
                      onChange={(e) => setMist((p) => ({ ...p, [k]: e.target.value }))}
                      placeholder={ph}
                      className="safd-glass-input w-full px-3 py-2 rounded-xl text-xs"
                    />
                  </label>
                ))}
              </div>

              <AttachmentsSection
                photos={currentPhotos}
                onAddFiles={(files) => handleAddFiles(files, "mist")}
                onUpdateCaption={(id, caption) =>
                  setCurrentPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, caption } : p)))
                }
                onRemovePhoto={(id) => setCurrentPhotos((prev) => prev.filter((p) => p.id !== id))}
                onPreviewPhoto={setPreviewPhoto}
                links={currentLinks}
                onAddLink={(lk) => setCurrentLinks((prev) => [...prev, lk])}
                onRemoveLink={(id) => setCurrentLinks((prev) => prev.filter((l) => l.id !== id))}
                isDark={isDark}
                onShowToast={onShowToast}
              />

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  disabled={publishing}
                  onClick={() => handlePublishToSite("mist")}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-rose-700 to-rose-600 hover:from-rose-600 hover:to-rose-500 text-white font-black border border-[#e5c158]/50 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#fde68a]" /> {publishing ? "Publikowanie..." : "Opublikuj MIST w zakładce Raporty"}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(buildMistMd())}
                  className="safd-glass-icon-btn px-4 py-2 rounded-full font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#e5c158]" />} Kopiuj MIST
                </button>
              </div>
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
                  ["L - Location", "Dokładna lokalizacja (piętro, strona A/B/C/D, pomieszczenie)."],
                  ["U - Unit", "Znak wywoławczy jednostki (np. Engine 18)."],
                  ["N - Name", "Imię i nazwisko lub numer ratownika."],
                  ["A - Assignment & Air", "Wykonywane zadanie oraz pozostałe ciśnienie powietrza SCBA."],
                  ["R - Resources", "Czego potrzebujesz natychmiast (RIT, narzędzia, wsparcie medyczne)."],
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

      {/* Inline Photo Preview Lightbox */}
      {previewPhoto && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/85"
          onClick={() => setPreviewPhoto(null)}
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPreviewPhoto(null)}
              aria-label="Zamknij podgląd"
              className="self-end w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={previewPhoto.dataUrl}
              alt={previewPhoto.caption || previewPhoto.name}
              className="max-w-full max-h-[78dvh] object-contain rounded-2xl border border-white/15"
            />
            <p className="text-xs text-gray-200 text-center">{previewPhoto.caption || previewPhoto.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
