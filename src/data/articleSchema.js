/**
 * Jednolity kontrakt danych dla wszystkich 16 kategorii i artykułów SAFD SOP.
 *
 * Każdy artykuł w src/data/categories/catXX_*.js musi mieć następujące pola:
 * {
 *   id: string,                   // unikalny kebab-case slug, np. "cat03-scba"
 *   categoryId: string,           // np. "cat-03"
 *   code: string,                 // np. "3.6"
 *   title: string,                // tytuł po polsku z ew. terminem USA w nawiasie
 *   shortTitle: string,           // krótki tytuł do menu bocznego
 *   badge: string,                // np. "Ochrona Osobista • NFPA 1971"
 *   standardType: "real" | "rp" | "hybrid", // real = standard IRL, rp = uproszczenie RP, hybrid = oba
 *   trainingRequired?: string,    // opcjonalnie np. "Wymagane szkolenie HazMat Technician"
 *   emsScope?: "EMT" | "Paramedic" | "FirstResponder" | "Mixed", // opcjonalnie dla Kat. 10
 *   tags: string[],               // słowa kluczowe i skróty do wyszukiwarki
 *   summary: string,              // krótkie wyjaśnienie (2-3 zdania)
 *   photoId: string,              // klucz z src/data/photosRegistry.js
 *   schematicId?: string,         // opcjonalny klucz SVG z FireSchematicsSvg.jsx
 *   basicInfo: string[],          // akapity Sekcji 1: Podstawowe informacje
 *   purpose: string,              // Cel procedury
 *   whenToUse: string[],          // Sekcja 2: Kiedy stosujemy
 *   equipment: Array<{ name: string, linkId?: string, note?: string }>, // Sekcja 3
 *   flowchart: {
 *     title: string,
 *     nodes: Array<{ id: string, label: string, type: "start"|"process"|"decision"|"warning"|"end", detail?: string, yesTo?: string, noTo?: string }>
 *   },
 *   steps: Array<{ title: string, desc: string, checklist?: string[] }>, // Sekcja 5
 *   table?: { caption: string, headers: string[], rows: string[][] },    // opcjonalna tabela
 *   safety: { level: "info"|"warning"|"danger", title: string, items: string[] }, // Sekcja 6
 *   rpExample: {
 *     title: string,
 *     dispatch: string,
 *     radio?: string[],
 *     narrative: string[],
 *     rpNote: string,
 *   },
 *   commonMistakes: string[],     // Sekcja 8
 *   relatedIds?: string[],        // linkowanie między artykułami
 *   sourceIds: string[],          // klucze z src/data/sourcesRegistry.js
 *   // Dodatkowe pola dla Kat. 4 (Pojazdy):
 *   vehicleMeta?: {
 *     category: string,           // np. "Gaśniczy", "Drabiniasty", "Medyczny", "Dowódczy", "Leśny", "Specjalistyczny"
 *     callsignExample: string,    // np. "Engine 18"
 *     crew: string,               // np. "Zazwyczaj 4 osoby (standard NFPA 1710; zależnie od departamentu i RP)"
 *     primaryRole: string,
 *     differences: string[],
 *     limitations: string[],
 *     typicalTasks: string[],
 *     useExamples: string[],
 *   },
 *   // Dodatkowe pola dla Kat. 15 (Scenariusze RP):
 *   scenarioMeta?: {
 *     incidentType: string,
 *     priority: "Standard" | "Priorytet" | "Krytyczny",
 *     units: string[],
 *     hazards: string[],
 *     commandStructure: string,
 *     agencies: string[],
 *     completionCriteria: string[],
 *   }
 * }
 */

export const SAFD_METADATA = {
  name: "San Andreas Fire Department",
  acronym: "SAFD",
  station: "Station 18",
  stationMascot: "Station 18 Beavers",
  motto: "Courage, Duty, Protection - Ready to Respond",
  polishMotto: "Odwaga, Służba, Ochrona - Gotowi do działania",
  documentType: "Standard Operating Procedures (SOP)",
  classification: "DOKUMENTACJA SZKOLENIOWA I OPERACYJNA",
  rpDisclaimer:
    "Projekt dotyczy fikcyjnej jednostki San Andreas Fire Department (SAFD - Station 18) dla serwera FiveM RolePlay. Rzeczywiste standardy (FEMA, NFPA, OSHA, USFA, CAL FIRE, AHA, NHTSA, DOT) są wyraźnie oddzielone od uproszczeń przyjętych na potrzeby rozgrywki RP.",
  version: "Wydanie 1.0 • Station 18",
  lastUpdated: "Grudzień 2026",
  jurisdiction: "Stan San Andreas (Los Santos, Blaine County, Paleto Bay, Mount Chiliad, autostrady i tereny leśne)",
  headquarters: "SAFD Fire Station 18",
};

