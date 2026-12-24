import { put } from "@vercel/blob";

const ALLOWED_TYPES = new Map([
  ["image/webp", "webp"],
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
]);
const MAX_BYTES = 2.5 * 1024 * 1024; // 2.5 MB (after client-side compression)

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonResponse({ error: "storage_unconfigured" }, 503);
  }

  try {
    const rawType = (request.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    const ext = ALLOWED_TYPES.get(rawType);
    if (!ext) {
      return jsonResponse({ error: "unsupported_media_type" }, 415);
    }

    const buffer = await request.arrayBuffer();
    if (!buffer || buffer.byteLength === 0) {
      return jsonResponse({ error: "empty_body" }, 400);
    }
    if (buffer.byteLength > MAX_BYTES) {
      return jsonResponse({ error: "file_too_large" }, 413);
    }

    const rand = Math.random().toString(36).slice(2, 8);
    const pathname = `reports/media/${Date.now()}-${rand}.${ext}`;
    const blob = await put(pathname, buffer, {
      access: "public",
      contentType: rawType,
      addRandomSuffix: false,
    });

    return jsonResponse({
      url: blob.url,
      pathname: blob.pathname,
      size: buffer.byteLength,
      contentType: rawType,
    }, 201);
  } catch (err) {
    console.error("[api/upload-photo] error:", err);
    return jsonResponse({ error: "upload_failed" }, 500);
  }
}
