import { put, list, del } from "@vercel/blob";

const ITEMS_PREFIX = "reports/items/";
const SAFE_ID_RE = /^rep-[a-z0-9-]+$/i;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function cleanText(val, max = 4000) {
  if (typeof val !== "string") return "";
  return val.replace(/[\u2014\u2013]/g, "-").trim().slice(0, max);
}

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

async function notifyDiscordReport(record) {
  const webhookUrl = process.env.DISCORD_REPORTS_WEBHOOK_URL;
  if (!webhookUrl) return false;

  const baseUrl = (process.env.PUBLIC_SITE_URL || "https://safd-sop.vercel.app").replace(/\/+$/, "");
  const reportUrl = `${baseUrl}/#reports/${record.id}`;
  const isMist = record.type === "mist";
  const prefix = isMist ? "Nowy raport medyczny (MIST)" : "Nowy raport ze zdarzenia";
  const title = record.incidentNumber ? `${prefix} - ${record.incidentNumber}` : prefix;
  const summaryLine = record.incidentType || record.category || record.m || "Nowy wpis w systemie raportów SAFD";

  const fields = [];
  if (record.location) fields.push({ name: "Lokalizacja", value: record.location, inline: true });
  if (record.author) fields.push({ name: "Autor", value: record.author, inline: true });
  if (record.units) fields.push({ name: "Jednostki", value: record.units, inline: true });
  if (record.photos?.length > 0) fields.push({ name: "Zdjęcia", value: `${record.photos.length} szt.`, inline: true });

  const embed = {
    title: title.slice(0, 256),
    url: reportUrl,
    color: isMist ? 0xe11d48 : 0xdc2626,
    description: `${cleanText(summaryLine, 220)}\n\n[Otwórz raport na stronie SAFD](${reportUrl})`,
    fields: fields.slice(0, 4),
    footer: { text: "SAFD Station 18 • System Raportów SOP" },
    timestamp: record.createdAt,
  };

  if (record.photos?.[0]?.url && isSafeHttpUrl(record.photos[0].url)) {
    embed.thumbnail = { url: record.photos[0].url };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "SAFD Station 18 - Raporty",
        avatar_url: `${baseUrl}/logo.png`,
        embeds: [embed],
      }),
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) {
      console.error("[api/reports] Discord webhook HTTP", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[api/reports] Discord webhook error:", err);
    return false;
  }
}

export async function GET(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonResponse({ error: "storage_unconfigured" }, 503);
  }

  try {
    const { searchParams } = new URL(request.url);
    const idParam = searchParams.get("id");

    const { blobs } = await list({ prefix: ITEMS_PREFIX, limit: 200 });

    if (idParam) {
      if (!SAFE_ID_RE.test(idParam)) {
        return jsonResponse({ error: "invalid_id" }, 400);
      }
      const match = blobs.find((b) => b.pathname === `${ITEMS_PREFIX}${idParam}.json`);
      if (!match) {
        return jsonResponse({ error: "not_found" }, 404);
      }
      const res = await fetch(match.url, { cache: "no-store" });
      if (!res.ok) return jsonResponse({ error: "read_failed" }, 502);
      const report = await res.json();
      return jsonResponse({ report, storage: "cloud" });
    }

    const items = await Promise.all(
      blobs.map(async (b) => {
        try {
          const res = await fetch(b.url, { cache: "no-store" });
          if (!res.ok) return null;
          return await res.json();
        } catch (err) {
          console.error("[api/reports] fetch blob failed:", b.pathname, err);
          return null;
        }
      })
    );

    const reports = items
      .filter(Boolean)
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

    return jsonResponse({ reports, storage: "cloud" });
  } catch (err) {
    console.error("[api/reports] GET error:", err);
    return jsonResponse({ error: "list_failed" }, 500);
  }
}

