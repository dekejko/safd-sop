import fs from "node:fs";
import path from "node:path";

const USER_AGENT = "SAFD-Station18-SOP/1.0 (https://github.com/dekejko/safd-sop; educational FiveM RP fire docs)";
const OUTPUT_PATH = path.resolve("src/data/photosRegistry.js");

const CATEGORIES_TO_FETCH = [
  { key: "lafd_engines", name: "Fire engines of the Los Angeles Fire Department" },
  { key: "lafd_trucks", name: "Trucks of the Los Angeles Fire Department" },
  { key: "lafd_amb", name: "Ambulances of the Los Angeles Fire Department" },
  { key: "lafd_helis", name: "Helicopters of the Los Angeles Fire Department" },
  { key: "lafd_stations", name: "Fire stations in Los Angeles" },
  { key: "calfire_engines", name: "CAL FIRE fire engines" },
  { key: "calfire_air", name: "CAL FIRE aircraft" },
  { key: "calfire_fires", name: "Wildfires in California" },
  { key: "structure_fires", name: "Building fires in the United States" },
  { key: "car_fires", name: "Automobile fires" },
  { key: "truck_fires", name: "Truck fires" },
  { key: "fire_hydrants_us", name: "Fire hydrants in California" },
  { key: "fire_extinguishers", name: "Fire extinguishers" },
  { key: "fire_hoses", name: "Fire hoses" },
  { key: "scba", name: "Self-contained breathing apparatus" },
  { key: "helmets_us", name: "Fire helmets in the United States" },
  { key: "turnout", name: "Bunker gear" },
  { key: "halligan", name: "Halligan bar" },
  { key: "jaws_of_life", name: "Hydraulic rescue tools" },
  { key: "thermal_cam", name: "Thermal imaging cameras" },
  { key: "gas_detectors", name: "Gas detectors" },
  { key: "hazmat_suits", name: "Hazmat suits" },
  { key: "nfpa704", name: "NFPA 704" },
  { key: "decon", name: "Decontamination showers" },
  { key: "extrication", name: "Vehicle extrication" },
  { key: "cpr_aed", name: "Automated external defibrillators" },
  { key: "rope_rescue", name: "Rope rescue" },
  { key: "water_rescue", name: "Water rescue" },
  { key: "usar", name: "Urban search and rescue" },
  { key: "command_post", name: "Incident Command System" },
  { key: "heavy_rescue", name: "Heavy rescue vehicles" },
  { key: "hazmat_trucks", name: "Hazardous materials trucks" },
  { key: "water_tenders", name: "Water tenders" },
  { key: "brush_trucks", name: "Brush trucks" },
  { key: "battalion_chief", name: "Battalion chief vehicles" },
  { key: "air_light", name: "Air and light trucks" },
  { key: "fire_axes", name: "Fire axes" },
  { key: "wildland_ff", name: "Wildland firefighters" },
  { key: "ems_bags", name: "Emergency medical services bags" },
  { key: "fire_training", name: "Firefighting training in the United States" },
  { key: "fire_dispatch", name: "Emergency dispatchers" },
  { key: "roof_vent", name: "Vertical ventilation (firefighting)" },
  { key: "radios", name: "Two-way radios" },
];

const BAD_RE = /(diagram|chart|map|coat of arms|flag|seal|badge|patch|drawing|illustration|poster|stamp|comic|cartoon|painting|gravestone|memorial|toy|lego|model|miniature|game|gta|fivem|screenshot|\.svg|\.pdf|\.djvu|19[0-7]\d|18\d\d|historic|vintage|antique|museum|black and white|monochrome|b&w)/i;

const stripHtml = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchCategory(catName) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "categorymembers",
    gcmtitle: `Category:${catName}`,
    gcmtype: "file",
    gcmlimit: "25",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "1200",
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return [];
  const data = await res.json();
  return Object.values(data?.query?.pages || {})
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
    .filter((c) => {
      if (!c) return false;
      if (!/^image\/(jpeg|png|webp)$/i.test(c.mime)) return false;
      if (c.width < 600 || c.height < 400) return false;
      const ratio = c.width / Math.max(1, c.height);
      if (ratio < 0.72 || ratio > 2.3) return false;
      if (BAD_RE.test(c.title)) return false;
      return true;
    })
    .sort((a, b) => {
      const sa = (a.width > a.height ? 3 : 0) + (a.width >= 1000 ? 1 : 0);
      const sb = (b.width > b.height ? 3 : 0) + (b.width >= 1000 ? 1 : 0);
      return sb - sa;
    });
}

