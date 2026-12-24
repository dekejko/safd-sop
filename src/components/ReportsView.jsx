import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  FileText,
  HeartPulse,
  Plus,
  Search,
  RefreshCw,
  ArrowLeft,
  Cloud,
  HardDrive,
  Copy,
  Check,
  Trash2,
  Link as LinkIcon,
  ImagePlus,
  Maximize2,
  MapPin,
  Shield,
  Users,
  Clock,
  Wrench,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import BadgeLogo from "./BadgeLogo";
import { compressImageFile, formatBytes } from "../utils/imageOptimizer";
import { fetchReports, publishReport, deleteReport, buildReportMarkdown } from "../utils/reportsStore";

const INCIDENT_CATEGORIES = [
  "Pożar budynku",
  "Pożar pojazdu",
  "Pożar lasu",
  "Wypadek drogowy",
  "Ratownictwo medyczne",
  "HazMat",
  "Ratownictwo specjalistyczne",
  "Inne",
];
const AGENCY_OPTIONS = ["LSPD", "LSSD", "SAHP", "SASPR", "EMS", "CAL FIRE", "Dispatch"];
const MAX_PHOTOS = 10;

const EMPTY_FORM = {
  type: "incident",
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
  m: "",
  i: "",
  s: "",
  t: "",
  sample: "",
};

function makeCadNumber() {
  const y = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 900) + 100);
  return `SAFD-18-${y}-${seq}`;
}

