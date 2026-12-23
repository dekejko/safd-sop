export const SEC5_CHAPTERS = [
  {
    id: "ch-501",
    code: "501",
    groupId: "rescue",
    title: "Wypadki Drogowe i Ratownictwo Techniczne",
    shortTitle: "Wypadki Drogowe (MVC)",
    badge: "Extrication",
    summary: "Ustawienie wozu blokującego (blocking), stabilizacja pojazdu, praca sprzętem hydraulicznym i bezpieczna ewakuacja poszkodowanych.",
    heroPhotoId: "traffic_accident_extrication",
    tags: ["wypadek", "wypadki drogowe", "mvc", "extrication", "stabilizacja", "sprzet hydrauliczny", "jaws of life", "blocking", "dachowanie", "autostrada", "ev"],
    sourceIds: ["nfpa_1670", "usfa", "osha_fire"],
    sections: [
      {
        id: "ch-501-s1",
        title: "Schemat zabezpieczenia miejsca wypadku (Blocking)",
        type: "schematic",
        schematicId: "mvc_scene",
        caption: "Pierwszy wóz gaśniczy osłania ratowników przed nadjeżdżającym ruchem pod kątem"
      },
      {
        id: "ch-501-s2",
        title: "6 kroków akcji przy wypadku drogowym",
        type: "steps",
        steps: [
          { title: "Zabezpiecz drogę i załóż kamizelkę ANSI", desc: "Wóz blokujący przed miejscem zdarzenia, pachołki, światła. Współpraca z SAHP/LSPD przy zamykaniu pasów." },
          { title: "Oceń zagrożenia i liczbę poszkodowanych", desc: "Wyciek paliwa, pożar, napięcie (EV), pozycja aut, linie energetyczne. Rozwiń linię gaśniczą w gotowości jeśli jest ryzyko pożaru." },
          { title: "Stabilizuj pojazd przed cięciem", desc: "Kliny schodkowe (step chocks), podpory (struts) przy dachowaniu lub aucie na boku. Dopiero potem wchodź do środka." },
          { title: "Zabezpiecz pacjenta i dostęp", desc: "Jeden ratownik przy pacjencie (ochrona szyi, rozmowa, osłona przed szkłem/poduszką). Wybij szybę z dala od głowy lub usuń drzwi." },
          { title: "Uwolnienie hydrauliczne", desc: "Nożyce/rozpieracz (Jaws of Life) tylko po sprawdzeniu gdzie są niewystrzelone poduszki i butle napinaczy (peel and peek)." },
          { title: "Ewakuacja i przekazanie EMS", desc: "Ostrożne wysunięcie na deskę, przekazanie MIST załodze ambulansu, kontrola czystości jezdni." },
        ]
      },
      {
        id: "ch-501-s3",
        title: "Wypadki pojazdów EV i ciężarówek",
        type: "alert",
        level: "danger",
        alertTitle: "Nie tnij bez sprawdzenia!",
        items: [
          "W autach elektrycznych i hybrydowych NIGDY nie tnij pomarańczowych kabli wysokiego napięcia i nie podpieraj wozu pod pakietem baterii.",
          "Przed cięciem słupków zdejmij osłonę plastikową (peel and peek), aby ominąć generatory kurtyn powietrznych.",
          "Przy ciężarówce sprawdź dokumenty ładunku (manifest) i tablice DOT przed podejściem do naczepy."
        ]
      }
    ]
  },
  {
    id: "ch-502",
    code: "502",
    groupId: "rescue",
    title: "HazMat - Materiały Niebezpieczne",
    shortTitle: "HazMat i NFPA 704",
    badge: "Chemiczne",
    summary: "Zasada podejścia pod wiatr, diament NFPA 704, tablice DOT i przewodnik ERG, strefy Hot/Warm/Cold oraz granice uprawnień.",
    heroPhotoId: "hazmat_suits",
    tags: ["hazmat", "nfpa 704", "diament", "dot", "erg", "strefa goraca", "strefa ciepla", "strefa zimna", "dekontaminacja", "decon", "wyciek", "gaz", "kwas"],
    sourceIds: ["nfpa_704", "dot_erg", "osha_hazwoper"],
    sections: [
      {
        id: "ch-502-s1",
        title: "Diament zagrożeń NFPA 704 (obiekty stałe)",
        type: "schematic",
        schematicId: "nfpa_704",
        caption: "Skala 0 (brak) - 4 (ekstremalne). Dla transportu używaj tablic DOT i przewodnika ERG."
      },
      {
        id: "ch-502-s2",
        title: "Strefy bezpieczeństwa HazMat",
        type: "schematic",
        schematicId: "hazmat_zones",
        caption: "Zawsze podchodź z wiatrem (upwind) i z góry (uphill)"
      },
      {
        id: "ch-502-s3",
        title: "Przewodnik ERG 2024 - 4 kolory stron",
        type: "table",
        headers: ["Kolor stron", "Do czego służy"],
        rows: [
          ["Żółte", "Wyszukiwanie po 4-cyfrowym numerze UN/NA z tablicy ciężarówki lub wagonu"],
          ["Niebieskie", "Wyszukiwanie po nazwie substancji chemicznej (alfabetycznie)"],
          ["Pomarańczowe", "Gotowe zalecenia ratownicze: dystans izolacji, pożar, wyciek, pierwsza pomoc"],
          ["Zielone", "Dystanse ochronne dla gazów toksycznych przy wdychaniu (dzień / noc)"],
        ]
      },
      {
        id: "ch-502-s4",
        title: "9 klas DOT (skrót)",
        type: "list",
        items: [
          "1: Wybuchowe | 2: Gazy | 3: Ciecze łatwopalne | 4: Ciała stałe łatwopalne / reaktywne z wodą",
          "5: Utleniacze i nadtlenki | 6: Toksyczne i zakaźne | 7: Promieniotwórcze | 8: Żrące (kwasy/zasady) | 9: Inne niebezpieczne"
        ]
      },
      {
        id: "ch-502-s5",
        title: "Wymóg szkolenia - strefa gorąca",
        type: "alert",
        level: "danger",
        alertTitle: "Nie wchodź do Hot Zone bez przeszkolenia HazMat Technician",
        content: "Zwykły strażak (Awareness / Operations) rozpoznaje zagrożenie z daleka, zabezpiecza strefę, ewakuuje ludzi i wzywa sekcję HAZMAT (nadzór: Lieutenant Of HAZMAT). Do strefy gorącej wchodzi wyłącznie wyspecjalizowany zespół w odpowiednim kombinezonie (Level A/B)."
      }
    ]
  },
  {
    id: "ch-503",
    code: "503",
    groupId: "rescue",
    title: "Ratownictwo Specjalistyczne",
    shortTitle: "Ratownictwo Specjalne",
    badge: "Szkolenie NFPA 2500",
    summary: "Skrót 5 dziedzin ratownictwa specjalistycznego: wysokościowego, wodnego, górskiego, w przestrzeniach zamkniętych i gruzowiskowego.",
    tags: ["wysokosciowe", "linowe", "wodne", "powodziowe", "gorskie", "sar", "przestrzenie zamkniete", "gruzowiskowe", "usar", "katastrofy"],
    sourceIds: ["nfpa_1670", "lacofd", "fema_nims"],
    sections: [
      {
        id: "ch-503-s1",
        title: "Uwaga - SOP nie zastępuje szkolenia",
        type: "alert",
        level: "warning",
        alertTitle: "Wymagana certyfikacja",
        content: "Poniższe działania wymagają specjalistycznych kursów (NFPA 1670/2500) i dedykowanego sprzętu. Zwykły zastęp zabezpiecza teren, utrzymuje kontakt z poszkodowanym i wzywa sekcję Search & Rescue (nadzór: Lieutenant Of SAR) lub odpowiedni zespół specjalistyczny (USAR / Air / Swiftwater)."
      },
      {
        id: "ch-503-s2",
        title: "Dziedziny ratownictwa specjalistycznego",
        type: "cards",
        cols: 3,
        items: [
          { title: "Wysokościowe / Linowe", photoId: "rope_rescue", badge: "Rope", desc: "Praca na linach z podwójnym systemem (lina robocza + asekuracyjna), ochrona krawędzi i szybka ewakuacja przed urazem wiszenia." },
          { title: "Wodne i powodziowe", photoId: "water_swiftwater_rescue", badge: "Swiftwater", desc: "Nigdy nie wchodź w wartki nurt w ciężkiej bojówce. Użyj kamizelek, rzutek, łodzi i asekuracji z brzegu." },
          { title: "Górskie SAR", photoId: "mountain_sar_helicopter", badge: "Air / SAR", desc: "Poszukiwania w trudnym terenie (Mount Chiliad, kaniony). Współpraca ze śmigłowcem, LSSD i SASPR." },
          { title: "Przestrzenie zamknięte", photoId: "confined_space_rescue", badge: "Confined", desc: "Studzienki, silosy, zbiorniki. Najpierw pomiar gazów, wentylacja, izolacja mediów i asekuracja przed wejściem." },
          { title: "Gruzowiskowe (US&R)", photoId: "usar_rubble_rescue", badge: "Collapse", desc: "Po zawaleniu budynku wyznacz strefę zawalenia, zachowaj ciszę do nasłuchu (ALL QUIET) i nie podnosić gruzu bez stemplowania." },
        ]
      }
    ]
  }
];
