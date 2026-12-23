/**
 * Kategoria 15: Scenariusze RolePlay (30 odrębnych interwencji FiveM RP)
 * San Andreas Fire Department — Station 18
 *
 * Każdy scenariusz posiada własną lokalizację, zagrożenia, dyspozycję, wymianę radiową,
 * schemat decyzyjny (flowchart), przebieg RP, współpracę służb, kryteria zakończenia i błędy.
 */

export const CAT15_ARTICLES = [
  // =========================================================================
  // 15.1 — POŻAR DOMU JEDNORODZINNEGO
  // =========================================================================
  {
    id: "cat15-pozar-domu",
    categoryId: "cat-15",
    code: "15.1",
    title: "Pożar domu jednorodzinnego (Residential Structure Fire)",
    shortTitle: "Pożar domu",
    badge: "Scenariusz RP • Priorytet • Budynkowy",
    standardType: "hybrid",
    trainingRequired: "Podstawowe szkolenie gaśnicze i SCBA (Firefighter I)",
    tags: ["pożar domu", "residential", "budynek", "mirror park", "scba", "wentylacja", "przeszukanie", "2-in 2-out"],
    summary:
      "Klasyczny pożar dwukondygnacyjnego domu jednorodzinnego o konstrukcji szkieletowej w Mirror Park z podejrzeniem uwięzionej osoby w środku. Scenariusz ćwiczy rozpoznanie 360°, zasadę 2-In/2-Out, szybkie zasilanie wodne oraz równoległą obronę sąsiedniego budynku.",
    photoId: "residential_house_fire",
    basicInfo: [
      "Pożary domów jednorodzinnych w dzielnicach mieszkaniowych Los Santos (takich jak Mirror Park czy Rockford Hills) to jedne z najczęstszych i jednocześnie najgroźniejszych interwencji wewnętrznych. Lekka konstrukcja drewniana (wood-frame) szybko przenosi ogień z kuchni do przestrzeni sufitowej i na poddasze.",
      "Kluczowym elementem scenariusza jest równoległe prowadzenie trzech priorytetów: ratowania życia (poszukiwanie starszego mieszkańca na piętrze), stabilizacji pożaru (linia gaśnicza 1.75\" do ogniska na parterze) oraz ochrony sąsiedniego bungalowu przed promieniowaniem cieplnym.",
      "Realizm RP wymaga dokładnego odgrywania ograniczonej widoczności, konieczności pracy w pełnym aparacie SCBA oraz stopniowego schodzenia z trybu ratowniczego na dogaszanie (overhaul) przy użyciu kamery termowizyjnej.",
    ],
    purpose:
      "Przećwiczenie pełnej sekwencji działań przy pożarze domu jednorodzinnego: od meldunku Arrival Size-Up i rozpoznania 360°, przez atak wewnętrzny z zachowaniem 2-In/2-Out, wentylację, aż po kontrolę pogorzeliska i przekazanie miejsca zdarzenia.",
    whenToUse: [
      "Podczas patrolu lub dyspozycji Dispatch na zgłoszenie dymu i płomieni z budynku mieszkalnego.",
      "W trakcie szkoleń Station 18 z komunikacji IC, zasilania hydrantowego i przeszukiwań (Primary Search).",
      "Gdy scenariusz zakłada obecność cywilów zgłaszających zaginięcie domownika.",
    ],
    equipment: [
      { name: "Pełne PPE strukturalne + aparat SCBA z aktywnym PASS", note: "Obowiązkowe przed przekroczeniem progu" },
      { name: "Linia gaśnicza 1.75\" (attack line) + zapasowa linia 1.75\" dla RIT/osłony", note: "Minimum 150 GPM na natarcie" },
      { name: "Wąż zasilający 4\" lub 5\" (LDH) do hydrantu przy East Mirror Dr", note: "Stałe zasilanie wodne" },
      { name: "Kamera termowizyjna (TIC) i narzędzia forsujące (Irons: Halligan + siekiera)", note: "Lokalizacja zarzewi i ofiar" },
      { name: "Wentylator PPA oraz bosak (pike pole)", note: "Oddymianie po opanowaniu ognia i kontrola sufitu" },
      { name: "Zestaw tlenowy i podstawowy plecak EMS (Rescue 18)", note: "Opieka nad ewakuowanym lokatorem" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar domu jednorodzinnego",
      nodes: [
        { id: "n1", label: "Przyjazd i meldunek Arrival Size-Up", type: "start", detail: "Podać typ domu, kondygnacje, dym/ogień i ustanowić IC.", yesTo: "n2" },
        { id: "n2", label: "Rozpoznanie 360° + odcięcie mediów", type: "process", detail: "Sprawdzić tylne okna, piwnicę, butle LPG i sąsiednie budynki.", yesTo: "n3" },
        { id: "n3", label: "Czy wejście wewnętrzne jest bezpieczne i jest RIT?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Atak wewnętrzny + Primary Search", type: "process", detail: "Rota 1 gasi kuchnię/schody, rota 2 przeszukuje sypialnie piętra.", yesTo: "n6" },
        { id: "n5", label: "Atak przejściowy / defensywny z zewnątrz", type: "warning", detail: "Schłodzić okna od zewnątrz do przybycia wsparcia i zapewnienia 2-In/2-Out.", yesTo: "n6" },
        { id: "n6", label: "Ogień opanowany i brak ofiar?", type: "decision", yesTo: "n7", noTo: "n4" },
        { id: "n7", label: "Wentylacja PPA, Overhaul i kontrola TIC", type: "process", detail: "Odkryć przestrzenie sufitowe, dogasić tlące belki, zmierzyć CO.", yesTo: "n8" },
        { id: "n8", label: "Przekazanie domu i Fire Watch / koniec", type: "end", detail: "Zapis raportu, przyczyna wstępna dla inspektora pożarowego." },
      ],
    },
    steps: [
      {
        title: "1. Dojazd, pozycjonowanie i Size-Up",
        desc: "Engine 18 zatrzymuje się przed obiektem w sposób nieblokujący miejsca dla Ladder 18 przed frontem domu. Dowódca wozu podaje wstępny raport i przejmuje Mirror Command.",
        checklist: [
          "Podpiąć zasilanie z najbliższego hydrantu przedłużając wąż LDH.",
          "Potwierdzić od Dispatch czy domownicy wyszli na zewnątrz.",
          "Wykluczyć linie energetyczne nad strefą ustawienia drabiny.",
        ],
      },
      {
        title: "2. Wywiad ze świadkiem i rozpoznanie 360°",
        desc: "Sąsiadka twierdzi, że w sypialni na piętrze został jej 74-letni mąż. Dowódca obchodzi budynek, sprawdzając stronę C (tył) — zauważa gęsty czarny dym wypychany spod okapów dachu.",
        checklist: [
          "Ocenić kolor, gęstość i ciśnienie dymu (oznaki zbliżającego się flashover).",
          "Wyłączyć główny zawór gazu na bocznej ścianie domu.",
          "Wyznaczyć stronę A (front) jako punkt wejścia oraz zbiórkę Accountability.",
        ],
      },
      {
        title: "3. Natarcie wewnętrzne i Primary Search",
        desc: "Po utworzeniu zespołu RIT (2-In/2-Out) rota gaśnicza wchodzi linią 1.75\" do kuchni na parterze, ograniczając ogień do zabudowy. Druga rota z Ladder 18 wchodzi za nimi i sprawdza piętro oraz klatkę schodową.",
        checklist: [
          "Sprawdzić drzwi grzbietem dłoni przed otwarciem (kontrola przepływu powietrza).",
          "Przeszukiwać sypialnie techniką ściany lewej/prawej przy pomocy TIC.",
          "Ewakuować poszkodowanego na podjazd do Rescue 18 i zameldować „All Clear” po pełnym sprawdzeniu.",
        ],
      },
      {
        title: "4. Ochrona ekspozycji i wentylacja",
        desc: "Ze względu na mały odstęp do sąsiedniego domu po stronie B, jedna prądownica chłodzi jego elewację. Po stłumieniu ognia Ladder 18 otwiera okno po stronie zawietrznej i uruchamia wentylator PPA.",
        checklist: [
          "Nie uruchamiać PPA przed wyraźnym potwierdzeniem kontroli ogniska pożaru.",
          "Sprawdzić bosakiem (pike pole) przestrzeń pod sufitem kuchni pod kątem ukrytego żaru.",
        ],
      },
      {
        title: "5. Dogaszanie (Overhaul) i zakończenie",
        desc: "Po wyjściu ognia spod kontroli zagrożenia poddasza strażacy usuwają nadpalone gipsy i izolację, schładzając pojedyncze ogniska. Parametry powietrza sprawdza się detektorem wielogazowym.",
        checklist: [
          "Oddzielić spalone elementy wyposażenia na trawnik, aby nie dymiły w środku.",
          "Przekazać notatkę z okolicznościami właścicielowi oraz inspektorowi (Fire Marshal / LSPD Arson).",
        ],
      },
    ],
    table: {
      caption: "Podział zadań pierwszych zastępów — Mirror Park",
      headers: ["Jednostka", "Pozycja", "Główne zadanie RP"],
      rows: [
        ["Engine 18", "Front domu (strona A), dostęp do hydrantu", "IC początkowy, linia gaśnicza 1.75\", zasilanie wodne"],
        ["Ladder 18", "Naprzeciwko frontu (okno piętra)", "Forsowanie drzwi, Primary Search, kontrola poddasza, wentylacja"],
        ["Engine 19 / RIT", "Boczny pas / Staging", "Zespół ratowniczy RIT (2-Out), linia ochrony sąsiedniego domu"],
        ["Rescue 18 (EMS)", "Bezpieczna strefa zimna, 30 m od frontu", "Tlenoterapia i transport ewakuowanego seniora, Rehab załóg"],
        ["LSPD", "Skrzyżowanie East Mirror Dr", "Blokada ulicy, kontrola gapiów, wywiad ze świadkami"],
      ],
    },
    safety: {
      level: "danger",
      title: "Krytyczne zagrożenia — pożar domu szkieletowego",
      items: [
        "Gwałtowne rozgorzenie (flashover): gęsty ciemny dym schodzący nisko i pulsujące języki ognia pod sufitem.",
        "Ukryte rozprzestrzenianie ognia w suficie podwieszanym i drewnianej więźbie — grozi zawaleniem stropu.",
        "Zakaz samotnego wejścia do strefy IDLH oraz obowiązkowe utrzymanie stałej łączności z Command.",
        "Po wyjściu z ognia zachować SCBA także podczas overhaul (wysokie stężenie CO i cyjanowodoru).",
      ],
    },
    rpExample: {
      title: "Akcja w Mirror Park — „Płonąca kuchnia na East Mirror Drive”",
      dispatch:
        "Structure Fire, 1042 East Mirror Drive, Mirror Park. Zgłaszająca informuje o czarnym dymie z okien kuchni oraz mężu uwięzionym na piętrze. Przydzielono: Engine 18, Ladder 18, Rescue 18, Battalion 18, wsparcie LSPD.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, 1042 East Mirror Drive. Two-story wood-frame residential, heavy black smoke from Bravo-side windows, flames visible in kitchen. Establishing Mirror Command, initiating 360.”",
        "Mirror Command: „Ladder 18, take Alpha side, force entry if needed, conduct primary search on Division 2. Engine 19, you are RIT and protect Bravo exposure.”",
        "Ladder 18: „Command from Ladder 18, primary search Division 2 — one elderly male located in bedroom, conscious, smoke inhalation. Moving down interior stairs to Rescue 18.”",
        "Rescue 18: „Command from Rescue 18, patient received, vitals borderline, SpO2 89%, starting high-flow O2. Transporting Code 3 to Pillbox Hill.”",
      ],
      narrative: [
        "Rota Engine 18 wchodzi z klęczącej pozycji do kuchni, zamykając strumień wody po 20 sekundach chłodzenia sufitu, by nie zalać parteru i nie zepchnąć pary na ratowników piętra.",
        "Po wyniesieniu seniora Ladder 18 wraca na górę z bosakiem i odsłania fragment stropu nad okapem kuchennym, gdzie kamera termowizyjna wskazuje jeszcze 260°C.",
        "W międzyczasie policjant LSPD zabezpiecza zaparkowane auta i uspokaja sąsiadów, aby nikt nie wchodził za żółtą taśmę.",
      ],
      rpNote:
        "W FiveM RP unikaj natychmiastowego gaszenia „jednym psiknięciem” — odegraj zadymienie, sprawdzenie temperatury drzwi, komunikację między rotami i czas potrzebny na overhaul. W realiach USA do pożaru domu wysyła się zwykle pełny Box Alarm (3–4 Engine, 1–2 Ladder, Rescue, BC).",
    },
    commonMistakes: [
      "Brak rozpoznania 360° i wejście frontem bez sprawdzenia, czy ogień nie objął już piwnicy lub tyłu domu.",
      "Rozbijanie wszystkich okien jednocześnie przed uruchomieniem linii gaśniczej (niekontrolowany dopływ tlenu = flashover).",
      "Pomijanie zespołu RIT / 2-In 2-Out mimo braku natychmiastowego potwierdzenia ratunku.",
      "Zdjęcie aparatów SCBA podczas dogaszania tlących się mebli w zadymionym salonie.",
      "Brak przekazania informacji o stanie hydrantu i poziomie wody na pompie.",
    ],
    relatedIds: ["cat15-pozar-mieszkania", "cat15-pozar-garazu", "cat15-alarm-czujnika-co"],
    sourceIds: ["usfa", "nfpa_1710", "nfpa_1500", "osha_fire", "fema_nims", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar budynku mieszkalnego (jednorodzinnego)",
      priority: "Priorytet",
      units: ["Engine 18", "Ladder 18", "Engine 19 (RIT)", "Rescue 18", "Battalion 18"],
      hazards: [
        "Gwałtowne rozgorzenie (flashover) i cofka dymu",
        "Możliwość obecności osoby zaginionej na piętrze",
        "Promieniowanie cieplne na sąsiedni budynek (strona B)",
        "Ciągi instalacyjne gazu i energii elektrycznej",
        "Zagrożenie zawaleniem sufitu po osłabieniu drewnianych belek",
      ],
      commandStructure: "Single Command (Mirror Command — początkowo kapitan Engine 18, następnie Battalion 18)",
      agencies: ["SAFD", "EMS (Rescue 18)", "LSPD (blokada ruchu i świadkowie)", "Zakład energetyczny/gazowy (odłączenie mediów)"],
      completionCriteria: [
        "Ogień całkowicie ugaszony i brak punktów powyżej normy w TIC.",
        "Potwierdzony meldunek „All Clear” (Primary i Secondary Search).",
        "Ewakuowany mieszkaniec przekazany do EMS/szpitala.",
        "Poziom CO w budynku bezpieczny po wentylacji, miejsce przekazane właścicielowi lub Fire Marshalowi.",
      ],
    },
  },

  // =========================================================================
  // 15.2 — POŻAR MIESZKANIA W BUDYNKU WIELORODZINNYM
  // =========================================================================
  {
    id: "cat15-pozar-mieszkania",
    categoryId: "cat-15",
    code: "15.2",
    title: "Pożar mieszkania w bloku (Apartment / Multi-Family Fire)",
    shortTitle: "Pożar mieszkania",
    badge: "Scenariusz RP • Priorytet • Wielorodzinny",
    standardType: "hybrid",
    trainingRequired: "Taktyka klatek schodowych i wysokich budynków (High-Rise Pack)",
    tags: ["pożar mieszkania", "blok", "alta street", "little seoul", "standpipe", "evacuation", "klatka schodowa", "shelter in place"],
    summary:
      "Pożar lokalu na 4. piętrze 6-kondygnacyjnego bloku przy Alta Street z silnym zadymieniem korytarza wspólnego. Scenariusz skupia się na wyborze właściwej klatki schodowej (Attack vs Evacuation Stairwell), użyciu piona nawodnionego (standpipe) oraz decyzji ewakuacja vs shelter-in-place.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "W przeciwieństwie do domu jednorodzinnego pożar mieszkania w bloku angażuje dziesiątki sąsiadów, a klatki schodowe działają jak komin dla gorącego dymu. Jeden błąd — pozostawienie otwartych drzwi mieszkania objętego ogniem — potrafi odciąć drogę ucieczki mieszkańcom pięter wyższych.",
      "Standardową praktyką w USA jest podział klatek: jedna klatka jako Attack Stairwell (dla strażaków i węży), a druga jako Evacuation Stairwell (dla schodzących lokatorów). Węże podłącza się do zaworu piona (standpipe) piętro poniżej ognia (piętro 3).",
      "Dodatkową komplikacją RP jest starsza kobieta o ograniczonej mobilności w mieszkaniu 408 oraz spanikowani lokatorzy wyglądający przez okna na 5. i 6. piętrze.",
    ],
    purpose:
      "Przećwiczenie organizacji działań pionowych w budynku wielorodzinnym, obsługi pakietu wysokiego (High-Rise Pack), kontroli korytarza oraz bezpiecznej decyzji o pozostaniu mieszkańców w niezadymionych lokalach (Shelter-in-Place).",
    whenToUse: [
      "Przy pożarach mieszkań w Little Seoul, Alta Street, Pillbox Hill lub Del Perro Heights.",
      "Gdy istnieje konieczność jednoczesnego gaszenia i zarządzania ewakuacją większej liczby cywilów.",
    ],
    equipment: [
      { name: "High-Rise Pack (zwinięty wąż 1.75\"/2.5\", rozdzielacz, klucz hydrantowy)", note: "Podłączenie piętro poniżej ognia" },
      { name: "Zestaw kluczy uniwersalnych (Knox Box / drzwi klatkowe) + kliny do drzwi", note: "Kontrola samozamykaczy bez zamykania drogi odwrotu" },
      { name: "Sprzęt do forsowania drzwi (Halligan, Hydra-Ram)", note: "Wejście do zamkniętego mieszkania" },
      { name: "Pełny zestaw SCBA + zapasowe butle (minimum 1 zapas na piętro)", note: "Wysoki wysiłek na schodach" },
      { name: "Maski ewakuacyjne / Rescue Hood (opcjonalnie w RP) lub drabina", note: "Wsparcie ewakuacji seniora" },
      { name: "Megafon / radiotelefony do koordynacji z Lobby Control", note: "Komunikaty dla mieszkańców" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar mieszkania w bloku",
      nodes: [
        { id: "m1", label: "Wejście do holu i sprawdzenie tablicy alarmowej", type: "start", detail: "Ustalić piętro pożaru, windę w tryb Fire Service.", yesTo: "m2" },
        { id: "m2", label: "Wybór Attack Stairwell vs Evacuation Stairwell", type: "process", detail: "Oddzielić strumień strażaków od schodzących lokatorów.", yesTo: "m3" },
        { id: "m3", label: "Czy dym przedostaje się na wyższe piętra?", type: "decision", yesTo: "m4", noTo: "m5" },
        { id: "m4", label: "Ewakuacja piętra 4–5 + Shelter-in-Place wyżej", type: "warning", detail: "Nakazać zamknięcie drzwi i uszczelnienie szpar na 6. piętrze.", yesTo: "m6" },
        { id: "m5", label: "Podpięcie do standpipe na 3. piętrze", type: "process", detail: "Rozwinąć linię w górę, założyć kliny i skontrolować drzwi 404.", yesTo: "m6" },
        { id: "m6", label: "Atak na mieszkanie 404 + przeszukanie 408", type: "process", detail: "Zamknąć drzwi mieszkania za linią, aby nie zadymiać korytarza.", yesTo: "m7" },
        { id: "m7", label: "Kontrola szachtów instalacyjnych nad 404", type: "decision", detail: "Czy ogień poszedł pionem do 504?", yesTo: "m6", noTo: "m8" },
        { id: "m8", label: "Oddymianie korytarza i przegląd medyczny", type: "end", detail: "Potwierdzić bezpieczeństwo wszystkich lokali, przekazać zarządcy." },
      ],
    },
    steps: [
      {
        title: "1. Lobby Control i zabezpieczenie wind",
        desc: "Pierwszy dowódca uruchamia tryb pożarowy wind (sprowadzenie na parter), aby nikt nie ugrzązł w dymnym szybie, i wyznacza osobę do rejestracji ekip w holu.",
        checklist: [
          "Zakazać używania wind przez strażaków podczas aktywnego pożaru na niskim piętrze — wejście schodami.",
          "Zlokalizować przyłącze FDC (Fire Department Connection) na zewnątrz i podpiąć je z Engine 18.",
        ],
      },
      {
        title: "2. Stanowisko na piętrze 3 (Staging Floor)",
        desc: "Rota gaśnicza wchodzi z High-Rise Pack na 3. piętro (jedno poniżej pożaru), podpina wąż do zaworu standpipe, sprawdza ciśnienie i odpowiada za założenie sprzętu SCBA przed wyjściem w dym.",
        checklist: [
          "Pozostawić zapasowe butle i narzędzia na piętrze 3.",
          "Wyznaczyć pododdział „Division 4” do meldowania postępów do IC.",
        ],
      },
      {
        title: "3. Kontrola drzwi i atak w lokalu 404",
        desc: "W trakcie otwierania drzwi do płonącego mieszkania 404 należy ograniczyć szerokość szczeliny i wprowadzić linię szybko, by zredukować wyrzut dymu na korytarz wspólny.",
        checklist: [
          "Sprawdzić tabliczkę numerową lokalu — unikać pomyłki mieszkań w gęstym dymie.",
          "Utrzymywać łączność z osobą pilnującą zaworu piona na klatce.",
        ],
      },
      {
        title: "4. Ratunek z lokalu 408 i komunikacja Shelter-in-Place",
        desc: "Druga rota sprawdza sąsiednie mieszkania — znajduje starszą lokatorkę w 408 na wózku inwalidzkim. Jednocześnie policjant LSPD z megafonem na zewnątrz poleca osobom na 6. piętrze pozostać w szczelnych mieszkaniach przy zamkniętych oknach.",
        checklist: [
          "Wyprowadzić lokatorkę z 408 klatką ewakuacyjną (bez dymu) z asystą dwóch ratowników.",
          "Zanotować sprawdzone mieszkania (kreda lub wyraźny meldunek radiowy).",
        ],
      },
      {
        title: "5. Kontrola piętra 5 (mieszkanie 504) i oddymianie",
        desc: "Po ugaszeniu źródła sprawdzany jest pion wentylacyjny i rury w mieszkaniu dokładnie nad 404 (lokal 504). Klatki schodowe oddymia się otwierając klapę dymową na dachu.",
        checklist: [
          "Monitorować stężenie CO w korytarzach pięter 3–6.",
          "Przekazać wykaz lokali wymagających napraw zarządcy nieruchomości.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia specyficzne dla bloków mieszkalnych",
      items: [
        "Efekt kominowy w klatkach schodowych — natychmiastowe zadymienie pięter powyżej ognia.",
        "Niebezpieczeństwo w windach (awaria zasilania lub otwarcie drzwi wprost na ognisko pożaru).",
        "Panika cywilów i zablokowane drogi ewakuacyjne na korytarzach (rowery, wózki, śmieci).",
        "Ryzyko przeniesienia ognia szachtem instalacyjnym bez widocznych płomieni na elewacji.",
      ],
    },
    rpExample: {
      title: "Akcja na Alta Street — „Dym na czwartym piętrze”",
      dispatch:
        "High-Rise / Apartment Fire, 715 Alta Street, Apt 404. Aktywowany system ppoż., kilka telefonów o gęstym dymie na korytarzu 4. piętra. W lokalu 408 zgłaszana osoba na wózku.",
      radio: [
        "Battalion 18: „Dispatch, Battalion 18 on scene, Alta Command established in the lobby. Confirming alarm panel shows Floor 4 East Wing. Elevators recalled.”",
        "Engine 18: „Alta Command, Engine 18 hooked into FDC, pumping at 150 PSI. Team moving up Attack Stairwell A to Floor 3 standpipe.”",
        "Ladder 18: „Command from Division 4, door to Apt 404 forced, heavy heat and zero visibility inside. Attack line knocking down living room fire.”",
        "Rescue 18: „Command, we have the female from 408 at Evacuation Stairwell B exit. Mild distress, no burns, evaluating on cot.”",
      ],
      narrative: [
        "Sąsiedzi na chodniku próbują wracać do budynku po zwierzęta i laptopy — LSPD formuje strefę buforową i zapisuje listę brakujących domowników.",
        "Na trzecim piętrze strażacy przygotowują zapasowe butle i kontrolują stan manometru na pionie hydrantowym.",
        "Po ugaszeniu ognia w 404 ekipa sprawdza kamerą termowizyjną ścianę łazienki oraz mieszkanie 504 powyżej, wykluczając ukryty pożar szachtu.",
      ],
      rpNote:
        "W FiveM RP nie wszystkie bloki mają wnętrza klatek — dobrze jest odegrać wejście przez lobby, podpięcie do piona piętro niżej i wyraźnie zadeklarować na czacie `/me` warunki panujące na korytarzu.",
    },
    commonMistakes: [
      "Wjeżdżanie windą prosto na piętro objęte pożarem.",
      "Wpuszczanie lokatorów ewakuujących się do tej samej klatki, którą ciągnięte są węże.",
      "Brak sprawdzenia mieszkania dokładnie nad lokalem objętym ogniem (504).",
      "Masowa ewakuacja wszystkich pięter na raz przez zadymiony korytarz zamiast Shelter-in-Place dla niezagrożonych lokali.",
      "Zapomnienie o zasilaniu zewnętrznego przyłącza FDC przez pierwszy Engine.",
    ],
    relatedIds: ["cat15-pozar-domu", "cat15-osoba-uwiaziona-w-windzie", "cat15-alarm-czujnika-co"],
    sourceIds: ["usfa", "nfpa_1710", "nfpa_1500", "lafd", "fema_nims", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar mieszkania w budynku wielorodzinnym",
      priority: "Priorytet",
      units: ["Engine 18", "Engine 19", "Ladder 18", "Rescue 18", "Battalion 18"],
      hazards: [
        "Gęste zadymienie wspólnych klatek schodowych i korytarza",
        "Uwięziona osoba niepełnosprawna na tym samym piętrze",
        "Propagacja ognia przez pion instalacyjny na wyższe piętra",
        "Panika i tłum lokatorów blokujący wejścia",
        "Ryzyko uwięzienia w windach",
      ],
      commandStructure: "ICS z podziałem na sektory: Alta Command (Lobby), Division 4 (gaśniczo-ratowniczy), Evacuation Group",
      agencies: ["SAFD", "EMS", "LSPD (kordon ewakuacyjny)", "Zarządca budynku / konserwator ppoż."],
      completionCriteria: [
        "Ogień w mieszkaniu 404 ugaszony, mieszkanie 504 i szachty sprawdzone TIC.",
        "Lokatorzy z 4. piętra ewakuowani lub potwierdzeni jako bezpieczni (All Clear).",
        "Korytarze oddymione, poziom CO w bezpiecznych granicach.",
        "Zdarzenie przekazane zarządcy nieruchomości i ewentualnym służbom śledczym.",
      ],
    },
  },

  // =========================================================================
  // 15.3 — POŻAR GARAŻU PRZYDOMOWEGO
  // =========================================================================
  {
    id: "cat15-pozar-garazu",
    categoryId: "cat-15",
    code: "15.3",
    title: "Pożar garażu i warsztatu przydomowego (Detached Garage Fire)",
    shortTitle: "Pożar garażu",
    badge: "Scenariusz RP • Standard • Warsztatowy",
    standardType: "hybrid",
    trainingRequired: "Rozpoznawanie butli pod ciśnieniem i gaszenie pożarów klasy B",
    tags: ["pożar garażu", "davis", "butle lpg", "acetylen", "baterie litowe", "alejka", "ekspozycja", "bleve"],
    summary:
      "Pożar wolnostojącego garażu warsztatowego w ciasnej alejce w dzielnicy Davis, wywołany iskrą podczas spawania. Kluczowym zagrożeniem są butle z acetylenem/propanem, kanistry benzyny oraz akumulatory litowo-jonowe elektronarzędzi.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "Garaże przydomowe i przydomowe warsztaty to prawdziwe „bomby materiałowe” — często przechowuje się w nich paliwo do kosiarek, rozpuszczalniki, lakiery, butle propan-butan do grilla oraz sprzęt spawalniczy bez żadnej dokumentacji magazynowej.",
      "Dodatkowym wyzwaniem w dzielnicy Davis jest wąski dojazd alejką serwisową, drewniane ogrodzenia oraz bliskość sąsiednich garaży i samochodów zaparkowanych przy posesji.",
      "Przy słyszalnym syku zaworu bezpieczeństwa lub informacji o butli acetylenowej dowódca natychmiast przechodzi na taktykę defensywną i zachowuje bezpieczną osłonę przed rozerwaniem zbiornika (BLEVE / fragmentacja).",
    ],
    purpose:
      "Nauczenie oceny zagrożeń magazynowych w nieoznaczonych budynkach gospodarczych, właściwej ochrony przed wybuchem butli ciśnieniowych i operowania w wąskich alejkach z ograniczonym dostępem.",
    whenToUse: [
      "Przy zgłoszeniach gęstego dymu lub wybuchów z podwórek, szop i warsztatów samochodowych.",
      "Gdy istnieje ryzyko przeniesienia ognia na zaparkowane obok auta lub drewniane płoty.",
    ],
    equipment: [
      { name: "Linia gaśnicza 1.75\" z możliwością podania piany (CAFS / klasa B)", note: "Tłumienie par paliw i lakierów" },
      { name: "Stanowisko monitorowe / przenośny monitor wody", note: "Chłodzenie butli z bezpiecznego dystansu" },
      { name: "Siekiera / piła tarczowa do cięcia rolety garażowej", note: "Szybkie otwarcie zamkniętej bramy" },
      { name: "Kamera termowizyjna (TIC)", note: "Weryfikacja temperatury ścian butli po schłodzeniu" },
      { name: "Taśma odgradzająca i pachołki", note: "Wyznaczenie strefy zagrożenia odłamkami" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar garażu z butlami",
      nodes: [
        { id: "g1", label: "Przyjazd do alejki — wywiad z właścicielem", type: "start", detail: "Kluczowe pytanie: co stoi w środku (paliwo, gaz, spawarka)?", yesTo: "g2" },
        { id: "g2", label: "Czy wewnątrz są butle LPG / acetylen?", type: "decision", yesTo: "g3", noTo: "g5" },
        { id: "g3", label: "Wycofanie za osłonę i strefa bezpieczeństwa", type: "warning", detail: "Taktyka defensywna, ciągłe chłodzenie butli z dystansu.", yesTo: "g4" },
        { id: "g4", label: "Czy butla syczy lub płomień wylatuje z zaworu?", type: "decision", yesTo: "g3", noTo: "g6" },
        { id: "g5", label: "Otwarcie bramy i szybkie natarcie pianą/wodą", type: "process", detail: "Kontrola rozlewiska paliwa i sąsiedniego płotu.", yesTo: "g6" },
        { id: "g6", label: "Chłodzenie ekspozycji i pomiar temperatury butli", type: "process", detail: "Sprawdzać TIC — butla acetylenowa grozi rozkładem wewnętrznym.", yesTo: "g7" },
        { id: "g7", label: "Brak ponownego nagrzewania po 20 min?", type: "decision", yesTo: "g8", noTo: "g6" },
        { id: "g8", label: "Zabezpieczenie wraku/butli i koniec akcji", type: "end", detail: "Dokumentacja przyczyny (spawanie) i utylizacja butli." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie dojazdu i zabezpieczenie alejki",
        desc: "Engine 18 nie wjeżdża głęboko w ślepą alejkę, żeby nie zostać zablokowanym. Rozwija linię zasilającą od głównej ulicy i natychmiast pyta roztrzęsionego właściciela o zawartość warsztatu.",
        checklist: [
          "Ustalić liczbę osób w środku (właściciel ma lekkie oparzenie dłoni — skierować do EMS).",
          "Odgrodzić wloty alejki, uniemożliwiając przejazd cywilom.",
        ],
      },
      {
        title: "2. Wykrycie zagrożenia ciśnieniowego",
        desc: "Właściciel przyznaje, że przy stole spawalniczym stoją butla tlenowa i acetylenowa oraz dwa kanistry benzyny. Z wnętrza garażu dobiegają głośne trzaski (pękające puszki sprayu i ogniwa elektronarzędzi).",
        checklist: [
          "Zadeklarować defensywny tryb działań — zakaz wchodzenia do środka.",
          "Ustawić strażaków za narożnikiem murowanego budynku lub pojazdu jako osłoną balistyczną.",
        ],
      },
      {
        title: "3. Cięcie bramy / dostęp i chłodzenie z dystansu",
        desc: "Z bezpiecznego kąta (nie na wprost osi bramy) strażacy podają rozproszony lub pełny prąd chłodzący na dach, płot sąsiada oraz zidentyfikowane butle, aby zapobiec rozerwaniu zbiorników.",
        checklist: [
          "Chłodzić butle do momentu całkowitego zaniku pary i wyraźnego spadku odczytu na TIC.",
          "Monitorować, czy spływająca woda nie roznosi płonącej benzyny pod zaparkowane auto.",
        ],
      },
      {
        title: "4. Kontrola ekspozycji i pianowanie podłogi",
        desc: "Po stłumieniu płomienia na konstrukcję garażu nakładana jest warstwa piany gaśniczej na rozlane paliwo i farby. Druga linia pilnuje dachu pobliskiego domu.",
        checklist: [
          "Sprawdzić, czy tlące się baterie litowe nie nagrzewają się ponownie (potrzeba ciągłego chłodzenia).",
        ],
      },
      {
        title: "5. Test temperaturowy i przekazanie",
        desc: "Schłodzonych butli (zwłaszcza acetylenowej) nie wolno przenosić gwałtownie ani zostawiać w nasłonecznionym miejscu. Pozostają pod nadzorem do oceny specjalistycznej firmy lub HazMat.",
        checklist: [
          "Przeprowadzić ponowne sprawdzenie TIC po kilkunastu minutach.",
          "Sporządzić raport z wyłączenia instalacji i skierować właściciela po opiekę medyczną.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Zagrożenie wybuchem (BLEVE / rozkład acetylenu)",
      items: [
        "Butla acetylenowa ogrzana pożarem może wybuchnąć nawet wiele minut po ugaszeniu płomieni (samorozkład egzotermiczny).",
        "Puszki aerozolowe i akumulatory litowo-jonowe działają jak pociski i wydzielają toksyczny fluorowodór.",
        "Nigdy nie stawać bezpośrednio na wprost bramy garażowej podczas jej nagrzania lub otwierania.",
        "Uważać na spływającą płonącą benzynę do studzienek kanalizacyjnych w alejce.",
      ],
    },
    rpExample: {
      title: "Warsztat w Davis — „Strzelające puszki w alejce”",
      dispatch:
        "Garage Fire, 412 Grove Street (rear alley), Davis. Zgłaszający słyszy wybuchy i widzi płomienie wydobywające się z dachu przydomowego garażu. Właściciel doznał lekkiego oparzenia ręki.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 arriving Grove alley. Detached single-car garage fully involved, loud popping noises inside. Owner reports acetylene and propane cylinders next to workbench. Going defensive.”",
        "Engine 18 Command: „All units, establish 100-meter exclusion zone on the alley. Do not approach front door axis. Monitor cooling on the cylinders and Bravo wood fence.”",
        "Rescue 18: „Command, Rescue 18 treating homeowner — superficial burns to right forearm, refusing transport after dressing, LSPD taking statement.”",
        "Engine 18 Command: „Fire knocked down. Continuing to cool cylinders from behind cover. TIC reads steady drop to 35°C, standing by for cooldown verification.”",
      ],
      narrative: [
        "Gdy puszka z lakierem uderza w metalową ścianę garażu, strażacy natychmiast przyklękają za betonowym murem sąsiedniej posesji i nie przerywają chłodzenia.",
        "Po opanowaniu płomienia na drewnianej konstrukcji garażu ekipa obserwuje dwie stojące butle przez kamerę termowizyjną, odmawiając ich szybkiego „wrzucenia na pakę”.",
      ],
      rpNote:
        "W FiveM RP świetnym elementem realizmu jest poproszenie właściciela o opisanie zawartości garażu (`/do Czy w środku znajdują się butle lub paliwo?`) — natychmiast zmienia to taktykę z rutynowego gaszenia na ostrożne chłodzenie.",
    },
    commonMistakes: [
      "Wjechanie ciężkim wozem w ślepą alejkę bez możliwości zawrócenia lub minięcia.",
      "Wejście do garażu mimo potwierdzonej obecności rozgrzanych butli spawalniczych.",
      "Podnoszenie i wynoszenie gorącej butli acetylenowej natychmiast po zniknięciu płomienia.",
      "Pomijanie ochrony sąsiedniego drewnianego ogrodzenia i elewacji domu głównego.",
      "Zostawienie rozlanego paliwa na betonie bez zabezpieczenia pianą lub sorbentem.",
    ],
    relatedIds: ["cat15-pozar-domu", "cat15-pozar-samochodu", "cat15-wyciek-substancji-chemicznej"],
    sourceIds: ["usfa", "nfpa_1500", "dot_erg", "osha_fire", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar garażu / warsztatu z materiałami łatwopalnymi",
      priority: "Standard",
      units: ["Engine 18", "Engine 19", "Rescue 18"],
      hazards: [
        "Butle acetylenowe/tlenowe/LPG (ryzyko wybuchu)",
        "Kanistry benzyny, lakiery i aerozole",
        "Akumulatory litowo-jonowe elektronarzędzi",
        "Wąski dojazd w alejce i bliskość drewnianej zabudowy",
        "Rozlewiska paliwa spływające po betonie",
      ],
      commandStructure: "Single Command (Grove Command — kapitan Engine 18)",
      agencies: ["SAFD", "EMS (opatrunek właściciela)", "LSPD (blokada alejki i wyjaśnienie okoliczności)"],
      completionCriteria: [
        "Brak aktywnego ognia, rozlewisko paliwa pokryte pianą lub sorbentem.",
        "Potwierdzony brak ponownego nagrzewania butli w pomiarze TIC.",
        "Brak zagrożenia dla sąsiedniego domu i płotu.",
        "Miejsce przekazane właścicielowi/LSPD wraz z informacją o konieczności utylizacji butli.",
      ],
    },
  },

  // =========================================================================
  // 15.4 — POŻAR MAGAZYNU PRZEMYSŁOWEGO
  // =========================================================================
  {
    id: "cat15-pozar-magazynu",
    categoryId: "cat-15",
    code: "15.4",
    title: "Pożar magazynu przemysłowego (Commercial Warehouse Fire)",
    shortTitle: "Pożar magazynu",
    badge: "Scenariusz RP • Krytyczny • Przemysłowy",
    standardType: "hybrid",
    trainingRequired: "Dowodzenie dużymi pożarami (ICS / Defensive Operations / Master Streams)",
    tags: ["pożar magazynu", "cypress flats", "przemysłowy", "bowstring truss", "defensywny", "działko wodne", "ladder pipe", "water supply"],
    summary:
      "Rozległy pożar hali magazynowej w strefie przemysłowej Cypress Flats z gęstym czarnym słupem dymu widocznym z całego Los Santos. Kluczem scenariusza jest rozpoznanie zagrożenia zawaleniem dachu kratownicowego, szybkie przejście na taktykę defensywną i budowa wydajnego zaopatrzenia wodnego.",
    photoId: "warehouse_fire",
    basicInfo: [
      "Pożary dużych magazynów stawiają całkowicie inne wymagania niż pożary mieszkań. Ogromne kubatury wypełnione paletami, kartonami, tworzywami i nieznanymi aerozolami generują ekstremalne obciążenie ogniowe i ryzyko nagłego zawalenia wielkoprzestrzennego dachu (np. stalowe lub drewniane kratownice typu bowstring truss).",
      "Jeśli po przyjeździe ogień przedostaje się już przez dach i ponad 30–40% hali jest objęte pożarem, a brakuje potwierdzenia o żywych osobach w bezpośrednim zasięgu, taktyka defensywna z działek wodnych (Master Streams) i drabiny mechanicznej jest jedynym bezpiecznym wyborem.",
      "W Cypress Flats kluczowe jest też zabezpieczenie pobliskich magazynów oraz monitorowanie kierunku wiatru i toksycznego dymu nad autostradą.",
    ],
    purpose:
      "Przećwiczenie eskalacji alarmu (2nd Alarm), organizacji rozbudowanego systemu ICS z grupami wodnymi (Water Supply Group), oceny stabilności konstrukcji dachu oraz koordynacji działek wodnych (Ladder Pipe / Deck Gun).",
    whenToUse: [
      "Duże wydarzenia serwerowe i ćwiczenia dowódcze Station 18 w dzielnicach przemysłowych (Cypress Flats, La Mesa, Elysian Island).",
      "Gdy istnieje konieczność długotrwałego zasilania wodnego i wyznaczenia strefy zawalenia (Collapse Zone).",
    ],
    equipment: [
      { name: "Ladder 18 — działko wodno-pianowe na drabinie (Master Stream)", note: "Wydajność 500–1000 GPM" },
      { name: "Działko pokładowe (Deck Gun) / przenośny monitor Blitzfire", note: "Stałe schładzanie bez ryzyka dla strażaków" },
      { name: "Kilkaset metrów węży LDH (4\"–5\") i rozdzielacze", note: "Podpięcie do 2–3 niezależnych hydrantów" },
      { name: "Sorbent, rękawy ograniczające i kontakt do EPA/HazMat", note: "Kontrola spływu skażonej wody gaśniczej" },
      { name: "Tablica dowodzenia ICS (Command Board) + kamizelki funkcyjne", note: "IC, Safety Officer, Water Supply" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar hali magazynowej",
      nodes: [
        { id: "w1", label: "Przyjazd — słup dymu, ogłoszenie 2nd Alarm", type: "start", detail: "Wyznaczyć Staging Area dla kolejnych zastępów.", yesTo: "w2" },
        { id: "w2", label: "Czy ogień objął dach / widoczne ugięcie ścian?", type: "decision", yesTo: "w3", noTo: "w4" },
        { id: "w3", label: "Tryb DEFENSIVE ONLY + Collapse Zone (1.5× H)", type: "warning", detail: "Zakaz wejścia! Ustawić wozy poza strefą upadku muru.", yesTo: "w5" },
        { id: "w4", label: "Sprawdzenie manifestu / ryzyko osób w środku", type: "process", detail: "Bezpieczny rekonesans przy wyjściu i szybka ocena ryzyka.", yesTo: "w2" },
        { id: "w5", label: "Budowa Water Supply z 2–3 hydrantów", type: "process", detail: "Wyznaczyć dedykowany Water Supply Group.", yesTo: "w6" },
        { id: "w6", label: "Ostrzał z Ladder Pipe + osłona sąsiednich hal", type: "process", detail: "Zastosować prądy zwarte dużej wydajności.", yesTo: "w7" },
        { id: "w7", label: "Czy sąsiednie hale i dym zagrażają miastu?", type: "decision", yesTo: "w8", noTo: "w9" },
        { id: "w8", label: "Alert dymowy (Shelter-in-Place) + HazMat monitoring", type: "warning", detail: "LSPD/Dispatch ogłasza zamknięcie okien po stronie zawietrznej.", yesTo: "w9" },
        { id: "w9", label: "Dogaszanie zewnętrzne i wyznaczenie Fire Watch", type: "end", detail: "Inspekcja konstrukcji przed wpuszczeniem śledczych." },
      ],
    },
    steps: [
      {
        title: "1. Ogłoszenie 2nd Alarm i strefa zgrupowania",
        desc: "Widząc gęsty czarny dym na kilometr przed Popular Street, dowódca od razu prosi o drugi alarm (dodatkowe Engine, Ladder, Battalion, Tanker i Safety Officer) oraz wyznacza Staging Area w przecznicy nawietrznej.",
        checklist: [
          "Nie wpuszczać kolejnych wozów bezpośrednio pod ścianę magazynu.",
          "Wyznaczyć stanowisko Command Post z dobrą widocznością na front i bok hali.",
        ],
      },
      {
        title: "2. Wyznaczenie Collapse Zone i ocena manifestu",
        desc: "Dowódca rozmawia z nocnym stróżem — brak pracowników, ale w rogu hali składowane są palety z chemikaliami gospodarczymi i tworzywem sztucznym. Obwód 1.5× wysokości ścian zostaje zamknięty jako Collapse Zone.",
        checklist: [
          "Potwierdzić sygnał ewakuacyjny (3 długie sygnały klaksonu) na wypadek natychmiastowego wycofania.",
          "Sprawdzić karty NFPA 704 na drzwiach rozładunkowych (np. żółty 2 / czerwony 3).",
        ],
      },
      {
        title: "3. Zaopatrzenie wodne (Water Supply)",
        desc: "Jeden z wozów odpowiada wyłącznie za dostawę wody — podłączając się do hydrantu z innej magistrali, tworząc „relay pumping”, aby ciśnienie przy działku Ladder 18 nie spadło.",
        checklist: [
          "Ułożyć mostki przejazdowe lub poprosić LSPD o zablokowanie przejazdu po wężach.",
          "Monitorować wydajność pomp i ewentualne kawitacje.",
        ],
      },
      {
        title: "4. Atak defensywny i ochrona sąsiednich obiektów",
        desc: "Ladder 18 rozstawia się poza strefą upadku ściany i podaje potężny strumień na otwarty dach. Dwie linie ręczne zabezpieczają sąsiednią chłodnię i kontenery morskie po stronie zawietrznej.",
        checklist: [
          "Regularny PAR (Personnel Accountability Report) co 15–20 minut.",
          "Utworzenie strefy Rehab (woda, elektrolity, cień, pomiar ciśnienia) dla zmęczonych rot.",
        ],
      },
      {
        title: "5. Kontrola spływu wody i wygaszenie",
        desc: "Po kilku godzinach (w RP: po serii rzetelnie odegranych faz) słup ognia opada. Strażacy kontrolują kratki ściekowe, budując tamy z sorbentów przed spływem skażonej piany do kanału LS River.",
        checklist: [
          "Wezwać inspektora budowlanego przed zbliżeniem się do pękniętej ściany.",
          "Zostawić Fire Watch na wypadek ponownego rozniecenia palet w głębi zwaliska.",
        ],
      },
    ],
    table: {
      caption: "Struktura ICS — Pożar magazynu Cypress Flats",
      headers: ["Funkcja ICS", "Zasób", "Zadanie kluczowe"],
      rows: [
        ["Incident Commander (IC)", "Battalion 18", "Całość taktyki, PAR, komunikacja z miastem/Dispatch"],
        ["Safety Officer", "Oficer zmiany / Rescue Capt", "Monitoring pęknięć ścian, linii energetycznych i zmęczenia"],
        ["Water Supply Group", "Engine 19 / Water Tender", "Hydranty, Relay Pumping, utrzymanie ciśnienia"],
        ["Suppression Group A/C", "Engine 18 + Ladder 18", "Master Stream, chłodzenie ekspozycji chłodni"],
        ["HazMat / Air Monitoring", "Squad 18 / HazMat Unit", "Pomiar jakości powietrza po stronie zawietrznej, tamy sorbentowe"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zagrożenia krytyczne w magazynach przemysłowych",
      items: [
        "Nagłe zawalenie dachu kratownicowego (nawet bez wcześniejszego ostrzeżenia) oraz wyrzucenie murów na zewnątrz.",
        "Toksyczna chmura dymu z palących się tworzyw sztucznych — konieczność pełnego SCBA także w pobliżu działek.",
        "Nieznane materiały niebezpieczne ukryte za paletami bez pełnego manifestu.",
        "Skażenie cieków wodnych przez odpływ dużej objętości wody gaśniczej.",
      ],
    },
    rpExample: {
      title: "Cypress Flats — „Czarny słup nad Popular Street”",
      dispatch:
        "Commercial Structure Fire — Upgrade to 2nd Alarm, 8820 Popular Street, Cypress Flats. Płonie duży magazyn logistyczny z paletami tworzyw sztucznych. Gęsty dym widoczny z centrum miasta. Zgłoszony brak osób w środku.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 en route, heavy black column visible from two miles out. Requesting immediate 2nd Alarm and Law Enforcement for perimeter.”",
        "Battalion 18: „All units, Popular Command established. Structural integrity compromised — flames through 50% of roof. We are DEFENSIVE ONLY. Establish Collapse Zone 1.5 times wall height.”",
        "Ladder 18: „Command from Ladder 18, aerial positioned outside Collapse Zone, requesting steady 700 GPM relay from Engine 19.”",
        "Squad 18: „Command from HazMat/Safety, downwind air sample near freeway shows elevated particulates. Advising Dispatch issue shelter-in-place advisory for two blocks East.”",
      ],
      narrative: [
        "LSPD zamyka trzy przecznice wokół hali, blokując przejazd ciężarówek, które mogłyby najechać na grube węże LDH.",
        "W pewnym momencie fragment metalowej ściany od strony C odchyla się z głośnym trzaskiem — Safety Officer natychmiast nakazuje przesunięcie załóg linii osłonowej o 15 metrów dalej.",
        "Na miejscu działa punkt Rehab z wodą i ławkami, gdzie ratownicy rotują się po każdej butli powietrza.",
      ],
      rpNote:
        "W FiveM RP takie zdarzenia najlepiej działają jako akcja wieloetapowa z udziałem kilku zastępów i policji — nie ma potrzeby sztucznie wchodzić do płonącej hali tylko „żeby coś robić”, skoro decyzja defensywna jest tu najwyższym kunsztem taktycznym.",
    },
    commonMistakes: [
      "Próba wejścia wewnętrznego do wielkoprzestrzennej hali z płonącym dachem.",
      "Parkowanie drogiej drabiny lub wozu gaśniczego w strefie potencjalnego zawalenia muru.",
      "Podłączenie wszystkich wozów do jednej słabej sieci hydrantowej (spadek ciśnienia).",
      "Brak ogłoszenia PAR i strefy Rehab przy długotrwałym pożarze.",
      "Zignorowanie spływu wody gaśniczej z chemikaliami do kanalizacji deszczowej.",
    ],
    relatedIds: ["cat15-wyciek-substancji-chemicznej", "cat15-katastrofa-budowlana", "cat15-pozar-stacji-benzynowej"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "nfpa_1500", "niosh_fire", "nfpa_704", "safd_rp"],
    scenarioMeta: {
      incidentType: "Rozległy pożar hali magazynowej (2nd Alarm)",
      priority: "Krytyczny",
      units: ["Engine 18", "Engine 19", "Ladder 18", "Water Tender 18", "Squad 18 / HazMat", "Rescue 18", "Battalion 18"],
      hazards: [
        "Zawalenie dachu kratownicowego i ścian zewnętrznych",
        "Ekstremalne zadymienie toksycznymi związkami tworzyw",
        "Nieznane materiały chemiczne / aerozole wewnątrz",
        "Utrata ciśnienia w sieci hydrantowej",
        "Skażenie odpływu wody do kanału LS River",
      ],
      commandStructure: "Rozbudowany ICS (Popular Command, Safety Officer, Water Supply Group, Suppression Group, HazMat/Air)",
      agencies: ["SAFD", "EMS (Rehab & gotowość)", "LSPD/SAHP (zamknięcie ulic, dym na trasie)", "Służby ochrony środowiska / inspektor budowlany"],
      completionCriteria: [
        "Ogień zredukowany do bezpiecznego poziomu bez rozprzestrzeniania na sąsiednie obiekty.",
        "Wyznaczona strefa zawalenia zabezpieczona taśmą, odłączone media.",
        "Zatrzymany spływ skażonej wody sorbentami.",
        "Przeprowadzone końcowe PAR i ustanowiona warta pogorzeliskowa (Fire Watch).",
      ],
    },
  },

  // =========================================================================
  // 15.5 — POŻAR RESTAURACJI
  // =========================================================================
  {
    id: "cat15-pozar-restauracji",
    categoryId: "cat-15",
    code: "15.5",
    title: "Pożar restauracji — kuchnia komercyjna (Commercial Kitchen Fire)",
    shortTitle: "Pożar restauracji",
    badge: "Scenariusz RP • Priorytet • Klasa K",
    standardType: "hybrid",
    trainingRequired: "Gaszenie pożarów tłuszczów (klasa K) i systemów okapowych",
    tags: ["pożar restauracji", "kuchnia", "klasa k", "ansul", "okap", "tłuszcz", "vespucci", "plenum", "strip mall"],
    summary:
      "Pożar frytownicy i kanału wentylacyjnego w zatłoczonej restauracji na Vespucci Boulevard podczas wieczornego szczytu. Scenariusz ćwiczy zakaz lania wody na gorący olej (klasa K), obsługę systemu Ansul, ewakuację 25 gości oraz kontrolę ukrytego kanału na dachu.",
    photoId: "fire_smoke_column",
    basicInfo: [
      "Pożary kuchni komercyjnych (klasa K — tłuszcze i oleje roślinne/zwierzęce) wyglądają niegroźnie, dopóki ktoś nie wleje do frytownicy kubka wody — dochodzi wtedy do natychmiastowego wyrzutu płonącej kuli ognia (boil-over).",
      "Kanały okapowe w restauracjach zbierają warstwy tłuszczu i potrafią przenieść płomień na dach lub do przestrzeni sufitu podwieszanego (plenum) łączącej kolejne lokale w ciągu handlowym (strip mall).",
      "Poza gaszeniem ważne jest spokojne wyprowadzenie klientów, odcięcie głównego zaworu gazu kuchennego oraz sprawdzenie sąsiedniego lokalu (pralni) pod kątem dymu i wysokiej temperatury.",
    ],
    purpose:
      "Utrwalenie procedury dla pożarów klasy K i obiektów gastronomicznych: dobór właściwego środka gaśniczego, wyłączenie gazu, sprawdzenie kanału dachowego oraz zabezpieczenie sąsiednich lokali w zabudowie szeregowej.",
    whenToUse: [
      "W trakcie interwencji w barach, pizzeriach, burgerowniach i restauracjach (Del Perro, Vespucci, Vinewood).",
      "Gdy system stałego gaszenia (np. Ansul) zadziałał częściowo lub ogień przedostał się do wyciągu dachowego.",
    ],
    equipment: [
      { name: "Gaśnica klasy K (środek mokry chemiczny / zmydlający)", note: "Jedyny właściwy środek ręczny na frytownicę" },
      { name: "System stały kuchni (wyzwalacz ręczny Ansul) + odcięcie gazu", note: "Sprawdzić czy zawór odciął dopływ" },
      { name: "Linia gaśnicza 1.75\" w pogotowiu (nie na olej!)", note: "Do gaszenia kanału, sufitu i dachu po odcięciu tłuszczu" },
      { name: "Kamera termowizyjna (TIC) i drabina dachowa", note: "Obowiązkowa kontrola wentylatora wyciągowego na dachu" },
      { name: "Wentylator PPA i detektor CO", note: "Oddymienie sali konsumpcyjnej po ugaszeniu" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar restauracji (Klasa K)",
      nodes: [
        { id: "r1", label: "Przyjazd — ewakuacja 25 gości i personelu", type: "start", detail: "Przeliczyć pracowników (kuchnia + zaplecze).", yesTo: "r2" },
        { id: "r2", label: "Czy system Ansul i zawór gazu zadziałały?", type: "decision", yesTo: "r4", noTo: "r3" },
        { id: "r3", label: "Wyłączyć gaz + uruchomić gaśnicę klasy K", type: "warning", detail: "ZAKAZ lania wody bezpośrednio na rozgrzaną frytownicę!", yesTo: "r4" },
        { id: "r4", label: "Sprawdzenie kanału okapu i sufitu TIC", type: "process", detail: "Szukać ukrytego żaru w pionie wyciągu.", yesTo: "r5" },
        { id: "r5", label: "Zespół Ladder na dach — inspekcja wyciągu", type: "process", detail: "Otworzyć pokrywę wentylatora dachowego i schłodzić.", yesTo: "r6" },
        { id: "r6", label: "Czy dym/żar dotarł do sąsiedniego lokalu?", type: "decision", yesTo: "r7", noTo: "r8" },
        { id: "r7", label: "Wejście do sąsiedniej pralni i kontrola stropu", type: "warning", detail: "Weryfikacja ciągłości ściany przeciwpożarowej.", yesTo: "r8" },
        { id: "r8", label: "Oddymianie, dokumentacja i Sanepid (Health Dept)", type: "end", detail: "Zakaz ponownego gotowania do serwisu Ansul i inspekcji." },
      ],
    },
    steps: [
      {
        title: "1. Ewakuacja gości i ustalenie punktu gazu",
        desc: "Kucharze w panice wybiegają bocznym wyjściem — jeden ma powierzchowne oparzenie przedramienia. Dowódca kieruje gości z ogródka na drugą stronę ulicy i natychmiast każe zlokalizować zewnętrzny zawór gazu za budynkiem.",
        checklist: [
          "Przekazać poparzonego kucharza do Rescue 18.",
          "Potwierdzić u managera, że na zapleczu i w toalecie nikt nie został.",
        ],
      },
      {
        title: "2. Tłumienie ogniska w kuchni (klasa K)",
        desc: "Rota z SCBA sprawdza stan frytownicy — system Ansul rozlał środek tylko na połowę stanowisk. Używając gaśnicy klasy K z odległości 2–3 metrów, strażak pokrywa powierzchnię oleju miękką mgiełką, wywołując zmydlenie i odcięcie tlenu.",
        checklist: [
          "Wyłączyć zasilanie elektryczne frytownicy.",
          "Upewnić się, że nikt nie używa prądownicy wodnej do płonącego oleju.",
        ],
      },
      {
        title: "3. Kontrola kanału wyciągowego na dachu",
        desc: "W tym samym czasie Ladder 18 wchodzi na płaski dach ciągu handlowego, odcina pasek lub zasilanie wyciągu i otwiera obudowę wentylatora. W kanale tli się gruby osad tłuszczu.",
        checklist: [
          "Trzymać linię wodną na dachu w gotowości do schłodzenia blachy i palącego się dachu papowego.",
          "Koordynować działania góra–dół przez radio (unikać wrzucania żaru na załogę w kuchni).",
        ],
      },
      {
        title: "4. Inspekcja lokalu sąsiedniego (pralnia)",
        desc: "Ponieważ sufit podwieszany często nie ma szczelnej przegrody ogniowej, druga para sprawdza kamerą termowizyjną ścianę wspólną w sąsiedniej pralni chemicznej (dodatkowe ryzyko rozpuszczalników).",
        checklist: [
          "Zmierzyć poziom CO w obu lokalach.",
          "Podjąć decyzję o ewentualnej krótkotrwałej ewakuacji sąsiadów.",
        ],
      },
      {
        title: "5. Oddymienie i zamknięcie lokalu",
        desc: "Po pełnym wychłodzeniu frytownicy (nie ruszać gorącego oleju!) uruchamia się wentylator PPA. Manager otrzymuje wyraźną informację, że restauracja nie może zostać ponownie otwarta przed przeglądem systemu ppoż. i inspekcją sanitarną.",
        checklist: [
          "Pozostawić główny zawór gazu zamknięty i oznakowany.",
          "Zanotować dane managera i firmy serwisującej okap.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia specyficzne — kuchnia gastronomiczna",
      items: [
        "Wyrzut wrzącego oleju (boil-over) po użyciu wody lub gaśnicy pod zbyt wysokim ciśnieniem.",
        "Pożary wtórne w ukrytym kanale okapowym (nawet po zgaszeniu palników na dole).",
        "Wysoka śliskość podłogi (mieszanina tłuszczu, piany i środka klasy K).",
        "Zagrożenie przeniesieniem ognia nad sufitem podwieszanym w zabudowie szeregowej (strip mall).",
      ],
    },
    rpExample: {
      title: "Vespucci Boulevard — „Ogień w okapie podczas kolacji”",
      dispatch:
        "Commercial Fire — Restaurant, 2088 Vespucci Boulevard (Bistro). Pożar frytownicy, system gaśniczy uruchomił się częściowo, dym w kanale wentylacyjnym i sali. Trwa ewakuacja ok. 25 gości.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, Vespucci Bistro. Light smoke pushing from rooftop exhaust vent, patrons evacuating to boardwalk. Assuming Vespucci Command.”",
        "Vespucci Command: „Engine 18 interior crew: Class K extinguisher only on fryer, verify gas shutoff. Ladder 18: take the roof, check exhaust hood and plenum.”",
        "Ladder 18: „Command from Roof, heavy grease glow inside duct housing. Cooling exterior metal and shutting down fan disconnect.”",
        "Engine 18: „Command, fryer fully smothered, zero flare-up. Neighboring laundromat checked with TIC — clear, light smoke odor only.”",
      ],
      narrative: [
        "Manager próbuje wrócić na salę po kasetkę z gotówką i zostaje stanowczo zatrzymany przez LSPD i strażaka przy drzwiach.",
        "Na dachu załoga Ladder 18 chłodzi nagrzaną obudowę komina, nie dopuszczając do zapalenia smołowanej izolacji dachu.",
        "Po akcji Rescue 18 chłodzi powierzchowne oparzenie ręki kucharza, a inspektor ppoż. nakłada tymczasowy zakaz pracy kuchni.",
      ],
      rpNote:
        "To świetny scenariusz dla odgrywania dialogów cywilnych — zniecierpliwieni goście, kucharz próbujący ratować sprzęt i właściciel martwiący się o koszty. Zwróć uwagę na właściwe użycie środka klasy K w `/me`.",
    },
    commonMistakes: [
      "Gaszenie płonącej frytownicy wodą (natychmiastowa kula ognia i poparzenie roty).",
      "Zakończenie akcji zaraz po zniknięciu płomienia na kuchence bez sprawdzenia kanału na dachu.",
      "Niezakrycie/nieodłączenie głównego zaworu gazu kuchennego.",
      "Zignorowanie ryzyka rozprzestrzenienia ognia w wspólnym suficie ciągu handlowego.",
      "Pozwolenie właścicielowi na wznowienie gotowania jeszcze tego samego wieczoru.",
    ],
    relatedIds: ["cat15-pozar-domu", "cat15-wyciek-gazu", "cat15-pozar-magazynu"],
    sourceIds: ["usfa", "nfpa_1710", "nfpa_1500", "osha_fire", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar restauracji / kuchni komercyjnej (Klasa K)",
      priority: "Priorytet",
      units: ["Engine 18", "Ladder 18", "Rescue 18", "Battalion 18 (opcjonalnie)"],
      hazards: [
        "Wyrzut płonącego oleju przy użyciu wody (Class K boil-over)",
        "Ukryty pożar tłuszczu w pionowym kanale wentylacyjnym",
        "Przeniesienie ognia stropem podwieszanym do sąsiedniej pralni",
        "Śliska podłoga i gorące powierzchnie stalowe",
        "Rozproszony tłum gości restauracji przy ruchliwej ulicy",
      ],
      commandStructure: "Single Command (Vespucci Command — podział na Interior Kitchen i Roof Division)",
      agencies: ["SAFD", "EMS", "LSPD (kordon dla gości)", "Serwis gazu / nadzór sanitarny (post-incident)"],
      completionCriteria: [
        "Ogień w frytownicy i przewodzie dachowym całkowicie wygaszony i schłodzony.",
        "Potwierdzony brak żaru w ścianie wspólnej i lokalu sąsiednim (TIC).",
        "Główny zawór gazu zakręcony, sala oddymiona.",
        "Manager poinformowany o wymogu serwisu Ansul i inspekcji przed otwarciem.",
      ],
    },
  },
  // =========================================================================
  // 15.6 — POŻAR SAMOCHODU OSOBOWEGO
  // =========================================================================
  {
    id: "cat15-pozar-samochodu",
    categoryId: "cat-15",
    code: "15.6",
    title: "Pożar samochodu osobowego (Passenger Vehicle Fire)",
    shortTitle: "Pożar samochodu",
    badge: "Scenariusz RP • Standard • Pojazdowy",
    standardType: "hybrid",
    trainingRequired: "Taktyka pożarów pojazdów i bezpieczeństwo drogowe (TIM)",
    tags: ["pożar samochodu", "auto", "la mesa", "zjazd", "ev", "hybryda", "siłowniki", "kliny", "kąt 45"],
    summary:
      "Pożar komory silnika samochodu osobowego na pochyłym zjeździe z autostrady w dzielnicy La Mesa. Scenariusz ćwiczy ustawienie wozu pod osłoną (blocking), podejście pod kątem 45° z wiatrem, klinowanie kół na spadku oraz ochronę przed wybuchającymi siłownikami zderzaka i poduszkami powietrznymi.",
    photoId: "car_fire",
    basicInfo: [
      "Choć pożary aut osobowych bywają traktowane jako „rutynowe”, to statystyki USFA i NIOSH wskazują na częste obrażenia wynikające z potrąceniem przez ruch drogowy oraz z niekontrolowanego podejścia pod kątem 0° (wprost na wystrzelające tłoki siłowników zderzaka i pokrywy bagażnika).",
      "Na pochylonym zjeździe w La Mesa dochodzą dwa zagrożenia: zjazd pojazdu po przepaleniu linki hamulca ręcznego oraz spływ płonącej benzyny wzdłuż krawężnika.",
      "Nowoczesne auta mogą też być hybrydami lub pojazdami EV — jeśli na nadwoziu lub desce widoczne są oznaczenia HV/EV i słychać syczenie z podłogi, należy schładzać pakiet baterii znaczną ilością wody i zachować zwiększony dystans.",
    ],
    purpose:
      "Przećwiczenie bezpiecznego podejścia do płonącego pojazdu na drodze o nachyleniu, blokowania pasa ruchu wozem gaśniczym, skutecznego otwarcia maski i chłodzenia układu paliwowego.",
    whenToUse: [
      "Przy zgłoszeniach dymu spod maski lub płonącego wraku na poboczu, parkingu czy zjeździe.",
      "Jako szybka, edukacyjna interwencja dla nowych rekrutów Station 18.",
    ],
    equipment: [
      { name: "Pełne PPE strukturalne + SCBA (toksyczne tworzywa, opony, tapicerka)", note: "Nigdy bez ochrony dróg oddechowych" },
      { name: "Kamizelka odblaskowa pod/na kurtce zgodnie z zasadą pracy na drodze (TIM)", note: "Kiedy nie trwa bezpośredni atak płomieni" },
      { name: "Linia gaśnicza 1.75\" (minimum 100 GPM) + opcjonalny dodatek piany", note: "Tłumienie par paliwa" },
      { name: "Kliny pod koła (wheel chocks) i Halligan / łom do maski", note: "Stabilizacja na pochyleniu i otwarcie zatrzasku" },
      { name: "Kamera termowizyjna (TIC) i pachołki ostrzegawcze", note: "Weryfikacja temperatury podwozia/zbiornika" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar auta osobowego",
      nodes: [
        { id: "c1", label: "Zjazd i ustawienie wozu pod skosem (blocking)", type: "start", detail: "15–30 m przed autem, światła awaryjne/kierunkowe.", yesTo: "c2" },
        { id: "c2", label: "Wywiad z kierowcą: wszyscy wyszli? EV/LPG?", type: "decision", yesTo: "c3", noTo: "c4" },
        { id: "c3", label: "Sprawdzenie paliwa/EV — dostosowanie dystansu", type: "process", detail: "Hybryda/EV = dużo wody na podłogę, LPG = osłona i chłodzenie.", yesTo: "c5" },
        { id: "c4", label: "Natychmiastowe sprawdzenie kabiny pod osłoną wody", type: "warning", detail: "Szybkie rozpoznanie i ewakuacja uwięzionej osoby.", yesTo: "c5" },
        { id: "c5", label: "Podejście pod kątem 45° z wiatrem + kliny", type: "process", detail: "Unikać linii przód/tył (tłoki zderzaka, magnez).", yesTo: "c6" },
        { id: "c6", label: "Gaszenie komory silnika, wnętrza i wycieku", type: "process", detail: "W razie potrzeby otwarcie maski Halliganem.", yesTo: "c7" },
        { id: "c7", label: "Kontrola TIC podwozia i ponowne ryzyko zapłonu", type: "decision", yesTo: "c8", noTo: "c6" },
        { id: "c8", label: "Sorbent na plamę i przekazanie laweta/LSPD", type: "end", detail: "Oczyszczenie pasa ruchu i odjazd." },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczne ustawienie i osłona pasa",
        desc: "Engine 18 ustawia się po skosie 20–30° przed płonącym autem na zjeździe Olympic Freeway, tworząc fizyczną tarczę przed nadjeżdżającymi samochodami. Zostają rozstawione pachołki.",
        checklist: [
          "Podać w radiu numer pasa i kierunek zjazdu dla LSPD/SAHP.",
          "Założyć SCBA przed podejściem do gęstego dymu z tapicerki i opon.",
        ],
      },
      {
        title: "2. Wywiad z kierowcą i klinowanie",
        desc: "Roztrzęsiona kobieta stoi 25 metrów za barierą — potwierdza, że była sama i że auto ma silnik benzynowy. Ze względu na spadek drogi jeden strażak blokuje tylne koło klinem od strony bezpiecznej.",
        checklist: [
          "Zapytaj o instalację LPG, CNG lub baterię hybrydową (EV).",
          "Upewnij się, czy palące się paliwo nie spływa w stronę wozu gaśniczego.",
        ],
      },
      {
        title: "3. Natarcie pod kątem 45°",
        desc: "Zawsze ustawiaj prądownicę ukośnie do błotnika — nigdy dokładnie przed zderzakiem ani za klapą bagażnika. Najpierw gasi się płomień wylewający się spod spodu i komory silnika, a potem wnętrze.",
        checklist: [
          "Zastosować krótkie pulsy wody na koło/oponę (uważać na parowanie i iskry magnezu).",
          "Nie lać wody wprost na element ze stopu magnezu (gwałtowne iskry) — użyć obfitego chłodzenia z dystansu.",
        ],
      },
      {
        title: "4. Otwarcie maski i odłączenie akumulatora",
        desc: "Po zbiciu głównego płomienia Halliganem odblokowuje się zamek maski od boku. Dokładnie dogasza się wiązki przewodów, podszybie i zbiorniczek płynu. Odłącza się klemę ujemną akumulatora, jeśli jest dostępna.",
        checklist: [
          "Sprawdzić kamerą TIC zbiornik paliwa pod tylnym siedzeniem.",
          "W razie ryzyka ponownego rozniecenia pokryć plamę paliwa pianą lub sorbentem.",
        ],
      },
      {
        title: "5. Zamknięcie działań i pomoc drogowa",
        desc: "LSPD sporządza notatkę, kierowca otrzymuje sprawdzenie pod kątem podtrucia dymem od strażaka/EMS, a wrak czeka na lawetę. Zjazd pozostaje zablokowany do uprzątnięcia szkła i sorbentu.",
        checklist: [
          "Potwierdzić na radiu brak ponownego zadymienia przed złożeniem węży.",
          "Poinformować lawetę, jeśli w aucie był akumulator HV (konieczne monitorowanie na placu).",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia przy pożarze samochodu osobowego",
      items: [
        "Wystrzelenie gazowych siłowników zderzaków, klapy bagażnika i pirotechniki poduszek powietrznych.",
        "Stoczenie się auta na pochyleniu po przepaleniu linek hamulca postojowego.",
        "Ekstremalnie toksyczny dym z palących się tworzyw sztucznych, opon i pianek foteli.",
        "Ryzyko potrącenia przez kierowców gapiących się na płomienie na sąsiednim pasie.",
      ],
    },
    rpExample: {
      title: "Zjazd z Olympic Freeway — „Ogień spod maski na skarpie”",
      dispatch:
        "Vehicle Fire, Olympic Freeway eastbound off-ramp at La Mesa. Kierowca zgłasza płomienie wydobywające się spod maski sedana. Ruch na zjeździe spowolniony, dym ogranicza widoczność.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, blocking eastbound off-ramp. Fully involved engine compartment on a four-door sedan, driver out and clear. Requesting LSPD for ramp closure.”",
        "Engine 18 Officer: „Nozzle team, attack from 45-degree upwind corner, watch the front bumper struts. Firefighter 2, chock the rear driver-side wheel — vehicle is on a slope.”",
        "Engine 18: „Command update: fire knocked down, hood popped with Halligan, checking fuel tank and undercarriage with TIC. No runoff into storm drain.”",
      ],
      narrative: [
        "W trakcie gaszenia przednia opona pęka z głośnym hukiem — obaj strażacy trzymają pozycję nisko przy błotniku, nie cofając się gwałtownie na sąsiedni czynny pas ruchu.",
        "Po wychłodzeniu silnika kierowca wzywa lawetę, a strażacy zasypują niewielką plamę oleju sorbentem.",
      ],
      rpNote:
        "Prosty scenariusz idealny do szybkiej interwencji solo-Engine (3–4 graczy). W RP zadbaj o detale: kąt 45°, klin pod koło, pełne SCBA mimo otwartej przestrzeni oraz blokowanie drogi dla bezpieczeństwa.",
    },
    commonMistakes: [
      "Podejście do pożaru auta bez założonego SCBA (wdychanie dymu z tworzyw).",
      "Stanie dokładnie przed zderzakiem lub za klapą bagażnika (groźba uderzenia siłownikiem).",
      "Brak zablokowania kół na pochyłej rampie zjazdowej.",
      "Zaparkowanie wozu gaśniczego za daleko od linii ruchu lub po niewłaściwej stronie (brak osłony).",
      "Wylanie wody z pompy prosto na spływające paliwo, co przenosi ogień w stronę rowu lub aut.",
    ],
    relatedIds: ["cat15-pozar-ciezarowki", "cat15-pozar-autobusu", "cat15-wypadek-na-autostradzie"],
    sourceIds: ["usfa_stats", "nfpa_1500", "nfpa_1971", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar samochodu osobowego na zjeździe z trasy",
      priority: "Standard",
      units: ["Engine 18", "LSPD / SAHP (blokada zjazdu)"],
      hazards: [
        "Ruch drogowy na sąsiednich pasach zjazdu",
        "Wystrzał siłowników maski/zderzaka i poduszek powietrznych",
        "Stoczenie się pojazdu na spadku",
        "Toksyczny dym z tapicerki i opon",
        "Spływ płonącego paliwa wzdłuż krawężnika",
      ],
      commandStructure: "Single Unit Command (dowódca Engine 18)",
      agencies: ["SAFD", "LSPD / SAHP", "Pomoc drogowa (laweta)"],
      completionCriteria: [
        "Ogień ugaszony w komorze silnika, kabinie i na nawierzchni.",
        "Potwierdzony brak wysokich temperatur w TIC (zbiornik paliwa / akumulator).",
        "Plama płynów zneutralizowana sorbentem.",
        "Wrak przekazany LSPD / lawecie, zjazd bezpieczny.",
      ],
    },
  },

  // =========================================================================
  // 15.7 — POŻAR CIĘŻARÓWKI Z ŁADUNKIEM
  // =========================================================================
  {
    id: "cat15-pozar-ciezarowki",
    categoryId: "cat-15",
    code: "15.7",
    title: "Pożar ciężarówki z ładunkiem (Commercial Truck / Semi Fire)",
    shortTitle: "Pożar ciężarówki",
    badge: "Scenariusz RP • Priorytet • Ciężki transport",
    standardType: "hybrid",
    trainingRequired: "Gaszenie pojazdów ciężkich, manifesty DOT i ochrona pobocza WUI",
    tags: ["pożar ciężarówki", "tir", "chumash", "great ocean highway", "diesel", "opony", "manifest", "brusfire"],
    summary:
      "Pożar ciągnika siodłowego z naczepą skrzyniową na Great Ocean Highway przy Chumash, z pękniętym zbiornikiem oleju napędowego i zagrożeniem przeniesienia ognia na suchą roślinność nadmorskiej skarpy.",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Pożar zestawu ciężarowego to znacznie większe obciążenie ogniowe niż osobówka: dwa zbiorniki po kilkaset litrów oleju napędowego, 18 potężnych opon grożących eksplozją oraz zamknięta naczepa wypełniona często nieznanym towarem.",
      "Pierwszą czynnością przed podejściem bliżej jest zawsze ustalenie ładunku (list przewozowy / bill of lading) oraz wykluczenie tablic ostrzegawczych HazMat (DOT placard).",
      "Na Great Ocean Highway silny wiatr od oceanu błyskawicznie przenosi iskry w suchy chaparral nad brzegiem drogi — konieczna jest jednoczesna obrona pobocza (brush line) oraz całkowite zamknięcie odcinka przez SAHP.",
    ],
    purpose:
      "Przećwiczenie rozpoznania ładunku (manifest / placards), radzenia sobie z dużym pożarem oleju napędowego i opon na trasie bez hydrantów (potrzeba Water Tender), oraz równoległego tłumienia pożaru traw na skarpie.",
    whenToUse: [
      "Przy pożarach zestawów ciężarowych na autostradach poza ścisłym centrum (Chumash, Paleto, Senora Freeway).",
      "Gdy ładunek wymaga sprawdzenia papierów przewozowych i wykluczenia materiałów niebezpiecznych.",
    ],
    equipment: [
      { name: "Linia pianowa 1.75\"/2.5\" (piana klasy B)", note: "Tłumienie rozlanego oleju napędowego" },
      { name: "Water Tender 18 (cysterna dowozu wody)", note: "Brak sieci hydrantów przy klifach Chumash" },
      { name: "Lornetka + przewodnik DOT ERG", note: "Weryfikacja ewentualnych tablic HazMat z dystansu" },
      { name: "Szpadle / tłumice i linia leśna 1\" na pobocze", note: "Szybkie zduszenie ognia na skarpie" },
      { name: "Rękawy sorbentowe (hazmat booms)", note: "Zabezpieczenie odpływu paliwa w stronę oceanu" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar zestawu ciężarowego",
      nodes: [
        { id: "t1", label: "Zatrzymanie 50–100 m nawietrznie + lornetka", type: "start", detail: "Sprawdzić naczepę pod kątem tablic DOT / HazMat.", yesTo: "t2" },
        { id: "t2", label: "Czy na naczepie są tablice HazMat?", type: "decision", yesTo: "t3", noTo: "t4" },
        { id: "t3", label: "STOP — izolacja wg ERG i wezwanie HazMat", type: "warning", detail: "Wycofać się, nie podawać wody w ciemno.", yesTo: "t9" },
        { id: "t4", label: "Rozmowa z kierowcą — weryfikacja manifestu", type: "process", detail: "Potwierdzone meble i AGD, brak substancji toksycznych.", yesTo: "t5" },
        { id: "t5", label: "Wezwanie Water Tender + SAHP (zamknięcie drogi)", type: "process", detail: "Brak hydrantów, dym blokuje widoczność.", yesTo: "t6" },
        { id: "t6", label: "Piana na diesel + chłodzenie kół/naczepy", type: "process", detail: "Stać poza osią wybuchu opon (split-rim/kord).", yesTo: "t7" },
        { id: "t7", label: "Czy ogień przeskoczył na suchą trawę skarpy?", type: "decision", yesTo: "t8", noTo: "t9" },
        { id: "t8", label: "Dodatkowa linia 1\" na skarpę i kontrola wiatru", type: "warning", detail: "Nie dopuścić do pożaru zarośli Chumash.", yesTo: "t9" },
        { id: "t9", label: "Zabezpieczenie wycieku + ciężki holownik", type: "end", detail: "Przekazanie SAHP i inspekcji drogowej." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie z lornetką i zatrzymanie ruchu",
        desc: "Engine 18 zatrzymuje się nawietrznie w odległości ok. 50 metrów. Dowódca przez lornetkę sprawdza tył i boki naczepy — brak tablic HazMat. Kierowca biegnie od strony kabiny z dokumentem przewozowym w ręku.",
        checklist: [
          "Wykryć, czy w chłodni/naczepie nie ma niezgłoszonych aerozoli lub akumulatorów.",
          "Natychmiast poprosić SAHP o pełne zamknięcie Great Ocean Highway w obu kierunkach.",
        ],
      },
      {
        title: "2. Zapewnienie wody i ochrona skarpy",
        desc: "Na odcinku przy Chumash brak hydrantów. Engine 18 zgłasza zapotrzebowanie na Water Tender 18 (i opcjonalnie Brush 18). Część strumienia od razu skierowana jest na palącą się trawę za barierą ochronną.",
        checklist: [
          "Oszczędzać wodę ze zbiornika własnego do przyjazdu cysterny.",
          "Ustawić obserwatora na skarpie (kontrola iskier od wiatru).",
        ],
      },
      {
        title: "3. Tłumienie zbiorników paliwa i ochrona przed wybuchem opon",
        desc: "Z bezpiecznego kąta za przednią osią lub poza linią boczną kół strażacy podają pianę klasy B na rozlany olej napędowy wokół ciągnika, stopniowo ograniczając ogień przenoszący się na naczepę.",
        checklist: [
          "Trzymać się z dala od boków płonących opon — ciśnienie w kołach ciężarówki potrafi zranić z kilkunastu metrów.",
          "Nie wchodzić do spalonej naczepy na niestabilną, nadpaloną podłogę.",
        ],
      },
      {
        title: "4. Otwarcie naczepy i dogaszenie ładunku",
        desc: "Dopiero po stłumieniu ognia na zewnątrz i ocenie ryzyka ostrożnie otwiera się tylne drzwi naczepy z boku (osłona za skrzydłem drzwi), sprawdzając obecność żaru w kartonach z meblami.",
        checklist: [
          "Uważać na wypadające podczas otwierania drzwi spalone palety.",
          "Przerzucić nadpalony towar na pobocze wyłącznie po pełnym wygaszeniu.",
        ],
      },
      {
        title: "5. Kontrola ekologiczna i przekazanie",
        desc: "Rękawy chłonne zatrzymują mieszaninę piany i oleju napędowego przed spływem do rowu odwadniającego przy plaży. Scenę przejmuje SAHP i specjalistyczny holownik ciężarowy.",
        checklist: [
          "Zanotować numer rejestracyjny ciągnika, naczepy i firmę przewozową.",
          "Poinformować służby utrzymania dróg (Caltrans) o uszkodzeniu asfaltu.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia ciężarówki w pożarze",
      items: [
        "Gwałtowna eksplozja rozgrzanych opon ciężarowych (ciśnienie ~7–8 bar, odłamki gumy i obręczy).",
        "Potencjalnie nieoznaczony lub niezgodny z manifestem ładunek niebezpieczny.",
        "Duży wyciek oleju napędowego (śliska jezdnia, skażenie środowiska, rozprzestrzenianie pożaru).",
        "Rozwój wtórnego pożaru zarośli przez nadmorski wiatr.",
      ],
    },
    rpExample: {
      title: "Great Ocean Highway — „Płonąca naczepa pod Chumash”",
      dispatch:
        "Commercial Vehicle Fire, Great Ocean Highway northbound, milepost 21 near Chumash. Ciągnik siodłowy z naczepą objęty ogniem, wyciek paliwa na jezdnię, silny czarny dym i ogień łapiący pobocze.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene 150 feet upwind. Fully involved tractor, fire creeping onto dry trailer box and brush embankment. Requesting Water Tender 18, Brush 18, and full highway closure from SAHP.”",
        "Engine 18 Officer: „Driver confirmed cargo is boxed household furniture, no placards, no HazMat. Stay clear of tire blow-out zone — deploy Class B foam line on diesel spill first.”",
        "Brush 18: „Command from Brush 18, flanking the embankment spot fire — holding it under a quarter acre.”",
        "Water Tender 18: „Command, Tender 18 establishing nurse-tanker relay to Engine 18.”",
      ],
      narrative: [
        "Gdy jedna z tylnych opon naczepy wybucha z hukiem przypominającym strzał, dowódca koryguje ustawienie roty bardziej za kabinę wozu.",
        "SAHP kieruje korek samochodów na objazd, a strażacy obkładają studzienkę rękawem sorbentowym, aby diesel nie spłynął w stronę plaży.",
      ],
      rpNote:
        "W FiveM RP ten scenariusz znakomicie łączy elementy trzech kategorii: pożarów pojazdów, podstaw HazMat (manifest/placards!) oraz Wildland (iskry na poboczu).",
    },
    commonMistakes: [
      "Podjechanie od razu na zderzak płonącej ciężarówki bez sprawdzenia tablic HazMat.",
      "Praca na linii bocznej palących się opon (ryzyko obrażeń od wybuchu).",
      "Zużycie całej wody z pierwszego Engine w 2 minuty bez wczesnego wezwania Water Tender.",
      "Zlekceważenie iskier lecących na suchą trawę wzdłuż Great Ocean Highway.",
      "Otwarcie tylnych drzwi naczepy stojąc dokładnie naprzeciw otworu (wyrzut gorących gazów i spadający ładunek).",
    ],
    relatedIds: ["cat15-pozar-samochodu", "cat15-wypadek-ciezarowki", "cat15-pozar-trawy"],
    sourceIds: ["usfa_stats", "dot_erg", "nfpa_1500", "calfire", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar zestawu ciężarowego na drodze pozamiejskiej",
      priority: "Priorytet",
      units: ["Engine 18", "Water Tender 18", "Brush 18", "Rescue 18 (gotowość)", "SAHP"],
      hazards: [
        "Eksplozja dużych opon ciężarowych pod wysokim ciśnieniem",
        "Potencjalne nieujawnione materiały niebezpieczne w ładunku",
        "Rozległy wyciek oleju napędowego i skażenie pobocza",
        "Brak hydrantów (konieczność dowozu wody)",
        "Przeniesienie ognia na suchą roślinność nadmorskiej skarpy",
      ],
      commandStructure: "Unified Command (SAFD + SAHP — podział na Fire Attack, Brush Line i Traffic Control)",
      agencies: ["SAFD", "SAHP (zamknięcie drogi)", "Zarząd dróg / służby środowiskowe", "Ciężki holownik"],
      completionCriteria: [
        "Ciągnik i ładunek całkowicie ugaszone, brak ponownego zapłonu.",
        "Pożar zarośli na skarpie zduszony i przelany wodą.",
        "Wyciek paliwa odizolowany sorbentami.",
        "Wrak przekazany SAHP / holownikowi, droga oceniona pod kątem przejezdności.",
      ],
    },
  },

  // =========================================================================
  // 15.8 — POŻAR AUTOBUSU MIEJSKIEGO
  // =========================================================================
  {
    id: "cat15-pozar-autobusu",
    categoryId: "cat-15",
    code: "15.8",
    title: "Pożar autobusu miejskiego CNG (Transit Bus Fire)",
    shortTitle: "Pożar autobusu",
    badge: "Scenariusz RP • Priorytet • Gaz CNG / Pasażerowie",
    standardType: "hybrid",
    trainingRequired: "Pożary pojazdów na paliwa alternatywne (CNG) i szybki triage",
    tags: ["pożar autobusu", "cng", "pillbox hill", "mission row", "pasażerowie", "prd", "zawór", "ewakuacja"],
    summary:
      "Pożar tylnej komory silnika autobusu miejskiego zasilanego sprężonym gazem ziemnym (CNG) przy przystanku w Pillbox Hill. Zdarzenie wymaga błyskawicznej ewakuacji 18 pasażerów, rozpoznania zbiorników dachowych i zachowania 100-metrowej strefy bezpieczeństwa z uwagi na zawory termiczne (PRD).",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Autobusy miejskie w realiach Kalifornii / Los Santos bardzo często wykorzystują sprężony gaz ziemny (CNG) magazynowany w zbiornikach na dachu. Podczas pożaru otwierają się bezpieczniki termiczne (PRD — Pressure Relief Device), wypuszczając potężny, głośny pionowy lub skośny strumień płomienia (jet flame).",
      "Najważniejszym priorytetem jest upewnienie się, że wszyscy pasażerowie — w tym osoby starsze i o ograniczonej mobilności — bezpiecznie opuścili pojazd i oddalili się co najmniej 100 metrów.",
      "W odróżnieniu od paliw ciekłych, pożaru gazu ulatniającego się z zaworu PRD nie wolno gasić, dopóki zbiornik nie zostanie odizolowany lub wypalony, ponieważ niekontrolowana chmura metanu może wybuchnąć w pobliżu budynków.",
    ],
    purpose:
      "Nauczenie taktyki przy pożarze pojazdu CNG w gęstej zabudowie miejskiej: ochrona ewakuujących się pasażerów, respektowanie strefy wyrzutu płomienia z dachu oraz właściwe chłodzenie konstrukcji.",
    whenToUse: [
      "W centrum Los Santos przy zgłoszeniach dymu/ognia w autobusie miejskim lub autokarze turystycznym.",
      "Podczas ćwiczeń Station 18 z alternatywnych źródeł napędu i koordynacji z dyspozytorem komunikacji miejskiej.",
    ],
    equipment: [
      { name: "Linia gaśnicza 1.75\"/2.5\" lub działko przenośne", note: "Chłodzenie sąsiednich elewacji i zbiorników — bez gaszenia palącego się PRD" },
      { name: "Pachołki i taśma zagrożenia", note: "Odcięcie pieszych na 100 m w gęstym centrum" },
      { name: "Zestaw tlenowy i plecaki EMS (Rescue 18 + wsparcie)", note: "Ocena podtrucia dymem u pasażerów" },
      { name: "Detektor wielogazowy (LEL)", note: "Sprawdzenie czy gaz nie gromadzi się pod wiatami/budynkami" },
      { name: "Lornetka", note: "Ocena stanu niebieskiej naklejki CNG na dachu i tyle pojazdu" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar autobusu CNG",
      nodes: [
        { id: "b1", label: "Przyjazd — rozpoznanie oznaczeń CNG i wiatru", type: "start", detail: "Sprawdzić tył i dach (butle CNG / elektryk?).", yesTo: "b2" },
        { id: "b2", label: "Czy wszyscy pasażerowie wysiedli z autobusu?", type: "decision", yesTo: "b4", noTo: "b3" },
        { id: "b3", label: "Szybka ewakuacja + osłona wodna przy drzwiach", type: "warning", detail: "Priorytet: dwie osoby z ograniczoną mobilnością.", yesTo: "b4" },
        { id: "b4", label: "Wyznaczenie strefy 100 m + LSPD czyści chodniki", type: "process", detail: "Odsunąć ludzi od przeszkleń okolicznych biurowców.", yesTo: "b5" },
        { id: "b5", label: "Czy działa zawór PRD (głośny syk / pochodnia)?", type: "decision", yesTo: "b6", noTo: "b7" },
        { id: "b6", label: "NIE gasić strumienia gazu — chłodzić sąsiedztwo", type: "warning", detail: "Pozwolić gazowi wypalić się kontrolowanie w górę.", yesTo: "b8" },
        { id: "b7", label: "Gaszenie komory silnika i chłodzenie dachu", type: "process", detail: "Weryfikować temperaturę zbiorników TIC.", yesTo: "b8" },
        { id: "b8", label: "Przegląd medyczny pasażerów i przekazanie technikom", type: "end", detail: "Kontrola LEL pod wiatami i w budynkach." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie i ochrona przystanku",
        desc: "Engine 18 zatrzymuje się nawietrznie, 50 metrów od płonącego tyłu autobusu. Dowódca zauważa niebieski romb „CNG” na tylnej szybie i od razu nakazuje wycofanie tłumu z okolicznej wiaty przystankowej.",
        checklist: [
          "Przeliczyć pasażerów razem z kierowcą autobusu (18 osób).",
          "Wysłać strażaka i patrol LSPD, aby odsunęli gapiów nagrywających smartfonami na 100 m.",
        ],
      },
      {
        title: "2. Pomoc pasażerom z ograniczeniami",
        desc: "Starszy mężczyzna o lasce oraz kobieta kaszląca dymem zostają przeprowadzeni za róg przecznicy do bezpiecznej strefy przy Rescue 18.",
        checklist: [
          "Przeprowadzić szybkie badanie pod kątem oparzeń dróg oddechowych i paniki.",
          "Nie pozwalać pasażerom wracać po torby czy rowery na przedni bagażnik.",
        ],
      },
      {
        title: "3. Reakcja na wyrzut gazu (PRD)",
        desc: "Gdy płomienie z silnika nagrzewają osłonę dachową, rozlega się głośny ryk przypominający silnik odrzutowy i pionowy jęzor ognia na 4 metry — zadziałał zawór PRD. Dowódca wstrzymuje bezpośrednie gaszenie płomienia gazowego.",
        checklist: [
          "Skierować strumień wody na chłodzenie wiaty, latarni i elewacji pobliskich sklepów.",
          "Zakręcić ręczny zawór odcinający tylko wtedy, gdy jest bezpiecznie dostępny i nie obejmuje go ogień (w praktyce zwykle czeka się na wypalenie).",
        ],
      },
      {
        title: "4. Monitorowanie gazu po wygaśnięciu pochodni",
        desc: "Kiedy płomień z dachu cichnie, strażacy dogaszają resztki tworzyw i sprawdzają detektorem LEL okoliczne wejścia do metra/biurowców oraz studzienki.",
        checklist: [
          "Sprawdzić kamerą TIC czy wszystkie butle dachowe osiągnęły bezpieczną temperaturę.",
          "Wezwać serwis techniczny przewoźnika (Transit Maintenance).",
        ],
      },
      {
        title: "5. Raport i transport zastępczy",
        desc: "Po opanowaniu sytuacji pasażerowie bez objawów mogą zostać odebrani przez autobus zastępczy. Dwójka z lekkimi dolegliwościami oddechowymi przechodzi pełny przegląd EMS.",
        checklist: [
          "Zabezpieczyć nagrania z monitoringu miejskiego dla śledztwa przyczyny.",
          "Potwierdzić czystość powietrza przed przywróceniem ruchu pieszych.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Zasady bezpieczeństwa przy pojazdach CNG",
      items: [
        "Nie gasić płomienia wychodzącego z zaworu termicznego PRD — grozi powstaniem wybuchowej chmury metanu!",
        "Unikać strefy bezpośredniej nad i przed bokami dachu, gdzie może uderzyć strumień płomienia.",
        "Nie dopuszczać pieszych w pobliże szklanych witryn sklepowych (fala uderzeniowa / odłamki).",
        "W przypadku braku pewności, czy to CNG czy autobus elektryczny, traktować z najwyższą ostrożnością i dużym dystansem.",
      ],
    },
    rpExample: {
      title: "Power Street, Pillbox Hill — „Rycząca pochodnia na dachu autobusu”",
      dispatch:
        "Transit Bus Fire, Power Street at Vespucci Blvd, Pillbox Hill. Autobus linii miejskiej CNG — ogień w tylnej komorze silnika, pasażerowie uciekają na chodnik. Prośba o LSPD do ewakuacji przechodniów.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, Power Street. CNG transit bus with active rear engine fire. Driver reports 18 passengers evacuated, two complaining of smoke inhalation. Establishing 100-meter exclusion zone.”",
        "Power Command: „All units — rooftop PRD just activated, loud vertical jet flame! Hold position behind Engine 18, do NOT extinguish the gas plume. Protect storefront exposures only.”",
        "Rescue 18: „Command from Rescue 18, screening 18 passengers on safe corner. One elderly male with wheezing getting O2, others clear so far.”",
        "LSPD Adam-12: „Command, sidewalks cleared north and south of Power Street, transit supervisor en route with replacement bus.”",
      ],
      narrative: [
        "Dźwięk wyrzucanego pod ciśnieniem gazu sprawia, że przechodnie chowają się do sklepów — strażak i policjant szybko kierują ich z dala od przeszkleń.",
        "Po kilku minutach słup płomienia słabnie i gaśnie. Ekipa ostrożnie podchodzi z kamerą termowizyjną i detektorem LEL, zanim wpuści technika miejskiego.",
      ],
      rpNote:
        "Niesamowicie charakterystyczny scenariusz RP: zamiast po prostu gasić płomień, uczysz zespół dyscypliny kontrolowanego wypalenia gazu CNG i zarządzania 18 spanikowanymi pasażerami.",
    },
    commonMistakes: [
      "Próba zagaszenia wodą pionowego strumienia gazu z zaworu bezpieczeństwa PRD.",
      "Brak wyznaczenia szerokiej strefy buforowej dla gapiów w centrum miasta.",
      "Zapomnienie o sprawdzeniu, czy w tylnej części autobusu nie zostały osoby o ograniczonej mobilności.",
      "Ignorowanie niebieskich oznaczeń CNG na szybie/karoserii pojazdu.",
      "Nieskonsultowanie się z dyspozytorem przewoźnika w celu organizacji autobusu zastępczego i techników.",
    ],
    relatedIds: ["cat15-pozar-ciezarowki", "cat15-wyciek-gazu", "cat15-mci"],
    sourceIds: ["dot_erg", "usfa_stats", "nfpa_1500", "lafd", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar autobusu miejskiego CNG z ewakuacją pasażerów",
      priority: "Priorytet",
      units: ["Engine 18", "Engine 19", "Rescue 18", "Battalion 18 (opcjonalnie)", "LSPD"],
      hazards: [
        "Głośny i gorący strumień płomienia z zaworu PRD (CNG)",
        "Ryzyko wybuchowej chmury gazu przy nieprawidłowym gaszeniu",
        "18 ewakuowanych pasażerów i tłum pieszych w Pillbox Hill",
        "Przeszklone witryny okolicznych biurowców i sklepów",
        "Możliwość obecności osób starszych lub z dusznością",
      ],
      commandStructure: "Single Command (Power Command — koordynacja z EMS i nadzorem komunikacji miejskiej)",
      agencies: ["SAFD", "EMS", "LSPD (ewakuacja chodników)", "Zarząd komunikacji miejskiej (serwis CNG)"],
      completionCriteria: [
        "Wszyscy pasażerowie sprawdzeni przez EMS, bezpiecznie odesłani lub przewiezieni.",
        "Zbiorniki CNG wypalone lub wystudzone, brak gazu w pomiarze LEL.",
        "Pożar silnika całkowicie ugaszony.",
        "Wrak przekazany technikowi przewoźnika i LSPD.",
      ],
    },
  },

  // =========================================================================
  // 15.9 — POŻAR LASU (WILDLAND)
  // =========================================================================
  {
    id: "cat15-pozar-lasu",
    categoryId: "cat-15",
    code: "15.9",
    title: "Pożar lasu w warunkach Santa Ana (Wildland Fire)",
    shortTitle: "Pożar lasu",
    badge: "Scenariusz RP • Krytyczny • Wildland / LCES",
    standardType: "hybrid",
    trainingRequired: "Podstawy pożarów leśnych (NWCG S-130 / LCES / CAL FIRE)",
    tags: ["pożar lasu", "wildland", "chiliad", "paleto forest", "lces", "santa ana", "cal fire", "progressive hoselay", "spot fire"],
    summary:
      "Dynamiczny pożar lasu i zarośli na zboczach Mount Chiliad podczas gorącego, suchego wiatru (wilgotność 12%, porywy 45 mph). Scenariusz ćwiczy bezwzględne wdrożenie systemu LCES, budowę progresywnej linii gaśniczej (progressive hoselay), reagowanie na zarzewia wtórne (spot fires) oraz współpracę lotnictwa gaśniczego.",
    photoId: "wildfire_california",
    basicInfo: [
      "Południowa Kalifornia — będąca pierwowzorem San Andreas — słynie z pożarów napędzanych wiatrem Santa Ana/Diablo. Ogień rozprzestrzenia się wtedy błyskawicznie pod górę (efekt preheating) oraz przerzuca żarzące się iskry setki metrów przed głównym frontem (spotting).",
      "Żadna akcja leśna nie może się rozpocząć bez wdrożenia systemu LCES (Lookouts — obserwatorzy, Communications — łączność, Escape Routes — drogi ucieczki, Safety Zones — strefy bezpieczeństwa bez paliwa roślinnego).",
      "W tym scenariuszu kluczową rolę odgrywa koordynacja jednostek naziemnych (Brush Engine, Hand Crew), leśniczych (SASPR) oraz wsparcia z powietrza (Air Squad — zrzuty wody/retardantu).",
    ],
    purpose:
      "Przećwiczenie zasad bezpieczeństwa w terenie leśnym (LCES, 10 Standard Firefighting Orders), walki z pożarem flankowym w trudnym terenie górskim oraz współdziałania ziemia–powietrze.",
    whenToUse: [
      "Podczas dużych akcji eventowych w Paleto Forest, Mount Chiliad lub Raton Canyon.",
      "Gdy silny wiatr i niska wilgotność stwarzają zagrożenie dla szlaków turystycznych lub wieży obserwacyjnej.",
    ],
    equipment: [
      { name: "Środki ochrony Wildland (lżejszy kombinezon żółty Nomex, gogle, bandana)", note: "Nie stosować ciężkiego bunkra strukturalnego w górach!" },
      { name: "Fire Shelter (schron ogniowy) przy pasie każdego strażaka", note: "Ostateczny środek ratunku" },
      { name: "Węże leśne 1\"/1.5\" (Progressive Hoselay) i plecaki wodne", note: "Rozbudowa wzdłuż flanki pożaru" },
      { name: "Narzędzia ręczne: Pulaski, McLeod, łopata (hand tools)", note: "Kopanie pasa mineralnego (fireline)" },
      { name: "Kieszonkowy zestaw meteo (wiatr, RH) i przewodnik IRPG (LCES)", note: "Bieżące monitorowanie zachowania ognia" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar lasu (Wildland / LCES)",
      nodes: [
        { id: "l1", label: "Przyjazd do punktu zbiórki (Paleto Sawmill)", type: "start", detail: "Ocena pogody, wiatru i widoczności dymu.", yesTo: "l2" },
        { id: "l2", label: "Ustanowienie LCES i Unified Command (SASPR)", type: "process", detail: "Wyznaczyć obserwatora (Lookout) i drogę ucieczki.", yesTo: "l3" },
        { id: "l3", label: "Czy ogień biegnie szybko pod górę w gęstym lesie?", type: "decision", yesTo: "l4", noTo: "l5" },
        { id: "l4", label: "ZAKAZ ataku od czoła! Atak pośredni / z powietrza", type: "warning", detail: "Zamknąć szlaki, wezwać Air Squad, chronić flanki.", yesTo: "l6" },
        { id: "l5", label: "Anchor Point + natarcie na flanki (Progressive Hoselay)", type: "process", detail: "Zaczynać zawsze od bezpiecznego, wypalonego miejsca.", yesTo: "l6" },
        { id: "l6", label: "Czy pojawiły się spot fires za linią?", type: "decision", yesTo: "l7", noTo: "l8" },
        { id: "l7", label: "Przerzut szybkiej drużyny lub zrzutu wody", type: "warning", detail: "Wykluczyć okrążenie załóg (Watch Out #13/14).", yesTo: "l6" },
        { id: "l8", label: "Mop-up (chłodna linia) i patrol pożarowy", type: "end", detail: "Dogaszanie pni i korzeni, kontrola na zimną rękę." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie z bezpiecznego punktu i LCES",
        desc: "Dowódca zatrzymuje konwój przy tartaku w Paleto Bay. Określa kierunek wiatru (północno-wschodni 45 mph), wyznacza obserwatora na skalnej półce z lornetką i upewnia się, że wszyscy znają dwie drogi ucieczki do żwirowiska (Safety Zone).",
        checklist: [
          "Przełączyć wszystkich na wspólny kanał taktyczny lasu (Command / Air-to-Ground).",
          "Poprosić SASPR o natychmiastowe zamknięcie szlaków turystycznych na Mount Chiliad.",
        ],
      },
      {
        title: "2. Wybór punktu kotwiczenia (Anchor Point)",
        desc: "Nigdy nie atakuje się czoła pędzącego pożaru na stoku. Zespół wybiera skaliste wyrobisko drogi jako Anchor Point i zaczyna budować progresywną linię węży 1.5\" w górę lewej flanki.",
        checklist: [
          "Odkręcać rozdzielacze co kilka odcinków, by móc gasić w głąb pasa i tłumić ponowne zapłony.",
          "Dbać o stałe nawodnienie i rotację zmęczonych drużyn.",
        ],
      },
      {
        title: "3. Współpraca ze śmigłowcem (Air Drop)",
        desc: "Gdy ogień przyspiesza w kierunku wieży obserwacyjnej, IC prosi Air Squad o zrzut wody/retardantu tuż przed czołem. Wszystkie jednostki naziemne muszą wycofać się z linii zrzutu na rozkaz obserwatora lotniczego!",
        checklist: [
          "Potwierdzić czystą strefę pod śmigłowcem przed zielonym światłem na zrzut.",
          "Natychmiast wejść po zrzucie i dokończyć linię mineralną narzędziami ręcznymi (Pulaski).",
        ],
      },
      {
        title: "4. Reakcja na zarzewia wtórne (Spot Fires)",
        desc: "Lookout melduje dym 200 m za plecami drużyny — iskra przeskoczyła drogę. Natychmiast oddelegowana zostaje szybka dwójka z Brush 18, zanim zarzewie urośnie do drugiego frontu.",
        checklist: [
          "Monitorować, czy wiatr nie zmienia gwałtownie kierunku (shift).",
        ],
      },
      {
        title: "5. Dogaszanie głębokie (Mop-Up)",
        desc: "Po zamknięciu obwodu pasem mineralnym strażacy wykonują żmudny „cold trailing” — sprawdzają dłonią bez rękawicy (z wyczuciem!) czy gleba i korzenie wewnątrz pasa nie tli się pod popiołem.",
        checklist: [
          "Pozostawić nocny patrol obserwacyjny w razie powrotu wiatru.",
          "Sporządzić raport obszaru spalonego (akry) i przyczyny dla SASPR.",
        ],
      },
    ],
    table: {
      caption: "System bezpieczeństwa LCES — Mount Chiliad",
      headers: ["Litera", "Znaczenie", "Realizacja w scenariuszu"],
      rows: [
        ["L", "Lookouts (Obserwatorzy)", "Strażak na punkcie widokowym obserwujący czoło ognia i spot fires"],
        ["C", "Communications (Łączność)", "Kanał taktyczny ziemia–ziemia oraz wydzielony kanał Air-to-Ground"],
        ["E", "Escape Routes (Drogi ucieczki)", "Oznakowana droga leśna w dół do Paleto Sawmill"],
        ["S", "Safety Zones (Strefy bezp.)", "Rozległy kamienisty plac bez roślinności (dystans od ognia 4× wysokość płomienia)"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasady przetrwania na pożarze lasu (NWCG)",
      items: [
        "Nigdy nie stawać bezpośrednio nad czołem pożaru na stromym stoku ani w kominach/wąwozach (chimneys).",
        "Nie nosić ciężkich kurtek strukturalnych — grozi błyskawiczny udar cieplny.",
        "Zmiana kierunku wiatru potrafi w sekundy odciąć drogę ucieczki — słuchaj obserwatora bez dyskusji!",
        "W strefie zrzutu wody ze śmigłowca spadająca masa wody potrafi złamać gałęzie i powalić strażaka.",
      ],
    },
    rpExample: {
      title: "Paleto Forest — „Iskry nad szlakiem na Mount Chiliad”",
      dispatch:
        "Brush/Wildland Fire — Escalate to Full Wildland Response, Mount Chiliad lower ridge near Paleto Forest. Gęsty dym, silny wiatr 45 mph, wilgotność 12%. Zagrożone szlaki turystyczne i punkt widokowy.",
      radio: [
        "Battalion 18: „All units on Tac-2, Chiliad Command established at Paleto Sawmill Staging. Unified Command with SASPR Ranger 4. LCES mandatory before stepping onto the slope.”",
        "Lookout 1: „Command, Lookout reports active spotting 200 meters east of dirt road near timberline. Wind shifting slightly south.”",
        "Air Squad 1: „Chiliad Command, Air 1 overhead, 300-gallon bucket ready. Clear ground crews from ridge line Alpha for water drop.”",
        "Brush 18: „Command, crews clear of drop zone! Drop confirmed on target — moving in to tie mineral line.”",
      ],
      narrative: [
        "Turyści wyprowadzani przez leśniczych SASPR znikają w kierunku bezpiecznego parkingu, podczas gdy żółte kurtki Wildland rozciągają cienki wąż 1.5\" po skraju stoku.",
        "Po celnym zrzucie z powietrza ekipa z narzędziami Pulaski odcina suchą ściółkę aż do gołej ziemi, a następnie dokładnie schładza tlące się pniaki.",
      ],
      rpNote:
        "W realiach RP pożar lasu to wspaniała okazja do połączenia SAFD, SASPR i pilota śmigłowca. Największym błędem jest bieganie samemu po płomieniach w kurtce miejskiej bez wyznaczenia LCES i obserwatora.",
    },
    commonMistakes: [
      "Walka w ciężkim sprzęcie strukturalnym (PPE miejskie) na długim podejściu w górach.",
      "Próba ataku frontalnego na biegnący pod górę pożar przy wietrze 45 mph.",
      "Rozpoczęcie prac bez wyznaczenia obserwatora (Lookout) i strefy bezpieczeństwa.",
      "Pozostanie w strefie zrzutu helikoptera podczas podejścia maszyny.",
      "Zostawienie tlących się pniaków i korzeni bez dogaszenia (mop-up) — gwarantowany powrót ognia.",
    ],
    relatedIds: ["cat15-pozar-trawy", "cat15-poszukiwania-zaginionej-osoby", "cat15-pozar-ciezarowki"],
    sourceIds: ["calfire", "nwcg_lces", "fema_nims", "lacofd", "safd_rp"],
    scenarioMeta: {
      incidentType: "Duży pożar lasu i zarośli (Wildland)",
      priority: "Krytyczny",
      units: ["Brush 18", "Brush 19", "Water Tender 18", "Air Squad 1 (śmigłowiec)", "Battalion 18", "SASPR"],
      hazards: [
        "Ekstremalny wiatr (45 mph) i niska wilgotność (12%)",
        "Błyskawiczny bieg ognia pod górę i w wąwozach",
        "Zarzewia wtórne (spotting) za plecami ratowników",
        "Spadające spalone drzewa (widowmakers) i kamienie",
        "Udar cieplny i wyczerpanie fizyczne załóg",
      ],
      commandStructure: "Unified Command (SAFD Battalion 18 + SASPR Ranger Lead, Air Ops Branch)",
      agencies: ["SAFD", "SASPR (ewakuacja szlaków, znajomość terenu)", "LSSD (blokada dojazdu)", "Air Support"],
      completionCriteria: [
        "Zamknięty obwód pożaru pasem mineralnym bez aktywnego czoła.",
        "Ugaszone i sprawdzone wszystkie spot fires.",
        "Wykonany mop-up na obrzeżach linii i wyznaczony patrol obserwacyjny.",
        "Turyści potwierdzeni jako bezpieczni poza zamkniętym obszarem.",
      ],
    },
  },

  // =========================================================================
  // 15.10 — POŻAR TRAWY I NIEUŻYTKÓW (WUI EDGE)
  // =========================================================================
  {
    id: "cat15-pozar-trawy",
    categoryId: "cat-15",
    code: "15.10",
    title: "Pożar trawy na styku z zabudową (Grass Fire / WUI Protection)",
    shortTitle: "Pożar trawy",
    badge: "Scenariusz RP • Standard • WUI / Pump-and-Roll",
    standardType: "hybrid",
    trainingRequired: "Taktyka obrony zabudowań na granicy las-miasto (WUI Triage)",
    tags: ["pożar trawy", "harmony", "grapeseed", "route 68", "wui", "pump and roll", "stodoła", "mop up"],
    summary:
      "Pożar suchych traw przy Route 68 niedaleko Harmony, wywołany iskrą z kosiarki i pędzący w stronę drewnianej stodoły oraz przyczep mieszkalnych (WUI). Ćwiczy szybki mobilny atak (pump-and-roll), triage budynków (obronić vs ominąć) oraz dokładny mop-up.",
    photoId: "wui_structure_protection",
    basicInfo: [
      "Pożary trawy wydają się błahe, ale w suchy wietrzny dzień w Blaine County ogień w lekkiej roślinności (1-hour fuels) porusza się szybciej niż biegnący człowiek.",
      "Gdy linia ognia zbliża się do farm, stodół i przyczep w strefie WUI (Wildland-Urban Interface), załoga musi szybko ocenić, które budynki da się bezpiecznie obronić (np. oczyszczone obejście, szeroki podjazd) i natychmiast odsunąć łatwopalne przedmioty (butle LPG, sterty drewna).",
      "Technika „pump-and-roll” z lekkiego wozu Brush 18 pozwala gasić front wzdłuż skraju pola podczas powolnej jazdy po nawietrznej/wypalonej stronie (in the black).",
    ],
    purpose:
      "Opanowanie mobilnego gaszenia traw, ochrony zagrożonych zabudowań gospodarczych (structure protection) oraz właściwego odsuwania źródeł paliwa wokół posesji.",
    whenToUse: [
      "Przy zgłoszeniach płonącego pobocza, pola lub żywopłotów w okolicach Harmony, Sandy Shores, Grapeseed.",
      "Jako typowy, szybki scenariusz terenowy dla załogi Brush 18.",
    ],
    equipment: [
      { name: "Wóz leśny Brush 18 (napęd 4×4, możliwość pump-and-roll)", note: "Poruszanie się po wyżarzonym czarnym pasie" },
      { name: "Linia ochronna 1.5\" do zwilżenia elewacji i drewnianego płotu", note: "Stworzenie wilgotnej bariery przed stodołą" },
      { name: "Łopaty, grabie McLeod i tłumice", note: "Odcięcie suchych źdźbeł przy przyczepie" },
      { name: "Pachołki i radio", note: "Ostrzeżenie kierowców jadących Route 68 w dymie" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar trawy przy zabudowaniach",
      nodes: [
        { id: "tr1", label: "Przyjazd i ocena kierunku wiatru + dymu na drodze", type: "start", detail: "Ocenić dystans ognia od stodoły/przyczep.", yesTo: "tr2" },
        { id: "tr2", label: "Czy budynki są zagrożone w ciągu 5 minut?", type: "decision", yesTo: "tr3", noTo: "tr5" },
        { id: "tr3", label: "PRIORYTET: Structure Protection (stodoła i LPG)", type: "warning", detail: "Usunąć suche liście spod ścian, chłodzić butle i dach.", yesTo: "tr4" },
        { id: "tr4", label: "Szybki wywiad: czy lokatorzy wyszli z przyczep?", type: "process", detail: "LSSD pomaga w ewakuacji zwierząt i ludzi.", yesTo: "tr5" },
        { id: "tr5", label: "Atak mobilny pump-and-roll od Anchor Point", type: "process", detail: "Jechać tylko w spalonym pasie („in the black”).", yesTo: "tr6" },
        { id: "tr6", label: "Czy linia ognia została zatrzymana przed płotem?", type: "decision", yesTo: "tr7", noTo: "tr3" },
        { id: "tr7", label: "Mop-up krawędzi i kontrola butli gospodarczych", type: "end", detail: "Wykluczyć iskry pod belkami i suchymi krzewami." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie zagrożeń WUI",
        desc: "Dowódca szybko lustruje pole: pół akra płonącego suchego zielska, wiatr 20 mph w stronę starej drewnianej stodoły i dwóch przyczep mieszkalnych z przydomowymi zbiornikami propanu.",
        checklist: [
          "Zgłosić LSSD ograniczenie widoczności przez dym na Route 68.",
          "Potwierdzić ewakuację mieszkańców z zagrożonych przyczep.",
        ],
      },
      {
        title: "2. Przygotowanie budynku (Structure Prep)",
        desc: "Zanim ogień dopadnie podwórko, druga para strażaków odsuwa palety i drewniane skrzynie spod ściany stodoły, zamyka drzwi/okna oraz schładza zewnętrzną stronę zbiornika propanu.",
        checklist: [
          "Zostawić włączoną linię osłonową przy bramie posesji.",
          "Wyznaczyć bezpieczną drogę odwrotu dla wozu (nie parkować tyłem w ślepym zagonie!).",
        ],
      },
      {
        title: "3. Mobilny atak flankowy (Pump-and-Roll)",
        desc: "Brush 18 wjeżdża z nawietrznej strony na wypalony teren i powoli podąża wzdłuż krawędzi płomienia, podczas gdy strażak na podeście (lub idąc obok wozu) tłumi ogień strumieniem mgłowym.",
        checklist: [
          "Nigdy nie stawiać wozu w wysokiej niespalonej trawie przed czołem ognia.",
          "Obserwować rowy, kamienie i druty ogrodzeniowe pod warstwą popiołu.",
        ],
      },
      {
        title: "4. Tłumienie resztek przy ogrodzeniu",
        desc: "Wzdłuż drewnianych słupków ogrodzenia używa się łopat i wody, aby wygasić głębokie tlenie się w korzeniach chwastów.",
        checklist: [
          "Sprawdzić spodnie krawędzie stodoły i podjazd przy przyczepach.",
        ],
      },
      {
        title: "5. Chłodna inspekcja i odjazd",
        desc: "Na koniec strażacy przechodzą całą obwodnicę spalonego pola, szukając dymiących krzaków i psich bud/szopek. Właściciel otrzymuje krótką poradę o zachowaniu strefy buforowej bez chwastów (defensible space).",
        checklist: [
          "Zebrać informację o przyczynie (np. iskra z kosiarki lub niedopałek).",
          "Potwierdzić przejrzystość Route 68.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapki pozornie małego pożaru traw",
      items: [
        "Gwałtowne przyśpieszenie ognia w lekkiej suchej trawie przy podmuchu wiatru.",
        "Utrata przyczepności lub ugrzęźnięcie wozu na miękkim polu w gęstym dymie.",
        "Ukryte studnie, drut kolczasty i zbiorniki LPG w wysokich chwastach za stodołą.",
        "Przerzut dymu na sąsiednią drogę Route 68 (ryzyko karambolu).",
      ],
    },
    rpExample: {
      title: "Route 68, Harmony — „Ogień z kosiarki przy stodole”",
      dispatch:
        "Grass Fire, Route 68 west of Harmony near Grapeseed turnoff. Pożar suchych zarośli ok. pół akra, szybko przesuwa się w stronę drewnianej stodoły i przyczep. Dym na pasach ruchu.",
      radio: [
        "Brush 18: „Dispatch, Brush 18 on scene. Half-acre grass fire running east at moderate speed toward a barn and two trailers. Requesting Engine 18 for structure protection and LSSD for highway smoke warning.”",
        "Engine 18: „Command, Engine 18 pulling into barn driveway, backing in for easy egress. Deploying defensive line between grass edge and propane tank.”",
        "Brush 18: „Working left flank pump-and-roll, anchor at dirt road. Forward progress stopped ten yards short of barn fence.”",
      ],
      narrative: [
        "Strażak z Engine 18 z pomocą farmera szybko odciąga dwie palety drewna od ściany stodoły i zakręca zawór przy przydomowym zbiorniku gazu.",
        "W międzyczasie Brush 18 przejeżdża wzdłuż czarnego pogorzeliska i dogasza ostatnie płomyki przy drutach kolczastych, po czym załogi przelewają korzenie krzewów.",
      ],
      rpNote:
        "Idealny przykład „everyday call” w Blaine County. Zwróć uwagę na bardzo realistyczne detale: parkowanie tyłem do posesji dla łatwej ucieczki (backed in for egress) i porządkowanie łatwopalnych śmieci wokół ściany.",
    },
    commonMistakes: [
      "Wjechanie wozem w niespaloną, wysoką trawę z wiatrem za plecami ognia.",
      "Zaparkowanie przodem w ślepym podwórku (brak szybkiego odwrotu przy zmianie wiatru).",
      "Skupienie się wyłącznie na polu i zignorowanie butli propanu przy przyczepie.",
      "Brak ostrzeżenia LSSD o gęstym dymie snującym się po Route 68.",
      "Zbyt szybki odjazd bez dogaszenia tlących się słupków płotu.",
    ],
    relatedIds: ["cat15-pozar-lasu", "cat15-pozar-garazu", "cat15-pozar-ciezarowki"],
    sourceIds: ["calfire", "nwcg_lces", "lacofd", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar trawy i nieużytków z ochroną zabudowań (WUI)",
      priority: "Standard",
      units: ["Brush 18", "Engine 18", "LSSD (ostrzeganie na Route 68 / ewakuacja)"],
      hazards: [
        "Szybkie rozprzestrzenianie w lekkiej roślinności przy wietrze",
        "Bliskość drewnianej stodoły, przyczep i butli LPG",
        "Zadymienie sąsiedniej drogi szybkiego ruchu Route 68",
        "Ukryte przeszkody w wysokiej trawie (drut kolczasty, rowy)",
      ],
      commandStructure: "Single Command (dowódca pierwszego przybyłego wozu; podział: Structure vs Flank)",
      agencies: ["SAFD", "LSSD", "Mieszkańcy / właściciel gospodarstwa"],
      completionCriteria: [
        "Zatrzymany rozwój frontu pożaru z bezpiecznym odstępem od budynków.",
        "Teren spalonego pasa sprawdzony pod kątem tlących się słupków i korzeni.",
        "Droga Route 68 wolna od gęstego dymu.",
        "Brak uszkodzeń przyczep i zbiorników LPG.",
      ],
    },
  },
  // =========================================================================
  // 15.11 — WYPADEK DWÓCH SAMOCHODÓW
  // =========================================================================
  {
    id: "cat15-wypadek-dwoch-samochodow",
    categoryId: "cat-15",
    code: "15.11",
    title: "Wypadek dwóch samochodów z uwięzieniem (Two-Vehicle Collision)",
    shortTitle: "Wypadek dwóch aut",
    badge: "Scenariusz RP • Priorytet • Ratownictwo techniczne",
    standardType: "hybrid",
    trainingRequired: "Stabilizacja pojazdów i obsługa narzędzi hydraulicznych (Extrication)",
    tags: ["wypadek", "dwa samochody", "rockford hills", "hydraulika", "door pop", "uwięziony", "słupek b", "airbag"],
    summary:
      "Boczne zderzenie (T-bone) dwóch aut na deszczowym skrzyżowaniu w Rockford Hills. Jeden kierowca opuścił pojazd o własnych siłach z bólem klatki piersiowej, a drugi jest zakleszczony przez wgnieciony słupek B i wymaga stabilizacji, zarządzania szkłem oraz otwarcia drzwi narzędziami hydraulicznymi.",
    photoId: "traffic_accident_extrication",
    basicInfo: [
      "Kolizje typu T-bone na skrzyżowaniach miejskich niosą ze sobą wysokie ryzyko urazów bocznych klatki piersiowej, miednicy i odcinka szyjnego kręgosłupa — szczególnie po stronie uderzenia.",
      "Zanim ratownicy użyją nożyc i rozpieraczy (Jaws of Life), muszą ustabilizować oba pojazdy (kliny schodkowe / step chocks), zabezpieczyć poduszki powietrzne (uwaga na niewybuchy!) oraz zneutralizować szkło i napięcie w instalacji.",
      "Równie ważna jest komunikacja z uwięzionym kierowcą — ktoś z zespołu EMS (Rescue 18) powinien wejść przez drzwi pasażera z kocem ochronnym i uspokajać pacjenta podczas głośnych prac hydraulicznych.",
    ],
    purpose:
      "Przećwiczenie standardowego ratownictwa technicznego w mieście: ocena sceny, stabilizacja, dostęp do pacjenta (patient access), kontrola szyb i poduszek powietrznych oraz bezpieczne usunięcie drzwi (door pop).",
    whenToUse: [
      "Przy zderzeniach miejskich z podejrzeniem zakleszczenia drzwi lub uszkodzenia kabiny.",
      "W trakcie ćwiczeń z pracy zespołowej: Engine/Squad (technika) + Rescue (medycyna) + LSPD (ruch).",
    ],
    equipment: [
      { name: "Zestaw narzędzi hydraulicznych (rozpieracz, nożyce, rozpieracz kolumnowy)", note: "Usunięcie zakleszczonych drzwi" },
      { name: "Kliny schodkowe (step chocks) i stabilizatory", note: "Unieruchomienie zawieszenia przed cięciem" },
      { name: "Narzędzie do zbijania szyb (center punch) + folia ochronna", note: "Ochrona pacjenta przed odłamkami szkła" },
      { name: "Zabezpieczenie poduszek (airbag cover) + rękawice do cięcia", note: "Ochrona przed niewypalonymi ładunkami" },
      { name: "Kołnierz ortopedyczny, deska ortopedyczna/KED, tlen", note: "Unieruchomienie i wyjęcie poszkodowanego" },
      { name: "Gaśnica/linia wodna w pogotowiu (1.75\" charged line)", note: "Ochrona przeciwpożarowa przy iskrach/wyciekach" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Wypadek dwóch samochodów (T-bone)",
      nodes: [
        { id: "v1", label: "Zabezpieczenie skrzyżowania + blocking", type: "start", detail: "Wyłączyć stacyjki, ocenić wycieki i liczbę osób.", yesTo: "v2" },
        { id: "v2", label: "Sprawdzenie stanu obu kierowców (Inner Circle)", type: "process", detail: "Kierowca A na chodniku; kierowca B uwięziony w środku.", yesTo: "v3" },
        { id: "v3", label: "Czy kierowca B jest stabilny czy wymaga szybkiej ewakuacji?", type: "decision", yesTo: "v4", noTo: "v5" },
        { id: "v4", label: "Pełna stabilizacja, szkło, kołnierz i precyzyjne cięcie", type: "process", detail: "Odkrycie wnętrza i kontrola niewypalonych poduszek.", yesTo: "v6" },
        { id: "v5", label: "Rapid Extrication (natychmiastowy dostęp i wyciągnięcie)", type: "warning", detail: "Przy zagrożeniu życia/pożarze priorytet to szybkie wysunięcie.", yesTo: "v6" },
        { id: "v6", label: "Usunięcie drzwi/słupka B + zabezpieczenie ostrych krawędzi", type: "process", detail: "Założyć miękkie osłony na przecięty metal.", yesTo: "v7" },
        { id: "v7", label: "Wyniesienie na nosze Rescue 18 + transport", type: "process", detail: "Przekazać obu pacjentów do odpowiedniej oceny.", yesTo: "v8" },
        { id: "v8", label: "Sorbent, dokumentacja LSPD i oczyszczenie pasa", type: "end", detail: "Usunięcie wraków przez lawetę." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie i zabezpieczenie śliskiego skrzyżowania",
        desc: "Pada deszcz — droga hamowania jest wydłużona. Engine 18 ustawia się przed wrakami, rozkładając pachołki i włączając żółte kierunkowe światła ostrzegawcze. Jeden strażak sprawdza oba auta pod kątem wycieku paliwa i dymu.",
        checklist: [
          "LSPD zamyka wlot od Boulevard Del Perro.",
          "Zostawić linię gaśniczą/gaśnicę proszkową gotową do użycia przy otwarciu masek.",
        ],
      },
      {
        title: "2. Stabilizacja i odłączenie zasilania",
        desc: "Kliny schodkowe wsuwa się pod progi uderzonego sedana, aby podczas cięcia karoseria nie uginała się na zawieszeniu. Strażak wyłącza stacyjki i odpina klemy ujemne akumulatorów (uwaga na opóźnienie rozbrojenia poduszek).",
        checklist: [
          "Obejrzeć słupki A, B i C w poszukiwaniu ukrytych naboi kurtyn bocznych (peel and peek!).",
          "Nie kłaść rąk ani narzędzi w strefie niewypalonej poduszki kierownicy.",
        ],
      },
      {
        title: "3. Ochrona poszkodowanego i dostęp medyczny",
        desc: "Ratownik EMS wchodzi przez niezablokowane drzwi pasażera, trzyma ręczną stabilizację głowy kierowcy (C-spine) i zakłada miękki koc ochronny na twarz i ramiona przed wybiciem bocznej szyby.",
        checklist: [
          "Zawsze ostrzec pacjenta słownie przed dźwiękiem pękającej szyby i pracą rozpieracza.",
          "Drugi ratownik zajmuje się kierowcą z drugiego auta na chodniku (ból klatki piersiowej od pasa/poduszki).",
        ],
      },
      {
        title: "4. Otwarcie drzwi (Door Pop) i osłona krawędzi",
        desc: "Zespół techniczny rozpiera szczelinę przy zamku, odcina zawiasy lub odchyla drzwi razem ze słupkiem, tworząc szeroką przestrzeń bez skręcania kręgosłupa pacjenta. Ostre blachy natychmiast okrywa się rękawami ochronnymi.",
        checklist: [
          "Wykonać kontrolowany wyciąg w osi długiej na nosze pod nadzorem Paramedic.",
          "Unikać nadmiernego hałasu i pośpiechu bez koordynacji komend („Cięcie!”, „Stop!”).",
        ],
      },
      {
        title: "5. Sprzątanie, sorbent i dokumentacja",
        desc: "Po odjeździe ambulansu strażacy usuwają odłamki szkła z pasa i neutralizują wyciek płynu chłodniczego. LSPD zabezpiecza ślady hamowania i ustawienie aut dla raportu policyjnego.",
        checklist: [
          "Nie przestawiać pojazdów przed zgodą policjanta prowadzącego oględziny (jeśli nie grozi pożar).",
          "Przeprowadzić krótką odprawę na miejscu (hotwash) dla załogi.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia podczas uwalniania (Extrication)",
      items: [
        "Niewypalone poduszki powietrzne i naboje gazowe kurtyn w słupkach dachowych — przecięcie = eksplozja.",
        "Mokry asfalt po deszczu — ryzyko poślizgu ratownika z ciężkim narzędziem i wydłużonego hamowania aut postronnych.",
        "Ostre krawędzie przeciętych blach i pył szklany dostający się do oczu i dróg oddechowych.",
        "Płyny eksploatacyjne (płyn hamulcowy, paliwo, olej) wokół pracujących hydraulików.",
      ],
    },
    rpExample: {
      title: "Rockford Hills — „T-bone na deszczowym skrzyżowaniu”",
      dispatch:
        "Traffic Collision with Entrapment, Boulevard Del Perro at Dorset Drive, Rockford Hills. Zderzenie boczne dwóch pojazdów osobowych, jedna osoba uwięziona w pojeździe, mokra nawierzchnia. Wysłano: Engine 18, Squad 18, Rescue 18, LSPD.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, blocking westbound Boulevard Del Perro. Two-vehicle T-bone collision, moderate side intrusion. Driver 1 self-extricated; Driver 2 trapped, conscious and alert. Requesting Dorset Command.”",
        "Squad 18: „Command, vehicles stabilized with step chocks, batteries disconnected. Peel-and-peek complete on B-pillar — clear of inflator cylinder. Proceeding with door pop.”",
        "Rescue 18: „Command, patient removed safely on longboard, collar applied. Vitals stable, suspected rib fractures. Transporting to Pillbox Hill.”",
      ],
      narrative: [
        "Deszcz bębni o dach sedana, gdy ratownik Rescue 18 trzyma głowę kierowcy i spokojnie tłumaczy mu, dlaczego za chwilę rozlegnie się głośny trzask hydrauliki.",
        "Po usunięciu tylnych i przednich drzwi pacjent zostaje płynnie wysunięty pod kątem prostym bez dodatkowego ucisku na klatkę piersiową.",
      ],
      rpNote:
        "W FiveM RP unikaj „kliknięcia `/me otwiera drzwi siłą`” — odegraj stabilizację klinami, osłonięcie twarzy kocem, wyłączenie akumulatora i komendy między ratownikami.",
    },
    commonMistakes: [
      "Rozpoczęcie cięcia słupków bez wcześniejszego sprawdzenia pod tapicerką (peel-and-peek) pozycji nabojów poduszek.",
      "Brak stabilizacji klinami — samochód buja się przy cięciu, potęgując ból i ryzyko urazu rdzenia.",
      "Brak koca ochronnego i komunikacji z pacjentem przed wybiciem szyby.",
      "Ignorowanie pozornie „lekkiego” kierowcy z drugiego auta (możliwy ukryty uraz klatki piersiowej od pasa).",
      "Brak osłony na ostre krawędzie wyciętego metalu.",
    ],
    relatedIds: ["cat15-dachowanie", "cat15-wypadek-wielopojazdowy", "cat15-wypadek-na-autostradzie"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "nhtsa_ems", "usfa", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wypadek drogowy dwóch aut z zakleszczeniem",
      priority: "Priorytet",
      units: ["Engine 18", "Squad 18 (Heavy Rescue)", "Rescue 18", "LSPD"],
      hazards: [
        "Niewypalone poduszki i kurtyny powietrzne",
        "Śliska nawierzchnia po deszczu i ryzyko wtórnego potrącenia",
        "Ostre krawędzie ciętej blachy i pył szklany",
        "Wyciek płynu chłodniczego i paliwa",
      ],
      commandStructure: "Single Command (Dorset Command — Extrication Group + EMS Group)",
      agencies: ["SAFD", "EMS", "LSPD (kierowanie ruchem i dokumentacja kolizji)"],
      completionCriteria: [
        "Obaj kierowcy bezpiecznie zaopatrzeni i przekazani/przetransportowani przez EMS.",
        "Wyłączone akumulatory, zabezpieczone ostre krawędzie i wycieki.",
        "Skrzyżowanie oczyszczone i przekazane LSPD do czynności wyjaśniających.",
      ],
    },
  },

  // =========================================================================
  // 15.12 — WYPADEK WIELOPOJAZDOWY (PILE-UP)
  // =========================================================================
  {
    id: "cat15-wypadek-wielopojazdowy",
    categoryId: "cat-15",
    code: "15.12",
    title: "Wypadek wielopojazdowy we mgle (Multi-Vehicle Pile-Up)",
    shortTitle: "Wypadek wielopojazdowy",
    badge: "Scenariusz RP • Krytyczny • 5 Pojazdów",
    standardType: "hybrid",
    trainingRequired: "ICS wieloagencyjny, wstępna segregacja START i praca w strefie ograniczonej widoczności",
    tags: ["wypadek wielopojazdowy", "karambol", "mgła", "senora freeway", "triage", "6 poszkodowanych", "blocking", "sahp"],
    summary:
      "Karambol pięciu pojazdów (sedan, SUV, furgonetka, pickup, hatchback) w gęstej porannej mgle na Senora Freeway przy zjeździe na więzienie Bolingbroke. Sześciu poszkodowanych, dym spod maski jednego z aut i skrajne ryzyko kolejnych najechań.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Wypadki wielopojazdowe we mgle rozwijają się kaskadowo: pierwszym zagrożeniem nie są same wraki, lecz kolejne samochody jadące zbyt szybko, które mogą wjechać w ratowników jeszcze przed przyjazdem policji.",
      "Gdy liczba poszkodowanych przekracza możliwości pierwszego ambulansu (6 rannych w 5 pojazdach), konieczne jest wczesne wyznaczenie osoby odpowiedzialnej za Triage oraz utworzenie punktu zbiórki (Staging Area) z tyłu korka, by nie blokować dojazdu kolejnych Rescue.",
      "Każdy pojazd należy wyraźnie oznakować po sprawdzeniu („Clear” / liczba osób), aby żadna załoga nie straciła czasu na podwójne przeszukiwanie tego samego auta.",
    ],
    purpose:
      "Przećwiczenie organizacji dużej sceny drogowej w ograniczonej widoczności: kaskadowego blokowania pasów, szybkiego triage 6 osób, podziału na dwie grupy ratownicze oraz płynnej koordynacji z LSSD i SAHP.",
    whenToUse: [
      "Podczas dużych akcji międzysłużbowych na Senora Freeway lub Great Ocean Highway.",
      "Gdy wymagana jest współpraca kilku jednostek EMS, Rescue i policji drogowej.",
    ],
    equipment: [
      { name: "Kamizelki odblaskowe ANSI + flary elektroniczne / lampy stroboskopowe", note: "Mgła! Widoczność < 30 m" },
      { name: "Zestaw etykiet segregacyjnych START (Czerwony/Żółty/Zielony/Czarny)", note: "Szybkie oznaczenie 6 poszkodowanych" },
      { name: "2 zestawy narzędzi hydraulicznych (Squad 18 + Engine 19)", note: "Równoległe uwalnianie w dwóch autach" },
      { name: "Linia gaśnicza z pianą / gaśnice proszkowe", note: "Dymiąca komora silnika w furgonetce" },
      { name: "Tablica dowodzenia ICS + radio taktyczne międzyagencyjne", note: "Koordynacja z SAHP i LSSD" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Karambol 5 pojazdów we mgle",
      nodes: [
        { id: "mv1", label: "Przyjazd we mgle — pełne oświetlenie + blokada pasów", type: "start", detail: "Pierwszy Engine staje 40 m przed karambolem pod skosem.", yesTo: "mv2" },
        { id: "mv2", label: "Natychmiastowy apel o wsparcie (2nd Rescue + SAHP)", type: "process", detail: "Zamknąć autostradę kilometr wcześniej — ryzyko wtórne!", yesTo: "mv3" },
        { id: "mv3", label: "Szybki Triage wszystkich 5 pojazdów + kontrola ognia", type: "process", detail: "Ugasić dym spod maski furgonetki (gaśnica/linia).", yesTo: "mv4" },
        { id: "mv4", label: "Czy są osoby uwięzione w dwóch autach?", type: "decision", yesTo: "mv5", noTo: "mv6" },
        { id: "mv5", label: "Podział: Extrication Group A (SUV) i Group B (Sedan)", type: "warning", detail: "Dwie niezależne załogi z koordynatorem medycznym.", yesTo: "mv6" },
        { id: "mv6", label: "Strefa leczenia poza jezdnią (pobocze/za barierą)", type: "process", detail: "Nie leczyć chodzących rannych na środku drogi!", yesTo: "mv7" },
        { id: "mv7", label: "Dystrybucja transportów (szpital Sandy / Pillbox)", type: "process", detail: "Zanotować, który ambulans zabrał kogo.", yesTo: "mv8" },
        { id: "mv8", label: "Oczyszczenie, potwierdzenie pustych wraków i koniec", type: "end", detail: "Ostatni odjazd dopiero za osłoną SAHP." },
      ],
    },
    steps: [
      {
        title: "1. Walka z ryzykiem wtórnym we mgle",
        desc: "Widoczność wynosi ok. 25 metrów. Engine 18 włącza maksymalny zestaw lamp ostrzegawczych, stawia elektroniczne flary wzdłuż lewego pasa i nakazuje SAHP natychmiastowe zatrzymanie ruchu 1 km przed zjazdem na Bolingbroke.",
        checklist: [
          "Wszyscy ratownicy wychodzący z wozu mają założone kamizelki odblaskowe.",
          "Wyznaczyć dedykowanego obserwatora nadjeżdżającego ruchu (Traffic Spotter).",
        ],
      },
      {
        title: "2. Unified Command i Staging Area",
        desc: "Battalion 18 i sierżant SAHP tworzą wspólne stanowisko dowodzenia przy radiowozie prowadzącym. Kolejne ambulanse czekają na pasie awaryjnym 100 m wcześniej (Staging), żeby nie zablokować drogi odwrotu.",
        checklist: [
          "Przeliczyć auta: 5 pojazdów, wstepnie 6 osób poszkodowanych.",
          "Zorganizować miejsce dla pacjentów „zielonych” (lekkie urazy) bezpiecznie za barierą ochronną.",
        ],
      },
      {
        title: "3. Kontrola zagrożenia pożarowego i szybki Triage",
        desc: "Furgonetka z przodu dymi spod maski — strażak błyskawicznie gasi tlenie izolacji gaśnicą proszkową i odpina akumulator. Drugi zespół przechodzi wzdłuż wraków, zakładając opaski START (np. 1 Czerwony, 2 Żółte, 3 Zielone).",
        checklist: [
          "Nie zatrzymywać się na pełne badanie podczas Triage — tylko oddychanie, krążenie i stan świadomości.",
          "Oznaczyć kredą/markerem szyby sprawdzonych aut („CLEARED”).",
        ],
      },
      {
        title: "4. Równoległe uwalnianie i transporty",
        desc: "Squad 18 tnie drzwi SUV-a z pacjentem Czerwonym (podejrzenie wstrząsu). Równocześnie Engine 19 usuwa maskę/drzwi w sedanie z pacjentem Żółtym. Ambulanse podjeżdżają pojedynczo, zabierają rannych i kierują się do różnych placówek (Sandy Shores MC / Pillbox Hill).",
        checklist: [
          "Transport Officer zapisuje numer wozu, kolor pacjenta i szpital docelowy.",
        ],
      },
      {
        title: "5. Końcowy przegląd i przekazanie trasy",
        desc: "Po odjeździe ostatniego ambulansu dowódca robi fizyczny obchód wszystkich 5 aut i rowów wokół (czy ktoś nie wyszedł w szoku we mgłę?). Dopiero potem lawety mogą sprzątać jezdnię.",
        checklist: [
          "Sprawdzić krzaki za barierą pod kątem zdezorientowanych pasażerów.",
          "Potwierdzić sorbent na rozlany olej i chłodziwo.",
        ],
      },
    ],
    table: {
      caption: "Matryca poszkodowanych — karambol Senora Freeway",
      headers: ["Pojazd", "Liczba osób", "Kategoria START", "Działanie"],
      rows: [
        ["Sedan (#1)", "1 kierowca", "Żółty (Delayed)", "Uwięziona noga, stabilny — uwalnianie przez Engine 19"],
        ["SUV (#2)", "1 kierowca", "Czerwony (Immediate)", "Splątany, duszność — priorytet Squad 18 + transport #1"],
        ["Furgonetka (#3)", "1 kierowca", "Zielony (Minor)", "Dym spod maski opanowany; pacjent za barierą"],
        ["Pickup (#4)", "2 osoby", "Zielony / Żółty", "Kierowca lekki uraz, pasażer ból kręgosłupa — nosze"],
        ["Hatchback (#5)", "1 kierowca", "Zielony (Minor)", "Wykluczone urazy, dozór LSSD do zakończenia"],
      ],
    },
    safety: {
      level: "danger",
      title: "Główne zagrożenie: wtórne najechanie we mgle",
      items: [
        "W warunkach gęstej mgły nawet świetne światła mogą nie powstrzymać rozpędzonej ciężarówki — bez blokady SAHP 1 km wcześniej jest śmiertelnie niebezpiecznie.",
        "Nie leczyć poszkodowanych „zielonych” na asfalcie między autami — natychmiast za barierę!",
        "Sprawdzić, czy zdezorientowany uczestnik nie odszedł w głąb pola lub przez barierę w stronę sąsiedniej jezdni.",
        "Paliwo i płyn chłodniczy na pasie ruchu tworzą zagrożenie pożarowe przy pierwszym zderzeniu.",
      ],
    },
    rpExample: {
      title: "Senora Freeway — „Pięć aut w mlecznej mgle”",
      dispatch:
        "Major Traffic Accident — Multi-Vehicle Pile-Up, Senora Freeway southbound near Bolingbroke turnoff. Dense morning fog, at least 5 vehicles involved, possible smoke and multiple injuries. Full response + SAHP + LSSD.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 arriving in heavy fog. Five vehicles across both lanes, heavy front-end damage, one delivery van smoking. Establishing Senora Command. Requesting SAHP hard highway closure 1 mile upstream.”",
        "Battalion 18: „All incoming Rescue units, hold at milepost 41 Staging Area until called in. Tac-1 assigned to Triage/Transport.”",
        "Rescue 18: „Command, triage complete — 1 Red, 2 Yellow, 3 Green. Red patient trapped in SUV, Squad 18 needed immediately.”",
        "SAHP 2-14: „Command, southbound lanes completely shut down at Route 68 exit. Traffic diverted.”",
      ],
      narrative: [
        "Gęsta mgła tłumi syreny — tylko niebiesko-czerwone błyski przebijają przez szarość, podczas gdy ratownicy ostrożnie przechodzą między rozbitymi maskami z kartkami triage.",
        "Kiedy strażak z Engine 18 kończy obchód wraków, znajduje wstrząśniętego kierowcę pickupa siedzącego 20 m dalej na skarpie — natychmiast prowadzi go do punktu medycznego.",
      ],
      rpNote:
        "W RP taki scenariusz to doskonały test komunikacji bez chaosu na radiu: krótkie meldunki, jasny podział (kto tnie, kto robi triage, kto blokuje ruch) i sprawdzanie poboczy na koniec.",
    },
    commonMistakes: [
      "Brak wczesnego zamknięcia autostrady w dużej odległości we mgle.",
      "Wszystkie ambulanse podjeżdżają w sam środek wraków i blokują się wzajemnie.",
      "Przeoczenie zdezorientowanego uczestnika, który oddalił się w szoku od miejsca wypadku.",
      "Podjęcie uwalniania bez jednoczesnego ugaszenia dymu spod maski sąsiedniego pojazdu.",
      "Wysyłanie wszystkich rannych jednocześnie do jednego najbliższego szpitala.",
    ],
    relatedIds: ["cat15-wypadek-dwoch-samochodow", "cat15-wypadek-na-autostradzie", "cat15-mci"],
    sourceIds: ["fema_nims", "nhtsa_ems", "nfpa_1500", "nfpa_1670", "safd_rp"],
    scenarioMeta: {
      incidentType: "Karambol wielopojazdowy we mgle (5 pojazdów, 6 rannych)",
      priority: "Krytyczny",
      units: ["Engine 18", "Engine 19", "Squad 18", "Rescue 18", "Rescue 19", "Battalion 18", "SAHP", "LSSD"],
      hazards: [
        "Gęsta poranna mgła i skrajne ryzyko wtórnego najechania",
        "Dymiąca komora silnika i wycieki paliwa",
        "Wiele osób poszkodowanych w różnych pojazdach",
        "Zdezorientowani uczestnicy chodzący po jezdni",
      ],
      commandStructure: "Unified Command (SAFD Battalion 18 + SAHP Supervisor; Triage, Transport, Extrication A/B)",
      agencies: ["SAFD", "EMS (2+ ambulanse)", "SAHP (zamknięcie autostrady)", "LSSD (wsparcie obwodu)", "Holowniki"],
      completionCriteria: [
        "Wszystkie 6 osób sklasyfikowanych, wydobytych i skierowanych do szpitali.",
        "Potwierdzone puste wraki oraz brak osób zagubionych na poboczu.",
        "Wycieki zabezpieczone sorbentem, ugaszony dym spod maski.",
        "Autostrada przekazana SAHP do oczyszczenia i otwarcia.",
      ],
    },
  },

  // =========================================================================
  // 15.13 — DACHOWANIE POJAZDU
  // =========================================================================
  {
    id: "cat15-dachowanie",
    categoryId: "cat-15",
    code: "15.13",
    title: "Dachowanie na skarpie (Vehicle Rollover on Embankment)",
    shortTitle: "Dachowanie",
    badge: "Scenariusz RP • Priorytet • Stabilizacja",
    standardType: "hybrid",
    trainingRequired: "Stabilizacja niestabilnych pojazdów (struts, cribbing, tensioned lines)",
    tags: ["dachowanie", "rollover", "tongva hills", "banham canyon", "skarpa", "res-q-jack", "pasy", "odwrócony"],
    summary:
      "Dachowanie SUV-a na ostrym zakręcie Banham Canyon Drive w Tongva Hills. Pojazd leży kołami do góry na skarpie nad jarem, a kierowca wisi głową w dół na pasie bezpieczeństwa z drętwieniem szyi. Kluczowe jest zabezpieczenie przed stoczeniem i kontrolowane odcięcie pasa.",
    photoId: "vehicle_stabilization",
    basicInfo: [
      "Pojazd leżący na dachu na stromej skarpie to skrajnie niestabilny układ: przesunięcie ciężaru choćby jednego strażaka lub nagłe przecięcie pasa może wywołać przewrót auta do wąwozu.",
      "Praca nigdy nie zaczyna się od wejścia do kabiny! Najpierw zakłada się liny asekuracyjne przypięte do drzewa/wozu oraz podpory stabilizacyjne (np. Res-Q-Jack / Paratech struts) wraz z klinami drewnianymi (cribbing) pod słupki.",
      "Odcinanie pasa bezpieczeństwa u osoby wiszącej do góry nogami wymaga dwóch rąk podtrzymujących tułów i głowę, aby nie doszło do nagłego upadku pacjenta głową na dach i pogłębienia urazu kręgosłupa.",
    ],
    purpose:
      "Nauczenie prawidłowej stabilizacji dachu na pochyłości (zero-movement stabilization), bezpiecznego odciążania pasów bezpieczeństwa oraz ewakuacji w noszach koszowych (Stokes Basket) w górę skarpy.",
    whenToUse: [
      "Przy dachowaniach na krętych trasach górskich i nadbrzeżnych (Banham Canyon, Tongva Hills, Palomino Highlands).",
      "Gdy istnieje ryzyko osunięcia pojazdu po miękkim gruncie lub żwirze.",
    ],
    equipment: [
      { name: "Podpory stabilizacyjne (Res-Q-Jack / Paratech struts) + łańcuchy", note: "Stabilizacja od strony stoku (low side)" },
      { name: "Zestaw drewnianych klinów i podkładów (box cribbing)", note: "Wypełnienie luzu między dachem a ziemią" },
      { name: "Liny ratownicze (tensioned tie-back)", note: "Zabezpieczenie auta od góry przed zjazdem" },
      { name: "Nóż do cięcia pasów (seatbelt cutter) + kołnierz szyjny", note: "Uwolnienie wiszącego kierowcy" },
      { name: "Nosze koszowe (Stokes Basket) z linką holującą", note: "Transport pacjenta z powrotem na asfalt" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Dachowanie na skarpie",
      nodes: [
        { id: "d1", label: "Zjazd na zakręcie — ocena kąta stoku i gruntu", type: "start", detail: "Wyznaczyć „low side” (nie stawać pod autem!).", yesTo: "d2" },
        { id: "d2", label: "Czy pojazd jest zabezpieczony przed stoczeniem?", type: "decision", yesTo: "d4", noTo: "d3" },
        { id: "d3", label: "Tie-back liny od góry + podpory struts + cribbing", type: "warning", detail: "Zakaz wchodzenia do środka przed stabilizacją!", yesTo: "d4" },
        { id: "d4", label: "Zbicie tylnej szyby / dostęp od strony bezpiecznej", type: "process", detail: "Sprawdzić wyciek paliwa (odwrócony zbiornik!).", yesTo: "d5" },
        { id: "d5", label: "Kołnierz + podparcie ciężaru ciała i cięcie pasa", type: "process", detail: "Dwóch ratowników kontroluje płynne opuszczenie.", yesTo: "d6" },
        { id: "d6", label: "Wyjęcie w osi długiej + przełożenie do Stokes Basket", type: "process", detail: "Ubezpieczyć pacjenta pasami w koszu.", yesTo: "d7" },
        { id: "d7", label: "Wniesienie po skarpie i przekazanie do Rescue 18", type: "end", detail: "LSSD/SAHP pilnuje drogi, holownik zabiera wrak." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie „low side” i zabezpieczenie zakrętu",
        desc: "Na ostrym zakręcie Banham Canyon widoczność jest fatalna — LSSD lub patrol z Engine 18 ustawia strażnika ruchu przed zakrętem. Żaden strażak nie staje bezpośrednio poniżej leżącego SUV-a (strona opadająca).",
        checklist: [
          "Ocenić, czy paliwo nie wycieka z odwróconego korka wlewu lub uszkodzonego przewodu.",
          "Potwierdzić liczbę osób w środku (tylko kierowca, przytomny, narzeka na drętwienie karku).",
        ],
      },
      {
        title: "2. Anchoring i stabilizacja mechaniczna",
        desc: "Zespół zakłada linę/pas asekuracyjny z wyciągarki lub masywnego drzewa do tylnej osi SUV-a. Następnie od strony stoku wbijane są podpory struts oraz układane kliny pod krawędzie dachu, aby wyeliminować drgania.",
        checklist: [
          "Wyłączyć silnik/stacyjkę przez szczelinę, jeśli wciąż słychać pracę pompy paliwa.",
          "Sprawdzić napięcie pasów przed wejściem ratownika medycznego.",
        ],
      },
      {
        title: "3. Kontrolowane odcięcie pasa bezpieczeństwa",
        desc: "Ratownik EMS wślizguje się na brzuch do środka (po miękkiej podkładce), zakłada kołnierz i razem z drugim strażakiem podtrzymuje tułów i głowę kierowcy. Dopiero na komendę „Cięcie!” ostrze przecina napięty pas i pacjent jest płynnie opuszczany na deskę.",
        checklist: [
          "Nigdy nie ciąć pasa jedną ręką bez asekuracji ciężaru pacjenta.",
          "Ostrożnie ocenić stan oddechu — długie wiszenie głową w dół obciąża układ krążenia.",
        ],
      },
      {
        title: "4. Transport po stromej skarpie",
        desc: "Pacjent zostaje przypięty do noszy koszowych (Stokes Basket) z okryciem termicznym. Zespół 4 ratowników wynosi kosz po skarpie przy użyciu liny asekuracyjnej z góry.",
        checklist: [
          "Zabezpieczyć drogę na górze na czas ładowania do ambulansu.",
          "Wykonać badanie neurologiczne i przekazać pełny opis mechanizmu urazu (dachowanie + wiszenie).",
        ],
      },
      {
        title: "5. Odwrócenie i zakończenie",
        desc: "Strażacy nie odwracają sami wraku na koła, jeśli nie ma bezpośredniego zagrożenia życia — to zadanie ciężkiego holownika z wciągarką pod okiem policji.",
        checklist: [
          "Zebranie klinów i podpór dopiero po upewnieniu się, że teren jest zabezpieczony przed lawiną kamieni.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Krytyczne ryzyka przy dachowaniu na stoku",
      items: [
        "Przebywanie od strony spadku („low side”) przed pełną stabilizacją — ryzyko przygniecenia pojazdem!",
        "Spadnięcie kierowcy na dach/szyję przy gwałtownym przecięciu napiętego pasa.",
        "Wyciek paliwa z korka wlewu w pozycji odwróconej (ryzyko zapłonu przy iskrzeniu).",
        "Ostre odłamki szkła i niewidoczny ruch drogowy tuż za ślepym zakrętem.",
      ],
    },
    rpExample: {
      title: "Banham Canyon — „Kołami do góry nad jarem”",
      dispatch:
        "Rollover Collision, Banham Canyon Drive hairpin curve near Tongva Hills. SUV wypadł z drogi i leży na dachu 6 metrów poniżej asfaltu. Kierowca przytomny, uwięziony do góry nogami, narzeka na ból szyi.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene. SUV inverted on loose gravel embankment, 20 feet down from guardrail. Driver hanging in seatbelt, complaining of neck tingling. Requesting Squad 18 stabilization struts and Rescue 18.”",
        "Squad 18: „Command, high-side tie-back secured to Engine winch, two struts locked on low side, cribbing solid. Safe to make patient contact.”",
        "Rescue 18: „Command, patient lowered safely off seatbelt onto backboard, transferred to Stokes basket. Hauling up slope now — hauling team ready.”",
      ],
      narrative: [
        "Na miękkim żwirze jedna z desek lekko osiada podczas sprawdzania stabilizacji — strażak natychmiast dobija dodatkowy klin zanim medyk dotknie klamry pasa.",
        "Po ostrożnym opuszczeniu z pasów kierowca z ulgą łapie oddech i dziękuje za spokojną koordynację zespołu.",
      ],
      rpNote:
        "Zwróć uwagę na zasadę „no movement” — nie wchodzimy do leżącego auta bez wyraźnej narracji o zakotwiczeniu lin i podporach struts. To od razu podnosi poziom realizmu całej sceny.",
    },
    commonMistakes: [
      "Wejście do odwróconego pojazdu bez zabezpieczenia przed stoczeniem w dół stoku.",
      "Przecięcie pasa bezpieczeństwa bez podtrzymania ciała i głowy kierowcy.",
      "Stanie i pracowanie bezpośrednio poniżej pojazdu („low side”) podczas ustawiania sprzętu.",
      "Próba samodzielnego przewrócenia auta na koła bez udziału holownika.",
      "Brak czujności na ślepym zakręcie przed nadjeżdżającymi samochodami.",
    ],
    relatedIds: ["cat15-wypadek-dwoch-samochodow", "cat15-osoba-na-wysokosci", "cat15-wypadek-motocyklisty"],
    sourceIds: ["nfpa_1670", "nhtsa_ems", "nfpa_1500", "safd_rp"],
    scenarioMeta: {
      incidentType: "Dachowanie pojazdu na stromym zboczu z ewakuacją",
      priority: "Priorytet",
      units: ["Engine 18", "Squad 18", "Rescue 18", "LSSD / SAHP"],
      hazards: [
        "Niestabilny pojazd grożący dalszym zsuwaniem w dół skarpy",
        "Upadek kierowcy przy niekontrolowanym odpięciu pasa",
        "Podejrzenie urazu kręgosłupa szyjnego",
        "Ślepy zakręt drogi kanionowej i wyciek paliwa",
      ],
      commandStructure: "Single Command (Canyon Command — Extrication/Rigging + EMS Rescue)",
      agencies: ["SAFD", "EMS", "LSSD / SAHP", "Holownik z wyciągarką"],
      completionCriteria: [
        "Pacjent stabilnie wyjęty, zniesiony w koszu i przekazany do szpitala.",
        "Wyciek paliwa zabezpieczony, wrak zabezpieczony pod nadzorem policji/holownika.",
        "Zespół skompletował cały sprzęt z pobocza.",
      ],
    },
  },

  // =========================================================================
  // 15.14 — POTRĄCENIE PIESZEGO
  // =========================================================================
  {
    id: "cat15-potracenie-pieszego",
    categoryId: "cat-15",
    code: "15.14",
    title: "Potrącenie pieszego na przejściu (Pedestrian Struck)",
    shortTitle: "Potrącenie pieszego",
    badge: "Scenariusz RP • Priorytet • Urazowy / Trauma",
    standardType: "hybrid",
    trainingRequired: "Ocena urazowa XABCDE, tamowanie krwotoków i szybki transport (Golden Hour)",
    tags: ["potrącenie", "pieszy", "vespucci beach", "magellan avenue", "golden hour", "uraz głowy", "złamanie uda", "świadkowie"],
    summary:
      "Potrącenie pieszego z prędkością ok. 35 mph na przejściu dla pieszych na Magellan Avenue przy plaży Vespucci. Poszkodowany leży na asfalcie z podejrzeniem złamania kości udowej, raną głowy i zaburzeniami świadomości — w otoczeniu gęstego tłumu filmujących przechodniów i zszokowanego kierowcy.",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "Mechanizm potrącenia pieszego (triada Waddella: uderzenie zderzakiem w nogi, maską w miednicę/brzuch, a potem uderzenie głową o szybę i asfalt) oznacza niemal pewne obrażenia wielonarządowe, nawet jeśli początkowo pacjent mówi i próbuje wstać.",
      "Priorytetem zespołów EMS i straży (First Responder) jest szybkie zabezpieczenie drogi, ocena XABCDE (tamowanie masywnego krwotoku, drożność dróg oddechowych, ręczna stabilizacja kręgosłupa szyjnego) oraz maksymalne skrócenie czasu na miejscu (Load-and-Go — Złota Godzina).",
      "Dodatkowym wyzwaniem na Vespucci Beach jest emocjonalny tłum gapiów, utrudniający pracę i naruszający prywatność ofiary, oraz kierowca auta w stanie silnego szoku.",
    ],
    purpose:
      "Przećwiczenie szybkiej oceny urazowej pieszego, tamowania krwotoku z głowy i stabilizacji złamania kości udowej przy jednoczesnej kontroli tłumu i ochronie dowodów dla LSPD.",
    whenToUse: [
      "Przy zgłoszeniach potrąceń na ruchliwych bulwarach, przejściach dla pieszych lub parkingach.",
      "W trakcie ćwiczeń paramedycznych z ograniczenia czasu na miejscu (scene time < 10 min).",
    ],
    equipment: [
      { name: "Zestaw urazowy: opatrunki hemostatyczne, bandaże elastyczne, szyna trakcyjna/Kramer", note: "Tamowanie krwotoku i stabilizacja uda" },
      { name: "Kołnierz szyjny + nosze podbierakowe (scoop stretcher) / deska", note: "Bezpieczne podniesienie bez skręcania" },
      { name: "Parawan/koc prywatności (privacy screen)", note: "Ochrona godności przed telefonami gapiów" },
      { name: "Tlen medyczny + monitor funkcji życiowych (SpO2, BP, GCS)", note: "Bieżące śledzenie wstrząsu" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Potrącenie pieszego",
      nodes: [
        { id: "p1", label: "Zabezpieczenie przejścia + rękawiczki (BSI)", type: "start", detail: "Osłonić pacjenta wozem przed ruchem.", yesTo: "p2" },
        { id: "p2", label: "XABCDE + ręczna stabilizacja głowy (C-spine)", type: "process", detail: "Zatamować silne krwawienie z głowy/nogi.", yesTo: "p3" },
        { id: "p3", label: "Czy drożne drogi oddechowe i GCS > 8?", type: "decision", yesTo: "p5", noTo: "p4" },
        { id: "p4", label: "Udrażnianie (jaw-thrust) + tlen BVM / wsparcie ALS", type: "warning", detail: "Szybki transport Code 3 do Trauma Center!", yesTo: "p6" },
        { id: "p5", label: "Ocena głowy, klatki, miednicy i uda (Load-and-Go)", type: "process", detail: "Unieruchomienie kończyny i ochrona przed hipotermią.", yesTo: "p6" },
        { id: "p6", label: "Przeniesienie na nosze podbierakowe + raport do ER", type: "process", detail: "Nie przedłużać pobytu na asfalcie ponad 10 min!", yesTo: "p7" },
        { id: "p7", label: "Sprawdzenie kierowcy auta i przekazanie miejsca LSPD", type: "end", detail: "Nie przesuwać butów/śladów dla dochodzeniówki." },
      ],
    },
    steps: [
      {
        title: "1. Osłona fizyczna i kontrola tłumu",
        desc: "Pierwszy pojazd ustawia się ukośnie przed poszkodowanym, blokując oba pasy. Ratownicy zakładają rękawiczki nitrylowe i proszą przechodniów o odsunięcie się (do czasu przybycia LSPD).",
        checklist: [
          "Nie pozwolić gapiom ciągnąć pacjenta za ramiona ani stawiać go na nogi.",
          "Oddelegować jedną osobę do rozstawienia koca zasłaniającego widok.",
        ],
      },
      {
        title: "2. Szybkie XABCDE i opanowanie krwotoku",
        desc: "Jeden ratownik klęka za głową pacjenta, utrzymując ręczną stabilizację odcinka szyjnego. Drugi dociska jałowy opatrunek na rozległą ranę głowy, sprawdza oddech, tętno na tętnicy promieniowej i zaburzoną orientację (np. GCS 12).",
        checklist: [
          "Zanotować wielkość i symetrię źrenic (ryzyko urazu śródczaszkowego!).",
          "Ocenić stabilność miednicy delikatnym badaniem i sprawdzić zniekształcenie kości udowej.",
        ],
      },
      {
        title: "3. Przygotowanie do szybkiego transportu (Golden Hour)",
        desc: "Wszystkie szczegółowe badania odkłada się do wnętrza jadącego ambulansu — na ulicy liczy się wyłącznie stabilizacja szyi, tamowanie krwotoków, opaska/szyna unieruchamiająca nogę oraz okrycie folią NRC.",
        checklist: [
          "Użyć noszy podbierakowych (scoop) lub delikatnego log-roll na deskę.",
          "W miarę możliwości zanotować godzinę zdarzenia i przybliżoną prędkość auta (od świadka).",
        ],
      },
      {
        title: "4. Zabezpieczenie kierowcy i współpraca z LSPD",
        desc: "Podczas gdy Rescue 18 rusza na sygnałach do Trauma Center (Pillbox Hill), drugi strażak na krótko sprawdza ciśnienie i stan psychiczny zapłakanego kierowcy, a następnie oddaje go w ręce LSPD w celu zebrania zeznań.",
        checklist: [
          "Nie usuwać rozbitego telefonu, buta ani śladów krwi z przejścia — LSPD dokumentuje wypadek.",
          "Poinformować szpital (Pre-alert) o mechanizmie: „Pedestrian vs Vehicle, ~35 mph, GCS 12, suspected femur fx”.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapki medyczne i operacyjne",
      items: [
        "Wewnętrzne krwawienie z uda lub miednicy (do 1–1.5 L krwi!) jest niewidoczne na pierwszy rzut oka.",
        "Uraz czaszkowo-mózgowy może gwałtownie pogorszyć się w ciągu kilku minut — stale sprawdzaj GCS.",
        "Agresywny lub natarczywy tłum z telefonami może utrudnić dostęp noszy do ambulansu.",
        "Zaniedbanie kierowcy auta, który może mieć atak paniki lub zasłabnąć z powodu stresu.",
      ],
    },
    rpExample: {
      title: "Vespucci Beach — „Potrącenie na przejściu przy Magellan Ave”",
      dispatch:
        "Pedestrian Struck, Magellan Avenue at Bay City Avenue, Vespucci Beach. Pieszy potrącony przez samochód osobowy, krwawienie z głowy, splątany. Duży tłum na miejscu. Engine 18, Rescue 18, LSPD.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, blocking westbound Magellan. Adult male pedestrian down in crosswalk, bleeding from scalp, deformed right thigh. Manual C-spine in progress, requesting LSPD crowd control.”",
        "Rescue 18: „Pillbox ER, this is Rescue 18 with a Trauma Alert. Male ~30s, pedestrian struck at 35 mph. GCS 12 (E3V4M5), scalp lac controlled, suspected closed right femur fracture. BP 102/68, HR 118, ETA 6 minutes.”",
      ],
      narrative: [
        "Dwaj strażacy trzymają koc prywatności, odcinając wzrok filmujących turystów, gdy paramedyk sprawnie unieruchamia nogę i pakuje pacjenta na nosze.",
        "W niecałe 9 minut od przyjazdu ambulans rusza z włączoną syreną, zostawiając LSPD zabezpieczone ślady i trzęsącego się kierowcę.",
      ],
      rpNote:
        "Ten scenariusz świetnie pokazuje różnicę między działaniem ratowniczym „Stay and Play” a „Load and Go”. Przy poważnym urazie pieszego nie robimy długich wywiadów na asfalcie — kluczowe rzeczy i szybki wyjazd do szpitala.",
    },
    commonMistakes: [
      "Przedłużanie czynności na ulicy przez 20 minut zamiast szybkiego transportu (Golden Hour).",
      "Pozwolenie poszkodowanemu na wstanie „żeby usiadł na krawężniku”.",
      "Brak kontroli GCS i symetrii źrenic przy urazie głowy.",
      "Zatarcie śladów policyjnych lub przesunięcie pojazdu bez zgody LSPD.",
      "Brak wcześniejszego powiadomienia szpitala (Trauma Pre-Alert).",
    ],
    relatedIds: ["cat15-wypadek-motocyklisty", "cat15-wypadek-dwoch-samochodow", "cat15-osoba-nieprzytomna"],
    sourceIds: ["nhtsa_ems", "redcross", "aha_cpr", "nfpa_1500", "safd_rp"],
    scenarioMeta: {
      incidentType: "Potrącenie pieszego (uraz wielonarządowy / Trauma)",
      priority: "Priorytet",
      units: ["Engine 18", "Rescue 18", "LSPD"],
      hazards: [
        "Ruch drogowy na bulwarze nadmorskim",
        "Duży tłum przechodniów i utrata prywatności ofiary",
        "Ukryty krwotok wewnętrzny (kość udowa / miednica) i narastający obrzęk mózgu",
        "Wstrząs emocjonalny kierowcy pojazdu",
      ],
      commandStructure: "Single Command (Magellan Command — podział: EMS Trauma i LSPD Scene Preservation)",
      agencies: ["SAFD", "EMS (ALS/BLS)", "LSPD (kordon i dochodzenie wypadkowe)"],
      completionCriteria: [
        "Pieszy przekazany zespołowi szpitalnemu (Trauma Center) z pełnym raportem.",
        "Kierowca sprawdzony medycznie i przekazany policji.",
        "Odcinek drogi zabezpieczony dla czynności LSPD.",
      ],
    },
  },

  // =========================================================================
  // 15.15 — WYPADEK MOTOCYKLISTY
  // =========================================================================
  {
    id: "cat15-wypadek-motocyklisty",
    categoryId: "cat-15",
    code: "15.15",
    title: "Wypadek motocyklisty na łuku (Motorcycle Crash)",
    shortTitle: "Wypadek motocyklisty",
    badge: "Scenariusz RP • Priorytet • Kask / Uraz",
    standardType: "hybrid",
    trainingRequired: "Zdejmowanie kasku w 2 osoby, urazy miednicy i wycieki paliwa",
    tags: ["motocyklista", "kask", "marlowe drive", "vinewood", "bariera", "miednica", "pelvis binder", "c-spine"],
    summary:
      "Wypadek motocykla sportowego na malowniczym zakręcie Marlowe Drive w Vinewood Hills. Kierowca uderzył w barierę energochłonną i leży 12 metrów od maszyny w pełnym kasku z płytkim, charczącym oddechem, a rozbity motocykl cieknie benzyną na gorący wydech.",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "W przypadku nieprzytomnego motocyklisty w kasku integralnym kluczowe pytanie brzmi: czy oddycha prawidłowo? Jeśli drogi oddechowe są drożne — kask może pozostać na miejscu do czasu pełnego unieruchomienia, jednak w sytuacji charczącego/niedrożnego oddechu lub wymiotów kask MUSI zostać ostrożnie zdjęty w dwie osoby.",
      "Zagrożenie pożarowe w wypadku motocykla jest natychmiastowe: cienki zbiornik paliwa często pęka przy ślizgu po asfalcie, zalewając rozgrzaną rurę wydechową.",
      "Z powodu dużych sił podczas uderzenia w barierę należy założyć uraz kręgosłupa, miednicy (częsty uraz od zbiornika paliwa) oraz kończyn dolnych.",
    ],
    purpose:
      "Opanowanie dwuosobowej procedury zdejmowania kasku integralnego z zachowaniem osi szyi, natychmiastowego opanowania wycieku paliwa przy motocyklu oraz stabilizacji miednicy.",
    whenToUse: [
      "Przy wypadkach motocyklowych na krętych drogach (Marlowe Drive, Vinewood Hills, Route 68).",
      "Gdy pacjent ma kask integralny i wymaga oceny/udrożnienia dróg oddechowych.",
    ],
    equipment: [
      { name: "Nożyce ratownicze (trauma shears) + kołnierz szyjny", note: "Przecięcie paska kasku i odzieży ochronnej" },
      { name: "Pas miedniczny (pelvic binder) i koce termiczne", note: "Podejrzenie niestabilności miednicy" },
      { name: "Ssak medyczny + rurka OPA / worek samorozprężalny (BVM)", note: "Udrożnienie charczącego oddechu" },
      { name: "Gaśnica proszkowa + sorbent", note: "Ochrona przed zapłonem rozbitego motocykla" },
      { name: "Deska ortopedyczna / nosze podbierakowe (scoop)", note: "Bezpieczny transport bez zginania" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Wypadek motocyklisty",
      nodes: [
        { id: "mc1", label: "Zatrzymanie + zablokowanie zakrętu Marlowe Drive", type: "start", detail: "Wyłączyć stacyjkę motocykla i zabezpieczyć benzynę.", yesTo: "mc2" },
        { id: "mc2", label: "Ocena pacjenta w kasku (świadomość, oddech)", type: "process", detail: "Otworzyć wizjer, wykluczyć masywne krwawienie.", yesTo: "mc3" },
        { id: "mc3", label: "Czy oddech jest niedrożny / charczący / brak?", type: "decision", yesTo: "mc4", noTo: "mc5" },
        { id: "mc4", label: "Zdejmowanie kasku w 2 osoby (stabilizacja osiowa!)", type: "warning", detail: "Osoba A trzyma szczękę/szyję, Osoba B wysuwa kask.", yesTo: "mc6" },
        { id: "mc5", label: "Zostawić kask (lub planowo zdjąć przed kołnierzem)", type: "process", detail: "Utrzymać neutralną linię głowy.", yesTo: "mc6" },
        { id: "mc6", label: "Ssak / OPA / tlen + pas miedniczny i nosze", type: "process", detail: "Szybki rozruch do Trauma Center (Code 3).", yesTo: "mc7" },
        { id: "mc7", label: "Neutralizacja benzyny i przekazanie LSPD", type: "end", detail: "Sporządzenie raportu mechanizmu uderzenia." },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczeństwo na łuku i odcięcie zagrożenia pożarem",
        desc: "Na weekendowej trasie Marlowe Drive kierowcy sportowych aut ścinają zakręty. Engine 18 blokuje łuk. Jeden strażak biegnie z gaśnicą do cieknącego motocykla, odłącza zapłon i posypuje plamę benzyny sorbentem.",
        checklist: [
          "Nie stawiać wozu dokładnie naprzeciw ślepego zakrętu bez wcześniejszego ostrzeżenia pachołkami.",
        ],
      },
      {
        title: "2. Szybka ocena i decyzja o kasku",
        desc: "Ratownik otwiera szybkę kasku motocyklisty — słychać głośne charczenie i ślinę/krew w ustach, brak sensownego kontaktu słownego. Podjęta zostaje natychmiastowa decyzja o zdjęciu kasku w dwie osoby.",
        checklist: [
          "Jeśli pacjent ma rozpiętą kurtkę lub ochraniacze, nie szarpać — użyć nożyc.",
        ],
      },
      {
        title: "3. Dwuosobowe zdejmowanie kasku (Two-Person Removal)",
        desc: "Ratownik 1 (głowa) klęka za pacjentem i stabilizuje kask. Ratownik 2 przecina lub rozpina pasek podbródkowy, następnie jedną dłonią pewnie chwyta żuchwę, a drugą potylicę pacjenta, utrzymując prostą oś kręgosłupa. Ratownik 1 delikatnie rozszerza boki kasku i wysuwa go łukiem do tyłu, po czym płynnie przejmuje głowę.",
        checklist: [
          "Nie dopuścić do gwałtownego opadnięcia głowy na asfalt (podłożyć dłoń/klin).",
          "Natychmiast odessać jamę ustną i założyć rurkę gardłową/tlen.",
        ],
      },
      {
        title: "4. Miednica, kończyny i szybki wyjazd",
        desc: "Z powodu typowego zderzenia krocza/miednicy ze zbiornikiem ratownicy zakładają pas miedniczny, unieruchamiają ciało na noszach podbierakowych i natychmiast transportują pacjenta do szpitala urazowego.",
        checklist: [
          "Zachować kask do wglądu lekarzy/LSPD — uszkodzenia skorupy mówią o sile uderzenia w głowę!",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Kluczowe ostrzeżenia — wypadek motocyklowy",
      items: [
        "Samodzielne szarpanie kasku przez jedną osobę może spowodować nieodwracalne uszkodzenie rdzenia kręgowego.",
        "Wyciek benzyny prosto na rozgrzany kolektor wydechowy motocykla (ryzyko nagłego zapłonu!).",
        "Niewidoczne krwawienie do jamy brzusznej i miednicy pod grubym kombinezonem skórzanym.",
        "Inni motocykliści pędzący tym samym zakrętem w grupie.",
      ],
    },
    rpExample: {
      title: "Marlowe Drive — „Ślizg na barierce w Vinewood Hills”",
      dispatch:
        "Motorcycle Collision, Marlowe Drive near Vinewood Sign turnoff. Motocykl uderzył w barierę, kierowca odrzucony ok. 12 m, nieprzytomny, nadal w kasku. Z maszyny kapie paliwo.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene, blocking Marlowe curve. Sport bike down leaking fuel, silenced with kill-switch and absorbent. Rider 40 feet down road, wearing full-face helmet, snoring respirations.”",
        "Rescue 18: „Performing two-person helmet removal due to compromised airway. Suctioning oral cavity, OPA placed, assisting ventilations with BVM.”",
        "Rescue 18: „Command, Trauma Alert en route to Pillbox Hill. Unconscious rider, pelvic binder applied, suspected severe head trauma. Helmet brought for ER inspection.”",
      ],
      narrative: [
        "Świadek — drugi motocyklista z grupy — próbował zdjąć kask koledze na własną rękę; strażak spokojnie go powstrzymuje i tłumaczy technikę dwuosobową.",
        "Po ostrożnym wysunięciu kasku paramedyk natychmiast słyszy czystszą drożność oddechu po odessaniu i wprowadza wentylację workiem BVM.",
      ],
      rpNote:
        "Prawdziwy klasyk szkoleniowy EMT/Paramedic w FiveM RP: odegraj precyzyjną wymianę chwytu (potylica + żuchwa), odessanie dróg oddechowych i zabranie uszkodzonego kasku dla lekarzy!",
    },
    commonMistakes: [
      "Zdejmowanie kasku w pojedynkę bez podparcia potylicy i żuchwy.",
      "Pozostawienie kasku mimo głośnego charczenia i niedrożności dróg oddechowych.",
      "Zignorowanie cieknącego paliwa pod gorącym motocyklem obok poszkodowanego.",
      "Brak zdjęcia lub rozcięcia kombinezonu w celu sprawdzenia miednicy/klatki (ukryty krwotok).",
      "Wyrzucenie pękniętego kasku zamiast przekazania go lekarzowi/LSPD.",
    ],
    relatedIds: ["cat15-potracenie-pieszego", "cat15-dachowanie", "cat15-osoba-nieprzytomna"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "nfpa_1500", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wypadek motocyklisty z urazem głowy i miednicy",
      priority: "Priorytet",
      units: ["Engine 18", "Rescue 18", "LSPD"],
      hazards: [
        "Uraz kręgosłupa szyjnego i niedrożność dróg oddechowych pod kaskiem",
        "Zapłon rozlanej benzyny na gorącym silniku",
        "Ukryty krwotok miedniczny pod grubą odzieżą",
        "Niebezpieczny ruch na krętej drodze Marlowe Drive",
      ],
      commandStructure: "Single Command (Marlowe Command — Fuel/Traffic Control + EMS Airway/Trauma)",
      agencies: ["SAFD", "EMS", "LSPD"],
      completionCriteria: [
        "Motocyklista bezpiecznie zabezpieczony (oddech, kręgosłup, miednica) i przewieziony Code 3.",
        "Kask przekazany z pacjentem do szpitala.",
        "Plama paliwa zneutralizowana, droga przekazana LSPD.",
      ],
    },
  },
  // =========================================================================
  // 15.16 — WYPADEK CIĘŻARÓWKI (HEAVY RESCUE & FUEL CONTAINMENT)
  // =========================================================================
  {
    id: "cat15-wypadek-ciezarowki",
    categoryId: "cat-15",
    code: "15.16",
    title: "Wypadek ciężarówki typu „jackknife” (Heavy Commercial Crash)",
    shortTitle: "Wypadek ciężarówki",
    badge: "Scenariusz RP • Krytyczny • Heavy Rescue / Diesel",
    standardType: "hybrid",
    trainingRequired: "Heavy Rescue, poduszki pneumatyczne (airbags) i ochrona cieków wodnych",
    tags: ["wypadek ciężarówki", "elysian island", "jackknife", "poduszki pneumatyczne", "diesel", "studzienka", "kabina", "terminal"],
    summary:
      "Złożony wypadek ciągnika siodłowego z naczepą („scyzoryk” / jackknife) na estakadzie portu Elysian Island. Naczepa przygniotła przód samochodu osobowego, a pęknięty zbiornik 150 galonów oleju napędowego cieknie w stronę studzienki portowej. Kierowca tira utknął wysoko w kabinie.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Wypadki z udziałem ciężarówek wymagają zupełnie innej skali sił niż zwykła kolizja osobówek. Masa naczepy może przekraczać 30 ton — zwykłe kliny i małe rozpieracze nie wystarczą do podniesienia ciężaru bez poduszek pneumatycznych (lifting airbags) i wzmocnionych podpór.",
      "Jednocześnie pojawia się zagrożenie ekologiczne: duży zbiornik paliwa (saddle tank) pęka na krawężniku i olej napędowy zaczyna spływać do kratki burzowej prowadzącej bezpośrednio do basenu portowego.",
      "Kierowca ciężarówki siedzi często 2 metry nad ziemią w uszkodzonej kabinie — do oceny jego stanu i zniesienia potrzebna jest krótka drabina lub pomost ratowniczy Squad 18.",
    ],
    purpose:
      "Przećwiczenie równoległego prowadzenia Heavy Rescue (podnoszenie i stabilizacja wielotonowego obciążenia), dostępu wysokościowego do kabiny TIR-a oraz natychmiastowego tamowania wycieku paliwa przy kratce burzowej.",
    whenToUse: [
      "Przy poważnych zdarzeniach drogowych w porcie Elysian Island, strefie przemysłowej lub na wiaduktach.",
      "Gdy istnieje potrzeba podniesienia przygniecionego pojazdu i ochrony wód portowych.",
    ],
    equipment: [
      { name: "Poduszki pneumatyczne wysokociśnieniowe (lifting airbags) + sterownik", note: "Podniesienie narożnika naczepy o kilka centymetrów" },
      { name: "Wzmocnione kliny drewniane (heavy cribbing) i podpory Paratech", note: "Zasada: Lift an inch, crib an inch!" },
      { name: "Zestaw hydrauliczny Heavy Duty + drabina przystawna 14 ft", note: "Dostęp do wysoko położonej kabiny ciągnika" },
      { name: "Tamy i poduszki sorbentowe + mata uszczelniająca studzienkę (drain blocker)", note: "Zatrzymanie diesla przed portem" },
      { name: "Linia pianowa 1.75\" w pogotowiu (na rozlewisko diesla)", note: "Ochrona przed zapłonem" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Wypadek ciężarówki (Jackknife)",
      nodes: [
        { id: "ht1", label: "Przyjazd na estakadę — blokada + lornetka HazMat", type: "start", detail: "Wykluczyć tablice HazMat na naczepie i sprawdzić manifest.", yesTo: "ht2" },
        { id: "ht2", label: "Rozdzielenie grup: Fuel Containment + Heavy Rescue", type: "process", detail: "Uszczelnić studzienkę matą przed zalaniem portu!", yesTo: "ht3" },
        { id: "ht3", label: "Stabilizacja naczepy i dostęp drabiną do kabiny", type: "process", detail: "Ocena kierowcy tira vs uwięzionego kierowcy sedana.", yesTo: "ht4" },
        { id: "ht4", label: "Czy naczepa uciska bezpośrednio kabinę osobówki?", type: "decision", yesTo: "ht5", noTo: "ht6" },
        { id: "ht5", label: "Lifting airbags + „Lift an inch, crib an inch”", type: "warning", detail: "Nigdy nie pracować pod ładunkiem opartym tylko na powietrzu!", yesTo: "ht6" },
        { id: "ht6", label: "Uwolnienie obu kierowców i przekazanie do EMS", type: "process", detail: "Szybki transport z oceną urazów zmiażdżeniowych.", yesTo: "ht7" },
        { id: "ht7", label: "Neutralizacja diesla i ciężki dźwig portowy", type: "end", detail: "Raport do Port Authority i służb środowiskowych." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie ładunku i natychmiastowa ochrona portu",
        desc: "Dowódca najpierw sprawdza naczepę (zwykły kontener z elektroniką, brak tablic HazMat) i widzi grubą strugę oleju napędowego biegnącą po asfalcie do kratki odpływowej. Pierwszym rozkazem jest rzucenie maty uszczelniającej i rękawów chłonnych.",
        checklist: [
          "Powiadomić dyspozytora portu (Port Authority) i służby środowiskowe.",
          "Zamknąć estakadę z obu stron razem z LSPD/SAHP.",
        ],
      },
      {
        title: "2. Stabilizacja „Jackknife” i dostęp do dwóch kabin",
        desc: "Dwóch ratowników stawia krótką drabinę przy kabinie ciężarówki, aby ocenić przytomnego kierowcę tira z urazem barku. Jednocześnie zespół techniczny stabilizuje koła i podpiera kąt przegiętej naczepy przed próbą uniesienia.",
        checklist: [
          "Rozłożyć naładowaną linię pianową (czuwanie ppoż. nad rozlewiskiem paliwa).",
          "Zabezpieczyć klinami wszystkie koła ciężarówki (nie polegać na hamulcu pneumatycznym).",
        ],
      },
      {
        title: "3. Kontrolowane podnoszenie (Lift an inch, crib an inch)",
        desc: "Aby uwolnić zakleszczoną deskę rozdzielczą przygniecionego sedana, strażacy układają stos stabilnego cribbingu i używają poduszki pneumatycznej do uniesienia krawędzi naczepy dokładnie o tyle, ile potrzeba — na każdy cal uniesienia wkładają natychmiast klin drewniany!",
        checklist: [
          "Zakaz wkładania rąk czy głowy pod obciążenie wiszące wyłącznie na poduszce powietrznej.",
          "Utrzymywać ścisłą dyscyplinę głosową operatora zaworów (Lift / Hold / Crib).",
        ],
      },
      {
        title: "4. Ewakuacja i kontrola zespołu zmiażdżenia",
        desc: "Jeśli noga kierowcy sedana była długo przygnieciona, paramedyk informuje szpital o ryzyku zespołu zmiażdżenia (Crush Syndrome) i szykuje dostęp do płynoterapii. Kierowca tira zjeżdża po drabinie w uprzęży z asekuracją.",
        checklist: [
          "Obaj pacjenci przekazani niezależnym zespołom EMS.",
        ],
      },
      {
        title: "5. Odessanie paliwa i przekazanie dźwigowi",
        desc: "Po uratowaniu ludzi miejsce przejmuje służba środowiskowa (przepompowanie reszty paliwa), Port Authority i ciężki holownik z dźwigiem.",
        checklist: [
          "Nie zwijać tam sorbentowych dopóki zbiornik nie zostanie opróżniony/zaklejony.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zasady — Heavy Rescue",
      items: [
        "Przebywanie pod naczepą podpartą jedynie poduszką pneumatyczną grozi natychmiastową śmiercią — ZAWSZE klinować (cribbing)!",
        "Potencjalne uwięzienie ładunku lub rozszczelnienie naczepy przy dużym przechyłu.",
        "Duży wyciek oleju napędowego i spływ do basenu portowego Elysian Island.",
        "Ryzyko upadku ratownika podczas wspinaczki po zaolejonych stopniach kabiny tira.",
      ],
    },
    rpExample: {
      title: "Elysian Island — „Złamany zestaw na estakadzie portu”",
      dispatch:
        "Major Commercial Crash, Terminal Overpass Ramp, Elysian Island. Jackknifed semi-truck pinning front of a compact car. Large diesel spill near storm drain. Both drivers injured.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 arriving Terminal overpass. Jackknifed 18-wheeler across both lanes, cargo placard check clear. Estimated 100 gallons diesel moving toward storm drain — deploying drain blocker immediately.”",
        "Squad 18: „Command, Heavy Rescue establishing lift zone. Airbags positioned, cribbing going in inch by inch. Zero crew under unsupported load.”",
        "Rescue 18: „Command, sedan driver extricated with lower leg crush injury, starting IV fluids per protocol, transporting Code 3. Truck driver descending ladder with shoulder injury.”",
      ],
      narrative: [
        "W porcie robi się gęsto od syren, ale każdy ma swój odcinek: dwóch strażaków buduje tamę z rękawów przed kratką burzową, a reszta spokojnie dźwiga róg naczepy cal po calu.",
        "Dopiero po pełnym zablokowaniu ciężaru klinami zespół hydrauliczny odcina słupek i wysuwa kierowcę sedana.",
      ],
      rpNote:
        "Scenariusz dla doświadczonej ekipy Station 18: użycie hasła „Lift an inch, crib an inch” oraz równoległe uszczelnianie studzienki przed olejem napędowym robi ogromne wrażenie realizmu w FiveM RP.",
    },
    commonMistakes: [
      "Brak natychmiastowego zabezpieczenia kratki ściekowej przed spływem diesla do wody.",
      "Praca pod naczepą uniesioną wyłącznie na poduszkach pneumatycznych bez cribbingu.",
      "Brak sprawdzenia tablic HazMat / listu przewozowego przed podejściem do naczepy.",
      "Próba wejścia do kabiny ciężarówki po mokrym zderzaku zamiast z zabezpieczonej drabiny.",
      "Brak powiadomienia Port Authority i służb środowiskowych.",
    ],
    relatedIds: ["cat15-pozar-ciezarowki", "cat15-wyciek-substancji-chemicznej", "cat15-katastrofa-budowlana"],
    sourceIds: ["nfpa_1670", "dot_erg", "fema_nims", "nhtsa_ems", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wypadek ciężarówki (jackknife) z Heavy Rescue i wyciekiem paliwa",
      priority: "Krytyczny",
      units: ["Engine 18", "Squad 18 (Heavy Rescue)", "Ladder 18", "Rescue 18", "Rescue 19", "Battalion 18", "LSPD / Port Authority"],
      hazards: [
        "Masa naczepy (>30 ton) grożąca zmiażdżeniem przy błędzie stabilizacji",
        "Duży wyciek oleju napędowego w pobliżu kanalizacji portowej",
        "Ryzyko upadku przy dostępie do wysokiej kabiny ciągnika",
        "Zespół zmiażdżenia u kierowcy osobówki",
      ],
      commandStructure: "Unified Command (Terminal Command — Heavy Rescue Group, HazMat/Spill Group, EMS Group)",
      agencies: ["SAFD", "EMS", "LSPD / SAHP", "Port Authority & Służby Środowiskowe", "Ciężki dźwig"],
      completionCriteria: [
        "Obaj kierowcy wydobyci i bezpiecznie przekazani do szpitala.",
        "Wyciek oleju napędowego powstrzymany przed kratką portową.",
        "Zabezpieczona estakada przekazana Port Authority i ciężkiemu dźwigowi.",
      ],
    },
  },

  // =========================================================================
  // 15.17 — OSOBA NIEPRZYTOMNA (UNKNOWN DOWN)
  // =========================================================================
  {
    id: "cat15-osoba-nieprzytomna",
    categoryId: "cat-15",
    code: "15.17",
    title: "Osoba nieprzytomna w miejscu publicznym (Unresponsive Person)",
    shortTitle: "Osoba nieprzytomna",
    badge: "Scenariusz RP • Priorytet • Medyczny / Overdose",
    standardType: "hybrid",
    trainingRequired: "Ocena ABCDE, wentylacja BVM i różnicowanie przyczyn (Nalokson / glukoza)",
    tags: ["nieprzytomna", "legion square", "przedawkowanie", "nalokson", "narcan", "hipoglikemia", "bsi", "szpilkowate źrenice"],
    summary:
      "Dorosły mężczyzna znaleziony nieprzytomny przy ławce na skraju Legion Square w nocy, o nieznanym czasie zdarzenia. Scenariusz ćwiczy bezpieczeństwo własne (igły/agresywni świadkowie), różnicowanie przyczyn (przedawkowanie opioidów vs hipoglikemia vs udar), wentylację BVM oraz właściwe podanie naloksonu (Narcan).",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "Wezwanie „osoba nieprzytomna” (Unresponsive / Man Down) nigdy nie pozwala zakładać z góry „na pewno pijany” — za takim obrazem może kryć się zatrzymanie krążenia, ciężka hipoglikemia, udar mózgu, uraz głowy lub przedawkowanie opioidów.",
      "Pierwsza zasada to bezpieczeństwo własne (Scene Safe): przeszukać wzrokowo okolice dłoni i kieszeni (ryzyko zakłucia igłą!) oraz upewnić się, że w pobliżu nie ma agresywnych osób lub broni — w razie wątpliwości zaczekać na LSPD.",
      "Szpilkowate źrenice i bardzo wolny oddech (np. 5/min) sugerują opioidy: kluczowe jest natychmiastowe wsparcie oddechu workiem BVM z tlenem, zanim jeszcze zadziała donosowy nalokson (Narcan).",
    ],
    purpose:
      "Utrwalenie systematycznej oceny osoby nieprzytomnej (AVPU -> ABCDE -> glikemia/źrenice), bezpieczeństwa przed zakłuciem oraz kontrolowanego podania naloksonu bez gwałtownego pobudzenia agresji pacjenta.",
    whenToUse: [
      "Codzienne wezwania EMS/First Responder w centrum (Legion Square, Strawberry, Hawick, Sandy Shores).",
      "Kiedy konieczne jest wykluczenie zatrzymania oddechu/krążenia i różnicowanie przedawkowania.",
    ],
    equipment: [
      { name: "Rękawiczki nitrylowe + pojemnik na ostre przedmioty (sharps container)", note: "Ochrona przed igłami i płynami ustrojowymi" },
      { name: "Worek samorozprężalny BVM z maską + tlen + rurka OPA/NPA", note: "Wentylacja ratunkowa przy < 8 oddechach/min" },
      { name: "Nalokson donosowy (Narcan 4 mg) zgodnie z uprawnieniami EMT/Paramedic", note: "Odwrócenie depresji oddechowej opioidów" },
      { name: "Glukometr + latarka diagnostyczna (penlight)", note: "Różnicowanie: cukier vs źrenice" },
      { name: "Monitor funkcji życiowych / pulsoksymetr", note: "Stałe śledzenie SpO2 i tętna" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Osoba nieprzytomna",
      nodes: [
        { id: "u1", label: "Scene Safe? (igły, ruch, agresja — LSPD?)", type: "start", detail: "Wzrokowy skan ziemi zanim uklękniesz!", yesTo: "u2" },
        { id: "u2", label: "Test świadomości (AVPU) + puls i oddech (max 10 s)", type: "process", detail: "Wołać głośno, potrząsnąć za barki.", yesTo: "u3" },
        { id: "u3", label: "Czy jest tętno na tętnicy szyjnej?", type: "decision", yesTo: "u4", noTo: "u5" },
        { id: "u5", label: "STOP — Protokół NZK (przejdź do scenariusza 15.18!)", type: "warning", detail: "Natychmiastowe RKO 30:2 i AED.", yesTo: "u8" },
        { id: "u4", label: "Oddech < 8/min lub charczący -> BVM + O2!", type: "process", detail: "NPA/OPA i 1 wdech co 5–6 s.", yesTo: "u6" },
        { id: "u6", label: "Źrenice szpilkowate / wywiad opioidów? Sprawdź cukier!", type: "decision", yesTo: "u7", noTo: "u8" },
        { id: "u7", label: "Podaj Narcan donosowo (1 dawka) — kontynuuj BVM", type: "process", detail: "Przygotuj się na wymioty lub gwałtowne pobudzenie!", yesTo: "u8" },
        { id: "u8", label: "Pozycja bezpieczna / monitorowanie i transport", type: "end", detail: "Przekazać do szpitala (nawet po wybudzeniu — ryzyko powrotu!)." },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczne podejście i skan otoczenia",
        desc: "Ratownicy wysiadają z Rescue 18 z latarkami. Przy ławce na Legion Square leży nieprzytomny mężczyzna — pod ławką widać zużytą strzykawkę. Strażak głośno ostrzega partnera („Igła pod prawą nogą!”) i prosi LSPD o zabezpieczenie otoczenia.",
        checklist: [
          "Założyć podwójne rękawiczki lub uważnie patrzeć, gdzie kładzie się kolana.",
          "Nie przeszukiwać kieszeni pacjenta gołą dłonią na oślep.",
        ],
      },
      {
        title: "2. Szybka ocena AVPU, oddechu i tętna",
        desc: "Pacjent nie reaguje na głos ani bodziec bólowy (Unresponsive). Puls na tętnicy szyjnej jest wyczuwalny (62/min), ale oddech jest płytki i rzadki (4–5 na minutę), usta lekko sine, SpO2 76%.",
        checklist: [
          "Natychmiast założyć rurkę nosowo-gardłową (NPA) i rozpocząć delikatną wentylację workiem BVM z tlenem.",
          "Upewnić się, że nie jest to uraz głowy (obejrzeć potylicę pod kątem krwi).",
        ],
      },
      {
        title: "3. Diagnostyka różnicowa (źrenice + glikemia)",
        desc: "Światło latarki pokazuje ekstremalnie zwężone (szpilkowate) źrenice. Glukometr z palca wykazuje prawidłowe 112 mg/dL — wyklucza to ciężką hipoglikemię.",
        checklist: [
          "Zebranie krótkiego wywiadu od przechodnia lub kolegi (co i kiedy brał, czy choruje na cukrzycę/padaczkę).",
        ],
      },
      {
        title: "4. Podanie naloksonu (Narcan) i gotowość na reakcję",
        desc: "Ratownik podaje dawkę 4 mg naloksonu do nozdrza, kontynuując spokojną wentylację BVM przez kolejne 2 minuty. Po chwili pacjent zaczyna kaszleć, kręci głową i gwałtownie łapie oddech — przygotować worek na wymioty i zachować spokojny dystans!",
        checklist: [
          "Nie podawać od razu nadmiernej liczby dawek, by nie wywołać ciężkiego zespołu odstawiennego i agresji.",
          "Spokojnym głosem wyjaśnić pacjentowi, kim jesteś i co się wydarzyło.",
        ],
      },
      {
        title: "5. Obserwacja i transport",
        desc: "Nalokson działa krócej niż wiele silnych opioidów (np. fentanyl) — po 30–60 minutach bezdech może wrócić! Należy silnie zalecić transport do szpitala, a przy ewentualnej odmowie postępować zgodnie z protokołem odmowy (AMA) w obecności świadka/LSPD.",
        checklist: [
          "Wrzucić zabezpieczoną igłę do pojemnika Sharps (lub przekazać policji do utylizacji).",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa (Scene Safe & Overdose)",
      items: [
        "Ryzyko zakłucia nieosłoniętą igłą podczas klękania lub badania kieszeni pacjenta.",
        "Gwałtowne pobudzenie, wymioty lub agresja pacjenta wybudzonego naloksonem.",
        "Nigdy nie lekceważyć „pijaka na ławce” — bez pomiaru tętna, oddechu i glukozy można przeoczyć zgon lub udar.",
        "Ryzyko wtórnego bezdechu po ustąpieniu krótkotrwałego działania Narcanu.",
      ],
    },
    rpExample: {
      title: "Legion Square — „Szpilkowate źrenice pod latarnią”",
      dispatch:
        "Unresponsive Person, Legion Square south walkway near Strawberry Ave. Przechodzień zgłasza mężczyznę leżącego bez ruchu przy ławce. Nieznany stan przytomności. Rescue 18, Engine 18, LSPD.",
      radio: [
        "Rescue 18: „Dispatch, Rescue 18 on scene. Adult male unresponsive, pinpoint pupils, respiratory rate 4 per minute, SpO2 76%. Carotid pulse present. Starting BVM ventilation, sharps noted on ground.”",
        "LSPD Adam-5: „Command, area secure, bystanders backed off. Moving stray needle out of work zone into sharps tube.”",
        "Rescue 18: „After 4mg intranasal Narcan and 2 minutes BVM, patient breathing spontaneously at 14/min, confused but alert. Preparing stretcher for observation transport to Pillbox Hill.”",
      ],
      narrative: [
        "Gdy mężczyzna otwiera oczy, próbuje gwałtownie usiąść i krzyczy. Paramedyk cofa się pół kroku, uspokaja go miękkim głosem i tłumaczy, że przed chwilą przestał oddychać.",
        "Po kilku minutach spokojnej rozmowy i tlenoterapii pacjent zgadza się pojechać do szpitala na dalszą obserwację.",
      ],
      rpNote:
        "W RP nie wolno „cudownie podać strzykawki i wstać po sekundzie”. Pokaż pełną kolejność: najpierw skan podłoża, sprawdzenie tętna, wentylacja BVM (bo bez tlenu sam lek nie oddycha!), test cukru i stopniowe wybudzenie.",
    },
    commonMistakes: [
      "Brak sprawdzenia ziemi pod kątem igieł przed klęknięciem.",
      "Podanie naloksonu BEZ wcześniejszego wsparcia oddechu (BVM).",
      "Pominięcie sprawdzenia tętna na tętnicy szyjnej (przeoczenie NZK!).",
      "Brak pomiaru glukozy — założenie, że każda osoba nieprzytomna to przedawkowanie.",
      "Pozostawienie wybudzonego pacjenta samego na ławce bez ostrzeżenia o powrocie bezdechu.",
    ],
    relatedIds: ["cat15-zatrzymanie-krazenia", "cat15-problemy-oddechowe", "cat15-alarm-czujnika-co"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
    scenarioMeta: {
      incidentType: "Osoba nieprzytomna (podejrzenie przedawkowania opioidów)",
      priority: "Priorytet",
      units: ["Rescue 18", "Engine 18 (First Responder)", "LSPD (wsparcie bezpieczeństwa)"],
      hazards: [
        "Niezabezpieczone igły i płyny ustrojowe w ciemnym zaułku",
        "Możliwość obecności agresywnych osób postronnych",
        "Zatrzymanie oddechu / przejście w NZK",
        "Gwałtowne pobudzenie i wymioty po podaniu naloksonu",
      ],
      commandStructure: "Single Unit / EMS Lead (Rescue 18 Paramedic + wsparcie Engine 18 i LSPD)",
      agencies: ["SAFD / EMS", "LSPD"],
      completionCriteria: [
        "Przywrócona wydolna wentylacja i ustabilizowane parametry życiowe.",
        "Zabezpieczona strzykawka w pojemniku Sharps.",
        "Pacjent przetransportowany na obserwację (lub udokumentowana odmowa AMA po wykluczeniu zagrożenia).",
      ],
    },
  },

  // =========================================================================
  // 15.18 — NAGŁE ZATRZYMANIE KRĄŻENIA (NZK / CPR & AED)
  // =========================================================================
  {
    id: "cat15-zatrzymanie-krazenia",
    categoryId: "cat-15",
    code: "15.18",
    title: "Nagłe zatrzymanie krążenia (Cardiac Arrest / CPR & AED)",
    shortTitle: "Zatrzymanie krążenia",
    badge: "Scenariusz RP • Krytyczny • AHA BLS / ALS",
    standardType: "hybrid",
    trainingRequired: "Certyfikacja CPR/AED (AHA BLS) i praca zespołowa (Pit-Crew CPR)",
    tags: ["zatrzymanie krążenia", "nzk", "rko", "cpr", "aed", "rockford plaza", "vf", "pit crew", "defibrylator"],
    summary:
      "58-letni mężczyzna zasłabł nagle w strefie gastronomicznej galerii Rockford Plaza — świadek wykonuje słabe uciski, pacjent ma oddech agonalny i brak tętna. Scenariusz ćwiczy zespołowe „Pit-Crew CPR” (100–120/min, 5–6 cm, pełna relaksacja), szybką analizę AED z defibrylacją (VF/pVT), zmianę uciskających co 2 minuty i przekazanie do ALS.",
    photoId: "cpr_aed_training",
    basicInfo: [
      "Nagłe zatrzymanie krążenia (NZK) to bezwzględny wyścig z czasem: każda minuta bez RKO i defibrylacji obniża szanse przeżycia o 7–10%. Oddech agonalny (rzadkie łapanie powietrza jak ryba) NIE jest prawidłowym oddechem i wymaga natychmiastowego startu ucisków!",
      "W modelu „Pit-Crew CPR” (wg AHA i współczesnych systemów EMS w USA) każda osoba ma przypisaną rolę — jeden ratownik uciska klatkę (100–120/min, głębokość 5–6 cm, pełne rozprężenie), drugi obsługuje drogi oddechowe i BVM, trzeci podłącza AED i pilnuje czasu zmian (co 2 minuty), a czwarty (Paramedic) szykuje dostęp IV/IO i adrenalinę.",
      "Minimalizowanie przerw w uciskach (Chest Compression Fraction > 80%) jest ważniejsze niż wszystko inne — nawet ładowanie AED i przygotowanie leków odbywa się bez przerywania masażu.",
    ],
    purpose:
      "Przećwiczenie wysokojakościowego RKO zgodnego z wytycznymi AHA, bezpiecznej defibrylacji AED („Everybody Clear!”), regularnej rotacji zmęczonych ratowników oraz płynnego przekazania do zespołu ALS.",
    whenToUse: [
      "Przy każdym wezwaniu „Cardiac Arrest / Not Breathing / Agonal Gasping” w przestrzeni publicznej lub domu.",
      "W trakcie obowiązkowych egzaminów praktycznych Akademii Station 18.",
    ],
    equipment: [
      { name: "Defibrylator AED / monitor-defibrylator ALS (elektrody dorosłe)", note: "Użyć natychmiast po odkryciu klatki" },
      { name: "Worek BVM + tlen + rurka OPA / maska krtaniowa (i-gel)", note: "Wentylacja 30:2 (lub 1 wdech co 6 s po zaawansowanych drogach)" },
      { name: "Parawan / koc prywatności + nożyce ratownicze", note: "Szybkie rozcięcie koszuli w galerii handlowej" },
      { name: "Zestaw ALS (Rescue 18 Paramedic): wkłucie IV/IO, adrenalina, amiodaron", note: "Zależnie od uprawnień RP" },
      { name: "Zegarek / stoper (Timekeeper)", note: "Kontrola cykli 2-minutowych i rotacji" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Nagłe zatrzymanie krążenia (AHA)",
      nodes: [
        { id: "ca1", label: "Scene Safe + potwierdzenie braku reakcji i tętna (< 10 s)", type: "start", detail: "Oddech agonalny = traktuj jako BRAK oddechu!", yesTo: "ca2" },
        { id: "ca2", label: "NATYCHMIASTOWY start RKO (100–120/min, 5–6 cm)", type: "process", detail: "Zmiana z gapiem w ciągu 2 sekund; rozciąć koszulę.", yesTo: "ca3" },
        { id: "ca3", label: "Nakleić elektrody AED i włączyć analizę rytmu", type: "process", detail: "Osuszyć pot przed naklejeniem! Nie dotykać przy analizie.", yesTo: "ca4" },
        { id: "ca4", label: "Rytm do defibrylacji (VF / bezpul. VT)?", type: "decision", yesTo: "ca5", noTo: "ca6" },
        { id: "ca5", label: "„WSZYSCY OD PACJENTA!” -> WYŁADOWANIE -> RKO!", type: "warning", detail: "Natychmiast wrócić do ucisków przez kolejne 2 minuty!", yesTo: "ca7" },
        { id: "ca6", label: "Brak wskazania do szoku -> kontynuuj RKO 2 min", type: "process", detail: "Paramedic wdraża dostęp IV/IO i adrenalinę.", yesTo: "ca7" },
        { id: "ca7", label: "Po 2 min zmiana uciskającego + ponowna analiza", type: "decision", detail: "Czy powróciło tętno i spontaniczny oddech (ROSC)?", yesTo: "ca8", noTo: "ca4" },
        { id: "ca8", label: "Opieka po-resuscytacyjna (ROSC) i szybki transport", type: "end", detail: "EKG 12-odprowadzeniowe, tlen, chłodzenie/OCH -> ER." },
      ],
    },
    steps: [
      {
        title: "1. Przejęcie od świadka i start Pit-Crew CPR",
        desc: "Świadek uciska klatkę zbyt płytko i za wolno. Ratownik 1 natychmiast klęka naprzeciwko, przejmuje uciski na środku mostka (tempo 110/min, pełna relaksacja), a Ratownik 2 rozcina koszulę i osusza spoconą klatkę piersiową.",
        checklist: [
          "Podziękować świadkowi i przekazać mu krótką opiekę ochroniarza (często jest w szoku).",
          "Upewnić się, że pacjent leży na twardej posadzce galerii.",
        ],
      },
      {
        title: "2. Podłączenie AED i bezpieczne wyładowanie",
        desc: "Ratownik 3 przykleja elektrody (prawy podobojczyk, lewa linia pachowa środkowa). AED przerywa na moment uciski i rozpoznaje migotanie komór (VF) — zalecany wstrząs! Wszyscy słyszą wyraźną komendę „CLEAR!” i wizualną kontrolę od głowy do stóp.",
        checklist: [
          "Odsunąć tlen z bezpośredniej okolicy klatki piersiowej przed wstrząsem (ryzyko iskry).",
          "Po wyładowaniu ZERO sprawdzania tętna — natychmiast wrócić do ucisków!",
        ],
      },
      {
        title: "3. Cykle 2-minutowe, wentylacja i rotacja",
        desc: "W trakcie 2 minut masażu Paramedic zakłada dostęp doszpikowy (IO) lub dożylny (IV), zabezpiecza drogi oddechowe i podaje pierwszą dawkę adrenaliny (1 mg zgodnie z protokołem ACLS). Dokładnie co 2 minuty następuje płynna zamiana osoby uciskającej (czas < 5 sekund!).",
        checklist: [
          "Nie hiperwentylować! Zbyt szybkie wdechy BVM zmniejszają powrót krwi do serca.",
          "Zapisywać czas każdego wyładowania i podanego leku.",
        ],
      },
      {
        title: "4. Powrót krążenia spontanicznego (ROSC)",
        desc: "Przy trzeciej analizie pacjent nie wymaga już szoku, zaczyna poruszać palcami, a na tętnicy szyjnej wyczuwalne jest mocne tętno 98/min! Zespół przerywa uciski, monitoruje SpO2, zakłada tlen i wykonuje 12-odprowadzeniowe EKG (podejrzenie zawału).",
        checklist: [
          "Przenieść pacjenta ostrożnie na nosze, mając cały czas przyklejone elektrody monitora.",
          "Zabezpieczyć parawan przed tłumem podczas ładowania.",
        ],
      },
      {
        title: "5. Raport do szpitala i debriefing",
        desc: "Transport odbywa się z pełnym pre-alertem „Post-ROSC Cardiac Arrest”. Po oddaniu pacjenta zespół przeprowadza krótkie omówienie (hot debrief) — akcje NZK mocno obciążają psychicznie ratowników.",
        checklist: [
          "Uzupełnić dane dla karty zdarzenia (czas upadku, czas pierwszego RKO, liczba wstrząsów, czas ROSC).",
        ],
      },
    ],
    table: {
      caption: "Parametry wysokiej jakości RKO (AHA BLS — dorośli)",
      headers: ["Parametr", "Standard AHA", "Częsty błąd w RP"],
      rows: [
        ["Częstość ucisków", "100–120 na minutę", "Zbyt wolne (< 80) lub chaotyczne (> 140)"],
        ["Głębokość", "5–6 cm (2–2.4 cala)", "Płytkie uciski bez odkształcenia klatki"],
        ["Relaksacja", "Pełne uniesienie po każdym ucisku", "Opieranie ciężaru ciała na mostku"],
        ["Przerwy (hands-off)", "Maksymalnie < 10 sekund", "Długie rozmowy przy odłączonym AED"],
        ["Rotacja uciskających", "Co 2 minuty (przy analizie)", "Jedna osoba uciska 10 minut do wyczerpania"],
      ],
    },
    safety: {
      level: "danger",
      title: "Bezpieczeństwo podczas defibrylacji",
      items: [
        "Dotknięcie pacjenta lub przewodzącej podłogi w chwili wyładowania grozi porażeniem ratownika.",
        "Tlen podawany z maski bezpośrednio na klatkę przy iskrze defibrylatora grozi pożarem!",
        "Spocona klatka piersiowa lub metalowy medalik / plaster nitrogliceryny obniżają skuteczność i parzą skórę.",
        "Każdy ratownik wymawia i sprawdza wzrokiem komendę „JA CZYSTY, TY CZYSTY, WSZYSCY CZYŚCI!” przed wciśnięciem SHOCK.",
      ],
    },
    rpExample: {
      title: "Rockford Plaza — „Upadek w strefie gastronomicznej”",
      dispatch:
        "Cardiac Arrest, Rockford Plaza Food Court, Burton. 58-letni mężczyzna stracił przytomność podczas obiadu, świadek prowadzi RKO. Engine 18, Rescue 18, ochrona galerii.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene food court. Confirmed cardiac arrest, bystander CPR in progress. Taking over compressions, pads on, AED charging.”",
        "Engine 18 Officer: „Analyzing... Shock advised! Everybody CLEAR — visually clear head to toe! Shocking now... Shock delivered, resume compressions immediately!”",
        "Rescue 18: „Command, cycle 3 analysis — organized rhythm, strong carotid pulse confirmed! ROSC achieved. Preparing 12-lead ECG and immediate transport to Pillbox Hill Cath Lab alert.”",
      ],
      narrative: [
        "Ochrona centrum handlowego szybko rozstawia parawan wokół stolików i prowadzi zszokowaną żonę na bok, gdzie jeden ze strażaków spokojnie zbiera wywiad o chorobach serca i lekach.",
        "W rytmie metronomu co 2 minuty uciskający zmieniają się płynnie bez zająknięcia, aż po trzecim wstrząsie na monitorze pojawia się regularny rytm i wyczuwalny puls.",
      ],
      rpNote:
        "To najważniejszy scenariusz medyczny w całym SOP. Pamiętaj: w RP odegraj oddech agonalny, zmianę ról co 2 minuty, osuszenie klatki, głośne „WSZYSCY OD PACJENTA” i brak przerywania ucisków bezpośrednio po wstrząsie!",
    },
    commonMistakes: [
      "Mylenie oddechu agonalnego z prawidłowym oddechem i opóźnienie startu RKO.",
      "Niesprawdzenie wzrokowe przed naciśnięciem przycisku wstrząsu (SHOCK).",
      "Sprawdzanie tętna natychmiast po wyładowaniu zamiast natychmiastowego powrotu do ucisków.",
      "Zbyt szybka i zbyt mocna wentylacja workiem BVM (hiperwentylacja).",
      "Brak osłonięcia pacjenta w miejscu publicznym i brak rozmowy z roztrzęsioną rodziną.",
    ],
    relatedIds: ["cat15-osoba-nieprzytomna", "cat15-problemy-oddechowe", "cat15-potracenie-pieszego"],
    sourceIds: ["aha_cpr", "redcross", "nhtsa_ems", "safd_rp"],
    scenarioMeta: {
      incidentType: "Nagłe zatrzymanie krążenia (NZK / RKO + AED)",
      priority: "Krytyczny",
      units: ["Engine 18 (BLS First Responder)", "Rescue 18 (ALS Paramedic)", "Ochrona obiektu / LSPD (tłum)"],
      hazards: [
        "Porażenie ratownika przy niezabezpieczonym wyładowaniu AED",
        "Ryzyko zapłonu tlenu przy nieprawidłowym odsunięciu maski",
        "Zmęczenie uciskającego obniżające jakość masażu serca",
        "Stres emocjonalny rodziny i gapiów w galerii",
      ],
      commandStructure: "Pit-Crew Medical Lead (Paramedic jako kierownik zespołu resuscytacyjnego)",
      agencies: ["SAFD", "EMS (ALS)", "Ochrona centrum / LSPD"],
      completionCriteria: [
        "Osiągnięty ROSC (lub decyzja lekarza/protokół zakończenia zgonu w razie niepowodzenia).",
        "Pełny raport z czasem upadku, liczbą wstrząsów i lekami przekazany do szpitala.",
        "Uporządkowanie sprzętu i krótkie wsparcie psychiczne dla załogi/rodziny.",
      ],
    },
  },

  // =========================================================================
  // 15.19 — OSOBA Z PROBLEMAMI ODDECHOWYMI
  // =========================================================================
  {
    id: "cat15-problemy-oddechowe",
    categoryId: "cat-15",
    code: "15.19",
    title: "Ostra duszność — astma / anafilaksja (Respiratory Distress)",
    shortTitle: "Problemy oddechowe",
    badge: "Scenariusz RP • Priorytet • Medyczny / Airway",
    standardType: "hybrid",
    trainingRequired: "Podstawowe i zaawansowane zarządzanie dusznością (EMT vs Paramedic)",
    tags: ["duszność", "astma", "anafilaksja", "morningwood", "spo2", "tripod", "inhalator", "epipen", "nebulizacja"],
    summary:
      "34-letnia kobieta w mieszkaniu w Morningwood w pozycji trójnoga (tripod), mówiąca pojedynczymi słowami, ze słyszalnym świstem wydechowym, sinicą warg i SpO2 84%. Scenariusz ćwiczy wykluczenie anafilaksji (wywiad z alergenów!), wsparcie własnym inhalatorem/nebulizacją i czujność na cichą klatkę piersiową (grożący bezdech).",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "Ostra duszność może błyskawicznie przejść z etapu „świszczący oddech” w śmiertelnie groźną „ciszę nad płucami” (silent chest) oznaczającą całkowity skurcz oskrzeli i zatrzymanie wymiany gazowej.",
      "Bardzo ważne jest rozróżnienie napadu astmy od ciężkiej reakcji anafilaktycznej (np. po zjedzeniu orzeszków lub użądleniu!): jeśli pojawiają się pokrzywka, obrzęk warg/języka lub spadek ciśnienia, priorytetem Paramedic (lub EMT z auto-strzykawką) jest domięśniowa adrenalina (EpiPen).",
      "Pacjenta w ciężkiej duszności NIE wolno kłaść płasko na wznak — sam intuicyjnie przyjmuje pozycję siedzącą lub pochyloną do przodu (tripod), która pomaga mięśniom pomocniczym w oddychaniu.",
    ],
    purpose:
      "Przećwiczenie spokojnego prowadzenia pacjenta w panice oddechowej, różnicowania astmy vs anafilaksji, wyraźnego rozdziału zakresu EMT (pomoc w inhalatorze/tlen) vs Paramedic (nebulizacja/adrenalina) oraz szybkiej gotowości do BVM.",
    whenToUse: [
      "Wezwania domowe i restauracyjne dotyczące silnego kaszlu, świstów, obrzęku twarzy lub ataku astmy.",
      "Podczas szkoleń EMS z prawidłowej komunikacji i uspokajania pacjenta.",
    ],
    equipment: [
      { name: "Maska tlenowa z rezerwuarem (NRB 10–15 L/min) + pulsoksymetr", note: "Szybkie podniesienie saturacji" },
      { name: "Stetoskop i mankiet do ciśnienia", note: "Osłuchanie świstów (lub ciszy!) i kontrola BP" },
      { name: "Inhalator własny pacjenta (EMT) / zestaw nebulizacyjny albuterol (Paramedic)", note: "Zależnie od zakresu uprawnień" },
      { name: "Auto-strzykawka z adrenaliną (EpiPen 0.3 mg) — w razie anafilaksji", note: "Udo boczne (IM) przy obrzęku/wysypce" },
      { name: "Worek BVM w zasięgu ręki", note: "Na wypadek wyczerpania oddechowego" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Ostra duszność",
      nodes: [
        { id: "rd1", label: "Wejście do mieszkania — pozycja tripod, sinica warg", type: "start", detail: "NIE kłaść pacjenta płasko!", yesTo: "rd2" },
        { id: "rd2", label: "Tlen o wysokim przepływie (NRB) + pulsoksymetr + wywiad", type: "process", detail: "Pytania krótkie (tak/nie): astma? alergia? posiłek?", yesTo: "rd3" },
        { id: "rd3", label: "Czy są objawy anafilaksji (obrzęk warg, pokrzywka, spadek BP)?", type: "decision", yesTo: "rd4", noTo: "rd5" },
        { id: "rd4", label: "ADRENALINA IM (EpiPen) + szybki transport ALS!", type: "warning", detail: "Priorytet przy obrzęku gardła lub reakcji ogólnoustrojowej.", yesTo: "rd6" },
        { id: "rd5", label: "Astma: asysta przy inhalatorze / nebulizacja albuterolu", type: "process", detail: "Spokojne prowadzenie oddechu, osłuch płuc.", yesTo: "rd6" },
        { id: "rd6", label: "Czy oddech słabnie / pojawia się senność lub cisza?", type: "decision", yesTo: "rd7", noTo: "rd8" },
        { id: "rd7", label: "Wspomaganie wentylacji BVM + priorytet Code 3", type: "warning", detail: "Grożące zatrzymanie oddechu!", yesTo: "rd8" },
        { id: "rd8", label: "Transport w pozycji siedzącej i monitorowanie SpO2", type: "end", detail: "Przekazanie w ER z listą podanych leków." },
      ],
    },
    steps: [
      {
        title: "1. Pierwsze spojrzenie i nieprzerywanie pozycji tripod",
        desc: "Pacjentka siedzi na brzegu sofy oparta dłońmi o kolana. Oddycha płytko (32/min), słychać głośny świst. Ratownik siada na jej poziomie, daje maskę tlenową z rezerwuarem (15 L/min) i tłumaczy, że zaraz pomoże.",
        checklist: [
          "Zadawać tylko krótkie pytania, by nie męczyć pacjentki mówieniem (informacje dodatkowe od współlokatora!).",
          "Obejrzeć szyję, usta i nadgarstki w poszukiwaniu pokrzywki lub obrzęku.",
        ],
      },
      {
        title: "2. Wykluczenie anafilaksji i osłuch",
        desc: "Współlokator potwierdza, że pacjentka ma ciężką astmę, skończył jej się inhalator, a 20 minut temu nie jadła orzechów ani nie przyjmowała nowych leków. Osłuch wykazuje wyraźne świsty obustronne, SpO2 84%, BP 138/88 — brak pokrzywki i obrzęku warg.",
        checklist: [
          "Wykrycie pokrzywki/spadku ciśnienia natychmiast zmieniałoby postępowanie na adrenalinę (anafilaksja).",
          "Odnotować, czy klatka pracuje symetrycznie (wykluczyć odmę opłucnową!).",
        ],
      },
      {
        title: "3. Farmakoterapia i spokojny oddech",
        desc: "Paramedic (ALS) uruchamia nebulizator z lekiem rozszerzającym oskrzela (albuterol) podłączony do tlenu. Ratownik towarzyszący prowadzi wolniejszy rytm oddychania spokojnym głosem („powoli nosem, spokojny wydech”).",
        checklist: [
          "W zespole czysto BLS (EMT) sprawdzić ważność własnego inhalatora pacjenta lub wezwać pilnie ALS.",
          "Zawsze mieć pod ręką worek BVM na wypadek nagłego zmęczenia mięśni oddechowych.",
        ],
      },
      {
        title: "4. Ocena poprawy i transport w pozycji siedzącej",
        desc: "Po 5 minutach świsty łagodnieją, SpO2 rośnie do 94%, pacjentka wypowiada już 4–5 słów na jednym oddechu. Transport do szpitala odbywa się na podniesionych noszach (pozycja półsiedząca), nigdy na płasko!",
        checklist: [
          "Zanotować wyjściowe i końcowe parametry (SpO2, RR, HR, BP) oraz dokładną godzinę leku.",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapki przy ostrej duszności",
      items: [
        "„Cisza nad płucami” po wcześniejszych świstach to NIE poprawa — to dramatyczne pogorszenie (brak przepływu powietrza)!",
        "Położenie pacjenta na płasko pogłębia panikę i duszność.",
        "Zbyt późne rozpoznanie anafilaksji ukrytej pod maską „ataku astmy”.",
        "Histeryczne pytania do duszącego się pacjenta potęgują niedotlenienie.",
      ],
    },
    rpExample: {
      title: "Morningwood — „Pusty inhalator i SpO2 84%”",
      dispatch:
        "Difficulty Breathing, 314 Morningwood Blvd, Apt 2B. 34-letnia kobieta z ciężką dusznością, mówi pojedynczymi słowami. Współlokator mówi, że jej inhalator jest pusty. Rescue 18.",
      radio: [
        "Rescue 18: „Dispatch, Rescue 18 on scene. Adult female in tripod position, audible wheezing, SpO2 84%, speaking 1-2 word sentences. No hives or lip swelling — ruling out anaphylaxis.”",
        "Rescue 18: „Paramedic initiating nebulized albuterol with supplemental oxygen. Reassessing breath sounds in 3 minutes.”",
        "Rescue 18: „Pillbox ER, Rescue 18 inbound non-emergent upgrade to priority. SpO2 improved to 94% after neb, calmer work of breathing, transport upright.”",
      ],
      narrative: [
        "Współlokator podaje pustą buteleczkę inhalatora. Gdy jeden ratownik zakłada nebulizator, drugi delikatnie prosi współlokatora o przygotowanie listy leków i kurtki pacjentki.",
        "Po kilku minutach miękka para leku rozluźnia oskrzela, sinica ust znika i kobieta w końcu oddycha bez paniki.",
      ],
      rpNote:
        "Świetny scenariusz do pokazania różnicy kompetencji w SAFD: EMT podaje tlen i asystuje przy własnym leku pacjenta, natomiast Paramedic (ALS) prowadzi nebulizację i ewentualną adrenalinę.",
    },
    commonMistakes: [
      "Ułożenie duszącego się pacjenta płasko na noszach lub kanapie.",
      "Zasypywanie pacjentki długimi pytaniami zamiast pytać współlokatora.",
      "Brak sprawdzenia skóry/ust pod kątem anafilaksji (wykluczenie alergenu).",
      "Mylenie nagłego zniknięcia świstów (wyczerpanie!) z wyzdrowieniem.",
      "Brak przygotowanego BVM na wypadek bezdechu.",
    ],
    relatedIds: ["cat15-osoba-nieprzytomna", "cat15-zatrzymanie-krazenia", "cat15-alarm-czujnika-co"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "redcross", "safd_rp"],
    scenarioMeta: {
      incidentType: "Ostra niewydolność oddechowa (astma / różnicowanie z anafilaksją)",
      priority: "Priorytet",
      units: ["Rescue 18 (ALS Paramedic)", "Engine 18 (wsparcie BLS opcjonalnie)"],
      hazards: [
        "Błyskawiczna progresja do bezdechu i zatrzymania krążenia",
        "Nierozpoznana anafilaksja",
        "Głęboka panika pacjenta utrudniająca współpracę",
      ],
      commandStructure: "EMS Single Unit Lead (Paramedic)",
      agencies: ["SAFD / EMS"],
      completionCriteria: [
        "Poprawa saturacji i zmniejszenie wysiłku oddechowego (lub bezpieczne wsparcie BVM).",
        "Wykluczenie anafilaksji / podanie właściwego leku.",
        "Przekazanie do ER z kompletną historią parametrów.",
      ],
    },
  },

  // =========================================================================
  // 15.20 — WYCIEK GAZU ZIEMNEGO (NATURAL GAS LEAK)
  // =========================================================================
  {
    id: "cat15-wyciek-gazu",
    categoryId: "cat-15",
    code: "15.20",
    title: "Wyciek gazu ziemnego z uszkodzonej rury (Natural Gas Leak)",
    shortTitle: "Wyciek gazu",
    badge: "Scenariusz RP • Krytyczny • HazMat / LEL",
    standardType: "hybrid",
    trainingRequired: "Detekcja gazów (4-gas LEL), strefy wykluczenia i wyłączanie źródeł zapłonu",
    tags: ["wyciek gazu", "paleto bay", "sandy shores", "lel", "koparka", "merkaptan", "iskra", "ewakuacja"],
    summary:
      "Podczas robót ziemnych w dzielnicy mieszkalnej Paleto Bay koparka uszkodziła podziemne żółte przyłącze gazu ziemnego. Słychać głośny syk i czuć silny zapach zgniłych jaj (merkaptan). Scenariusz ćwiczy podejście nawietrzne, zakaz syren/iskier/włączników światła, pomiary LEL oraz ewakuację trzech przecznic.",
    photoId: "gas_detector",
    basicInfo: [
      "Gaz ziemny (głównie metan) jest lżejszy od powietrza i w czystej postaci bezwonny — dodaje się do niego merkaptan (zapach zgniłych jaj), by umożliwić szybkie wykrycie. W stężeniu 5–15% objętości w powietrzu (granice wybuchowości LEL–UEL) jedna iskra z włącznika światła, dzwonka do drzwi czy silnika radiowozu wystarczy do zniszczenia całego domu!",
      "Pierwsza zasada przy wycieku ulicznym to NIE podjeżdżać nad dziurę w ziemi, wyłączyć syreny i stawać daleko nawietrznie (100–150 m). Jeśli rura została tylko przerwana i gaz NIE pali się — NIGDY nie zatykać jej nieprofesjonalnie ani nie uruchamiać zapłonów.",
      "Do bezpiecznego zamknięcia głównego zaworu sieciowego wzywa się pogotowie gazowe (Gas Utility). Strażacy ewakuują okoliczne posesje i monitorują stężenie LEL w piwnicach oraz sąsiednich domach.",
    ],
    purpose:
      "Utrwalenie żelaznych zasad bezpieczeństwa przy wycieku gazu ziemnego: całkowita eliminacja źródeł zapłonu, właściwy odczyt 4-gas detektora (LEL), wyznaczenie szerokiej strefy ewakuacji i współpraca z pogotowiem gazowym.",
    whenToUse: [
      "Przy przerwaniu rury podczas prac koparkowych lub zgłoszeniach silnego zapachu gazu w mieszkaniu/na ulicy.",
      "W trakcie ćwiczeń Station 18 z detekcji atmosfery i procedur HazMat Awareness.",
    ],
    equipment: [
      { name: "Detektor wielogazowy (4-gas: LEL, O2, CO, H2S)", note: "Włączyć na świeżym powietrzu (zeroing)!" },
      { name: "Pełne PPE strukturalne + SCBA (gotowe przed wejściem do strefy)", note: "Ochrona przed chwilowym zapłonem/niedotlenieniem" },
      { name: "Linia gaśnicza 1.75\" (zabezpieczenie gotowe poza strefą gorącą)", note: "Tylko do ochrony życia/ewakuacji, NIE do gaszenia wolnego płomienia bez odcięcia" },
      { name: "Klucz gazowy (tylko dla zaworów licznikowych poza strefą zagrożenia)", note: "Sieć główną zamyka wyłącznie Gas Utility!" },
      { name: "Taśma zagrożenia i megafon", note: "Szybka ewakuacja bez używania dzwonków do drzwi" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Wyciek gazu ziemnego",
      nodes: [
        { id: "ga1", label: "Zatrzymanie 100–150 m nawietrznie — ZERO syren/flary!", type: "start", detail: "Wyłączyć silnik jeśli blisko; zakaz telefonów/radiotelefonów w strefie.", yesTo: "ga2" },
        { id: "ga2", label: "Powiadomić Gas Utility + LSSD (blokada ruchu)", type: "process", detail: "Wykluczyć iskry od przejeżdżających aut.", yesTo: "ga3" },
        { id: "ga3", label: "Wyznaczenie strefy i pomiar 4-gas LEL od krawędzi", type: "process", detail: "Zbliżać się z wiatrem i sprawdzać odczyty.", yesTo: "ga4" },
        { id: "ga4", label: "Czy LEL ≥ 10% w pobliżu domów lub słychać głośny syk?", type: "decision", yesTo: "ga5", noTo: "ga6" },
        { id: "ga5", label: "Ewakuacja 3 przecznic (bez dzwonków i włączników!)", type: "warning", detail: "Pukać ręką w drzwi! Otworzyć okna wychodząc tylko jeśli bezpiecznie.", yesTo: "ga7" },
        { id: "ga6", label: "Zabezpieczenie wykopu i oczekiwanie na gazowników", type: "process", detail: "Sprawdzać sąsiednie studzienki i piwnice.", yesTo: "ga7" },
        { id: "ga7", label: "Czy Gas Utility odcięło dopływ i LEL spadło do 0%?", type: "decision", yesTo: "ga8", noTo: "ga6" },
        { id: "ga8", label: "Sprawdzenie wszystkich ewakuowanych domów i powrót", type: "end", detail: "Zapis raportu, zgoda gazowników na wejście mieszkańców." },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczne zatrzymanie i wyeliminowanie iskier",
        desc: "Już z daleka czuć ostry zapach merkaptanu. Engine 18 zatrzymuje się 120 m po stronie nawietrznej (zgodnie z ruchem wiatru od wozu w stronę wykopu), wyłącza syreny i prosi operatora koparki o natychmiastowe zgaszenie maszyny... albo bezpieczne odejście z niej, jeśli maszyna już pracuje w chmurze gazu (nie odpalać jej ponownie!).",
        checklist: [
          "ZAKAZ używania flar drogowych (drogowych rac) do blokowania ulicy!",
          "Nie wjeżdżać radiowozami LSSD w obręb strefy wykluczenia.",
        ],
      },
      {
        title: "2. Ewakuacja bez dzwonków i przełączników",
        desc: "Strażacy i policjanci obchodzą sąsiednie domy od strony zawietrznej, głośno pukając pięścią w drzwi i wołając przez megafon. Mieszkańcom zabrania się włączania/wyłączania światła, zapalania papierosów i odpalania samochodów z podjazdu.",
        checklist: [
          "Wyprowadzić wszystkich mieszkańców (również z psami i seniorami) do strefy zimnej poza skrzyżowaniem.",
          "Natychmiast wykluczyć obecność osób w piwnicach i sklepach naprzeciwko wykopu.",
        ],
      },
      {
        title: "3. Monitorowanie detektorem 4-gas (LEL)",
        desc: "Dwóch strażaków w pełnym PPE i SCBA (maska założona przy wyjściu w strefę ciepłą/gorącą) idzie od strefy czystej w stronę wykopu, notując odczyty %LEL na trawniku, wzdłuż fundamentów oraz przy kratkach ściekowych.",
        checklist: [
          "Pamiętać: przy ≥ 10% LEL bezwzględna ewakuacja; przy ≥ 20% LEL natychmiastowe wycofanie z budynku!",
          "Gaz może wędrować wzdłuż przewodów kanalizacyjnych i rur pod asfaltem do domów stojących dalej.",
        ],
      },
      {
        title: "4. Zamknięcie przez Gas Utility i przewietrzanie",
        desc: "Pogotowie gazowe lokalizuje zasuwę uliczną poza strefą zapłonu i zamyka dopływ. Po ustaniu syku strażacy ponownie sprawdzają detektorem każdy ewakuowany dom oraz jego piwnicę.",
        checklist: [
          "Jeśli zapłon gazu wystąpiłby wcześniej: NIE gasić płomienia przed odcięciem zaworu (chłodzić tylko sąsiedztwo!).",
        ],
      },
      {
        title: "5. Powrót mieszkańców i dokumentacja",
        desc: "Dopiero po uzyskaniu 0% LEL we wszystkich pomieszczeniach i pisemnym potwierdzeniu ze strony technika gazowego mieszkańcy wracają do domów. Spisuje się dane firmy budowlanej wykonującej wykop.",
        checklist: [
          "Poinformować lokatorów, by w razie ponownego zapachu dzwonili z zewnątrz budynku.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Żelazne zakazy przy wycieku gazu ziemnego",
      items: [
        "ZERO flar pirotechnicznych, zapalniczek, telefonów komórkowych i iskier w strefie gorącej!",
        "ZERO wciskania dzwonków do drzwi i pstrykania włącznikami światła w zadymionym/zagazowanym domu!",
        "ZERO parkowania wozów z pracującym silnikiem nad studzienkami i w chmurze gazu!",
        "Nie zamykać na siłę uszkodzonej głównej rury pod ciśnieniem bez przeszkolonych gazowników (Gas Utility).",
      ],
    },
    rpExample: {
      title: "Paleto Bay — „Łyżka koparki w żółtej rurze”",
      dispatch:
        "Natural Gas Leak — Active Rupture, 145 Duluoz Avenue, Paleto Bay. Ekipa remontowa przebiła rurę gazową podczas kopania. Głośny syk, bardzo silny zapach merkaptanu. Engine 18, Battalion 18, LSSD, Gas Utility.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 staged 400 feet upwind. Loud hissing heard from trench, strong mercaptan odor. No flares, no vehicles inside 150-meter hot zone. Requesting immediate Gas Utility emergency response and LSSD roadblocks.”",
        "Engine 18 Officer: „Crew taking 4-gas readings along foundation edges. Knocking by hand only — do NOT ring doorbells or flip light switches. Evacuating three blocks downwind.”",
        "Gas Utility Tech: „Command, street main valve shut and locked. No audible flow.”",
        "Engine 18: „Re-checked adjacent basements — 0% LEL across all meters. Safe to release residents back to homes.”",
      ],
      narrative: [
        "Właściciel pobliskiego warsztatu próbuje odpalić auto na podjeździe, żeby „wyjechać z zagrożenia” — policjant i strażak błyskawicznie powstrzymują go przed przekręceniem kluczyka i wyprowadzają pieszo.",
        "Po zabezpieczeniu wykopu przez ekipę gazową załoga metodycznie sprawdza trzy sąsiednie piwnice, zanim zezwoli na powrót rodzin.",
      ],
      rpNote:
        "W FiveM RP ten scenariusz genialnie sprawdza znajomość realnych nawyków: nie wciskaj dzwonka, nie rzucaj czerwonej flary drogowej, nie pozwalaj odpalać aut na podjeździe i odczytaj realistyczny poziom %LEL.",
    },
    commonMistakes: [
      "Rozstawienie płonących flar drogowych przy wycieku gazu (!).",
      "Wjechanie radiowozem lub wozem gaśniczym prosto pod rozkopaną rurę.",
      "Używanie dzwonka do drzwi lub pstrykanie światłem podczas sprawdzania sąsiedniego domu.",
      "Brak sprawdzenia sąsiednich piwnic i studzienek (gaz migruje pod ziemią!).",
      "Zezwolenie mieszkańcom na powrót przed potwierdzeniem 0% LEL przez detektor i gazowników.",
    ],
    relatedIds: ["cat15-alarm-czujnika-co", "cat15-wyciek-substancji-chemicznej", "cat15-pozar-stacji-benzynowej"],
    sourceIds: ["dot_erg", "osha_hazwoper", "nfpa_704", "fema_nims", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wyciek gazu ziemnego (uszkodzenie sieci ulicznej)",
      priority: "Krytyczny",
      units: ["Engine 18", "Squad 18 / HazMat (4-gas)", "Rescue 18 (gotowość)", "Battalion 18", "LSSD", "Gas Utility"],
      hazards: [
        "Wybuchowa mieszanka metanu z powietrzem (5–15% LEL–UEL)",
        "Źródła zapłonu (dzwonki, stacyjki, flary, włączniki światła)",
        "Migracja gazu wzdłuż rur i studzienek do piwnic",
        "Utrata przytomności przy wysokim stężeniu (wypieranie tlenu)",
      ],
      commandStructure: "Unified Command (Duluoz Command — SAFD + LSSD + Gas Utility)",
      agencies: ["SAFD", "LSSD (ewakuacja i blokada ruchu)", "Gas Utility (odcięcie zasuwy)", "EMS (gotowość)"],
      completionCriteria: [
        "Główny zawór odcięty przez pogotowie gazowe, ustanie syku.",
        "Potwierdzone 0% LEL we wszystkich sprawdzanych domach, piwnicach i studzienkach.",
        "Ewakuowani mieszkańcy bezpiecznie wrócili do swoich posesji.",
      ],
    },
  },
  // =========================================================================
  // 15.21 — ALARM CZUJNIKA TLENKU WĘGLA (CO)
  // =========================================================================
  {
    id: "cat15-alarm-czujnika-co",
    categoryId: "cat-15",
    code: "15.21",
    title: "Alarm czujnika tlenku węgla (Carbon Monoxide Detector)",
    shortTitle: "Alarm czujnika CO",
    badge: "Scenariusz RP • Priorytet • Cichy zabójca",
    standardType: "hybrid",
    trainingRequired: "Wejście w pełnym SCBA przy atmosferze nieznanej i obsługa detektora CO",
    tags: ["tlenek węgla", "czad", "co", "hawick", "mirror park", "scba", "generator", "piec", "wentylacja ppa"],
    summary:
      "Nocny alarm czujnika tlenku węgla w mieszkaniu przyziemia kamienicy w Hawick — trzy osoby skarżą się na ból głowy, nudności i zawroty głowy. Przyczyną okazuje się niesprawny komin pieca i generator pracujący w przyległym garażu. Kluczem jest bezwzględne wejście w SCBA (nigdy „tylko na chwilkę bez maski”!).",
    photoId: "gas_detector",
    basicInfo: [
      "Tlenek węgla (CO) to tzw. „cichy zabójca”: bezbarwny, bezwonny i pozbawiony smaku gaz, powstający przy niepełnym spalaniu paliw (piec gazowy, kominek, silnik spalinowy generatora w zamkniętym garażu).",
      "Najgroźniejszy nawyk w RP to wchodzenie bez aparatu SCBA „bo to tylko czujnik, pewnie padła bateria”. Dopóki detektor wielogazowy nie potwierdzi poziomu tlenku węgla w całym lokalu (w tym w kotłowni i garażu), każde zgłoszenie CO z objawami chorobowymi traktuje się jako atmosferę potencjalnie śmiertelną (IDLH).",
      "Warto pamiętać o mylących objawach: ból głowy, mdłości, osłabienie i senność u kilku domowników jednocześnie („jak zbiorowa grypa”) to podręcznikowy obraz zatrucia czadem!",
    ],
    purpose:
      "Nauczenie bezkompromisowej dyscypliny ochrony dróg oddechowych (SCBA przy CO), szybkiej ewakuacji całej rodziny na świeże powietrze, lokalizacji źródła emisji oraz bezpiecznego przewietrzenia do poziomu < 10 ppm.",
    whenToUse: [
      "Przy zgłoszeniach pikającego czujnika CO (z objawami u domowników lub bez).",
      "Kiedy kilka osób w jednym budynku jednocześnie zgłasza zawroty głowy i mdłości.",
    ],
    equipment: [
      { name: "Pełne PPE + aparat SCBA (założony przed progiem!)", note: "Obowiązkowe przy podejrzeniu podwyższonego CO" },
      { name: "Detektor wielogazowy (4-gas z sensorem CO w ppm)", note: "Wyzerować na świeżym powietrzu przed wejściem" },
      { name: "Pulsoksymetr / CO-oksymetr (SpCO — jeśli dostępny) + tlen 15 L/min", note: "Zwykłe SpO2 może być fałszywie wysokie przy CO!" },
      { name: "Wentylator oddymiający PPA", note: "Przewietrzenie po wyłączeniu źródła spalania" },
      { name: "Zawieszka / kartka „Red Tag” (zakaz używania pieca)", note: "Ostrzeżenie dla lokatorów i właściciela" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Alarm czujnika CO",
      nodes: [
        { id: "co1", label: "Przyjazd — ewakuować rodzinę na zewnątrz", type: "start", detail: "Wywiad: objawy grypopodobne u 3 osób!", yesTo: "co2" },
        { id: "co2", label: "Zespół Rescue 18 -> tlen 15 L/min (NRB) dla domowników", type: "process", detail: "Nie ufać zwykłemu SpO2 przy zatruciu CO!", yesTo: "co3" },
        { id: "co3", label: "Wejście roty w PEŁNYM SCBA + detektor 4-gas", type: "warning", detail: "Nigdy nie wchodzić bez maski „tylko rzucić okiem”!", yesTo: "co4" },
        { id: "co4", label: "Odczyt CO ≥ 35 ppm / wysoki (np. 180 ppm)?", type: "decision", yesTo: "co5", noTo: "co7" },
        { id: "co5", label: "Zlokalizować i wyłączyć źródło (piec + generator!)", type: "process", detail: "Sprawdzić przyległy garaż i sąsiednie mieszkania!", yesTo: "co6" },
        { id: "co6", label: "Wentylacja PPA + pomiar CO aż spadnie < 10 ppm", type: "process", detail: "Wykluczyć cofanie się spalin do mieszkania wyżej.", yesTo: "co8" },
        { id: "co7", label: "Sprawdzić baterie czujnika i inne lokale", type: "process", detail: "Częsty fałszywy alarm przy końcu żywotności sensora.", yesTo: "co8" },
        { id: "co8", label: "Oznaczenie pieca „Nie uruchamiać” i raport", type: "end", detail: "Zakaz powrotu do czasu przeglądu kominiarskiego/serwisu." },
      ],
    },
    steps: [
      {
        title: "1. Natychmiastowa ewakuacja i tlenoterapia",
        desc: "Jeszcze przed wejściem strażaków do kamienicy wyprowadza się na chodnik 3 domowników (rodziców i dziecko), którzy uskarżają się na ból głowy i mdłości. Rescue 18 zakłada wszystkim maski tlenowe z rezerwuarem (15 L/min).",
        checklist: [
          "Nie zapomnieć o zwykłej pułapce: tradycyjny pulsoksymetr nie odróżnia karboksyhemoglobiny od tlenu (SpO2 może pokazać 98% mimo ciężkiego zatrucia!).",
          "Ewakuować także zwierzęta domowe i sprawdzić czy sąsiad nad nimi nie ma objawów.",
        ],
      },
      {
        title: "2. Rozpoznanie w pełnym aparacie SCBA",
        desc: "Dwóch strażaków zakłada maski SCBA i wchodzi do mieszkania z wyzerowanym detektorem 4-gas. Już w przedpokoju alarm piszczy — odczyt rośnie z 65 ppm do 180 ppm w pobliżu drzwi łączących z garażem.",
        checklist: [
          "Każdy odczyt powyżej 35 ppm nakazuje podtrzymanie SCBA i dalsze poszukiwanie źródła.",
          "Uważać na niską tolerancję CO u dzieci i kobiet w ciąży.",
        ],
      },
      {
        title: "3. Wyłączenie źródeł i sprawdzenie pionu",
        desc: "W przyległym garażu strażacy znajdują przenośny generator prądu uruchomiony przy uchylonych drzwiach oraz niedrożny przewód spalinowy pieca. Generator zostaje wyłączony i wystawiony na dwór, a zawór pieca zakręcony.",
        checklist: [
          "Sprawdzić detektorem CO także sąsiednie mieszkanie powyżej (szachty wentylacyjne!).",
        ],
      },
      {
        title: "4. Wentylacja PPA i kontrola pomiarów",
        desc: "Po usunięciu źródła ekipa otwiera okna po przeciwnej stronie i uruchamia wentylator PPA, wymieniając powietrze aż detektor w całym lokalu (łącznie z piwnicą i garażem) pokaże stabilne 0–9 ppm.",
        checklist: [
          "Wyłączyć generator dopiero po ocenie czy jego rura nie pali się lub nie jest ekstremalnie gorąca.",
        ],
      },
      {
        title: "5. Przekazanie i Red-Tag",
        desc: "Piece i urządzenia niesprawne zostają oznaczone zakazem uruchomienia do przyjazdu licencjonowanego serwisanta lub gazowników. Rodzina z objawami jedzie na badania krwi (karboksyhemoglobina) do Pillbox Hill ER.",
        checklist: [
          "Udzielić krótkiej edukacji lokatorom: nigdy nie używać generatora w garażu!",
        ],
      },
    ],
    table: {
      caption: "Orientacyjne progi alarmowe tlenku węgla (CO) dla strażaków",
      headers: ["Poziom CO (ppm)", "Znaczenie / Ryzyko", "Wymagane działanie SAFD"],
      rows: [
        ["0–9 ppm", "Poziom bezpieczny (tło)", "Można dopuścić powrót po wyłączeniu źródła"],
        ["10–34 ppm", "Niski podwyższony poziom", "Znaleźć źródło, wietrzyć, zalecić serwis"],
        ["35–99 ppm", "Próg OSHA / alarm ostrzegawczy", "Obowiązkowe SCBA, ewakuacja wrażliwych osób"],
        ["100–200+ ppm", "Wysokie zagrożenie zatruciem", "Natychmiastowa ewakuacja wszystkich, pełne SCBA, EMS!"],
      ],
    },
    safety: {
      level: "danger",
      title: "Pułapki „cichego zabójcy” (CO)",
      items: [
        "Wchodzenie do mieszkania bez założonego SCBA „bo nie ma dymu i pewnie to bateria”.",
        "Poleganie na zwykłym pulsoksymetrze (SpO2) — daje fałszywie uspokajający wynik 98–99%!",
        "Zaniedbanie sprawdzenia sąsiednich mieszkań lub piętra powyżej.",
        "Uruchamianie generatora spalinowego w garażu nawet przy „trochę uchylonej bramie”.",
      ],
    },
    rpExample: {
      title: "Hawick — „Zimowa grypa w całej rodzinie”",
      dispatch:
        "CO Detector Activation with Illness, 612 Hawick Avenue (basement apt). Czujnik CO pika od 10 minut, troje mieszkańców skarży się na silny ból głowy i mdłości. Engine 18, Rescue 18.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene. Family of three evacuated to sidewalk with headache and nausea. Rescue 18 applying high-flow oxygen. Entry crew masking up on SCBA with 4-gas meter.”",
        "Engine 18 Interior: „Command, CO reading 180 ppm inside kitchen and over 320 ppm in attached garage! Source located: portable generator running indoors plus cracked furnace flue. Shutting down both.”",
        "Engine 18: „Upper apartment checked — 0 ppm. Positive pressure ventilation complete, basement now reading 4 ppm. Furnace red-tagged; Rescue 18 transporting family for CO blood level check.”",
      ],
      narrative: [
        "Lokator tłumaczy, że po awarii prądu wstawił generator „tylko na godzinę do garażu”. Strażak wyjaśnia spokojnie, ale stanowczo, jak szybko bezwonny gaz przenika przez drzwi do piwnicy.",
        "Zespół nie zdejmuje masek SCBA dopóki detektor wyraźnie nie spadnie poniżej bezpiecznej normy.",
      ],
      rpNote:
        "Fantastyczny scenariusz edukacyjny w FiveM RP — sprawdza, czy ekipa pamięta o SCBA bez widocznego dymu oraz o słynnym micie fałszywie wysokiego SpO2 przy zatruciu czadem.",
    },
    commonMistakes: [
      "Wejście bez aparatu SCBA na zgłoszenie czujnika CO.",
      "Wyłączenie czujnika i powiedzenie „przewietrzcie sobie” bez znalezienia źródła.",
      "Sugerowanie się dobrym wynikiem SpO2 na zwykłym pulsoksymetrze jako dowodem braku zatrucia.",
      "Brak sprawdzenia sąsiednich mieszkań nad/obok lokalu.",
      "Pozostawienie rodziny bez podania tlenu 15 L/min mimo ewidentnych objawów.",
    ],
    relatedIds: ["cat15-wyciek-gazu", "cat15-pozar-domu", "cat15-problemy-oddechowe"],
    sourceIds: ["osha_fire", "usfa", "nfpa_1500", "nhtsa_ems", "safd_rp"],
    scenarioMeta: {
      incidentType: "Alarm tlenku węgla (CO) z objawami zatrucia u 3 osób",
      priority: "Priorytet",
      units: ["Engine 18", "Rescue 18", "Ladder 18 (opcjonalnie do wentylacji)"],
      hazards: [
        "Bezbarwny, bezwonny trujący gaz (180–320 ppm)",
        "Ryzyko fałszywie prawidłowego odczytu zwykłego pulsoksymetru",
        "Niesprawny przewód spalinowy pieca i generator w garażu",
        "Przenikanie gazu do sąsiednich mieszkań",
      ],
      commandStructure: "Single Command (Hawick Command — Interior Gas Detection + EMS Oxygen Group)",
      agencies: ["SAFD", "EMS", "Właściciel budynku / serwis grzewczy"],
      completionCriteria: [
        "Wszyscy poszkodowani zaopatrzeni tlenem i ocenieni/przewiezieni do szpitala.",
        "Źródła CO wyłączone i oznaczone zakazem używania (Red-Tag).",
        "Stężenie CO < 10 ppm we wszystkich pomieszczeniach i sąsiednim lokalu.",
      ],
    },
  },

  // =========================================================================
  // 15.22 — WYCIEK SUBSTANCJI CHEMICZNEJ (HAZMAT)
  // =========================================================================
  {
    id: "cat15-wyciek-substancji-chemicznej",
    categoryId: "cat-15",
    code: "15.22",
    title: "Wyciek substancji chemicznej na rampie (HazMat Spill)",
    shortTitle: "Wyciek chemiczny",
    badge: "Scenariusz RP • Krytyczny • HazMat / ERG",
    standardType: "hybrid",
    trainingRequired: "HazMat Awareness / Operations (dla wejścia wymagany HazMat Technician!)",
    tags: ["wyciek chemiczny", "hazmat", "la puerta", "kwas siarkowy", "un 1830", "erg 137", "dekontaminacja", "nfpa 704", "level a"],
    summary:
      "Na rampie magazynu chemicznego w La Puerta wózek widłowy przebił beczkę (55 galonów) z kwasem siarkowym (UN 1830, klasa 8 — substancja żrąca). Widoczne drażniące opary, dwóch pracowników ma podrażnienia oczu i skóry. Scenariusz ćwiczy procedurę Awareness/Ops (nie wylewać wody w ciemno!), odczyt ERG/NFPA 704, strefy gorącą/ciepłą/zimną oraz pełną dekontaminację.",
    photoId: "hazmat_suits",
    basicInfo: [
      "Kwas siarkowy (UN 1830, DOT Guide 137) jest silnie żrący i reaguje gwałtownie z wodą (silne nagrzewanie, rozbryzg gorącego kwasu i toksyczna mgła!). Dlatego odruchowe „spłukanie rozlewiska linią gaśniczą” to katastrofalny błąd!",
      "Pierwszy przybyły wóz bez uprawnień HazMat Technician realizuje wyłącznie poziom Awareness/Operations: zatrzymuje się daleko nawietrznie i na wzniesieniu (upwind, uphill), sprawdza kartę NFPA 704 i numer UN z lornetki, zakazuje wejścia (Isolate & Deny Entry), a następnie wyznacza strefę gorącą, ciepłą i zimną.",
      "Dopiero specjaliści HazMat w kombinezonach ochronnych (Level A/B zależnie od stężenia oparów) oraz niezależnym SCBA mogą uszczelnić beczkę i zbudować tamę z neutralizatora/piasku.",
    ],
    purpose:
      "Przećwiczenie pełnej dyscypliny HazMat: rozpoznanie tablic UN/DOT/NFPA 704 z dystansu, bezwzględny podział na strefy (Hot/Warm/Cold), korytarz dekontaminacji (Decon) oraz bezpieczna pomoc skażonym pracownikom.",
    whenToUse: [
      "Przy wyciekach z beczek, kontenerów IBC lub cystern w dzielnicach portowych i przemysłowych (La Puerta, Banning, Cypress Flats).",
      "Jako zaawansowane ćwiczenie specjalistyczne z podziałem na role Awareness vs Technician.",
    ],
    equipment: [
      { name: "Lornetka + przewodnik DOT ERG (Guide 137 dla UN 1830)", note: "Identyfikacja BEZ zbliżania się do oparów" },
      { name: "Kombinezony chemiczne Level A / B (tylko HazMat Tech) + SCBA", note: "Pełna ochrona przed substancją żrącą" },
      { name: "Prywatna/mobilna kurtyna i basen dekontaminacyjny (Decon Corridor)", note: "W strefie ciepłej (Warm Zone)!" },
      { name: "Neutralizator kwasu, suchy piasek i rękawy chemoodporne", note: "NIE używać wody na skoncentrowany kwas!" },
      { name: "Prysznic awaryjny / duże ilości wody (wyłącznie do płukania OCZU i SKÓRY pacjenta po usunięciu odzieży)", note: "Decon medyczny na bezpiecznym dystansie" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Wyciek kwasu siarkowego (UN 1830)",
      nodes: [
        { id: "hm1", label: "Zatrzymanie daleko NAWIETRZNIE i WYŻEJ (upwind/uphill)", type: "start", detail: "Wyznaczyć Cold Zone; zakaz wjazdu w chmurę!", yesTo: "hm2" },
        { id: "hm2", label: "Lornetka: odczyt UN 1830 / NFPA 704 + telefon do magazynu", type: "process", detail: "Otworzyć ERG Guide 137 — żrący, reaguje z wodą!", yesTo: "hm3" },
        { id: "hm3", label: "Isolate & Deny Entry — wezwanie HazMat Unit", type: "warning", detail: "NIE lać wody na plamę! Odgrodzić minimum 50–100 m.", yesTo: "hm4" },
        { id: "hm4", label: "Kierować 2 pracowników do strefy Warm (Gross Decon)", type: "process", detail: "Zdjęcie skażonej odzieży + obfite płukanie oczu/skóry.", yesTo: "hm5" },
        { id: "hm5", label: "HazMat Tech w kombinezonach A/B buduje tamę/absorpcję", type: "process", detail: "Zastosować suchy sorbent chemoodporny / neutralizator.", yesTo: "hm6" },
        { id: "hm6", label: "Dekontaminacja wyjściowa ratowników + pomiar pH", type: "process", detail: "Zapakować odpady do oznakowanych beczek (Overpack).", yesTo: "hm7" },
        { id: "hm7", label: "Przekazanie firmie utylizacji i służbom środowiska", type: "end", detail: "Raport ekspozycji personelu i zamknięcie Decon." },
      ],
    },
    steps: [
      {
        title: "1. Zasada kciuka — upwind, uphill, lornetka",
        desc: "Engine 18 widzi z daleka żółtawo-białe dymienie nad rampą i dwóch kaszlących pracowników trących oczy. Wóz zatrzymuje się 100 m po stronie nawietrznej, na lekkim wzniesieniu. Dowódca przez lornetkę odczytuje tabliczkę UN 1830 (Kwas Siarkowy) i otwiera ERG Guide 137.",
        checklist: [
          "Wyłączyć dostęp do rampy dla wszystkich aut (LSPD zamyka ulicę).",
          "Przekazać przez radio nazwę substancji, szacowaną objętość (55 galonów) i objawy u świadków.",
        ],
      },
      {
        title: "2. Strefy Hot / Warm / Cold i wstępny Decon",
        desc: "Dowódca wyznacza wyraźne strefy: Hot Zone (rampa i rozlewisko — wstęp tylko HazMat Tech), Warm Zone (korytarz mycia/Decon), Cold Zone (Command Post, Rescue 18 i Staging). Dwóch pracowników zostaje przeprowadzonych wiatrem do Warm Zone.",
        checklist: [
          "Przed przewiezieniem do ambulansu MUSZĄ przejść Gross Decon (zdjęcie skażonego ubrania + 15 min obfitego płukania oczu/skóry) — inaczej skażą karetkę i cały SOR!",
        ],
      },
      {
        title: "3. Działania HazMat Technician",
        desc: "Po przyjeździe specjalistycznego Squad/HazMat zespół zakłada kombinezony chemoodporne Level A/B z wewnętrznym SCBA, a druga para czeka jako HazMat Backup (gotowa do ratunku!). Wyciek zostaje obłożony suchym chemoodpornym sorbentem i neutralizatorem, bez lania wody w skoncentrowany kwas.",
        checklist: [
          "Kontrola pH oparów i gleby miernikami specjalistycznymi.",
          "Przeniesienie przebitej beczki do szczelnej beczki awaryjnej (overpack drum).",
        ],
      },
      {
        title: "4. Dekontaminacja wyjściowa i przekazanie EMS",
        desc: "Każdy technik wracający ze strefy Hot przechodzi przez korytarz płukania i rozbierania w strefie Warm, a zużyte kombinezony i sorbenty trafiają do worków odpadów niebezpiecznych. Dwóch pracowników z podrażnieniem oczu jedzie do szpitala po pełnym płukaniu.",
        checklist: [
          "Zapisać dokładnie czas kontaktu i nazwę substancji dla lekarzy toksykologów.",
        ],
      },
    ],
    table: {
      caption: "Podział stref HazMat — La Puerta (UN 1830)",
      headers: ["Strefa", "Kto wchodzi", "Czynności"],
      rows: [
        ["Hot Zone (Czerwona)", "Tylko HazMat Tech (Level A/B + SCBA)", "Zatrzymanie wycieku, absorpcja, overpack beczki"],
        ["Warm Zone (Żółta)", "Zespół Decon (odzież ochronna)", "Gross Decon pracowników i ratowników wychodzących"],
        ["Cold Zone (Zielona)", "Command Post, Rescue 18, LSPD", "Dowodzenie, EMS PO dekontaminacji, kontrola dostępu"],
      ],
    },
    safety: {
      level: "danger",
      title: "Krytyczne błędy śmiertelne w HazMat",
      items: [
        "Wylanie wody z węża na stężony kwas siarkowy wywołuje gwałtowną reakcję egzotermiczną i rozbryzg żrącego kwasu!",
        "Wprowadzenie nieskażonych wcześniej ratowników (lub ambulansu!) prosto w chmurę bez kombinezonów chemicznych.",
        "Załadowanie nieodekontaminowanego pracownika do karetki = skażenie ratowników i zamknięcie całego szpitala!",
        "Podejście od strony zawietrznej (z dymem/oparami lecącymi w twarz).",
      ],
    },
    rpExample: {
      title: "La Puerta — „Przebita beczka z UN 1830”",
      dispatch:
        "HazMat Incident — Chemical Spill, 1088 Banning Chemical Dock, La Puerta. Forklift punctured a 55-gallon drum, irritating vapor visible, 2 workers coughing with burning eyes. Full HazMat response.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 staged 300 feet upwind and uphill. Observing white fuming liquid from loading dock. Binoculars confirm placard UN 1830 — Sulfuric Acid, ERG Guide 137. Holding at Awareness level, requesting HazMat Tech Squad and Decon.”",
        "HazMat Command: „All units: DO NOT apply water to spill. Hot/Warm/Cold zones marked. Directing the two exposed workers to Warm Zone for gross decon and eye flush before EMS patient contact.”",
        "HazMat Tech 1: „Command, Level A entry team exiting Hot Zone. Leak contained with dry neutralizing sorbent and placed in overpack drum. Moving to Decon wash.”",
      ],
      narrative: [
        "Kiedy młody strażak sięga instynktownie po wąż, dowódca zatrzymuje go stanowczo i pokazuje stronę 137 w żółtym podręczniku ERG.",
        "Dopiero po 15 minutach płukania oczu w strefie ciepłej i zmianie skażonych koszul dwaj pracownicy wsiadają do karetki, która pozostaje w pełni czysta.",
      ],
      rpNote:
        "Ten scenariusz genialnie rozgranicza zwykłego strażaka (Awareness/Ops: izolacja, lornetka, ERG, strefy) od wyszkolonego HazMat Technician (wejście w Level A/B). Nie odgrywaj „wejścia w zwykłej kurtce po kwas”!",
    },
    commonMistakes: [
      "Odruchowe zlanie rozlanego kwasu prądem wody z Engine.",
      "Zapomnienie o Gross Decon i wsadzenie skażonego pacjenta prosto do ambulansu.",
      "Wejście w strefę oparów bez kombinezonu chemicznego i bez zespołu Backup.",
      "Zignorowanie zasady „upwind & uphill” (wiatr + spadek terenu).",
      "Zostawienie odpadów chemicznych i rękawów bez oznakowania dla służby utylizacji.",
    ],
    relatedIds: ["cat15-wyciek-gazu", "cat15-pozar-stacji-benzynowej", "cat15-pozar-magazynu"],
    sourceIds: ["dot_erg", "osha_hazwoper", "nfpa_704", "fema_nims", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wyciek materiału niebezpiecznego (kwas siarkowy UN 1830)",
      priority: "Krytyczny",
      units: ["Engine 18", "Squad 18 / HazMat Unit", "Decon Unit", "Rescue 18", "Battalion 18", "LSPD"],
      hazards: [
        "Silnie żrąca substancja (UN 1830 — oparzenia chemiczne i opary)",
        "Gwałtowna reakcja kwasu z wodą (rozprysk / ciepło)",
        "Wtórne skażenie karetek i szpitala bez wcześniejszego Decon",
        "Brak widocznych granic toksycznej chmury przy zmianie wiatru",
      ],
      commandStructure: "HazMat ICS (Command Post w Cold Zone; Entry Team, Backup Team, Decon Group, EMS Group)",
      agencies: ["SAFD HazMat", "EMS (po Decon!)", "LSPD (kordon)", "Służba środowiskowa / firma utylizacyjna"],
      completionCriteria: [
        "Wyciek zneutralizowany, beczka zabezpieczona w pojemniku awaryjnym (overpack).",
        "Dwaj pracownicy zdekontaminowani i przekazani EMS.",
        "Zespół HazMat przeszedł procedurę Decon wyjściową.",
        "Miejsce przekazane firmie utylizacyjnej i nadzorowi środowiska.",
      ],
    },
  },

  // =========================================================================
  // 15.23 — ZALANIE BUDYNKU I ZAGROŻENIE WODNE
  // =========================================================================
  {
    id: "cat15-zalanie-budynku",
    categoryId: "cat-15",
    code: "15.23",
    title: "Zalanie budynku i uwięziona osoba (Building Flooding)",
    shortTitle: "Zalanie budynku",
    badge: "Scenariusz RP • Priorytet • Wodne / Prąd",
    standardType: "hybrid",
    trainingRequired: "Ratownictwo wodne, bezpieczeństwo elektryczne (LOTO) i pompowanie",
    tags: ["zalanie", "powódź", "rancho", "el burro", "porażenie prądem", "loto", "pompa", "archiwum", "piwnica"],
    summary:
      "Podczas ulewnej burzy pęknięta miejska rura wodociągowa zalewa podziemny parking i piwnicę przychodni w El Burro Heights (poziom wody 1.2 m). Rozdzielnica elektryczna jest już pod wodą, a starszy archiwista stoi uwięziony na blacie stołu. Największym zagrożeniem NIE jest utonięcie, lecz porażenie prądem!",
    photoId: "water_swiftwater_rescue",
    basicInfo: [
      "Zalane piwnice i garaże podziemne to zdradliwe środowisko: woda może być skażona ściekami i olejami z aut, skrywać ostre przeszkody lub otwarte studzienki, a przede wszystkim przewodzi prąd ze znajdujących się pod powierzchnią gniazdek i rozdzielnic.",
      "Bezwzględna zasada: NIKT nie stawia stopy w stojącej wodzie wewnątrz budynku, dopóki zasilanie elektryczne (główny wyłącznik na zewnątrz lub sieć miejska Power Utility) nie zostanie fizycznie odłączone i zablokowane (LOTO — Lockout/Tagout).",
      "Po ewakuacji pracownika następuje odpompowanie wody pompami szlamowymi/zanurzeniowymi oraz ostrzeżenie właściciela przed ponownym włączeniem prądu bez przeglądu elektryka.",
    ],
    purpose:
      "Utrwalenie absolutnego priorytetu izolacji elektrycznej (LOTO) przed wejściem do zalanej piwnicy, właściwej ochrony przed skażoną wodą oraz użycia sprzętu ratownictwa wodnego i pomp.",
    whenToUse: [
      "W trakcie intensywnych opadów deszczu, pęknięć sieci wodociągowej lub cofki kanalizacyjnej.",
      "Gdy istnieje podejrzenie uwięzionej osoby w piwnicy, garażu lub tunelu pod drogą.",
    ],
    equipment: [
      { name: "Wyłącznik/klucz do skrzynki energetycznej + blokada LOTO", note: "Tylko z zewnątrz lub przez energetykę (Power Utility)!" },
      { name: "Kombinezon suchy (drysuit) / wodery + kamizelki asekuracyjne PFD + rzutka", note: "Zależnie od głębokości i nurtu" },
      { name: "Próbnik napięcia bezdotykowy (voltage detector)", note: "Dodatkowa weryfikacja przed kontaktem z wodą" },
      { name: "Pompa zanurzeniowa / szlamowa (dewatering pump) + węże", note: "Odpompowanie do bezpiecznego odpływu" },
      { name: "Koc termiczny (Rescue 18)", note: "Ochrona wychłodzonego pracownika przed hipotermią" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Zalana piwnica z osobą w środku",
      nodes: [
        { id: "fl1", label: "Przyjazd — lokalizacja pracownika i poziomu wody", type: "start", detail: "Kontakt głosowy z góry schodów (poziom 1.2 m).", yesTo: "fl2" },
        { id: "fl2", label: "Czy prąd w piwnicy/budynku jest odłączony (LOTO)?", type: "decision", yesTo: "fl4", noTo: "fl3" },
        { id: "fl3", label: "STOP! Zakaz wejścia do wody! Wyłączyć prąd / Utility", type: "warning", detail: "Śmiertelne ryzyko porażenia w ciemnej wodzie!", yesTo: "fl4" },
        { id: "fl4", label: "Wejście w PFD/drysuit (asekuracja liną) + rzutka", type: "process", detail: "Ostrożnie — ukryte stopnie, krzesła, studzienki.", yesTo: "fl5" },
        { id: "fl5", label: "Ewakuacja archiwisty na górę + ogrzanie (EMS)", type: "process", detail: "Ocena hipotermii i kontaktu ze skażoną wodą.", yesTo: "fl6" },
        { id: "fl6", label: "Zakup/odcięcie rury przez Water Dept + pompowanie", type: "process", detail: "Odprowadzać wodę z dala od wejść i transformatorów.", yesTo: "fl7" },
        { id: "fl7", label: "Zakaz włączania prądu do kontroli elektryka!", type: "end", detail: "Przekazanie zarządcy i służbom wodociągowym." },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie i bezwzględne STOP przy wodzie",
        desc: "Z klatki schodowej prowadzącej do archiwum słychać wołanie archiwisty stojącego na wysokim stalowym regale. Światła w piwnicy wciąż migają! Dowódca zatrzymuje strażaków na suchym półpiętrze i zabrania schodzenia niżej.",
        checklist: [
          "Upewnić się, że poszkodowany ma suchy grunt pod stopami i może spokojnie zaczekać 3–4 minuty.",
          "Natychmiast wezwać miejskie wodociągi (Water Dept — zakręcenie głównej zasuwy) i energetykę (Power Utility).",
        ],
      },
      {
        title: "2. Wyłączenie prądu (LOTO)",
        desc: "Strażak lub technik budynku wyłącza główny bezpiecznik całego obiektu w suchej zewnętrznej skrzynce i zakłada kłódkę/zawieszkę LOTO. Następnie bezdotykowym próbnikiem potwierdza brak napięcia przy poręczy i futrynie.",
        checklist: [
          "Uwaga: jeśli w budynku działa agregat awaryjny (UPS/generator) — również go odłączyć!",
        ],
      },
      {
        title: "3. Bezpieczne wejście i ewakuacja",
        desc: "Dopiero po potwierdzeniu braku zasilania dwóch ratowników w kamizelkach PFD i kombinezonach ochronnych (ochrona przed ściekami/olejem) schodzi ostrożnie po schodach z asekuracją liną od góry, wyczuwając stopnie bosakiem przed postawieniem nogi.",
        checklist: [
          "Założyć poszkodowanemu kamizelkę ratunkową przed przejściem przez wodę.",
          "Sprawdzić, czy w głębszych częściach parkingu nie ma uwięzionych aut lub kolejnych osób.",
        ],
      },
      {
        title: "4. Ogrzanie i higiena po kontakcie",
        desc: "Na górze Rescue 18 zdejmuje mokre spodnie i buty archiwisty, okrywa go kocem termicznym i sprawdza temperaturę oraz ewentualne skaleczenia (ryzyko zakażenia brudną wodą).",
        checklist: [
          "Ratownicy po wyjściu z wody zmywają dokładnie sprzęt i buty (dezynfekcja podstawowa).",
        ],
      },
      {
        title: "5. Odpompowanie i przekazanie",
        desc: "Po zakręceniu miejskiej rury przez Water Dept strażacy uruchamiają pompę zanurzeniową, kierując wąż odpływowy do sprawnej studzienki burzowej. Budynek pozostaje odłączony od zasilania aż do przeglądu elektryka.",
        checklist: [
          "Wykryć ewentualne pęknięcia ścian nośnych po szybkim spływie wody.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Główne zagrożenia przy zalaniu budynku",
      items: [
        "Śmiertelne porażenie prądem elektrycznym w stojącej wodzie sięgającej gniazdek i rozdzielnic.",
        "Ukryte przeszkody pod powierzchnią (otwarte studzienki, ostre szkło, zwalone meble).",
        "Zanieczyszczenie wody paliwem, olejem silnikowym i bakteriami ze ścieków.",
        "Hipotermia nawet w pozornie „ciepłej” Kalifornii podczas długiego stania w wodzie z rury.",
      ],
    },
    rpExample: {
      title: "El Burro Heights — „Światło miga w zalanej piwnicy”",
      dispatch:
        "Water Rescue / Building Flooding, 1409 El Burro Blvd (clinic basement). Burst water main flooding basement archive to 4 feet. Clerk trapped on desk, electricity still flickering. Engine 18, Squad 18, Rescue 18.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene. Water 4 feet deep in basement, lights flickering — zero entry until power is killed! Requesting Power Utility and Water Dept emergency shutoff.”",
        "Squad 18: „Command, main exterior breaker shut off and locked out (LOTO). Backup lights confirmed dead. Entering in drysuits with tether to retrieve clerk.”",
        "Rescue 18: „Command, elderly clerk out safely, dry clothes and blankets applied. Mild shivering, minor scrape on shin cleaned — transporting for eval.”",
      ],
      narrative: [
        "W nerwach pracownica recepcji namawia strażaków: „Wejdźcie szybko, zalewa dokumenty!”. Dowódca spokojnie wskazuje na migającą świetlówkę tuż nad lustrem wody — nikt nie ruszy się z półpiętra przed wyłączeniem prądu.",
        "Po odcięciu głównego bezpiecznika ratownicy w kombinezonach szybko przeprowadzają archiwistę po schodach i stawiają pompę szlamową.",
      ],
      rpNote:
        "Klasyczny test zdrowego rozsądku w FiveM RP: wielu graczy odruchowo wbiega po schodach w wodę — pamiętaj o LOTO i wyłączeniu zasilania zanim ratownik zamoczy buty!",
    },
    commonMistakes: [
      "Wejście do zalanej piwnicy przy włączonym zasilaniu elektrycznym (śmiertelny błąd!).",
      "Pomijanie asekuracji liną i kamizelek PFD w ciemnej wodzie.",
      "Brak sprawdzenia agregatu/UPS po wyłączeniu głównego bezpiecznika.",
      "Włączanie prądu z powrotem od razu po odpompowaniu wody bez elektryka.",
      "Zignorowanie skażenia wody (olej z parkingu/ścieki) przy zranieniach skóry.",
    ],
    relatedIds: ["cat15-osoba-uwiaziona-w-windzie", "cat15-katastrofa-budowlana", "cat15-poszukiwania-zaginionej-osoby"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "osha_fire", "safd_rp"],
    scenarioMeta: {
      incidentType: "Zalanie podziemnej części budynku z osobą uwięzioną",
      priority: "Priorytet",
      units: ["Engine 18", "Squad 18 (Water/Drysuit)", "Rescue 18", "Water Dept & Power Utility"],
      hazards: [
        "Zanurzona rozdzielnica i ryzyko śmiertelnego porażenia prądem",
        "Niewidoczne przeszkody, szkło i otwarte studzienki w mętnej wodzie",
        "Zanieczyszczenie biologiczne i chemiczne (oleje/ścieki)",
        "Hipotermia uwięzionego pracownika",
      ],
      commandStructure: "Single Command (El Burro Command — LOTO/Safety, Water Entry, Dewatering)",
      agencies: ["SAFD", "EMS", "Wodociągi (Water Dept)", "Energetyka (Power Utility)"],
      completionCriteria: [
        "Pracownik ewakuowany, ogrzany i sprawdzony przez EMS.",
        "Wyciek wodociągowy zatrzymany, woda odpompowana.",
        "Instalacja elektryczna pozostawiona wyłączona (LOTO) do kontroli elektryka.",
      ],
    },
  },

  // =========================================================================
  // 15.24 — OSOBA UWIĘZIONA W WINDZIE
  // =========================================================================
  {
    id: "cat15-osoba-uwiaziona-w-windzie",
    categoryId: "cat-15",
    code: "15.24",
    title: "Osoby uwięzione w windzie (Elevator Entrapment)",
    shortTitle: "Uwięzieni w windzie",
    badge: "Scenariusz RP • Standard • Techniczne / LOTO",
    standardType: "hybrid",
    trainingRequired: "Bezpieczeństwo szybów windowych, LOTO maszynowni i praca z mechanikiem",
    tags: ["winda", "arcadius", "pillbox hill", "uwięziona osoba", "klaustrofobia", "szyb", "drop key", "loto"],
    summary:
      "Po krótkim zaniku napięcia w biurowcu Arcadius Business Center winda utknęła między 11. a 12. piętrem — w środku są 4 osoby (jedna z silnym atakiem paniki i klaustrofobii). Kluczem jest decyzja: kiedy spokojnie czekać na mechanika, a kiedy bezpiecznie ewakuować pasażerów po wcześniejszym odłączeniu zasilania (LOTO)!",
    photoId: "rope_rescue",
    basicInfo: [
      "Większość zatrzymań wind bez pożaru i bez stanu bezpośredniego zagrożenia życia to zdarzenia typu „non-emergent entrapment” — w USA strażacy bardzo często czekają na licencjonowanego mechanika wind (Elevator Technician), bo siłowe otwieranie drzwi bez LOTO potrafi uruchomić kabinę w trakcie wychodzenia człowieka!",
      "Najważniejszy wyjątek: ciężki stan medyczny (ból w klatce, bezdech, zasłabnięcie) lub pożar w szybie. Wtedy — i TYLKO wtedy, gdy główny wyłącznik w maszynowni jest odłączony i zablokowany (LOTO) — można wykonać kontrolowaną ewakuację kluczem awaryjnym (drop key).",
      "Jeśli kabina stoi między piętrami, największym ryzykiem jest upadek pasażera w otwartą szczelinę szybu pod podłogą windy! Strażak zawsze zamyka tę szczelinę swoim ciałem/barierą lub asekuruje liną.",
    ],
    purpose:
      "Nauczenie opanowania przy interwencji windowej: uspokojenia spanikowanych pasażerów, właściwego ustalenia piętra, obowiązkowego LOTO maszynowni przed otwarciem szybu i zabezpieczenia krawędzi przed upadkiem.",
    whenToUse: [
      "Przy zgłoszeniach awarii windy w wieżowcach centrum (Arcadius, Maze Bank, Pillbox, szpitale).",
      "Podczas treningów komunikacji uspokajającej oraz bezpiecznych procedur technicznych bez niepotrzebnej siły.",
    ],
    equipment: [
      { name: "Klucz awaryjny do drzwi szybowych (elevator drop key)", note: "Tylko po LOTO maszynowni!" },
      { name: "Zestaw LOTO (kłódka/zawieszka) + radiotelefon (test zasięgu w szybie!)", note: "Stały kontakt z maszynownią i IC" },
      { name: "Klin/rozpórka zabezpieczająca drzwi + taśma odgradzająca hol", note: "Blokada strefy wokół otwartego szybu" },
      { name: "Krótkie schodki / drabina przystawna (step ladder)", note: "Jeśli podłoga kabiny jest wyżej/niżej od progu" },
      { name: "Ochrona dróg oddechowych i pulsoksymetr (Rescue 18 w gotowości)", note: "W razie nasilenia paniki/duszności" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Osoby uwięzione w windzie",
      nodes: [
        { id: "el1", label: "Wejście do holu — sprawdzenie tablicy + kontakt głosowy", type: "start", detail: "Potwierdzić liczbę osób (4), piętro (11/12) i brak dymu.", yesTo: "el2" },
        { id: "el2", label: "Czy jest pożar, dym lub pilne zagrożenie życia?", type: "decision", yesTo: "el4", noTo: "el3" },
        { id: "el3", label: "Uspokajać pasażerów i czekać na Elevator Tech", type: "process", detail: "Sprawdzać samopoczucie co 2 min; ETA mechanika.", yesTo: "el5" },
        { id: "el4", label: "OBOWIĄZKOWO: LOTO zasilania w maszynowni!", type: "warning", detail: "Dwukrotnie potwierdzić numer właściwego szybu!", yesTo: "el6" },
        { id: "el5", label: "Mechanik sprowadza kabinę równo z progiem", type: "process", detail: "Bez ryzyka upadku w szczelinę szybu.", yesTo: "el8" },
        { id: "el6", label: "Drop key -> ocena różnicy poziomów (stopień ≤ 90 cm?)", type: "decision", yesTo: "el7", noTo: "el5" },
        { id: "el7", label: "Zabezpieczyć szczelinę szybu + ewakuacja po jednej osobie", type: "process", detail: "Asysta dwoma rękami — uwaga na telefon/torby!", yesTo: "el8" },
        { id: "el8", label: "Przegląd EMS (osoba z paniką) + taśma „Out of Service”", type: "end", detail: "Winda wyłączona z użytku do pełnej naprawy." },
      ],
    },
    steps: [
      {
        title: "1. Lokalizacja i uspokojenie przez interkom / drzwi",
        desc: "Załoga Ladder 18 ustala u ochrony, że kabina nr 3 zatrzymała się tuż poniżej 12. piętra. Przez szparę w drzwiach strażak przedstawia się głośno i spokojnie — 4 pracowników jest zdrowych, ale młoda kobieta hiperwentyluje z powodu klaustrofobii.",
        checklist: [
          "Wykluczyć dym, zapach spalenizny lub wodę kapiącą do szybu.",
          "Natychmiast poprosić ochronę o wezwanie mechanika wind.",
        ],
      },
      {
        title: "2. Rozpoznanie maszynowni i weryfikacja numeru szybu",
        desc: "Drugi strażak z konserwatorem idzie na piętro techniczne (maszynownię). Nigdy nie wolno wyłączać przypadkowego bezpiecznika — dokładnie sprawdza się oznaczenie „Car #3”.",
        checklist: [
          "Jeśli kobieta przechodzi ostry atak paniki zagrażający zdrowiu lub mechanik utknął w korku, wyłączyć i zablokować zasilanie Car #3 (LOTO) przed jakimkolwiek otwieraniem drzwi.",
        ],
      },
      {
        title: "3. Kontrola różnicy poziomów i blokada przepaści",
        desc: "Po użyciu klucza awaryjnego widać, że podłoga kabiny stoi ok. 70 cm powyżej podłogi 11. piętra — pod spodem zieje ciemna otchłań szybu! Strażacy najpierw odgradzają cały hol i zamykają otwartą szczelinę pod drzwiami specjalną osłoną lub ustawiają stabilne schodki pod kontrolą dwóch ratowników.",
        checklist: [
          "Uwaga: jeśli różnica poziomów przekracza ok. 90 cm i brak nagłego zagrożenia, bezpieczniej poczekać na mechanika do zrównania kabiny!",
          "Wychodzenie odbywa się pojedynczo: najpierw osoba najbardziej spokojna (albo wymagająca pilnego EMS), ręce wolne od torebek.",
        ],
      },
      {
        title: "4. Opieka nad osobą w panice i wyłączenie windy",
        desc: "Rescue 18 prowadzi spokojny trening oddechu dla kobiety z klaustrofobią (po wyjściu objawy zwykle ustępują w kilka minut). Na drzwiach 12. i 1. piętra zawiesza się taśmę i kartkę „Nie używać — awaria”.",
        checklist: [
          "Upewnić się, że nikt inny nie stoi w innych windach w tym samym banku.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Dwa śmiertelne zagrożenia w windach",
      items: [
        "Gwałtowne ruszenie kabiny podczas wychodzenia pasażera (gdy nie wykonano LOTO w maszynowni!).",
        "Upadek pasażera lub strażaka tyłem w ciemną szczelinę szybu poniżej podłogi kabiny!",
        "Uszkodzenie drzwi siłowym łomem zamiast klucza drop key powoduje ogromne straty i ryzyko zaklinowania na stałe.",
        "Nieprawidłowe odłączenie sąsiedniej windy (pomyłka Car #2 vs Car #3).",
      ],
    },
    rpExample: {
      title: "Arcadius Center — „Zatrzymanie między 11. a 12. piętrem”",
      dispatch:
        "Elevator Rescue, Arcadius Business Center, Pillbox Hill. Power brownout stalled Car #3 between floors 11 and 12. Four adults trapped, one having severe panic attack. Ladder 18, Rescue 18.",
      radio: [
        "Ladder 18: „Dispatch, Ladder 18 on 11th floor lobby. Voice contact made with 4 occupants in Car #3, no smoke, no injuries, one female hyperventilating. Requesting elevator mechanic ETA and heading to machine room for LOTO.”",
        "Ladder 18 Officer: „Machine room confirms Car #3 main disconnect locked and tagged out. Door unlocked with drop key — cab floor 2 feet above sill. Blocking shaft gap, stepping out one at a time.”",
        "Rescue 18: „Command, all four out safely. Panic attack resolved with calm coaching, refusing transport. Elevator taped out of service pending technician inspection.”",
      ],
      narrative: [
        "Przez cały czas otwierania drzwi strażak z ziemi rozmawia głośno z kobietą w kabinie („Słuchaj mojego głosu, jeszcze 60 sekund, oddychaj razem ze mną”).",
        "Dwóch strażaków zasłania ciemną szczelinę pod kabiną i pomaga każdemu zejść po stabilnym stopniu bez spoglądania w dół szybu.",
      ],
      rpNote:
        "W FiveM RP ten scenariusz pokazuje opanowanie i profesjonalizm: nie wyważamy drzwi łomem z kopyta! Najpierw wyłącznik główny (LOTO), potem klucz awaryjny, a następnie zabezpieczenie szczeliny przed upadkiem.",
    },
    commonMistakes: [
      "Otwarcie drzwi szybu bez wcześniejszego wyłączenia zasilania w maszynowni (LOTO).",
      "Siłowe rozginanie drzwi łomem bez sprawdzenia, gdzie dokładnie stoi kabina.",
      "Brak zasłonięcia szczeliny pod kabiną (ryzyko śmiertelnego upadku w szyb).",
      "Wyłączenie niewłaściwego bezpiecznika w maszynowni.",
      "Pozostawienie uszkodzonej windy otwartej/czynnej bez tabliczki „Out of Service”.",
    ],
    relatedIds: ["cat15-pozar-mieszkania", "cat15-osoba-na-wysokosci", "cat15-zalanie-budynku"],
    sourceIds: ["nfpa_1670", "osha_fire", "nfpa_1500", "safd_rp"],
    scenarioMeta: {
      incidentType: "Osoby uwięzione w windzie (bez pożaru)",
      priority: "Standard",
      units: ["Ladder 18", "Rescue 18", "Ochrona budynku / Elevator Technician"],
      hazards: [
        "Niekontrolowane ruszenie kabiny przy braku LOTO",
        "Otwarta szczelina szybu grożąca śmiertelnym upadkiem",
        "Ostra panika/klaustrofobia pasażera",
        "Potencjalna awaria innych wind po zaniku zasilania",
      ],
      commandStructure: "Single Command (dowódca Ladder 18 — Team Lobby + Team Machine Room)",
      agencies: ["SAFD", "EMS", "Zarządca budynku / serwis wind"],
      completionCriteria: [
        "Wszystkie 4 osoby bezpiecznie na zewnątrz, kobieta po ataku paniki sprawdzona.",
        "Szyb zamknięty, winda trwale wyłączona z ruchu i oznaczona „Out of Service”.",
        "Klucz i zabezpieczenia przekazane ochronie/mechanikowi.",
      ],
    },
  },

  // =========================================================================
  // 15.25 — OSOBA NA WYSOKOŚCI (ROPE RESCUE / SUSPENSION TRAUMA)
  // =========================================================================
  {
    id: "cat15-osoba-na-wysokosci",
    categoryId: "cat-15",
    code: "15.25",
    title: "Osoba wisząca na wysokości (High-Angle Rope Rescue)",
    shortTitle: "Osoba na wysokości",
    badge: "Scenariusz RP • Krytyczny • Rope / Suspension",
    standardType: "hybrid",
    trainingRequired: "Ratownictwo wysokościowe (Technical Rope Rescue — NFPA 2500 / 1670)",
    tags: ["wysokość", "rope rescue", "mile high club", "uprząż", "suspension trauma", "lina", "żuraw", "rusztowanie", "edge protection"],
    summary:
      "Na budowie wieżowca Mile High Club w centrum Los Santos (ok. 40 m wysokości) pracownik po zsunięciu się rusztowania wisi bezwładnie w uprzęży chroniącej przed upadkiem. Czas tyka: zespół wisi w pasach (Suspension Trauma!) grozi utratą przytomności i śmiercią w ciągu 15–20 minut. Wymagany podwójny układ linowy (main + belay) i ochrona krawędzi.",
    photoId: "rope_rescue",
    basicInfo: [
      "Wiszenie w nieruchomej uprzęży po powstrzymaniu upadku wywołuje tzw. zespół wstrząsu wiszenia (Suspension Trauma / Orthostatic Intolerance): pasy uciskają żyły udowe, krew zalega w nogach i mózg traci perfuzję. Nawet przytomny i zdrowy pracownik może stracić przytomność i umrzeć w mniej niż 15–20 minut!",
      "W przypadku wysokości 40 m (poza zasięgiem krótkiej drabiny i przy silnym wietrze utrudniającym podjazd Ladder 18) uruchamia się zespół ratownictwa wysokościowego (Technical Rope Rescue) na dachu lub kondygnacji powyżej: układ dwulinowy (lina główna + niezależna asekuracja belay), ochrona krawędzi (edge protection) oraz bezpieczne punkty kotwiczenia (bombproof anchors).",
      "Po zdjęciu pacjenta na twardy grunt ważna jest właściwa pozycja medyczna i monitorowanie (ostrożność wobec gwałtownego „rescue death” — według współczesnych wytycznych pozycja półsiedząca lub szybka ocena hemodynamiczna pod okiem Paramedic).",
    ],
    purpose:
      "Przećwiczenie ratownictwa linowego pod presją czasu (Suspension Trauma), bezwzględnej zasady podwójnej asekuracji (Two-Rope System), odgrodzenia strefy upadku na dole oraz koordynacji góra–dół.",
    whenToUse: [
      "Przy wypadkach na rusztowaniach, żurawiach, mostach, billboardach i dachach wieżowców (Downtown LS).",
      "Kiedy teren wyklucza użycie kosza drabiny mechanicznej (Ladder 18).",
    ],
    equipment: [
      { name: "Pełny zestaw Rope Rescue (liny statyczne, ósemki/ID, bloczki, karabinki, trójnóg/kotwy)", note: "Zawsze 2 niezależne liny (main + belay)!" },
      { name: "Ochraniacz krawędzi (edge roller / canvas pad)", note: "Zapobiega przetarciu liny o beton/stal" },
      { name: "Pętla do nóg (relief strap) lub szybkie podpięcie pick-off", note: "Ulga dla krążenia podczas wiszenia" },
      { name: "Kaski wspinaczkowe z paskiem podbródkowym + rękawice skórzane", note: "Ochrona przed spadającymi narzędziami" },
      { name: "Zestaw ALS (Rescue 18) + taśma odgradzająca strefę zrzutu na dole", note: "Ryzyko spadającego klucza/kasku pracownika!" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Osoba wisząca w uprzęży (40 m)",
      nodes: [
        { id: "rr1", label: "Przyjazd — strefa zrzutu na dole (Drop Zone!) + zegar", type: "start", detail: "Start timera: Suspension Trauma < 15–20 min!", yesTo: "rr2" },
        { id: "rr2", label: "Czy sięgnie kosz Ladder 18 bez kolizji z wiatrem/kablami?", type: "decision", yesTo: "rr3", noTo: "rr4" },
        { id: "rr3", label: "Szybki podjazd koszem Ladder 18 (zabezpieczony ratownik)", type: "process", detail: "Najszybsza opcja jeśli bezpiecznie osiągalna.", yesTo: "rr7" },
        { id: "rr4", label: "Zespół Rope Rescue piętro wyżej — „bombproof anchors”", type: "process", detail: "Dwie niezależne liny: Main + Belay + Edge Protection!", yesTo: "rr5" },
        { id: "rr5", label: "Opuszczenie ratownika -> pick-off i odciążenie nóg", type: "warning", detail: "Natychmiast podać pętlę do stania lub unieść ciężar.", yesTo: "rr6" },
        { id: "rr6", label: "Kontrolowany zjazd do parteru (lub wciągnięcie na piętro)", type: "process", detail: "Druga osoba non-stop kontroluje Belay Line.", yesTo: "rr7" },
        { id: "rr7", label: "Post-rescue EMS (ostrożne ułożenie, EKG, obserwacja)", type: "end", detail: "Przekazanie budowy inspekcji BHP (Cal/OSHA)." },
      ],
    },
    steps: [
      {
        title: "1. Strefa spadających przedmiotów i kontakt głosowy",
        desc: "Na chodniku wokół Mile High Club LSPD i załoga Engine 18 błyskawicznie zamykają szeroki obwód (Drop Zone) — z wiszącego rusztowania mogą spaść narzędzia lub kask. Dowódca przez megafon krzyczy do pracownika, żeby ruszał palcami nóg i zaparł się stopami, jeśli sięga jakiejkolwiek belki.",
        checklist: [
          "Uruchomić czasomierz od momentu zawisania (kluczowa informacja dla lekarza!).",
          "Sprawdzić czy wiatr nie zagraża ustawieniu drabiny mechanicznej.",
        ],
      },
      {
        title: "2. Stanowisko na kondygnacji powyżej (Two-Rope System)",
        desc: "Ponieważ 40 m w silnym wietrze przekracza bezpieczny kąt Ladder 18, zespół Rope Rescue (Squad 18) wbiega piętro wyżej. Zakłada punkty kotwiczenia na stalowych kolumnach nośnych, sprawdza krawędź żelbetu ochraniaczem i buduje układ z liny roboczej (Main) oraz całkowicie niezależnej liny asekuracyjnej (Belay).",
        checklist: [
          "Zawsze druga para oczu sprawdza wszystkie węzły i zakręcone karabinki (Buddy Check!).",
          "Nikt nie zbliża się na mniej niż 2 metry od nieosłoniętej krawędzi bez wpięcia w asekurację.",
        ],
      },
      {
        title: "3. Zejście i manewr „Pick-Off”",
        desc: "Ratownik zjeżdża obok wiszącego robotnika, natychmiast wpina jego uprząż w swój podwójny system asekuracyjny, po czym przenosi ciężar jego ciała (odcinając lub odpinając starą lonżę roboczą). Jeśli trwa to dłużej, od razu zakłada mu pętlę pod stopy, żeby odciążyć żyły udowe.",
        checklist: [
          "Sprawdzić przytomność pacjenta i ewentualne urazy od uderzenia w ścianę.",
        ],
      },
      {
        title: "4. Zjazd na parter i opieka po-ratunkowa",
        desc: "Na zsynchronizowaną komendę zespołu na górze ratownik wraz z pacjentem zjeżdżają płynnie w stronę tarasu lub ziemi (unikanie szarpnięć). Na dole Paramedic monitoruje ciśnienie i rytm serca (EKG — ryzyko zaburzeń elektrolitowych po uciśnięciu naczyń).",
        checklist: [
          "Ostrożnie monitorować pacjenta w pozycji komfortowej/półsiedzącej zgodnie z lokalnym protokołem EMS (unikać gwałtownej zmiany z pionu do poziomu przy skrajnym zastoju krwi).",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Żelazne zasady — ratownictwo wysokościowe",
      items: [
        "Brak podwójnej liny (Main + niezależny Belay) jest niedopuszczalny w akcjach ratowniczych!",
        "Tarcie liny o ostrą krawędź betonu lub rusztowania bez ochraniacza (edge pad) przecina linę w sekundy!",
        "Każdy na dole w strefie Drop Zone musi mieć kask i patrzeć w górę na komendy.",
        "Suspension Trauma zabija nawet przy pozornie „zdrowym” pracowniku bez krwawienia — liczy się każda minuta!",
      ],
    },
    rpExample: {
      title: "Downtown LS — „Wiszący na 40 metrach pod Mile High”",
      dispatch:
        "High-Angle Rope Rescue, Mile High Club construction site, Downtown LS. Construction worker fell off shifted scaffold, hanging in harness approx. 130 feet up. Conscious but dizzy. Squad 18, Ladder 18, Rescue 18, LSPD.",
      radio: [
        "Battalion 18: „Dispatch, Mile High Command established. Worker suspended ~40 meters on West facade, time suspended approx. 6 minutes. Drop zone cleared by LSPD. Ladder 18 obstructed by crane wires — deploying Squad 18 Rope Team.”",
        "Rope Lead (Squad 18): „Command, bombproof anchor built on Level 14 concrete columns, edge rollers set, buddy check complete on Main and Belay. Rescuer descending now.”",
        "Rescuer 1: „Contact made! Worker attached to pick-off strap, old lanyard cut. Ready for controlled lower to ground EMS.”",
        "Rescue 18: „Command, patient received, vitals borderline dizzy, cardiac monitor attached, transporting Code 3 for suspension trauma evaluation.”",
      ],
      narrative: [
        "Na dole panuje cisza przerywana tylko gwizdem wiatru i krótkimi komendami przez radio: „Main slack — Belay tight — Lowering”.",
        "W ciągu 14 minut od zgłoszenia robotnik bezpiecznie dotyka nogami ziemi i oddaje kask ratownikom.",
      ],
      rpNote:
        "Pamiętaj w FiveM RP: nawet jeśli skrypt nie ma lin, świetny opis `/me` (kotwice, edge roller, Buddy Check, Main+Belay, zegar Suspension Trauma) zamienia tę akcję w kinowy majstersztyk!",
    },
    commonMistakes: [
      "Praca na jednej linie bez niezależnej asekuracji (Belay).",
      "Przerzucenie liny prosto po ostrej krawędzi dachu bez ochraniacza.",
      "Brak zamknięcia strefy zrzutu (Drop Zone) pod rusztowaniem.",
      "Brak sprawdzenia czasu wiszenia (Suspension Trauma!).",
      "Zbliżanie się do nieosłoniętej krawędzi na dachu bez własnej uprzęży.",
    ],
    relatedIds: ["cat15-dachowanie", "cat15-katastrofa-budowlana", "cat15-poszukiwania-zaginionej-osoby"],
    sourceIds: ["nfpa_1670", "osha_fire", "nfpa_1500", "fema_nims", "safd_rp"],
    scenarioMeta: {
      incidentType: "Ratownictwo wysokościowe (High-Angle / Suspension Trauma)",
      priority: "Krytyczny",
      units: ["Squad 18 (Rope Rescue)", "Ladder 18", "Engine 18", "Rescue 18", "Battalion 18", "LSPD"],
      hazards: [
        "Śmiertelne ryzyko Suspension Trauma (zegar 15–20 min)",
        "Upadek z wysokości 40 m i strefa spadających narzędzi (Drop Zone)",
        "Przetarcie liny o ostre krawędzie konstrukcji",
        "Silny wiatr na otwartej fasadzie wieżowca",
      ],
      commandStructure: "Technical Rescue ICS (Mile High Command — Rigging/Anchor, Drop Zone Safety, EMS)",
      agencies: ["SAFD Technical Rescue", "EMS (ALS)", "LSPD (zamknięcie ulicy)", "Kierownik budowy / inspekcja BHP"],
      completionCriteria: [
        "Pracownik bezpiecznie opuszczony i przewieziony do szpitala na ocenę kardiologiczną.",
        "Zespół skompletował i skontrolował sprzęt linowy.",
        "Budowa przekazana kierownikowi / inspekcji BHP (zakaz pracy do naprawy rusztowania).",
      ],
    },
  },
  // =========================================================================
  // 15.26 — POSZUKIWANIA ZAGINIONEJ OSOBY (SAR)
  // =========================================================================
  {
    id: "cat15-poszukiwania-zaginionej-osoby",
    categoryId: "cat-15",
    code: "15.26",
    title: "Poszukiwania zaginionej osoby w górach (Missing Person SAR)",
    shortTitle: "Poszukiwania osoby",
    badge: "Scenariusz RP • Priorytet • SAR / Terenowy",
    standardType: "hybrid",
    trainingRequired: "Search and Rescue (SAR), LKP, Unified Command i termowizja FLIR",
    tags: ["poszukiwania", "sar", "raton canyon", "cassidy creek", "zaginiony", "flir", "śmigłowiec", "saspr", "lkp", "hipotermia"],
    summary:
      "Późnym popołudniem w chłodnym Raton Canyon zaginął 11-letni chłopiec w czerwonej kurtce (ostatni kontakt 3 godziny temu, słaby ping telefonu przy znaku szlaku B). Scenariusz ćwiczy wyznaczenie LKP (Last Known Point), szybkie zespoły tropiące (Hasty Teams), wsparcie śmigłowca FLIR, współpracę z SASPR/LSSD oraz opiekę nad wyziębionym dzieckiem.",
    photoId: "mountain_sar_helicopter",
    basicInfo: [
      "W akcjach poszukiwawczo-ratowniczych (SAR) kluczowa jest zasada „Containment First”: zanim setki ratowników rozbiegną się chaotycznie w krzaki, należy obstawić główne wyjścia ze szlaków, drogi gruntowe i koryto potoku, żeby zaginiony nie wyszedł niezauważony.",
      "Punktem wyjścia jest dokładny LKP (Last Known Point — ostatnie potwierdzone miejsce pobytu) oraz wywiad z rodzicami: ubiór (czerwona kurtka!), choroby, zapas wody, bateria telefonu i zachowanie dziecka (czy się boi hałasu lub obcych?).",
      "Szybkie zespoły (Hasty Teams) idą szlakami i potokiem wołając i zostawiając chwile ciszy do nasłuchiwania, podczas gdy śmigłowiec Air Squad przeszukuje kamerą termowizyjną (FLIR) trudno dostępne jary.",
    ],
    purpose:
      "Nauczenie metodycznego prowadzenia poszukiwań górskich z podziałem na sektory (Hasty Teams vs Containment), skutecznego współdziałania Unified Command (SAFD + SASPR + LSSD + Air) oraz zapobiegania hipotermii.",
    whenToUse: [
      "Przy zgłoszeniach zaginionych turystów, dzieci lub wspinaczy w Raton Canyon, Mount Chiliad lub Paleto Forest.",
      "Gdy zapada zmrok i spada temperatura w górach.",
    ],
    equipment: [
      { name: "Plecaki SAR: latarki czołowe, gwizdki, GPS/mapa sektorowa, zapas wody", note: "Komunikacja i oznaczenie przebytych szlaków" },
      { name: "Radio taktyczne wielokanałowe (łączność z SASPR i Air Squad)", note: "Utrzymanie zasięgu w głębokim kanionie" },
      { name: "Kamera termowizyjna FLIR (śmigłowiec) lub dron SAR", note: "Szybkie pokrycie skarpy przed nocą" },
      { name: "Folia termiczna (NRC), ogrzewacze chemiczne, szyna na kostkę", note: "Hipotermia i częsty uraz skręceniowy" },
      { name: "Nosze terenowe (Stokes Basket z kołem) lub ewakuacja powietrzna", note: "Transport ze szlaku" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Poszukiwania zaginionego dziecka (SAR)",
      nodes: [
        { id: "sr1", label: "Wejście na szlak — Command Post na parkingu", type: "start", detail: "Unified Command: SAFD + SASPR + LSSD.", yesTo: "sr2" },
        { id: "sr2", label: "Wywiad z rodzicami + wyznaczenie LKP", type: "process", detail: "Czerwona kurtka, 11 lat, ostatni ping: znak B.", yesTo: "sr3" },
        { id: "sr3", label: "Containment (patrole na drogach) + Hasty Teams na szlaki", type: "process", detail: "Krok: głośne wołanie -> 20 s ciszy na nasłuch.", yesTo: "sr4" },
        { id: "sr4", label: "Wsparcie z powietrza: FLIR wzdłuż Cassidy Creek", type: "process", detail: "Utrzymać czystość korespondencji Air-to-Ground.", yesTo: "sr5" },
        { id: "sr5", label: "Czy znaleziono ślad lub wykryto źródło ciepła?", type: "decision", yesTo: "sr6", noTo: "sr3" },
        { id: "sr6", label: "Potwierdzenie kontaktu — ocena ABCDE i hipotermii", type: "process", detail: "Skręcona kostka, łagodne wychłodzenie — okryć NRC!", yesTo: "sr7" },
        { id: "sr7", label: "Transport (terenowy / śmigłowiec) do rodziców i EMS", type: "end", detail: "Odwołać wszystkie zespoły i przeliczyć ludzi!" },
      ],
    },
    steps: [
      {
        title: "1. Unified Command i ustalenie LKP",
        desc: "Na parkingu u wylotu szlaku Cassidy Creek powstaje Command Post z udziałem SAFD, leśniczych SASPR i zastępcy szeryfa LSSD. Rodzice dostarczają dokładny opis 11-latka (czerwona kurtka, niebieski plecak, lekki strach przed ciemnością) oraz ostatni ping telefonu z okolic znaku B.",
        checklist: [
          "Zabezpieczyć obuwie/bluzę dziecka dla ewentualnego psa tropiącego (K9 — nie dotykać gołymi rękami!).",
          "Poprosić rodziców, żeby zostali w Command Post (nie rozchodzili się na szlak!).",
        ],
      },
      {
        title: "2. Rozmieszczenie sił — Containment i Hasty Teams",
        desc: "Zamiast wysyłać wszystkich jednym szlakiem, LSSD obstawia drogi wyjazdowe (Containment), SASPR i dwaj strażacy idą jako Hasty Team 1 prosto od LKP w stronę potoku, a Hasty Team 2 idzie granią nad wąwozem.",
        checklist: [
          "Technika „Sound Sweep”: zatrzymać się, krzyknąć imię dziecka, a potem słuchać w absolutnej ciszy przez 20 sekund.",
          "Zawsze notować godzinę i sektor każdego zespołu na tablicy Command Post.",
        ],
      },
      {
        title: "3. Wsparcie lotnicze (Air Squad FLIR)",
        desc: "Wraz z zachodem słońca śmigłowiec patroluje skarpę wzdłuż strumienia kamerą termowizyjną. Operator zgłasza mały punkt ciepła przy głazach 300 m poniżej znaku B — naprowadza Hasty Team 1 latarką/strobe.",
        checklist: [
          "Po znalezieniu dziecka natychmiast potwierdzić tożsamość i stan przytomności przez radio.",
        ],
      },
      {
        title: "4. Ogrzanie, szyna i wyprowadzenie",
        desc: "Chłopiec siedzi zwinięty pod skałą, jest wystraszony, drży z zimna i ma skręconą kostkę. Strażak zdejmuje wilgotną bluzę, zakłada suchy koc termiczny, ogrzewacze pod pachy/kark i stabilizuje kostkę szyną, a następnie zespół bezpiecznie znosi go w koszu Stokes do ambulansu.",
        checklist: [
          "Zrobić pełne przeliczenie wszystkich ratowników i zakończyć wszystkie sektory (Zero left in the canyon!).",
        ],
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia podczas górskich poszukiwań (SAR)",
      items: [
        "Zapadający zmrok i gwałtowny spadek temperatury w kanionie — ryzyko wychłodzenia zarówno dziecka, jak i nieprzygotowanych ratowników.",
        "Niebezpieczne luźne kamienie i urwiska nad strumieniem Cassidy Creek.",
        "Brak zasięgu radiowego w głębokich wąwozach (potrzeba przekaźnika na grani lub śmigłowca).",
        "Emocjonalne wtargnięcie rodziców lub ochotników na niebezpieczny teren bez nadzoru.",
      ],
    },
    rpExample: {
      title: "Raton Canyon — „Czerwona kurtka nad Cassidy Creek”",
      dispatch:
        "Missing Person / SAR, Raton Canyon trailhead (Cassidy Creek). 11-year-old male separated from family 3 hours ago, wearing red jacket. Last phone ping near Marker B. Dropping temp. Unified Response: SAFD, SASPR, LSSD, Air Squad.",
      radio: [
        "Battalion 18: „All units, Raton Command established at trailhead parking in Unified Command with SASPR and LSSD. Hasty Team 1 advance to Marker B LKP, Hasty Team 2 high ridge. Air 1 sweep creek bed on FLIR.”",
        "Air Squad 1: „Raton Command, Air 1 has a stationary heat signature 300 yards southwest of Marker B near boulders. Shining light spot for Hasty Team 1.”",
        "Hasty Team 1: „Command, subject located! 11yo male alert, mild shivering, right ankle sprain. Wrapping in emergency blankets, packaging in Stokes for carry-out.”",
      ],
      narrative: [
        "Na znaku B zespół zatrzymuje się, gasi latarki i na chwilę zamiera — ciche wołanie miesza się z szumem strumienia, aż z góry przychodzi potwierdzenie od operatora termowizji.",
        "Na parkingu wzruszeni rodzice czekają z ciepłą herbatą obok Rescue 18, gdy strażacy z uśmiechem oddają im chłopca.",
      ],
      rpNote:
        "Prawdziwy popis współpracy trzech agencji w FiveM RP: SAFD (medycyna i transport), SASPR (znajomość szlaków), LSSD (Containment/wywiad) oraz śmigłowiec (FLIR). Nie zapomnij na koniec przeliczyć swoich własnych zespołów!",
    },
    commonMistakes: [
      "Chaotyczne rozbiegnięcie się wszystkich w jednym miejscu bez wyznaczenia LKP i Containment.",
      "Wypuszczenie zdenerwowanych rodziców samych do ciemnego lasu.",
      "Głośne ciągłe rozmowy i bieganie bez przerw ciszy na nasłuch.",
      "Brak zapasowej wody, latarek i odzieży termicznej dla ratowników przed nocą.",
      "Niezrobienie końcowego przeliczenia (PAR) własnych zespołów po odnalezieniu osoby.",
    ],
    relatedIds: ["cat15-pozar-lasu", "cat15-osoba-na-wysokosci", "cat15-zalanie-budynku"],
    sourceIds: ["nfpa_1670", "fema_nims", "lacofd", "safd_rp"],
    scenarioMeta: {
      incidentType: "Poszukiwania zaginionej osoby w terenie górskim (SAR)",
      priority: "Priorytet",
      units: ["Squad 18 (SAR Team)", "Brush 18", "Air Squad 1 (FLIR)", "Rescue 18", "Battalion 18", "SASPR", "LSSD"],
      hazards: [
        "Zapadający zmrok i gwałtowny spadek temperatury (hipotermia)",
        "Strome urwiska, śliskie kamienie i luźny żwir",
        "Martwe strefy radiowe w kanionie",
        "Niebezpieczeństwo zagubienia własnych ratowników",
      ],
      commandStructure: "Unified Command (SAFD Battalion 18 + SASPR + LSSD; Air Branch + Hasty Teams)",
      agencies: ["SAFD", "SASPR (leśniczy)", "LSSD (drogi/wywiad/K9)", "Air Support"],
      completionCriteria: [
        "Dziecko odnalezione, ogrzane, zbadane i przekazane rodzicom/EMS.",
        "Wszystkie zespoły SAR powróciły bezpiecznie do Command Post (PAR potwierdzone).",
        "Zakończenie blokad dróg i raport do dyspozytorni.",
      ],
    },
  },

  // =========================================================================
  // 15.27 — WYPADEK NA AUTOSTRADZIE SZYBKIEGO RUCHU (HIGH-SPEED TIM)
  // =========================================================================
  {
    id: "cat15-wypadek-na-autostradzie",
    categoryId: "cat-15",
    code: "15.27",
    title: "Wypadek na autostradzie szybkiego ruchu (Highway Crash — TIM)",
    shortTitle: "Wypadek na autostradzie",
    badge: "Scenariusz RP • Krytyczny • TIM / Blocking",
    standardType: "hybrid",
    trainingRequired: "Traffic Incident Management (TIM), ANSI vests i taktyka blocking",
    tags: ["autostrada", "del perro freeway", "i-5", "tim", "blocking", "kamizelka odblaskowa", "hit and run", "sahp", "traffic break"],
    summary:
      "Wypadek podczas godzin szczytu na szybkim lewym pasie (#1) Los Santos Freeway: tylne uderzenie w furgonetkę techniczną i zbiegający z miejsca sprawca. Zdarzenie o skrajnym ryzyku śmiertelnego potrącenia ratowników (Struck-By!). Ćwiczy precyzyjne ustawienie tarczy ochronnej (Engine blocking 20–30°), pracę w kamizelkach ANSI i błyskawiczne przywrócenie przejezdności z SAHP.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Więcej strażaków i policjantów w USA ginie podczas zwykłej pracy na autostradzie (potrącenie przez rozkojarzonych kierowców) niż w bezpośrednim pożarze budynku! Dlatego głównym wrogiem w tym scenariuszu jest pędzący obok ruch.",
      "Standard TIM (Traffic Incident Management) wymaga: ustawienia ciężkiego wozu gaśniczego 30 m PRZED miejscem wypadku (upstream) pod kątem 20–30° z kołami skręconymi od miejsca pracy (żeby po uderzeniu wóz nie wleciał na ratowników!), wyłączenia zbędnych przednich białych świateł oślepiających nadjeżdżających w nocy oraz noszenia kamizelek odblaskowych ANSI przez każdego.",
      "Każda minuta zamknięcia 4-pasmowej autostrady zwiększa korek i ryzyko wtórnego wypadku z tyłu kolejki — SAHP wykonuje tzw. „Traffic Break” i zamyka wyłącznie absolutnie niezbędną liczbę pasów.",
    ],
    purpose:
      "Wpojenie bezwzględnej dyscypliny bezpieczeństwa drogowego (TIM): kąta blokowania, skręcenia kół przednich, obserwatora ruchu (Traffic Spotter), pracy od strony bezpiecznej (nie od czynnego pasa!) oraz szybkiej współpracy z SAHP.",
    whenToUse: [
      "Przy każdej kolizji na pasach szybkiego ruchu (Los Santos Freeway, Del Perro Freeway, Palomino Freeway).",
      "Jako obowiązkowy trening przetrwania dla nowych strażaków Station 18.",
    ],
    equipment: [
      { name: "Kamizelki odblaskowe ANSI klasy 2/3", note: "Obowiązkowe dla KAŻDEGO ratownika na jezdni!" },
      { name: "Ciężki wóz blokujący (Engine 18 / Blocking Apparatus)", note: "Ustawiony 30 m przed sceną, skręcone koła" },
      { name: "Długa seria pachołków (cone taper) + tablica kierunkowa", note: "Stopniowe zwężenie pasa ruchu" },
      { name: "Zestaw pierwszej pomocy / stabilizacji i miotła + sorbent", note: "Minimalny czas obecności na pasie #1" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Bezpieczeństwo autostrady (TIM)",
      nodes: [
        { id: "hw1", label: "Podjazd pod kątem 20–30° — 30 m PRZED wrakiem", type: "start", detail: "Koła skręcone OD ratowników (na wypadek uderzenia!).", yesTo: "hw2" },
        { id: "hw2", label: "Kamizelki ANSI + wyjście od strony bariery (NO traffic side!)", type: "warning", detail: "Zakaz wysiadania wprost na czynny pas #2!", yesTo: "hw3" },
        { id: "hw3", label: "SAHP wykonuje Traffic Break / zamyka pasy #1 i #2", type: "process", detail: "Wyznaczyć Traffic Spotter z gwizdkiem/klaksonem.", yesTo: "hw4" },
        { id: "hw4", label: "Czy poszkodowany wymaga hydrauliki lub szybkiego EMS?", type: "decision", yesTo: "hw5", noTo: "hw6" },
        { id: "hw5", label: "Błyskawiczny Load-and-Go do Rescue 18 za tarczą Engine", type: "process", detail: "Karetka zawsze parkuje ZA blokującym wozem!", yesTo: "hw6" },
        { id: "hw6", label: "Szybkie uprzątnięcie szkła/plam (Quick Clearance)", type: "process", detail: "Minimalizować czas postoju w godzinach szczytu.", yesTo: "hw7" },
        { id: "hw7", label: "Wyjazd za osłoną SAHP — przywrócenie płynności", type: "end", detail: "Ostatni pachołek zbiera się od końca." },
      ],
    },
    steps: [
      {
        title: "1. Pozycjonowanie „tarczy” (Engine Blocking)",
        desc: "Engine 18 dojeżdża na szybki pas #1 w godzinach szczytu i ustawia się 30 metrów przed rozbitym sedanem i furgonetką pod kątem 25°. Kierowca skręca przednie koła w stronę betonowego rozdzielnika — gdyby rozpędzone auto uderzyło w tył Engine, zostanie odbite od pracującej załogi!",
        checklist: [
          "Ambulans Rescue 18 ZAWSZE zatrzymuje się dalej (downstream) za bezpieczną tarczą Engine 18.",
          "Wyłączyć zbędne oślepiające światła robocze w nocy, zostawić tylną strzałę kierunkową.",
        ],
      },
      {
        title: "2. Wyjście od strony bezpiecznej i Traffic Spotter",
        desc: "Wszyscy strażacy nakładają kamizelki ANSI przed otwarciem drzwi i wysiadają od strony betonowego rozdzielnika (NIGDY w stronę pędzącego pasa #2!). Jeden strażak lub policjant pełni rolę wyłącznie obserwatora ruchu z gwizdkiem.",
        checklist: [
          "Nigdy nie odwracać się plecami do nadjeżdżających samochodów!",
        ],
      },
      {
        title: "3. Szybka ocena medyczna i opis zbiega dla SAHP",
        desc: "Dwóch pasażerów sedana jest przytomnych z bólem karku i otarciami, kierowca furgonetki ma lekką ranę czoła — równocześnie podaje SAHP kolor i fragment tablicy zbiegłego samochodu.",
        checklist: [
          "Załoga medyczna wprowadza pacjentów na nosze dokładnie między betonowym murem a wrakiem.",
          "Zebranie informacji o zbiegłym aucie przekazać od razu patrolowi SAHP (nie biegać samemu w pościg!).",
        ],
      },
      {
        title: "4. Szybkie oczyszczenie (Quick Clearance)",
        desc: "Po załadowaniu rannych i sfotografowaniu szkód przez SAHP strażacy szybko zamiatają odłamki i neutralizują mały wyciek chłodziwa, aby otworzyć pas #1 tak wcześnie, jak to bezpieczne.",
        checklist: [
          "Zbierać pachołki idąc tyłem do bezpiecznej strony, patrząc na zbliżające się pojazdy (w osłonie SAHP!).",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Złote zasady przeżycia na autostradzie (TIM)",
      items: [
        "WYSOKIE RYZYKO POTRĄCENIA — 100% załogi musi mieć kamizelkę odblaskową ANSI!",
        "NIGDY nie wysiadać z wozu po stronie czynnego pasa ruchu!",
        "Zawsze skręcać przednie koła blokującego Engine w przeciwną stronę niż miejsce pracy ratowników.",
        "Ambulans i sprzęt zawsze parkują ZA blokującym wozem gaśniczym, nigdy PRZED nim.",
      ],
    },
    rpExample: {
      title: "Los Santos Freeway — „Godziny szczytu na pasie #1”",
      dispatch:
        "Highway Collision — Blocking Fast Lane #1, Los Santos Freeway westbound near Del Perro Freeway junction. Rear-end crash involving utility van and sedan, suspect vehicle fled scene. Heavy traffic, 3 injured. Engine 18, Rescue 18, SAHP.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 blocking lanes #1 and #2 westbound, 100 feet upstream angled 25 degrees, wheels cut toward center divider. All crew in ANSI vests. Requesting SAHP traffic break immediately.”",
        "SAHP 2-08: „Command, SAHP unit executing rolling traffic break one mile back. Copy suspect vehicle description — silver coupe with front bumper damage.”",
        "Rescue 18: „Command, parked safely downstream of Engine 18. Three minor trauma patients loaded from divider side, clearing to Pillbox Hill.”",
      ],
      narrative: [
        "Kierowca ciężarówki za późno zmienia pas — gdy opony piszczą 50 m wcześniej, gwizdek Traffic Spottera stawia załogę natychmiast przy betonowej barierze.",
        "Po odjeździe karetki i lawecie SAHP eskortuje bezpieczne zebranie pachołków i otwiera autostradę po 24 minutach.",
      ],
      rpNote:
        "Świetny test realizmu drogowego dla FiveM RP — sprawdź, czy załoga pamięta o ustawieniu ukośnym, skręceniu kół, kamizelkach ANSI, wysiadaniu od bariery oraz stawianiu karetki ZA wozem gaśniczym!",
    },
    commonMistakes: [
      "Brak kamizelek odblaskowych na czynnej autostradzie.",
      "Wysiadanie z kabiny prosto na pas sąsiedni obok pędzących aut.",
      "Zaparkowanie delikatnego ambulansu przed wozem gaśniczym jako „pierwszej tarczy”.",
      "Ustawienie wozu blokującego prosto w osi jezdni z kołami skierowanymi w stronę ratowników.",
      "Praca plecami do ruchu bez wyznaczonego Traffic Spottera.",
    ],
    relatedIds: ["cat15-wypadek-wielopojazdowy", "cat15-wypadek-dwoch-samochodow", "cat15-wypadek-ciezarowki"],
    sourceIds: ["fema_nims", "nfpa_1500", "nhtsa_ems", "usfa", "safd_rp"],
    scenarioMeta: {
      incidentType: "Wypadek na autostradzie w godzinach szczytu (TIM)",
      priority: "Krytyczny",
      units: ["Engine 18 (Blocking)", "Rescue 18", "SAHP (Traffic Break & pościg informacji)"],
      hazards: [
        "Ekstremalne ryzyko śmiertelnego potrącenia przez pędzące pojazdy",
        "Wtórne kolizje na końcu narastającego korka",
        "Rozbite szkło i wyciek chłodziwa na szybkim pasie",
        "Chaos informacyjny (zbiegły sprawca kolizji)",
      ],
      commandStructure: "Unified Command (SAFD Engine Officer + SAHP Supervisor — Traffic Break & Quick Clearance)",
      agencies: ["SAFD", "EMS", "SAHP", "Pomoc drogowa (laweta)"],
      completionCriteria: [
        "Poszkodowani zabrani z bezpiecznej strony bariery do szpitala.",
        "Szkło i wycieki usunięte (Quick Clearance).",
        "Pas #1 bezpiecznie otwarty za zgodą SAHP.",
      ],
    },
  },

  // =========================================================================
  // 15.28 — POŻAR STACJI BENZYNOWEJ
  // =========================================================================
  {
    id: "cat15-pozar-stacji-benzynowej",
    categoryId: "cat-15",
    code: "15.28",
    title: "Pożar dystrybutora na stacji benzynowej (Fuel Station Fire)",
    shortTitle: "Pożar stacji benzynowej",
    badge: "Scenariusz RP • Krytyczny • Klasa B / E-Stop",
    standardType: "hybrid",
    trainingRequired: "Gaszenie pożarów klasy B (piana/proszek), E-Stop i ochrona cysterny",
    tags: ["stacja benzynowa", "ron", "harmony", "route 68", "dystrybutor", "e-stop", "piana", "cysterna", "lpg"],
    summary:
      "Pijany kierowca uderzył w dystrybutor nr 3 na stacji RON przy Route 68 w Harmony — iskra zapaliła rozlaną benzynę płynącą pod wiatę w stronę sklepu, klatki z butlami LPG oraz zaparkowanej cysterny paliwowej. Priorytet nr 1: natychmiastowy przycisk E-STOP, ZAKAZ lania czystej wody, piana klasy B i chłodzenie cysterny!",
    photoId: "hazmat_tanker_placard",
    basicInfo: [
      "Na stacji benzynowej połączenie rozlanej benzyny, klatki z butlami propanowymi i stojącej obok cysterny dostawczej tworzy jedno z najgroźniejszych zagrożeń w całym San Andreas (ryzyko gwałtownego pożaru rozlewiskowego i wybuchu zbiornika BLEVE!).",
      "Pierwszym działaniem przed użyciem gaśnicy jest zlokalizowanie i wciśnięcie czerwonego przycisku awaryjnego wyłączenia pomp (Emergency Shutoff / E-Stop) znajdującego się zazwyczaj na zewnętrznej ścianie sklepu lub przy kasie — bez niego uszkodzona pompa cały czas pompuje świeże paliwo do ognia!",
      "Zwykły zwarty prąd wody ROZNIECI płonącą benzynę po całym parkingu! Właściwym środkiem jest wyłącznie piana klasy B (AFFF/AR-AFFF) lub duży wyrzut proszku gaśniczego, wsparte przez chłodzenie wodne wyłącznie ścian klatki LPG i cysterny.",
    ],
    purpose:
      "Przećwiczenie reakcji na pożar klasy B w obiekcie wysokiego ryzyka: priorytet E-Stop, ewakuacja 150 m, ochrona klatki LPG i cysterny oraz skuteczna aplikacja piany bez rozchlapywania płonącego paliwa.",
    whenToUse: [
      "Przy kolizjach z dystrybutorem lub pożarach aut na stacjach benzynowych (Harmony, LTD, RON, Paleto).",
      "W trakcie ćwiczeń dowódczych i HazMat/Class B Station 18.",
    ],
    equipment: [
      { name: "Działko/linia pianowa klasy B (AFFF / koncentrat pianotwórczy)", note: "Jedyny bezpieczny środek na kałużę benzyny!" },
      { name: "Duże gaśnice proszkowe (ABC/BC)", note: "Do wstępnego zbicia płomienia przy dystrybutorze" },
      { name: "Monitor / linia chłodząca 2.5\" (wyłącznie na cysternę i klatkę LPG!)", note: "NIE lać bezpośrednio w kałużę paliwa" },
      { name: "Rękawy chłonne (hazmat booms) i mata do studzienki", note: "Zatrzymanie odpływu piany z benzyną" },
      { name: "Pełne PPE + SCBA + tablica bezpieczeństwa (150 m)", note: "Ekstremalne promieniowanie cieplne" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Pożar stacji benzynowej (RON)",
      nodes: [
        { id: "gs1", label: "Zatrzymanie 100–150 m nawietrznie — E-STOP!", type: "start", detail: "Wcisnąć awaryjne odcięcie pomp na ścianie/u kasjera.", yesTo: "gs2" },
        { id: "gs2", label: "Ewakuacja sklepu, kierowców i zamknięcie Route 68", type: "process", detail: "Kordon LSSD min. 150 m — pijanym kierowcą zajmie się EMS/LSSD.", yesTo: "gs3" },
        { id: "gs3", label: "Czy płomień grzeje cysternę lub klatkę butli LPG?", type: "decision", yesTo: "gs4", noTo: "gs5" },
        { id: "gs4", label: "Natychmiastowe CHŁODZENIE zbiorników zza osłony!", type: "warning", detail: "Priorytet absolutny: zapobiec BLEVE!", yesTo: "gs5" },
        { id: "gs5", label: "Aplikacja koca PIANOWEGO (klasa B) — ZERO wody w paliwo!", type: "process", detail: "Sztuka: odbijać pianę łagodnie od krawędzi (nie rozbryzgiwać).", yesTo: "gs6" },
        { id: "gs6", label: "Ogień zduszony i brak cofnięcia pod wiatę?", type: "decision", yesTo: "gs7", noTo: "gs4" },
        { id: "gs7", label: "Kordon utrzymany + tamy sorbentowe + inspektor", type: "end", detail: "Stacja zamknięta, sprawdzenie podziemnych zbiorników." },
      ],
    },
    steps: [
      {
        title: "1. E-Stop i natychmiastowa izolacja 150 m",
        desc: "Dowódca Engine 18 ustawia wóz nawietrznie w bezpiecznej odległości i nie pozwala wjeżdżać kolejnym autom na stację. Kasjer potwierdza wciśnięcie czerwonego grzybka Emergency Shutoff (wyłącza pompy i zasilanie dystrybutorów). LSSD zamyka odcinek Route 68 i przejmuje pijanego sprawcę wyciągniętego z auta przez świadków.",
        checklist: [
          "Upewnić się, że wszyscy klienci ze sklepu i toalety wyszli na drugą stronę ulicy.",
          "Natychmiast wezwać dodatkowe jednostki (2nd Engine + Water Tender + HazMat).",
        ],
      },
      {
        title: "2. Obrona ekspozycji: cysterna i klatka LPG",
        desc: "W odległości 10 m od płonącego dystrybutora stoi klatka z butlami propanu oraz cysterna paliwowa podczas rozładunku! Kierowca cysterny zdążył uciec. Jedna silna linia wodna z osłony zaczyna nieprzerwanie chłodzić płaszcz cysterny i klatkę LPG, aby nie dopuścić do wybuchu BLEVE.",
        checklist: [
          "Chłodzić głównie górną powierzchnię zbiornika nad linią cieczy (strefa par!).",
          "Nie podchodzić od czoła dennic zbiornika!",
        ],
      },
      {
        title: "3. Piana gaśnicza klasy B na rozlaną benzynę",
        desc: "Druga rota buduje gęsty koc pianowy (AFFF), podając go łagodnie z boku — odbijając strumień od betonu lub murku, żeby nie rozpryskiwać płonącej benzyny. Piana odcina dostęp tlenu i tłumi palne pary.",
        checklist: [
          "Nigdy nie lać zwartego strumienia wody bezpośrednio w płonącą kałużę!",
          "Po ugaszeniu płomienia NIE rozrywać koca pianowego — utrzymywać warstwę ochronną aż wszystko wystygnie.",
        ],
      },
      {
        title: "4. Kontrola ekologiczna i przekazanie",
        desc: "Na odpływach kanalizacyjnych wokół placu strażacy układają tamy sorbentowe. Następnie służby środowiskowe, inspektor pożarowy oraz serwis stacji kontrolują szczelność rur podziemnych i bezpiecznie przepompowują cysternę.",
        checklist: [
          "Pijany sprawca sprawdzony przez EMS i przekazany do dyspozycji LSSD.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Katastrofalne zagrożenia na stacji paliw",
      items: [
        "Wylanie czystej wody na płonącą benzynę natychmiast rozlewa pożar pod wiatę, sklep i cysternę!",
        "Brak wyłączenia przycisku E-STOP powoduje ciągłe pompowanie paliwa prosto w ogień.",
        "Ryzyko BLEVE rozgrzanej cysterny lub butli propanu z klatki (kula ognia i strefa rażenia setki metrów!).",
        "Pary benzyny są cięższe od powietrza — zbierają się przy ziemi i w zagłębieniach/studzienkach.",
      ],
    },
    rpExample: {
      title: "Harmony RON — „Skoszony dystrybutor nr 3”",
      dispatch:
        "Fuel Station Fire — Upgrade to Critical Response, RON Gas Station, Route 68, Harmony. Impaired driver struck pump #3, gasoline pooling and burning near propane cage and parked fuel tanker. Engine 18, Engine 19, Water Tender 18, Rescue 18, LSSD.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 staged 350 feet upwind. Pump #3 knocked over, active running fuel fire creeping toward tanker truck. Confirming clerk hit E-STOP! Requesting full Route 68 shutdown and Water Tender.”",
        "Harmony Command: „Engine 18, deploy Class B foam blanket softly from upwind flank — NO straight water on fuel! Engine 19, set cooling monitor on tanker vapor space and LPG cage immediately.”",
        "LSSD 4-12: „Command, highway blocked 200 meters out both sides. Suspected DUI driver pulled clear by witnesses, awaiting Rescue 18 check then custody.”",
        "Harmony Command: „Foam blanket holding, flames out! Maintaining vapor suppression and diking storm drains for HazMat contractor.”",
      ],
      narrative: [
        "Płomienie odbijają się pomarańczowym blaskiem od dachu wiaty, ale precyzyjnie rzucony koc piany stopniowo dusi ogień centymetr po centymetrze.",
        "Równocześnie woda z monitora chłodzi bok cysterny, nie dopuszczając do otwarcia jej zaworów bezpieczeństwa.",
      ],
      rpNote:
        "Znakomity scenariusz finałowy dla całej zmiany w Blaine County: pamiętaj o trzech rzeczach, które od razu odróżniają świetne RP: 1) E-STOP, 2) ZAKAZ wody na benzynę (piana!), 3) chłodzenie cysterny i LPG.",
    },
    commonMistakes: [
      "Rozpoczęcie gaszenia bez wyłączenia pomp przyciskiem E-STOP.",
      "Skierowanie pełnego strumienia wody prosto w płonącą kałużę benzyny.",
      "Zignorowanie stojącej obok klatki z butlami LPG i cysterny (brak chłodzenia!).",
      "Stanie bezpośrednio przed dennicą ogrzanej cysterny lub klatki gazowej.",
      "Zbyt małe oddalenie gapiów i samochodów na Route 68.",
    ],
    relatedIds: ["cat15-wyciek-substancji-chemicznej", "cat15-wyciek-gazu", "cat15-pozar-ciezarowki"],
    sourceIds: ["dot_erg", "nfpa_704", "usfa", "nfpa_1500", "safd_rp"],
    scenarioMeta: {
      incidentType: "Pożar stacji benzynowej z zagrożeniem cysterny i LPG",
      priority: "Krytyczny",
      units: ["Engine 18", "Engine 19", "Water Tender 18", "Squad 18 / HazMat", "Rescue 18", "Battalion 18", "LSSD"],
      hazards: [
        "Płonąca benzyna (Class B — zakaz czystej wody!)",
        "Cysterna paliwowa i klatka butli LPG (ryzyko BLEVE)",
        "Ciągły wypływ paliwa przy niewyłączonym E-STOP",
        "Pijany sprawca i klienci w obrębie stacji",
        "Skażenie odpływów kanalizacyjnych mieszaniną piany i paliwa",
      ],
      commandStructure: "Unified Command (Harmony Command — Foam Attack, Exposure Cooling, Traffic/HazMat)",
      agencies: ["SAFD", "EMS", "LSSD (kordon i sprawca)", "Służby środowiskowe & serwis paliwowy"],
      completionCriteria: [
        "Ogień ugaszony i zabezpieczony nienaruszonym kocem pianowym.",
        "Potwierdzone wyłączenie E-STOP, cysterna i LPG wychłodzone.",
        "Spływ piany i paliwa zatrzymany tamami sorbentowymi.",
        "Sprawca i ewentualni świadkowie sprawdzeni przez EMS / przekazani LSSD.",
      ],
    },
  },

  // =========================================================================
  // 15.29 — KATASTROFA BUDOWLANA / ZAWALENIE (USAR)
  // =========================================================================
  {
    id: "cat15-katastrofa-budowlana",
    categoryId: "cat-15",
    code: "15.29",
    title: "Katastrofa budowlana — zawalenie stropu (Structural Collapse / USAR)",
    shortTitle: "Katastrofa budowlana",
    badge: "Scenariusz RP • Krytyczny • USAR / Shoring",
    standardType: "hybrid",
    trainingRequired: "Ratownictwo gruzowiskowe (USAR Awareness / Operations, shoring i cisza akustyczna)",
    tags: ["katastrofa budowlana", "zawalenie", "usar", "la mesa", "murrieta heights", "stemplowanie", "shoring", "crush syndrome", "cisza"],
    summary:
      "Podczas nielegalnego wyburzania ściany nośnej w remontowanym magazynie w La Mesa / Murrieta Heights doszło do częściowego zawalenia antresoli (pancake collapse). Czterech robotników jest nieodnalezionych (jeden woła z pustki, drugi ma przygniecioną nogę, dwóch milczy). Scenariusz ćwiczy strefę zawalenia, odcięcie gazu/prądu, stemplowanie (shoring), komendę absolutnej ciszy („ALL QUIET!”) oraz profilaktykę zespołu zmiażdżenia.",
    photoId: "usar_rubble_rescue",
    basicInfo: [
      "Po katastrofie budowlanej największym zabójcą ratowników jest WTÓRNE ZAWALENIE — naruszona konstrukcja wisi często na jednej zgiętej belce. Wejście do środka na własną rękę bez wyłączenia mediów, oceny inżyniera i tymczasowego stemplowania (shoring) potrafi podwoić liczbę ofiar!",
      "W taktyce USAR (Urban Search and Rescue) najpierw wyprowadza się lekkie ofiary z powierzchni (surface rescue), odłącza gaz, prąd i wodę na zewnątrz obiektu, wyznacza Collapse Zone (1.5× wysokości ścian), a następnie stosuje bezwzględną komendę „ALL QUIET!” (wyłączone silniki, piły i agregaty!), żeby usłyszeć ciche stukanie lub głos z głębi pustek (void spaces).",
      "Każdy pacjent z kończyną przygniecioną przez długi czas (powyżej 30–60 min) jest zagrożony śmiertelnym zespołem zmiażdżenia (Crush Syndrome) — przed podniesieniem płyty betonowej Paramedic (ALS) zakłada dostęp IV i podaje płyny!",
    ],
    purpose:
      "Przećwiczenie metodycznej operacji USAR: opanowania odruchu chaotycznego biegania po gruzach, bezpiecznego stemplowania, techniki „All Quiet” do namierzenia milczących ofiar oraz koordynacji EMS przy zespole zmiażdżenia.",
    whenToUse: [
      "Duże wydarzenia ratownicze w strefach remontowych i przemysłowych (Murrieta Heights, La Mesa, budowy Downtown).",
      "Kiedy wymagany jest najwyższy poziom dyscypliny i współpracy Squad/USAR + inżynier + EMS.",
    ],
    equipment: [
      { name: "Zestaw USAR: stemple drewniane/Paratech (shoring), kliny, piły do betonu", note: "Zabezpieczenie stropu przed wejściem głębiej!" },
      { name: "Kamera wziernikowa (search cam) / urządzenia nasłuchowe + gwizdki", note: "Lokalizacja w pustkach pod gruzem" },
      { name: "Poduszki pneumatyczne (lifting airbags) + heavy cribbing", note: "Uwolnienie przygniecionej nogi (Lift an inch, crib an inch!)" },
      { name: "Detektor wielogazowy (4-gas) + odcięcie gazu/prądu poza strefą", note: "Wycieki z pękniętych rur w zwalisku" },
      { name: "Zestaw ALS (Rescue 18 — płyny IV, monitor EKG, leki wg protokołu)", note: "Zespół zmiażdżenia (Crush Syndrome)!" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — Katastrofa budowlana (USAR)",
      nodes: [
        { id: "us1", label: "Przyjazd — STOP! Wyznaczyć Collapse Zone + wyłączyć media", type: "start", detail: "Odciąć gaz i prąd poza budynkiem; brak wejścia w ciemno!", yesTo: "us2" },
        { id: "us2", label: "Lista pracowników (Accountability) + wyjście ocalałych", type: "process", detail: "Ustalenie: 4 zaginionych. Zabrać rannych z krawędzi.", yesTo: "us3" },
        { id: "us3", label: "Rozkaz „ALL QUIET!” (wyłączyć silniki/piły, nasłuch!)", type: "warning", detail: "Słychać głos z pustki #1 i stukanie z głębi.", yesTo: "us4" },
        { id: "us4", label: "Ocena inżyniera + stemplowanie drogi wejścia (Shoring)", type: "process", detail: "Tymczasowe podpory przed wejściem głębiej!", yesTo: "us5" },
        { id: "us5", label: "Czy kończyna jest długo przygnieciona (Crush Syndrome)?", type: "decision", yesTo: "us6", noTo: "us7" },
        { id: "us6", label: "Paramedic ALS: dostęp IV i płyny PRZED podniesieniem płyty!", type: "warning", detail: "Zapobiega nagłemu zatrzymaniu krążenia po uwolnieniu!", yesTo: "us7" },
        { id: "us7", label: "Lifting airbags + cribbing -> wydobycie i Search Cam", type: "process", detail: "Przeszukać każdą pustkę aż do pełnego bilansu 4/4.", yesTo: "us8" },
        { id: "us8", label: "Pełny PAR, wykluczenie ofiar i przekazanie budowy", type: "end", detail: "Zabezpieczyć ruinę przed wejściem postronnych." },
      ],
    },
    steps: [
      {
        title: "1. Zatrzymanie chaosu, media i Collapse Zone",
        desc: "Kurzu jeszcze nie opadł, a wstrząśnięci robotnicy próbują gołymi rękami podnosić betonowe płyty. Dowódca natychmiast odciąga ich poza Collapse Zone (1.5× wysokości muru), zakręca główny zawór gazu i wyłącza prąd na ulicy, a LSPD zamyka dostęp.",
        checklist: [
          "Wyznaczyć Safety Officer do ciągłej obserwacji pęknięć ścian i przechylonych dźwigarów.",
          "Zebrać dokładną listę obecności od kierownika budowy (4 brakujących).",
        ],
      },
      {
        title: "2. Rozkaz „ALL QUIET!” (Nasłuch akustyczny)",
        desc: "Wszystkie piły, agregaty i silniki stojących wozów zostają na 3 minuty wyciszone. Ratownicy na 3 rogach zwaliska uderzają trzykrotnie w belkę i nasłuchują — udaje się usłyszeć głos jednego robotnika spod schodów oraz ciche stukanie rurką spod zawalonej antresoli!",
        checklist: [
          "Oznaczyć zlokalizowane pustki sprayem lub chorągiewkami.",
          "Monitorować detektorem 4-gas czy w pyle nie gromadzi się gaz ziemny.",
        ],
      },
      {
        title: "3. Stemplowanie (Shoring) przed wejściem głębiej",
        desc: "Zespół Squad 18 (USAR) buduje rzędy drewnianych podpór i rozpór Paratech nad wejściem do pustki, chroniąc ratowników przed wtórnym osunięciem stropu.",
        checklist: [
          "Pracować z minimalną liczbą ratowników wewnątrz strefy (rotacja + stały nadzór Accountability).",
          "Utrzymywać łączność z osobą na zewnątrz monitorującą drgania.",
        ],
      },
      {
        title: "4. Zespół zmiażdżenia (Crush Syndrome) i wydobycie",
        desc: "U robotnika z przygniecioną nogą (45 minut pod płytą!) Paramedic wchodzi pod bezpieczne stemplowanie, zakłada dostęp IV, podłącza monitor EKG i rozpoczyna wlew soli fizjologicznej ZANIM zespół podniesie płytę poduszkami pneumatycznymi i klinami.",
        checklist: [
          "Unikać ciężkich młotów pneumatycznych tuż nad pacjentem — precyzyjne podnoszenie z cribbingiem.",
          "Nie przerywać poszukiwań aż do odnalezienia wszystkich 4 osób (Search Cam / K9)!",
        ],
      },
      {
        title: "5. Końcowe PAR i przekazanie",
        desc: "Po wydobyciu czwartej osoby i sprawdzeniu pustek kamerą wziernikową teren zostaje trwale ogrodzony i przekazany inspekcji budowlanej oraz policji do wyjaśnienia nielegalnego wyburzania.",
        checklist: [
          "Podać wszystkim ratownikom czas na Rehab i spłukanie szkodliwego pyłu betonowego.",
        ],
      },
    ],
    safety: {
      level: "danger",
      title: "Krytyczne ryzyka w katastrofie budowlanej",
      items: [
        "Wtórne zawalenie niestabilnego stropu — śmiertelne zagrożenie dla nieostrożnych ratowników!",
        "Zespół zmiażdżenia (Crush Syndrome): nagłe podniesienie płyty bez płynów IV/EKG grozi natychmiastowym zatrzymaniem serca!",
        "Przecięte przewody gazowe i energetyczne pod warstwą gruzu.",
        "Gęsty pył betonowy i ewentualny azbest (obowiązkowa ochrona dróg oddechowych!).",
      ],
    },
    rpExample: {
      title: "Murrieta Heights — „All Quiet pod zawaloną antresolą”",
      dispatch:
        "Structural Collapse — Major USAR Response, 920 Murrieta Heights Warehouse, La Mesa. Unpermitted load-bearing wall demolition caused partial mezzanine pancake collapse. 4 workers unaccounted for. Full USAR Task Force + Battalion 18 + EMS + LSPD.",
      radio: [
        "Battalion 18: „Dispatch, Murrieta Command established. Partial pancake collapse, utility shutdown in progress, Collapse Zone marked. All units, kill engines — executing 2-minute ALL QUIET listen.”",
        "USAR Team 1: „Command, positive voice contact Void Alpha, plus faint tapping from Void Bravo. Building spot shoring prior to entry.”",
        "Rescue 18 (Paramedic): „Command, Patient 2 has right leg pinned >45 min. IV access established, fluids running, cardiac monitor attached. Ready for controlled airbag lift and crib.”",
        "Murrieta Command: „All 4 workers accounted for and transported. Final search cam clear. Turning scene over to Building Dept and LSPD.”",
      ],
      narrative: [
        "Na krótką chwilę w hałaśliwej dzielnicy przemysłowej zapada nienaturalna cisza — właśnie wtedy pod zgiętą blachą rozlega się trzy razy ciche „stuk, stuk, stuk”.",
        "Ratownicy nie rzucają się na gruz z łomem, lecz cierpliwie stawiają stemple i najpierw stabilizują pacjenta pod płytą przed jej podniesieniem.",
      ],
      rpNote:
        "Najbardziej wymagający technicznie scenariusz z całej listy 30 interwencji. Twoim znakiem rozpoznawczym profesjonalnego RP będzie: „ALL QUIET!”, stemplowanie (shoring) i płynoterapia IV PRZED podniesieniem płyty!",
    },
    commonMistakes: [
      "Wbiegnięcie na chwiejące się gruzy bez odcięcia gazu/prądu i bez Collapse Zone.",
      "Pominięcie rozkazu ciszy („All Quiet”) — zagłuszenie cichego stukania ofiar piłami i silnikami.",
      "Gwałtowne podniesienie ciężkiej płyty z nogi pacjenta bez wcześniejszego zaopatrzenia ALS (ryzyko nagłego zgonu!).",
      "Brak stemplowania (shoring) przed głębszym wejściem pod zwisający strop.",
      "Zakończenie akcji przed dokładnym rozliczeniem wszystkich 4 zaginionych pracowników.",
    ],
    relatedIds: ["cat15-pozar-magazynu", "cat15-wypadek-ciezarowki", "cat15-osoba-na-wysokosci"],
    sourceIds: ["nfpa_1670", "fema_nims", "osha_fire", "nfpa_1500", "nhtsa_ems", "safd_rp"],
    scenarioMeta: {
      incidentType: "Katastrofa budowlana / zawalenie stropu (USAR)",
      priority: "Krytyczny",
      units: ["Squad 18 (USAR)", "Heavy Rescue / Ladder 18", "Engine 18", "Rescue 18", "Rescue 19", "Battalion 18", "LSPD"],
      hazards: [
        "Wtórne zawalenie niestabilnego stropu i ścian",
        "Zespół zmiażdżenia (Crush Syndrome) u przygniecionych robotników",
        "Wycieki gazu i odsłonięte przewody elektryczne",
        "Silne zapylenie (ochrona dróg oddechowych)",
      ],
      commandStructure: "Rozbudowany USAR ICS (Murrieta Command, Safety Officer, Search Group, Shoring/Rescue Group, EMS Group)",
      agencies: ["SAFD USAR", "EMS (ALS)", "LSPD", "Inspektor budowlany / Utility"],
      completionCriteria: [
        "Wszyscy 4 zaginieni pracownicy odnalezieni, wydobyci i zaopatrzeni przez EMS.",
        "Potwierdzenie pustych przestrzeni (Search Cam / PAR).",
        "Strefa gruzowiska odgrodzona, media odcięte, obiekt przekazany inspekcji.",
      ],
    },
  },

  // =========================================================================
  // 15.30 — ZDARZENIE Z WIELOMA POSZKODOWANYMI (MCI)
  // =========================================================================
  {
    id: "cat15-mci",
    categoryId: "cat-15",
    code: "15.30",
    title: "Zdarzenie z wieloma poszkodowanymi (Mass Casualty Incident — MCI)",
    shortTitle: "Zdarzenie masowe (MCI)",
    badge: "Scenariusz RP • Krytyczny • START Triage / ICS",
    standardType: "hybrid",
    trainingRequired: "Pełny system ICS (NIMS), segregacja START i koordynacja transportu (Bed Count)",
    tags: ["mci", "zdarzenie masowe", "vinewood boulevard", "start triage", "czerwony", "żółty", "zielony", "czarny", "autokar", "bed count", "unified command"],
    summary:
      "Sobotni wieczór na Vinewood Boulevard: niekontrolowany autokar czarterowy wjechał na chodnik w zatłoczony jarmark gastronomiczny. 14 poszkodowanych (3 Czerwone, 5 Żółtych, 4 Zielone, 2 Czarne). Kulminacyjny scenariusz SAFD Station 18 ćwiczący błyskawiczne ogłoszenie MCI, pełną ekspansję ICS, segregację START, strefy leczenia na plandekach, równomierny rozdział do szpitali (Bed Count!) oraz opiekę nad tłumem i mediami.",
    photoId: "ems_triage_drill",
    basicInfo: [
      "Zdarzenie z wieloma poszkodowanymi (MCI — Mass Casualty Incident) definiuje się NIE przez konkretną liczbę, lecz przez moment, w którym liczba rannych PRZEKRACZA możliwości natychmiastowego leczenia pierwszych zastępów.",
      "Pierwszym złotym ruchem jest nie rzucenie się do opatrywania pierwszej krwawiącej ręki, lecz założenie kamizelki IC, głośne ogłoszenie „MCI Level 2 — 14+ patients!” do Dispatch i natychmiastowe rozdzielenie ról: Triage Officer, Treatment Officer (kolorowe plandeki: Czerwona / Żółta / Zielona + dyskretna strefa Czarna), Transport Officer (pilnuje szpitali, żeby nie zapchać jednego ER!), Staging Area i PIO (strefa prasy).",
      "Podstawą szybkiej segregacji w USA jest metoda START (Simple Triage and Rapid Treatment — „30–2–CAN DO”): każda osoba oceniana jest w maksymalnie 30 sekund wyłącznie pod kątem chodzenia, oddechu, perfuzji (tętno/nawrót) i prostych poleceń!",
    ],
    purpose:
      "Zwieńczenie wszystkich umiejętności Station 18: perfekcyjne dowodzenie ICS na ogromnym zdarzeniu, dyscyplina segregacji START bez przyklejania się do jednego pacjenta, płynny transport z bilansem miejsc szpitalnych oraz współpraca ze wszystkimi służbami San Andreas.",
    whenToUse: [
      "Główne eventy serwerowe (katastrofa komunikacyjna, festiwal, atak/wybuch, karambol autokaru).",
      "Egzamin końcowy dla przyszłych dowódców zmiany (Lieutenant / Captain / Battalion Chief).",
    ],
    equipment: [
      { name: "Kamizelki funkcyjne ICS (IC, Triage, Treatment, Transport, Safety, PIO)", note: "Natychmiastowa identyfikacja w chaosie" },
      { name: "Zestaw etykiet START Triage (min. 20 szt.) + kolorowe plandeki", note: "Czerwona / Żółta / Zielona / Czarna (parawan!)" },
      { name: "Tablica dowodzenia MCI (ICS Form 201 / Transport Log)", note: "Ewidencja: który ambulans, jaki kod, jaki szpital!" },
      { name: "Zapasowe zestawy opatrunkowe, tlen, deski, koce termiczne (MCI Trailer)", note: "Szybkie tamowanie masywnych krwotoków" },
      { name: "Megafon + taśmy perimeter + radiotelefony na kanale Tac", note: "Szybkie oddzielenie chodzących (Zielonych) na bezpieczny plac!" },
    ],
    flowchart: {
      title: "Schemat decyzyjny — MCI / START Triage (Vinewood Blvd)",
      nodes: [
        { id: "mci1", label: "Przyjazd — NATYCHMIAST ogłosić MCI + 14 poszkodowanych!", type: "start", detail: "Wyznaczyć Staging Area 2 przecznice dalej; Unified Command z LSPD.", yesTo: "mci2" },
        { id: "mci2", label: "Komenda przez megafon: „Kto może chodzić -> Zielony punkt!”", type: "process", detail: "Jednym ruchem oddziela 4 Zielonych od strefy chaosu!", yesTo: "mci3" },
        { id: "mci3", label: "START Triage pozostałych (30 s/osoba: 30-2-CAN DO)", type: "process", detail: "Tylko drożność dróg oddechowych i masywne krwotoki!", yesTo: "mci4" },
        { id: "mci4", label: "Czy oddycha po udrożnieniu dróg oddechowych?", type: "decision", yesTo: "mci5", noTo: "mci6" },
        { id: "mci6", label: "CZARNY (Deceased/Expectant) — zasłonić, przejść dalej!", type: "warning", detail: "Nie zaczynać długiego RKO podczas aktywnego MCI!", yesTo: "mci7" },
        { id: "mci5", label: "RR > 30 OR brak tętna prom. OR nie spełnia poleceń?", type: "decision", yesTo: "mci8", noTo: "mci9" },
        { id: "mci8", label: "CZERWONY (Immediate) — transport PRIORYTET #1!", type: "warning", detail: "Wstrząs, uraz klatki/głowy — stabilizacja + ER.", yesTo: "mci10" },
        { id: "mci9", label: "ŻÓŁTY (Delayed) — leczenie i transport #2", type: "process", detail: "Złamania, rany bez wstrząsu — monitorować!", yesTo: "mci10" },
        { id: "mci7", label: "Kolejni ranni ocenieni -> przeniesienie do plandek", type: "process", yesTo: "mci10" },
        { id: "mci10", label: "Transport Officer rozdziela szpitale (Bed Count) + koniec", type: "end", detail: "Bilans 14/14, sprawdzenie wraku, debriefing CISD." },
      ],
    },
    steps: [
      {
        title: "1. Ogłoszenie MCI i odporność na „efekt tunelowy”",
        desc: "Pierwszy przybyły oficer NIE klęka przy pierwszej zakrwawionej osobie! Zakłada kamizelkę IC, przez radio ogłasza: „Vinewood MCI, Level 2, runaway bus into crowd, estimated 14 patients”, wzywa kolejne 4 ambulanse (lub autobus ratunkowy), Squad 18, Battalion 18 i tworzy Staging Area dwie przecznice dalej.",
        checklist: [
          "Utworzyć Unified Command z sierżantem LSPD (kontrola ogromnego tłumu, odcięcie ulic, ochrona prasy).",
          "Wyznaczyć osobę do łączności ze szpitalami (Bed Count: ile czerwonych łóżek przyjmie Pillbox, ile Mount Zonah, ile Sandy Shores!).",
        ],
      },
      {
        title: "2. Krok 1 START — „Walking Wounded” (Zieloni)",
        desc: "Triage Officer staje z megafonem i woła: „Jeśli możesz wstać i chodzić o własnych siłach — idź teraz do policjanta przy latarni po prawej!”. Czterech lekko poturbowanych uczestników jarmarku przechodzi do bezpiecznej strefy Zielonej — natychmiast czyści to plac boju.",
        checklist: [
          "Pamiętać: osoby „Zielone” również muszą później przejść krótkie badanie, bo adrenalina maskuje urazy!",
        ],
      },
      {
        title: "3. Segregacja pozostałych 10 poszkodowanych (30–2–CAN DO)",
        desc: "Zespół Triage idzie metodycznie od wraku autokaru wzdłuż stoisk (maks. 30 sekund przy osobie, bez prowadzenia długiego RKO!). Przy każdym zakłada kolorową opaskę START: 3 Czerwonych (Immediate), 5 Żółtych (Delayed) oraz 2 Czarnych (brak oddechu nawet po udrożnieniu głowy — dyskretnie przykryci kocem).",
        checklist: [
          "Wykonywać w czasie triage tylko 2 rzeczy: udrożnienie dróg oddechowych i opaskę uciskową na tryskającą krew!",
          "Sprawdzić także wnętrze i spód autokaru (czy nikt nie jest uwięziony pod kołem lub w tylnych rzędach!).",
        ],
      },
      {
        title: "4. Plandeki Treatment i bilansowany transport",
        desc: "Zespoły przenoszą Czerwonych i Żółtych na kolorowe plandeki z dala od wraku. Transport Officer wysyła ambulanse po kolei z jasną kartką: np. 2 Czerwonych do Pillbox Trauma Center, 1 Czerwonego śmigłowcem/Code 3 do Mount Zonah, a Żółtych równomiernie do pozostałych klinik.",
        checklist: [
          "Żaden ambulans nie odjeżdża z miejsca bez zameldowania Transport Officerowi (imię/numer etykiety + szpital docelowy!).",
          "Osobny patrol LSPD pilnuje zszokowanego kierowcy autokaru i świadków.",
        ],
      },
      {
        title: "5. Bilans końcowy 14/14, strefa mediów (PIO) i wsparcie załóg",
        desc: "Dopiero gdy tablica wskazuje dokładnie 14/14 zaewidencjonowanych poszkodowanych, a pod autokarem nikt nie został, IC zamyka fazę ratowniczą. Dla zmęczonych i obciążonych psychicznie ratowników organizuje się debriefing (CISD / Critical Incident Stress Debriefing).",
        checklist: [
          "Strefa dla reporterów i świadków oddalona od strefy Czarnej!",
          "Zabezpieczenie dowodów technicznych autokaru dla LSPD / NTSB-style.",
        ],
      },
    ],
    table: {
      caption: "System segregacji START — Vinewood Blvd MCI (14 poszkodowanych)",
      headers: ["Kolor START", "Kryterium (30–2–CAN DO)", "Liczba", "Priorytet działania"],
      rows: [
        ["Zielony (Minor)", "Chodzi samodzielnie", "4", "Oddzielenie na bok, opieka BLS na końcu"],
        ["Żółty (Delayed)", "Oddech < 30, tętno prom. OK, spełnia polecenia", "5", "Plandeka żółta, transport jako II kolejność"],
        ["Czerwony (Immediate)", "Oddech > 30 lub brak tętna prom. lub brak reakcji na polecenia", "3", "Plandeka czerwona, NATYCHMIASTOWY transport"],
        ["Czarny (Deceased)", "Brak oddechu nawet po udrożnieniu dróg oddechowych", "2", "Parawan / okrycie, przekazać Koronerowi / LSPD"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasady przetrwania w MCI",
      items: [
        "Wciągnięcie pierwszego oficera w leczenie jednej osoby niszczy dowodzenie całym zdarzeniem — IC NIE dotyka pacjenta!",
        "Prowadzenie długiego RKO na osobie Czarnej w momencie, gdy trzech Czerwonych umiera obok bez pomocy, jest tragicznym błędem taktycznym.",
        "Wysyłanie wszystkich Czerwonych do jednego szpitala paraliżuje SOR (obowiązkowy Bed Count!).",
        "Brak wyłączenia/kontroli pod kołami autokaru może zostawić uwięzioną osobę bez opieki.",
      ],
    },
    rpExample: {
      title: "Vinewood Boulevard — „Autokar na wieczornym jarmarku”",
      dispatch:
        "MASS CASUALTY INCIDENT (MCI Level 2) — Vinewood Boulevard outside Oriental Theater. Charter bus jumped curb into outdoor food festival. Multiple victims down, bus leaking fluids, large panicked crowd. Full County/City response.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 arriving Vinewood Blvd. Confirming MCI Level 2! Charter bus into crowded market, estimated 14+ patients. Establishing Vinewood Command — DO NOT send units into boulevard, stage at Hawick Ave!”",
        "Triage Officer: „Command, START triage complete. 3 Red, 5 Yellow, 4 Green, 2 Black. Green walking wounded directed to LSPD corner. Requesting 3 ALS ambulances immediately to Treatment entrance.”",
        "Transport Officer: „Pillbox ER confirms capacity for 2 Red, 2 Yellow. Mount Zonah accepts 1 Red, 3 Yellow. Rescue 18 departing with Red Tag #01 to Pillbox Hill.”",
        "Vinewood Command: „Unified Command update: all 12 living patients transported, 2 Black secured behind privacy screens for Coroner. Bus confirmed clear underneath. Initiating CISD debrief for crews.”",
      ],
      narrative: [
        "Przez pierwsze minuty panuje ogłuszający zgiełk — krzyki, klaksony i rozrzucone stoły jarmarku. Jedno spokojne polecenie przez megafon („Wszyscy, którzy mogą chodzić — do policjanta pod latarnią!”) natychmiast wprowadza porządek.",
        "Na tablicy Transport Officera każda czerwona i żółta kartka otrzymuje konkretny ambulans i szpital — zero dublowania, zero chaosu, zero przeoczonego pacjenta pod zderzakiem.",
      ],
      rpNote:
        "Ukoronowanie całej kategorii 15! W FiveM RP takie zdarzenie wygląda obłędnie, gdy gracze świadomie utrzymują dyscyplinę: pierwsze auto obejmuje IC (nie biega z bandażem!), Triage używa etykiet START, a Transport Officer uczciwie pyta szpitale o wolne łóżka.",
    },
    commonMistakes: [
      "Pierwszy dowódca zamiast dowodzić rzuca się do bandażowania jednego rannego.",
      "Rozpoczęcie 20-minutowego RKO w trakcie aktywnego MCI (brak segregacji START).",
      "Chaos na jednym kanale radiowym i brak Staging Area — karetki blokują własny wyjazd!",
      "Wysyłanie wszystkich poszkodowanych do jednego szpitala bez pytania o wolne miejsca (Bed Count).",
      "Pominięcie psychicznego wsparcia ratowników (debriefing CISD) i ochrony przed mediami/gapiami.",
    ],
    relatedIds: ["cat15-wypadek-wielopojazdowy", "cat15-pozar-autobusu", "cat15-katastrofa-budowlana"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nhtsa_ems", "redcross", "aha_cpr", "safd_rp"],
    scenarioMeta: {
      incidentType: "Zdarzenie z wieloma poszkodowanymi (MCI Level 2 — 14 osób)",
      priority: "Krytyczny",
      units: ["Battalion 18 (IC)", "Engine 18", "Engine 19", "Squad 18", "Ladder 18", "Rescue 18", "Rescue 19", "Rescue 20+", "LSPD", "Coroner"],
      hazards: [
        "Przytłoczenie zasobów medycznych (14 poszkodowanych jednocześnie)",
        "Ogromna panika tłumu na Vinewood Boulevard i presja mediów",
        "Ryzyko uwięzienia poszkodowanych pod autokarem / wycieki paliwa",
        "Przeciążenie jednego szpitala bez koordynacji Bed Count",
        "Silny uraz psychiczny u uczestników i ratowników (CISD)",
      ],
      commandStructure: "Pełny Unified Command (Vinewood Command — SAFD + LSPD; Triage, Treatment, Transport, Staging, Safety, PIO)",
      agencies: ["SAFD", "EMS (wiele ambulansów)", "LSPD (kordon, świadek, tłum)", "Szpitale (Bed Count)", "Biuro Koronera"],
      completionCriteria: [
        "Pełny bilans 14/14: wszyscy żywi poszkodowani w odpowiednich szpitalach.",
        "Osoby Czarne osłonięte i przekazane Koronerowi/LSPD.",
        "Wnętrze i podwozie autokaru potwierdzone jako puste.",
        "Wykonany debriefing dla załóg (CISD) i zamknięte wszystkie role ICS.",
      ],
    },
  },
];
