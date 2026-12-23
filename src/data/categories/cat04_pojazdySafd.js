/**
 * Kategoria 04 — Pojazdy SAFD (16 pojazdów, kody 4.1–4.16)
 * Jednolity kontrakt danych zgodny z src/data/articleSchema.js
 * Uwaga merytoryczna: opisy odpowiadają ogólnym kategoriom aparatury pożarniczej w USA
 * (NFPA 1901/1900, NFPA 1710, LAFD/LACoFD) — bez wymyślania dokładnych pojemności GPM/galonów
 * dla nieistniejących modeli wozów Station 18.
 */

export const CAT04_ARTICLES = [
  {
    id: "cat04-fire-engine",
    categoryId: "cat-04",
    code: "4.1",
    title: "Fire Engine (Wóz gaśniczy / Pumper)",
    shortTitle: "Fire Engine",
    badge: "Wóz Gaśniczy • NFPA 1901 / 1710",
    standardType: "hybrid",
    tags: ["Engine", "Fire Engine", "pumper", "wóz gaśniczy", "pompa", "węże", "hydrant", "water supply", "Engine 18"],
    summary:
      "Podstawowy pojazd gaśniczy amerykańskiej straży pożarnej (nazywany też Pumper lub Engine Company). Jego głównym zadaniem jest dowóz załogi, podłączenie się do hydrantu, podawanie wody pod ciśnieniem przez linie gaśnicze oraz szybka pomoc medyczna jako First Responder.",
    photoId: "veh_fire_engine",
    schematicId: "apparatus_types",
    vehicleMeta: {
      category: "Gaśniczy",
      callsignExample: "Engine 18",
      crew: "Zazwyczaj 3–4 osoby (standard NFPA 1710 dąży do min. 4 w obsadzie; zależnie od departamentu i RP)",
      primaryRole: "Wytwarzanie ciśnienia wody, rozwijanie linii gaśniczych i natarcie bezpośrednie na ogień oraz pierwsze zabezpieczenie medyczne (BLS).",
      differences: [
        "W przeciwieństwie do Ladder Truck posiada wbudowaną pompę pożarniczą, zbiornik wody oraz duży zapas węży zasilających i natarciowych.",
        "Nie ma wysięgnika drabinowego (aerial ladder) — zabiera jedynie krótsze drabiny przenośne.",
        "W porównaniu do Wildland Engine / Type 3 ma niższą zdolność terenową, ale większą pojemność roboczą do gaszenia pożarów budynków w mieście."
      ],
      limitations: [
        "Słaba dzielność terenowa w stromych górach, głębokim piasku i na wąskich szlakach leśnych.",
        "Ograniczony zapas wody własnej — przy większym pożarze wymaga szybkiego podłączenia do hydrantu lub wsparcia Water Tender.",
        "Mniejszy zasób ciężkiego sprzętu do wyważania, wentylacji dachowej i ratownictwa technicznego niż Truck lub Heavy Rescue."
      ],
      typicalTasks: [
        "Pierwszy wyjazd do pożarów budynków, mieszkań, pojazdów i śmietników.",
        "Budowa zasilania wodnego z hydrantu (Supply Line / Forward Lay) i podawanie linii natarcia (Attack Line).",
        "Działania ratownictwa medycznego BLS przed dojazdem karetki Ambulance/Paramedic.",
        "Wstępna stabilizacja sceny i zabezpieczenie wypadków drogowych (blocking)."
      ],
      useExamples: [
        "Rozwinięcie linii szybkiego natarcia na parterze palącego się domu jednorodzinnego.",
        "Ugaszenie płonącego auta na autostradzie przy osłonie ruchu drogowego.",
        "Wyjazd na zgłoszenie bólu w klatce piersiowej lub zatrzymania krążenia w sąsiedztwie remizy."
      ]
    },
    basicInfo: [
      "Fire Engine to fundament amerykańskich jednostek miejskich. W języku taktycznym USA określa się go jako 'Pump, Water, Hose' — ponieważ zawsze łączy w sobie te trzy kluczowe elementy: wydajną pompę pożarniczą, pokładowy zbiornik wody (wielkość zależy od konkretnej konfiguracji wg NFPA 1901/1900 i polityki miasta) oraz zapas węży zasilających i linii natarciowych.",
      "Na czele obsady stoi Company Officer (Captain lub Lieutenant), pojazdem i pompą steruje Driver / Engineer (Apparatus Operator), a z przodu działa rota strażaków (Nozzleman / Firefighter). W realiach dużych aglomeracji takich jak LAFD czy LACoFD Engine bardzo często stanowi jednocześnie pierwszą pomoc medyczną BLS.",
      "W systemie FiveM RP Engine 18 jest głównym koniem roboczym stacji — to od niego zaczyna się większość interwencji pożarowych, komunikacyjnych i medycznych."
    ],
    purpose:
      "Natychmiastowe dostarczenie sił gaśniczych, budowa zaopatrzenia wodnego, rozwinięcie linii gaśniczych oraz pierwsza interwencja ratowniczo-medyczna.",
    whenToUse: [
      "Każdy pożar strukturalny, pojazdu lub obiektu na terenie zurbanizowanym.",
      "Zdarzenia drogowe jako pojazd osłonowy (Blocker) oraz zabezpieczenie przeciwpożarowe.",
      "Wezwania medyczne jako jednostka szybkiego dotarcia BLS (First Responder).",
      "Alarmy automatyczne, wycieki gazu i zdarzenia lokalne wymagające pierwszej oceny (Size-Up)."
    ],
    equipment: [
      { name: "Wbudowana pompa pożarnicza oraz zbiornik wody (wg specyfikacji departamentu)", note: "Nie podajemy zmyślonych liczb GPM/galonów — konfiguracja zależy od normy NFPA 1901/1900." },
      { name: "Linie natarcia i węże zasilające (Crosslays, LDH / Supply Hose)", note: "Do szybkiego natarcia i zasilania z hydrantu." },
      { name: "Kompletne aparaty SCBA dla załogi", linkId: "cat03-scba" },
      { name: "Zestaw 'The Irons' i narzędzia ręczne", linkId: "cat03-halligan-tool" },
      { name: "Torba medyczna BLS + defibrylator AED", linkId: "cat03-medical-kit-ems" },
      { name: "Kamera termowizyjna i detektor gazów", linkId: "cat03-thermal-camera" }
    ],
    flowchart: {
      title: "Standardowe rozmieszczenie Fire Engine przy pożarze budynku",
      nodes: [
        { id: "fe1", label: "Dyspozycja na pożar obiektu — wyjazd Engine 18", type: "start" },
        { id: "fe2", label: "Dojazd do zdarzenia i wstępny Size-Up", type: "process", detail: "Przekaż typ budynku, widoczny dym/ogień i załóż tymczasowe dowodzenie." },
        { id: "fe3", label: "Czy pożar przekracza możliwości samego zbiornika pokładowego?", type: "decision", yesTo: "fe4", noTo: "fe5" },
        { id: "fe4", label: "Zapewnij zasilanie z hydrantu (Forward / Reverse Lay) lub Water Tender", type: "warning" },
        { id: "fe5", label: "Rozwiń linię natarcia i wykonaj bezpieczne wejście (2-In / 2-Out)", type: "process" },
        { id: "fe6", label: "Zostaw wolne miejsce dla drabiny (Truck) od frontu obiektu!", type: "process" },
        { id: "fe7", label: "Stabilne zasilanie wodne i prowadzenie akcji gaśniczej", type: "end" }
      ]
    },
    steps: [
      {
        title: "Ustawienie pojazdu (Apparatus Placement)",
        desc: "Pozostaw wolne stanowisko blisko fasady dla Ladder Truck / Truck Company (tzw. 'give up the front of the building' dla drabiny!). Zatrzymaj wóz w bezpiecznej odległości od strefy zawalenia.",
        checklist: [
          "Droga dojazdu dla kolejnych jednostek i karetek pozostaje przejezdna.",
          "Dostęp do panelu pompy od strony wygodnej dla operatora."
        ]
      },
      {
        title: "Przejście na wodę i budowa zasilania",
        desc: "Engineer uruchamia pompę i obserwuje ciśnienie. Pierwsza rota rozwija wstępnie złożoną linię (preconnect) ze zbiornika, a przy większym pożarze kolejna jednostka lub hydrant natychmiast ją zasila.",
        checklist: [
          "Ciśnienie robocze potwierdzone okrzykiem/radiem ('Water on the line!').",
          "Wszystkie złącza dokręcone bez dużych przecieków."
        ]
      },
      {
        title: "Współpraca z Truck i Rescue",
        desc: "Podczas gdy Engine gasi pożar wodą, Truck realizuje wentylację i poszukiwania, a Rescue odpowiada za specjalistyczne wsparcie lub RIT.",
        checklist: [
          "Wyraźny podział zadań pod dowództwem IC.",
          "Stały meldunek o stanie wody i powietrza."
        ]
      }
    ],
    table: {
      caption: "Różnice między trzema podstawowymi typami wozów miejskich",
      headers: ["Typ pojazdu", "Pompa i woda", "Drabina wysięgnikowa", "Główna rola"],
      rows: [
        ["Fire Engine", "TAK (rdzeń pojazdu)", "Nie (tylko przenośne)", "Gaszenie wodą, linie natarcia, zasilanie hydrantowe"],
        ["Ladder Truck", "Zwykle nie (wyjątkiem jest Quint)", "TAK (aerial/tower)", "Ratowanie z wysokości, wentylacja dachowa, dostęp"],
        ["Rescue / Heavy Rescue", "Nie", "Nie", "Ratownictwo techniczne, USAR, wsparcie RIT i ciężki sprzęt"]
      ]
    },
    safety: {
      level: "warning",
      title: "Bezpieczeństwo pracy przy Fire Engine",
      items: [
        "Wąż pod ciśnieniem może uderzyć lub przewrócić strażaka podczas nagłego otwarcia prądownicy — zawsze trzymaj linię stabilnie.",
        "Nie blokuj całego frontu płonącego budynku, jeśli spodziewasz się dojazdu Ladder Truck potrzebującego miejsca na podpory.",
        "Zbiornik własny wystarcza jedynie na ograniczony czas intensywnego podawania wody — w większych pożarach zawsze zabezpiecz stałe zasilanie!"
      ]
    },
    rpExample: {
      title: "Pierwszy dojazd Engine 18 na pożar domu",
      dispatch: "Dispatch: Engine 18, Truck 18, Battalion 1 — reported residential structure fire.",
      radio: [
        "Engine 18: Engine 18 on scene, two-story wood frame, heavy black smoke from garage. Establishing temporary Command, pulling attack line from tank."
      ],
      narrative: [
        "Kierowca mija środek fasady, zostawiając miejsce dla nadjeżdżającego Truck 18, i zatrzymuje się w bezpiecznej strefie.",
        "Engineer włącza pompę przy wozie, podczas gdy kapitan ze strażakiem w pełnym PPE/SCBA rozciągają linię gaśniczą i zabezpieczają hydrant."
      ],
      rpNote: "Unikaj wymyślania konkretnych liczb typu 'mam 1250 galonów i 2000 GPM' w RP, jeśli nie masz takiej specyfikacji serwera — skup się na realnym zarządzaniu zasilaniem z hydrantu."
    },
    commonMistakes: [
      "Parkowanie Engine 18 dokładnie na wprost drzwi i blokowanie dojazdu dla drabiny mechanicznej.",
      "Rozpoczęcie dużego natarcia wewnętrznego bez jakiegokolwiek planu zasilania z hydrantu.",
      "Zapominanie o zaciągnięciu hamulca postojowego, klinach pod koła i załączeniu trybu pompy.",
      "Praca załogi bez aparatów SCBA przy pożarze samochodu lub śmietnika."
    ],
    relatedIds: ["cat04-ladder-truck", "cat04-truck-company", "cat04-water-tender", "cat04-wildland-engine", "cat03-scba"],
    sourceIds: ["nfpa_1901", "nfpa_1710", "lafd", "safd_rp"]
  },
  {
    id: "cat04-ladder-truck",
    categoryId: "cat-04",
    code: "4.2",
    title: "Ladder Truck (Wóz drabinowy / Aerial)",
    shortTitle: "Ladder Truck",
    badge: "Wóz Drabiniasty • NFPA 1901",
    standardType: "real",
    tags: ["Ladder", "Ladder Truck", "aerial", "drabina mechaniczna", "tower ladder", "tiller", "wentylacja", "wysokość"],
    summary:
      "Pojazd specjalistyczny wyposażony w hydrauliczną drabinę wysięgnikową lub kosz (Aerial Ladder / Tower Ladder) oraz szeroki zestaw drabin przenośnych, narzędzi wyważających i sprzętu wentylacyjnego. Kluczowy dla dostępu na wyższe kondygnacje i ewakuacji z okien lub dachów.",
    photoId: "veh_ladder_truck",
    vehicleMeta: {
      category: "Drabiniasty",
      callsignExample: "Ladder 18 / Truck 18",
      crew: "Zazwyczaj 4 osoby (zależnie od departamentu i standardu NFPA 1710)",
      primaryRole: "Dostęp na wyższe piętra i dachy, ratownictwo wysokościowe, wentylacja pionowa/pozioma oraz wsparcie taktyczne w postaci Master Stream z góry.",
      differences: [
        "W przeciwieństwie do Fire Engine klasyczny Ladder Truck nie posiada pompy pożarniczej ani dużego zbiornika (hybryda łącząca pompę i drabinę nazywa się Quint).",
        "Występuje m.in. jako straight-stick (prosta drabina), tower/platform (z koszem) lub tiller/tractor-drawn aerial (ciągnik siodłowy z tylnym kierującym dla lepszej zwrotności).",
        "W porównaniu do pojęcia 'Truck Company' artykuł ten opisuje sam typ pojazdu i jego konstrukcję drabinową."
      ],
      limitations: [
        "Wymaga twardego, płaskiego podłoża i znacznej szerokości do rozłożenia podpór (outriggers).",
        "Duża masa i wymiary — nie nadaje się do wąskich szlaków leśnych, miękkiej ziemi ani niskich wiaduktów.",
        "Niebezpieczeństwo kontaktu wysięgnika z napowietrznymi liniami energetycznymi!"
      ],
      typicalTasks: [
        "Rozkładanie drabiny do okien i dachów płonących budynków wielopiętrowych.",
        "Ewakuacja uwięzionych mieszkańców z wyższych pięter (Aerial Rescue).",
        "Tworzenie stanowiska dla działka wodnego z góry (Elevated Master Stream — zasilane przez wóz Engine!).",
        "Wsparcie oświetleniem sceny oraz ciężkim sprzętem do cięcia i wyważania."
      ],
      useExamples: [
        "Podstawienie wysięgnika pod okno na 4. piętrze hotelu podczas ewakuacji.",
        "Wprowadzenie załogi z piłami na dach magazynu do wykonania wentylacji pionowej.",
        "Zrzucenie wody z działka koszowego (Ladder Pipe) podczas defensywnego pożaru hali."
      ]
    },
    basicInfo: [
      "Ladder Truck to największy i najdłuższy pojazd liniowy w miejskim garnizonie pożarniczym. Został zaprojektowany przede wszystkim z myślą o dostępie powyżej zasięgu drabin przenośnych, ewakuacji osób oraz bezpiecznej pracy na dachach.",
      "Do bezpiecznej pracy wysięgnika konieczne jest wypoziomowanie pojazdu na wysuwanych podporach hydraulicznych (outriggers/stabilizers). Zasięg i udźwig drabiny zawsze zależą od konkretnego modelu (dane producenta oraz NFPA 1901/1900) — nigdy nie wolno przekraczać kątów pracy ani dopuszczalnego obciążenia przęsła.",
      "Zasilanie działka wodnego zamontowanego na końcu drabiny (Elevated Master Stream) zapewnia współpracujący wóz Engine poprzez podpięte linie zasilające."
    ],
    purpose:
      "Zapewnienie dostępu na wysokość, ewakuacji osób z wyższych kondygnacji, bezpiecznej pracy wentylacyjnej oraz podawania wody z góry w działaniach defensywnych.",
    whenToUse: [
      "Pożary budynków wielopiętrowych, hoteli, biurowców i bloków mieszkalnych.",
      "Sytuacje wymagające dostępu na dach płaski lub stromy w celu wentylacji.",
      "Działania defensywne wymagające wysokiego punktu podawania wody (zasilanie przez Engine).",
      "Ratowanie osób z balkonów, okien lub trudno dostępnych miejsc."
    ],
    equipment: [
      { name: "Drabina hydrauliczna (Aerial / Tower Ladder) z podporami", note: "Zasięg i obciążenie zależne od modelu wg NFPA 1901/1900." },
      { name: "Zestaw drabin przenośnych (Ground Ladders)", note: "Na wypadek braku miejsca na rozłożenie wysięgnika." },
      { name: "Piły do wentylacji dachowej i narzędzia do wyważania", linkId: "cat03-forcible-entry" },
      { name: "Aparaty SCBA, kamery TIC i radiostacje", linkId: "cat03-scba" },
      { name: "Działko wodne na wysięgniku (Ladder Pipe)", note: "Wymaga zasilania z pompy wozu Engine!" }
    ],
    flowchart: {
      title: "Bezpieczne rozłożenie Ladder Truck na miejscu pożaru",
      nodes: [
        { id: "lt1", label: "Przyjazd Ladder Truck na miejsce zdarzenia", type: "start" },
        { id: "lt2", label: "Sprawdź nad głową linie energetyczne, drzewa i nachylenie terenu!", type: "warning" },
        { id: "lt3", label: "Czy jest twarde, wolne od przeszkód miejsce na podpory (outriggers)?", type: "decision", yesTo: "lt4", noTo: "lt5" },
        { id: "lt4", label: "Zaciągnij hamulce, podłóż podkładki i rozłóż podpory do pełna", type: "process" },
        { id: "lt5", label: "Zmień pozycję pojazdu lub użyj drabin przenośnych (Ground Ladders)", type: "process" },
        { id: "lt6", label: "Wysuń drabinę do celu — zachowaj bezpieczną odległość od kabli i ognia", type: "process" },
        { id: "lt7", label: "Bezpieczna ewakuacja / dostęp na dach / Elevated Master Stream", type: "end" }
      ]
    },
    steps: [
      {
        title: "Skanowanie strefy nad i pod wozem",
        desc: "Zanim wysuniesz podpory, sprawdź studzienki kanalizacyjne (mogą się zarwać!) i miękkie trawniki. Nad pojazdem poszukaj przewodów wysokiego napięcia.",
        checklist: [
          "Podkłady (cribbing pads) zawsze pod stopami podpór.",
          "Potwierdzone bezpieczne oddalenie od przewodów energetycznych."
        ]
      },
      {
        title: "Wypoziomowanie i aktywacja układu hydraulicznego",
        desc: "Po włączeniu PTO rozłóż w pełni podpory zgodnie z instrukcją producenta, upewniając się, że nikt nie stoi na linii ich ruchu.",
        checklist: [
          "Okrzyk ostrzegawczy przed wysuwaniem podpór.",
          "Wskaźniki poziomowania i blokad na zielonym polu."
        ]
      },
      {
        title: "Bezpieczne manewrowanie drabiną",
        desc: "Unikaj gwałtownego zatrzymywania pod obciążeniem i nigdy nie opieraj przęsła o krawędź budynku w sposób nieprzewidziany dla typu konstrukcji.",
        checklist: [
          "Operator utrzymuje stały kontakt wzrokowy i radiowy z załogą na końcu drabiny.",
          "W razie użycia wody — potwierdzone zasilanie z Engine."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zasady życia przy pracy wysięgnikiem",
      items: [
        "Kontakt lub łuk elektryczny z przewodami wysokiego napięcia błyskawicznie zabija operatora i załogę na drabinie!",
        "Stawianie podpór na krawędzi studzienki lub miękkim poboczu grozi przewróceniem całego pojazdu.",
        "Nie używaj działka z drabiny nad nieewakuowanymi ratownikami wewnątrz — woda może przyspieszyć zawalenie dachu."
      ]
    },
    rpExample: {
      title: "Rozłożenie drabiny do okna na 3. piętrze",
      dispatch: "Dispatch: Truck 18, report of occupant trapped at third-floor window.",
      radio: [
        "Truck 18: Truck 18 taking the front of the building, checking overhead wires — setting outriggers for aerial rescue."
      ],
      narrative: [
        "Kierowca korzysta z miejsca pozostawionego przez Engine 18 przed fasadą. Obserwuje przewody uliczne i ostrożnie rozstawia podpory na twardym asfalcie.",
        "Jeden strażak operuje konsolą przy wozie, a drugi wchodzi po stopniach na 3. piętro z zabezpieczeniem i pomaga uwięzionej osobie zejść bezpiecznie na dół."
      ],
      rpNote: "Nawiązanie do patrzenia w górę ('checking overhead wires') oraz rozkładania podpór na asfalcie czyni rozgrywkę drabiną bardzo wiarygodną."
    },
    commonMistakes: [
      "Rozkładanie drabiny bez sprawdzenia obecności linii energetycznych nad pojazdem.",
      "Praca bez pełnego wysunięcia podpór stabilizacyjnych i podkładów pod stopy.",
      "Zakładanie, że każdy Ladder Truck ma własny wielki zbiornik wody (od tego jest Engine lub Quint).",
      "Wjeżdżanie ciężką drabiną na leśne szlaki lub nieutwardzone pobocza."
    ],
    relatedIds: ["cat04-truck-company", "cat04-fire-engine", "cat04-rescue-truck", "cat03-forcible-entry"],
    sourceIds: ["nfpa_1901", "nfpa_1710", "lafd", "lacofd"]
  },
  {
    id: "cat04-truck-company",
    categoryId: "cat-04",
    code: "4.3",
    title: "Truck Company (Załoga / Jednostka wsparcia taktycznego)",
    shortTitle: "Truck Company",
    badge: "Funkcja Taktyczna • NFPA 1710",
    standardType: "real",
    tags: ["Truck Company", "Truck 18", "wentylacja", "search and rescue", "forcible entry", "L-O-V-E-R-S", "podział ról"],
    summary:
      "W amerykańskiej straży pożarnej 'Truck Company' oznacza zarówno pojazd klasy drabinowej, jak i przede wszystkim zestaw wyspecjalizowanych zadań taktycznych wykonywanych przez jego załogę (tzw. Truck Work): wyważanie drzwi, poszukiwania, wentylację, otwieranie stropów oraz zabezpieczenie mediów.",
    photoId: "veh_truck_company",
    vehicleMeta: {
      category: "Drabiniasty / Taktyczny",
      callsignExample: "Truck 18",
      crew: "Zazwyczaj 4 osoby (z podziałem na pary: Inside Team i Outside Team / Roof Team)",
      primaryRole: "Tworzenie warunków do skutecznego gaszenia i przetrwania (wyszukiwanie, wentylacja, dostęp, oświetlenie, kontrola mediów).",
      differences: [
        "W przeciwieństwie do 'Engine Company' (który walczy z ogniem głównie wodą), 'Truck Company' wykonuje tzw. 'dry work' — prace bez linii gaśniczej.",
        "Może korzystać z wozu Ladder Truck, Tower Ladder, Tiller lub Quint — o jej statusie decyduje wyszkolenie i przydzielone funkcje.",
        "W porównaniu do Heavy Rescue koncentruje się przede wszystkim na pożarach budynków i klasycznym Truck Work, a nie ekstremalnym ratownictwie USAR."
      ],
      limitations: [
        "Nie zastępuje w pełni linii wodnej Engine — wejście do ognia musi być skoordynowane z gotowością wody.",
        "W rozbudowanych pożarach wymaga wyraźnego nadzoru IC nad wentylacją, aby nie pogorszyć warunków dla załogi wewnętrznej."
      ],
      typicalTasks: [
        "Forcible Entry — otwarcie wejścia dla Engine Company.",
        "Primary & Secondary Search — szybkie przeszukiwanie zadymionych pomieszczeń.",
        "Ventilation (pozioma i pionowa) — uwalnianie dymu i ciepła na polecenie IC.",
        "Utilities & Ladders — zakręcanie gazu/prądu, stawianie drabin ewakuacyjnych (Ground Ladders) i rozbiórka (Overhaul)."
      ],
      useExamples: [
        "Para Inside Team wchodzi w ślad za Engine, aby sprawdzić sypialnie pod kątem obecności dzieci.",
        "Para Outside Team stawia drabinę na tyłach domu (Side Charlie) i odcina dopływ gazu.",
        "Wspólne otwieranie sufitów podczas Overhaul za pomocą bosaków NY Hook."
      ]
    },
    basicInfo: [
      "Pojęcie 'Truck Company' jest jednym z najważniejszych elementów odróżniających amerykańską straż pożarną od modelu europejskiego. Tam, gdzie w jednym budynku równocześnie działają Engine 18 i Truck 18, panuje ścisły podział obowiązków: Engine zajmuje się wodą i ogniem, natomiast Truck wykonuje wszystko, co ułatwia dotarcie do ognia i uratowanie ludzi.",
      "Do zapamiętania zadań Truck Company strażacy w USA często używają akronimu L-O-V-E-R-S: Ladders (drabiny), Overhaul (rozbiórka), Ventilation (wentylacja), Entry (wyważanie), Rescue (poszukiwania/ratowanie) oraz Salvage / Security (ochrona mienia i mediów).",
      "Podział załogi na Inside Team (wyważanie i poszukiwania) oraz Outside Team (drabiny, odłączenie mediów i wentylacja) pozwala wykonać kilka kluczowych kroków równocześnie w pierwszych minutach pożaru."
    ],
    purpose:
      "Realizacja kompleksowych zadań taktycznych wspierających akcję gaśniczą Engine Company i zwiększających szansę na uratowanie poszkodowanych w budynku.",
    whenToUse: [
      "Każdy pożar strukturalny w budynku (Working Structure Fire).",
      "Interwencje wymagające siłowego wejścia, przeszukania dużego obiektu lub pracy na dachu.",
      "Sytuacje wymagające wentylacji mechanicznej lub pionowej oraz odłączenia mediów.",
      "Jako grupa wsparcia lub zespół RIT na większych zdarzeniach."
    ],
    equipment: [
      { name: "Zestaw 'The Irons' i sprzęt Forcible Entry", linkId: "cat03-forcible-entry" },
      { name: "Drabiny przenośne oraz wysięgnik drabinowy", linkId: "cat04-ladder-truck" },
      { name: "Kamera termowizyjna (TIC)", linkId: "cat03-thermal-camera" },
      { name: "Piły do wentylacji i narzędzia do otwierania ścian/sufitów", linkId: "cat03-hand-tools" },
      { name: "Klucze do zaworów gazu i sprzęt do wyłączania zasilania", note: "Utilities control." }
    ],
    flowchart: {
      title: "Koordynacja podziału zadań Truck Company (Inside / Outside)",
      nodes: [
        { id: "tc1", label: "Przydział Truck 18 do pożaru budynku", type: "start" },
        { id: "tc2", label: "Podział na parę Inside i parę Outside", type: "process" },
        { id: "tc3", label: "Czy jest potrzebne natychmiastowe wyważenie i poszukiwanie?", type: "decision", yesTo: "tc4", noTo: "tc5" },
        { id: "tc4", label: "Inside Team: Forcible Entry + Primary Search (z TIC)", type: "process" },
        { id: "tc5", label: "Outside Team: Ground Ladders + Utilities + gotowość do wentylacji", type: "process" },
        { id: "tc6", label: "Wentylację skoordynuj ZAWSZE z IC i rotą gaśniczą!", type: "warning", detail: "Nieskoordynowane otwarcie dachu/okna może zintensyfikować pożar." },
        { id: "tc7", label: "Raport 'All Clear' / zakończenie wentylacji i przejście do Overhaul", type: "end" }
      ]
    },
    steps: [
      {
        title: "Podział na Inside i Outside przed wyjściem z wozu",
        desc: "Kapitan na Trucku określa krótkim rozkazem, kto bierze The Irons i TIC do środka, a kto stawia drabiny i odcina media na zewnątrz.",
        checklist: [
          "Każda para ma sprawne radio i pełne PPE/SCBA.",
          "Potwierdzone stanowisko do wejścia."
        ]
      },
      {
        title: "Wyważenie i poszukiwania bez zakłócania linii gaśniczej",
        desc: "Po otwarciu drzwi kontroluj ich pozycję, przepuść linię wodną lub idź do przyległych pokoi, aby szybko wykonać Primary Search.",
        checklist: [
          "Regularny meldunek CAN do IC.",
          "Zamykanie drzwi za sobą w pomieszczeniach bez ognia (izolacja dymu)."
        ]
      },
      {
        title: "Skoordynowana wentylacja i ochrona mienia (Salvage)",
        desc: "Wykonaj wentylację pionową lub otwarcie okien dopiero po potwierdzeniu od dowódcy i Engine. Po ugaszeniu przykryj sprzęty lub wynieś wodę z budynku.",
        checklist: [
          "Okrzyk i meldunek przed otwarciem dachu.",
          "Sprawdzenie ukrytych przestrzeni podczas Overhaul."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa dla Truck Work",
      items: [
        "Praca bez linii wodnej wymaga jeszcze ściślejszego przestrzegania zasady zamykania drzwi i kontroli drogi ucieczki.",
        "Nie wybijaj okien 'samowolnie' bez uzgodnienia z IC i rotą wewnętrzną — zmiana przepływu powietrza potrafi zabić kolegów w korytarzu!",
        "Zawsze zapewniaj dwa niezależne sposoby zejścia z płonącego dachu (np. drabinę na dwóch bokach budynku)."
      ]
    },
    rpExample: {
      title: "Równoczesna praca Engine 18 i Truck 18",
      dispatch: "Dispatch: Working structure fire — Engine 18 and Truck 18 assigned.",
      radio: [
        "Truck 18: Command, Truck 18 on scene. Splitting crews — Inside Team for primary search floor 2, Outside Team securing gas and setting ground ladders Side Charlie.",
        "Command: Copy Truck 18. Hold vertical ventilation until Engine 18 confirms water on the seat of fire."
      ],
      narrative: [
        "Zamiast biec w pięć osób za jednym wężem, załoga Truck 18 od razu przejmuje swoje klasyczne zadania.",
        "W krótkim czasie budynek ma zabezpieczoną drogę ewakuacji z tyłu, odcięty gaz i rozpoczęte poszukiwanie w pokojach na piętrze."
      ],
      rpNote: "Pokazanie różnicy między zadaniami Engine Company (woda) a Truck Company (L-O-V-E-R-S) to jeden z największych wyznaczników jakości RP w tematyce USA."
    },
    commonMistakes: [
      "Bieganie załogi Truck Company przy tym samym wężu co Engine zamiast realizacji własnych zadań.",
      "Samowolne wybijanie okien przed pojawieniem się wody (brak koordynacji wentylacji).",
      "Pomijanie zakręcenia gazu/prądu oraz stawiania drabin rezerwowych z tyłu budynku.",
      "Mylenie roli Truck Company z samym pojazdem Ladder Truck."
    ],
    relatedIds: ["cat04-ladder-truck", "cat04-fire-engine", "cat04-rescue-truck", "cat03-forcible-entry", "cat03-thermal-camera"],
    sourceIds: ["nfpa_1710", "lafd", "usfa", "safd_rp"]
  },
  {
    id: "cat04-rescue-truck",
    categoryId: "cat-04",
    code: "4.4",
    title: "Rescue Truck (Wóz ratownictwa technicznego / Squad)",
    shortTitle: "Rescue Truck",
    badge: "Ratownictwo Techniczne • NFPA 1901 / 1670",
    standardType: "real",
    tags: ["Rescue", "Rescue Truck", "Squad", "ratownictwo techniczne", "extrication", "RIT", "hydraulic", "sprzęt ratowniczy"],
    summary:
      "Kompaktowy lub średni pojazd ratowniczy wypełniony sprzętem do ratownictwa technicznego, uwalniania osób z pojazdów (Extrication), stabilizacji oraz wsparcia RIT. Często określany też w poszczególnych departamentach jako Squad (szczególnie w konfiguracji bez dużej zabudowy USAR).",
    photoId: "veh_rescue_truck",
    vehicleMeta: {
      category: "Specjalistyczny / Ratowniczy",
      callsignExample: "Rescue 18 / Squad 18",
      crew: "Zazwyczaj 2–4 osoby (często przeszkolone w ratownictwie technicznym i EMS)",
      primaryRole: "Ratownictwo techniczne w ruchu drogowym, wsparcie zespołów RIT/RIC oraz szybkie dostarczenie specjalistycznych narzędzi bez zajmowania dużej przestrzeni.",
      differences: [
        "W przeciwieństwie do Fire Engine zazwyczaj nie posiada dużej pompy pożarniczej ani dużego zapasu węży gaśniczych.",
        "Od Heavy Rescue różni się mniejszą kubaturą zabudowy, lżejszym wyposażeniem (brak pełnego pakietu USAR, ciężkich podnośników pneumatycznych i dźwigów).",
        "W porównaniu do Ambulance (w niektórych regionach jak LAFD 'Rescue Ambulance' oznacza karetkę!) termin 'Rescue Truck' oznacza tu wóz ratownictwa technicznego."
      ],
      limitations: [
        "Brak możliwości samodzielnego gaszenia dużego pożaru (mały zapas środków gaśniczych lub tylko gaśnice).",
        "W przypadku zawalenia dużego budynku wymaga wsparcia jednostki Heavy Rescue / USAR.",
        "Nie służy do transportu pacjentów do szpitala."
      ],
      typicalTasks: [
        "Uwalnianie zakleszczonych osób w wypadkach drogowych (narzędzia hydrauliczne).",
        "Stabilizacja pojazdów osobowych i dostawczych.",
        "Pełnienie roli zespołu szybkiego reagowania RIT/RIC przy pożarach budynków.",
        "Pomoc w drobnych akcjach wysokościowych lub przestrzeniach zamkniętych (poziom Operations)."
      ],
      useExamples: [
        "Rozcinanie słupków i zdejmowanie dachu przy kolizji na skrzyżowaniu.",
        "Gotowość z zapasowym pakietem SCBA i narzędziami pod wejściem do płonącego magazynu jako RIT.",
        "Podparcie niestabilnej bramy garażowej przygniatającej pracownika."
      ]
    },
    basicInfo: [
      "Rescue Truck to mobilna skrzynka narzędziowa ukierunkowana na sytuacje, w których sama woda nie wystarcza. W większości departamentów USA nazwa 'Rescue' bez dopisku 'Ambulance' oznacza pojazd z narzędziami technicznymi i wykwalifikowaną obsługą (w odróżnieniu od systemu LAFD, gdzie karetki noszą miano Rescue Ambulance).",
      "Zabudowa takiego wozu wypełniona jest skrytkami na narzędzia hydrauliczne (nożyce, rozpieracze, ramy), kliny i podpory stabilizacyjne, piły tarczowe, podstawowy sprzęt linowy, poduszki niskociśnieniowe, a także dodatkowe pakiety SCBA i sprzęt RIT.",
      "Ze względu na mniejszy rozmiar od Heavy Rescue pojazd ten szybciej przeciska się przez zakorkowane centra miast i kręte drogi, docierając wcześnie do wypadków drogowych."
    ],
    purpose:
      "Szybkie dostarczenie specjalistycznego sprzętu i przeszkolonych ratowników do uwalniania poszkodowanych, stabilizacji oraz ochrony życia innych strażaków (RIT).",
    whenToUse: [
      "Wypadki drogowe z podejrzeniem zakleszczenia lub przewróceniem pojazdu.",
      "Pożary budynków jako wyznaczony zespół ratowniczy RIT/RIC.",
      "Uwięzienie ludzi w maszynach, windach lub drobnych zawaleniach.",
      "Wsparcie dla Engine i Truck w trudnych zadaniach dostępu."
    ],
    equipment: [
      { name: "Zestaw narzędzi hydraulicznych (Spreader, Cutter, Ram)", linkId: "cat03-hydraulic-rescue-tools" },
      { name: "Kliny i podpory stabilizacyjne (Cribbing / Struts)", note: "Podstawa bezpiecznego cięcia aut." },
      { name: "Zestaw RIT Pack (butla zapasowa + maska/wąż do podania powietrza koledze)", linkId: "cat03-scba" },
      { name: "Zestaw medyczny Trauma / BLS", linkId: "cat03-medical-kit-ems" },
      { name: "Piły ratownicze, sprzęt wyważający i kamery TIC", linkId: "cat03-thermal-camera" }
    ],
    flowchart: {
      title: "Rola Rescue Truck na miejscu wypadku lub pożaru",
      nodes: [
        { id: "rt1", label: "Dyspozycja Rescue Truck (Wypadek vs Pożar)", type: "start" },
        { id: "rt2", label: "Czy zdarzenie to pożar budynku (przydział RIT)?", type: "decision", yesTo: "rt3", noTo: "rt4" },
        { id: "rt3", label: "Rozstaw plandekę RIT z zestawem SCBA i narzędziami przy bezpiecznym wejściu", type: "process", detail: "Wykonaj rekonesans 360° drogi wyjścia i monitoruj kanał taktyczny." },
        { id: "rt4", label: "Wypadek: stabilizacja pojazdu, ocena EV/airbag i ochrona pacjenta", type: "process" },
        { id: "rt5", label: "Czy występuje uwięzienie lub ciężka konstrukcja ponad możliwości?", type: "decision", yesTo: "rt6", noTo: "rt7" },
        { id: "rt6", label: "Wezwij wsparcie Heavy Rescue / USAR", type: "warning" },
        { id: "rt7", label: "Uwolnij pacjenta / utrzymaj gotowość RIT do końca zagrożenia", type: "end" }
      ]
    },
    steps: [
      {
        title: "Wyłożenie strefy narzędziowej (Tool Staging)",
        desc: "Na miejscu wypadku rozłóż płachtę w bezpiecznym miejscu i zgromadź na niej narzędzia hydrauliczne, kliny oraz osłony pacjenta.",
        checklist: [
          "Droga dojazdu karetek nie jest zablokowana.",
          "Dobre oświetlenie nocne strefy roboczej."
        ]
      },
      {
        title: "Wykonanie stabilizacji przed dostępem",
        desc: "Zanim uruchomisz nożyce, zabezpiecz koła, postaw podpory i wyłącz zasilanie pojazdu. Współpracuj z zespołem Engine zabezpieczającym linię przeciwpożarową.",
        checklist: [
          "Wykonano Peel and Peek przed cięciem słupków.",
          "Ochrona oczu i twarzy u wszystkich ratowników."
        ]
      },
      {
        title: "Zadania RIT podczas pożaru",
        desc: "Jako zespół RIT nie angażuj się w gaszenie! Czekaj w pełnym PPE w gotowości z RIT Pack, Halliganem, piłą i kamerą TIC, śledząc meldunki na radiu.",
        checklist: [
          "Zespół wie dokładnie, gdzie pracują poszczególne roty.",
          "Gotowość wejścia w ciągu kilkunastu sekund po ogłoszeniu MAYDAY."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo załogi Rescue Truck",
      items: [
        "W przypadku kolizji zawsze wymagaj wozu osłonowego (Engine / policja) chroniącego przed ruchem drogowym.",
        "Zespół RIT nie może 'pomagać przy noszeniu węża' — w razie MAYDAY musi być wypoczęty i natychmiast gotowy do wejścia.",
        "Nie myl nazwy Rescue Truck z ambulansem transportowym podczas zgłaszania jednostek na radiu."
      ]
    },
    rpExample: {
      title: "Wypadek z zakleszczonym kierowcą i rolą RIT",
      dispatch: "Dispatch: Engine 18, Rescue 18, Ambulance 18 — collision with entrapment.",
      radio: [
        "Rescue 18: On scene, confirming one occupant pinned in driver seat. Stabilizing vehicle and setting up hydraulic spreaders."
      ],
      narrative: [
        "Rescue 18 parkuje za osłoną ustawionego ukośnie Engine 18. Załoga szybko rozkłada podpory i płachtę z narzędziami.",
        "Dzięki współpracy z ratownikami medycznymi z Ambulance 18 pacjent zostaje osłonięty i bezpiecznie ewakuowany po otwarciu boku auta."
      ],
      rpNote: "Dobrą praktyką w RP jest krótkie zaznaczenie różnicy: Rescue 18 przywozi sprzęt i wycina blachę, Ambulance 18 przejmuje pacjenta i transportuje."
    },
    commonMistakes: [
      "Mylenie pojazdu Rescue Truck z karetką (Rescue Ambulance).",
      "Rozpoczynanie cięcia karoserii bez wcześniejszej stabilizacji pojazdu.",
      "Angażowanie zespołu RIT do zwykłego gaszenia lub otwierania okien.",
      "Zastawianie drogi podjazdu ambulansu do poszkodowanego."
    ],
    relatedIds: ["cat04-heavy-rescue", "cat04-fire-engine", "cat04-ambulance", "cat03-hydraulic-rescue-tools"],
    sourceIds: ["nfpa_1901", "nfpa_1670", "lafd", "safd_rp"]
  },
  {
    id: "cat04-heavy-rescue",
    categoryId: "cat-04",
    code: "4.5",
    title: "Heavy Rescue (Ciężki wóz ratownictwa technicznego / USAR)",
    shortTitle: "Heavy Rescue",
    badge: "Specjalistyczne USAR • NFPA 1901 / 2500",
    standardType: "real",
    tags: ["Heavy Rescue", "USAR", "collapse", "trench", "confined space", "high angle", "wypadek ciężarówki", "podpory"],
    summary:
      "Najcięższy specjalistyczny wóz ratowniczy w garnizonie, przewożący potężne wyposażenie do najtrudniejszych operacji: zawaleń budynków (Collapse), wykopów (Trench), przestrzeni zamkniętych, wypadków ciężarówek i autobusów oraz ratownictwa wysokościowego.",
    photoId: "veh_heavy_rescue",
    vehicleMeta: {
      category: "Specjalistyczny / USAR",
      callsignExample: "Heavy Rescue 18",
      crew: "Zazwyczaj 4–6 wyspecjalizowanych ratowników (Technician level)",
      primaryRole: "Wykonywanie najbardziej skomplikowanych operacji ratownictwa technicznego, ciężkiej stabilizacji i akcji USAR (Urban Search and Rescue).",
      differences: [
        "W porównaniu do lekkiego Rescue Truck ma wielokrotnie większą przestrzeń magazynową, ciężkie podpory pneumatyczne/hydrauliczne, drewno do stempli (shoring), generatory i systemy łączności.",
        "Nie służy do gaszenia pożarów i nie ma dużej pompy ani drabiny mechanicznej.",
        "Jego załoga posiada wyższy poziom certyfikacji technicznej (NFPA 1670/2500 Technician)."
      ],
      limitations: [
        "Duży ciężar i rozmiary ograniczają dojazd w bardzo wąskie uliczki i miękkie tereny poza drogami.",
        "Jest to zasób rzadki i cenny w całym mieście/hrabstwie — nie wysyła się go do błahych kolizji czy zwykłych otwarć mieszkań.",
        "Sama obecność pojazdu nie wystarcza bez przeszkolonej załogi i wsparcia inżynierów/dźwigów przy dużych katastrofach."
      ],
      typicalTasks: [
        "Wypadki z udziałem ciężarówek, autobusów, pociągów lub samolotów.",
        "Katastrofy budowlane, osunięcia ziemi i ratownictwo w wykopach (Trench Rescue).",
        "Ratownictwo wysokościowe i w przestrzeniach zamkniętych (Confined Space / High Angle).",
        "Ciężkie podnoszenie i stabilizacja przy użyciu poduszek wysokociśnieniowych oraz podpór mechanicznych."
      ],
      useExamples: [
        "Podnoszenie przewróconego autobusu miejskiego na poduszkach pneumatycznych przy użyciu ciężkich podpór.",
        "Stemplowanie naruszonej ściany po uderzeniu ciężarówki w budynek.",
        "Budowa układu linowego do ewakuacji rannego robotnika z głębokiego szybu."
      ]
    },
    basicInfo: [
      "Heavy Rescue stanowi elitę technicznego zaplecza straży pożarnej w Stanach Zjednoczonych. W dużych departamentach takie jednostki są rzadkie i często stacjonują jedynie w wybranych strategicznych remizach, obsługując całe dzielnice lub hrabstwo.",
      "Na pokładzie znajdują się m.in.: ciężkie poduszki pneumatyczne (Airbags), zestawy stempli i rozpór do wykopów oraz budynków (Paratech / Shore), piły do betonu i stali (w tym diamentowe), kamery wziernikowe i sprzęt sejsmiczny do szukania ofiar pod gruzem, wciągarki, oświetlenie masztowe, zaawansowane zestawy linowe i aparaty oddechowe do pracy długotrwałej.",
      "Z uwagi na złożoność operacji Heavy Rescue blisko współpracuje z Battalion Chief, ekspertami inżynierii budowlanej oraz jednostkami Air & Light i Command."
    ],
    purpose:
      "Zapewnienie najwyższego poziomu technicznego wsparcia ratowniczego podczas katastrof, wypadków masowych pojazdów ciężkich oraz specjalistycznych akcji USAR.",
    whenToUse: [
      "Zawalenie budynku (Structural Collapse) lub osunięcie wykopu (Trench).",
      "Poważny wypadek autobusu, cysterny, pociągu lub ciężarówki z osobami uwięzionymi.",
      "Złożone ratownictwo linowe (High Angle) lub przestrzenie zamknięte (Confined Space).",
      "Sytuacje, w których zwykły Rescue Truck lub Engine nie dysponuje odpowiednią siłą i sprzętem."
    ],
    equipment: [
      { name: "Poduszki pneumatyczne (wysoko- i niskociśnieniowe)", note: "Do bezpiecznego podnoszenia ciężarówek i płyt betonowych." },
      { name: "Systemy stabilizacji ciężkiej i podpór (Struts / Shoring)", note: "Wymagają wyszkolenia technicznego." },
      { name: "Narzędzia hydrauliczne ciężkiej klasy i piły do betonu", linkId: "cat03-hydraulic-rescue-tools" },
      { name: "Sprzęt do ratownictwa linowego i przestrzeni zamkniętych", note: "Statywy, wciągarki, detektory." },
      { name: "Wbudowany generator i maszt oświetleniowy", note: "Wsparcie nocne przy długotrwałych działaniach." }
    ],
    flowchart: {
      title: "Włączenie Heavy Rescue do skomplikowanej operacji ratowniczej",
      nodes: [
        { id: "hr1", label: "Wezwanie Heavy Rescue (Katastrofa / Ciężki wypadek / USAR)", type: "start" },
        { id: "hr2", label: "Odbiór odprawy od IC i strefy Staging", type: "process" },
        { id: "hr3", label: "Czy teren jest ustabilizowany i bezpieczny od gazu/prądu/wtórnego zawalenia?", type: "decision", yesTo: "hr4", noTo: "hr5" },
        { id: "hr4", label: "Rozpocznij budowę podpór, dostęp techniczny i monitoring atmosfery", type: "process" },
        { id: "hr5", label: "Zatrzymaj wejście! Najpierw strefa bezpieczeństwa, wyłączenie mediów i stabilizacja", type: "warning" },
        { id: "hr6", label: "Koordynacja z Safety Officer, EMS i ewentualnymi inżynierami", type: "process" },
        { id: "hr7", label: "Bezpieczne uwolnienie poszkodowanych i przekazanie medyczne", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczne ustawienie i odprawa techniczna",
        desc: "Zaparkuj poza strefą bezpośredniego zagrożenia zawaleniem, jednocześnie blisko miejsca pracy ze względu na ciężar przenoszonych podpór.",
        checklist: [
          "Wyznaczony oficer ds. bezpieczeństwa (Safety Officer).",
          "Ustanowiony kanał taktyczny i plan awaryjny (Sygnał ewakuacji: długie sygnały klaksonem!)."
        ]
      },
      {
        title: "Podnoszenie kontrolowane zasadą 'Lift an Inch, Crib an Inch'",
        desc: "Nigdy nie polegaj wyłącznie na ciśnieniu powietrza w poduszkach lub hydraulice — każdą podniesioną partię ciężaru natychmiast podpieraj drewnianym lub mechanicznym klinowaniem (Cribbing).",
        checklist: [
          "Żaden ratownik nie wkłada kończyn pod niepodparty ładunek.",
          "Jedna osoba dowodzi podnoszeniem (komendy głośne i jednoznaczne)."
        ]
      },
      {
        title: "Dokumentacja i rotacja zmęczonej załogi",
        desc: "Długotrwałe operacje USAR wymagają regularnych przerw (Rehab), uzupełniania powietrza i wymiany zużytych narzędzi.",
        checklist: [
          "Współpraca z Air and Light Unit oraz Support Vehicle.",
          "Przegląd i czyszczenie lin oraz poduszek po akcji."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia najwyższego stopnia w akcjach USAR",
      items: [
        "Wtórne zawalenie może zasypać ratowników bez ostrzeżenia — zawsze wyznacz obserwatora (Safety/Lookout) i utrzymuj drogę odwrotu.",
        "Naruszenie zasady 'Lift an Inch, Crib an Inch' przy podnoszeniu ciężarówki lub ściany grozi śmiertelnym zmiażdżeniem.",
        "Wyczerpanie ratowników w działaniach kilkugodzinnych jest równie groźne jak sam wypadek — wymuszaj rotację."
      ]
    },
    rpExample: {
      title: "Przewrócony autobus na autostradzie międzystanowej",
      dispatch: "Dispatch: Heavy Rescue 18 requested to assist Engine 18 and Rescue 18 — overturned transit bus with multiple pinned.",
      radio: [
        "Heavy Rescue 18: Heavy Rescue 18 on scene, reporting to Command. Bringing air bags and heavy stabilization struts."
      ],
      narrative: [
        "Zwykłe wozy zabezpieczają wyciek i segregują rannych (triage), natomiast załoga Heavy Rescue 18 buduje profesjonalną stabilizację ciężkiego pojazdu.",
        "Ratownicy podnoszą bok autobusu małymi etapami, stale podkładając kliny ('Lift an inch, crib an inch'), umożliwiając bezpieczne wydobycie pasażerów."
      ],
      rpNote: "Nie używaj Heavy Rescue jako taksówki na drobne kolizje — zarezerwowanie go na poważne wypadki, zawalenia i akcje specjalne wzmacnia realizm serwera."
    },
    commonMistakes: [
      "Dysponowanie Heavy Rescue do zwykłych kolizji i otwierania prostych drzwi.",
      "Praca pod ładunkiem podniesionym wyłącznie na poduszce pneumatycznej bez stabilizacji klinami.",
      "Brak wyznaczonego sygnału ewakuacji przy działaniach na gruzowisku.",
      "Ignorowanie kompetencji — zaawansowany USAR wymaga specjalistycznego wyszkolenia."
    ],
    relatedIds: ["cat04-rescue-truck", "cat04-command-vehicle", "cat04-air-light-unit", "cat03-hydraulic-rescue-tools"],
    sourceIds: ["nfpa_1901", "nfpa_1670", "fema_nims", "lafd"]
  },
  {
    id: "cat04-battalion-chief-vehicle",
    categoryId: "cat-04",
    code: "4.6",
    title: "Battalion Chief Vehicle (Pojazd dowódcy batalionu)",
    shortTitle: "Battalion Chief",
    badge: "Dowodzenie • ICS / NIMS",
    standardType: "real",
    tags: ["Battalion Chief", "BC", "Battalion 1", "SUV", "dowódca batalionu", "Incident Command", "IC", "command buggy"],
    summary:
      "Szybki pojazd terenowy (najczęściej duży SUV lub pick-up z zabudowaną skrzynią dowódczą tzw. Command Buggy), którym porusza się dowódca batalionu (Battalion Chief). Służy do szybkiego dotarcia na miejsce większej interwencji i przejęcia roli Incident Commander (IC).",
    photoId: "veh_battalion_chief",
    vehicleMeta: {
      category: "Dowódczy",
      callsignExample: "Battalion 1 / BC 18",
      crew: "Zazwyczaj 1–2 osoby (Battalion Chief oraz opcjonalnie Driver/Aide / Incident Tech)",
      primaryRole: "Przejęcie dowodzenia operacyjnego (IC), ocena sytuacji strategicznej, przydział zadań (Assignments) oraz nadzór nad bezpieczeństwem wszystkich jednostek batalionu.",
      differences: [
        "Nie jest to pojazd gaśniczy ani medyczny — nie posiada pompy, dużych drabin ani miejsca na nosze.",
        "Od dużego Command Vehicle (Mobile Command Post) różni się mobilnością i szybkością: służy do natychmiastowego objęcia dowodzenia w pierwszych minutach akcji.",
        "Na wyposażeniu ma wysuwaną tablicę taktyczną (Command Board), radiostacje wielopasmowe, dokumentację obiektów i sprzęt Accountability."
      ],
      limitations: [
        "Ograniczona przestrzeń w środku — podczas bardzo dużych katastrof wieloagencyjnych wymaga wsparcia dużego Command Vehicle.",
        "Mały zapas sprzętu fizycznego (najwyżej podstawowy zestaw medyczny, mała gaśnica, SCBA do inspekcji i megafon)."
      ],
      typicalTasks: [
        "Przejęcie dowodzenia (Transfer of Command) od pierwszego przybyłego Engine Captain.",
        "Wykonanie strategicznego obchodu 360° i ustalenie strategii (Offensive vs Defensive).",
        "Wzywanie dodatkowych alarmów (2nd Alarm, Brush Strike Team, HazMat).",
        "Koordynacja Unified Command z LSPD, LSSD, SAHP i innymi służbami."
      ],
      useExamples: [
        "Zorganizowanie stanowiska dowodzenia (Command Post) przed płonącym blokiem mieszkalnym.",
        "Nadzorowanie pracy 4–6 wozów podczas wypadku wielopojazdowego na autostradzie.",
        "Codzienna inspekcja i nadzór nad gotowością podległych remiz w batalionie."
      ]
    },
    basicInfo: [
      "Pojazd Battalion Chief (potocznie nazywany 'Buggy') jest mobilnym biurem taktycznym na kołach. W tylnej części pojazdu (Command Box) zamontowana jest wysuwana tablica z magnesami/arkuszami ICS, systemem śledzenia załóg (Accountability Board / Passport Tags), zestawem radiostacji na różne kanały (Dispatch, Command, Tactical, Air-to-Ground) oraz ekranem MDT z planami budynków i hydrantów.",
      "Battalion Chief nie chwyta za prądownicę ani za Halligana — jego zadaniem jest 'zobaczyć cały obraz' (Big Picture), zarządzać ryzykiem i upewnić się, że nikt nie zostanie zapomniany w strefie zagrożenia.",
      "Zazwyczaj jest oznaczony specjalnym białym hełmem i migającym zielonym lub białym światłem identyfikującym stanowisko dowodzenia (ICP)."
    ],
    purpose:
      "Szybkie ustanowienie profesjonalnego dowodzenia incydentem (ICS/NIMS), koordynacja sił gaśniczych i medycznych oraz dbanie o bezpieczeństwo ratowników.",
    whenToUse: [
      "Każdy potwierdzony pożar budynku (Working Structure Fire).",
      "Wypadki masowe (MCI), wypadki z zakleszczeniem oraz poważne zdarzenia drogowe.",
      "Zdarzenia HazMat, duże pożary lasów i akcje ratownictwa specjalistycznego.",
      "Sytuacje wymagające współpracy wieloagencyjnej (Unified Command)."
    ],
    equipment: [
      { name: "Tablica dowodzenia ICS i system Accountability", note: "Wysuwana szuflada z tyłu pojazdu (Command Box)." },
      { name: "Zestaw radiostacji wielokanałowych i głośnik", linkId: "cat03-portable-radio" },
      { name: "Plany obiektów (Pre-Plans), przewodnik ERG i lornetka", note: "Do oceny sytuacji z bezpiecznego dystansu." },
      { name: "Kamizelki odblaskowe ról (IC, Safety, Ops, Staging)", note: "Ułatwiają rozpoznanie dowództwa na miejscu." },
      { name: "Osobisty zestaw PPE, biały hełm i SCBA", linkId: "cat03-fire-helmet" }
    ],
    flowchart: {
      title: "Przejęcie dowodzenia przez Battalion Chief",
      nodes: [
        { id: "bc1", label: "Wyjazd Battalion Chief na większą interwencję", type: "start" },
        { id: "bc2", label: "Ustaw pojazd w bezpiecznym miejscu z dobrym widokiem na 2 strony budynku", type: "process" },
        { id: "bc3", label: "Czy jest już tymczasowy dowódca (np. Engine 18)?", type: "decision", yesTo: "bc4", noTo: "bc5" },
        { id: "bc4", label: "Odbierz krótki meldunek Transfer of Command i ogłoś przejęcie IC", type: "process", detail: "Potwierdź lokalizację Command Post i strategię!" },
        { id: "bc5", label: "Obejmij Command bezpośrednio i poproś jednostki o meldunki statusowe", type: "process" },
        { id: "bc6", label: "Rozwijaj strukturę ICS, pilnuj Accountability i Safety", type: "warning" },
        { id: "bc7", label: "Zakończenie akcji lub przekazanie do dużego Command Vehicle", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczny wybór miejsca dla Command Post",
        desc: "Wybierz punkt poza strefą zawalenia, dymu i hałasu pomp, najlepiej z podjazdem pod wiatr (upwind) i widokiem na front oraz bok budynku.",
        checklist: [
          "Brak blokowania wozów gaśniczych i karetek.",
          "Dobre oświetlenie i widoczne oznakowanie ICP."
        ]
      },
      {
        title: "Formalne przejęcie dowodzenia (Transfer of Command)",
        desc: "Zanim ogłosisz w radiu, że jesteś IC, odbierz od dotychczasowego dowódcy informacje o: warunkach, działaniach jednostek, zrealizowanych przeszukaniach oraz potrzebach (CAN + Accountability).",
        checklist: [
          "Nadaj wyraźny komunikat do Dispatch i wszystkich jednostek na scenie.",
          "Załóż kamizelkę IC."
        ]
      },
      {
        title: "Utrzymanie kontroli strategicznej",
        desc: "Śledź czas pracy rot, planuj wymianę butli, przypisz zespół RIT i w razie rozrostu incydentu wyznacz dowódców sektorów (Divisions/Groups) lub poproś o większy Command Vehicle.",
        checklist: [
          "Zasada span of control (nie więcej niż 3–7 podwładnych na osobę).",
          "Regularne raporty czasowe (PAR check przy zmianie strategii)."
        ]
      }
    ],
    safety: {
      level: "info",
      title: "Złota zasada dowódcy na akcji",
      items: [
        "Battalion Chief nie może 'zgubić się w szczegółach' (tunnel vision) ani osobiście biegać z wężem — gdy dowódca gasi, nikt nie dowodzi!",
        "Zawsze włączaj światło lub flagę identyfikacyjną stanowiska dowodzenia (ICP), aby nowe służby od razu wiedziały, gdzie się zameldować.",
        "Utrzymuj ścisłą łączność ze strażakami wewnątrz — natychmiastowe przejście na tryb defensywny przy oznakach zawalenia ratuje życie."
      ]
    },
    rpExample: {
      title: "Przejęcie dowodzenia przy pożarze sklepu",
      dispatch: "Dispatch: Structure fire upgraded to working fire — Battalion 1 en route.",
      radio: [
        "Battalion 1: Battalion 1 on scene, side Alpha, assuming Strawberry Command. Engine 18, give me a brief transfer report.",
        "Engine 18: Copy Command, heavy fire in rear storage, one line inside, primary search underway, no hydrant yet — Truck 18 setting up aerial."
      ],
      narrative: [
        "Battalion Chief staje w swoim SUV-ie z dala od płomieni, otwiera tylny Command Box i rozstawia magnetyczne oznaczenia wozów na tablicy.",
        "Od razu dostrzega brak zasilania wodnego i wysyła kolejny Engine na hydrant, nie mieszając się do pracy z prądownicą."
      ],
      rpNote: "Dowódca działający spokojnie przy swoim SUV-ie i delegujący zadania przez radio podnosi jakość każdej akcji RP o kilka poziomów."
    },
    commonMistakes: [
      "Wjeżdżanie pojazdem dowódczym prosto przed płonącą fasadę i blokowanie drabin.",
      "Porzucanie tablicy dowodzenia, aby samodzielnie biec z toporem lub prądownicą.",
      "Przejęcie dowodzenia bez wysłuchania raportu dotychczasowego dowódcy.",
      "Brak ogłoszenia przez radio lokalizacji stanowiska Command Post."
    ],
    relatedIds: ["cat04-command-vehicle", "cat04-fire-engine", "cat04-ladder-truck", "cat03-portable-radio"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1500", "lafd"]
  },
  {
    id: "cat04-command-vehicle",
    categoryId: "cat-04",
    code: "4.7",
    title: "Command Vehicle (Mobilne centrum dowodzenia / ICP)",
    shortTitle: "Command Vehicle",
    badge: "Dowodzenie Strategiczne • NIMS / ICS",
    standardType: "real",
    tags: ["Command Vehicle", "Mobile Command", "ICP", "Incident Command Post", "EOC", "Unified Command", "katastrofa"],
    summary:
      "Duży pojazd dowodzenia typu bus, van lub ciężarówka zabudowana jako mobilne centrum operacyjne (Mobile Command Post / Incident Command Vehicle). Stosowany podczas długotrwałych, złożonych akcji, pożarów wieloobszarowych i incydentów wymagających Unified Command wielu służb.",
    photoId: "veh_command_vehicle",
    vehicleMeta: {
      category: "Dowódczy",
      callsignExample: "Command 18 / Mobile Command 1",
      crew: "Obsługa techniczna + sztab (IC, Operations, Planning, Logistics, Communications, Liaison)",
      primaryRole: "Zapewnienie klimatyzowanego, wyposażonego w łączność i mapy miejsca pracy dla pełnego sztabu ICS i Unified Command podczas dużych zdarzeń.",
      differences: [
        "W przeciwieństwie do małego SUV-a Battalion Chief pozwala jednocześnie pracować kilkunastu osobom ze wszystkich służb (SAFD, LSPD, LSSD, SAHP, zarządzanie kryzysowe).",
        "Wyposażony jest w agregat prądotwórczy, maszty antenowe/łączność satelitarną, drukarki, mapy GIS i stanowiska dyspozytorskie.",
        "Nie służy jako pojazd pierwszego kontaktu — wysyła się go, gdy akcja rozrasta się czasowo lub terytorialnie."
      ],
      limitations: [
        "Dłuższy czas mobilizacji i gorsza zwrotność w gęstej zabudowie oraz na leśnych zboczach.",
        "Wymaga znacznej powierzchni do bezpiecznego rozstawienia z dala od zagrożenia (zwykle w zimnej strefie)."
      ],
      typicalTasks: [
        "Organizacja Unified Command (połączenie dowódców straży, policji i innych agencji).",
        "Obsługa łączności dalekiego zasięgu i koordynacja zasobów przy 2nd/3rd Alarm, pożarach lasów i MCI.",
        "Prowadzenie dokumentacji ICS (np. formularzy ICS 201–214), mapowanie stref i zarządzanie logistyką.",
        "Punkt komunikacji ze sztabem medialnym (PIO) z bezpiecznej odległości."
      ],
      useExamples: [
        "Wielogodzinny pożar lasów na pograniczu miasta (WUI) w okolicach Blaine County.",
        "Katastrofa kolejowa lub rozległe zdarzenie HazMat z ewakuacją dzielnicy.",
        "Zabezpieczenie masowych imprez lub huraganów/powodzi."
      ]
    },
    basicInfo: [
      "Gdy akcja trwa dłużej niż kilkadziesiąt minut i angażuje wiele agencji, maska samochodu lub bagażnik Battalion Chief przestają wystarczać. Wtedy uruchamiany jest Command Vehicle — mobilne centrum dowodzenia będące terenowym odpowiednikiem dyspozytorni i sztabu kryzysowego.",
      "Wewnątrz znajdują się zazwyczaj wydzielone stanowiska komputerowe i radiowe (interoperacyjność między częstotliwościami różnych departamentów), duża strefa konferencyjna do odpraw Unified Command, zaplecze zasilania oraz dostęp do bieżących danych pogodowych i map.",
      "Pojazd ten zawsze parkuje w strefie zimnej (Cold Zone), pod wiatr od zagrożenia dymowego czy chemicznego i z wygodnym parkingiem dla samochodów oficerów łącznikowych."
    ],
    purpose:
      "Umożliwienie wielogodzinnego, profesjonalnego kierowania złożonym zdarzeniem i ścisłej współpracy międzyagencyjnej w bezpiecznych, ergonomicznych warunkach.",
    whenToUse: [
      "Duże pożary wieloalarmowe (Multi-Alarm Fires) oraz rozległe pożary lasów (Wildland / WUI).",
      "Katastrofy budowlane, komunikacyjne lub zdarzenia z dużą liczbą poszkodowanych (MCI).",
      "Incydenty HazMat z koniecznością ewakuacji i rozstawienia wielu stref.",
      "Długotrwałe akcje poszukiwawczo-ratownicze i zabezpieczenie wydarzeń masowych."
    ],
    equipment: [
      { name: "Wielozakresowe konsole radiowe i anteny masztowe", note: "Interoperacyjność między służbami." },
      { name: "Stanowiska komputerowe, mapy GIS i tablice ICS", note: "Wsparcie planowania (ICS 201–214)." },
      { name: "Wbudowany agregat prądotwórczy i klimatyzacja", note: "Praca wielogodzinna niezależnie od sieci." },
      { name: "Zestaw kamizelek ICS i identyfikatorów ról", linkId: "cat04-battalion-chief-vehicle" }
    ],
    flowchart: {
      title: "Uruchomienie i praca mobilnego centrum Command Vehicle",
      nodes: [
        { id: "cv1", label: "Rozrost zdarzenia — IC wnioskuje o Command Vehicle", type: "start" },
        { id: "cv2", label: "Wybierz płaski, bezpieczny teren w strefie zimnej (pod wiatr)", type: "process" },
        { id: "cv3", label: "Czy jest miejsce na anteny, agregat i auta innych służb?", type: "decision", yesTo: "cv4", noTo: "cv5" },
        { id: "cv4", label: "Rozstaw maszt, uruchom zasilanie i przenieś stanowisko ICP", type: "process" },
        { id: "cv5", label: "Znajdź alternatywny parking lub pobliski budynek publiczny", type: "warning" },
        { id: "cv6", label: "Uruchom Unified Command z oficerami policji, EMS i agencji wsparcia", type: "process" },
        { id: "cv7", label: "Ciągłe zarządzanie logistyką, dokumentacją i bezpieczeństwem", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczna lokalizacja (Cold Zone)",
        desc: "Ustaw pojazd tak, by dym, wycieki i ewentualna zmiana wiatru nie zagroziły pracy sztabu. Zostaw wyraźnie oznakowany dojazd dla oficerów innych agencji.",
        checklist: [
          "Wystarczający dystans od strefy gorącej i ciepłej.",
          "Dobra komunikacja ze strefą wyczekiwania (Staging)."
        ]
      },
      {
        title: "Przekazanie funkcji i integracja łączności",
        desc: "Zanim Battalion Chief zamknie swój mały Command Box, sprawdź pełną łączność na radiostacjach w środku pojazdu i przelej tablicę taktyczną na główny ekran/tablicę ICP.",
        checklist: [
          "Wszyscy uczestnicy znają obowiązujący kanał taktyczny i łącznikowy.",
          "Uruchomiony rejestr zdarzeń (log czasowy)."
        ]
      },
      {
        title: "Ograniczenie dostępu (Access Control)",
        desc: "Wewnątrz centrum dowodzenia przebywają wyłącznie wyznaczone osoby sztabowe — zbędny tłum utrudnia podejmowanie decyzji i podnosi hałas.",
        checklist: [
          "Wyznaczone oddzielne miejsce dla briefingu medialnego (PIO).",
          "Przerwy i wymiana operatorów przy długich akcjach."
        ]
      }
    ],
    safety: {
      level: "info",
      title: "Zasady utrzymania ciągłości dowodzenia",
      items: [
        "W przypadku awarii zasilania zawsze utrzymuj awaryjną łączność ręczną (zapasowe radiostacje na bateriach).",
        "Parkuj tak, aby maszt antenowy nie zbliżył się do przewodów energetycznych i gałęzi drzew.",
        "Nie przenoś sztabu bez wyraźnego powiadomienia Dispatch i wszystkich podległych jednostek o nowej lokalizacji."
      ]
    },
    rpExample: {
      title: "Unified Command przy pożarze lasów i ewakuacji miasteczka",
      dispatch: "Dispatch: Wildland fire expanding near Paleto Bay — Mobile Command Post requested.",
      radio: [
        "Command 18: Command 18 established at Paleto Bay High School parking lot. Unified Command active with LSSD and SAHP."
      ],
      narrative: [
        "Podczas wielogodzinnego pożaru wzgórz za miasteczkiem w klimatyzowanym wnętrzu Command 18 spotykają się dowódca straży, szef operacji szeryfa oraz oficer drogówki.",
        "Na jednej mapie nanoszą odcinki zamkniętych dróg, strefy ewakuacji mieszkańców i sektory obrony zabudowań."
      ],
      rpNote: "W FiveM RP używaj Command Vehicle wyłącznie przy naprawdę dużych eventach i akcjach wieloagencyjnych — wtedy robi największe wrażenie i spełnia swą realną rolę."
    },
    commonMistakes: [
      "Wysyłanie ciężkiego Command Vehicle do małego pożaru śmietnika lub pojedynczego auta.",
      "Parkowanie centrum dowodzenia w środku dymu lub na ciasnej ulicy blokującej ruch.",
      "Wpuszczanie nieupoważnionych gapiów lub wszystkich strażaków do wnętrza pojazdu.",
      "Zapominanie o bezpieczeństwie anteny przy liniach energetycznych."
    ],
    relatedIds: ["cat04-battalion-chief-vehicle", "cat04-hazmat-unit", "cat04-support-vehicle", "cat04-wildland-engine"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1500", "calfire"]
  },
  {
    id: "cat04-brush-truck",
    categoryId: "cat-04",
    code: "4.8",
    title: "Brush Truck (Lekki wóz leśny / Type 6)",
    shortTitle: "Brush Truck",
    badge: "Pożary Zarośli i Lasów • NWCG Type 6",
    standardType: "real",
    tags: ["Brush Truck", "Type 6", "Brush 18", "4x4", "trawy", "zarośla", "wildland", "WUI", "pump-and-roll"],
    summary:
      "Lekki, bardzo zwrotny samochód terenowy z napędem 4x4 (najczęściej na podwoziu ciężkiego pick-upa klasy F-450/F-550) wyposażony w moduł gaśniczy z małym zbiornikiem wody, pompą i kołowrotkiem szybkiego natarcia. Stworzony do szybkiego uderzenia na pożary traw, krzaków i trudnodostępne szlaki górskie.",
    photoId: "veh_brush_truck",
    vehicleMeta: {
      category: "Leśny (Wildland)",
      callsignExample: "Brush 18 / Patrol 18",
      crew: "Zazwyczaj 2–3 osoby (przeszkolone w taktyce Wildland)",
      primaryRole: "Szybkie dotarcie po wąskich i stromych trasach terenowych do pożarów traw, zarośli oraz początkowych stadiów pożarów lasów (Initial Attack).",
      differences: [
        "W przeciwieństwie do miejskiego Fire Engine ma wysoki prześwit, napęd 4x4 i jest dużo węższy — wjedzie tam, gdzie duży wóz utknie.",
        "Od większego Wildland Fire Engine (Type 3) różni się mniejszą pojemnością wody, mniejszą załogą i jeszcze większą zwinnością w trudnym terenie.",
        "Umożliwia technikę 'Pump-and-Roll' (gaszenie podczas powolnej jazdy wzdłuż linii ognia)."
      ],
      limitations: [
        "Niewielki zapas wody własnej — szybko się kończy przy rozbudowanym ogniu.",
        "Nie służy do gaszenia dużych pożarów budynków wielopiętrowych ani do ratownictwa technicznego.",
        "Otwarte stanowiska tylne lub strome zjazdy wymagają dużej ostrożności przy prowadzeniu."
      ],
      typicalTasks: [
        "Szybki dojazd do pożarów suchych traw i krzaków (Brush Fires) przy autostradach i w górach.",
        "Zabezpieczenie obrzeży i dogaszanie zarzewi (Mop-Up).",
        "Ochrona pojedynczych domów na styku z lasem (WUI) w tandemie z większymi wozami.",
        "Rozpoznanie dróg pożarowych i punktów ucieczki w systemie LCES."
      ],
      useExamples: [
        "Błyskawiczne zatrzymanie ognia zapalonego przy poboczu drogi na Mount Chiliad.",
        "Dojazd wąską ścieżką gruntową do płonącego ogniska w rezerwacie.",
        "Patrolowanie terenu podczas dni z wysokim zagrożeniem wiatrami typu Santa Ana."
      ]
    },
    basicInfo: [
      "W realiach południowej Kalifornii i stanu San Andreas Brush Truck (zbliżony do klasy NWCG Type 6 Engine) jest jednym z najważniejszych pojazdów sezonu letnio-jesiennego. Jego największą zaletą jest mobilność w terenie, w którym typowe miejskie wozy gaśnicze nie mają żadnych szans.",
      "Na zabudowie skrzyniowej znajduje się kompaktowy zbiornik z wodą i niezależny agregat pompowy (skid unit), krótkie odcinki lekkich węży leśnych oraz zestaw narzędzi ręcznych do kopania linii mineralnych (Pulaski, McLeod, łopaty, plecakowe opryskiwacze wodne).",
      "Załoga musi działać w lżejszym ubraniu ochronnym typu Wildland (żółta koszula Nomex, spodnie ochronne, skórzane sznurowane buty i gogle — NIGDY ciężkie miejskie Bunker Gear w upale i marszu!)."
    ],
    purpose:
      "Szybkie opanowanie małych i początkowych pożarów traw, krzaków oraz terenów górskich w miejscach niedostępnych dla ciężkich pojazdów miejskich.",
    whenToUse: [
      "Pożary traw, zarośli i małych zagajników (Brush / Grass Fires).",
      "Wąskie szlaki gruntowe, wzgórza, kaniony i obrzeża autostrad.",
      "Patrole prewencyjne w okresach silnego wiatru i suszy (Red Flag Days).",
      "Wsparcie przy dogaszaniu pogorzeliska (Mop-Up) po przejściu dużego ognia."
    ],
    equipment: [
      { name: "Moduł gaśniczy (skid unit) z pompą niezależną i zbiornikiem wody", note: "Umożliwia pracę w trybie Pump-and-Roll." },
      { name: "Lekkie węże leśne i kołowrotek szybkiego natarcia", note: "Znacznie lżejsze niż węże strukturalne." },
      { name: "Narzędzia leśne (Pulaski, McLeod, łopata, piła łańcuchowa)", linkId: "cat03-hand-tools" },
      { name: "Zestaw Fire Shelter i radiostacja taktyczna", linkId: "cat03-portable-radio" }
    ],
    flowchart: {
      title: "Bezpieczne użycie Brush Truck w terenie leśnym (LCES)",
      nodes: [
        { id: "br1", label: "Dyspozycja na pożar traw / zarośli", type: "start" },
        { id: "br2", label: "Wyznacz LCES przed wjazdem w wąską drogę (Obserwator, Łączność, Drogi ucieczki, Strefa bezp.)", type: "warning" },
        { id: "br3", label: "Czy droga zapewnia zawrócenie i nie grozi odcięciem przez ogień?", type: "decision", yesTo: "br4", noTo: "br5" },
        { id: "br4", label: "Zaatakuj z bezpiecznej flanki (Anchor & Flank) lub Pump-and-Roll", type: "process" },
        { id: "br5", label: "Zatrzymaj pojazd przodem do wyjazdu i działaj pieszo z linią/narzędziami", type: "warning" },
        { id: "br6", label: "Jeśli kończy się woda — wezwij Wildland Engine lub Water Tender", type: "process" },
        { id: "br7", label: "Mop-Up i potwierdzenie braku zarzewi na pogorzelisku", type: "end" }
      ]
    },
    steps: [
      {
        title: "Parkowanie zawsze 'Nose-Out' (przodem do ucieczki)",
        desc: "W terenie zarośniętym suchą trawą nigdy nie wjeżdżaj tyłem do drogi ucieczki i nie parkuj na wysokim suchym zielsku (gorący wydech może zapalić trawę pod autem!).",
        checklist: [
          "Droga odwrotu czysta i przejezdna.",
          "Potwierdzone stanowisko strefy bezpieczeństwa (Safety Zone)."
        ]
      },
      {
        title: "Współpraca w trybie Pump-and-Roll",
        desc: "Kierowca utrzymuje powolne, płynne tempo wzdłuż czarnego spalonego pasa (in the black), a strażak gasi aktywną krawędź ognia z bezpiecznej pozycji zgodnej z procedurą bezpieczeństwa jednostki.",
        checklist: [
          "Niski bieg (4WD Low) na stromych podejściach.",
          "Stały kontakt głosowy kierowcy ze strażakiem."
        ]
      },
      {
        title: "Plan uzupełniania wody",
        desc: "Ze względu na mały zbiornik wcześniej meldować potrzebę dowozu wody (Water Tender) lub wskazać najbliższy hydrant/zbiornik terenowy.",
        checklist: [
          "Meldunek przy połowie zbiornika.",
          "Przegląd filtrów powietrza i podwozia po powrocie z kurzu."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia pożarów zarośli i jazdy terenowej",
      items: [
        "Wjazd w wąski kanion bez wyznaczonej drogi ucieczki (Escape Route) może skończyć się uwięzieniem pojazdu przez wiatr i płomienie!",
        "Stanie w wysokich suchych trawach pod autem grozi podpaleniem samego wozu od gorącego układu wydechowego.",
        "Nie wolno jechać w ciężkim miejskim Bunker Gear — prowadzi to do szybkiego wyczerpania i udaru cieplnego."
      ]
    },
    rpExample: {
      title: "Szybkie powstrzymanie pożaru traw przy drodze górskiej",
      dispatch: "Dispatch: Brush 18, Wildland Engine 18 — vegetation fire off Route 68.",
      radio: [
        "Brush 18: On scene, approx half-acre light grass burning uphill in moderate wind. Anchoring on the left flank, requesting Wildland Engine 18 for water support."
      ],
      narrative: [
        "Zwinny Brush 18 zjeżdża z asfaltu na szutrową ścieżkę, parkuje zawsze przodem do szosy i szybko rozpoczyna gaszenie z lekkiej linii wodnej od spalonej strony.",
        "Zanim ogień zdąży wejść w wyższe sosny, krawędź zostaje przytrzymana, a załoga przechodzi do dogaszania łopatami."
      ],
      rpNote: "Nawiązanie do taktyki 'Anchor and Flank', parkowania przodem do ucieczki i żółtego stroju Wildland świetnie wyróżnia akcje w Blaine County!"
    },
    commonMistakes: [
      "Parkowanie na wysokiej, suchej trawie lub tyłem do jedynej drogi ucieczki.",
      "Gaszenie dużego pożaru traw w ciężkim miejskim ubraniu Turnout Gear.",
      "Wjeżdżanie przed czoło ognia pod wiatr zamiast ataku od bezpiecznej flanki.",
      "Brak wezwania wsparcia wodnego, zanim zbiornik się całkowicie opróżni."
    ],
    relatedIds: ["cat04-wildland-engine", "cat04-water-tender", "cat04-fire-engine", "cat03-hand-tools"],
    sourceIds: ["calfire", "nwcg_lces", "lacofd", "safd_rp"]
  },
  {
    id: "cat04-wildland-engine",
    categoryId: "cat-04",
    code: "4.9",
    title: "Wildland Fire Engine (Leśny wóz gaśniczy / Type 3)",
    shortTitle: "Wildland Fire Engine",
    badge: "Pożary Lasów i WUI • NWCG Type 3",
    standardType: "real",
    tags: ["Wildland Engine", "Type 3", "Model 34", "CAL FIRE", "pożar lasu", "WUI", "ochrona domów", "pump-and-roll"],
    summary:
      "Pełnowymiarowy terenowy wóz gaśniczy zaprojektowany do długotrwałej walki z pożarami lasów i ochrony zabudowań na styku miasta z lasem (WUI — Wildland-Urban Interface). Łączy napęd 4x4 i prześwit terenowy ze znacznie większym zapasem wody, węży i załogą niż lekki Brush Truck.",
    photoId: "veh_wildland_engine",
    vehicleMeta: {
      category: "Leśny (Wildland)",
      callsignExample: "Engine 318 / Wildland 18",
      crew: "Zazwyczaj 3–4 osoby (standardowy zespół Wildland/CAL FIRE)",
      primaryRole: "Główne natarcie naziemne na pożary lasów, budowa długich linii gaśniczych (Progressive Hose Lay) oraz obrona domów w strefie WUI.",
      differences: [
        "Od lekkiego Brush Truck (Type 6) różni się większym podwoziem, większym zbiornikiem wody, bogatszym zapasem węży i lepszą ochroną załogi (np. systemy zraszaczy kabiny w niektórych modelach).",
        "W przeciwieństwie do miejskiego Fire Engine (Type 1) ma napęd terenowy, wyższy prześwit i możliwość jazdy w trudnym terenie leśnym oraz Pump-and-Roll.",
        "Nie ma drabiny mechanicznej ani ciężkiego wyposażenia do wypadków drogowych klasy Heavy Rescue."
      ],
      limitations: [
        "Większy i cięższy od Brush Truck — może nie zmieścić się na bardzo wąskich ścieżkach górskich.",
        "W gęstej zabudowie miejskiej mniej pojemny i wyspecjalizowany niż miejski Engine Type 1 przy dużych pożarach budynków.",
        "Wymaga stałego planu uzupełniania wody (Water Tender / hydrant / zbiornik przenośny)."
      ],
      typicalTasks: [
        "Budowa długiej leśnej linii gaśniczej (Progressive Hose Lay) po zboczach wzgórz.",
        "Obrona budynków mieszkalnych przed ogniem leśnym (Structure Protection w strefie WUI).",
        "Praca w zgrupowaniach uderzeniowych (Engine Strike Team) z wieloma wozami.",
        "Wsparcie przy tworzeniu stref buforowych i kontroli linii ognia."
      ],
      useExamples: [
        "Zabezpieczenie rzędu domów jednorodzinnych na obrzeżach Paleto Bay podczas nadchodzącego pożaru wzgórz.",
        "Prowadzenie wielosetmetrowej lekkiej linii gaśniczej wzdłuż stoku w lesie.",
        "Współpraca z Water Tender podczas wielogodzinnej akcji w Blaine County."
      ]
    },
    basicInfo: [
      "Wildland Fire Engine (klasa NWCG Type 3, wzorowana na wozach CAL FIRE i LACoFD) to kręgosłup ochrony przed pożarami w południowej Kalifornii. Jest specjalnie wzmocniony do pracy w wysokiej temperaturze, pyle i na nachylonym terenie.",
      "W przeciwieństwie do krótkich miejskich linii natarcia posiada długie pakiety lekkich węży leśnych (Progressive Hose Lay), pozwalające rozciągnąć wodę na setki metrów pod górę za pomocą trójników i małych odcinków bocznych (laterals).",
      "Ponieważ wóz ten nie zawsze może podjechać pod samą granicę hydrantu, bardzo często współpracuje w parze z cysterną zaopatrzeniową Water Tender."
    ],
    purpose:
      "Prowadzenie wydajnego natarcia wodnego na pożary lasów oraz kompleksowa obrona osiedli zagrożonych ogniem terenowym (WUI).",
    whenToUse: [
      "Rozbudowane pożary lasów, zarośli i wzgórz (Wildland Fires).",
      "Ochrona osiedli i farm położonych w lesie lub na zboczach (Wildland-Urban Interface).",
      "Tworzenie grup uderzeniowych (Strike Teams) podczas wielkoobszarowych zdarzeń.",
      "Zastępowanie lub wspieranie Brush Truck przy braku wystarczającej ilości wody."
    ],
    equipment: [
      { name: "Terenowy układ napędowy 4x4 z pompą i zbiornikiem (wg specyfikacji Type 3)", note: "Konfiguracja zgodna z NWCG/NFPA, bez wymyślania stałych liczb modelu." },
      { name: "Pakiety węży leśnych do Progressive Hose Lay i armatura rozdzielcza", note: "Trójniki co kilkadziesiąt metrów do ochrony flanek." },
      { name: "Pełny zestaw narzędzi leśnych (Pulaski, McLeod, piła łańcuchowa, flary do wypaleń)", linkId: "cat03-hand-tools" },
      { name: "Zestaw ochrony Wildland, Fire Shelters i radiostacje", linkId: "cat03-portable-radio" }
    ],
    flowchart: {
      title: "Strategia obrony domów (WUI) przy użyciu Wildland Engine",
      nodes: [
        { id: "we1", label: "Zagrożenie zabudowań przez pożar lasu (WUI)", type: "start" },
        { id: "we2", label: "Ocena budynku wg zasad Triage (Do obrony / Wymaga przygotowania / Nie do obrony)", type: "process" },
        { id: "we3", label: "Czy załoga ma czystą strefę bezpieczeństwa i drogę ucieczki (LCES)?", type: "decision", yesTo: "we4", noTo: "we5" },
        { id: "we4", label: "Ustaw wóz przodem do ucieczki, zamknij okna i przygotuj linie obronne", type: "process" },
        { id: "we5", label: "Zagrożenie krytyczne — natychmiast wycofaj się do strefy bezpieczeństwa!", type: "warning" },
        { id: "we6", label: "Współpracuj z Water Tender i obserwuj przerzuty żaru (Embers)", type: "process" },
        { id: "we7", label: "Przejście ognia — gaszenie małych zapłonów wokół domu (Mop-Up)", type: "end" }
      ]
    },
    steps: [
      {
        title: "Przygotowanie terenu i systemu LCES",
        desc: "Zanim załoga zacznie budować długą linię lub bronić domu, potwierdź lokalizację drogi ucieczki (Escape Route) i strefy bezpieczeństwa (Safety Zone).",
        checklist: [
          "Wyznaczony obserwator (Lookout) śledzący wiatr i dym.",
          "Dostępna łączność na wyznaczonym kanale taktycznym."
        ]
      },
      {
        title: "Budowa Progressive Hose Lay lub obrona budynku",
        desc: "Rozwijaj lekką linię wzdłuż bezpiecznej krawędzi. Przy ochronie domu usuń łatwopalne przedmioty z ganków, zamknij okna/drzwi i zostaw krótką linię w gotowości na przylatujące iskry (spot fires).",
        checklist: [
          "Wóz ustawiony przodem do wyjazdu (never trap the rig).",
          "Zachowana rezerwa wody w zbiorniku na własną ochronę!"
        ]
      },
      {
        title: "Monitorowanie pogody i rotacja",
        desc: "Śledź każdą zmianę kierunku lub siły wiatru — w pożarach Kalifornii i San Andreas wiatr potrafi w kilka minut całkowicie odwrócić front ognia.",
        checklist: [
          "Melduj o nagłych podmuchach lub nowych przerzutach (spot fires).",
          "Uzupełniaj płyny i elektrolity załogi."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zasady NWCG (10 Standard Orders)",
      items: [
        "Nigdy nie poświęcaj życia strażaków dla obrony pustego domu z łatwopalnym dachem bez drogi ucieczki!",
        "Zachowuj rezerwę wody w zbiorniku na sytuację awaryjną (ochrona załogi w razie uwięzienia).",
        "Zwracaj szczególną uwagę na wąskie podjazdy pod górę, gdzie wóz Type 3 może nie zdążyć zawrócić."
      ]
    },
    rpExample: {
      title: "Ochrona osiedla w pobliżu Grapeseed",
      dispatch: "Dispatch: Wildland Engine 18, Water Tender 18 — WUI structure defense near Grapeseed hills.",
      radio: [
        "Wildland Engine 18: Set up at Ridge Road residence, escape route clear south. Clearing patio combustibles and holding tank reserve until Water Tender arrives."
      ],
      narrative: [
        "Załoga ustawia swój terenowy wóz przodem do szosy, sprawdza kierunek wiatru i zamyka wszystkie okna oraz bramy garażowe.",
        "Gdy wiatr niesie pierwsze iskry na suchy żywopłot, strażacy natychmiast tłumią małe ogniska i zabezpieczają dom bez marnowania wody."
      ],
      rpNote: "Nawiązanie do strefy WUI (Wildland-Urban Interface), iskier (embers/spot fires) i rezerwy wody to świetny pokaz znajomości realiów Kalifornii / San Andreas."
    },
    commonMistakes: [
      "Opróżnienie całego zbiornika do zera bez rezerwy i bez przyjazdu Water Tender.",
      "Blokowanie wąskiego podjazdu przed domem i brak możliwości szybkiej ucieczki.",
      "Walka z ogniem leśnym bez ustanowienia systemu LCES.",
      "Próba używania ciężkiej miejskiej taktyki bez dopasowania ubioru Wildland."
    ],
    relatedIds: ["cat04-brush-truck", "cat04-water-tender", "cat04-fire-engine", "cat04-command-vehicle"],
    sourceIds: ["calfire", "nwcg_lces", "lacofd", "nfpa_1901"]
  },
  {
    id: "cat04-water-tender",
    categoryId: "cat-04",
    code: "4.10",
    title: "Water Tender (Cysterna zaopatrzeniowa / Tanker)",
    shortTitle: "Water Tender",
    badge: "Zaopatrzenie Wodne • NFPA 1901",
    standardType: "real",
    tags: ["Water Tender", "Tanker", "cysterna", "zaopatrzenie wodne", "water shuttle", "dump tank", "hydrant", "obszary wiejskie"],
    summary:
      "Ciężki pojazd transportujący duży zapas wody na tereny pozbawione sieci hydrantowej (obszary wiejskie, autostrady, góry i pożary lasów). W zachodnich stanach USA i Kalifornii nazywany 'Water Tender', aby nie mylić go z lotniczymi tankowcami ('Air Tankers').",
    photoId: "veh_water_tender",
    vehicleMeta: {
      category: "Wsparcia / Gaśniczy",
      callsignExample: "Water Tender 18",
      crew: "Zazwyczaj 1–2 osoby (kierowca/operator pompy)",
      primaryRole: "Utrzymanie ciągłości dostarczania wody metodą wahadłową (Water Shuttle) lub bezpośredniego zasilania wozów Engine i Wildland.",
      differences: [
        "W przeciwieństwie do Fire Engine posiada znacznie większy zbiornik wody kosztem mniejszej liczby węży natarciowych i małej obsady.",
        "Na zachodzie USA konsekwentnie używa się nazwy 'Water Tender' (nie 'Tanker' — bo 'Tanker' w języku CAL FIRE oznacza samolot gaśniczy!).",
        "Wyposażony jest w szybkie zawory zrzutowe (dump valves) do opróżniania wody do składanych basenów (Porta-Tank / Drop Tank)."
      ],
      limitations: [
        "Bardzo duża masa przy pełnym zbiorniku — długa droga hamowania, większe ryzyko wywrócenia na zakrętach i miękkich poboczach.",
        "Brak licznej załogi do wejścia do budynku czy samodzielnego natarcia wewnętrznego.",
        "Czasochłonne nawroty w wąskich uliczkach i na stromych drogach szutrowych."
      ],
      typicalTasks: [
        "Wahadłowy dowóz wody (Water Shuttle) z punktu czerpania (Fill Site) do miejsca pożaru (Dump Site).",
        "Wsparcie dla Brush Truck i Wildland Engine podczas pożarów poza miastem.",
        "Bezpośrednie napełnianie wozów podczas długotrwałych pożarów aut na autostradach bez hydrantów.",
        "Obsługa składanego zbiornika przenośnego (Drop Tank / Portable Tank)."
      ],
      useExamples: [
        "Pożar stodoły lub domu w okolicy Sandy Shores / Grapeseed bez pobliskich hydrantów.",
        "Stałe zasilanie zbiornika polowego przy akcji gaśniczej w górach.",
        "Wsparcie przy pożarze cysterny lub ciężarówki na pustynnym odcinku autostrady."
      ]
    },
    basicInfo: [
      "Na terenach wiejskich, pustynnych i leśnych (jak spora część Blaine County w San Andreas) sieć hydrantów często nie istnieje albo ma bardzo niską wydajność. To właśnie tam kluczową rolę odgrywa Water Tender — ogromna ruchoma 'rura wodna' na kołach.",
      "W profesjonalnej operacji 'Water Shuttle' wyznacza się dwa miejsca: Fill Site (np. odległy hydrant lub rzeka, gdzie Water Tender szybko się tankuje) oraz Dump Site (gdzie zrzuca wodę do rozkładanego basenu Porta-Tank). Wóz Engine stoi stale przy basenie i zasila linie gaśnicze, podczas gdy Water Tender krąży w kółko.",
      "Woda przemieszczająca się w zbiorniku podczas jazdy (slosh effect) powoduje bardzo niebezpieczne przesunięcia środka ciężkości — dlatego kierowca musi prowadzić płynnie i unikać gwałtownych skrętów."
    ],
    purpose:
      "Zapewnienie niezawodnego, ciągłego źródła wody gaśniczej wszędzie tam, gdzie brakuje sprawnych hydrantów.",
    whenToUse: [
      "Pożary budynków na terenach wiejskich, podmiejskich i górskich bez sieci hydrantów.",
      "Pożary lasów i zarośli (stałe uzupełnianie Brush Truck i Wildland Engine).",
      "Duże pożary ciężarówek i pojazdów na odległych odcinkach autostrad.",
      "Długotrwałe akcje wymagające ogromnych ilości wody przy awarii miejskiej sieci wodociągowej."
    ],
    equipment: [
      { name: "Wielkogabarytowy zbiornik wody z przegrodami (baffles)", note: "Pojemność zależy od podwozia i specyfikacji NFPA 1901/1900." },
      { name: "Zawory szybkiego zrzutu (Dump Valves) z tyłu/boku", note: "Błyskawiczne opróżnianie do przenośnego basenu." },
      { name: "Składany basen przenośny (Drop Tank / Porta-Tank)", note: "Umożliwia nieprzerwaną pracę pompy Engine." },
      { name: "Pompa i węże ssawne / napełniające", note: "Do tankowania na Fill Site." }
    ],
    flowchart: {
      title: "Schemat wahadłowego dowozu wody (Water Shuttle)",
      nodes: [
        { id: "wt1", label: "Pożar poza siecią hydrantów — dyspozycja Water Tender", type: "start" },
        { id: "wt2", label: "Wyznacz Fill Site (hydrant/rzeka) i Dump Site (przy pożarze)", type: "process" },
        { id: "wt3", label: "Czy można bezpiecznie rozłożyć basen (Porta-Tank) i zapewnić pętlę przejazdu?", type: "decision", yesTo: "wt4", noTo: "wt5" },
        { id: "wt4", label: "Zrzut wody do basenu + stałe ssanie przez wóz Engine", type: "process" },
        { id: "wt5", label: "Bezpośrednie przepompowanie (nurse tanking) z zachowaniem bezpiecznego postoju", type: "process" },
        { id: "wt6", label: "Powrót do Fill Site — jazda płynna i bez gwałtownego hamowania!", type: "warning" },
        { id: "wt7", label: "Powtarzaj cykl do zakończenia pożaru i odwołania przez IC", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczna jazda ciężką cysterną",
        desc: "Pamiętaj o dużej masie i bezwładności wody w zbiorniku. Zwalniaj wcześniej przed zakrętami, nie zjeżdżaj kołami na miękkie pobocze i utrzymuj bezpieczny odstęp od poprzedzających aut.",
        checklist: [
          "Nie wjeżdżaj na mosty o ograniczonym tonażu.",
          "Zapewnij asekurację (spotter) przy każdym cofaniu!"
        ]
      },
      {
        title: "Szybki zrzut na Dump Site",
        desc: "Staraj się zorganizować ruch jednokierunkowy (pętla), aby kolejne Water Tendery nie musiały cofać w tłumie ratowników i dymie.",
        checklist: [
          "Kierowca pozostaje pod kontrolą pojazdu i obserwuje poziom basenu.",
          "Meldunek o stanie wody do Water Supply Officer / IC."
        ]
      },
      {
        title: "Przełączanie na Fill Site",
        desc: "Natychmiast po opróżnieniu udaj się na punkt tankowania. Zakończenie napełniania i gotowość powrotu melduj na kanale taktycznym.",
        checklist: [
          "Zawory zrzutowe szczelnie zamknięte przed jazdą.",
          "Oznaczenie wozu na końcu akcji do ponownego pełnego napełnienia."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia przy obsłudze Water Tender",
      items: [
        "Wypadki z udziałem Water Tender należą statystycznie (wg USFA/NIOSH) do najgroźniejszych wypadków drogowych w straży — głównie przez wywrócenie przy zjeździe na miękkie pobocze!",
        "Cofanie ciężką cysterną bez obserwatora (spottera) stwarza śmiertelne ryzyko potrącenia strażaków pracujących przy wężach.",
        "Nie przekraczaj prędkości na zakrętach z częściowo napełnionym zbiornikiem (efekt fali wody)."
      ]
    },
    rpExample: {
      title: "Dowóz wody przy pożarze magazynu w Sandy Shores",
      dispatch: "Dispatch: Engine 18, Wildland 18, Water Tender 18 — barn fire, no hydrants available.",
      radio: [
        "Water Tender 18: On scene at dump site, offloading into portable tank. Will cycle back to Grapeseed hydrant fill site."
      ],
      narrative: [
        "Ponieważ w okolicy brakuje hydrantów, Engine 18 rozkłada składany basen na płaskim poboczu, a Water Tender 18 zrzuca wodę bocznym zaworem.",
        "Kierowca jedzie płynnie i korzysta z pomocy spottera przy wyjeździe na drogę, wracając po kolejny ładunek bez ryzykowania wywrotki."
      ],
      rpNote: "Używanie terminu 'Water Tender' zamiast 'Tanker' (jak w zachodnich stanach USA i CAL FIRE) brzmi autentycznie i zapobiega nieporozumieniom z samolotami."
    },
    commonMistakes: [
      "Mylenie nazwy naziemnego Water Tender z lotniczym Air Tankerem.",
      "Agresywna, szybka jazda ciężką cysterną na zakrętach i poboczach.",
      "Cofanie cysterną bez wyznaczonego obserwatora (spottera).",
      "Ustawianie Water Tender w pierwszej linii bezpośrednio przy płonącym budynku."
    ],
    relatedIds: ["cat04-wildland-engine", "cat04-brush-truck", "cat04-fire-engine"],
    sourceIds: ["nfpa_1901", "usfa_stats", "niosh_fire", "calfire"]
  },
  {
    id: "cat04-ambulance",
    categoryId: "cat-04",
    code: "4.11",
    title: "Ambulance (Karetka transportowa BLS / ALS)",
    shortTitle: "Ambulance",
    badge: "Transport Medyczny • NHTSA / EMS",
    standardType: "hybrid",
    emsScope: "Mixed",
    tags: ["Ambulance", "karetka", "EMS", "BLS", "ALS", "transport", "nosze", "szpital", "EMT", "patient care"],
    summary:
      "Pojazd medyczny przystosowany do bezpiecznej stabilizacji i transportu pacjentów do szpitala (Szpitalnego Oddziału Ratunkowego / Trauma Center). W zależności od obsady i wyposażenia działa jako jednostka BLS (EMT) lub ALS (Paramedic).",
    photoId: "veh_ambulance",
    vehicleMeta: {
      category: "Medyczny (EMS)",
      callsignExample: "Ambulance 18 / Medic 18",
      crew: "Zazwyczaj 2 osoby (np. 2× EMT w BLS lub EMT + Paramedic / 2× Paramedic w ALS)",
      primaryRole: "Ocena pacjenta, zaopatrzenie stanu nagłego w przedziale medycznym oraz bezpieczny transport do odpowiedniego szpitala.",
      differences: [
        "W przeciwieństwie do Fire Engine i Rescue Truck głównym celem jest opieka nad chorym i jego przewóz — pojazd nie ma sprzętu gaśniczego ani ciężkiej hydrauliki.",
        "Od jednostki Paramedic Unit (np. nie-transportowego SUV-a 'Fly Car' / Sprint Unit) różni się posiadaniem przedziału z noszami do transportu pacjenta.",
        "W systemach jak LAFD karetka strażacka nosi tradycyjną nazwę 'Rescue Ambulance (RA)' — nie należy mylić jej z wozem technicznym Rescue Truck."
      ],
      limitations: [
        "Brak ochrony przeciwpożarowej, aparatów SCBA do wchodzenia w ogień i sprzętu do wyważania.",
        "Nie wjeżdża do strefy gorącej (Hot Zone) ani na niezabezpieczoną scenę policyjną (strzelanina/bójka)."
      ],
      typicalTasks: [
        "Przyjęcie pacjenta od pierwszego wozu Fire Engine lub samodzielny dojazd na zgłoszenie medyczne.",
        "Monitorowanie parametrów życiowych, podawanie tlenu, RKO/AED i (w wersji ALS) leków oraz intubacji.",
        "Transport do właściwego ośrodka (np. Trauma Center, Stroke Center, lokalny SOR).",
        "Przekazanie raportu medycznego (Handoff) personelowi szpitalnemu."
      ],
      useExamples: [
        "Przewóz poszkodowanego po wypadku drogowym uwolnionego przez Rescue 18.",
        "Transport pacjenta z bólem w klatce piersiowej i monitorowaniem EKG.",
        "Stanowisko medyczne w strefie Rehab podczas dużego pożaru budynku."
      ]
    },
    basicInfo: [
      "Ambulance jest najczęściej kojarzonym pojazdem ratowniczym na świecie, ale w amerykańskim systemie bardzo ważna jest świadomość jego obsady: karetka BLS (obsadzona przez EMT) zajmuje się podstawowym podtrzymaniem życia, opatrunkami, tlenem, AED i transportem, podczas gdy karetka ALS (z Paramedikiem) ma możliwość podawania leków dożylnych, monitorowania rytmu serca i zaawansowanego udrażniania dróg oddechowych.",
      "W dużych systemach strażackich (takich jak LAFD) wszystkie karetki są częścią straży pożarnej (Rescue Ambulance), w innych mogą współpracować z prywatnymi firmami EMS lub szpitalnymi zespołami transportowymi.",
      "Na miejscu zdarzenia karetka parkuje zawsze z zachowaniem łatwego wyjazdu w kierunku szpitala ('load and go orientation') i nigdy nie wjeżdża przed linie policyjne w trakcie aktywnego zagrożenia."
    ],
    purpose:
      "Zapewnienie profesjonalnej opieki medycznej podczas zdarzenia oraz bezpiecznego, szybkiego transportu pacjenta do odpowiedniej placówki leczniczej.",
    whenToUse: [
      "Wszystkie stany zagrożenia życia i zdrowia wymagające transportu do szpitala.",
      "Wypadki drogowe, upadki, zatrucia, oparzenia oraz nagłe zachorowania.",
      "Zabezpieczenie medyczne ratowników (Rehab / Standby) przy pożarach i akcjach HazMat.",
      "Zdarzenia masowe (MCI) w ramach transportu z sektora medycznego (Transportation Unit)."
    ],
    equipment: [
      { name: "Nosze transportowe (Power Cot / Gurney) i krzesełko kardiologiczne", note: "Bezpieczne mocowanie pacjenta na pasy." },
      { name: "Zestaw tlenowy, ssak, BVM i AED (BLS)", linkId: "cat03-medical-kit-ems" },
      { name: "Monitor-defibrylator, leki i sprzęt IV/IO (wyłącznie wersja ALS/Paramedic!)", note: "Zakres zgodny z NHTSA Scope of Practice." },
      { name: "Środki ochrony osobistej BSI (rękawice, maski, okulary)", note: "Chronią personel przed chorobami zakaźnymi." }
    ],
    flowchart: {
      title: "Standardowa praca Ambulance na miejscu zdarzenia",
      nodes: [
        { id: "am1", label: "Dyspozycja medyczna — dojazd Ambulance", type: "start" },
        { id: "am2", label: "Czy scena jest bezpieczna (ruch / zagrożenia / zgoda policji)?", type: "decision", yesTo: "am3", noTo: "am4" },
        { id: "am3", label: "Zaparkuj przodem do wyjazdu i wejdź ze sprzętem i rękawicami BSI", type: "process" },
        { id: "am4", label: "Czekaj w bezpiecznym miejscu (Stage) do sygnału 'Scene Secure'!", type: "warning" },
        { id: "am5", label: "Ocena ABCDE, odbiór raportu z Engine/Rescue i stabilizacja", type: "process" },
        { id: "am6", label: "Czy pacjent wymaga natychmiastowego transportu lub wsparcia ALS?", type: "decision", yesTo: "am7", noTo: "am8" },
        { id: "am7", label: "Transport do szpitala + powiadomienie radiowe/telefoniczne", type: "end" },
        { id: "am8", label: "Dalsza ocena, ew. odmowa transportu (AMA) zgodnie z procedurą", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczeństwo dojazdu i ustawienie pojazdu",
        desc: "Zaparkuj w taki sposób, aby po załadowaniu noszy od razu ruszyć w kierunku drogi wyjazdowej, bez konieczności wykonywania trudnego manewru cofania.",
        checklist: [
          "Tylne drzwi mają swobodny dostęp dla noszy.",
          "Pojazd chroniony przed ruchem drogowym przez Engine lub radiowóz."
        ]
      },
      {
        title: "Przejęcie pacjenta i przypięcie pasami",
        desc: "Zbierz dokładny raport (Handoff) od strażaków, którzy dotarli pierwsi. Podczas jazdy zarówno pacjent, jak i ratownik na fotelu muszą być zabezpieczeni pasami.",
        checklist: [
          "Odnotowana godzina założenia stazy lub podania tlenu/leków.",
          "Wszystkie szuflady i butle w kabinie medycznej zabezpieczone."
        ]
      },
      {
        title: "Przekazanie do szpitala i dezynfekcja",
        desc: "Przekaż zwięzły raport lekarzowi/pielęgniarce SOR. Po przekazaniu zdezynfekuj nosze i powierzchnie oraz uzupełnij zużyte materiały przed powrotem do statusu 'In Service'.",
        checklist: [
          "Utylizacja ostrych przedmiotów w pojemniku sharps.",
          "Krótka dokumentacja interwencji (ePCR)."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo załogi medycznej",
      items: [
        "W przypadku zgłoszeń przemocy, broni lub agresji NIGDY nie wjeżdżaj przed policję — czekaj na hasło 'Scene Secure'.",
        "Niezapięte pasy w przedziale medycznym i gwałtowna jazda na sygnale są jedną z głównych przyczyn ciężkich urazów ratowników medycznych.",
        "Nie wchodź do zadymionego budynku po pacjenta — strażacy w SCBA muszą najpierw ewakuować go do strefy bezpiecznej."
      ]
    },
    rpExample: {
      title: "Przejęcie pacjenta od Engine 18",
      dispatch: "Dispatch: Ambulance 18, upgrade to priority response — cardiac arrest in progress.",
      radio: [
        "Ambulance 18: Ambulance 18 on scene, staging behind Engine 18. Ready to accept patient handoff."
      ],
      narrative: [
        "Karetka staje w gotowości do wyjazdu do szpitala. Załoga wchodzi z noszami i sprzętem, odbiera raport o dotychczasowych uciśnięciach i wyładowaniu AED od strażaków.",
        "Po zabezpieczeniu pacjenta na noszach Ambulance 18 przekazuje informację o transporcie do szpitala."
      ],
      rpNote: "W FiveM RP pilnuj, by karetka nie robiła 'wszystkiego': EMT realizuje BLS, a zaawansowane leki i EKG zostawia Paramedicowi."
    },
    commonMistakes: [
      "Wjeżdżanie karetką prosto w środek strzelaniny lub strefy gorącej pożaru.",
      "Zapominanie o zapięciu pasów pacjenta na noszach w czasie transportu.",
      "Mylenie kompetencji BLS (EMT) z uprawnieniami ALS (Paramedic).",
      "Parkowanie karetką tak, że po załadowaniu noszy nie da się szybko wyjechać."
    ],
    relatedIds: ["cat04-paramedic-unit", "cat04-fire-engine", "cat03-medical-kit-ems"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat04-paramedic-unit",
    categoryId: "cat-04",
    code: "4.12",
    title: "Paramedic Unit (Szybka jednostka ALS / Medic Squad)",
    shortTitle: "Paramedic Unit",
    badge: "Zaawansowane Ratownictwo Medyczne • ALS",
    standardType: "hybrid",
    emsScope: "Paramedic",
    tags: ["Paramedic", "ALS", "Medic", "Fly Car", "Rapid Response", "SUV medyczny", "defibrylator", "leki", "EMS"],
    summary:
      "Wyspecjalizowana, szybka jednostka nie-transportowa (najczęściej SUV lub lekki wóz ratowniczy tzw. 'Fly Car' / 'Paramedic Squad') obsadzona przez ratowników poziomu Paramedic (ALS). Jej celem jest błyskawiczne dostarczenie zaawansowanej pomocy medycznej (leki, kardiomonitor, zaawansowane drogi oddechowe) do pacjenta przed lub równocześnie z karetką.",
    photoId: "veh_paramedic_unit",
    vehicleMeta: {
      category: "Medyczny (ALS)",
      callsignExample: "Medic 18 / Paramedic Squad 18",
      crew: "Zazwyczaj 1–2 certyfikowanych Paramedików (ALS)",
      primaryRole: "Najszybsze dotarcie z kompetencjami Advanced Life Support (ALS) w stanach krytycznego zagrożenia życia.",
      differences: [
        "W przeciwieństwie do zwykłej karetki (Ambulance) jednostka typu Fly Car nie posiada noszy i NIE transportuje samodzielnie pacjentów (Paramedic jedzie z pacjentem w karetce BLS, podnosząc ją do poziomu ALS).",
        "W porównaniu do Fire Engine ma zaawansowany zestaw leków, kardiomonitor 12-odprowadzeniowy, defibrylator manualny i sprzęt intubacyjny.",
        "Może działać szybciej w korkach i na wąskich ulicach niż duża karetka."
      ],
      limitations: [
        "Brak możliwości transportu pacjenta do szpitala bez wsparcia Ambulance.",
        "Brak wyposażenia gaśniczego i ciężkiego sprzętu hydraulicznego.",
        "Nie zastępuje dużej liczby zespołów transportowych w wypadku masowym (MCI)."
      ],
      typicalTasks: [
        "Interwencje w zatrzymaniu krążenia, ciężkim zawale serca, udarze, anafilaksji i urazach wielonarządowych.",
        "Wsparcie medyczne BLS karetek ('ALS intercept') podczas transportu krytycznych chorych.",
        "Współpraca z EMS Supervisor przy segregacji START na wypadkach masowych.",
        "Opieka medyczna nad strażakami w ramach ciężkich zdarzeń (stanowisko ALS przy Rehab)."
      ],
      useExamples: [
        "Natychmiastowe dotarcie do mężczyzny z wstrząsem anafilaktycznym i podanie adrenaliny przed przyjazdem karetki.",
        "Przejęcie resuscytacji zaawansowanej od załogi Engine 18 i podanie leków według wytycznych ACLS.",
        "Współpraca z karetką BLS w trakcie przewozu ciężko rannego po wypadku motocyklowym."
      ]
    },
    basicInfo: [
      "Pojazdy typu Paramedic Unit (w systemach USA spotykane jako Medic Squad, ALS Rapid Response Vehicle lub Chase Car / Fly Car) rozwiązują istotny problem logistyczny: nie każdy przypadek wymaga wielkiego ambulansu w każdej remizie, natomiast minuty w zatrzymaniu krążenia lub ciężkim urazie decydują o życiu.",
      "Gdy wyjeżdża Paramedic Unit wraz z karetką BLS (z EMT), na miejscu Paramedic przeprowadza zaawansowaną diagnostykę (np. 12-odprowadzeniowe EKG), zabezpiecza dostęp naczyniowy/doszpikowy i podaje leki. Następnie podczas drogi do szpitala wsiada z tyłu karetki, przejmując opiekę nad krytycznym pacjentem, podczas gdy drugi ratownik podąża za nimi lub pozostawia jednostkę na miejscu.",
      "Taki podział doskonale porządkuje role w FiveM RP: wyraźnie oddziela rolę 'strażak-EMT', 'karetka transportowa' i 'specjalista ALS Paramedic'."
    ],
    purpose:
      "Błyskawiczne dostarczenie zaawansowanych procedur ratownictwa medycznego (ALS) w najcięższych stanach zagrożenia życia i wsparcie zespołów BLS.",
    whenToUse: [
      "Zatrzymanie krążenia (Cardiac Arrest), zawał serca, udar mózgu i niewydolność oddechowa.",
      "Ciężkie wypadki drogowe, oparzenia dróg oddechowych i rozległe krwotoki.",
      "Sytuacje, gdy najbliższa dostępna karetka jest poziomu BLS lub ma długi czas dojazdu.",
      "Zabezpieczenie ALS podczas dużych pożarów, akcji HazMat i zdarzeń masowych (MCI)."
    ],
    equipment: [
      { name: "Zaawansowany kardiomonitor / defibrylator manualny (12-lead ECG)", note: "Wyłącznie dla poziomu ALS / Paramedic." },
      { name: "Apteczka lekowa ACLS i zestaw dostępów dożylnych / doszpikowych (IV/IO)", note: "Podawane zgodnie z protokołami medycznymi." },
      { name: "Zestaw do zaawansowanego udrażniania dróg oddechowych", note: "Np. rurki nadgłośniowe/intubacyjne wg lokalnego protokołu." },
      { name: "Sprzęt BLS pierwszej reakcji (tlen, krwotoczny, BVM)", linkId: "cat03-medical-kit-ems" }
    ],
    flowchart: {
      title: "Schemat współpracy Paramedic Unit z Engine i Ambulance",
      nodes: [
        { id: "pm1", label: "Wezwanie o wysokim priorytecie medycznym (ALS)", type: "start" },
        { id: "pm2", label: "Szybki dojazd Paramedic Unit (ocena bezpieczeństwa sceny + BSI)", type: "process" },
        { id: "pm3", label: "Rozpoczęcie / przejęcie zaawansowanej diagnostyki i interwencji ALS", type: "process" },
        { id: "pm4", label: "Czy stan pacjenta wymaga dalszej asysty Paramedic w transporcie?", type: "decision", yesTo: "pm5", noTo: "pm6" },
        { id: "pm5", label: "Paramedic jedzie w karetce Ambulance do szpitala ('ALS upgrade')", type: "process" },
        { id: "pm6", label: "Stabilny pacjent przekazany załodze BLS (downgrade) do transportu", type: "process" },
        { id: "pm7", label: "Raport i gotowość jednostki na kolejne wezwanie", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczne przejęcie pacjenta z rąk BLS",
        desc: "Pozwól strażakom z Engine kontynuować nieprzerwane uciśnięcia klatki piersiowej, podczas gdy podłączasz kardiomonitor, oceniasz rytm i planujesz leki.",
        checklist: [
          "Minimalizacja przerw w RKO zgodnie z AHA.",
          "Potwierdzony raport o czasie zdarzenia i wykonanych czynnościach."
        ]
      },
      {
        title: "Decyzja o poziomie transportu",
        desc: "Po opanowaniu stanu nagłego przekaż jasną informację załodze karetki: czy pacjent jedzie w eskorcie Paramedica (ALS), czy nie wymaga zaawansowanego nadzoru (BLS).",
        checklist: [
          "Wcześniejsze powiadomienie szpitala (Hospital Notification) przy podejrzeniu zawału/udaru.",
          "Bezpieczne zabezpieczenie sprzętu w karetce."
        ]
      },
      {
        title: "Uzupełnienie leków i odzyskanie gotowości",
        desc: "Zabezpiecz niewykorzystane leki, uzupełnij elektrody i zestawy IV przed powrotem do patrolu.",
        checklist: [
          "Kontrola ważności i zaplombowania leków kontrolowanych.",
          "Pełny raport medyczny (ePCR)."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa i ograniczeń prawnych ALS",
      items: [
        "Wykonywanie procedur ALS (leki, defibrylacja manualna, intubacja) przez osobę bez uprawnień Paramedic jest poważnym naruszeniem standardów i prawa (NHTSA).",
        "Paramedic Unit nie jest pojazdem transportowym — nie przewoź w nim pacjenta na siedzeniu pasażera!",
        "Obowiązuje ta sama zasada bezpieczeństwa sceny co przy ambulansach: brak wjazdu na aktywną strzelaninę czy do płonącego budynku."
      ]
    },
    rpExample: {
      title: "Wsparcie ALS przy zatrzymaniu krążenia",
      dispatch: "Dispatch: Engine 18, Medic 18, Ambulance 18 — CPR in progress at Mirror Park.",
      radio: [
        "Medic 18: Medic 18 on scene, assuming patient care from Engine 18. Placing patient on cardiac monitor, upgrading Ambulance 18 to ALS transport."
      ],
      narrative: [
        "Strażacy z Engine 18 wykonują uciśnięcia i wentylację BVM, podczas gdy zespół Medic 18 błyskawicznie wchodzi z monitorem i torbą lekową.",
        "Po załadowaniu pacjenta do karetki Paramedic kontynuuje zaawansowaną opiekę podczas drogi do szpitala, dając poszkodowanemu największą szansę przeżycia."
      ],
      rpNote: "W FiveM RP ten podział ról (Engine = BLS start, Medic = ALS upgrade, Ambulance = transport) sprawia, że każdy gracz na scenie ma ważne, sensowne zadanie."
    },
    commonMistakes: [
      "Próba transportowania leżącego pacjenta w bagażniku SUV-a Paramedic Unit.",
      "Odgrywanie czynności ALS przez nieuprawnionego strażaka zamiast poczekania na Paramedic Unit.",
      "Opóźnianie lub przerywanie RKO podczas rozmów i podpinania sprzętu.",
      "Wjeżdżanie do strefy gorącej pożaru lub zdarzenia z bronią."
    ],
    relatedIds: ["cat04-ambulance", "cat03-medical-kit-ems", "cat04-fire-engine"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat04-hazmat-unit",
    categoryId: "cat-04",
    code: "4.13",
    title: "HazMat Unit (Jednostka materiałów niebezpiecznych)",
    shortTitle: "HazMat Unit",
    badge: "HazMat Technician • OSHA 1910.120",
    standardType: "real",
    trainingRequired: "Wymagane szkolenie HazMat Technician (OSHA HAZWOPER 29 CFR 1910.120)",
    tags: ["HazMat", "materiały niebezpieczne", "Level A", "Level B", "decon", "ERG", "NFPA 704", "wyciek chemiczny"],
    summary:
      "Wysoce wyspecjalizowany pojazd (ciężarówka lub zabudowa kontenerowa) przewożący kombinezony gazoszczelne, analizatory chemiczne, sprzęt do uszczelniania wycieków oraz zestawy dekontaminacyjne. Stosowany wyłącznie w zdarzeniach z udziałem substancji niebezpiecznych (CBRN / HazMat).",
    photoId: "veh_hazmat_unit",
    vehicleMeta: {
      category: "Specjalistyczny (HazMat)",
      callsignExample: "HazMat 18 / HazMat Squad 1",
      crew: "Wyłącznie przeszkoleni technicy HazMat (Technician level)",
      primaryRole: "Identyfikacja nieznanych chemikaliów, ograniczanie i uszczelnianie wycieków w strefie gorącej oraz nadzór nad dekontaminacją.",
      differences: [
        "W przeciwieństwie do zwykłych wozów Engine/Truck posiada kombinezony ochrony chemicznej (Level A/B/C), zaawansowane mierniki i zestawy naprawcze do cystern i beczek.",
        "Nie służy do zwykłego gaszenia pożarów (choć współdziała przy pożarach chemicznych i cystern).",
        "Operacje zawsze odbywają się z podziałem na strefy Hot / Warm / Cold zgodnie z OSHA HAZWOPER."
      ],
      limitations: [
        "Bardzo długi czas przygotowania wejścia (ubieranie kombinezonów, badanie ciśnienia, budowa Decon).",
        "Zasób rzadki na skalę miasta/hrabstwa — nie wysyła się go do zwykłych małych wycieków oleju silnikowego z auta.",
        "Żaden zwykły strażak bez kwalifikacji HazMat Technician nie ma prawa wchodzić w głąb strefy gorącej!"
      ],
      typicalTasks: [
        "Rozpoznanie i pomiar nieznanych substancji (kwasy, zasady, gazy toksyczne, paliwa).",
        "Zatrzymywanie wycieków z uszkodzonych cystern, beczek i instalacji przemysłowych.",
        "Budowa korytarza dekontaminacji (Decon Corridor) wraz ze wsparciem Engine/Truck.",
        "Doradztwo taktyczne dla IC na podstawie przewodnika DOT ERG i normy NFPA 704."
      ],
      useExamples: [
        "Wyciek chloru lub amoniaku w chłodni przemysłowej.",
        "Rozbicie cysterny z niezidentyfikowaną substancją żrącą na autostradzie.",
        "Podejrzana przesyłka proszkowa w budynku urzędowym."
      ]
    },
    basicInfo: [
      "HazMat Unit jest 'laboratorium i warsztatem naprawczym' dla zdarzeń chemicznych, biologicznych i radiologicznych. Obsługiwany jest zgodnie z federalnymi wymogami OSHA 29 CFR 1910.120 (HAZWOPER), które ściśle oddzielają zadania pierwszych przybyłych strażaków (First Responder Operations) od zadań techników HazMat (Technician).",
      "Pierwszy na miejscu Engine 18 NIE podchodzi do nieznanego obłoku ani kałuży — stosuje zasadę izolacji, oceny z daleka (lornetka + przewodnik DOT ERG), ustawienia pod wiatr i pod górę (uphill & upwind) oraz wezwania HazMat Unit.",
      "Na wyposażeniu wozu znajdują się między innymi kombinezony hermetyczne (Level A — z SCBA wewnątrz), zestawy neutralizujące i uszczelniające (korki, obejmy, zestawy Chlorine Kit), spektrometry, mierniki wielogazowe i radiometry."
    ],
    purpose:
      "Bezpieczna identyfikacja, kontrola, ograniczanie wycieków oraz neutralizacja zagrożeń chemicznych i dekontaminacja poszkodowanych oraz ratowników.",
    whenToUse: [
      "Wycieki nieznanych chemikaliów, kwasów, gazów toksycznych i materiałów biologicznych.",
      "Wypadki cystern i pojazdów z tablicami DOT / rombami NFPA 704.",
      "Masowe skażenia wymagające rozbudowanego korytarza dekontaminacji.",
      "Podejrzane paczki i incydenty w laboratoriach lub zakładach przemysłowych."
    ],
    equipment: [
      { name: "Kombinezony chemiczne Level A / B / C", note: "Turnout Gear NIE chroni przed gazami i kwasami!" },
      { name: "Zaawansowane mierniki chemiczne, PID, pH i radiometry", linkId: "cat03-gas-detector" },
      { name: "Zestawy do uszczelniania beczek i zaworów", note: "Używane wyłącznie przez techników." },
      { name: "Przewodnik DOT ERG oraz baza danych substancji (np. WISER/CAMEO)", note: "Ustalenie stref izolacji i ewakuacji." },
      { name: "Sprzęt do budowy korytarza dekontaminacji (Decon)", note: "Oddzielna strefa Warm Zone." }
    ],
    flowchart: {
      title: "Schemat bezpiecznego włączenia HazMat Unit",
      nodes: [
        { id: "hm1", label: "Podejrzenie zdarzenia chemicznego (HazMat)", type: "start" },
        { id: "hm2", label: "Pierwszy wóz: Uphill & Upwind + izolacja + lornetka + ERG", type: "warning", detail: "Zakaz wchodzenia w obłok lub rozlewisko!" },
        { id: "hm3", label: "Wyznacz strefy: Hot Zone / Warm Zone (Decon) / Cold Zone", type: "process" },
        { id: "hm4", label: "Czy gotowy jest korytarz Decon oraz zespół wsparcia (backup)?", type: "decision", yesTo: "hm5", noTo: "hm4b" },
        { id: "hm4b", label: "Wstrzymaj wejście! Najpierw rozstaw Decon i backup", type: "warning" },
        { id: "hm5", label: "Wejście techników HazMat w dobranym stroju (Level A/B/C) — identyfikacja i tamowanie", type: "process" },
        { id: "hm6", label: "Pełna dekontaminacja po wyjściu i przekazanie terenu firmie specjalistycznej", type: "end" }
      ]
    },
    steps: [
      {
        title: "Podejście pod wiatr i pod górę (Uphill, Upwind)",
        desc: "Ustaw wszystkie pojazdy w bezpiecznej strefie zimnej (Cold Zone), wyznaczając kierunek na podstawie kierunku wiatru i nachylenia terenu.",
        checklist: [
          "Brak wjazdu oponami w rozlane płyny.",
          "Zidentyfikowanie numeru UN lub symbolu z lornetki (wg DOT ERG)."
        ]
      },
      {
        title: "Budowa stref i gotowość Decon przed wejściem",
        desc: "Zanim para techników przekroczy granicę Hot Zone, w strefie ciepłej (Warm Zone) musi być już gotowy działający korytarz dekontaminacji.",
        checklist: [
          "Dostępna woda do mycia i baseny na odpady.",
          "Gotowa para rezerwowa (Backup Entry Team) w tej samej klasie ochrony."
        ]
      },
      {
        title: "Działanie techników i zakończenie",
        desc: "Przeprowadź precyzyjne pomiary i zatrzymaj wyciek. Po powrocie przejdź pełną dekontaminację i oddaj pozostałe odpady autoryzowanym służbom środowiskowym.",
        checklist: [
          "Medyczna kontrola (Rehab) każdego technika przed i po wyjściu z kombinezonu Level A.",
          "Dokładne udokumentowanie substancji i ewentualnej ekspozycji."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Bezwzględne zakazy w działaniach HazMat",
      items: [
        "Zwykłe ubranie bojowe (Turnout Gear) NIE jest strojem chemicznym i nie chroni przed przenikaniem toksycznych par i kwasów!",
        "Nigdy nie podchodź z 'nosem' do kałuży, by 'powąchać co to jest' — zasada kciuka (Rule of Thumb).",
        "W atmosferze potencjalnie wybuchowej zakaz używania zwykłych silników, iskrzących narzędzi i telefonów bez certyfikatu."
      ]
    },
    rpExample: {
      title: "Rozbicie ciężarówki z beczkami na autostradzie",
      dispatch: "Dispatch: Engine 18, Battalion 1, HazMat 18 — overturned cargo truck leaking yellow vapor.",
      radio: [
        "Engine 18: Stopping uphill and upwind, approx 300 feet out. Reading placard via binoculars, referencing ERG. Holding back traffic, waiting for HazMat 18."
      ],
      narrative: [
        "Załoga Engine 18 postępuje wzorowo: nie wbiega bohatersko w żółtą chmurę, tylko zamyka ruch i sprawdza tablicę UN z daleka.",
        "Po przybyciu HazMat 18 uruchamiany jest korytarz Decon w strefie ciepłej, a dopiero potem dwójka techników w kombinezonach Level A wchodzi przeprowadzić pomiary."
      ],
      rpNote: "Nawet samo użycie hasła 'Uphill, Upwind, Upstream' oraz sprawdzenie tablicy przez lornetkę zamiast podbiegania jest wzorcem amerykańskiego RP HazMat."
    },
    commonMistakes: [
      "Wchodzenie zwykłego strażaka w Turnout Gear prosto w wyciek chemiczny.",
      "Parkowanie pojazdów z wiatrem (downwind) prosto w dym lub chmurę gazu.",
      "Wysyłanie techników do strefy gorącej bez gotowego korytarza Decon i zespołu rezerwowego.",
      "Wzywanie ciężkiego HazMat Unit do kilku kropel płynu chłodniczego po małej stłuczce."
    ],
    relatedIds: ["cat04-command-vehicle", "cat04-support-vehicle", "cat03-gas-detector", "cat03-scba"],
    sourceIds: ["osha_hazwoper", "dot_erg", "nfpa_704", "fema_nims"]
  },
  {
    id: "cat04-utility-vehicle",
    categoryId: "cat-04",
    code: "4.14",
    title: "Utility Vehicle (Pojazd użytkowy / gospodarczy)",
    shortTitle: "Utility Vehicle",
    badge: "Logistyka i Transport • Wsparcie",
    standardType: "real",
    tags: ["Utility", "Utility 18", "pickup", "transport", "sprzęt", "logistyka", "pachołki", "wsparcie stacji"],
    summary:
      "Wielozadaniowy lekki pojazd użytkowy (zazwyczaj pick-up 4x4 lub mała ciężarówka skrzyniowa) wykorzystywany do przewozu dodatkowego sprzętu, pachołków, generatorów, węży zapasowych, sorbentu oraz codziennych zadań administracyjnych i technicznych remizy.",
    photoId: "veh_utility_vehicle",
    vehicleMeta: {
      category: "Wsparcia / Logistyczny",
      callsignExample: "Utility 18",
      crew: "Zazwyczaj 1–2 osoby",
      primaryRole: "Transport sprzętu zapasowego, logistyka stacyjna, wsparcie blokady ruchu i zaopatrzenie na miejscu długotrwałych interwencji.",
      differences: [
        "W przeciwieństwie do Brush Truck nie posiada modułu gaśniczego z pompą ani zbiornika wody.",
        "Od pojazdu Battalion Chief różni się brakiem funkcji sztabowego dowodzenia i tablic ICS.",
        "Od Support Vehicle bywa mniejszy i prostszy — przeznaczony głównie do szybkich zadań ładunkowych i gospodarczych."
      ],
      limitations: [
        "Brak zdolności gaśniczych, ratownictwa technicznego i transportu chorych.",
        "Nie jest głównym pojazdem pierwszej linii w pożarach budynków ani w działaniach ratowniczych."
      ],
      typicalTasks: [
        "Dowożenie brudnego lub mokrego sprzętu po pożarze (koncepcja Clean Cab — by nie wozić sadzy w kabinie Engine!).",
        "Transport pachołków, znaków drogowych, sorbentu i zapasowych węży.",
        "Ciągnięcie lekkich przyczep (łódź ratownicza, przyczepa z pianą, UTV/ATV).",
        "Codzienne sprawy techniczne, transport zaopatrzenia i szkolenia poligonowe."
      ],
      useExamples: [
        "Zabranie zabrudzonych kurtek i węży po pożarze domu do prania w remizie.",
        "Dowóz łodzi na przyczepie nad zbiornik wodny w ramach akcji poszukiwawczej.",
        "Zabezpieczenie pobocza pachołkami i sorbentem podczas rozległego wycieku oleju."
      ]
    },
    basicInfo: [
      "Choć Utility Vehicle rzadko pojawia się na plakatach filmowych, każda prawdziwa remiza w USA posiada co najmniej jeden taki samochód. Odciąża on drogie, wyspecjalizowane wozy gaśnicze z zadań transportowych, które mogłyby obniżać ich gotowość lub zanieczyszczać kabinę załogi.",
      "W dobie standardów profilaktyki nowotworowej (Clean Cab concept) pick-up Utility jest nieoceniony po dużym pożarze: na jego otwartą pakę wrzuca się worki z brudnymi od sadzy ubraniami bojowymi, okopconymi wężami i pustymi butlami, zamiast pakować je do czystego wnętrza Engine 18.",
      "Pojazd ten często posiada także hak holowniczy do transportu lekkich przyczep z łodzią, quadami ATV/UTV lub sprzętem szkoleniowym."
    ],
    purpose:
      "Sprawna obsługa logistyczna remizy i akcji, transport ładunków zapasowych oraz wsparcie koncepcji Clean Cab poprzez separację zabrudzonego sprzętu.",
    whenToUse: [
      "Odbiór brudnych węży i skażonego PPE z miejsca pożaru po zakończeniu działań.",
      "Dowiezienie dodatkowego sprzętu (np. sorbentu, pachołków, wody pitnej, narzędzi).",
      "Holowanie przyczep ratowniczych (łódź, UTV, agregat).",
      "Przejazdy szkoleniowe, inspekcje obiektów i zadania administracyjne."
    ],
    equipment: [
      { name: "Otwarta skrzynia ładunkowa / uchwyty mocujące i pasy transportowe", note: "Zabezpieczenie ładunku przed przemieszczaniem." },
      { name: "Pachołki, lampy ostrzegawcze, worki z sorbentem i łopaty", note: "Szybkie wsparcie przy wypadkach." },
      { name: "Worki na brudne PPE i mokre węże", linkId: "cat03-maintenance-decon" },
      { name: "Gaśnica, prosta apteczka i radiostacja", linkId: "cat03-portable-radio" }
    ],
    flowchart: {
      title: "Wykorzystanie Utility Vehicle w logistyce po pożarze",
      nodes: [
        { id: "ut1", label: "Zapotrzebowanie na transport sprzętu / odbiór po pożarze", type: "start" },
        { id: "ut2", label: "Załaduj sprzęt i zabezpiecz pasami ładunkowymi", type: "process" },
        { id: "ut3", label: "Czy przewożony sprzęt jest zanieczyszczony sadzą lub błotem?", type: "decision", yesTo: "ut4", noTo: "ut5" },
        { id: "ut4", label: "Zapakuj w szczelne worki na skrzynię ładunkową (Clean Cab!)", type: "process" },
        { id: "ut5", label: "Przewieź bezpośrednio do wyznaczonej strefy Staging / remizy", type: "process" },
        { id: "ut6", label: "Rozładuj, oczyść pakę i wróć do gotowości", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczny załadunek i mocowanie",
        desc: "Upewnij się, że ciężkie przedmioty, butle lub pachołki nie przesuną się ani nie wypadną podczas hamowania i jazdy po zakrętach.",
        checklist: [
          "Ładunek przypięty pasami lub zabezpieczony siatką.",
          "Nie przekraczaj dopuszczalnej masy pojazdu i haka holowniczego."
        ]
      },
      {
        title: "Ustawienie w strefie wsparcia (Staging)",
        desc: "Na miejscu aktywnego zdarzenia nie pchaj się pod sam front pożaru — zaparkuj w miejscu wskazanym przez IC/Logistics, zostawiając przestrzeń wozom bojowym.",
        checklist: [
          "Światła ostrzegawcze używane adekwatnie do sytuacji.",
          "Melduj przybycie do IC lub Logistics."
        ]
      },
      {
        title: "Oczyszczenie po transporcie skażonego sprzętu",
        desc: "Po rozładowaniu brudnych węży lub worków z PPE umyj pakę łagodnym środkiem i wodą, zanim przewieziesz czysty sprzęt medyczny lub prowiant.",
        checklist: [
          "Zasada czystości i segregacji ładunków.",
          "Uzupełnienie paliwa po trasie."
        ]
      }
    ],
    safety: {
      level: "info",
      title: "Bezpieczeństwo jazdy i transportu",
      items: [
        "Przewożenie strażaków na otwartej skrzyni ładunkowej (pace) jest niedopuszczalne i śmiertelnie niebezpieczne!",
        "Utility Vehicle nie zastępuje wozu bojowego — nie wysyłaj go w bezpośredni środek pożaru budynku.",
        "Zawsze sprawdzaj zabezpieczenie zaczepu, łańcuchów bezpieczeństwa i świateł podczas holowania przyczepy."
      ]
    },
    rpExample: {
      title: "Odbiór brudnego sprzętu i wsparcie po pożarze magazynu",
      dispatch: "Dispatch: Utility 18 requested at scene for overhaul equipment and decon bag transport.",
      radio: [
        "Utility 18: Utility 18 on scene in cold zone, ready to load contaminated PPE bags and wet supply hose."
      ],
      narrative: [
        "Po opanowaniu dużego pożaru Utility 18 podjeżdża w pobliże strefy Gross Decon, odbiera szczelne worki z brudnymi kurtkami i mokrymi wężami.",
        "Dzięki temu załoga Engine 18 wraca do remizy w czystej kabinie, nie wdychając przez całą drogę toksycznego dymu."
      ],
      rpNote: "Nawet krótka obecność Utility 18 podczas większej akcji świetnie odzwierciedla prawdziwe funkcjonowanie amerykańskiej remizy."
    },
    commonMistakes: [
      "Wysyłanie zwykłego Utility Vehicle jako pierwszego wozu do pożaru budynku.",
      "Przewożenie niezamocowanego sprzętu luzem na otwartej pace.",
      "Wożenie brudnego, pachnącego spalenizną sprzętu razem z czystymi ubraniami i jedzeniem.",
      "Zastawianie miejsca podjazdu dla drabin lub karetek."
    ],
    relatedIds: ["cat04-support-vehicle", "cat04-air-light-unit", "cat03-maintenance-decon"],
    sourceIds: ["nfpa_1500", "niosh_fire", "lafd", "safd_rp"]
  },
  {
    id: "cat04-support-vehicle",
    categoryId: "cat-04",
    code: "4.15",
    title: "Support Vehicle (Pojazd wsparcia logistycznego / Rehab)",
    shortTitle: "Support Vehicle",
    badge: "Wsparcie i Logistyka • ICS Logistics",
    standardType: "real",
    tags: ["Support Vehicle", "Rehab", "logistyka", "wsparcie", "nawodnienie", "cień", "namiot", "wielogodzinna akcja"],
    summary:
      "Większy pojazd wsparcia operacyjnego i logistycznego (van, autobus lub zabudowany box truck) wykorzystywany podczas długotrwałych pożarów i katastrof. Zapewnia zapas sprzętu, zaplecze odpoczynku i regeneracji ratowników (Rehab Unit), namioty, napoje, koce oraz materiały zużywalne.",
    photoId: "veh_support_vehicle",
    vehicleMeta: {
      category: "Wsparcia / Logistyczny",
      callsignExample: "Support 18 / Rehab 18",
      crew: "Zazwyczaj 1–2 osoby wsparcia logistycznego (często z podstawowym przeszkoleniem EMS do kontroli Rehab)",
      primaryRole: "Utrzymanie sprawności fizycznej i moralnej ratowników (Rehab: woda, cień, odpoczynek, monitoring) oraz logistyka dużych zdarzeń.",
      differences: [
        "W przeciwieństwie do małego Utility Vehicle ma zamkniętą, pojemną zabudowę pozwalającą przewozić namioty, ławki, chłodnice, zapasy piany, sorbentu i suche ubrania.",
        "Od Air and Light Unit różni się brakiem głównej sprężarki do napełniania butli SCBA i masztów oświetleniowych (choć często współpracują obok siebie!).",
        "Od Ambulance różni się funkcją — zapewnia odpoczynek i regenerację strażakom, nie transportuje krytycznych pacjentów do szpitala."
      ],
      limitations: [
        "Nie bierze udziału w bezpośredniej walce z ogniem ani w ratownictwie technicznym.",
        "Włączany głównie przy długich zdarzeniach (wieloalarmowe pożary, Wildland, upały, katastrofy)."
      ],
      typicalTasks: [
        "Rozstawienie punktu regeneracji (Rehab Sector): woda, elektrolity, przekąski, chłodzenie/ogrzewanie, siedzenia w cieniu.",
        "Dostarczanie zapasowych czystych kominiarek, rękawic, worków na brudne PPE i ręczników do Decon.",
        "Wsparcie medyczne monitoringu zmęczenia (we współpracy z EMS).",
        "Dowóz materiałów eksploatacyjnych (np. piany, paliwa do pił, baterii, pachołków)."
      ],
      useExamples: [
        "Długotrwały pożar magazynu trwający ponad 2 godziny w upalnym słońcu.",
        "Wielodniowa akcja leśna w okolicach Mount Chiliad.",
        "Zimne noce podczas powodzi lub poszukiwań w górach — zapewnienie ogrzewania i ciepłych napojów."
      ]
    },
    basicInfo: [
      "Strażak wyczerpany cieplnie i odwodniony popełnia błędy, traci koncentrację i jest podatny na zawał serca — statystycznie najczęstszą przyczynę zgonów strażaków w USA (USFA/NIOSH). Z tego powodu nowoczesne standardy NFPA 1500/1584 kładą ogromny nacisk na organizację punktu Rehab (Rehabilitation).",
      "Support Vehicle dowozi na miejsce zdarzenia wszystko, czego nie ma w pierwszych wozach: składane namioty dające cień, krzesła, ogromne termosy z wodą i elektrolitami, wentylatory chłodzące lub nagrzewnice, chusteczki dekontaminacyjne, czyste ręczniki, a także zapasowe ubrania na zmianę.",
      "W dużych akcjach Support Vehicle działa w strefie zimnej (Cold Zone), zawsze blisko Air and Light Unit, tworząc sprawny hub logistyczny do rotacji rot."
    ],
    purpose:
      "Ochrona zdrowia i wydolności ratowników podczas wymagających i długotrwałych interwencji oraz zapewnienie ciągłości dostaw materiałów wspierających.",
    whenToUse: [
      "Każdy pożar trwający dłużej niż zużycie 1–2 butli SCBA przez załogi lub w ekstremalnych temperaturach.",
      "Pożary wieloalarmowe, akcje Wildland, poszukiwania w terenie i katastrofy budowlane.",
      "Zdarzenia wymagające dużych ilości sorbentu, wody pitnej, paliwa lub namiotów."
    ],
    equipment: [
      { name: "Składane namioty, krzesła i chłodzenie / ogrzewanie", note: "Podstawa stanowiska Rehab w strefie zimnej." },
      { name: "Zapasy wody, napojów elektrolitowych i lekkich przekąsek", note: "Profilaktyka odwodnienia i przegrzania." },
      { name: "Chusteczki dekontaminacyjne, czyste ręczniki i worki", linkId: "cat03-maintenance-decon" },
      { name: "Zapasowe kominiarki, rękawice i suche koszulki", linkId: "cat03-protective-hood" },
      { name: "Sprzęt podstawowy do monitoringu parametrów (współpraca z EMS)", note: "Tętno, ciśnienie, samopoczucie." }
    ],
    flowchart: {
      title: "Funkcjonowanie stanowiska Rehab (Support Vehicle)",
      nodes: [
        { id: "sv1", label: "Długotrwała akcja — IC aktywuje Support Vehicle / Rehab", type: "start" },
        { id: "sv2", label: "Ustaw pojazd w strefie zimnej (pod wiatr, z dala od spalin!)", type: "process" },
        { id: "sv3", label: "Rozstaw namiot, wodę, chusteczki Decon i siedzenia", type: "process" },
        { id: "sv4", label: "Rota wychodzi po 2 butlach lub ciężkiej pracy — przechodzi do Rehab", type: "process" },
        { id: "sv5", label: "Czy ratownik ma objawy wyczerpania cieplnego / złe parametry?", type: "decision", yesTo: "sv6", noTo: "sv7" },
        { id: "sv6", label: "Natychmiastowe przekazanie pod opiekę EMS i wyłączenie z akcji!", type: "warning" },
        { id: "sv7", label: "Nawodnienie, odpoczynek i zgoda na powrót do Staging / rotacji", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczna lokalizacja z dala od dymu i spalin",
        desc: "Punkt Rehab nie może stać za rurami wydechowymi pracujących pomp ani w smudze dymu. Ustaw go tak, by strażacy mogli zdjąć kurtki i oddychać naprawdę czystym powietrzem.",
        checklist: [
          "Wyraźna odległość od strefy ciepłej i gorącej.",
          "Dobry dojazd również dla karetki w razie potrzeby medycznej."
        ]
      },
      {
        title: "Obowiązkowy cykl w Rehab (Clean Hands Before Drinking)",
        desc: "Zanim ratownik sięgnie po wodę lub przekąskę, musi umyć lub dokładnie wytrzeć ręce i twarz chusteczkami — nigdy nie jedz i nie pij bezpośrednio z sadzą na dłoniach!",
        checklist: [
          "Dostępne chusteczki dekontaminacyjne przy wejściu.",
          "Co najmniej 15–20 minut realnego odpoczynku i zdjęcia kurtki (wg potrzeb)."
        ]
      },
      {
        title: "Kontrola gotowości do powrotu",
        desc: "Współpracuj z ratownikami EMS przy obserwacji oznak udaru cieplnego, zawrotów głowy i silnego zmęczenia. Dopiero wypoczęty strażak wraca do strefy Staging.",
        checklist: [
          "Rejestracja wejścia/wyjścia rot w Accountability.",
          "Uzupełnienie zapasów wody i chusteczek po zakończeniu akcji."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Profilaktyka zawałów i udaru cieplnego",
      items: [
        "Zignorowanie odpoczynku i odwodnienia to jedna z głównych przyczyn nagłych zgonów strażaków w trakcie akcji w USA.",
        "Nie jedz ani nie pij w brudnym sprzęcie i bez umycia rąk — wchłanianie toksyn przez usta gwałtownie zwiększa ryzyko chorób.",
        "Umieszczanie punktu Rehab w pobliżu spalin generatorów lub wozów niweczy cały sens odpoczynku."
      ]
    },
    rpExample: {
      title: "Rotacja i odpoczynek przy pożarze hurtowni w upalny dzień",
      dispatch: "Dispatch: Support 18 dispatched to 2nd Alarm commercial fire for Rehab operations.",
      radio: [
        "Support 18: Rehab established in the shaded lot north of the incident, upwind of smoke. Water, cooling fans, and decon wipes ready."
      ],
      narrative: [
        "Zmęczona załoga Engine 18 po dwóch butlach schodzi z linii, zdejmuje kurtki, dokładnie wyciera ręce i karki chusteczkami.",
        "Przez kilkanaście minut siedzą w cieniu z wodą elektrolitową i rozmawiają spokojnie z ratownikiem medycznym, po czym odzyskują pełną gotowość do powrotu."
      ],
      rpNote: "Nawet krótka scena 'przerwy na wodę i Rehab' pokazuje świetne zrozumienie ludzkiej wytrzymałości — w dobrym RP strażacy nie są robotami!"
    },
    commonMistakes: [
      "Odgrywanie wielogodzinnej akcji w upale bez żadnej rotacji ani wody.",
      "Jedzenie i picie w rękawicach lub z rękami pokrytymi sadzą.",
      "Rozstawianie namiotu Rehab w dymie lub tuż przy wydechach ciężkich wozów.",
      "Mylenie Support Vehicle z pojazdem technicznym Rescue lub z karetką."
    ],
    relatedIds: ["cat04-air-light-unit", "cat04-utility-vehicle", "cat03-maintenance-decon", "cat03-protective-hood"],
    sourceIds: ["nfpa_1500", "usfa_stats", "niosh_fire", "fema_nims"]
  },
  {
    id: "cat04-air-light-unit",
    categoryId: "cat-04",
    code: "4.16",
    title: "Air and Light Unit (Wóz powietrzno-oświetleniowy)",
    shortTitle: "Air and Light Unit",
    badge: "SCBA i Oświetlenie • NFPA 1901 / 1500",
    standardType: "real",
    tags: ["Air and Light", "Air Truck", "Light 18", "SCBA refill", "butle", "sprężarka", "oświetlenie", "maszt", "generator"],
    summary:
      "Specjalistyczny pojazd wsparcia wyposażony w wysokociśnieniową sprężarkę i bank butli (Cascade System) do ładowania aparatów SCBA na miejscu akcji oraz potężny generator prądotwórczy z masztami oświetleniowymi. Niezastąpiony przy dużych pożarach nocnych i wielogodzinnych akcjach.",
    photoId: "veh_air_light_unit",
    vehicleMeta: {
      category: "Wsparcia / Techniczny",
      callsignExample: "Air & Light 18 / Air Utility 18",
      crew: "Zazwyczaj 1–2 osoby (przeszkolony operator systemu napełniania i generatora)",
      primaryRole: "Uzupełnianie powietrza w butlach SCBA na miejscu zdarzenia, dostarczanie zapasowych butli oraz oświetlanie dużych scen w nocy.",
      differences: [
        "W przeciwieństwie do zwykłego Support Vehicle (który dba o wodę pitną i namiot Rehab) Air & Light skupia się na technicznym zapleczu powietrznym (SCBA) i energetyczno-oświetleniowym.",
        "Nie ma pompy wodnej ani drabin — jego miejsce jest zawsze w bezpiecznej strefie zimnej (Cold Zone).",
        "Dzięki stacji napełniania (Containment Fill Station) umożliwia bezpieczne ładowanie pustych butli kompozytowych bez powrotu do remizy."
      ],
      limitations: [
        "Zasób rzadki — wzywa się go na większe pożary, zdarzenia HazMat i akcje nocne.",
        "Musi pracować wyłącznie w CZYSTYM powietrzu — wlot sprężarki w dymie lub spalinach może zatruć wszystkie napełniane butle!"
      ],
      typicalTasks: [
        "Wymiana pustych butli SCBA na pełne i ładowanie ich w osłoniętej komorze (Containment Fill Station).",
        "Zasilanie potężnych reflektorów masztowych i przenośnych podczas akcji nocnych.",
        "Dostarczanie zasilania awaryjnego do oświetlenia strefy Rehab lub stanowiska dowodzenia.",
        "Często wspiera także koordynację wymiany masek i higieny butli po wyjściu z ognia."
      ],
      useExamples: [
        "Pożar wielopiętrowego budynku mieszkalnego w nocy (wymiana kilkudziesięciu butli SCBA).",
        "Długotrwała operacja HazMat lub poszukiwania pod gruzowiskiem po zmroku.",
        "Poważny wypadek ciężarówki na ciemnym odcinku autostrady."
      ]
    },
    basicInfo: [
      "W dużych pożarach budynków powietrze w butlach SCBA kończy się znacznie szybciej, niż się wydaje — każda pracująca rota zużywa po jednej lub dwie butle w kilkadziesiąt minut. Bez pojazdu Air and Light Unit wozy bardzo szybko zostałyby bez pełnych aparatów oddechowych.",
      "System kaskadowy i sprężarka wysokociśnieniowa umożliwiają uzupełnianie butli bezpośrednio w zamkniętej, pancernej szafie ładującej (Containment Fill Station) chroniącej operatora w razie ewentualnego rozerwania uszkodzonej butli. Powietrze musi być filtrowane i regularnie badane laboratoryjnie!",
      "Drugim filarem wozu jest duży generator i rozsuwany maszt oświetleniowy (Light Tower) rozjaśniający całą strefę pracy, bezpieczne przejścia, drabiny i strefę wypadkową w całkowitych ciemnościach."
    ],
    purpose:
      "Zapewnienie ciągłej dostępności bezpiecznego, czystego powietrza oddechowego dla SCBA oraz niezawodnego oświetlenia i zasilania na miejscu długotrwałych lub nocnych zdarzeń.",
    whenToUse: [
      "Wszystkie pożary wieloalarmowe (Working / 2nd Alarm) z dużym zużyciem aparatów SCBA.",
      "Rozległe wypadki drogowe, zawalenia i akcje poszukiwawcze po zmroku.",
      "Zdarzenia HazMat i przestrzenie zamknięte wymagające długiego oddychania z butli."
    ],
    equipment: [
      { name: "Sprężarka powietrza oddechowego i układ kaskadowy z komorą ładującą", linkId: "cat03-scba", note: "Stacja Fill Station chroni przed ewentualnym rozerwaniem butli." },
      { name: "Bank zapasowych, pełnych butli SCBA na szybką wymianę", note: "Szybki 'bottle swap' dla rot." },
      { name: "Generator prądotwórczy i teleskopowy maszt oświetleniowy", note: "Oświetlanie sceny nocnej." },
      { name: "Przenośne reflektory, kable i przedłużacze przemysłowe", note: "Zawsze uważaj na przewody i wodę!" }
    ],
    flowchart: {
      title: "Bezpieczne stanowisko wymiany i ładowania butli SCBA",
      nodes: [
        { id: "al1", label: "Wezwanie Air and Light Unit na miejsce pożaru", type: "start" },
        { id: "al2", label: "Ustaw wóz pod wiatr (upwind), daleko od dymu i spalin diesla!", type: "warning", detail: "Wlot sprężarki musi zasysać WYŁĄCZNIE czyste powietrze!" },
        { id: "al3", label: "Odbierz puste butle od rot — wykonaj oględziny wzrokowe", type: "process" },
        { id: "al4", label: "Czy butla ma widoczne uszkodzenia, przypalenie lub nieważną próbę?", type: "decision", yesTo: "al5", noTo: "al6" },
        { id: "al5", label: "Odrzuć butlę i oznacz 'OUT OF SERVICE' — ZAKAZ ładowania!", type: "warning" },
        { id: "al6", label: "Ładuj powoli w zamkniętej komorze (Containment Fill Station)", type: "process" },
        { id: "al7", label: "Wydaj pełne butle + monitoruj oświetlenie sceny", type: "end" }
      ]
    },
    steps: [
      {
        title: "Wybór miejsca bez dymu i spalin",
        desc: "To absolutny priorytet: nawet chwilowe zassanie dymu z pożaru lub spalin z wydechu sąsiedniego wozu przez wlot sprężarki zatruje tlenkiem węgla każdą ładowaną butlę!",
        checklist: [
          "Pojazd w strefie zimnej (Cold Zone), upwind od ognia.",
          "Maszt oświetleniowy z dala od przewodów energetycznych!"
        ]
      },
      {
        title: "Kontrola przed ładowaniem i bezpieczny 'Bottle Swap'",
        desc: "Wydziel wyraźny stół lub plandekę na butle PUSTE (do napełnienia) i PEŁNE (gotowe do pobrania), aby nikt w stresie nie chwycił pustej butli!",
        checklist: [
          "Każda butla sprawdzona wizualnie (brak pęknięć, stopienia, przeterminowania hydrotestu).",
          "Ładowanie wyłącznie w zamkniętej osłonie ochronnej."
        ]
      },
      {
        title: "Bezpieczne oświetlenie i zarządzanie przewodami",
        desc: "Ustawiaj maszty tak, by dobrze oświetlały strefę akcji i Rehab bez oślepiania kierowców na pobliskiej drodze.",
        checklist: [
          "Przedłużacze ułożone poza kałużami i drogami przejazdu wozów.",
          "Regularny nadzór nad paliwem generatora."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zasady bezpieczeństwa dla powietrza i prądu",
      items: [
        "Praca sprężarki w dymie lub spalinach może wprowadzić śmiertelny tlenek węgla (CO) do butli oddechowych wszystkich strażaków!",
        "Nigdy nie ładuj butli uszkodzonej, nadpalonej lub bez ważnej próby ciśnieniowej — grozi rozerwaniem pod ogromnym ciśnieniem.",
        "Przed podniesieniem masztu oświetleniowego zawsze sprawdź, czy nad wozem nie biegną linie energetyczne."
      ]
    },
    rpExample: {
      title: "Nocny pożar magazynu i masowa wymiana butli",
      dispatch: "Dispatch: Air & Light 18 requested for 2nd Alarm night fire — staging upwind.",
      radio: [
        "Air & Light 18: Set up in cold zone upwind of smoke, light tower raised on side Bravo, air fill station active."
      ],
      narrative: [
        "Ciemny plac przed płonącym magazynem szybko rozjaśnia światło masztu, ułatwiając ratownikom bezpieczną pracę.",
        "Operator oddziela puste butle od pełnych na dwóch matach i sprawdza każdą z nich wzrokowo, zanim włoży do komory ładującej."
      ],
      rpNote: "Nawet drobny detal — rozdzielenie butli 'Full / Empty' oraz ustawienie wlotu sprężarki pod wiatr — buduje ogromny autentyzm w dużych akcjach RP."
    },
    commonMistakes: [
      "Ustawianie pojazdu Air & Light w chmurze dymu lub przy wydechach ciężkich silników.",
      "Mieszanie pustych i pełnych butli w jednej stercie na ziemi.",
      "Podnoszenie masztu oświetleniowego pod przewodami wysokiego napięcia.",
      "Napełnianie widocznie uszkodzonej lub okopconej/nadtopionej butli SCBA."
    ],
    relatedIds: ["cat04-support-vehicle", "cat04-heavy-rescue", "cat03-scba", "cat03-daily-inspection"],
    sourceIds: ["nfpa_1901", "nfpa_1500", "osha_fire", "lafd"]
  }
];
