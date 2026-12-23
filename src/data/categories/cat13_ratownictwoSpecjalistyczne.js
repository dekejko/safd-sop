export const CAT13_ARTICLES = [
  {
    id: "cat13-high-angle-rescue",
    categoryId: "cat-13",
    code: "13.1",
    title: "Ratownictwo wysokościowe (High-Angle / Rope Rescue)",
    shortTitle: "Wysokościowe",
    badge: "Technical Rescue • NFPA 1670/2500",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane certyfikowane szkolenie Rope Rescue (poziom Operations / Technician wg NFPA 1670/2500). Niniejszy SOP ma charakter orientacyjno-szkoleniowy i NIE zastępuje certyfikowanego kursu ani nadzoru wykwalifikowanego instruktora.",
    tags: [
      "rope rescue",
      "high-angle",
      "ratownictwo wysokościowe",
      "uprząż",
      "liny",
      "belay",
      "haul system",
      "NFPA 1670",
      "NFPA 2500",
      "kotwiczenie",
    ],
    summary:
      "Procedura bezpiecznego prowadzenia działań linowych w terenie pionowym i stromym (High-Angle Rescue), gdzie ciężar ratownika i poszkodowanego w pełni spoczywa na systemie linowym. Obejmuje zasady budowy punktów kotwiczących, podwójnej asekuracji (Main Line / Belay Line) oraz ewakuacji w warunkach FiveM RP.",
    photoId: "rope_rescue",
    basicInfo: [
      "W amerykańskiej terminologii pożarniczej działania na wysokości dzielą się na Low-Angle (teren nachylony, ratownik stoi na własnych nogach, lina wspomaga) oraz High-Angle (kąt nachylenia powyżej ok. 60°, pełne obciążenie systemu linowego). Oba wymagają dedykowanego sprzętu i przeszkolonego zespołu Technical Rescue.",
      "Normy NFPA 1670 oraz skonsolidowana norma NFPA 2500 (Operations and Training for Technical Search and Rescue Incidents) dzielą kompetencje na trzy poziomy: Awareness (rozpoznanie i zabezpieczenie), Operations (wsparcie i proste układy linowe) oraz Technician (samodzielne działania w trudnych warunkach). Ten dokument SOP NIE zastępuje szkolenia certyfikowanego i służy wyłącznie jako procedura operacyjna oraz rama edukacyjna dla Station 18.",
      "Zasada nadrzędna w Rope Rescue to redundancja: każdy obciążony układ składa się z liny roboczej (Main Line) oraz niezależnej liny asekuracyjnej (Belay Line) lub certyfikowanego systemu dwulinowego (Dual-Tensioned Rope System — DTRS). W warunkach FiveM RP załoga bez uprawnień specjalistycznych realizuje poziom Awareness: wyznacza strefę zagrożenia i wzywa zespół Technical Rescue / Heavy Rescue.",
    ],
    purpose:
      "Zapewnienie bezpiecznej i ustandaryzowanej ewakuacji osób poszkodowanych z wysokości (dachy, żurawie, urwiska, mosty, elewacje) przy jednoczesnym wyeliminowaniu ryzyka upadku ratowników i osób postronnych.",
    whenToUse: [
      "Upadek osoby z wysokości na półkę skalną, gzyms lub konstrukcję nośną bez dostępu z drabiny mechanicznej.",
      "Uwięzienie pracownika na rusztowaniu, maszcie, słupie energetycznym lub żurawiu budowlanym.",
      "Konieczność opuszczenia lub wciągnięcia noszy (Stokes Basket) po stromym zboczu lub pionowej ścianie.",
      "Sytuacja, gdy pozycja drabiny z Truck/Ladder nie pozwala na bezpieczne podjęcie poszkodowanego.",
    ],
    equipment: [
      { name: "Statyczne liny ratownicze (Kernmantle Rope, min. 11 mm)", note: "Osobna lina robocza i asekuracyjna w dedykowanych workach" },
      { name: "Uprzęże pełne ratownicze (Full-Body / Class III Harness) + kask z paskiem podbródkowym" },
      { name: "Przyrządy zjazdowe i asekuracyjne (Descent Control Device, Prusik / Rope Grab)" },
      { name: "Bloczki, karabinki stalowe z blokadą, taśmy kotwiczące (Anchor Straps) i Edge Protectors" },
      { name: "Nosze koszowe (Stokes Basket / Litter) z zawiesiem i liną kierunkową (Tag Line)" },
      { name: "Wóz ciężkiego ratownictwa (Heavy Rescue / Squad) jako baza sprzętowa i punkt logistyczny" },
    ],
    flowchart: {
      title: "Schemat decyzji — Ratownictwo wysokościowe (Rope Rescue)",
      nodes: [
        { id: "n1", label: "Zgłoszenie osoby na wysokości / urwisku", type: "start", yesTo: "n2" },
        { id: "n2", label: "Zabezpiecz strefę upadku i sprawdź zagrożenia (prąd, luźne elementy)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Czy na miejscu jest certyfikowany zespół Rope Rescue (Technician)?", type: "decision", yesTo: "n5", noTo: "n4" },
        { id: "n4", label: "Pozostań na poziomie Awareness — nie wchodź w strefę krawędzi bez asekuracji, wezwij Heavy Rescue", type: "warning", yesTo: "n5" },
        { id: "n5", label: "Czy możliwy jest prostszy dostęp (drabina, podnośnik, schody wewnętrzne)?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Użyj najbezpieczniejszej i najszybszej metody dostępu (Truck/Ladder)", type: "process", yesTo: "n9" },
        { id: "n7", label: "Zbuduj system kotwiczący + Main Line + Belay Line; wykonaj Safety Check (Safety Officer)", type: "process", yesTo: "n8" },
        { id: "n8", label: "Wykonaj kontrolowane dotarcie, stabilizację medyczną i ewakuację w Stokes Basket", type: "process", yesTo: "n9" },
        { id: "n9", label: "Przekaż poszkodowanego EMS, policz sprzęt i zamknij strefę", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie i strefowanie krawędzi (Size-Up & Edge Zone)",
        desc: "Wyznacz strefę zagrożenia wokół krawędzi (zwykle min. 2–3 m od krawędzi jako Hot Zone dla osób przypiętych do liny) oraz strefę upadku przedmiotów pod miejscem zdarzenia.",
        checklist: [
          "Potwierdź brak zagrożeń wtórnych: linie energetyczne, luźne elementy elewacji, wiatr.",
          "Ustaw punkt obserwacji i wyznacz Rope Rescue Group Supervisor.",
          "Wyeliminuj dostęp osób postronnych do dolnej strefy zrzutu (Fall Zone).",
        ],
      },
      {
        title: "2. Wybór i budowa punktów kotwiczących (Anchors)",
        desc: "Wybierz stabilne konstrukcje nośne (stalowe słupy, rdzenie betonowe, duże zdrowe drzewa) lub system wielopunktowy z wyrównaniem sił (Self-Equalizing Anchor).",
        checklist: [
          "Unikaj balustrad dekoracyjnych, kominów i niepewnych rynien.",
          "Zabezpiecz krawędzie matami lub rolkami (Edge Protection).",
          "Przeprowadź niezależny test napięcia ręcznego przed obciążeniem.",
        ],
      },
      {
        title: "3. Kontrola bezpieczeństwa (Safety Check / Redundancy Check)",
        desc: "Przed wyjściem ratownika za krawędź druga, niezależna osoba (Safety Officer / Rigging Check) dotykowo i wzrokowo weryfikuje wszystkie węzły, karabinki, uprząż i przyrządy.",
        checklist: [
          "Zakręcone i zablokowane wszystkie karabinki (Locked).",
          "Uprząż ratownika dopasowana, klamry domknięte, kask zapięty.",
          "Komenda radiowa „On Belay?” — „Belay On!” — „Going Over”.",
        ],
      },
      {
        title: "4. Dotarcie, stabilizacja i transport",
        desc: "Ratownik dociera do poszkodowanego, przypina go do własnego systemu zabezpieczającego (zanim rozpocznie dalsze ruchy), udziela pierwszej pomocy (kontrola krwotoków, stabilizacja szyi) i przygotowuje ewakuację.",
      },
      {
        title: "5. Odwrót, dekontaminacja liny i dokumentacja",
        desc: "Po ewakuacji przeprowadź liczenie ratowników (PAR), skontroluj liny pod kątem przetarć i zabrudzeń chemicznych oraz opisz użycie w księdze sprzętu (Rope Log).",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasady krytyczne bezpieczeństwa w działaniach wysokościowych",
      items: [
        "SOP NIE zastępuje certyfikowanego kursu NFPA 1670/2500 — strażak bez kwalifikacji nie wychodzi za krawędź.",
        "NIGDY nie pracuj na jednej linie bez niezależnej asekuracji (Belay) lub certyfikowanego systemu dwulinowego.",
        "Każda lina po poważnym obciążeniu uderzeniowym (Fall Factor) lub kontakcie z chemią musi zostać wycofana z użytku.",
        "Uważaj na efekt wahadła (Pendulum) i przecieranie liny o ostre krawędzie betonu lub stali.",
        "Minimalizuj liczbę osób przy krawędzi — im mniej ratowników nad przepaścią, tym mniejsze ryzyko strącenia kamieni lub narzędzi.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Robotnik na gzymsie 4. piętra w centrum Los Santos",
      dispatch:
        "„Engine 18, Truck 18, Rescue 18, Battalion 18 — zgłoszenie osoby uwięzionej na rusztowaniu 4. piętra przy budowie w rejonie Pillbox Hill. Poszkodowany przytomny, rusztowanie przechylone.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene Pillbox Hill. Mamy czteropiętrowy budynek w budowie, worker na niestabilnym rusztowaniu ok. 15 m nad ziemią. Przejmuję Pillbox Command, strefa pod budynkiem zabezpieczona. Proszę o Rescue 18 i Squad do Rope Rescue.”",
        "Rescue 18: „Command, Rescue 18 staging on side Alpha. Zespół Technical Rescue gotowy, budujemy system na dachu — punkt kotwiczący betonowy rdzeń windy, Main i Belay niezależne.”",
        "Rescue 18 (Belay): „On Belay!” / „Belay On — Going Over. Ratownik przy poszkodowanym, poszkodowany w uprzęży ewakuacyjnej.”",
      ],
      narrative: [
        "Załoga Engine 18 nie wspina się na niestabilne rusztowanie bez liny — wyznacza taśmą strefę upadku i kieruje ruchem LSPD, aby nikt nie stał pod budynkiem.",
        "Truck 18 ocenia, czy drabina sięga bezpiecznie. Ze względu na przewód energetyczny nad ulicą IC decyduje się na zjazd linowy z dachu przez Rescue 18.",
        "W narracji /me i /do gracze odgrywają sprawdzenie karabinków, podwójnej asekuracji, ochronę krawędzi oraz przekazanie ustabilizowanego robotnika załodze Ambulance 18.",
      ],
      rpNote:
        "W FiveM RP unikaj „skakania z dachu po linie” w 3 sekundy. Zawsze poświęć czas na opisanie budowy kotwiczenia, podwójnej liny i testu bezpieczeństwa (/me sprawdza blokady karabinków i ochronę krawędzi).",
    },
    commonMistakes: [
      "Brak niezależnej liny asekuracyjnej (Belay Line) lub podpinanie obu lin do jednego, niepewnego punktu.",
      "Wychodzenie za krawędź przez strażaków bez szkolenia specjalistycznego i bez nadzoru Safety Officer.",
      "Brak zabezpieczenia krawędzi (Edge Protection) i ignorowanie ryzyka przecięcia napiętej liny.",
      "Zbyt duża liczba osób w strefie zagrożenia pod miejscem akcji (Fall Zone).",
      "Rozpoczęcie ewakuacji poszkodowanego w ciężkim stanie bez wcześniejszego przypięcia go do układu i podstawowej stabilizacji.",
    ],
    relatedIds: ["cat13-technical-rescue-overview", "cat13-mountain-sar", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "fema_nims", "safd_rp"],
  },
  {
    id: "cat13-water-rescue",
    categoryId: "cat-13",
    code: "13.2",
    title: "Ratownictwo wodne (Water Rescue)",
    shortTitle: "Wodne",
    badge: "Technical Rescue • NFPA 1670/2500",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane szkolenie Surface Water / Open Water Rescue (poziom Operations / Technician wg NFPA 1670/2500) oraz potwierdzona umiejętność pływania ratowniczego. Niniejszy SOP NIE zastępuje certyfikowanego kursu ratownictwa wodnego.",
    tags: [
      "water rescue",
      "ratownictwo wodne",
      "reach throw row go",
      "PFD",
      "rzutka",
      "woda",
      "utonięcie",
      "hipotermia",
      "NFPA 1670",
    ],
    summary:
      "Zasady prowadzenia akcji na akwenach stojących i spokojnych (jeziora, port, kanały, baseny, plaże w rejonie Vespucci i Alamo Sea). Opiera się na bezpiecznej sekwencji „Reach, Throw, Row, Go” oraz bezwzględnym obowiązku stosowania kamizelek asekuracyjnych (PFD) przy krawędzi wody.",
    photoId: "water_swiftwater_rescue",
    basicInfo: [
      "Ratownictwo wodne na wodach spokojnych i otwartych (Flat Water / Open Water) stwarza pozornie mniejsze zagrożenie niż rzeka górska, ale nadal odpowiada za liczne wypadki śmiertelne ratowników — głównie przez brak kamizelki asekuracyjnej (PFD), zimną wodę (Cold Shock) i ciężkie umundurowanie.",
      "Standard NFPA 1670/2500 wymaga od strażaków, aby nigdy nie wchodzili do wody w bojowym ubraniu strukturalnym (Turnout Gear) ani butach strażackich — namoknięty strój błyskawicznie ciągnie w dół i uniemożliwia pływanie.",
      "Podstawową drabiną decyzyjną stosowaną w USA jest „Reach, Throw, Row, Go”: najpierw sięgnij (bosak, gałąź), potem rzuć (rzutka ratownicza, koło), następnie podpłyń jednostką pływającą (łódź, skuter), a wejście ratownika do wody traktuj jako absolutną ostateczność — tylko przez przeszkolonego ratownika w sprzęcie wodnym z asekuracją z brzegu.",
    ],
    purpose:
      "Bezpieczne i skuteczne wydobycie osoby zagrożonej utonięciem przy minimalnym narażeniu ratowników na utratę kontroli w środowisku wodnym.",
    whenToUse: [
      "Osoba tonąca lub wyczerpana w basenie, porcie, jeziorze Alamo Sea lub na plaży Vespucci.",
      "Pojazd częściowo zanurzony w spokojnym akwenie (kanał burzowy, przystań).",
      "Poszkodowany dryfujący po upadku z molo, łodzi lub pomostu.",
      "Podejrzenie hipotermii lub szoku termicznego po kontakcie z zimną wodą.",
    ],
    equipment: [
      { name: "Kamizelka asekuracyjna (PFD Type III/V) z gwizdkiem i nożem ratowniczym", note: "Obowiązkowa dla każdego w promieniu 3 m (10 ft) od wody" },
      { name: "Rzutka ratownicza (Throw Bag, lina pływająca 15–25 m)" },
      { name: "Koło ratunkowe / boja ratownicza (Rescue Can / Tube)" },
      { name: "Kask wodny, skafander neoprenowy lub suchy (Dry Suit) dla zespołu Technician" },
      { name: "Łódź ratownicza / ponton (Rescue Boat / Inflatable) lub deska ratownicza" },
      { name: "Zestaw EMS do hipotermii (koce termiczne, tlen, AED — uwaga na osuszenie klatki piersiowej!)" },
    ],
    flowchart: {
      title: "Schemat decyzji — Reach, Throw, Row, Go",
      nodes: [
        { id: "n1", label: "Zgłoszenie osoby w wodzie", type: "start", yesTo: "n2" },
        { id: "n2", label: "Zdejmij ciężki sprzęt strukturalny, załóż PFD, wyznacz obserwatora (Spotter)", type: "process", yesTo: "n3" },
        { id: "n3", label: "REACH: Czy można sięgnąć poszkodowanego z brzegu (drabina, bosak)?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Wyciągnij poszkodowanego zachowując niską pozycję ciała", type: "process", yesTo: "n9" },
        { id: "n5", label: "THROW: Czy poszkodowany jest przytomny i w zasięgu rzutki (15–25 m)?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Rzuć Throw Bag za plecy/obok osoby, utrzymuj stały kontakt wzrokowy", type: "process", yesTo: "n9" },
        { id: "n7", label: "ROW: Czy dostępna jest łódź, ponton lub deska ratownicza?", type: "decision", yesTo: "n8", noTo: "n10" },
        { id: "n8", label: "Podpłyń bezpiecznie, zabezpiecz osobę i przetransportuj na brzeg", type: "process", yesTo: "n9" },
        { id: "n10", label: "GO: Tylko certyfikowany Water Rescue Technician z asekuracją i PFD — inaczej czekaj na wsparcie", type: "warning", yesTo: "n9" },
        { id: "n9", label: "Ocena ABCDE, ochrona przed hipotermią, osuszenie klatki przed ew. AED", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Zasada brzegu i obserwator (Shore Safety & Spotter)",
        desc: "Natychmiast wskaż jedną osobę (Spotter / Downstream Safety), której jedynym zadaniem jest nieprzerwana obserwacja poszkodowanego i wskazywanie jego położenia bez odrywania wzroku.",
        checklist: [
          "Wszyscy w pasie 3 m od krawędzi wody zakładają PFD.",
          "Nikt nie zbliża się do wody w butach bojowych ani ubraniu strukturalnym (Turnout Gear).",
          "Ustal punkt ostatniego widzenia osoby (Last Seen Point — LSP).",
        ],
      },
      {
        title: "2. Wybór metody Reach → Throw → Row → Go",
        desc: "Stosuj metody w kolejności rosnącego ryzyka dla ratownika. Jeśli poszkodowany tonie aktywnie i panikuje, nie podpływaj do niego bez sprzętu wypornościowego (ryzyko wciągnięcia ratownika pod wodę).",
      },
      {
        title: "3. Podjęcie i ewakuacja na brzeg",
        desc: "Wyciągaj poszkodowanego najlepiej w pozycji poziomej (szczególnie po długim pobycie w zimnej wodzie — unikanie zapaści wywołanej nagłym spadkiem ciśnienia).",
      },
      {
        title: "4. Postępowanie medyczne po podtopieniu",
        desc: "Zdejmij mokre ubranie, zabezpiecz przed utratą ciepła, oceń drogi oddechowe i oddech. Przed użyciem defibrylatora AED dokładnie osusz klatkę piersiową i usuń wodę spod poszkodowanego.",
      },
    ],
    safety: {
      level: "danger",
      title: "Bezwzględne zakazy w ratownictwie wodnym",
      items: [
        "SOP NIE zastępuje certyfikowanego szkolenia wodnego (NFPA 1670/2500).",
        "ZAKAZ wchodzenia do wody w umundurowaniu bojowym (Turnout Gear), butach strażackich lub pasie taktycznym.",
        "NIGDY nie wskakuj do nieznanej wody „na główkę” (ryzyko urazu kręgosłupa o skały lub wrak).",
        "Każdy ratownik wchodzący do wody musi mieć zabezpieczenie z brzegu oraz niezależną parę oczu (Spotter).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wędkarz po wypadnięciu z molo przy Del Perro Pier",
      dispatch:
        "„Engine 18, Rescue 18, Ambulance 18 — mężczyzna wpadł do wody przy końcu molo Del Perro, unosi się na powierzchni, widoczne osłabienie i drgawki.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene Del Perro Pier. Poszkodowany ok. 12 metrów od drabinki molo, przytomny. Zespół zakłada PFD, wyznaczony Spotter. Próbujemy metody Throw z rzutką ratowniczą.”",
        "Engine 18: „Update — rzutka skuteczna, przyciągamy mężczyznę do drabinki. Proszę o Ambulance 18 pod samo molo z kocami termicznymi i tlenem.”",
      ],
      narrative: [
        "Strażacy zdejmują ciężkie kurtki bojowe i zakładają kamizelki PFD zanim podejdą do niskiej barierki molo.",
        "Rzutka ratownicza ląduje za poszkodowanym; lina jest powoli wybierana, a ratownicy prowadzą spokojny dialog, aby nie dopuścić do paniki.",
        "Po wyjściu na brzeg poszkodowany zostaje okryty kocami termicznymi, sprawdzony pod kątem oddechu oraz tętna i przekazany EMS.",
      ],
      rpNote:
        "Na serwerze FiveM łatwo wskoczyć postacią do wody w pełnym mundurze. Prawidłowe RP pokazuje zdjęcie Turnout Gear, założenie PFD i użycie rzutki zamiast bezmyślnego skoku.",
    },
    commonMistakes: [
      "Wchodzenie lub wskakiwanie do wody w ciężkim stroju bojowym (Turnout Gear).",
      "Brak wyznaczonego obserwatora (Spotter) — utrata punktu ostatniego widzenia poszkodowanego (LSP).",
      "Brak kamizelki PFD u ratowników pracujących na pomoście, śliskich kamieniach lub nabrzeżu.",
      "Przystąpienie do defibrylacji AED bez uprzedniego osuszenia klatki piersiowej pacjenta.",
    ],
    relatedIds: ["cat13-swiftwater-rescue", "cat13-sar-operations", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "lacofd", "safd_rp"],
  },
  {
    id: "cat13-swiftwater-rescue",
    categoryId: "cat-13",
    code: "13.3",
    title: "Ratownictwo powodziowe (Swiftwater / Flood Rescue)",
    shortTitle: "Powodziowe",
    badge: "Technical Rescue • NFPA 1670/2500",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane specjalistyczne szkolenie Swiftwater & Flood Rescue Technician (NFPA 1670/2500). Niniejszy SOP służy wyłącznie jako procedura rozpoznawcza i organizacyjna — NIE zastępuje certyfikowanego kursu w wodzie płynącej.",
    tags: [
      "swiftwater",
      "flood rescue",
      "powódź",
      "woda płynąca",
      "kanały burzowe",
      "strainer",
      "low-head dam",
      "upstream",
      "downstream",
    ],
    summary:
      "Procedura reagowania na gwałtowne wezbrania, zalane drogi, kanały burzowe (typowe dla Los Santos River / Blaine County po ulewach) oraz silny nurt. Wyjaśnia śmiertelne pułapki hydrologiczne (strainers, low-head dams), zasady bezpieczeństwa z brzegu i rolę zespołów Swiftwater.",
    photoId: "water_swiftwater_rescue",
    basicInfo: [
      "Swiftwater Rescue to działania w wodzie poruszającej się szybciej niż 1 węzeł (ok. 0,5 m/s). Siła nurtu rośnie kwadratowo wraz z prędkością — już 15 cm szybko płynącej wody potrafi przewrócić dorosłego człowieka, a 30–60 cm unieść i porwać samochód osobowy (zgodnie z kampanią FEMA/NWS „Turn Around, Don’t Drown”).",
      "W południowej Kalifornii i fikcyjnym San Andreas (betonowe kanały burzowe w Los Santos, koryta rzek pod Mount Chiliad) woda powodziowa szybko przyspiesza po ulewach (Flash Flood). Woda zawiera wtedy błoto, paliwa, ścieki, ostre odłamki i niewidoczne przeszkody.",
      "Standard NFPA 1670/2500 absolutnie zabrania wiązania ratownika sztywną liną w silnym nurcie bez systemu szybkiego wypięcia (Quick-Release Harness). Zawsze wyznacza się posterunki Upstream Spotter (ostrzega przed płynącymi drzewami/autami) i Downstream Safety (zabezpieczenie z rzutkami poniżej miejsca akcji).",
    ],
    purpose:
      "Ochrona życia poszkodowanych i ratowników w warunkach gwałtownego nurtu i powodzi miejskiej poprzez ścisłą kontrolę zagrożeń hydrologicznych i wykorzystanie certyfikowanych zespołów Swiftwater.",
    whenToUse: [
      "Pojazd uwięziony lub porywany przez nurt na zalanej drodze lub brodzie.",
      "Osoba uwięziona na dachu budynku, drzewie lub wysepce w trakcie powodzi (Flash Flood).",
      "Człowiek porwany przez nurt w betonowym kanale burzowym lub górskim potoku.",
      "Ewakuacja mieszkańców z zalanych dzielnic (Urban Flood Evacuation).",
    ],
    equipment: [
      { name: "Kamizelka ratownicza Swiftwater (PFD Type V z Quick-Release Belt)", note: "Umożliwia natychmiastowe uwolnienie z liny" },
      { name: "Kask wodny z ochroną skroni i otworami odpływowymi" },
      { name: "Rzutki pływające (Throw Bags) dla zespołów brzegowych Downstream" },
      { name: "Kombinezon suchy (Dry Suit), rękawice i buty z grubą podeszwą" },
      { name: "Łódź powodziowa (Flood Boat / Jon Boat) lub systemy linowe Highline (Tensioned Diagonal)" },
    ],
    flowchart: {
      title: "Schemat decyzji — Swiftwater / Flood Rescue",
      nodes: [
        { id: "n1", label: "Zgłoszenie osoby/auta w szybkim nurcie lub powodzi", type: "start", yesTo: "n2" },
        { id: "n2", label: "Wyznacz Upstream Spotter (obserwacja śmieci/fali) i Downstream Safety (rzutki)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Czy na miejscu jest certyfikowany zespół Swiftwater Technician?", type: "decision", yesTo: "n5", noTo: "n4" },
        { id: "n4", label: "Działania wyłącznie z brzegu (Awareness/Throw) — NIE wchodź do nurtu!", type: "warning", yesTo: "n8" },
        { id: "n5", label: "Zidentyfikuj pułapki: Strainers (gałęzie, siatki), Low-Head Dams, przewody", type: "process", yesTo: "n6" },
        { id: "n6", label: "Czy możliwa jest ewakuacja z lądu / rzutką / drabiną / z powietrza?", type: "decision", yesTo: "n7", noTo: "n8" },
        { id: "n7", label: "Wykonaj ewakuację metodą najmniej ryzykowną (nie wciągaj ratownika w nurt)", type: "process", yesTo: "n9" },
        { id: "n8", label: "Przygotuj zespół łodziowy, Highline lub wsparcie lotnicze (Air Rescue / Hoist)", type: "process", yesTo: "n9" },
        { id: "n9", label: "Dekontaminacja po kontakcie z wodą powodziową, ocena hipotermii i PAR", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie hydrologiczne i strażnicy nurtu",
        desc: "Natychmiast ustal kierunek i prędkość prądu oraz ustaw dwa posterunki: Upstream Spotter (informuje o nadpływających kłodach, autach i nagłym wzroście wody) oraz Downstream Safety (z rzutkami co najmniej w dwóch punktach w dół rzeki).",
      },
      {
        title: "2. Identyfikacja śmiertelnych pułapek (Hazards)",
        desc: "Oceń obecność obiektów typu Strainer (gałęzie, płoty, wraki — przepuszczają wodę, ale zatrzymują człowieka pod powierzchnią) oraz jazów/progów wodnych (Low-Head Dam — „maszyna do topienia”).",
      },
      {
        title: "3. Ewakuacja od najmniejszego ryzyka",
        desc: "Przekaż polecenia poszkodowanemu (jeśli to bezpieczne, każ mu zostać na dachu auta do przybycia łodzi lub wciągarki). Z brzegu podawaj rzutkę pod kątem (nie pozwól, by nurt owinął linę wokół poszkodowanego).",
      },
      {
        title: "4. Dekontaminacja i profilaktyka chorób",
        desc: "Woda powodziowa jest biologicznie i chemicznie skażona (paliwo, ścieki). Po akcji zdejmij mokry sprzęt, umyj ręce i odsłoniętą skórę oraz skieruj poszkodowanych do oceny EMS.",
      },
    ],
    safety: {
      level: "danger",
      title: "Pułapki Swiftwater — zagrożenia śmiertelne",
      items: [
        "SOP NIE zastępuje certyfikowanego kursu Swiftwater Technician (NFPA 1670/2500).",
        "ZAKAZ wjeżdżania wozami strażackimi w głęboką, płynącą wodę („Turn Around, Don’t Drown”).",
        "NIGDY nie wiąż ratownika na stałe do liny w silnym nurcie — ryzyko wciągnięcia pod wodę (Entanglement).",
        "ZAKAZ prób stawania na nogach w silnym nurcie powyżej kolan — ryzyko zaklinowania stopy (Foot Entrapment).",
        "Uważaj na ukryte otwarte studzienki kanalizacyjne oraz zerwane kable elektryczne pod powierzchnią.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Auto porwane przez wezbrany kanał burzowy",
      dispatch:
        "„Engine 18, Rescue 18, Battalion 18 — zgłoszenie samochodu osobowego uwięzionego na dnie kanału burzowego po ulewie w rejonie La Mesa. Kierowca stoi na dachu pojazdu, poziom wody szybko rośnie.”",
      radio: [
        "Battalion 18: „Dispatch, Battalion 18 on scene. Przejmuję Channel Command. Poziom wody ok. 1 metra i rośnie. Wyznaczam Engine 18 jako Downstream Safety 100 m niżej z dwoma rzutkami, Truck 18 przygotowuje punkt Highline na moście.”",
        "Rescue 18: „Command, Rescue 18 potwierdza — zespół w Dry Suitach i PFD Type V. Kierowca poinformowany przez megafon, aby nie wchodził do wody i został na dachu. Prosimy o asekurację LSPD na obu końcach mostu.”",
      ],
      narrative: [
        "Nikt nie zjeżdża wozem w dół rampy kanału. Służby blokują dojazd od góry i od dołu, a kierowca dostaje wyraźny komunikat, by czekać na dachu auta.",
        "Team Downstream obserwuje nurt gotowy do rzutu rzutką, a jeśli nurt wzrośnie gwałtownie, IC rozważa wezwanie śmigłowca z wciągarką (Air Rescue).",
        "Po bezpiecznym podjęciu kierowcy cały sprzęt przechodzi szybkie płukanie i dekontaminację.",
      ],
      rpNote:
        "W RP woda w kanale może wyglądać płytko na ekranie — zawsze opieraj narrację na informacjach z dyspozycji /me /do (prędkość nurtu, śmieci, rosnąca fala).",
    },
    commonMistakes: [
      "Próba przejazdu samochodem gaśniczym przez zalaną jezdnię bez znajomości głębokości.",
      "Brak posterunków Upstream i Downstream Safety podczas działań na wodzie płynącej.",
      "Owijanie liny rzutki wokół dłoni lub nadgarstka ratownika zamiast pewnego chwytu otwartego.",
      "Pozwolenie poszkodowanemu na próbę „dopłynięcia do brzegu” bez sprzętu wypornościowego.",
    ],
    relatedIds: ["cat13-water-rescue", "cat13-disaster-response", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "fema_nims", "lacofd", "safd_rp"],
  },
  {
    id: "cat13-mountain-sar",
    categoryId: "cat-13",
    code: "13.4",
    title: "Ratownictwo w górach (Mountain / Wilderness SAR)",
    shortTitle: "Górskie",
    badge: "Wilderness SAR • NFPA 1670/2500",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane szkolenie Wilderness Search & Rescue oraz terenowa nawigacja GPS/mapa (poziom Operations / Technician wg NFPA 1670/2500). Niniejszy SOP NIE zastępuje certyfikowanego kursu górskiego ani lotniczego.",
    tags: [
      "mountain rescue",
      "wilderness SAR",
      "Mount Chiliad",
      "Raton Canyon",
      "helikopter",
      "hoist",
      "nawigacja",
      "hipotermia",
      "odwodnienie",
    ],
    summary:
      "Procedura poszukiwań i ewakuacji w trudnym terenie górskim oraz pustynnym (Mount Chiliad, Paleto Forest, Raton Canyon, Grand Senora). Łączy pracę patroli pieszych, pojazdów terenowych (UTV/Brush), łączność poza zasięgiem oraz koordynację ze śmigłowcem ratowniczym (Air Rescue).",
    photoId: "mountain_sar_helicopter",
    basicInfo: [
      "Działania Mountain / Wilderness SAR (Search and Rescue) różnią się od ratownictwa miejskiego czasem dotarcia: dojście do poszkodowanego bywa liczone w godzinach, a warunki pogodowe (upadek temperatury po zachodzie słońca, mgła, silny wiatr w kanionach) potrafią szybko zamienić zwykły uraz w sytuację zagrażającą życiu.",
      "Kluczowym ograniczeniem w terenie górskim jest łączność radiowa (Martwe strefy / Shadow Zones za grzbietami) oraz dostęp pojazdów — standardowe Engine i Truck nie nadają się na strome szlaki. Wykorzystuje się jednostki terenowe (Brush, Patrol, UTV) oraz śmigłowce ratownicze z wciągarką (Hoist).",
      "Norma NFPA 1670/2500 podkreśla, że każdy ratownik terenowy musi posiadać wyposażenie survivalowe na min. 24 godziny (woda, żywność energetyczna, odzież warstwowa, latarka, apteczka, gwizdek, nawigacja) oraz bezwzględnie stosować system pracy w parach (Buddy System).",
    ],
    purpose:
      "Bezpieczna lokalizacja, stabilizacja medyczna i transport poszkodowanych ze szlaków górskich, klifów i terenów bezdojazdowych przy zachowaniu pełnej kontroli nad zmęczeniem i bezpieczeństwem zespołów.",
    whenToUse: [
      "Złamanie lub nagłe zachorowanie turysty / rowerzysty na szlaku Mount Chiliad lub w Raton Canyon.",
      "Zaginięcie wędrowca, dziecka lub pojazdu terenowego poza siecią głównych dróg.",
      "Wypadek paralotni, quada lub pojazdu terenowego w trudno dostępnym wąwozie.",
      "Warunki pogodowe grożące hipotermią lub udarem cieplnym u osób odizolowanych w terenie.",
    ],
    equipment: [
      { name: "Plecak terenowy 24h (woda, racje, koc NRC, odzież warstwowa, czołówka)" },
      { name: "Nawigacja: GPS / mapa topograficzna + kompas + oznaczenia szlaku" },
      { name: "Radio wielopasmowe (plus zapasowa bateria i ewentualny przekaźnik / Relay)" },
      { name: "Nosze terenowe (Stokes Basket z kółkiem terenowym / Wheel Kit)" },
      { name: "Wyposażenie sygnalizacyjne (światła stroboskopowe, panele lądowiska LZ, bezdymne markery)" },
      { name: "Sprzęt do zabezpieczenia lądowiska (LZ Kit) dla Air Rescue" },
    ],
    flowchart: {
      title: "Schemat decyzji — Mountain / Wilderness SAR",
      nodes: [
        { id: "n1", label: "Zgłoszenie poszkodowanego lub zaginionego w górach / lesie", type: "start", yesTo: "n2" },
        { id: "n2", label: "Zbierz dane: koordynaty/szlak, pogoda, stan osoby, wyposażenie, czas do zmroku", type: "process", yesTo: "n3" },
        { id: "n3", label: "Utwórz bazę operacyjną (ICP / Trailhead Staging) i sprawdź łączność", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy możliwy i bezpieczny jest szybki odbiór lotniczy (Air Rescue / Hoist)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Wyznacz lub przygotuj lądowisko (LZ) — usuń luźne przedmioty, oceń wiatr i linie", type: "process", yesTo: "n8" },
        { id: "n6", label: "Wyślij dwuosobowe/wieloosobowe zespoły piesze lub UTV z planem trasy i czasem meldunku", type: "process", yesTo: "n7" },
        { id: "n7", label: "Po odnalezieniu: stabilizacja ABCDE, ochrona termiczna, decyzja: transport pieszy czy Hoist", type: "process", yesTo: "n8" },
        { id: "n8", label: "Ewakuacja do Trailhead / szpitala, pełny PAR wszystkich zespołów terenowych", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Wywiad początkowy i Trailhead Command",
        desc: "Zanim zespoły ruszą w teren, zapisz ostatnią znaną pozycję (LKP — Last Known Point), numer telefonu, godzinę zachodu słońca, ubiór i stan baterii zgłaszającego. Utwórz punkt zbiórki (Staging) u podnóża szlaku.",
      },
      {
        title: "2. Organizacja zespołów terenowych",
        desc: "Wysyłaj zespoły min. 2–4 osobowe z jasno przypisanymi sektorami, czasem powrotu i częstotliwością meldunków radiowych (np. co 15–30 minut). W strefach bez zasięgu wyznacz stację przekaźnikową (Radio Relay).",
      },
      {
        title: "3. Koordynacja ze śmigłowcem (LZ / Air Ops)",
        desc: "Jeśli wzywasz Air Rescue, upewnij się, że teren pod lądowisko ma odpowiedni wymiar, brak luźnych plandek/gałęzi oraz brak linii energetycznych. Nikomu nie wolno podchodzić do pracującego wirnika bez wyraźnego gestu pilota.",
      },
      {
        title: "4. Termoregulacja i transport",
        desc: "Nawet w ciepły dzień w Kalifornii wieczorne wychłodzenie na grzbiecie górskim jest szybkie. Odizoluj poszkodowanego od podłoża (karimata, koc), zabezpiecz urazy i kontroluj nawodnienie.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa w terenie górskim",
      items: [
        "SOP NIE zastępuje certyfikowanego szkolenia Wilderness SAR (NFPA 1670/2500).",
        "Zakaz samotnego wysyłania ratownika na szlak (obowiązuje Buddy System).",
        "Nie wjeżdżaj ciężkim wozem gaśniczym na nieutwardzone, wąskie drogi górskie bez rozpoznania.",
        "Zmęczenie zespołu, brak wody i zapadający zmrok to główne przyczyny wypadków wtórnych — zaplanuj rotację.",
        "Zachowaj rygorystyczną ostrożność przy śmigłowcu (kask, ochrona oczu, brak latarek świecących w kabinę pilota).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Rowerzysta ze złamaną nogą na północnym szlaku Mount Chiliad",
      dispatch:
        "„Station 18, Patrol 18, SASPR — zgłoszenie z telefonu komórkowego (bateria 15%). Rowerzysta spadł ze szlaku północnego Mount Chiliad, otwarte złamanie podudzia, nie może iść.”",
      radio: [
        "Battalion 18: „Dispatch, tworzę Chiliad Command u podnóża szlaku Paleto. Proszę o SASPR do koordynacji szlaku oraz sprawdzenie dostępności Air Rescue (Hoist). Brush 18 podjeżdża do połowy drogi jako Radio Relay.”",
        "SASPR 41: „Command, SASPR 41 na szlaku, wizualny kontakt z poszkodowanym 400 m pod grzbietem. Teren stromy, lądowisko niemożliwe — sugeruję Hoist lub znoszenie na Stokes Basket.”",
      ],
      narrative: [
        "Służby dzielą role: SAFD prowadzi dowodzenie i stabilizację medyczną, SASPR (Rangerzy) pomaga w nawigacji po szlaku i zabezpieczeniu terenu.",
        "Po przybyciu zespołu medycznego na szlak ratownicy zakładają opatrunek uciskowy, unieruchamiają nogę i owijają poszkodowanego kocem termicznym z powodu silnego wiatru.",
        "Gdy pogoda pozwala, śmigłowiec podejmuje poszkodowanego wciągarką; w razie gęstej mgły zespół realizuje kontrolowane znoszenie na noszach.",
      ],
      rpNote:
        "Jeśli na serwerze brak jednostki SASPR lub śmigłowca SAFD, dostosuj role do dostępnych służb (np. LSSD jako wsparcie terenowe, transport terenówką lub piesza ewakuacja).",
    },
    commonMistakes: [
      "Brak monitorowania stanu baterii w telefonie zgłaszającego i brak spisania punktu LKP.",
      "Wysyłanie pojedynczych strażaków w ciemny las bez wody, latarek i planu meldunków radiowych.",
      "Próba lądowania śmigłowca w pobliżu przewodów lub świecenie latarką w oczy pilota w nocy.",
      "Niedoszacowanie czasu powrotu i zapadającego zmroku (brak zapasu światła i odzieży ciepłej).",
    ],
    relatedIds: ["cat13-sar-operations", "cat13-high-angle-rescue", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "calfire", "lacofd", "fema_nims", "safd_rp"],
  },
  {
    id: "cat13-confined-space-rescue",
    categoryId: "cat-13",
    code: "13.5",
    title: "Ratownictwo w przestrzeniach zamkniętych (Confined Space Rescue)",
    shortTitle: "Przestrzenie zamknięte",
    badge: "Technical Rescue • OSHA / NFPA 1670",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane certyfikowane szkolenie Confined Space Rescue Technician (NFPA 1670/2500 + OSHA 29 CFR 1910.146). Niniejszy SOP NIE zastępuje szkolenia — nieuprawnionym strażakom zabrania się wejścia do przestrzeni zamkniętej.",
    tags: [
      "confined space",
      "przestrzeń zamknięta",
      "studzienka",
      "zbiornik",
      "silos",
      "LOTO",
      "detektor gazu",
      "wentylacja",
      "OSHA 1910.146",
    ],
    summary:
      "Procedura ratownictwa w miejscach o ograniczonym wejściu/wyjściu i ryzyku atmosfery toksycznej lub niedoboru tlenu (zbiorniki, kanały, silosy, wykopy, piwnice techniczne). Wyjaśnia zasadę „Never rush in” — większość ofiar śmiertelnych w tych zdarzeniach to niedoszkoleni ratownicy próbujący szybko pomóc koledze.",
    photoId: "confined_space_rescue",
    basicInfo: [
      "Przestrzeń zamknięta (Confined Space) wg OSHA 29 CFR 1910.146 to miejsce: (1) wystarczająco duże, aby człowiek mógł wejść do środka, (2) mające ograniczone środki wejścia/wyjścia oraz (3) nieprzeznaczone do ciągłego przebywania ludzi. Gdy dodatkowo zawiera atmosferę niebezpieczną, ryzyko zasypania lub pułapki mechaniczne, jest to Permit-Required Confined Space.",
      "Statystyki OSHA i NIOSH są bezlitosne: ponad połowa zgonów w przestrzeniach zamkniętych dotyczy niedoszkolonych osób (współpracowników lub ratowników), które weszły po nieprzytomnego bez pomiaru atmosfery i SCBA. Dlatego naczelną zasadą jest: zatrzymaj się, sprawdź atmosferę, zabezpiecz energię (LOTO), dopiero działaj.",
      "Bezpieczna atmosfera robocza wymaga: tlen (O2) między 19,5% a 23,5%, gazy palne (LEL) poniżej 10%, oraz stężenia gazów toksycznych (CO, H2S) poniżej limitów dopuszczalnych. W FiveM RP załoga bez certyfikatu Confined Space Rescue pozostaje na poziomie Awareness i wzywa Heavy Rescue / HazMat.",
    ],
    purpose:
      "Wykluczenie śmierci wtórnych ratowników oraz przeprowadzenie bezpiecznej ewakuacji z przestrzeni zamkniętych przy ścisłym monitorowaniu atmosfery, blokadzie energii i pełnej asekuracji.",
    whenToUse: [
      "Utrata przytomności pracownika w studzience kanalizacyjnej, zbiorniku paliwa lub silosie.",
      "Wypadek podczas prac serwisowych w tunelu technicznym, piwnicy przemysłowej lub komorze chłodniczej.",
      "Podejrzenie gromadzenia się gazów cięższych od powietrza (H2S, CO2) lub wypierania tlenu.",
      "Uwięzienie osoby w przestrzeni o wąskim otworze wymagającym trójnogu ewakuacyjnego (Tripod).",
    ],
    equipment: [
      { name: "Wielogazowy detektor powietrza (O2, LEL, CO, H2S) z sondą wężową", note: "Pomiar na górze, w środku i na dnie!" },
      { name: "SCBA (aparat powietrzny) lub system SAR (Supplied Air Respirator) + butla ucieczkowa" },
      { name: "Trójnóg ratowniczy (Rescue Tripod) z wciągarką i niezależnym układem asekuracyjnym" },
      { name: "Wentylator wymuszający (Intrinsically Safe Blower) z rękawem elastycznym" },
      { name: "Zestaw LOTO (Lockout / Tagout) do odłączenia prądu, zaworów i maszyn" },
      { name: "Uprząż pełna (Class III), kask, łączność przewodowa lub iskrobezpieczne radio" },
    ],
    flowchart: {
      title: "Schemat decyzji — Confined Space Rescue",
      nodes: [
        { id: "n1", label: "Zgłoszenie osoby uwięzionej / nieprzytomnej w zbiorniku lub studzience", type: "start", yesTo: "n2" },
        { id: "n2", label: "STOP! Zakaz spontanicznego wejścia do środka (ryzyko ofiar wtórnych)", type: "warning", yesTo: "n3" },
        { id: "n3", label: "Czy na miejscu jest zespół Confined Space Technician + detektor + SCBA?", type: "decision", yesTo: "n5", noTo: "n4" },
        { id: "n4", label: "Poziom Awareness: zabezpiecz teren, zbierz informacje od świadków, wezwij Heavy Rescue i HazMat", type: "process", yesTo: "n5" },
        { id: "n5", label: "Odizoluj energie (LOTO), wykonaj pomiar atmosfery na wszystkich poziomach (góra/środek/dół)", type: "process", yesTo: "n6" },
        { id: "n6", label: "Czy atmosfera jest niebezpieczna (O2 <19.5%/>23.5%, LEL ≥10%, H2S/CO)?", type: "decision", yesTo: "n7", noTo: "n8" },
        { id: "n7", label: "Włącz wentylację iskrobezpieczną; wejście wyłącznie w SCBA/SAR i z zespołem RIT na zewnątrz", type: "process", yesTo: "n8" },
        { id: "n8", label: "Rozstaw Tripod + uprząż, wyznacz Attendant (obserwator przy otworze), podejmij poszkodowanego", type: "process", yesTo: "n9" },
        { id: "n9", label: "Ocena EMS + ewentualna dekontaminacja, pomiar końcowy, PAR zespołu", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Zatrzymanie impulsywnego wejścia i wywiad",
        desc: "Ustal z kierownikiem robót / świadkami, co znajduje się w przestrzeni (substancje chemiczne, osad, zawory, maszyny), ilu jest poszkodowanych i od jak dawna nie ma z nimi kontaktu.",
      },
      {
        title: "2. Lockout / Tagout (LOTO) i stabilizacja",
        desc: "Wyłącz zasilanie mieszadeł, pomp, przenośników i zamknij zawory dopływowe. Zabezpiecz pokrywę lub właz przed przypadkowym zamknięciem i wyeliminuj źródła zapłonu.",
      },
      {
        title: "3. Wielopoziomowe monitorowanie atmosfery i wentylacja",
        desc: "Wykonaj pomiar sondą na górze (lekkie gazy), w środku i przy dnie (ciężkie gazy jak H2S). Prowadź ciągłe wietrzenie i pomiar przez całą akcję.",
      },
      {
        title: "4. Wejście kontrolowane z zespołem Backup (RIT)",
        desc: "Ratownik wchodzi z pełnym zabezpieczeniem oddechowym (SCBA/SAR) i wpięty w linię wyciągową. Przy otworze stoi Attendant prowadzący ciągły dialog oraz w pełni wyposażony zespół rezerwowy gotowy do natychmiastowego wyciągnięcia ratownika.",
      },
      {
        title: "5. Wyciągnięcie i przekazanie EMS",
        desc: "Najpierw wyciągnij poszkodowanego (zabezpieczony w uprzęży lub noszach pionowych SKED), oceń oddech i ewentualne skażenie chemiczne (dekontaminacja przed wprowadzeniem do karetki).",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasady życia i śmierci — Confined Space",
      items: [
        "SOP NIE zastępuje certyfikowanego szkolenia NFPA 1670/2500 i OSHA 1910.146.",
        "NIGDY nie wchodź po nieprzytomnego kolegę bez pomiaru atmosfery i SCBA — „dwie ofiary nie rozwiązują problemu jednej”.",
        "Brak wyczuwalnego zapachu NIE oznacza bezpiecznego powietrza (tlenek węgla jest bezwonny, a siarkowodór szybko poraża węch!).",
        "Przed wejściem zawsze musi być aktywny system LOTO oraz gotowy zespół asekuracyjny (Backup/RIT) na powierzchni.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Nieprzytomny serwisant w studzience przy oczyszczalni ścieków",
      dispatch:
        "„Engine 18, Rescue 18, HazMat 18 — pracownik spadł lub stracił przytomność w głębokiej studzience serwisowej w rejonie Cypress Flats. Drugi pracownik chce wejść po niego.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene Cypress Flats. Powstrzymaliśmy drugiego pracownika przed wejściem! Rozstawiamy strefę bezpieczeństwa, podejrzana toksyczna atmosfera — proszę o priorytet dla Rescue 18 i HazMat.”",
        "Rescue 18: „Command, Rescue 18 przejmuje wejście. Wynik pomiaru detektorem na dnie: tlen 16.2%, H2S 28 ppm. Uruchamiamy wentylator, zakładamy SCBA i trójnóg. Ratownik wchodzi w pełnym zabezpieczeniu.”",
      ],
      narrative: [
        "Najważniejszy moment RP: pierwsza przybyła załoga zatrzymuje spanikowanego współpracownika przed wskoczeniem do studzienki.",
        "Po pomiarze detektorem ujawnia się śmiertelny niedobór tlenu i siarkowodór — użycie wentylatora i SCBA ratuje życie także samemu ratownikowi.",
        "Używając trójnogu i wciągarki ratownicy wyprowadzają nieprzytomnego serwisanta w uprzęży na powierzchnię i przekazują go EMS z podaniem tlenu.",
      ],
      rpNote:
        "Świetny przykład do odegrania realizmu: użycie komend /do z odczytami detektora (O2, LEL, H2S) oraz demonstracja, że szybkość bez pomiaru kończy się drugą ofiarą.",
    },
    commonMistakes: [
      "Natychmiastowe wejście do studzienki lub zbiornika bez pomiaru gazu i bez aparatu SCBA.",
      "Pomiar atmosfery tylko przy samym włazie (ciężkie gazy gromadzą się przy dnie).",
      "Pominięcie blokady LOTO (nieoczekiwane uruchomienie pompy, mieszadła lub napływ cieczy).",
      "Brak zespołu asekuracyjnego (RIT) i brak obserwatora (Attendant) przy otworze wejściowym.",
    ],
    relatedIds: ["cat13-technical-rescue-overview", "cat13-structural-collapse", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "osha_hazwoper", "osha_fire", "niosh_fire", "safd_rp"],
  },
  {
    id: "cat13-structural-collapse",
    categoryId: "cat-13",
    code: "13.6",
    title: "Ratownictwo gruzowiskowe (Structural Collapse / US&R)",
    shortTitle: "Gruzowiskowe",
    badge: "US&R • FEMA / NFPA 1670",
    standardType: "hybrid",
    trainingRequired:
      "Wymagane certyfikowane szkolenie Structural Collapse / US&R (Urban Search and Rescue wg standardów FEMA i NFPA 1670/2500). Niniejszy SOP NIE zastępuje szkolenia inżynieryjnego ani certyfikatu US&R.",
    tags: [
      "US&R",
      "structural collapse",
      "gruzowisko",
      "katastrofa budowlana",
      "shoring",
      "stemplowanie",
      "FEMA X-marking",
      "wtórne zawalenie",
      "Void Space",
    ],
    summary:
      "Organizacja działań po zawaleniu budynku, ściany lub stropu (trzęsienie ziemi, wybuch gazu, uderzenie pojazdu). Omawia priorytety US&R (najpierw zabezpieczenie i ocena stabilności, potem Surface Rescue, na końcu głębokie poszukiwania), system oznaczeń FEMA oraz strefy bezpieczeństwa.",
    photoId: "usar_rubble_rescue",
    basicInfo: [
      "Urban Search and Rescue (US&R) należy do najbardziej złożonych operacji pożarniczych. W przeciwieństwie do zwykłego pożaru konstrukcja jest tutaj nieprzewidywalna — każdy nieostrożny ruch, wibracje ciężkiego sprzętu czy usuwanie jednego bloku mogą spowodować zawalenie wtórne (Secondary Collapse).",
      "Amerykański system FEMA dzieli działania po zawaleniu na 5 faz (ASR — Assessment, Search and Rescue): (1) ocena ogólna i zabezpieczenie mediów (gaz, prąd, woda), (2) ewakuacja osób przytomnych na powierzchni (Surface Rescue), (3) poszukiwanie w przestrzeniach pustych (Void Space Search), (4) stabilizacja (Shoring) i przebijanie konstrukcji (Breaching & Breaking), (5) pełne przeszukanie z wykorzystaniem psów (K9) i kamer wziernikowych.",
      "Na fasadach budynków ratownicy stosują standardowy system oznaczeń FEMA („Search Assessment Marking” — wielki znak X malowany farbą w sprayu: góra = czas/data, lewo = kod jednostki, prawo = zagrożenia, dół = liczba żywych/zmarłych).",
    ],
    purpose:
      "Uchronienie ratowników przed zawaleniem wtórnym i maksymalizacja szans na odnalezienie osób uwięzionych w przestrzeniach pustych (Void Spaces) zgodnie ze strukturą US&R.",
    whenToUse: [
      "Zawalenie budynku lub ściany po wybuchu gazu, pożarze albo uderzeniu pojazdu ciężarowego.",
      "Silne trzęsienie ziemi w rejonie Los Santos lub Paleto Bay z wieloma zniszczonymi obiektami.",
      "Wstrząsy i obsunięcia gruntu w wykopach budowlanych (Trench Collapse).",
      "Konieczność przeszukania niestabilnych stropów lub stemplowania konstrukcji.",
    ],
    equipment: [
      { name: "Pełne PPE ratownicze (kask techniczny z goglami, maska przeciwpyłowa N95/P100, rękawice)" },
      { name: "Sprzęt do rozpoznania i nasłuchu (kamera wziernikowa, urządzenia akustyczne, psy K9)" },
      { name: "Narzędzia do cięcia i wyburzania (piły do betonu, młoty udarowe, nożyce hydrauliczne)" },
      { name: "Materiały do stemplowania (Shoring — drewno konstrukcyjne, podnośniki pneumatyczne / struts)" },
      { name: "Farby do oznaczeń FEMA (Search Marking X) i syrena do alarmu ewakuacji (Air Horn)" },
    ],
    flowchart: {
      title: "Schemat decyzji — Structural Collapse / US&R",
      nodes: [
        { id: "n1", label: "Zgłoszenie zawalenia budynku / wybuchu", type: "start", yesTo: "n2" },
        { id: "n2", label: "Wyznacz bezpieczny perymetr (min. 1.5x wysokości budynku) i odetnij gaz/prąd/wodę", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wyprowadź chodzących świadków i podejmij osoby z powierzchni (Surface Rescue)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy na miejscu jest certyfikowany zespół US&R / Structural Specialist?", type: "decision", yesTo: "n6", noTo: "n5" },
        { id: "n5", label: "ZAKAZ wchodzenia głęboko pod niestabilne stropy! Utrzymaj perymetr i nasłuchuj z brzegu", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Oceń konstrukcję, wykonaj Shoring (stemplowanie), sprawdź atmosferę detektorem", type: "process", yesTo: "n7" },
        { id: "n7", label: "Wprowadź zespoły poszukiwawcze (Void Spaces) z łącznością i syreną alarmową (Air Horn)", type: "process", yesTo: "n8" },
        { id: "n8", label: "Wydobycie, opieka EMS (uwaga: Crush Syndrome!), naniesienie znaku FEMA X na elewacji", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Perimetr, media i alarm ewakuacyjny",
        desc: "Natychmiast wycofaj gapiów i pojazdy poza strefę przewracających się ścian (minimum 1,5x wysokości obiektu). Odetnij gaz ziemny i zasilanie elektryczne. Ustal jasny sygnał ewakuacji: 3 krótkie sygnały Air Horn = natychmiastowe wycofanie z gruzowiska!",
      },
      {
        title: "2. Wywiad i szybkie Surface Rescue",
        desc: "Zbierz informacje od ocalałych (gdzie dokładnie byli inni ludzie, kiedy nastąpiło zawalenie). Pomóż osobom widocznym na wierzchu bez wchodzenia pod wiszące płyty.",
      },
      {
        title: "3. Poszukiwanie akustyczne (Call Out & Listen)",
        desc: "Na komendę IC wszyscy na gruzowisku zachowują absolutną ciszę (wyłącz silniki, agregaty, radia). Ratownicy krzyczą i nasłuchują odpowiedzi lub stukania z przestrzeni pustych.",
      },
      {
        title: "4. Stabilizacja (Shoring) i ostrożne usuwanie gruzu",
        desc: "Zanim ratownicy wejdą w wyłom, zespół US&R stempluje strop. Nie używaj koparek ani ciężkiego sprzętu na ślepo — najpierw ręcznie usuwaj luźny gruz nad wyznaczoną przestrzenią.",
      },
      {
        title: "5. Medycyna przygniecenia (Crush Syndrome) i oznaczenia FEMA",
        desc: "Osoba przygnieciona powyżej ok. 15–60 min jest zagrożona zespołem zmiażdżenia (nagłe uwolnienie toksycznych produktów rozpadu mięśni do krwiobiegu). W miarę możliwości powiadom Paramedic przed uniesieniem ciężaru. Na zakończenie oznacz obiekt symbolem FEMA X.",
      },
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zasady na gruzowisku",
      items: [
        "SOP NIE zastępuje certyfikowanego szkolenia US&R / Structural Collapse (NFPA 1670/2500).",
        "ZAKAZ wprowadzania ratowników w głębokie szczeliny pod wiszącymi płytami bez stemplowania (Shoring).",
        "Sygnał 3× długi/krótki Air Horn oznacza bezwzględne natychmiastowe opuszczenie strefy zawalenia.",
        "Uważaj na wyciek gazu (wybuch wtórny), azbest/pył betonowy (maski P100/N95!) i zespół zmiażdżenia (Crush Syndrome).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wybuch gazu i częściowe zawalenie małego warsztatu w Blaine County",
      dispatch:
        "„All Station 18 units — silna eksplozja i zawalenie ściany warsztatu przy Route 68. Możliwe osoby uwięzione pod gruzami, silny zapach gazu.”",
      radio: [
        "Battalion 18: „Dispatch, Battalion 18 on scene Route 68. Jedna ściana nośna zawalona, strop pochylony (lean-to collapse). Tworzę Route 68 Command, strefa wykluczenia 50 m. Zakręcamy główny zawór gazu, wzywamy US&R/Heavy Rescue, LSSD do perymetru i gazownię.”",
        "Rescue 18: „Command, chwila ciszy na miejscu — przeprowadzamy Call Out & Listen. Słyszymy stukanie w narożniku Delta za stalowym stołem. Zanim wejdziemy, stawiamy podpory (Shoring).”",
      ],
      narrative: [
        "Służby nie wbiegają pod wiszący dach — najpierw odcinają gaz, wyznaczają duży perimetr i wyprowadzają lekkie ofiary stojące na zewnątrz.",
        "Na polecenie IC przez 20 sekund panuje cisza i wyłączane są generatory, co pozwala precyzyjnie zlokalizować głos uwięzionego mechanika.",
        "Po podstemplowaniu i ostrożnym odgruzowaniu poszkodowanego przejmuje Paramedic gotowy na powikłania zespołu zmiażdżenia (Crush Syndrome).",
      ],
      rpNote:
        "W FiveM RP doskonałym elementem realizmu jest odegranie komendy „ALL STOP — cisza na gruzowisku!” oraz namalowanie znaku FEMA X na drzwiach/elewacji po zakończeniu przeszukania.",
    },
    commonMistakes: [
      "Brak odcięcia gazu i prądu przed rozpoczęciem przeszukiwania gruzowiska.",
      "Nieuzasadnione wchodzenie pod zawieszone elementy bez wcześniejszego podstemplowania (Shoring).",
      "Używanie ciężkich maszyn do szybkiego kopania w miejscu, gdzie mogą leżeć żywi ludzie.",
      "Brak masek przeciwpyłowych (wdychanie pyłu krzemionkowego i toksycznych cząstek).",
      "Zbyt szybkie zdjęcie ciężkiego przedmiotu z długo przygniecionej kończyny bez gotowości Paramedic.",
    ],
    relatedIds: ["cat13-disaster-response", "cat13-confined-space-rescue", "cat13-sar-operations"],
    sourceIds: ["fema_nims", "nfpa_1670", "usfa", "niosh_fire", "safd_rp"],
  },
  {
    id: "cat13-sar-operations",
    categoryId: "cat-13",
    code: "13.7",
    title: "Poszukiwania osób (Search & Rescue Operations)",
    shortTitle: "Poszukiwania (SAR)",
    badge: "Search & Rescue • FEMA / NFPA 1670",
    standardType: "hybrid",
    trainingRequired:
      "Zalecane szkolenie Ground Search & Rescue / ICS dla operacji poszukiwawczych (poziom Awareness/Operations wg NFPA 1670/2500). Niniejszy SOP nie zastępuje specjalistycznych kursów K9 ani nawigacji operacyjnej.",
    tags: [
      "SAR",
      "search and rescue",
      "poszukiwania",
      "zaginiona osoba",
      "LKP",
      "PLS",
      "grid search",
      "hasty search",
      "K9",
    ],
    summary:
      "Metodyka zorganizowanych poszukiwań osób zaginionych w terenie miejskim, podmiejskim i leśnym (zaginione dzieci, osoby z demencją, zbiegli turyści). Obejmuje kluczowe pojęcia PLS/LKP, podział na sektory, Hasty Search vs Grid Search oraz współpracę z K9 i policją.",
    photoId: "mountain_sar_helicopter",
    basicInfo: [
      "W systemie amerykańskim skuteczne poszukiwania opierają się na statystyce i metodycznym wykluczaniu sektorów, a nie na chaotycznym bieganiu po lesie. Najważniejsze dwa punkty wyjściowe to PLS (Point Last Seen — miejsce ostatniego bezpośredniego widzenia) oraz LKP (Last Known Point — ostatni potwierdzony ślad, np. ping telefonu lub porzucony plecak).",
      "Poszukiwania dzielą się na dwa podstawowe etapy: Hasty Search (szybkie sprawdzenie najbardziej prawdopodobnych miejsc — szlaki, parkingi, budynki gospodarcze, brzegi wody) oraz Grid / Line Search (wolne, dokładne przeszukiwanie terenu tyralierą przez zespoły utrzymujące kontakt wzrokowy).",
      "Bardzo często operacje SAR są prowadzone w systemie Unified Command (np. LSSD/SASPR odpowiada za kryminalistykę i śledztwo, a SAFD odpowiada za logistykę poszukiwań, zespoły piesze, bezpieczeństwo i pomoc medyczną).",
    ],
    purpose:
      "Szybka, usystematyzowana i udokumentowana lokalizacja osób zaginionych przy minimalnym zadeptywaniu śladów oraz pełnej kontroli nad bezpieczeństwem poszukiwaczy.",
    whenToUse: [
      "Zaginięcie dziecka, osoby starszej z demencją lub osoby w kryzysie emocjonalnym.",
      "Brak powrotu turysty, myśliwego lub wędkarza w umówionym czasie.",
      "Poszukiwania uczestników wypadku drogowego, którzy w szoku oddalili się z miejsca zdarzenia.",
      "Duże operacje wieloagencyjne po klęskach żywiołowych.",
    ],
    equipment: [
      { name: "Tablica sektorów i mapa (papierowa/cyfrowa) w punkcie ICP" },
      { name: "Taśmy oznaczające (Flagging Tape) do znakowania przeszukanych sektorów i śladów" },
      { name: "Radia dwukierunkowe, latarki dalekiego zasięgu i kamera termowizyjna (TIC)" },
      { name: "Zestaw medyczny pierwszej pomocy + koc termiczny dla odnalezionej osoby" },
      { name: "Wsparcie psów tropiących/ratowniczych (K9) oraz dronów / śmigłowca FLIR (jeśli dostępne)" },
    ],
    flowchart: {
      title: "Schemat decyzji — Search & Rescue Operations",
      nodes: [
        { id: "n1", label: "Zgłoszenie osoby zaginionej", type: "start", yesTo: "n2" },
        { id: "n2", label: "Sprawdź natychmiast dom, auto i okolicę PLS/LKP (nie lekceważ fałszywego alarmu)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Ustal profil osoby (wiek, ubranie, zdrowie, ryzyko) i ustanów ICP / Unified Command", type: "process", yesTo: "n4" },
        { id: "n4", label: "Wyślij szybkie zespoły Hasty Search na szlaki, drogi, brzegi wody i obiekty wysokiego ryzyka", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy odnaleziono osobę lub świeże ślady (wskaźniki)?", type: "decision", yesTo: "n7", noTo: "n6" },
        { id: "n6", label: "Przejdź do dokładnego przeszukania sektorów (Grid Search) + K9 / dron / Air Support", type: "process", yesTo: "n5" },
        { id: "n7", label: "Zabezpiecz ślady (jeśli wątek kryminalny), oceń stan medyczny, powiadom IC o zakończeniu", type: "process", yesTo: "n8" },
        { id: "n8", label: "Wycofaj wszystkie zespoły, przeprowadź PAR i sporządź raport z przeszukanych sektorów", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Wywiad i zabezpieczenie punktu PLS/LKP",
        desc: "Zbierz dokładny opis: wiek, ubiór, choroby, leki, preferencje, obuwie. Chroń otoczenie PLS przed zadeptaniem — może być potrzebne dla psa tropiącego (Scent Article).",
      },
      {
        title: "2. Podział mapy na sektory i Containment",
        desc: "Wyznacz granice obszaru (Containment) przy użyciu dróg, rzek i ogrodzeń. Nadaj sektorom proste nazwy (Sektor A, B, C...) i przypisz każdy do konkretnego zespołu.",
      },
      {
        title: "3. Hasty Search i ochrona śladów",
        desc: "Szybko przeszukaj miejsca najbardziej niebezpieczne (zbiorniki wodne, urwiska, studnie, pojazdy). Jeśli znajdziesz element garderoby lub ślad — NIE podnoś go gołymi rękami; oznacz taśmą, zgłoś GPS i powiadom IC/policję.",
      },
      {
        title: "4. Grid Search i kontrola postępów",
        desc: "Jeśli Hasty Search nie przyniesie rezultatu, wyznacz tyralierę. Oznaczaj na mapie ICP obszary sprawdzone, aby nie dublować pracy ani nie pozostawiać „białych plam”.",
      },
      {
        title: "5. Odnalezienie i zakończenie operacji",
        desc: "Natychmiast wstrzymaj poszukiwania radiem, gdy potwierdzisz tożsamość odnalezionej osoby. Sprawdź wszystkie zespoły przez PAR (Personnel Accountability Report) — żaden ratownik nie zostaje w lesie!",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo i higiena śladów w operacjach SAR",
      items: [
        "Nie uruchamiaj chaotycznego tłumu wolontariuszy przed wyznaczeniem sektorów i lidera.",
        "Uważaj na możliwe zagrożenia kryminalne — zaginięcie może mieć tło przestępcze (współpraca z LSPD/LSSD).",
        "Zachowuj stały kontakt wzrokowy i radiowy w zespole; planuj wymianę ludzi przed wyczerpaniem.",
        "Po odnalezieniu osoby nie kończ akcji, dopóki każdy zespół nie zamelduje bezpiecznego powrotu do bazy (PAR).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Zaginięcie starszego mężczyzny z demencją w okolicy Grapeseed",
      dispatch:
        "„Station 18, LSSD — 78-letni mężczyzna wyszedł z domu w Grapeseed 2 godziny temu w lekkiej koszuli. Brak kontaktu, temperatura spada.”",
      radio: [
        "Battalion 18: „Command utworzone na parkingu sklepu w Grapeseed. Unified Command z LSSD Sergeant. PLS to dom na rogu Union Rd. Engine 18 wykonuje Hasty Search wzdłuż kanałów i linii drzew, Patrol 18 sprawdza pustostany w Sektorze B.”",
        "Engine 18: „Command, Sektor A sprawdzony — brak osoby. Znaleźliśmy laskę przy brzegu rowu melioracyjnego. Oznaczam taśmą, nie dotykamy. Proszę o K9 i sprawdzenie w dół ścieżki.”",
      ],
      narrative: [
        "Zamiast jeździć losowo radiowozami i wozami po całej mapie, dowódcy dzielą okolicę Grapeseed na 4 proste sektory.",
        "Odnalezienie laski przy rowie to ważny trop — kieruje główne siły w stronę brzegu wody, co przyspiesza odnalezienie zmarzniętego mężczyzny.",
        "Po stabilizacji termicznej i podstawowym badaniu medycznym wszystkie załogi meldują powrót na zbiórkę (PAR).",
      ],
      rpNote:
        "W FiveM RP nawet 2–3 zespoły mogą świetnie odegrać strukturę sektorową. Największa wartość rozgrywki to systematyczny podział, radio i ochrona śladów.",
    },
    commonMistakes: [
      "Brak dokładnego spisania PLS/LKP i rysopisu przed wysłaniem załóg w teren.",
      "Zadeptanie terenu wokół punktu startowego, co uniemożliwia pracę psów K9.",
      "Podnoszenie i niszczenie potencjalnych śladów lub dowodów bez dokumentacji.",
      "Brak zbiórki i PAR po odnalezieniu osoby (zagubiony strażak w nocy).",
    ],
    relatedIds: ["cat13-mountain-sar", "cat13-water-rescue", "cat13-disaster-response"],
    sourceIds: ["fema_nims", "nfpa_1670", "calfire", "safd_rp"],
  },
  {
    id: "cat13-disaster-response",
    categoryId: "cat-13",
    code: "13.8",
    title: "Ratownictwo podczas katastrof (Disaster Response)",
    shortTitle: "Katastrofy",
    badge: "Mass Incidents • FEMA / NIMS",
    standardType: "hybrid",
    trainingRequired:
      "Zalecane szkolenie FEMA ICS-100/200/300 oraz NIMS dla zarządzania dużymi incydentami (Mass Casualty / Disaster Operations). Niniejszy SOP jest skrótem operacyjnym dla Station 18.",
    tags: [
      "disaster response",
      "katastrofa",
      "trzęsienie ziemi",
      "huragan",
      "ICS",
      "EOC",
      "triage",
      "START",
      "mutual aid",
    ],
    summary:
      "Zasady działania SAFD podczas dużych katastrof naturalnych i technicznych (trzęsienia ziemi, rozległe powodzie, awarie infrastruktury, katastrofy lotnicze i kolejowe). Kładzie nacisk na przejście od trybu rutynowego do zarządzania zasobami ograniczonymi (ICS, Mutual Aid, Staging, Triage).",
    photoId: "command_post",
    basicInfo: [
      "W katastrofie (Disaster) potrzeby ratownicze gwałtownie przekraczają lokalne możliwości sprzętowe i kadrowe. Procedura rutynowa („wszystkie wozy na jedno wezwanie”) błyskawicznie paraliżuje cały region — dlatego natychmiast uruchamia się strukturę ICS/NIMS, Staging Area oraz prośbę o wsparcie sąsiednich jednostek (Mutual Aid).",
      "Priorytetem w pierwszych minutach katastrofy jest ocena sytuacji ogólnej (Windshield Survey / Rapid Needs Assessment), ochrona kluczowej infrastruktury (szpitale, remizy, drogi ewakuacyjne, sieci wodne), segregacja medyczna poszkodowanych (Triage) i jasna komunikacja z centrum zarządzania kryzysowego (EOC — Emergency Operations Center).",
      "Każdy strażak musi rozumieć różnicę między normalnym ratowaniem jednej osoby a taktyką katastrof: „zrobić jak najwięcej dobrego dla jak największej liczby ludzi” przy ograniczonym sprzęcie i czasie.",
    ],
    purpose:
      "Utrzymanie spójnego dowodzenia, efektywnej alokacji ograniczonych sił i bezpieczeństwa ratowników w trakcie wieloogniskowych katastrof na terenie San Andreas.",
    whenToUse: [
      "Silne trzęsienie ziemi z licznymi zawaleniami, pożarami i pęknięciami rurociągów.",
      "Rozległa powódź lub gwałtowna wichura obejmująca wiele dzielnic jednocześnie.",
      "Katastrofa lotnicza, kolejowa lub masowy karambol z kilkudziesięcioma poszkodowanymi.",
      "Awaria sieci energetycznej/wodociągowej z zagrożeniem dla szpitali i infrastruktury krytycznej.",
    ],
    equipment: [
      { name: "Mobilne stanowisko dowodzenia (Command Post / Battalion Vehicle) z tablicami ICS" },
      { name: "Zestawy segregacji medycznej (Triage Tags — system START: Zielony/Żółty/Czerwony/Czarny)" },
      { name: "Radiostacje z kanałami taktycznymi i międzyagencyjnymi (Command, Tac, EMS, Logistics)" },
      { name: "Generatory, oświetlenie polowe, zapas wody i paliwa dla długotrwałych działań" },
      { name: "Formularze ICS 201 (Incident Briefing) i ICS 214 (Activity Log)" },
    ],
    flowchart: {
      title: "Schemat decyzji — Disaster Response (Pierwsza godzina)",
      nodes: [
        { id: "n1", label: "Zjawisko katastrofalne / wiele jednoczesnych zgłoszeń", type: "start", yesTo: "n2" },
        { id: "n2", label: "Sprawdź bezpieczeństwo własnej remizy i załogi (Self-Check)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wykonaj szybki objazd sektora (Windshield Survey) — zgłoś priorytety do Dispatch / EOC", type: "process", yesTo: "n4" },
        { id: "n4", label: "Ustanów Command / Unified Command, wyznacz Staging Area i kanały radiowe", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy siły własne wystarczają do opanowania zdarzeń?", type: "decision", yesTo: "n7", noTo: "n6" },
        { id: "n6", label: "Wystąp o Mutual Aid, podziel teren na dywizje/sektory i wdróż Triage START", type: "process", yesTo: "n7" },
        { id: "n7", label: "Realizuj zadania wg priorytetu: ratowanie życia → stabilizacja zagrożeń → ochrona mienia", type: "process", yesTo: "n8" },
        { id: "n8", label: "Zapewnij rotację, wodę, jedzenie (Rehab), ciągłość dowodzenia i raporty do EOC", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczeństwo własnej jednostki i szybki przegląd",
        desc: "Po silnym wstrząsie lub nawałnicy otwórz bramy garażowe, wyprowadź wozy na otwarty plac i zgłoś status operacyjny Station 18. Zrób szybki objazd (Windshield Survey), nie zatrzymując się do drobnych szkód materialnych.",
      },
      {
        title: "2. Rozbudowa ICS i separacja kanałów",
        desc: "Wydziel kanał Command (dla dowódców i Dispatch) oraz kanały taktyczne dla poszczególnych rejonów. Zatrzymuj nadjeżdżające wsparcie w wyznaczonym punkcie Staging Area — zakaz samozwańczego wjeżdżania (Self-Dispatching).",
      },
      {
        title: "3. Priorytetyzacja zasobów i segregacja",
        desc: "Kieruj jednostki tam, gdzie istnieje realne zagrożenie życia: aktywne pożary w gęstej zabudowie, uwięzieni ludzie, masowe urazy. Stosuj szybką segregację START zamiast prowadzenia pełnej reanimacji jednej osoby przez trzy zespoły.",
      },
      {
        title: "4. Logistyka, odpoczynek i zmiana warty",
        desc: "Katastrofa trwa godzinami lub dniami. Wyznacz strefę Rehab (woda, żywność, cień, kontrola zmęczenia) i zaplanuj rotację załóg przed wyczerpaniem fizycznym.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia specyficzne dla katastrof",
      items: [
        "Wtórne zjawiska: wstrząsy wtórne po trzęsieniu ziemi, zerwane linie pod napięciem, wycieki gazu.",
        "Zjawisko „Self-Dispatching” blokuje drogi ewakuacyjne i uniemożliwia kontrolę nad ludźmi (Accountability).",
        "Wyczerpanie ratowników i stres ostry — konieczna rotacja, woda oraz wsparcie zespołu po akcji (Critical Incident Stress Management / debriefing).",
        "Przeciążenie sieci radiowej i komórkowej — stosuj krótkie komunikaty Plain Text.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Silne trzęsienie ziemi w rejonie Los Santos i Blaine County",
      dispatch:
        "„ALL UNITS — Emergency Broadcast: silne trzęsienie ziemi. Dziesiątki zgłoszeń o zawaleniach, pęknięciu rurociągu gazowego i zablokowanych drogach. Wszystkie remizy zgłaszają status i wyniki Windshield Survey.”",
      radio: [
        "Station 18: „Dispatch, Station 18 operacyjna, brak uszkodzeń konstrukcyjnych. Wyprowadzamy Engine 18, Truck 18, Rescue 18 i Battalion 18. Przechodzimy na przegląd sektora południowego.”",
        "Battalion 18: „Dispatch, na skrzyżowaniu Olympic Fwy zawalony wiadukt i 2 pożary aut — priorytet życia wysoki. Proszę o Staging dla posiłków przy parkingu stadionu i uruchomienie Unified Command z LSPD.”",
      ],
      narrative: [
        "Dowództwo odmawia chaotycznej jazdy wszystkich wozów do pierwszego telefonu — zbiera obraz sytuacji i kieruje zasoby na najbardziej krytyczne ogniska.",
        "W FiveM RP świetnie działa wydzielenie kanału Command i wprowadzenie krótkich meldunków sytuacyjnych z każdego sektora co kilka minut.",
        "Ratownicy pilnują, by poszkodowani byli segregowani i kierowani do punktu Collection Point zamiast losowo wożeni po zablokowanym mieście.",
      ],
      rpNote:
        "Nawet przy małej liczbie graczy na serwerze katastrofę można świetnie odegrać jako ograniczone zasoby (np. jedno zdarzenie priorytetowe + w tle kolejne wezwania z dyspozycji).",
    },
    commonMistakes: [
      "Self-Dispatching — samowolny wyjazd lub wjazd wozu do centrum katastrofy bez zgody Staging/IC.",
      "Przeciążenie jednego kanału radiowego długimi rozmowami zamiast podziału na grupy.",
      "Ignorowanie drobnych zasad bezpieczeństwa (linie energetyczne, wyciek gazu, brak odpoczynku załóg).",
      "Angażowanie wszystkich jednostek w jeden incydent podczas gdy inne miejsca pozostają bez pomocy.",
    ],
    relatedIds: ["cat13-structural-collapse", "cat13-swiftwater-rescue", "cat13-specialist-cooperation"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat13-technical-rescue-overview",
    categoryId: "cat-13",
    code: "13.9",
    title: "Ratownictwo techniczne — przegląd (Technical Rescue Overview)",
    shortTitle: "Przegląd technicznego",
    badge: "Overview • NFPA 1670/2500",
    standardType: "real",
    trainingRequired:
      "Wszystkie dyscypliny Technical Rescue podlegają poziomom szkolenia Awareness / Operations / Technician (NFPA 1670 / 2500). Niniejszy SOP jest mapą kompetencji i NIE zastępuje certyfikacji.",
    tags: [
      "technical rescue",
      "ratownictwo techniczne",
      "NFPA 1670",
      "NFPA 2500",
      "awareness",
      "operations",
      "technician",
      "Heavy Rescue",
      "kompendium",
    ],
    summary:
      "Zestawienie wszystkich dyscyplin ratownictwa technicznego wg standardu NFPA 1670 / 2500 oraz wyjaśnienie trzech poziomów uprawnień (Awareness, Operations, Technician). Pozwala strażakom Station 18 błyskawicznie określić, co wolno zrobić własnymi siłami, a kiedy należy wezwać zespół specjalistyczny.",
    photoId: "veh_heavy_rescue",
    basicInfo: [
      "Standard NFPA 2500 (który połączył NFPA 1670, NFPA 1858 oraz NFPA 1983) porządkuje ratownictwo techniczne na kilkanaście odrębnych dyscyplin: od ratownictwa drogowego i linowego, przez wodne, powodziowe i górskie, aż po wykopowe (Trench), maszynowe (Machinery), w przestrzeniach zamkniętych (Confined Space) oraz gruzowiskowe (Structural Collapse).",
      "Każda dyscyplina ma trzy ścisłe poziomy uprawnień: Awareness (rozpoznanie zagrożenia, wyznaczenie strefy, wezwanie wsparcia — każdy strażak), Operations (ograniczone, wspierające działania w strefie o kontrolowanym ryzyku) oraz Technician (zaawansowane techniki ratownicze i samodzielna praca w strefie podwyższonego ryzyka).",
      "To kluczowa zasada bezpieczeństwa Station 18: „Wiedzieć, czego NIE wolno robić bez certyfikacji” ratuje życie równie często jak znajomość węzłów czy nożyc hydraulicznych. Żaden dokument SOP nie zastępuje ćwiczeń praktycznych ani uprawnień potwierdzonych przez jednostkę.",
    ],
    purpose:
      "Stworzenie przejrzystej matrycy decyzyjnej dla dowódców i strażaków SAFD Station 18 określającej podział kompetencji oraz wymagany poziom wyszkolenia dla poszczególnych zdarzeń technicznych.",
    whenToUse: [
      "Na początku każdej akcji nietypowej (inne niż rutynowy pożar lub proste zdarzenie EMS).",
      "Podczas planowania szkoleń i przydziału ról w Akademii SAFD (Station 18).",
      "Przy podejmowaniu decyzji o zadysponowaniu wozu Heavy Rescue, Water Rescue lub Air Support.",
    ],
    equipment: [
      { name: "Standardowy zestaw Engine (rozpoznanie Awareness, taśmy, podstawowe narzędzia ręczne)" },
      { name: "Wóz Heavy Rescue / Squad (rozszerzony sprzęt techniczny, liny, podpory, hydraulika)" },
      { name: "Detektor wielogazowy (do wstępnej oceny atmosfery z bezpiecznej odległości)" },
      { name: "Karta procedur / checklisty dla poziomu Awareness" },
    ],
    table: {
      caption: "Poziomy kompetencji Technical Rescue (NFPA 1670 / 2500) — Mapa SAFD Station 18",
      headers: ["Dyscyplina", "Awareness (Każdy strażak)", "Operations (Wsparcie)", "Technician (Specjalista)"],
      rows: [
        ["Rope / Wysokościowe", "Strefa upadku, wywiad, wezwanie Heavy Rescue", "Proste kotwiczenia Low-Angle, pomoc z brzegu", "High-Angle, podwójna lina, Stokes Basket na ścianie"],
        ["Water / Wodne", "PFD, obserwator (Spotter), Reach & Throw", "Obsługa łodzi pomocniczej w spokojnej wodzie", "Wejście do wody w skafandrze, ratownictwo podwodno-brzegowe"],
        ["Swiftwater / Powódź", "Upstream/Downstream Spotter, zakaz wchodzenia", "Rzutki z brzegu, ewakuacja na spokojnym zalaniu", "Praca w nurcie, Dry Suit, Highline, Flood Boat"],
        ["Confined Space", "ZAKAZ wejścia, zabezpieczenie terenu, LOTO", "Wsparcie z zewnątrz, wentylacja, obsługa wciągarki", "Wejście w SCBA/SAR, pomiar wielogazowy, RIT"],
        ["Structural Collapse", "Perimetr 1.5x, odcięcie mediów, Surface Rescue", "Wsparcie logistyczne, nosze, proste przeszukanie", "Shoring, Breaching & Breaking, Void Spaces"],
        ["Trench / Wykopy", "Odsunięcie ludzi od krawędzi, wyłączenie drgań", "Wsparcie materiałowe, deski rozkładowe", "Wnętrze wykopu, systemy szalunków pneumatycznych"],
      ],
    },
    flowchart: {
      title: "Schemat decyzji — Czy moje uprawnienia wystarczają?",
      nodes: [
        { id: "n1", label: "Zdarzenie z zakresu Technical Rescue", type: "start", yesTo: "n2" },
        { id: "n2", label: "Zidentyfikuj dyscyplinę (woda, wysokość, wykop, gruz, przestrzeń zamknięta, maszyna)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Oceń wymagany poziom: Awareness, Operations czy Technician", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Wykonaj tylko działania mieszczące się w Twoim certyfikacie i sprzęcie", type: "process", yesTo: "n6" },
        { id: "n5", label: "ZATRZYMAJ wejście w strefę gorącą — wyznacz perimetr i wezwij zespół Technician / Heavy Rescue", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Przekaż dowodzenie lub sektor specjaliście po przybyciu (Briefing CAN)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie typu zagrożenia (Identify the Discipline)",
        desc: "Na pierwszym wozie nazwij wyraźnie rodzaj incydentu w meldunku radiowym (np. „mamy zdarzenie Confined Space”, „mamy High-Angle Rescue”) — ułatwia to dyspozytorowi dobór właściwych sił.",
      },
      {
        title: "2. Samodyscyplina kompetencji (Stay in Your Lane)",
        desc: "Każdy strażak ma obowiązek odmówić wykonania manewru przekraczającego jego wyszkolenie i wyposażenie, proponując bezpieczną alternatywę lub wezwanie specjalisty.",
      },
      {
        title: "3. Bezpieczeństwo perymetru i wywiad (Awareness)",
        desc: "Nawet nie wchodząc do strefy, pierwsza załoga wykonuje kluczową pracę: odcina media, zbiera informacje od świadków, blokuje dostęp osobom postronnym i przygotowuje miejsce (Staging) dla Heavy Rescue.",
      },
      {
        title: "4. Płynne przekazanie informacji (Hand-off)",
        desc: "Gdy przybywa zespół specjalistyczny, przekaż zwięzły meldunek CAN: Conditions (co widać i jakie zagrożenia), Actions (co zrobiono), Needs (czego brakuje).",
      },
    ],
    safety: {
      level: "warning",
      title: "Zasada nadrzędna Technical Rescue",
      items: [
        "Przeczytanie tego SOP NIE nadaje uprawnień operacyjnych Technician — wymagane jest szkolenie praktyczne NFPA 1670/2500.",
        "Największym zagrożeniem w działaniach specjalistycznych jest brawura („hero syndrome”) pierwszego zespołu bez sprzętu.",
        "Zawsze wyznaczaj Safety Officer — osoba nadzorująca nie wykonuje ręcznych robót, tylko pilnuje ludzi i zagrożeń.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pracownik zasypany po kolana w wykopie kanalizacyjnym",
      dispatch:
        "„Engine 18, Rescue 18 — zawalenie ściany wykopu budowlanego przy budowie wodociągu w Sandy Shores. Pracownik przysypany ziemią, przytomny.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene. To zdarzenie Trench Rescue! Ściana wykopu ok. 2,5 m głębokości niestabilna. Zatrzymaliśmy koparkę i wszystkich robotników 15 m od krawędzi. Nie schodzimy do wykopu — wzywamy Heavy Rescue z szalunkami.”",
        "Rescue 18: „Command, Rescue 18 w drodze z panelami szalunkowymi. Prosimy o wyłożenie płyt (Ground Pads) obok wykopu i utrzymanie absolutnej ciszy wibracyjnej.”",
      ],
      narrative: [
        "Każdy z graczy od razu wie, że zwykłe „zeskoczenie do dołu z łopatą” może zasypać także strażaka.",
        "Załoga Engine 18 idealnie realizuje poziom Awareness: wyłącza koparki (drgania!), odsuwa ludzi od krawędzi i przygotowuje przestrzeń dla specjalistów.",
      ],
      rpNote:
        "Trench Rescue to jeden z najlepszych przykładów w RP, gdzie cierpliwość i znajomość poziomu Awareness wygląda o niebo bardziej profesjonalnie niż szybki sprint w przepaść.",
    },
    commonMistakes: [
      "Traktowanie wszystkich strażaków jako uniwersalnych specjalistów od każdej dziedziny.",
      "Brak wyraźnego nazwania rodzaju zdarzenia technicznego podczas pierwszego meldunku.",
      "Pozostawienie pracujących maszyn (koparki, silniki) tuż obok niestabilnego wykopu lub gruzowiska.",
      "Próba zastąpienia certyfikowanego sprzętu ratowniczego prowizorycznymi linami lub narzędziami cywilnymi.",
    ],
    relatedIds: ["cat13-high-angle-rescue", "cat13-confined-space-rescue", "cat13-specialist-cooperation"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "fema_nims", "safd_rp"],
  },
  {
    id: "cat13-specialist-cooperation",
    categoryId: "cat-13",
    code: "13.10",
    title: "Współpraca z zespołami specjalistycznymi",
    shortTitle: "Współpraca specjalistyczna",
    badge: "Integration • ICS / NFPA 1670",
    standardType: "hybrid",
    trainingRequired:
      "Znajomość struktury ICS/NIMS oraz procedury integracji sił (Staging, Briefing, Hand-off). SOP wspiera pracę dowódców i załóg liniowych, ale nie zastępuje szkolenia ICS-200 ani certyfikatów technicznych.",
    tags: [
      "heavy rescue",
      "HazMat team",
      "air rescue",
      "K9",
      "inżynier budowlany",
      "współpraca",
      "hand-off",
      "staging",
      "technical specialist",
    ],
    summary:
      "Zasady współdziałania zwykłych załóg gaśniczo-ratowniczych (Engine / Truck) z zespołami wyspecjalizowanymi: Heavy Rescue / Squad, HazMat, Swiftwater, US&R, K9, Air Rescue oraz ekspertami cywilnymi (gazownia, energetyka, inżynier budowlany). Zapewnia płynny przepływ informacji bez chaosu w dowodzeniu.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Żaden pojedynczy wóz strażacki nie posiada sprzętu ani kompetencji do rozwiązania każdej kryzysowej sytuacji. Sukces dużej akcji technicznej zależy od sprawnej integracji pierwszego zespołu (First-Due Company) z przybywającymi jednostkami specjalistycznymi (Technical Specialists).",
      "W systemie ICS/NIMS obowiązuje zasada ciągłości dowodzenia: pierwszy dowódca na miejscu (IC) utrzymuje dowodzenie ogólne i koordynację zewnętrzną (Unified Command, bezpieczeństwo ogólne, perimetr), podczas gdy lider zespołu specjalistycznego obejmuje funkcję Technical Rescue Group Supervisor / HazMat Branch Director odpowiedzialną za strefę roboczą.",
      "Należy pamiętać o wsparciu cywilnym: na zdarzeniach specjalistycznych równie ważni jak strażacy są specjaliści spoza straży — pogotowie energetyczne, gazownia, zarządca obiektu, operator dźwigu czy inżynier budowlany (Structural Engineer).",
    ],
    purpose:
      "Ujednolicenie zasad wzywania, ustawiania w strefie Staging, przekazywania informacji (Briefing) oraz podziału odpowiedzialności pomiędzy załogami liniowymi a zespołami specjalistycznymi.",
    whenToUse: [
      "Każde zdarzenie wymagające wozu Heavy Rescue, zespołu HazMat, wodnego, US&R, K9 lub śmigłowca.",
      "Akcje wymagające udziału służb technicznych (energetyka, gazownia, wodociągi, kolej).",
      "Zdarzenia wielogodzinne z kilkoma wyspecjalizowanymi grupami pracującymi równolegle.",
    ],
    equipment: [
      { name: "Tablica dowodzenia ICS (z jasnym rozpisaniem grup i ról)" },
      { name: "Radiostacje skonfigurowane pod kanał Command i kanały taktyczne (Tac)" },
      { name: "Kamizelki identyfikacyjne dowódców (IC, Rescue Group, Safety Officer)" },
      { name: "Dedykowane miejsce Staging Area (z dala od wjazdu dla ciężkiego sprzętu i śmigłowca)" },
    ],
    flowchart: {
      title: "Schemat integracji zespołu specjalistycznego",
      nodes: [
        { id: "n1", label: "Pierwszy wóz rozpoznaje potrzebę wsparcia specjalistycznego", type: "start", yesTo: "n2" },
        { id: "n2", label: "Określ dokładny typ zasobu (Heavy Rescue, HazMat, Air, K9, gazownia/energetyka)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Zabezpiecz miejsce dojazdu i wyznacz Staging Area", type: "process", yesTo: "n4" },
        { id: "n4", label: "Przyjazd zespołu — meldunek lidera w ICP (Check-In)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Przekaż zwięzły Briefing (CAN + zagrożenia + znane ofiary + media)", type: "process", yesTo: "n6" },
        { id: "n6", label: "IC utrzymuje perimetr i koordynację; Specjalista prowadzi strefę techniczną", type: "process", yesTo: "n7" },
        { id: "n7", label: "Czy zadanie specjalistyczne zostało zakończone bezpiecznie?", type: "decision", yesTo: "n8", noTo: "n6" },
        { id: "n8", label: "Debriefing końcowy (Hot Wash), zwrot kanału, PAR i uwolnienie jednostki specjalistycznej", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Wczesne wezwanie i opis potrzeb (Early Request)",
        desc: "Wzywaj zespoły specjalistyczne od razu po rozpoznaniu — ich czas dojazdu (lub startu śmigłowca) jest dłuższy niż zwykłego Engine. W zgłoszeniu podaj konkretnie, jakiej umiejętności potrzebujesz (nie tylko „wyślijcie wszystko”).",
      },
      {
        title: "2. Organizacja wjazdu i Check-In",
        desc: "Wóz Heavy Rescue, drabina lub mobilne laboratorium potrzebują szerokiego wjazdu i płaskiego podłoża. Zostaw dla nich wolny pas (nie parkuj radiowozami ani pierwszym Engine pod samymi drzwiami!). Po przyjeździe lider melduje się u IC.",
      },
      {
        title: "3. Briefing i delegacja sektora",
        desc: "Przekaż aktualną sytuację: ile ofiar i gdzie, jakie zagrożenia już wykluczono, co zrobiono z mediami, kto pełni funkcję Safety Officer i jaki jest kanał taktyczny.",
      },
      {
        title: "4. Wsparcie operacyjne zamiast przeszkadzania",
        desc: "Załoga liniowa (Engine/Truck) nie wchodzi pod ręce specjalistom — pomaga im logistycznie: nosi sprzęt, oświetla strefę, zabezpiecza wodę/gaśnice (Line Protection), kontroluje dostęp osób trzecich i utrzymuje łączność.",
      },
      {
        title: "5. Hot Wash (szybkie podsumowanie) i zwolnienie zasobu",
        desc: "Po zakończeniu trudnego etapu ustal stan sprzętu, przekaż ewentualne ryzyko rezydualne i wyraźnie zwolnij zespół specjalistyczny w łączności radiowej.",
      },
    ],
    safety: {
      level: "info",
      title: "Zasady sprawnej współpracy bez dublowania ról",
      items: [
        "Jeden incydent = jeden jasny IC (lub Unified Command), który nie zmienia się po cichu.",
        "Nie wydawaj sprzecznych rozkazów członkom zespołu specjalistycznego — przekazuj cel taktyczny przez ich lidera.",
        "Zawsze weryfikuj, czy specjalista cywilny (energetyk, operator) ma podstawowe PPE w strefie zagrożenia.",
        "Prowadź wspólną ewidencję ludzi w strefie gorącej (Accountability).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Kolizja cysterny na estakadzie z wyciekiem i uwięzionym kierowcą",
      dispatch:
        "„Engine 18, Truck 18, Heavy Rescue 18, HazMat 18, Battalion 18 — wypadek cysterny na estakadzie Olympic Fwy, możliwy wyciek substancji i kierowca uwięziony w kabinie.”",
      radio: [
        "Battalion 18: „Command utworzone pod wiatrem od estakady. Engine 18 zabezpiecza perimetr z odległości i ustawia linię ochrony pianowej. HazMat 18 i Rescue 18 meldują się w Staging na wjeździe Alpha po briefing.”",
        "HazMat 18: „Command, przejmuję strefę gorącą (HazMat Branch). Substancja zidentyfikowana z tablicy DOT — olej napędowy. Po zatamowaniu drobnego wycieku dajemy zielone światło dla Rescue 18 do stabilizacji i wycięcia kierowcy.”",
      ],
      narrative: [
        "Zespoły działają jak tryby w zegarku: HazMat bada wyciek, Rescue zabezpiecza pojazd i przygotowuje narzędzia, Engine utrzymuje ochronę gaśniczą i oświetlenie, a IC koordynuje policję i drogówkę.",
        "Żadna jednostka nie parkuje w sposób blokujący wjazd dla pozostałych specjalistycznych pojazdów.",
      ],
      rpNote:
        "W FiveM RP nawet przy mniejszej obsadzie można jasno odgrywać delegację ról — wystarczy, że jeden gracz jest IC, a pozostali potwierdzają swoje strefy na radiu.",
    },
    commonMistakes: [
      "Zastawienie najlepszego miejsca wjazdu pierwszym wozem lub radiowozami (brak miejsca dla Heavy Rescue / Truck).",
      "Opóźnione wzywanie zespołów specjalistycznych („spróbujemy sami, potem zobaczymy”).",
      "Brak krótkiego briefingu przybyłego lidera i dublowanie rozkazów na radiu.",
      "Praca różnych zespołów na sprzecznych częstotliwościach bez wspólnego kanału Command.",
    ],
    relatedIds: ["cat13-technical-rescue-overview", "cat13-disaster-response", "cat13-high-angle-rescue"],
    sourceIds: ["fema_nims", "nfpa_1670", "nfpa_1710", "usfa", "safd_rp"],
  },
];
