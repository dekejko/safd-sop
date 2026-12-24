export const SEC5_CHAPTERS = [
  {
    id: "ch-501",
    code: "501",
    groupId: "rescue",
    title: "Wypadki Drogowe i Ratownictwo Techniczne",
    shortTitle: "Wypadki Drogowe (MVC)",
    badge: "Extrication",
    summary: "Wszystko o wypadku prosto i obrazkowo: słupki auta A-B-C-D, gdzie są akumulatory (12V i EV) i jak je bezpiecznie odłączyć, blocking oraz cięcie hydrauliczne.",
    heroPhotoId: "traffic_accident_extrication",
    tags: ["wypadek", "wypadki drogowe", "mvc", "extrication", "slupki", "slupek a", "slupek b", "slupek c", "slupek d", "akumulator", "bateria", "odlaczenie akumulatora", "minus", "plus", "peel and peek", "poduszki", "srs", "stabilizacja", "sprzet hydrauliczny", "jaws of life", "blocking", "dachowanie", "autostrada", "ev"],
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
        id: "ch-501-s1b",
        title: "Słupki samochodu (A-B-C-D), poduszki SRS i gdzie ciąć",
        type: "schematic",
        schematicId: "car_anatomy_extrication",
        caption: "Zanim dotkniesz nożycami słupka, ZAWSZE zdejmij plastik (Peel & Peek)"
      },
      {
        id: "ch-501-s1c",
        title: "Co to są słupki A, B, C, D? (po ludzku)",
        type: "list",
        items: [
          { label: "Słupek A (przedni)", text: "Trzyma przednią szybę przy kierownicy. Zazwyczaj tutaj najłatwiej zacząć cięcie dachu." },
          { label: "Słupek B (środkowy)", text: "Między przednimi a tylnymi drzwiami. Jest najgrubszy i bardzo często chowa napinacz pasa bezpieczeństwa." },
          { label: "Słupek C (tylny)", text: "Przy tylnej szybie. Uwaga na naboje kurtyn powietrznych i siłowniki klapy bagażnika." },
          { label: "Słupek D (tylny w SUV/kombi)", text: "Ostatni słupek przy bagażniku w dużych autach. Często idą tam grube wzmocnienia i przewody." },
          { label: "Zasada Peel & Peek", text: "Zawsze ściągnij plastikową osłonę ze słupka i zajrzyj do środka, żeby nie przeciąć naboju poduszki powietrznej!" },
        ]
      },
      {
        id: "ch-501-s1d",
        title: "Gdzie szukać akumulatora (12V i EV) i jak go odłączyć?",
        type: "schematic",
        schematicId: "car_battery_disconnect",
        caption: "Najpierw CZARNY minus (-), dopiero potem CZERWONY plus (+)"
      },
      {
        id: "ch-501-s1e",
        title: "Odpinanie akumulatora - 4 proste kroki",
        type: "list",
        items: [
          { label: "1. Wyłącz zapłon (i otwórz szyby/bagażnik)", text: "Najpierw opuść szyby jeśli jeszcze działa prąd. W aucie EV odsuń kluczyk ponad 5 metrów od pojazdu." },
          { label: "2. Znajdź akumulator 12V", text: "Najczęściej pod maską. Jeśli go tam nie ma, sprawdź: bagażnik, pod fotelem/kanapą albo przednie nadkole." },
          { label: "3. NAJPIERW CZARNY MINUS (-)", text: "Odkręcasz lub odcinasz najpierw czarny przewód masy (-) - dzięki temu klucz nie zrobi zwarcia z karoserią auta!" },
          { label: "4. Zabezpiecz i dopiero PLUS (+)", text: "Zawiń zdjętą klemę taśmą lub odsuń na bok, żeby nie wróciła na styk. Potem dopiero czerwony plus (+) lub pętla Cut Loop." },
        ]
      },
      {
        id: "ch-501-s2",
        title: "6 kroków akcji przy wypadku drogowym (ze zdjęciami)",
        type: "steps",
        steps: [
          { title: "Zabezpiecz drogę i załóż kamizelkę ANSI", desc: "Wóz blokujący przed miejscem zdarzenia, pachołki, światła. Współpraca z SAHP/LSPD przy zamykaniu pasów.", photoId: "highway_crash_blocking" },
          { title: "Stabilizuj pojazd przed wejściem", desc: "Kliny pod koła i podpory (struts) przy dachowaniu lub aucie na boku. Najpierw stabilizacja, potem cięcie!", photoId: "vehicle_stabilization" },
          { title: "Wyłącz prąd i sprawdź zagrożenia", desc: "Wyciek paliwa, pożar, typ napędu (benzyna/LPG/EV). Odłącz najpierw czarny minus (-) na akumulatorze 12V.", photoId: "car_battery_12v" },
          { title: "Uwolnienie hydrauliczne (Peel & Peek)", desc: "Najpierw sprawdź klamki (Try before you pry), potem zdejmij plastik ze słupków A/B/C i użyj nożyc/rozpieraka.", photoId: "traffic_accident_extrication" },
          { title: "Ochrona pacjenta podczas cięcia", desc: "Jeden ratownik cały czas przy osobie w środku: rozmowa, stabilizacja szyi i koc chroniący przed szkłem.", photoId: "patient_protection_extrication" },
          { title: "Ewakuacja i przekazanie EMS", desc: "Delikatne wysunięcie na deskę/nosze, przekazanie MIST załodze ambulansu i sprzątnięcie jezdni.", photoId: "eq_stretcher" },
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
        id: "ch-502-s1a",
        title: "Prosta \"zasada kciuka\" (czy stoisz wystarczająco daleko?)",
        type: "alert",
        level: "info",
        alertTitle: "Jak szybko ocenić dystans bez lornetki",
        content: "Wyciągnij rękę przed siebie i podnieś kciuk. Jeśli kciuk NIE zasłania całego wycieku/chmury/cysterny - stoisz za blisko! Cofnij się pod wiatr i z góry."
      },
      {
        id: "ch-502-s1b",
        title: "Jak rozpoznać zagrożenie na zdjęciach",
        type: "photo_grid",
        cols: 3,
        items: [
          { photoId: "nfpa_704_diamond", label: "Diament NFPA 704 (budynki i magazyny)" },
          { photoId: "hazmat_tanker_placard", label: "Tablica DOT na cysternie / ciężarówce" },
          { photoId: "hazmat_decon", label: "Strefa mycia (dekontaminacja - Warm Zone)" },
        ]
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
