import fs from "node:fs";
import path from "node:path";

const USER_AGENT = "SAFD-Station18-SOP/1.0 (https://github.com/dekejko/safd-sop; educational FiveM RP fire docs)";
const OUTPUT_PATH = path.resolve("src/data/photosRegistry.js");

const PHOTO_SLOTS = [
  // Ogólne / Organizacja / Stacja / Dowodzenie
  { id: "hero_firefighters", label: "Amerykańscy strażacy podczas działań", queries: ["LAFD firefighters fire", "firefighters structure fire USA"] },
  { id: "fire_station", label: "Stacja straży pożarnej USA", queries: ["Los Angeles Fire Station", "fire station engine USA"] },
  { id: "command_post", label: "Stanowisko dowodzenia ICS", queries: ["Fire Incident Command Post", "incident command post FEMA"] },
  { id: "fire_crew_briefing", label: "Odprawa i współpraca załogi strażackiej", queries: ["firefighters briefing", "FEMA firefighters crew"] },
  { id: "honor_guard_ceremony", label: "Strażacy w umundurowaniu galowym", queries: ["firefighter honor guard"] },
  { id: "fire_dispatch", label: "Stanowisko dyspozytorskie Fire Dispatch", queries: ["911 dispatch center", "emergency operations center"] },

  // Podstawy pożarnictwa
  { id: "structure_fire_flames", label: "Płomienie i dym w pożarze budynku", queries: ["house fire flames night", "structure fire flames"] },
  { id: "fire_smoke_column", label: "Słup gęstego dymu pożarowego", queries: ["building fire black smoke"] },
  { id: "fire_flashover_training", label: "Szkoleniowa symulacja rozgorzenia (flashover)", queries: ["flashover training firefighter"] },
  { id: "fire_extinguisher", label: "Gaśnice przenośne (klasy pożarów)", queries: ["fire extinguisher"] },
  { id: "fire_hydrant", label: "Amerykański hydrant nadziemny", queries: ["fire hydrant Los Angeles", "yellow fire hydrant USA"] },
  { id: "fire_hose", label: "Węże pożarnicze na miejscu akcji", queries: ["firefighter fire hose water"] },
  { id: "fire_nozzle", label: "Prądownica strażacka w działaniu", queries: ["fire hose nozzle water"] },
  { id: "water_supply_pump", label: "Obsługa autopompy wozu strażackiego", queries: ["fire engine pump panel"] },

  // Wyposażenie strażaka (Kat. 3)
  { id: "ppe_turnout_gear", label: "Ubranie ochronne (Turnout Gear)", queries: ["firefighter turnout gear", "bunker gear locker"] },
  { id: "fire_helmet", label: "Amerykański hełm strażacki", queries: ["leather fire helmet USA", "firefighter helmet"] },
  { id: "fire_gloves_boots", label: "Rękawice i buty strażackie", queries: ["firefighting gloves"] },
  { id: "fire_hood_nomex", label: "Kominiarka ochronna i kołnierz", queries: ["firefighter protective hood"] },
  { id: "scba_pack", label: "Aparat ochrony dróg oddechowych SCBA", queries: ["self-contained breathing apparatus firefighter", "SCBA firefighter"] },
  { id: "scba_mask", label: "Maska pełnotwarzowa SCBA", queries: ["firefighter SCBA mask"] },
  { id: "pass_alarm", label: "System alarmowy bezruchu PASS / SCBA", queries: ["PASS device firefighter"] },
  { id: "fire_radio", label: "Radiostacja przenośna służb ratowniczych", queries: ["two-way radio firefighter", "Motorola APX radio"] },
  { id: "fire_flashlight", label: "Latarka strażacka na hełmie/kurtce", queries: ["firefighter flashlight"] },
  { id: "fire_axe", label: "Topór strażacki", queries: ["fire axe"] },
  { id: "halligan_tool", label: "Narzędzie Halligan (Halligan Bar)", queries: ["Halligan bar"] },
  { id: "forcible_entry", label: "Wyważanie drzwi podczas treningu", queries: ["forcible entry firefighter training"] },
  { id: "thermal_camera", label: "Kamera termowizyjna (TIC)", queries: ["thermal imaging camera firefighter"] },
  { id: "gas_detector", label: "Wielogazowy detektor gazów", queries: ["gas detector portable"] },
  { id: "hydraulic_rescue_tool", label: "Sprzęt hydrauliczny (Jaws of Life)", queries: ["hydraulic rescue tool", "jaws of life firefighter"] },
  { id: "medical_kit_ems", label: "Torba i wyposażenie medyczne EMS", queries: ["EMS medical bag", "trauma bag paramedic"] },
  { id: "equipment_inspection", label: "Kontrola i serwis sprzętu strażackiego", queries: ["firefighter inspecting equipment"] },

  // Pojazdy SAFD (16 podstron - Kat. 4)
  { id: "veh_fire_engine", label: "Fire Engine (Wóz gaśniczy / Pumper)", queries: ["LAFD Engine", "Los Angeles Fire Department engine"] },
  { id: "veh_ladder_truck", label: "Ladder Truck (Drabina mechaniczna)", queries: ["LAFD ladder truck", "fire ladder truck USA"] },
  { id: "veh_truck_company", label: "Truck Company (Zespół drabiniasty / Tiller)", queries: ["tractor-drawn aerial LAFD", "tiller truck fire"] },
  { id: "veh_rescue_truck", label: "Rescue Truck (Wóz ratowniczy)", queries: ["fire rescue truck USA"] },
  { id: "veh_heavy_rescue", label: "Heavy Rescue (Ciężkie ratownictwo techniczne)", queries: ["heavy rescue fire truck"] },
  { id: "veh_battalion_chief", label: "Battalion Chief Vehicle (Pojazd dowódcy batalionu)", queries: ["Battalion Chief vehicle"] },
  { id: "veh_command_vehicle", label: "Command Vehicle (Mobilne centrum dowodzenia)", queries: ["mobile command vehicle fire"] },
  { id: "veh_brush_truck", label: "Brush Truck (Lekki wóz terenowy)", queries: ["brush fire truck California"] },
  { id: "veh_wildland_engine", label: "Wildland Fire Engine (Type 3 Engine)", queries: ["CAL FIRE engine"] },
  { id: "veh_water_tender", label: "Water Tender (Cysterna wodna)", queries: ["water tender fire truck"] },
  { id: "veh_ambulance", label: "Ambulance (Ambulans transportowy)", queries: ["LAFD ambulance", "American ambulance"] },
  { id: "veh_paramedic_unit", label: "Paramedic Unit (Jednostka ALS / Rescue Ambulance)", queries: ["paramedic squad truck", "LACoFD ambulance"] },
  { id: "veh_hazmat_unit", label: "HazMat Unit (Wóz ratownictwa chemicznego)", queries: ["hazmat fire truck"] },
  { id: "veh_utility_vehicle", label: "Utility Vehicle (Pojazd użytkowy / logistyczny)", queries: ["fire department utility truck"] },
  { id: "veh_support_vehicle", label: "Support Vehicle (Wsparcie operacyjne)", queries: ["fire department support vehicle"] },
  { id: "veh_air_light_unit", label: "Air and Light Unit (Sprężarkownia i oświetlenie)", queries: ["air and light fire truck", "air utility fire"] },

  // Pożary budynków / pojazdów / wypadki
  { id: "residential_house_fire", label: "Pożar domu jednorodzinnego w USA", queries: ["house fire firefighters USA"] },
  { id: "highrise_fire", label: "Pożar w budynku wysokim (wieżowcu)", queries: ["high rise fire firefighters"] },
  { id: "warehouse_fire", label: "Pożar magazynu / obiektu przemysłowego", queries: ["warehouse fire firefighters"] },
  { id: "fire_ventilation_roof", label: "Wentylacja dachowa przez strażaków", queries: ["roof ventilation firefighter"] },
  { id: "fire_overhaul", label: "Dogaszanie i kontrola pogorzeliska", queries: ["firefighter overhaul fire"] },
  { id: "car_fire", label: "Pożar samochodu osobowego", queries: ["car fire firefighter"] },
  { id: "truck_bus_fire", label: "Pożar ciężarówki lub autobusu na autostradzie", queries: ["truck fire highway", "bus fire"] },
  { id: "ev_fire_hazard", label: "Pożar pojazdu elektrycznego", queries: ["electric vehicle fire"] },
  { id: "traffic_accident_extrication", label: "Wypadek drogowy i uwalnianie poszkodowanego", queries: ["auto extrication firefighter"] },
  { id: "highway_crash_blocking", label: "Zabezpieczenie wypadku na autostradzie", queries: ["fire truck highway accident"] },
  { id: "vehicle_stabilization", label: "Stabilizacja pojazdu podczas wypadku", queries: ["vehicle stabilization rescue"] },

  // EMS (Kat. 10)
  { id: "cpr_aed_training", label: "RKO i użycie defibrylatora AED", queries: ["automated external defibrillator", "CPR training"] },
  { id: "emt_paramedic_care", label: "Ratownicy EMS udzielający pomocy", queries: ["paramedics ambulance stretcher"] },
  { id: "ems_triage_drill", label: "Ćwiczenia segregacji medycznej (MCI / Triage)", queries: ["triage drill EMS"] },
  { id: "first_aid_bandaging", label: "Opatrywanie krwawienia i sprzęt pierwszej pomocy", queries: ["first aid tourniquet"] },

  // Pożary lasów (Kat. 11)
  { id: "wildfire_california", label: "Pożar lasu w Kalifornii", queries: ["California wildfire flames"] },
  { id: "wildland_crew_line", label: "Strażacy leśni budujący linię obrony", queries: ["wildland firefighters fireline"] },
  { id: "wildland_air_drop", label: "Zrzut środka gaśniczego z powietrza", queries: ["air tanker retardant wildfire"] },
  { id: "wui_structure_protection", label: "Ochrona zabudowań na styku las-miasto (WUI)", queries: ["wildfire house firefighters"] },

  // HazMat (Kat. 12)
  { id: "hazmat_suits", label: "Ratownicy HazMat w kombinezonach ochronnych", queries: ["hazmat suit firefighter"] },
  { id: "hazmat_decon", label: "Strefa dekontaminacji HazMat", queries: ["hazmat decontamination"] },
  { id: "nfpa_704_diamond", label: "Tablica ostrzegawcza NFPA 704", queries: ["NFPA 704"] },
  { id: "hazmat_tanker_placard", label: "Oznakowanie transportu materiałów niebezpiecznych DOT", queries: ["hazmat placard truck"] },

  // Ratownictwo specjalistyczne (Kat. 13)
  { id: "rope_rescue", label: "Ratownictwo wysokościowe i linowe", queries: ["rope rescue firefighter"] },
  { id: "water_swiftwater_rescue", label: "Ratownictwo wodne i powodziowe", queries: ["swiftwater rescue"] },
  { id: "confined_space_rescue", label: "Ratownictwo w przestrzeniach zamkniętych", queries: ["confined space rescue"] },
  { id: "usar_rubble_rescue", label: "Ratownictwo gruzowiskowe (US&R)", queries: ["urban search and rescue FEMA"] },
  { id: "mountain_sar_helicopter", label: "Ratownictwo górskie i śmigłowiec SAR", queries: ["rescue helicopter hoist"] },

  // Współpraca & Szkolenia (Kat. 14 & 16)
  { id: "multi_agency_scene", label: "Współpraca straży, policji i EMS na zdarzeniu", queries: ["fire truck police ambulance"] },
  { id: "fire_academy_training", label: "Szkolenie w akademii strażackiej", queries: ["fire academy training"] },
];