export async function POST(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonResponse({ error: "storage_unconfigured" }, 503);
  }

  try {
    const body = await request.json();
    const type = body?.type === "mist" ? "mist" : "incident";
    const rand = Math.random().toString(36).slice(2, 7);
    const id = `rep-${Date.now()}-${rand}`;
    const createdAt = new Date().toISOString();

    const photos = Array.isArray(body?.photos)
      ? body.photos
          .slice(0, 12)
          .filter((p) => p && isSafeHttpUrl(p.url))
          .map((p) => ({
            id: cleanText(p.id || `${Date.now()}`, 64),
            url: p.url,
            caption: cleanText(p.caption, 200),
            width: Number(p.width) || 0,
            height: Number(p.height) || 0,
            originalSize: Number(p.originalSize) || 0,
            compressedSize: Number(p.compressedSize) || 0,
            savedPercent: Number(p.savedPercent) || 0,
            format: cleanText(p.format || "WebP", 16),
          }))
      : [];

    const links = Array.isArray(body?.links)
      ? body.links
          .slice(0, 12)
          .filter((l) => l && isSafeHttpUrl(l.url))
          .map((l) => ({
            id: cleanText(l.id || `${Date.now()}`, 64),
            url: l.url,
            label: cleanText(l.label, 120),
          }))
      : [];

    const agencies = Array.isArray(body?.agencies)
      ? body.agencies.slice(0, 15).map((a) => cleanText(a, 40)).filter(Boolean)
      : [];

    const record = {
      id,
      type,
      createdAt,
      incidentNumber: cleanText(body?.incidentNumber, 64),
      category: cleanText(body?.category, 80),
      incidentType: cleanText(body?.incidentType, 160),
      dateTime: cleanText(body?.dateTime, 64),
      location: cleanText(body?.location, 200),
      ic: cleanText(body?.ic, 120),
      author: cleanText(body?.author, 120),
      units: cleanText(body?.units, 300),
      patients: cleanText(body?.patients, 200),
      equipmentUsed: cleanText(body?.equipmentUsed, 400),
      agencies,
      hazards: cleanText(body?.hazards, 2000),
      actions: cleanText(body?.actions, 4000),
      notes: cleanText(body?.notes, 2000),
      // MIST fields
      m: cleanText(body?.m, 1200),
      i: cleanText(body?.i, 1200),
      s: cleanText(body?.s, 1200),
      t: cleanText(body?.t, 1200),
      sample: cleanText(body?.sample, 1200),
      photos,
      links,
    };

    const pathname = `${ITEMS_PREFIX}${id}.json`;
    await put(pathname, JSON.stringify(record), {
      access: "public",
      contentType: "application/json; charset=utf-8",
      addRandomSuffix: false,
    });

    const discordNotified = await notifyDiscordReport(record);

    return jsonResponse({ report: record, storage: "cloud", discordNotified }, 201);
  } catch (err) {
    console.error("[api/reports] POST error:", err);
    return jsonResponse({ error: "create_failed" }, 500);
  }
}

export async function DELETE(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonResponse({ error: "storage_unconfigured" }, 503);
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id") || "";
    if (!SAFE_ID_RE.test(id)) {
      return jsonResponse({ error: "invalid_id" }, 400);
    }

    const { blobs } = await list({ prefix: ITEMS_PREFIX, limit: 200 });
    const match = blobs.find((b) => b.pathname === `${ITEMS_PREFIX}${id}.json`);
    if (!match) {
      return jsonResponse({ error: "not_found" }, 404);
    }

    const urlsToDelete = [match.url];
    try {
      const res = await fetch(match.url, { cache: "no-store" });
      if (res.ok) {
        const record = await res.json();
        for (const p of record?.photos || []) {
          if (typeof p?.url === "string" && p.url.includes(".blob.vercel-storage.com/reports/media/")) {
            urlsToDelete.push(p.url);
          }
        }
      }
    } catch (err) {
      console.error("[api/reports] read before delete failed:", err);
    }

    await del(urlsToDelete);
    return jsonResponse({ ok: true, id });
  } catch (err) {
    console.error("[api/reports] DELETE error:", err);
    return jsonResponse({ error: "delete_failed" }, 500);
  }
}