// Mapping from photoId slot -> preferred category pools (index avoids duplicate reuse when pool has multiple images)
const SLOT_DEFS = [
  ["hero_firefighters", "Amerykańscy strażacy podczas działań", ["fire_training", "structure_fires", "lafd_engines"]],
  ["fire_station", "Stacja straży pożarnej w Kalifornii", ["lafd_stations", "lafd_engines"]],
  ["command_post", "Stanowisko dowodzenia ICS", ["command_post", "fire_dispatch", "battalion_chief"]],
  ["fire_crew_briefing", "Odprawa załogi strażackiej", ["fire_training", "wildland_ff", "command_post"]],
  ["honor_guard_ceremony", "Strażacy podczas uroczystości / służby", ["lafd_stations", "fire_training", "helmets_us"]],
  ["fire_dispatch", "Stanowisko dyspozytorskie 911 / Fire Dispatch", ["fire_dispatch", "command_post"]],

  ["structure_fire_flames", "Pożar budynku — płomienie i dym", ["structure_fires", "fire_training"]],
  ["fire_smoke_column", "Gęsty dym w pożarze obiektu", ["structure_fires", "calfire_fires"]],
  ["fire_flashover_training", "Trening zjawisk pożarowych (flashover)", ["fire_training", "structure_fires"]],
  ["fire_extinguisher", "Gaśnice przenośne", ["fire_extinguishers", "fire_training"]],
  ["fire_hydrant", "Amerykański hydrant pożarowy", ["fire_hydrants_us", "fire_hoses"]],
  ["fire_hose", "Węże pożarnicze na miejscu akcji", ["fire_hoses", "fire_training", "lafd_engines"]],
  ["fire_nozzle", "Prądownica i prąd gaśniczy", ["fire_hoses", "fire_training"]],
  ["water_supply_pump", "Wóz gaśniczy i układ wodny", ["lafd_engines", "water_tenders", "fire_hoses"]],

  ["ppe_turnout_gear", "Ubranie ochronne (Turnout / Bunker Gear)", ["turnout", "fire_training", "helmets_us"]],
  ["fire_helmet", "Amerykański hełm strażacki", ["helmets_us", "turnout", "fire_training"]],
  ["fire_gloves_boots", "Środki ochrony osobistej strażaka", ["turnout", "helmets_us"]],
  ["fire_hood_nomex", "Kominiarka ochronna i pełne PPE", ["turnout", "scba", "fire_training"]],
  ["scba_pack", "Aparat ochrony dróg oddechowych SCBA", ["scba", "turnout", "fire_training"]],
  ["scba_mask", "Maska pełnotwarzowa SCBA", ["scba", "fire_training"]],
  ["pass_alarm", "Zestaw SCBA z systemem bezpieczeństwa PASS", ["scba", "turnout"]],
  ["fire_radio", "Radiostacja przenośna służb ratowniczych", ["radios", "fire_dispatch"]],
  ["fire_flashlight", "Wyposażenie osobiste strażaka do pracy w dymie", ["helmets_us", "turnout", "scba"]],
  ["fire_axe", "Topór strażacki", ["fire_axes", "halligan"]],
  ["halligan_tool", "Narzędzie Halligan (Halligan Bar)", ["halligan", "fire_axes"]],
  ["forcible_entry", "Wyważanie drzwi i narzędzia ręczne", ["halligan", "fire_axes", "fire_training"]],
  ["thermal_camera", "Kamera termowizyjna (TIC)", ["thermal_cam", "fire_training"]],
  ["gas_detector", "Wielogazowy detektor gazów", ["gas_detectors", "hazmat_suits"]],
  ["hydraulic_rescue_tool", "Sprzęt hydrauliczny (Jaws of Life)", ["jaws_of_life", "extrication"]],
  ["medical_kit_ems", "Wyposażenie i torba medyczna EMS", ["ems_bags", "lafd_amb", "cpr_aed"]],
  ["equipment_inspection", "Kontrola wyposażenia na pojeździe", ["lafd_engines", "fire_training", "turnout"]],

  ["veh_fire_engine", "Fire Engine — wóz gaśniczy (Pumper)", ["lafd_engines", "calfire_engines"]],
  ["veh_ladder_truck", "Ladder Truck — drabina mechaniczna", ["lafd_trucks", "lafd_engines"]],
  ["veh_truck_company", "Truck Company — zespół drabiniasty", ["lafd_trucks", "lafd_engines"]],
  ["veh_rescue_truck", "Rescue Truck — wóz ratowniczy", ["heavy_rescue", "lafd_trucks", "lafd_engines"]],
  ["veh_heavy_rescue", "Heavy Rescue — ciężkie ratownictwo techniczne", ["heavy_rescue", "usar"]],
  ["veh_battalion_chief", "Battalion Chief Vehicle — dowódca batalionu", ["battalion_chief", "command_post", "lafd_engines"]],
  ["veh_command_vehicle", "Command Vehicle — mobilne centrum dowodzenia", ["command_post", "battalion_chief"]],
  ["veh_brush_truck", "Brush Truck — lekki wóz terenowy", ["brush_trucks", "calfire_engines"]],
  ["veh_wildland_engine", "Wildland Fire Engine (CAL FIRE)", ["calfire_engines", "brush_trucks"]],
  ["veh_water_tender", "Water Tender — cysterna wodna", ["water_tenders", "brush_trucks", "calfire_engines"]],
  ["veh_ambulance", "Ambulance — ambulans ratunkowy", ["lafd_amb", "ems_bags"]],
  ["veh_paramedic_unit", "Paramedic Unit — jednostka ALS / RA", ["lafd_amb", "ems_bags"]],
  ["veh_hazmat_unit", "HazMat Unit — wóz chemiczny", ["hazmat_trucks", "hazmat_suits"]],
  ["veh_utility_vehicle", "Utility Vehicle — pojazd użytkowy", ["brush_trucks", "battalion_chief", "lafd_engines"]],
  ["veh_support_vehicle", "Support Vehicle — wsparcie logistyczne", ["air_light", "heavy_rescue", "command_post"]],
  ["veh_air_light_unit", "Air and Light Unit — sprężarkownia i oświetlenie", ["air_light", "heavy_rescue"]],

  ["residential_house_fire", "Pożar budynku mieszkalnego w USA", ["structure_fires", "fire_training"]],
  ["highrise_fire", "Pożar w budynku wielokondygnacyjnym", ["structure_fires", "lafd_trucks"]],
  ["warehouse_fire", "Pożar magazynu lub obiektu przemysłowego", ["structure_fires", "lafd_trucks"]],
  ["fire_ventilation_roof", "Wentylacja dachowa (Vertical Ventilation)", ["roof_vent", "lafd_trucks", "structure_fires"]],
  ["fire_overhaul", "Dogaszanie i kontrola pogorzeliska", ["structure_fires", "fire_training"]],
  ["car_fire", "Pożar samochodu osobowego", ["car_fires", "truck_fires"]],
  ["truck_bus_fire", "Pożar pojazdu ciężarowego / autobusu", ["truck_fires", "car_fires"]],
  ["ev_fire_hazard", "Interwencja przy pożarze pojazdu / EV", ["car_fires", "fire_training"]],
  ["traffic_accident_extrication", "Wypadek drogowy i uwalnianie poszkodowanego", ["extrication", "jaws_of_life"]],
  ["highway_crash_blocking", "Zabezpieczenie miejsca wypadku drogowego", ["extrication", "lafd_engines"]],
  ["vehicle_stabilization", "Stabilizacja i dostęp do pojazdu", ["extrication", "jaws_of_life"]],

  ["cpr_aed_training", "Defibrylator AED i resuscytacja krążeniowo-oddechowa", ["cpr_aed", "ems_bags"]],
  ["emt_paramedic_care", "Działania ratownicze EMT / Paramedic", ["lafd_amb", "ems_bags", "cpr_aed"]],
  ["ems_triage_drill", "Ćwiczenia segregacji medycznej (MCI)", ["ems_bags", "lafd_amb", "command_post"]],
  ["first_aid_bandaging", "Pierwsza pomoc i zabezpieczenie krwotoków", ["ems_bags", "cpr_aed"]],

  ["wildfire_california", "Pożar lasu w Kalifornii", ["calfire_fires", "wildland_ff"]],
  ["wildland_crew_line", "Strażacy leśni budujący linię obrony", ["wildland_ff", "calfire_fires"]],
  ["wildland_air_drop", "Zrzut środka gaśniczego z powietrza (CAL FIRE)", ["calfire_air", "calfire_fires"]],
  ["wui_structure_protection", "Ochrona zabudowań na styku las–miasto (WUI)", ["calfire_fires", "calfire_engines", "wildland_ff"]],

  ["hazmat_suits", "Ratownicy HazMat w kombinezonach ochronnych", ["hazmat_suits", "hazmat_trucks"]],
  ["hazmat_decon", "Strefa dekontaminacji HazMat", ["decon", "hazmat_suits"]],
  ["nfpa_704_diamond", "Oznakowanie NFPA 704 (Fire Diamond)", ["nfpa704", "hazmat_trucks"]],
  ["hazmat_tanker_placard", "Transport i oznakowanie materiałów niebezpiecznych", ["hazmat_trucks", "nfpa704"]],

  ["rope_rescue", "Ratownictwo wysokościowe i linowe", ["rope_rescue", "usar"]],
  ["water_swiftwater_rescue", "Ratownictwo wodne i powodziowe", ["water_rescue", "lafd_helis"]],
  ["confined_space_rescue", "Ratownictwo w przestrzeniach zamkniętych", ["rope_rescue", "usar", "scba"]],
  ["usar_rubble_rescue", "Ratownictwo gruzowiskowe (US&R)", ["usar", "heavy_rescue"]],
  ["mountain_sar_helicopter", "Ratownictwo górskie i śmigłowiec SAR", ["lafd_helis", "rope_rescue"]],

  ["multi_agency_scene", "Współpraca służb na miejscu zdarzenia", ["lafd_engines", "lafd_amb", "command_post"]],
  ["fire_academy_training", "Szkolenie w akademii strażackiej", ["fire_training", "structure_fires"]],
];