export const CATEGORY_DEFINITIONS = [
  { id: "cat-01", number: "01", title: "Informacje podstawowe", shortTitle: "Informacje", icon: "Shield", accent: "#ef4444", description: "Misja, organizacja SAFD Station 18, łańcuch dowodzenia, stopnie, zasady służby i etyka." },
  { id: "cat-02", number: "02", title: "Podstawy strażactwa", shortTitle: "Podstawy", icon: "Flame", accent: "#f97316", description: "Fizyka pożaru, czworościan spalania, klasy pożarów, flashover, backdraft, hydranty, węże i prądownice." },
  { id: "cat-03", number: "03", title: "Wyposażenie strażaka", shortTitle: "Wyposażenie", icon: "HardHat", accent: "#eab308", description: "Środki ochrony osobistej (PPE), SCBA, PASS, narzędzia ręczne, kamera termowizyjna, detektory i sprzęt ratowniczy." },
  { id: "cat-04", number: "04", title: "Pojazdy SAFD", shortTitle: "Pojazdy", icon: "Truck", accent: "#dc2626", description: "Baza 16 typów pojazdów pożarniczych, ratowniczych, leśnych, medycznych, dowódczych i wsparcia z prawdziwymi zdjęciami." },
  { id: "cat-05", number: "05", title: "Łączność radiowa", shortTitle: "Łączność", icon: "Radio", accent: "#38bdf8", description: "Dyscyplina radiowa, Plain Text (NIMS), meldunki CAN, MAYDAY, komunikacja z Dispatch i przykłady FiveM RP." },
  { id: "cat-06", number: "06", title: "System dowodzenia (ICS)", shortTitle: "Dowodzenie", icon: "Network", accent: "#e5c158", description: "Incident Command System (ICS/NIMS), IC, przekazywanie dowodzenia, strefy, Accountability, Staging i Safety Officer." },
  { id: "cat-07", number: "07", title: "Pożary budynków", shortTitle: "Budynki", icon: "Building2", accent: "#ea580c", description: "Taktyka pożarów wewnętrznych i zewnętrznych, wentylacja, poszukiwania, różnice typów obiektów i pogorzelisko." },
  { id: "cat-08", number: "08", title: "Pożary pojazdów", shortTitle: "Pożary aut", icon: "Car", accent: "#f43f5e", description: "Gaszenie aut osobowych, ciężarówek, autobusów, motocykli, pojazdów EV/hybrydowych oraz cystern paliwowych." },
  { id: "cat-09", number: "09", title: "Wypadki drogowe", shortTitle: "Wypadki", icon: "AlertTriangle", accent: "#f59e0b", description: "Zabezpieczenie drogi, stabilizacja, ratownictwo techniczne, sprzęt hydrauliczny, dostęp i ewakuacja." },
  { id: "cat-10", number: "10", title: "Ratownictwo medyczne (EMS)", shortTitle: "Medyczne", icon: "HeartPulse", accent: "#fb7185", description: "Wyraźny podział Firefighter/EMT vs Paramedic, ABCDE, RKO/AED (AHA), urazy, segregacja START i dokumentacja." },
  { id: "cat-11", number: "11", title: "Pożary lasów (Wildland)", shortTitle: "Lasy", icon: "Trees", accent: "#22c55e", description: "Realia południowej Kalifornii / San Andreas, pogoda, wiatr, system LCES, CAL FIRE, WUI i ochrona zabudowań." },
  { id: "cat-12", number: "12", title: "HazMat (Materiały niebezpieczne)", shortTitle: "HazMat", icon: "Biohazard", accent: "#a855f7", description: "System NFPA 704, tablice DOT/ERG, strefa gorąca/ciepła/zimna, dekontaminacja i zasady bezpieczeństwa." },
  { id: "cat-13", number: "13", title: "Ratownictwo specjalistyczne", shortTitle: "Specjalistyczne", icon: "Compass", accent: "#06b6d4", description: "Wysokościowe, wodne, powodziowe, górskie, przestrzenie zamknięte, gruzowiskowe i katastrofy budowlane." },
  { id: "cat-14", number: "14", title: "Współpraca ze służbami", shortTitle: "Współpraca", icon: "Handshake", accent: "#60a5fa", description: "Unified Command i podział ról z LSPD, LSSD, SAHP, SASPR, EMS i Dispatch na zdarzeniach prostych i masowych." },
  { id: "cat-15", number: "15", title: "Scenariusze RolePlay", shortTitle: "Scenariusze", icon: "Clapperboard", accent: "#fbbf24", description: "30 odrębnych, szczegółowych scenariuszy interwencji FiveM RP z pełnym przebiegiem, radiem i błędami do unikania." },
  { id: "cat-16", number: "16", title: "Szkolenia i Akademia", shortTitle: "Szkolenia", icon: "GraduationCap", accent: "#34d399", description: "Akademia SAFD, program szkolenia podstawowego, egzaminy, scenariusze ćwiczeń i checklisty instruktorskie." },
];
