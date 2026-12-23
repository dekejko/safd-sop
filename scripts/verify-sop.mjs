import fs from "node:fs";
import path from "node:path";
import { CATEGORIES, ALL_ARTICLES, VEHICLES_LIST, SCENARIOS_LIST } from "../src/data/sopData.js";
import { PHOTOS_REGISTRY } from "../src/data/photosRegistry.js";
import { SOURCES_REGISTRY } from "../src/data/sourcesRegistry.js";

const expectedCounts = {
  "cat-01": 15,
  "cat-02": 18,
  "cat-03": 20,
  "cat-04": 16,
  "cat-05": 15,
  "cat-06": 16,
  "cat-07": 18,
  "cat-08": 13,
  "cat-09": 19,
  "cat-10": 23,
  "cat-11": 17,
  "cat-12": 16,
  "cat-13": 10,
  "cat-14": 12,
  "cat-15": 30,
  "cat-16": 15,
};

let errors = 0;
let warnings = 0;

function err(msg) {
  console.error(`[ERROR] ${msg}`);
  errors++;
}
function warn(msg) {
  console.warn(`[WARN]  ${msg}`);
  warnings++;
}

console.log("=== SAFD STATION 18 SOP VERIFICATION ===");
console.log(`Categories: ${CATEGORIES.length}, Total articles: ${ALL_ARTICLES.length}`);

// 1. Category counts
for (const [catId, expected] of Object.entries(expectedCounts)) {
  const actual = ALL_ARTICLES.filter((a) => a.categoryId === catId).length;
  if (actual !== expected) err(`Category ${catId}: expected ${expected} articles, got ${actual}`);
  else console.log(`  [OK] ${catId}: ${actual}/${expected}`);
}

// 2. Duplicate IDs
const ids = new Set();
for (const art of ALL_ARTICLES) {
  if (!art.id) err(`Article missing id: ${art.title}`);
  else if (ids.has(art.id)) err(`Duplicate article id: ${art.id}`);
  ids.add(art.id);
}

// 3. Field completeness & integrity
let missingPhotoCount = 0;
let missingSourceCount = 0;
let badRelatedCount = 0;
let sasprLeakCount = 0;
let rpLabelCount = 0;

for (const art of ALL_ARTICLES) {
  const label = `${art.code || "?"} (${art.id})`;
  if (!art.title || art.title.length < 4) err(`${label}: missing/short title`);
  if (!art.summary || art.summary.length < 25) err(`${label}: missing/short summary`);
  if (!Array.isArray(art.basicInfo) || art.basicInfo.length < 1 || art.basicInfo.join(" ").length < 80) err(`${label}: insufficient basicInfo`);
  if (!art.purpose || art.purpose.length < 20) err(`${label}: missing/short purpose`);
  if (!Array.isArray(art.whenToUse) || art.whenToUse.length < 1) err(`${label}: need >=1 whenToUse item`);
  if (!Array.isArray(art.equipment) || art.equipment.length < 1) err(`${label}: need >=1 equipment item`);
  if (!art.flowchart || !Array.isArray(art.flowchart.nodes) || art.flowchart.nodes.length < 4) err(`${label}: flowchart needs >=4 nodes`);
  if (!Array.isArray(art.steps) || art.steps.length < 3) err(`${label}: need >=3 steps`);
  if (!art.safety || !Array.isArray(art.safety.items) || art.safety.items.length < 1) err(`${label}: need safety block with >=1 item`);
  if (!art.rpExample || !art.rpExample.dispatch || !Array.isArray(art.rpExample.narrative) || art.rpExample.narrative.length < 1) err(`${label}: incomplete rpExample`);
  if (!Array.isArray(art.commonMistakes) || art.commonMistakes.length < 1) err(`${label}: need >=1 commonMistake`);

  if (!art.photoId || !PHOTOS_REGISTRY[art.photoId]) {
    missingPhotoCount++;
    warn(`${label}: photoId "${art.photoId}" not found in PHOTOS_REGISTRY`);
  }
  if (!Array.isArray(art.sourceIds) || art.sourceIds.length === 0) {
    missingSourceCount++;
    err(`${label}: missing sourceIds`);
  } else {
    for (const sid of art.sourceIds) {
      if (!SOURCES_REGISTRY[sid]) {
        missingSourceCount++;
        err(`${label}: unknown sourceId "${sid}"`);
      }
    }
  }
  for (const rid of art.relatedIds || []) {
    if (!ids.has(rid)) {
      badRelatedCount++;
      warn(`${label}: relatedId "${rid}" not found`);
    }
  }
  if (art.categoryId === "cat-04" && !art.vehicleMeta) err(`${label}: missing vehicleMeta`);
  if (art.categoryId === "cat-15" && !art.scenarioMeta) err(`${label}: missing scenarioMeta`);
  if (art.categoryId === "cat-10" && !art.emsScope) warn(`${label}: missing emsScope`);
  if (art.standardType === "rp" || art.standardType === "hybrid" || (art.sourceIds || []).includes("safd_rp")) rpLabelCount++;

  // Check unintended SASPR SOP leaks (mentions as cooperating agency are valid)
  if (!["cat-01", "cat-06", "cat-11", "cat-13", "cat-14", "cat-15"].includes(art.categoryId)) {
    const raw = JSON.stringify(art);
    if (/SASPR/i.test(raw)) {
      sasprLeakCount++;
      warn(`${label}: contains SASPR mention outside interagency categories`);
    }
  }
}

// 4. Logo assets
for (const f of ["public/logo.png", "public/favicon.png"]) {
  if (!fs.existsSync(path.resolve(f))) err(`Missing asset: ${f}`);
}

console.log(`Vehicles: ${VEHICLES_LIST.length}, Scenarios: ${SCENARIOS_LIST.length}`);
console.log(`Photos in registry: ${Object.keys(PHOTOS_REGISTRY).length}`);
console.log(`Sources in registry: ${Object.keys(SOURCES_REGISTRY).length}`);
console.log(`Articles with RP distinction: ${rpLabelCount}`);
console.log(`Missing photos: ${missingPhotoCount}, Missing/bad sources: ${missingSourceCount}, Bad relatedIds: ${badRelatedCount}, SASPR leaks: ${sasprLeakCount}`);
console.log(`\nRESULT: ${errors} errors, ${warnings} warnings.`);
if (errors > 0) process.exit(1);
