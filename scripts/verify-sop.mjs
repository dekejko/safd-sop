import fs from "node:fs";
import path from "node:path";
import { SOP_GROUPS, ALL_CHAPTERS, VEHICLES_CATALOG, CALLOUT_SCENARIOS } from "../src/data/sopData.js";
import { PHOTOS_REGISTRY } from "../src/data/photosRegistry.js";
import { SOURCES_REGISTRY } from "../src/data/sourcesRegistry.js";

let errors = 0;
function err(msg) { console.error(`[ERROR] ${msg}`); errors++; }

console.log("=== SAFD STATION 18 SOP VERIFICATION (CONCISE EDITION) ===");
console.log(`Groups: ${SOP_GROUPS.length}, Chapters: ${ALL_CHAPTERS.length}`);
if (SOP_GROUPS.length !== 6) err(`Expected 6 groups, got ${SOP_GROUPS.length}`);
if (ALL_CHAPTERS.length !== 17) err(`Expected 17 chapters, got ${ALL_CHAPTERS.length}`);

const ids = new Set();
const validGroupIds = new Set(SOP_GROUPS.map((g) => g.id));

for (const ch of ALL_CHAPTERS) {
  const lbl = `SOP ${ch.code} (${ch.id})`;
  if (ids.has(ch.id)) err(`Duplicate chapter id: ${ch.id}`);
  ids.add(ch.id);
  if (!validGroupIds.has(ch.groupId)) err(`${lbl}: unknown groupId ${ch.groupId}`);
  if (!ch.title || !ch.summary) err(`${lbl}: missing title/summary`);
  if (ch.heroPhotoId && !PHOTOS_REGISTRY[ch.heroPhotoId]) err(`${lbl}: unknown heroPhotoId ${ch.heroPhotoId}`);
  for (const sid of ch.sourceIds || []) {
    if (!SOURCES_REGISTRY[sid]) err(`${lbl}: unknown sourceId ${sid}`);
  }
  if (!Array.isArray(ch.sections) || ch.sections.length === 0) err(`${lbl}: no sections`);
  for (const sec of ch.sections || []) {
    if (sec.photoId && !PHOTOS_REGISTRY[sec.photoId]) err(`${lbl} [${sec.title}]: unknown photoId ${sec.photoId}`);
    if (sec.type === "cards" || sec.type === "callout_grid" || sec.type === "photo_grid") {
      for (const item of sec.items || []) {
        if (item.photoId && !PHOTOS_REGISTRY[item.photoId]) err(`${lbl} [${item.title || item.label}]: unknown photoId ${item.photoId}`);
      }
    }
    if (sec.type === "steps") {
      for (const st of sec.steps || []) {
        if (st.photoId && !PHOTOS_REGISTRY[st.photoId]) err(`${lbl} [${sec.title}] step "${st.title}": unknown photoId ${st.photoId}`);
      }
    }
  }
}

// Check 0 em/en dashes in src/, scripts/, index.html, manifest.webmanifest
let dashCount = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!/\.(js|jsx|mjs|css|html|webmanifest)$/i.test(entry.name)) continue;
    const raw = fs.readFileSync(full, "utf8");
    const found = (raw.match(/[\u2014\u2013]/g) || []).length;
    if (found > 0) { err(`${full}: still contains ${found} em/en dashes`); dashCount += found; }
  }
}
walk(process.cwd());

for (const f of [
  "public/logo.png",
  "public/favicon.png",
  "public/bg-fire.jpg",
  "public/guides/car-profile-90.jpg",
  "public/guides/car-battery-bay.jpg",
  "public/guides/ev-battery.jpg",
  "public/guides/fire-hose-75.jpg",
  "public/guides/fire-hose-action.jpg",
  "public/guides/aed-real.jpg",
  "public/guides/tourniquet-real.jpg",
  "public/guides/ppe-firefighter.jpg",
  "public/guides/ppe-boots.jpg",
  "public/guides/scba-real.jpg",
  "public/guides/scene-patient-protection.jpg",
  "public/guides/scene-hydraulic-extrication.jpg",
  "public/guides/scene-highway-blocking.jpg",
  "public/guides/scene-rope-rescue.jpg",
  "public/guides/scene-confined-space.jpg",
  "public/guides/scene-car-ev-fire.jpg",
  "public/guides/scene-wildfire-wui.jpg",
  "public/guides/scene-hazmat-spill.jpg",
  "public/guides/scene-gas-detector.jpg",
  "public/guides/scene-ems-unconscious.jpg",
  "public/guides/scene-cpr-aed.jpg",
  "public/guides/scene-elevator-rescue.jpg",
  "public/guides/scene-fire-dispatch.jpg",
  "public/guides/scene-scba-inspection.jpg",
  "public/guides/scene-alarm-turnout.jpg",
  "public/guides/scene-post-incident-report.jpg",
  "public/guides/scene-pass-alarm.jpg",
  "public/guides/scene-gloves-boots-hood.jpg",
  "public/guides/scene-multi-agency.jpg",
  "public/guides/scene-fire-nozzle.jpg",
  "public/guides/scene-engine-pump-panel.jpg",
  "public/guides/scene-flashover-room.jpg",
  "public/guides/scene-forcible-entry.jpg",
  "public/guides/scene-tic-overhaul.jpg",
  "public/guides/scene-wildland-airdrop.jpg",
  "public/gta5/house-aerial-gtav.webp",
  "public/gta5/hydrant-gtav.webp",
  "public/gta5/station-elburro.webp",
  "public/gta5/station-paleto.webp",
  "public/gta5/house-procopio.webp",
  "public/gta5/house-vinewood.webp",
  "public/gta5/highrise-eclipse.webp",
  "public/gta5/warehouse-darnell.webp",
  "public/gta5/ltd-gasoline.webp",
  "public/gta5/mount-chiliad.webp",
  "public/gta5/senora-freeway.webp",
  "public/gta5/firetruck-gtav.webp",
  "public/gta5/station18-exterior.jpg",
  "public/gta5/station18-sign.jpg",
  "public/gta5/station18-workwear.jpg",
  "public/gta5/eq-saw.jpg",
  "public/gta5/eq-stabilizer.jpg",
  "public/gta5/eq-ppv-fan.jpg",
  "public/gta5/eq-water-pump.jpg",
  "public/gta5/eq-spreader.jpg",
  "public/gta5/eq-stretcher.jpg",
  "public/gta5/eq-halligan.jpg",
  "public/gta5/eq-medbag-r1.jpg",
  "public/gta5/eq-helmet-mask.png",
  "public/gta5/eq-turnout-locker.jpg",
  "public/gta5/fleet-ofc.jpg",
  "public/gta5/fleet-battalion.jpg",
  "public/gta5/fleet-engine.jpg",
  "public/gta5/fleet-ladder.jpg",
  "public/gta5/fleet-tanker88.jpg",
  "public/gta5/fleet-rescue1.jpg",
  "public/gta5/fleet-squad8.jpg",
  "public/gta5/fleet-command-post.jpg",
  "public/gta5/fleet-guardian.jpg",
]) {
  if (!fs.existsSync(path.resolve(f))) err(`Missing asset: ${f}`);
}

console.log(`Vehicles catalog: ${VEHICLES_CATALOG.length}, Callout scenarios: ${CALLOUT_SCENARIOS.length}`);
console.log(`Remaining em/en dashes: ${dashCount}`);
console.log(`RESULT: ${errors} errors.`);
if (errors > 0) process.exit(1);
