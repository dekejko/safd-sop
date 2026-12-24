// Automatyczna kompresja i optymalizacja zdjęć po stronie przeglądarki (WebP / JPEG)

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Nie udało się przetworzyć obrazu."));
    reader.readAsDataURL(blob);
  });
}

function canvasToBlobAsync(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

async function decodeImage(file) {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close?.(),
      };
    } catch {
      // Fallback below
    }
  }

  return new Promise((resolve, reject) => {
    const objUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      reject(new Error("Nie udało się odczytać pliku graficznego."));
    };
    img.src = objUrl;
  });
}

/**
 * Resize and compress any image File/Blob to optimized WebP (JPEG fallback).
 * Never upscales smaller images.
 */
export async function compressImageFile(file, options = {}) {
  const maxWidth = options.maxWidth ?? 1400;
  const maxHeight = options.maxHeight ?? 1400;
  const quality = options.quality ?? 0.80;

  const decoded = await decodeImage(file);
  try {
    let targetW = decoded.width;
    let targetH = decoded.height;
    const scale = Math.min(1, maxWidth / targetW, maxHeight / targetH);
    if (scale < 1) {
      targetW = Math.max(1, Math.round(targetW * scale));
      targetH = Math.max(1, Math.round(targetH * scale));
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Brak wsparcia Canvas 2D.");

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(decoded.source, 0, 0, targetW, targetH);

    // Try WebP first, fallback to JPEG
    let blob = await canvasToBlobAsync(canvas, "image/webp", quality);
    let contentType = "image/webp";
    let format = "WebP";

    if (!blob || blob.type !== "image/webp" || blob.size === 0) {
      blob = await canvasToBlobAsync(canvas, "image/jpeg", quality);
      contentType = "image/jpeg";
      format = "JPEG";
    }

    if (!blob) throw new Error("Kompresja zdjęcia nie powiodła się.");

    const originalSize = file.size || blob.size;
    const compressedSize = blob.size;
    const savedPercent = originalSize > 0
      ? Math.max(0, Math.round((1 - compressedSize / originalSize) * 100))
      : 0;

    const dataUrl = await blobToDataUrl(blob);

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name || `zdjecie.${format === "WebP" ? "webp" : "jpg"}`,
      caption: "",
      blob,
      dataUrl,
      width: targetW,
      height: targetH,
      originalSize,
      compressedSize,
      savedPercent,
      format,
      contentType,
    };
  } finally {
    decoded.cleanup();
  }
}