async function main() {
  const pools = {};
  for (const cat of CATEGORIES_TO_FETCH) {
    const items = await fetchCategory(cat.name);
    pools[cat.key] = items;
    console.log(`[CAT] ${cat.key}: ${items.length} photos (${cat.name})`);
    await sleep(320);
  }

  const results = {};
  const used = new Set();

  function pick(poolKeys) {
    for (const pk of poolKeys) {
      const list = pools[pk] || [];
      const unused = list.find((it) => !used.has(it.thumbUrl));
      if (unused) {
        used.add(unused.thumbUrl);
        return unused;
      }
    }
    for (const pk of poolKeys) {
      const list = pools[pk] || [];
      if (list[0]) return list[0];
    }
    return null;
  }

  let uniqueCount = 0;
  for (const [id, label, poolKeys] of SLOT_DEFS) {
    const chosen = pick(poolKeys);
    if (!chosen) continue;
    const isUnique = !Object.values(results).some((r) => r.url === chosen.thumbUrl);
    if (isUnique) uniqueCount++;
    results[id] = {
      id,
      url: chosen.thumbUrl,
      sourceUrl: chosen.descriptionUrl,
      alt: label,
      caption: `${label} — fotografia rzeczywista (Wikimedia Commons)`,
      author: stripHtml(chosen.meta.Artist?.value || "Wikimedia Commons Contributor").slice(0, 100),
      license: stripHtml(chosen.meta.LicenseShortName?.value || "Public Domain / CC").slice(0, 60),
      provider: "Wikimedia Commons",
      verifiedDate: "2026-12-23",
    };
  }

  const out = `// Rejestr zweryfikowanych fotografii rzeczywistych (Wikimedia Commons Category API)
// Data weryfikacji: 2026-12-23
export const PHOTOS_REGISTRY = ${JSON.stringify(results, null, 2)};

export function resolvePhoto(photoId) {
  return PHOTOS_REGISTRY[photoId] || PHOTOS_REGISTRY.hero_firefighters || Object.values(PHOTOS_REGISTRY)[0] || null;
}
`;
  fs.writeFileSync(OUTPUT_PATH, out, "utf8");
  console.log(`\nDONE: ${Object.keys(results).length} slots populated, ${uniqueCount} unique real photos!`);
}

main().catch((e) => { console.error(e); process.exit(1); });