function formatNow() {
  const now = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${p(now.getDate())}.${p(now.getMonth() + 1)}.${now.getFullYear()} ${p(now.getHours())}:${p(now.getMinutes())}`;
}

function isSafeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export default function ReportsView({ isDark, initialReportId = "", onSelectReportId, onOpenLightbox, onShowToast }) {
  const [reports, setReports] = useState([]);
  const [storageMode, setStorageMode] = useState("cloud");
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState(initialReportId ? "detail" : "list"); // list | detail | create
  const [selectedId, setSelectedId] = useState(initialReportId || "");

  // Filters
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all"); // all | incident | mist
  const [catFilter, setCatFilter] = useState("all");

  // Detail state
  const [copiedKey, setCopiedKey] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Create form state
  const [form, setForm] = useState({ ...EMPTY_FORM, incidentNumber: makeCadNumber(), dateTime: formatNow() });
  const [photos, setPhotos] = useState([]);
  const [links, setLinks] = useState([]);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [compressing, setCompressing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef(null);

  const loadArchive = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await fetchReports();
      setReports(data.reports);
      setStorageMode(data.storage);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    loadArchive();
  }, []);

  useEffect(() => {
    if (initialReportId) {
      setSelectedId(initialReportId);
      setMode("detail");
    }
  }, [initialReportId]);

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedId) || null,
    [reports, selectedId]
  );

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (catFilter !== "all" && r.type === "incident" && r.category !== catFilter) return false;
      if (catFilter !== "all" && r.type === "mist") return false;
      if (!q) return true;
      const hay = `${r.incidentNumber || ""} ${r.category || ""} ${r.incidentType || ""} ${r.location || ""} ${r.ic || ""} ${r.author || ""} ${r.units || ""} ${r.actions || ""} ${r.m || ""} ${r.i || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [reports, search, typeFilter, catFilter]);

  const openDetail = (id) => {
    setSelectedId(id);
    setConfirmDeleteId("");
    setMode("detail");
    onSelectReportId?.(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openList = () => {
    setSelectedId("");
    setConfirmDeleteId("");
    setMode("list");
    onSelectReportId?.("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCreate = (defaultType = "incident") => {
    setForm({ ...EMPTY_FORM, type: defaultType, incidentNumber: makeCadNumber(), dateTime: formatNow() });
    setPhotos([]);
    setLinks([]);
    setLinkUrl("");
    setLinkLabel("");
    setMode("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith("image/"));
    if (!files.length) {
      onShowToast?.("Wybierz pliki graficzne (JPG, PNG, WebP).");
      return;
    }
    const slotsLeft = MAX_PHOTOS - photos.length;
    if (slotsLeft <= 0) {
      onShowToast?.(`Osiągnięto limit ${MAX_PHOTOS} zdjęć na raport.`);
      return;
    }
    const toProcess = files.slice(0, slotsLeft);
    setCompressing(true);
    try {
      const compressed = [];
      let totalOrig = 0;
      let totalNew = 0;
      for (const f of toProcess) {
        const item = await compressImageFile(f, { maxWidth: 1400, maxHeight: 1400, quality: 0.80 });
        totalOrig += item.originalSize;
        totalNew += item.compressedSize;
        compressed.push(item);
      }
      setPhotos((prev) => [...prev, ...compressed]);
      const pct = totalOrig > 0 ? Math.max(0, Math.round((1 - totalNew / totalOrig) * 100)) : 0;
      onShowToast?.(`Zoptymalizowano ${compressed.length} zdj. (${formatBytes(totalOrig)} -> ${formatBytes(totalNew)}, -${pct}%).`);
    } catch (err) {
      console.error("[ReportsView] compress error:", err);
      onShowToast?.("Nie udało się przetworzyć części zdjęć.");
    } finally {
      setCompressing(false);
    }
  };

  const handlePaste = (e) => {
    if (mode !== "create") return;
    const items = Array.from(e.clipboardData?.items || []);
    const imgFiles = items.filter((it) => it.kind === "file" && it.type.startsWith("image/")).map((it) => it.getAsFile()).filter(Boolean);
    if (imgFiles.length > 0) {
      e.preventDefault();
      handleFiles(imgFiles);
    }
  };

  const handleAddLink = () => {
    const trimmed = linkUrl.trim();
    if (!trimmed) return;
    if (!isSafeUrl(trimmed)) {
      onShowToast?.("Podaj poprawny adres URL zaczynający się od https:// lub http://");
      return;
    }
    setLinks((prev) => [...prev, { id: `${Date.now()}`, url: trimmed, label: linkLabel.trim() }]);
    setLinkUrl("");
    setLinkLabel("");
  };

  const toggleAgency = (agency) => {
    setForm((prev) => ({
      ...prev,
      agencies: prev.agencies.includes(agency)
        ? prev.agencies.filter((a) => a !== agency)
        : [...prev.agencies, agency],
    }));
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (form.type === "incident" && !form.location.trim() && !form.actions.trim()) {
      onShowToast?.("Uzupełnij przynajmniej lokalizację lub przebieg działań.");
      return;
    }
    if (form.type === "mist" && !form.m.trim() && !form.i.trim()) {
      onShowToast?.("Uzupełnij przynajmniej mechanizm urazu (M) lub obrażenia (I).");
      return;
    }
    setSubmitting(true);
    try {
      const { report, storage } = await publishReport({ ...form, links }, photos);
      setStorageMode(storage);
      setReports((prev) => [report, ...prev.filter((r) => r.id !== report.id)]);
      setSelectedId(report.id);
      setMode("detail");
      onSelectReportId?.(report.id);
      onShowToast?.(
        storage === "cloud"
          ? "Raport został opublikowany w archiwum SAFD."
          : "Raport zapisany lokalnie na tym urządzeniu."
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("[ReportsView] publish error:", err);
      onShowToast?.("Nie udało się opublikować raportu. Spróbuj ponownie.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await deleteReport(id, storageMode);
      setReports((prev) => prev.filter((r) => r.id !== id));
      onShowToast?.("Raport został usunięty z archiwum.");
      openList();
    } catch (err) {
      console.error("[ReportsView] delete error:", err);
      onShowToast?.("Nie udało się usunąć raportu.");
    } finally {
      setDeleting(false);
      setConfirmDeleteId("");
    }
  };

  const copyText = (key, text, msg) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    onShowToast?.(msg);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const totalSavings = useMemo(() => {
    let orig = 0;
    let comp = 0;
    photos.forEach((p) => { orig += p.originalSize || 0; comp += p.compressedSize || 0; });
    return { orig, comp, pct: orig > 0 ? Math.max(0, Math.round((1 - comp / orig) * 100)) : 0 };
  }, [photos]);

  const inputCls = "safd-glass-input w-full px-3.5 py-2.5 rounded-xl text-sm";

  return (
    <div className="space-y-5 animate-fadeIn" onPaste={handlePaste}>
      {/* HEADER */}
      <div className="safd-glass-card rounded-[24px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-400/30 text-[#e5c158] inline-flex items-center gap-1.5">
              <FileText className="w-3 h-3" /> SAFD • Archiwum Raportów
            </span>
            <span
              className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 border ${
                storageMode === "cloud"
                  ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                  : "bg-amber-500/15 border-amber-400/35 text-amber-300"
              }`}
            >
              {storageMode === "cloud" ? <Cloud className="w-3 h-3" /> : <HardDrive className="w-3 h-3" />}
              {storageMode === "cloud" ? "Chmura SAFD" : "Pamięć lokalna"}
            </span>
          </div>
          <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
            {mode === "create"
              ? "Nowy raport operacyjny"
              : mode === "detail"
              ? selectedReport?.incidentNumber || "Podgląd raportu"
              : `Raporty ze zdarzeń i karty MIST (${reports.length})`}
          </h2>
          <p className="text-xs sm:text-sm opacity-75">
            {mode === "create"
              ? "Zdjęcia są automatycznie zmniejszane i kompresowane do formatu WebP przed zapisem."
              : mode === "detail"
              ? "Oficjalna karta raportu wyświetlana bezpośrednio na stronie SAFD Station 18."
              : "Wszystkie raporty ze zdarzeń i karty MIST prezentowane jako czytelne strony ze zoptymalizowanymi zdjęciami."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {mode !== "list" ? (
            <button
              type="button"
              onClick={openList}
              className="safd-glass-icon-btn px-4 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Archiwum raportów
            </button>
          ) : (
            <button
              type="button"
              onClick={() => loadArchive()}
              disabled={loading}
              aria-label="Odśwież raporty"
              className="safd-glass-icon-btn w-10 h-10 rounded-full flex items-center justify-center cursor-pointer disabled:opacity-50"
              title="Odśwież listę"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          )}
          {mode !== "create" && (
            <button
              type="button"
              onClick={() => openCreate("incident")}
              className="px-4 py-2.5 rounded-full text-xs font-black inline-flex items-center gap-1.5 cursor-pointer bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white border border-[#e5c158]/50 shadow-lg shadow-red-950/50 transition-all"
            >
              <Plus className="w-4 h-4 text-[#fde68a]" /> Nowy raport
            </button>
          )}
        </div>
      </div>

      {/* VIEW 1: ARCHIVE LIST */}
      {mode === "list" && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="safd-glass-panel rounded-2xl p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: `Wszystkie (${reports.length})` },
                { id: "incident", label: `Zdarzenia (${reports.filter((r) => r.type !== "mist").length})` },
                { id: "mist", label: `Karty MIST (${reports.filter((r) => r.type === "mist").length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTypeFilter(t.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    typeFilter === t.id
                      ? "bg-red-700 text-white border border-[#e5c158]/40"
                      : "bg-white/[0.05] opacity-80 hover:opacity-100 border border-white/10"
                  }`}
                >
                  {t.label}
                </button>
              ))}
              {typeFilter !== "mist" && (
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="safd-glass-input px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  <option value="all">Wszystkie kategorie</option>
                  {INCIDENT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              )}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-55" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Szukaj: nr CAD, adres, IC, autor..."
                className="safd-glass-input w-full pl-9 pr-4 py-2 rounded-full text-xs"
              />
            </div>
          </div>

          {/* Archive Cards */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((k) => (
                <div key={k} className="safd-glass-bento rounded-[22px] h-64 animate-pulse opacity-50" />
              ))}
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="safd-glass-card rounded-[24px] p-10 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-red-700/20 border border-red-500/30 flex items-center justify-center">
                <FileText className="w-8 h-8 text-[#e5c158]" />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h3 className={`text-lg font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                  {reports.length === 0 ? "Brak zapisanych raportów" : "Brak raportów dla wybranych filtrów"}
                </h3>
                <p className="text-xs sm:text-sm opacity-70">
                  {reports.length === 0
                    ? "Utwórz pierwszy raport ze zdarzenia lub kartę MIST. Zdjęcia zostaną automatycznie skompresowane i wyświetlone w eleganckiej galerii na stronie."
                    : "Zmień kryteria wyszukiwania lub wyczyść filtry."}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openCreate("incident")}
                  className="px-4 py-2.5 rounded-full text-xs font-black bg-red-700 hover:bg-red-600 text-white border border-[#e5c158]/40 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Dodaj raport ze zdarzenia
                </button>
                <button
                  type="button"
                  onClick={() => openCreate("mist")}
                  className="safd-glass-icon-btn px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <HeartPulse className="w-4 h-4 text-rose-400" /> Dodaj kartę MIST
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReports.map((r) => {
                const isMist = r.type === "mist";
                const cover = r.photos?.[0]?.url || "";
                const excerpt = isMist
                  ? r.i || r.m || "Brak opisu obrażeń."
                  : r.actions || r.hazards || r.notes || "Brak opisu działań.";
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => openDetail(r.id)}
                    className="safd-glass-bento rounded-[22px] overflow-hidden text-left flex flex-col cursor-pointer group"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#2a0d10] via-[#1a0a0d] to-[#0b0708]">
                      {cover ? (
                        <img
                          src={cover}
                          alt={r.photos[0].caption || r.incidentNumber || "Zdjęcie z raportu"}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 opacity-80">
                          {isMist ? (
                            <HeartPulse className="w-9 h-9 text-rose-400" />
                          ) : (
                            <BadgeLogo className="w-14 h-14 opacity-90" />
                          )}
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#e5c158]">
                            {isMist ? "Karta pacjenta MIST" : r.category || "Raport operacyjny"}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-x-0 top-0 p-2.5 flex items-center justify-between gap-2 bg-gradient-to-b from-black/75 to-transparent">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 text-[#e5c158] border border-white/15">
                          {r.incidentNumber || "SAFD-18"}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                            isMist ? "bg-rose-600 text-white" : "bg-red-700 text-white"
                          }`}
                        >
                          {isMist ? "MIST" : r.category || "Zdarzenie"}
                        </span>
                      </div>
                      {r.photos?.length > 0 && (
                        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/80 text-white border border-white/15 inline-flex items-center gap-1">
                          <ImagePlus className="w-3 h-3 text-[#e5c158]" /> {r.photos.length}
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col gap-2">
                      <h3 className={`text-sm font-black leading-snug line-clamp-2 ${isDark ? "text-white group-hover:text-[#e5c158]" : "text-slate-900"}`}>
                        {r.incidentType || r.location || (isMist ? "Karta przekazania pacjenta MIST" : "Interwencja SAFD")}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] opacity-75">
                        {r.location && (
                          <span className="inline-flex items-center gap-1 truncate max-w-full">
                            <MapPin className="w-3 h-3 text-red-400 shrink-0" /> {r.location}
                          </span>
                        )}
                        {r.dateTime && (
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Clock className="w-3 h-3 text-[#e5c158] shrink-0" /> {r.dateTime}
                          </span>
                        )}
                      </div>
                      <p className="text-xs opacity-75 leading-relaxed line-clamp-2 flex-1">{excerpt}</p>
                      <div className={`pt-2 border-t flex items-center justify-between text-[11px] ${isDark ? "border-white/10" : "border-slate-200"}`}>
                        <span className="font-mono text-[#e5c158] truncate">{r.author || r.ic || "SAFD Station 18"}</span>
                        <span className="opacity-65 group-hover:opacity-100 shrink-0 font-semibold">Otwórz →</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: FULL REPORT DETAIL PAGE */}
      {mode === "detail" && (
        selectedReport ? (
          <article className="safd-glass-card rounded-[26px] overflow-hidden max-w-[960px] mx-auto">
            {/* Official Document Header */}
            <div className="p-5 sm:p-7 bg-gradient-to-br from-red-950/85 via-[#180c0f] to-[#0b0708] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <BadgeLogo className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#e5c158]">
                      San Andreas Fire Department • Station 18
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${selectedReport.type === "mist" ? "bg-rose-600 text-white" : "bg-red-700 text-white"}`}>
                      {selectedReport.type === "mist" ? "Karta pacjenta MIST" : selectedReport.category || "Raport ze zdarzenia"}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
                    {selectedReport.incidentType || selectedReport.location || (selectedReport.type === "mist" ? "Karta przekazania pacjenta (MIST)" : "Raport ze zdarzenia")}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-gray-300">
                    <span className="text-[#e5c158] font-bold">CAD: {selectedReport.incidentNumber || "-"}</span>
                    <span>Data: {selectedReport.dateTime || "-"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Toolbar */}
            <div className={`px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${isDark ? "bg-black/30 border-white/10" : "bg-slate-50 border-slate-200"}`}>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText("link", `${window.location.origin}/#reports/${selectedReport.id}`, "Skopiowano link do raportu.")}
                  className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === "link" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <LinkIcon className="w-3.5 h-3.5 text-[#e5c158]" />}
                  Kopiuj link
                </button>
                <button
                  type="button"
                  onClick={() => copyText("md", buildReportMarkdown(selectedReport), "Skopiowano treść raportu (Markdown).")}
                  className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === "md" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-sky-400" />}
                  Kopiuj tekst
                </button>
              </div>
              <div>
                {confirmDeleteId === selectedReport.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={deleting}
                      onClick={() => handleDelete(selectedReport.id)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-red-600 hover:bg-red-500 text-white cursor-pointer disabled:opacity-50"
                    >
                      {deleting ? "Usuwanie..." : "Potwierdź usunięcie"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId("")}
                      className="safd-glass-icon-btn px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Anuluj
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedReport.id)}
                    className="px-3 py-1.5 rounded-full text-xs font-bold text-red-400 hover:bg-red-500/15 border border-red-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Usuń raport
                  </button>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 space-y-6">
              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { icon: MapPin, label: "Lokalizacja", value: selectedReport.location },
                  { icon: Shield, label: "Dowódca (IC)", value: selectedReport.ic },
                  { icon: Users, label: "Sporządzający", value: selectedReport.author },
                  { icon: Clock, label: "Jednostki", value: selectedReport.units },
                  { icon: HeartPulse, label: "Poszkodowani", value: selectedReport.patients || "brak" },
                  { icon: Wrench, label: "Użyty sprzęt / środki", value: selectedReport.equipmentUsed },
                ]
                  .filter((m) => m.value && m.value !== "-")
                  .map((m) => {
                    const Icon = m.icon;
                    return (
                      <div key={m.label} className={`p-3.5 rounded-2xl border ${isDark ? "bg-white/[0.03] border-white/10" : "bg-slate-50 border-slate-200"}`}>
                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#e5c158] flex items-center gap-1.5 mb-1">
                          <Icon className="w-3.5 h-3.5" /> {m.label}
                        </div>
                        <div className="text-sm font-semibold leading-snug">{m.value}</div>
                      </div>
                    );
                  })}
              </div>

              {selectedReport.agencies?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-65 mr-1">Współpracujące służby:</span>
                  {selectedReport.agencies.map((a) => (
                    <span key={a} className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-sky-500/15 border border-sky-400/30 text-sky-300">
                      {a}
                    </span>
                  ))}
                </div>
              )}

              {/* Narrative sections: Incident vs MIST */}
              {selectedReport.type === "mist" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    { k: "M", title: "Mechanizm urazu", val: selectedReport.m, cls: "border-l-red-500" },
                    { k: "I", title: "Urazy i objawy", val: selectedReport.i, cls: "border-l-orange-500" },
                    { k: "S", title: "Parametry i stan", val: selectedReport.s, cls: "border-l-amber-400" },
                    { k: "T", title: "Postępowanie i czas", val: selectedReport.t, cls: "border-l-emerald-500" },
                    { k: "SAMPLE", title: "Wywiad medyczny", val: selectedReport.sample, cls: "border-l-sky-400 md:col-span-2" },
                  ].map((b) => (
                    <div key={b.k} className={`p-4 rounded-2xl border border-l-4 ${b.cls} ${isDark ? "bg-black/30 border-white/10" : "bg-white border-slate-200"}`}>
                      <div className="text-[11px] font-mono font-black uppercase tracking-wider text-[#e5c158] mb-1">
                        {b.k} - {b.title}
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{b.val || "-"}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3.5">
                  {selectedReport.hazards && (
                    <div className={`p-4 rounded-2xl border border-l-4 border-l-amber-400 ${isDark ? "bg-amber-950/20 border-white/10" : "bg-amber-50 border-amber-200"}`}>
                      <h3 className="text-xs font-mono font-black uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Rozpoznane zagrożenia
                      </h3>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedReport.hazards}</p>
                    </div>
                  )}
                  {selectedReport.actions && (
                    <div className={`p-4 rounded-2xl border border-l-4 border-l-red-500 ${isDark ? "bg-black/30 border-white/10" : "bg-white border-slate-200"}`}>
                      <h3 className="text-xs font-mono font-black uppercase tracking-wider text-[#e5c158] mb-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Przebieg podjętych działań
                      </h3>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedReport.actions}</p>
                    </div>
                  )}
                  {selectedReport.notes && (
                    <div className={`p-4 rounded-2xl border ${isDark ? "bg-white/[0.03] border-white/10" : "bg-slate-50 border-slate-200"}`}>
                      <h3 className="text-xs font-mono font-black uppercase tracking-wider opacity-75 mb-1.5">
                        Świadkowie / uwagi końcowe
                      </h3>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedReport.notes}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Photo Gallery */}
              {selectedReport.photos?.length > 0 && (
                <div className={`pt-4 border-t space-y-3 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-[#e5c158] flex items-center gap-1.5">
                    <ImagePlus className="w-4 h-4" /> Galeria zdjęć z miejsca zdarzenia ({selectedReport.photos.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {selectedReport.photos.map((ph, idx) => (
                      <button
                        key={ph.id || idx}
                        type="button"
                        onClick={() => onOpenLightbox?.({ url: ph.url, alt: ph.caption || `Zdjęcie #${idx + 1}`, caption: ph.caption || "" })}
                        className={`group rounded-2xl overflow-hidden border text-left cursor-zoom-in flex flex-col ${isDark ? "bg-black/40 border-white/12" : "bg-white border-slate-200"}`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50">
                          <img src={ph.url} alt={ph.caption || `Zdjęcie #${idx + 1}`} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                          <span className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white opacity-80 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                          {ph.compressedSize > 0 && (
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold bg-black/75 text-emerald-300 border border-white/15">
                              {ph.format || "WebP"} • {formatBytes(ph.compressedSize)}{ph.savedPercent > 0 ? ` • -${ph.savedPercent}%` : ""}
                            </span>
                          )}
                        </div>
                        {ph.caption && (
                          <div className="p-2.5 text-xs font-semibold leading-snug">{ph.caption}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* External Links */}
              {selectedReport.links?.length > 0 && (
                <div className={`pt-4 border-t space-y-2 ${isDark ? "border-white/10" : "border-slate-200"}`}>
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-[#e5c158] flex items-center gap-1.5">
                    <LinkIcon className="w-3.5 h-3.5" /> Załączone odnośniki
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedReport.links.map((l, idx) => (
                      <a
                        key={l.id || idx}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="safd-glass-icon-btn px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 text-sky-300 hover:text-white"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> {l.label || l.url}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        ) : (
          <div className="safd-glass-card rounded-[24px] p-10 text-center space-y-3">
            <h3 className="text-lg font-black">Nie znaleziono raportu</h3>
            <p className="text-xs opacity-70">Raport mógł zostać usunięty lub nie został jeszcze załadowany.</p>
            <button type="button" onClick={openList} className="safd-glass-icon-btn px-4 py-2 rounded-full text-xs font-bold cursor-pointer">
              ← Wróć do archiwum
            </button>
          </div>
        )
      )}

      {/* VIEW 3: IN-PAGE CREATE FORM */}
      {mode === "create" && (
        <form onSubmit={handlePublish} className="safd-glass-card rounded-[26px] p-5 sm:p-7 max-w-[960px] mx-auto space-y-5">
          {/* Type Switch */}
          <div className="safd-glass-segment p-1 rounded-full grid grid-cols-2 max-w-md">
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, type: "incident" }))}
              className={`py-2 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                form.type === "incident" ? "bg-red-700 text-white" : "opacity-75 hover:opacity-100"
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Raport ze zdarzenia
            </button>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, type: "mist" }))}
              className={`py-2 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                form.type === "mist" ? "bg-rose-600 text-white" : "opacity-75 hover:opacity-100"
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5" /> Karta pacjenta (MIST)
            </button>
          </div>

          {/* Core identifiers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <label className="space-y-1 text-xs font-bold block">
              <span className="opacity-80">Numer CAD</span>
              <div className="flex gap-1.5">
                <input value={form.incidentNumber} onChange={(e) => setForm({ ...form, incidentNumber: e.target.value })} className={inputCls} placeholder="SAFD-18-2026-101" />
                <button type="button" onClick={() => setForm({ ...form, incidentNumber: makeCadNumber() })} className="safd-glass-icon-btn px-2.5 rounded-xl shrink-0 cursor-pointer" title="Wygeneruj numer">
                  <Sparkles className="w-4 h-4 text-[#e5c158]" />
                </button>
              </div>
            </label>

            <label className="space-y-1 text-xs font-bold block">
              <span className="opacity-80">Data i godzina</span>
              <div className="flex gap-1.5">
                <input value={form.dateTime} onChange={(e) => setForm({ ...form, dateTime: e.target.value })} className={inputCls} placeholder="24.12.2026 14:30" />
                <button type="button" onClick={() => setForm({ ...form, dateTime: formatNow() })} className="safd-glass-icon-btn px-2.5 rounded-xl shrink-0 cursor-pointer" title="Teraz">
                  <Clock className="w-4 h-4 text-[#e5c158]" />
                </button>
              </div>
            </label>

            <label className="space-y-1 text-xs font-bold block">
              <span className="opacity-80">Lokalizacja</span>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputCls} placeholder="np. Mirror Park / Senora Fwy" />
            </label>
          </div>

          {form.type === "incident" ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                <label className="space-y-1 text-xs font-bold block">
                  <span className="opacity-80">Kategoria</span>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputCls}>
                    {INCIDENT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
                <label className="space-y-1 text-xs font-bold block sm:col-span-2">
                  <span className="opacity-80">Typ interwencji / tytuł raportu</span>
                  <input value={form.incidentType} onChange={(e) => setForm({ ...form, incidentType: e.target.value })} className={inputCls} placeholder="np. Pożar domu jednorodzinnego" />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span className="opacity-80">Dowódca (IC)</span>
                  <input value={form.ic} onChange={(e) => setForm({ ...form, ic: e.target.value })} className={inputCls} placeholder="np. Battalion 15" />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span className="opacity-80">Sporządzający</span>
                  <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className={inputCls} placeholder="Stopień, imię i nazwisko" />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span className="opacity-80">Jednostki</span>
                  <input value={form.units} onChange={(e) => setForm({ ...form, units: e.target.value })} className={inputCls} placeholder="Engine 46, Ladder 7, Rescue 1" />
                </label>
                <label className="space-y-1 text-xs font-bold block">
                  <span className="opacity-80">Poszkodowani</span>
                  <input value={form.patients} onChange={(e) => setForm({ ...form, patients: e.target.value })} className={inputCls} placeholder="np. 1 osoba przekazana EMS" />
                </label>
                <label className="space-y-1 text-xs font-bold block sm:col-span-2">
                  <span className="opacity-80">Użyty sprzęt / środki</span>
                  <input value={form.equipmentUsed} onChange={(e) => setForm({ ...form, equipmentUsed: e.target.value })} className={inputCls} placeholder='np. SCBA, linia 1.75", rozpierak, AED' />
                </label>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold opacity-80 block">Współpracujące służby</span>
                <div className="flex flex-wrap gap-1.5">
                  {AGENCY_OPTIONS.map((ag) => {
                    const active = form.agencies.includes(ag);
                    return (
                      <button
                        key={ag}
                        type="button"
                        onClick={() => toggleAgency(ag)}
                        className={`px-3 py-1 rounded-full text-xs font-mono font-bold cursor-pointer border transition-all ${
                          active ? "bg-sky-600 text-white border-sky-400" : "bg-white/[0.05] opacity-75 border-white/10 hover:opacity-100"
                        }`}
                      >
                        {ag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">Rozpoznane zagrożenia</span>
                <textarea rows={2} value={form.hazards} onChange={(e) => setForm({ ...form, hazards: e.target.value })} className={inputCls} placeholder="np. gęsty dym, butla LPG, ryzyko zawalenia..." />
              </label>
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">Przebieg podjętych działań</span>
                <textarea rows={4} value={form.actions} onChange={(e) => setForm({ ...form, actions: e.target.value })} className={inputCls} placeholder="Opisz krótko kolejność działań, linie gaśnicze, ewakuację i zakończenie akcji..." />
              </label>
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">Świadkowie / uwagi końcowe</span>
                <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={inputCls} placeholder="Dodatkowe ustalenia, przekazanie miejsca zdarzenia..." />
              </label>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">M - Mechanizm urazu</span>
                <textarea rows={2} value={form.m} onChange={(e) => setForm({ ...form, m: e.target.value })} className={inputCls} placeholder="Co się stało?" />
              </label>
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">I - Urazy i objawy</span>
                <textarea rows={2} value={form.i} onChange={(e) => setForm({ ...form, i: e.target.value })} className={inputCls} placeholder="Widoczne obrażenia i dolegliwości" />
              </label>
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">S - Parametry i stan</span>
                <textarea rows={2} value={form.s} onChange={(e) => setForm({ ...form, s: e.target.value })} className={inputCls} placeholder="Przytomność, oddech, tętno, zmiany" />
              </label>
              <label className="space-y-1 text-xs font-bold block">
                <span className="opacity-80">T - Postępowanie i czas</span>
                <textarea rows={2} value={form.t} onChange={(e) => setForm({ ...form, t: e.target.value })} className={inputCls} placeholder="Tlen, staza, AED, leki i godziny" />
              </label>
              <label className="space-y-1 text-xs font-bold block md:col-span-2">
                <span className="opacity-80">SAMPLE (alergie, leki, wywiad)</span>
                <textarea rows={2} value={form.sample} onChange={(e) => setForm({ ...form, sample: e.target.value })} className={inputCls} placeholder="Dodatkowy wywiad od pacjenta lub świadków" />
              </label>
              <label className="space-y-1 text-xs font-bold block md:col-span-2">
                <span className="opacity-80">Sporządzający ratownik</span>
                <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className={inputCls} placeholder="Stopień, imię i nazwisko" />
              </label>
            </div>
          )}

          {/* AUTO-COMPRESSING PHOTO DROPZONE */}
          <div className={`pt-4 border-t space-y-3.5 ${isDark ? "border-white/10" : "border-slate-200"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold text-[#e5c158] uppercase tracking-wider flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4" /> Zdjęcia (automatyczna kompresja WebP) • {photos.length}/{MAX_PHOTOS}
              </span>
              {totalSavings.orig > 0 && (
                <span className="text-[10.5px] font-mono font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                  Oszczędzono: {formatBytes(totalSavings.orig)} → {formatBytes(totalSavings.comp)} (-{totalSavings.pct}%)
                </span>
              )}
            </div>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); if (e.dataTransfer?.files?.length) handleFiles(e.dataTransfer.files); }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInputRef.current?.click(); } }}
              className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
                dragging
                  ? "border-[#e5c158] bg-[#e5c158]/10"
                  : "border-white/20 hover:border-[#e5c158]/60 bg-black/20"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => { if (e.target.files?.length) handleFiles(e.target.files); e.target.value = ""; }}
              />
              <ImagePlus className="w-7 h-7 mx-auto text-[#e5c158] mb-1.5" />
              <div className="text-sm font-bold">
                {compressing ? "Kompresowanie i optymalizacja zdjęć..." : "Kliknij, przeciągnij lub wklej zdjęcia (Ctrl+V)"}
              </div>
              <div className="text-[11px] opacity-65 mt-0.5">
                Każde zdjęcie zostanie automatycznie przeskalowane (maks. 1400 px) i skompresowane do lekkiego WebP.
              </div>
            </div>

            {photos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {photos.map((ph) => (
                  <div key={ph.id} className={`rounded-2xl overflow-hidden border flex flex-col ${isDark ? "bg-black/40 border-white/12" : "bg-white border-slate-200"}`}>
                    <div className="relative aspect-[16/10] bg-black/60">
                      <img src={ph.dataUrl} alt={ph.caption || ph.name} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setPhotos((prev) => prev.filter((x) => x.id !== ph.id))}
                        aria-label="Usuń zdjęcie"
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600/90 hover:bg-red-500 text-white cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-bold bg-black/80 text-emerald-300 border border-white/15">
                        {formatBytes(ph.originalSize)} → {formatBytes(ph.compressedSize)} (-{ph.savedPercent}%)
                      </span>
                    </div>
                    <div className="p-2">
                      <input
                        value={ph.caption}
                        onChange={(e) => setPhotos((prev) => prev.map((x) => (x.id === ph.id ? { ...x, caption: e.target.value } : x)))}
                        placeholder="Podpis zdjęcia (opcjonalnie)"
                        className="safd-glass-input w-full px-2.5 py-1.5 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Optional external links */}
            <div className="pt-2 space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider opacity-70 block">
                Dodatkowe linki (opcjonalnie)
              </span>
              <div className="flex flex-col sm:flex-row gap-2">
                <input value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="https://..." className={inputCls} />
                <input value={linkLabel} onChange={(e) => setLinkLabel(e.target.value)} placeholder="Opis linku" className={inputCls} />
                <button type="button" onClick={handleAddLink} className="safd-glass-icon-btn px-4 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer">
                  Dodaj link
                </button>
              </div>
              {links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {links.map((l) => (
                    <span key={l.id} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white/[0.06] border border-white/10">
                      <LinkIcon className="w-3 h-3 text-sky-400" /> {l.label || l.url}
                      <button type="button" onClick={() => setLinks((prev) => prev.filter((x) => x.id !== l.id))} className="text-red-400 hover:text-red-300 cursor-pointer">×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-3 flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10">
            <button type="button" onClick={openList} className="safd-glass-icon-btn px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer">
              Anuluj
            </button>
            <button
              type="submit"
              disabled={submitting || compressing}
              className="px-6 py-2.5 rounded-full text-sm font-black bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white border border-[#e5c158]/50 shadow-lg shadow-red-950/50 cursor-pointer disabled:opacity-50 inline-flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#fde68a]" />
              {submitting ? "Publikowanie raportu..." : "Opublikuj raport na stronie"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
