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
        title: "Słupki samochodu A, B, C i D",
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
        title: "Odpinanie akumulatora i stabilizacja - dlaczego w takiej kolejności?",
        type: "list",
        items: [
          { label: "Dlaczego NAJPIERW stabilizujemy auto?", text: "Samochód na kołach lub na boku kołysze się przy każdym ruchu ratownika. Kliny i podpory (struts) unieruchamiają wrak, dzięki czemu nie przesunie się podczas cięcia i nie pogłębi urazu kręgosłupa pacjenta." },
          { label: "1. Wyłącz zapłon (i otwórz szyby/bagażnik)", text: "Najpierw opuść szyby jeśli jeszcze działa prąd. W aucie EV odsuń kluczyk ponad 5 metrów od pojazdu, aby auto nie ruszyło niespodziewanie." },
          { label: "2. Znajdź akumulator 12V", text: "Najczęściej pod maską. Jeśli go tam nie ma, sprawdź: bagażnik, pod fotelem/kanapą albo przednie nadkole." },
          { label: "3. NAJPIERW CZARNY MINUS (-) - dlaczego?", text: "Cała metalowa karoseria jest połączona z minusem. Gdy odkręcasz najpierw czarny minus (-), przypadkowe dotknięcie kluczem do blachy nie zrobi zwarcia ani iskry przy oparach paliwa!" },
          { label: "4. Zabezpiecz i dopiero PLUS (+)", text: "Zawiń zdjętą klemę taśmą lub odsuń na bok, żeby nie wróciła na styk. Potem dopiero czerwony plus (+) lub pętla Cut Loop." },
        ]
      },
      {
        id: "ch-501-s1f",
        title: "3 najczęstsze techniki uwalniania",
        type: "table",
        headers: ["Technika", "Kiedy stosujesz", "Jak wygląda w skrócie"],
        rows: [
          ["Otwarcie / zdjęcie drzwi", "Klamka nie działa (najczęstszy przypadek)", "Rozpieracz przy zamku lub zawiasach; wcześniej sprawdź, czy nie ma otwartych drzwi obok"],
          ["Zdjęcie dachu (Roof Removal)", "Pacjent ma podejrzenie urazu kręgosłupa lub auto na dachu", "Po zdjęciu plastików (Peel & Peek) tniesz słupki A/B/C i bezpiecznie zdejmujesz cały dach"],
          ["Odgięcie deski (Dash Roll)", "Nogi kierowcy zakleszczone pod deską / pedałami", "Nacięcie u dołu słupka A + rozpieracz cylindrowy (ram) odpycha deskę do przodu"],
        ]
      },
      {
        id: "ch-501-s1g",
        title: "Szyby samochodowe oraz zasada 5-10-20 dla poduszek SRS",
        type: "table",
        intro: "Błąd przy szybie albo nieodpalonej poduszce może zranić pacjenta lub ratownika podczas uwalniania:",
        headers: ["Element", "Zachowanie / dystans bezpieczeństwa", "Zasada pracy"],
        rows: [
          ["Szyby boczne i tylna (hartowane)", "Rozpadają się na tysiąc drobnych tępych kulek", "Osłoń pacjenta kocem, zaklej szkło taśmą (opcjonalnie) i uderz punktakiem w dolny narożnik najdalej od osoby."],
          ["Szyba przednia (laminowana)", "Nie rozpada się - ma folię w środku (trzyma dach)", "Nie uderzaj młotkiem w środek! Natnij ją ostrożnie piłą do szyb / narzędziem tnącym w trakcie zdejmowania dachu."],
          ["Poduszka boczna / kurtyna (5 cali)", "Zachowaj min. 5 cali (ok. 13 cm) od nieodpalonej poduszki", "Zawsze zdejmij plastik (Peel & Peek), żeby nie przeciąć naboju gazowego poduszki."],
          ["Poduszka kierowcy (10 cali)", "Zachowaj min. 10 cali (ok. 25 cm) od środka kierownicy", "Nie wkładaj głowy ani rąk przed kierownicę, dopóki nie odepniesz czarnego minusa (-) i nie odczekasz chwili."],
          ["Poduszka pasażera (20 cali)", "Zachowaj min. 20 cali (ok. 50 cm) od deski rozdzielczej", "Największy worek w aucie - przy odginaniu deski zawsze chroń pacjenta i utrzymuj bezpieczny dystans."],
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
        title: "Przewodnik ERG 2024 - jak go używać w 3 krokach",
        type: "table",
        intro: "Przykład: widzisz z daleka ciężarówkę z tablicą UN 1203. Otwierasz żółte strony pod 1203 (benzyna) -> sprawdzasz numer poradnika (128) -> otwierasz pomarańczowe strony (128) i od razu wiesz, jak daleko odsunąć ludzi i czym gasić.",
        headers: ["Kolor stron", "Do czego służy"],
        rows: [
          ["Żółte", "Wyszukiwanie po 4-cyfrowym numerze UN/NA z tablicy ciężarówki lub wagonu"],
          ["Niebieskie", "Wyszukiwanie po nazwie substancji chemicznej (alfabetycznie)"],
          ["Pomarańczowe", "Gotowe zalecenia ratownicze: dystans izolacji, pożar, wyciek, pierwsza pomoc"],
          ["Zielone", "Dystanse ochronne dla gazów toksycznych przy wdychaniu (inne w dzień, inne w nocy!)"],
        ]
      },
      {
        id: "ch-502-s4",
        title: "9 klas DOT - codzienne przykłady",
        type: "table",
        headers: ["Klasa", "Co to jest", "Przykłady z drogi"],
        rows: [
          ["1", "Materiały wybuchowe", "Fajerwerki, amunicja, ładunki przemysłowe"],
          ["2", "Gazy sprężone i skroplone", "Butle LPG/propan, chlor, tlen, acetylen"],
          ["3", "Ciecze łatwopalne", "Benzyna, olej napędowy, rozpuszczalniki, farby"],
          ["4", "Ciała stałe łatwopalne", "Zapałki, siarka, substancje reagujące z wodą"],
          ["5", "Utleniacze i nadtlenki", "Nawóz saletrzany, chemia basenowa (podsycają ogień!)"],
          ["6", "Trucizny i zakaźne", "Pestycydy, odpady medyczne, cyjanki"],
          ["7", "Promieniotwórcze", "Źródła medyczne lub przemysłowe (zachowaj duży dystans)"],
          ["8", "Żrące", "Kwas akumulatorowy, ług sodowy (żrące dla skóry i metali)"],
          ["9", "Inne niebezpieczne", "Baterie litowo-jonowe, suchy lód, gorący asfalt"],
        ]
      },
      {
        id: "ch-502-s4b",
        title: "Zwykły wóz (Engine 46) vs zespół HazMat (Squad 8)",
        type: "list",
        items: [
          { label: "Engine 46 (poziom Awareness)", text: "Zatrzymuje się pod wiatr i z góry, odczytuje tablicę lornetką, nie wchodzi w chmurę ani kałużę, zamyka drogę z policją i wzywa Squad 8." },
          { label: "Squad 8 (poziom Technician)", text: "Rozstawia korytarz dekontaminacji (Warm Zone), wchodzi parą w kombinezonach Level A/B z detektorami, zatrzymuje wyciek i zabezpiecza środowisko." },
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
          { title: "Wysokościowe / Linowe", photoId: "rope_rescue", badge: "Rope", desc: "Praca na linach zawsze z podwójnym systemem (lina robocza + niezależna lina asekuracyjna). Każda ostra krawędź ma osłonę, a poszkodowanego opuszczasz szybko, by uniknąć groźnego urazu wiszenia (Suspension Trauma)." },
          { title: "Wodne i powodziowe", photoId: "div_marine_swiftwater", badge: "Swiftwater", desc: "Nigdy nie wchodź w wartki nurt w ciężkiej bojówce - mokre ubranie ściąga na dno! Działasz od brzegu (Reach -> Throw -> Row -> Go) w kamizelce PFD i kasku wodnym." },
          { title: "Górskie SAR", photoId: "mountain_sar_helicopter", badge: "Air / SAR", desc: "Poszukiwania zaginionych i ewakuacje z kanionów oraz szczytów (np. Mount Chiliad). Podziel mapę na sektory i współpracuj ze śmigłowcem Guardian, LSSD i SASPR." },
          { title: "Przestrzenie zamknięte", photoId: "confined_space_rescue", badge: "Confined", desc: "Studzienki, silosy, zbiorniki i ciasne piwnice. Najpierw pomiar gazów na 3 poziomach (góra, środek, dół), potem wentylacja i rota asekuracyjna przy trójnogu." },
          { title: "Gruzowiskowe (US&R)", photoId: "usar_rubble_rescue", badge: "Collapse", desc: "Po zawaleniu budynku wyznacz strefę bezpieczeństwa, wyłącz silniki na komendę ALL QUIET do nasłuchu zasypanych i nigdy nie ruszaj belek nośnych bez stabilizacji." },
        ]
      },
      {
        id: "ch-503-s3",
        title: "Co robi pierwszy zwykły wóz (Engine 46) zanim dojadą specjaliści?",
        type: "table",
        headers: ["Dziedzina", "Bezpieczne działania Engine 46", "Na kogo czekasz"],
        rows: [
          ["Wysokość / liny", "Zabezpiecz teren pod krawędzią, rozmawiaj z osobą, usuń gapie", "Rescue 1 (SAR) / Ladder 7"],
          ["Woda / rzeka", "Ustaw obserwatora w dół prądu, rzuć rzutkę z brzegu w kamizelce PFD", "Zespół Swiftwater / wsparcie wodne"],
          ["Góry / las", "Ustal ostatnie znane miejsce (LKP), przygotuj lądowisko LZ", "Guardian (Air Ops) + SAR / SASPR"],
          ["Studzienka / zbiornik", "Nie wchodź do środka! Zabezpiecz właz, uruchom pomiar z góry", "Rescue 1 (SCBA + trójnóg)"],
          ["Zawalony budynek", "Ewakuuj ludzi z zewnątrz, wyznacz strefę zawalenia, cisza ALL QUIET", "Rescue 1 (US&R) + Battalion 15"],
        ]
      },
      {
        id: "ch-503-s4",
        title: "5 najczęstszych błędów, które kończą się tragedią",
        type: "list",
        items: [
          "Wejście do wody w zwykłej bojówce (Turnout Gear) i ciężkich butach zamiast w kamizelce PFD.",
          "Zejście do studzienki lub zbiornika bez pomiaru gazów i bez aparatu SCBA, żeby „tylko wyciągnąć kolegę”.",
          "Zjazd na jednej linie bez niezależnej asekuracji i bez sprawdzenia węzłów przez partnera (Buddy Check).",
          "Hałasowanie silnikami lub radiem na głośniku po ogłoszeniu komendy ALL QUIET na gruzowisku.",
          "Podnoszenie ciężkich płyt lub gruzu bez wcześniejszego podparcia (ryzyko wtórnego zawalenia na uwięzionego).",
        ]
      }
    ]
  }
];