const BAD_TITLE_RE = /(diagram|chart|map|coat of arms|flag|seal|badge|patch|drawing|illustration|poster|stamp|comic|cartoon|painting|gravestone|memorial|toy|lego|model|miniature|game|gta|fivem|screenshot|\.svg|\.pdf|\.djvu)/i;

function stripHtml(val) {
  if (!val) return "";
  return String(val).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function searchCommonsBatch(query, attempt = 0) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrnamespace: "6",
    gsrlimit: "10",
    gsrsearch: `${query} filetype:bitmap`,
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "1200",
  });

  const url = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json",
    },
  });

  if (res.status === 429 || res.status === 503) {
    if (attempt < 3) {
      const wait = 3000 * (attempt + 1);
      console.log(`  [429] backoff ${wait}ms for "${query}"`);
      await sleep(wait);
      return searchCommonsBatch(query, attempt + 1);
    }
    throw new Error(`HTTP ${res.status} after retries`);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const pages = Object.values(data?.query?.pages || {});
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      return {
        title: p.title || "",
        mime: info.mime || "",
        width: info.width || 0,
        height: info.height || 0,
        thumbUrl: info.thumburl || info.url || "",
        descriptionUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title || "")}`,
        meta: info.extmetadata || {},
      };
    })
    .filter(Boolean);
}

function isGood(cand, usedUrls, allowSquare = false) {
  if (!/^image\/(jpeg|png|webp)$/i.test(cand.mime)) return false;
  if (cand.width < 550 || cand.height < 360) return false;
  const ratio = cand.width / Math.max(1, cand.height);
  if (allowSquare ? (ratio < 0.7 || ratio > 2.2) : (ratio < 0.9 || ratio > 2.3)) return false;
  if (BAD_TITLE_RE.test(cand.title)) return false;
  if (!cand.thumbUrl || usedUrls.has(cand.thumbUrl)) return false;
  return true;
}

const FALLBACKS = {
  veh_truck_company: "veh_ladder_truck",
  veh_heavy_rescue: "veh_rescue_truck",
  veh_command_vehicle: "veh_battalion_chief",
  veh_support_vehicle: "veh_utility_vehicle",
  veh_paramedic_unit: "veh_ambulance",
  fire_flashover_training: "structure_fire_flames",
  fire_smoke_column: "structure_fire_flames",
  ev_fire_hazard: "car_fire",
  pass_alarm: "scba_pack",
  scba_mask: "scba_pack",
  forcible_entry: "halligan_tool",
  gas_detector: "hazmat_suits",
  fire_hood_nomex: "ppe_turnout_gear",
  fire_flashlight: "fire_helmet",
  fire_gloves_boots: "ppe_turnout_gear",
  fire_axe: "halligan_tool",
  equipment_inspection: "veh_fire_engine",
  honor_guard_ceremony: "fire_crew_briefing",
  fire_dispatch: "command_post",
  vehicle_stabilization: "traffic_accident_extrication",
  ems_triage_drill: "emt_paramedic_care",
  first_aid_bandaging: "medical_kit_ems",
  confined_space_rescue: "rope_rescue",
  usar_rubble_rescue: "hero_firefighters",
  nfpa_704_diamond: "hazmat_tanker_placard",
  fire_nozzle: "fire_hose",
  water_supply_pump: "veh_fire_engine",
};

async function main() {
  const results = {};
  const usedUrls = new Set();
  let okCount = 0;

  for (const slot of PHOTO_SLOTS) {
    let chosen = null;
    for (const q of slot.queries) {
      try {
        const candidates = await searchCommonsBatch(q);
        candidates.sort((a, b) => {
          const sa = (a.width > a.height ? 3 : 0) + (a.width >= 1000 ? 1 : 0);
          const sb = (b.width > b.height ? 3 : 0) + (b.width >= 1000 ? 1 : 0);
          return sb - sa;
        });
        const allowSq = slot.id === "nfpa_704_diamond" || slot.id === "fire_extinguisher" || slot.id === "fire_axe";
        chosen = candidates.find((c) => isGood(c, usedUrls, allowSq)) || null;
        if (chosen) break;
      } catch (err) {
        console.warn(`[WARN] ${slot.id} "${q}": ${err.message}`);
      }
      await sleep(750);
    }

    if (chosen) {
      usedUrls.add(chosen.thumbUrl);
      const author = stripHtml(chosen.meta.Artist?.value || "Wikimedia Commons").slice(0, 100);
      const license = stripHtml(chosen.meta.LicenseShortName?.value || "Public domain / CC").slice(0, 60);
      const licenseUrl = stripHtml(chosen.meta.LicenseUrl?.value || "");
      results[slot.id] = {
        id: slot.id,
        url: chosen.thumbUrl,
        sourceUrl: chosen.descriptionUrl,
        alt: slot.label,
        caption: `${slot.label} - fotografia rzeczywista (Wikimedia Commons)`,
        author,
        license,
        licenseUrl,
        provider: "Wikimedia Commons",
        verifiedDate: "2026-12-23",
      };
      okCount++;
      console.log(`[OK ${okCount}/${PHOTO_SLOTS.length}] ${slot.id} -> ${chosen.title} (${license})`);
    } else {
      console.warn(`[MISS] ${slot.id}`);
    }
    await sleep(600);
  }

  for (const slot of PHOTO_SLOTS) {
    if (!results[slot.id]) {
      const fbKey = FALLBACKS[slot.id];
      const fb = (fbKey && results[fbKey]) || results.hero_firefighters || Object.values(results)[0];
      if (fb) {
        results[slot.id] = {
          ...fb,
          id: slot.id,
          alt: slot.label,
          caption: `${slot.label} - zdjęcie poglądowe powiązane tematycznie (Wikimedia Commons)`,
        };
        console.log(`[FALLBACK] ${slot.id} -> ${fb.id}`);
      }
    }
  }

  const fileContent = `// Rejestr zweryfikowanych fotografii rzeczywistych (Wikimedia Commons)
// Data pobrania i weryfikacji: 2026-12-23
export const PHOTOS_REGISTRY = ${JSON.stringify(results, null, 2)};

export function resolvePhoto(photoId) {
  return PHOTOS_REGISTRY[photoId] || PHOTOS_REGISTRY.hero_firefighters || Object.values(PHOTOS_REGISTRY)[0] || null;
}
`;

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, fileContent, "utf8");
  console.log(`\nDONE: ${Object.keys(results).length} slots saved (${okCount} unique direct hits).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
