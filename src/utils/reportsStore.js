// Wspólny magazyn raportów SAFD: Vercel Blob (/api/reports) z automatycznym fallbackiem do localStorage

const LOCAL_KEY = "safd_reports_archive_v1";

function readLocalReports() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed)
      ? parsed.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      : [];
  } catch {
    return [];
  }
}

function writeLocalReports(items) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items.slice(0, 60)));
  } catch {
    // Ignore quota errors cleanly
  }
}

export async function fetchReports() {
  try {
    const res = await fetch("/api/reports", { cache: "no-store" });
    if (res.status === 503) {
      return { reports: readLocalReports(), storage: "local" };
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { reports: Array.isArray(data.reports) ? data.reports : [], storage: "cloud" };
  } catch {
    return { reports: readLocalReports(), storage: "local" };
  }
}

async function uploadPhotoBlob(photo) {
  const res = await fetch("/api/upload-photo", {
    method: "POST",
    headers: { "Content-Type": photo.contentType || "image/webp" },
    body: photo.blob,
  });
  if (res.status === 503) {
    const err = new Error("storage_unconfigured");
    err.code = "storage_unconfigured";
    throw err;
  }
  if (!res.ok) throw new Error(`Błąd wysyłki zdjęcia (HTTP ${res.status})`);
  const data = await res.json();
  return {
    id: photo.id,
    url: data.url,
    caption: photo.caption || "",
    width: photo.width || 0,
    height: photo.height || 0,
    originalSize: photo.originalSize || 0,
    compressedSize: data.size || photo.compressedSize || 0,
    savedPercent: photo.savedPercent || 0,
    format: photo.format || "WebP",
  };
}

export async function publishReport(payload, localPhotos = []) {
  try {
    const uploadedPhotos = localPhotos.length
      ? await Promise.all(localPhotos.map((p) => (p.blob ? uploadPhotoBlob(p) : p)))
      : [];

    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        photos: uploadedPhotos,
      }),
    });

    if (res.status === 503) {
      throw Object.assign(new Error("storage_unconfigured"), { code: "storage_unconfigured" });
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { report: data.report, storage: "cloud" };
  } catch (err) {
    if (err?.code === "storage_unconfigured" || err instanceof TypeError) {
      const id = `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const localRecord = {
        ...payload,
        id,
        createdAt: new Date().toISOString(),
        photos: localPhotos.map((p) => ({
          id: p.id,
          url: p.dataUrl || p.url,
          caption: p.caption || "",
          width: p.width || 0,
          height: p.height || 0,
          originalSize: p.originalSize || 0,
          compressedSize: p.compressedSize || 0,
          savedPercent: p.savedPercent || 0,
          format: p.format || "WebP",
        })),
      };
      const existing = readLocalReports();
      writeLocalReports([localRecord, ...existing]);
      return { report: localRecord, storage: "local" };
    }
    throw err;
  }
}

export async function deleteReport(id, storageMode = "cloud") {
  if (storageMode === "cloud") {
    const res = await fetch(`/api/reports?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) return { ok: true, storage: "cloud" };
    if (res.status !== 503) throw new Error(`HTTP ${res.status}`);
  }
  const existing = readLocalReports();
  writeLocalReports(existing.filter((r) => r.id !== id));
  return { ok: true, storage: "local" };
}

export function buildReportMarkdown(report) {
  if (!report) return "";
  const isMist = report.type === "mist";
  const lines = isMist
    ? [
        "**KARTA PRZEKAZANIA PACJENTA (MIST) - SAFD STATION 18**",
        `• Numer CAD: ${report.incidentNumber || "-"}`,
        `• Data i godzina: ${report.dateTime || "-"}`,
        `• Lokalizacja: ${report.location || "-"}`,
        `• M (Mechanizm urazu): ${report.m || "-"}`,
        `• I (Urazy i objawy): ${report.i || "-"}`,
        `• S (Parametry i stan): ${report.s || "-"}`,
        `• T (Postępowanie i czas): ${report.t || "-"}`,
        `• SAMPLE (wywiad): ${report.sample || "-"}`,
      ]
    : [
        "**RAPORT ZE ZDARZENIA - SAFD STATION 18**",
        `• Numer CAD: ${report.incidentNumber || "-"}`,
        `• Kategoria: ${report.category || "-"}`,
        `• Typ interwencji: ${report.incidentType || "-"}`,
        `• Data i godzina: ${report.dateTime || "-"}`,
        `• Lokalizacja: ${report.location || "-"}`,
        `• Dowódca (IC): ${report.ic || "-"}`,
        `• Sporządzający: ${report.author || "-"}`,
        `• Zadysponowane jednostki: ${report.units || "-"}`,
        `• Współpracujące służby: ${report.agencies?.length ? report.agencies.join(", ") : "-"}`,
        `• Poszkodowani: ${report.patients || "brak"}`,
        `• Użyty sprzęt / środki: ${report.equipmentUsed || "-"}`,
        `• Rozpoznane zagrożenia: ${report.hazards || "-"}`,
        `• Podjęte działania: ${report.actions || "-"}`,
        `• Uwagi końcowe: ${report.notes || "-"}`,
      ];

  if (report.photos?.length) {
    lines.push("", `**Dokumentacja zdjęciowa (${report.photos.length}):**`);
    report.photos.forEach((p, idx) => {
      lines.push(`• #${idx + 1}: ${p.caption || "Zdjęcie z miejsca zdarzenia"}${/^https?:\/\//.test(p.url || "") ? ` - ${p.url}` : ""}`);
    });
  }
  if (report.links?.length) {
    lines.push("", `**Załączone linki (${report.links.length}):**`);
    report.links.forEach((l) => lines.push(`• ${l.label ? `${l.label}: ` : ""}${l.url}`));
  }
  lines.push("", `*(San Andreas Fire Department • Station 18 • Podgląd: ${window.location.origin}/#reports/${report.id})*`);
  return lines.join("\n");
}
