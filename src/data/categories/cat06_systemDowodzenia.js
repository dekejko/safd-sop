export const CAT06_ARTICLES = [
  {
    id: "cat06-ics",
    categoryId: "cat-06",
    code: "6.1",
    title: "Incident Command System (ICS / NIMS)",
    shortTitle: "Incident Command System",
    badge: "Dowodzenie • FEMA NIMS Standard",
    standardType: "real",
    tags: ["ics", "nims", "fema", "system dowodzenia", "span of control", "chain of command", "struktura", "dowodzenie", "modułowość"],
    summary:
      "Fundament zarządzania wszystkimi zdarzeniami ratowniczymi w Stanach Zjednoczonych - od drobnego wypadku po katastrofę naturalną. System ICS (część federalnego NIMS) jest modułowy, skalowalny i wspólny dla straży, policji, EMS oraz służb cywilnych.",
    photoId: "command_post",
    schematicId: "ics_structure",
    basicInfo: [
      "Incident Command System (ICS) powstał w Kalifornii w latach 70. XX wieku po serii tragicznych pożarów lasów (program FIRESCOPE), podczas których różne służby nie potrafiły się porozumieć ani skoordynować działań. Dziś ICS stanowi rdzeń federalnego standardu NIMS (National Incident Management System) nadzorowanego przez FEMA.",
      "Największą siłą ICS jest jego skalowalność (modułowość): na małym pożarze śmietnika jeden dowódca (IC) pełni jednocześnie wszystkie role, natomiast przy dużym pożarze lasu lub katastrofie budowlanej struktura rozbudowuje się w pięć głównych obszarów: Command (Dowodzenie), Operations (Operacje), Planning (Planowanie), Logistics (Logistyka) oraz Finance/Administration (Finanse i Administracja).",
      "ICS opiera się na kilku żelaznych zasadach: Unity of Command (każdy pracownik podlega tylko jednemu przełożonemu), Span of Control (rozpiętość kierowania: optymalnie 1 przełożony na 5 podwładnych, zakres dopuszczalny 3-7), wspólna terminologia (Plain Text bez tajnych kodów) oraz zarządzanie przez cele (Management by Objectives - IAP).",
      "W SAFD Station 18 na potrzeby FiveM RP stosujemy uproszczoną, ale wierną strukturę ICS: niemal zawsze obsadzany jest Incident Commander (IC), w średnich zdarzeniach dodajemy Operations / Safety / Staging, a przy dużych eventach serwerowych włączamy Unified Command ze służbami LSPD, LSSD, SAHP i EMS.",
    ],
    purpose:
      "Zapewnienie uporządkowanego, bezpiecznego i powtarzalnego sposobu dowodzenia każdym rodzajem zdarzenia, niezależnie od jego wielkości i liczby uczestniczących agencji.",
    whenToUse: [
      "Na absolutnie każdym zdarzeniu operacyjnym - od pojedynczego wozu Engine po wielosłużbowe akcje masowe.",
      "Szczególnie przy wsparciu wzajemnym (Mutual Aid) i działaniach łączonych z policją oraz służbami medycznymi.",
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board) lub arkusz ICS 201", note: "Podstawowe narzędzie wizualizacji struktury i zasobów" },
      { name: "Kamizelki identyfikacyjne ról ICS (Command Vests)", note: "Ułatwiają rozpoznanie IC, Safety, Operations na miejscu" },
      { name: "Plan łączności (Communications Plan)", note: "Spójny dla wszystkich zaangażowanych jednostek" },
    ],
    flowchart: {
      title: "Modułowa struktura ICS (FEMA NIMS)",
      nodes: [
        { id: "n1", label: "Incident Commander (IC) - jednolity punkt decyzji", type: "start" },
        { id: "n2", label: "Command Staff: Safety Officer, PIO, Liaison Officer", type: "process", detail: "Obsadzane w miarę wzrostu zdarzenia." },
        { id: "n3", label: "Czy zdarzenie wymaga podziału na sekcje?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n5", label: "IC bezpośrednio kieruje maks. 3-7 zastępami", type: "end" },
        { id: "n4", label: "General Staff: Operations, Planning, Logistics, Finance/Admin", type: "process", detail: "Tworzone wyłącznie wtedy, gdy istnieje realna potrzeba." },
        { id: "n6", label: "Utrzymany Span of Control 1:3-7 na każdym poziomie", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ustanów dowodzenie od pierwszej sekundy",
        desc: "Każde zdarzenie ma swojego Incident Commandera już w momencie przyjazdu pierwszego pojazdu (art. 6.3).",
      },
      {
        title: "Utrzymuj optymalny Span of Control (3-7, optymalnie 5)",
        desc: "Gdy podległych jednostek jest więcej niż 5-7, natychmiast utwórz sekcję (np. Operations) lub podział geograficzny/funkcjonalny (Division/Group), aby nikt nie stracił kontroli.",
      },
      {
        title: "Twórz tylko potrzebne funkcje",
        desc: "Nie powołuj oficera ds. finansów na małym pożarze auta osobowego - system rozwija się od dołu do góry zgodnie z rzeczywistą złożonością zdarzenia.",
      },
      {
        title: "Dbaj o Unity of Command",
        desc: "Każdy strażak musi w każdej chwili wiedzieć, kto dokładnie jest jego bezpośrednim przełożonym - nie wolno wydawać sprzecznych rozkazów ponad głową lidera sektora.",
      },
    ],
    table: {
      caption: "Pięć głównych funkcji ICS oraz ich odpowiednik w realiach FiveM RP",
      headers: ["Funkcja ICS", "Zadanie główne (USA / FEMA)", "Kiedy obsadzamy w FiveM RP?"],
      rows: [
        ["Command (IC)", "Ogólne kierowanie, cele, bezpieczeństwo, strategia", "Zawsze - od 1. jednostki"],
        ["Operations (OPS)", "Bezpośrednie prowadzenie taktyki i gaszenia/ratownictwa", "Od ok. 3-4 wozów lub 2 odcinków bojowych"],
        ["Planning", "Zbieranie danych, map, prognoz i przygotowanie IAP", "Eventy masowe, długie pożary lasów"],
        ["Logistics", "Woda, paliwo, butle SCBA, łączność, jedzenie, Rehab", "Długie akcje i wiele zmian"],
        ["Finance / Admin", "Koszty, czas pracy, umowy, szkody", "W praktyce RP rzadko (uproszczenie)"],
      ],
    },
    safety: {
      level: "info",
      title: "Dwie najczęstsze pułapki ICS",
      items: [
        "Freelancing (samowolne działanie jednostek bez wiedzy i przydziału od IC) - łamie cały system bezpieczeństwa i Accountability.",
        "Naruszenie zasady Unity of Command, gdy dwóch oficerów wydaje temu samemu zastępowi różne polecenia jednocześnie.",
      ],
    },
    rpExample: {
      title: "Rozbudowa ICS z małej akcji do większego pożaru",
      dispatch: "Pożar magazynu w La Mesa rozprzestrzenia się na sąsiedni warsztat.",
      radio: [
        "La Mesa Command, tu Battalion 18 - przejmuję dowodzenie. Ze względu na liczbę jednostek tworzymy dwie grupy: Fire Attack (wewnątrz magazynu, dowodzi Engine 18) oraz Exposure Group (ochrona warsztatu, dowodzi Engine 14). Truck 18 raportuje jako Ventilation. Pozostałe nowe wozy kierujemy do Staging.",
      ],
      narrative: [
        "Battalion 18 nie musi wydawać rozkazów każdemu strażakowi z osobna - dzięki podziałowi utrzymuje Span of Control na poziomie 1:4.",
      ],
      rpNote:
        "W FiveM RP nie trzeba tworzyć rozbudowanej papierologii, by dobrze grać ICS - wystarczą jasne role, jeden dowódca i porządek na radiu.",
    },
    commonMistakes: [
      "Brak wyraźnego określenia, kto pełni funkcję IC.",
      "Przekroczenie rozpiętości kierowania (jeden IC próbuje wydawać polecenia 12 jednostkom naraz).",
      "Mylenie ICS z rangą codzienną (w trakcie akcji decyduje rola w ICS, a nie tylko naszywka).",
      "Wymyślanie własnych tytułów i kodów niezgodnych ze wspólną terminologią NIMS.",
    ],
    relatedIds: [
      "cat06-incident-commander",
      "cat06-przekazywanie-dowodzenia",
      "cat06-operations-section",
      "cat06-unified-command",
    ],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
  {
    id: "cat06-incident-commander",
    categoryId: "cat-06",
    code: "6.2",
    title: "Incident Commander (IC - Dowódca incydentu)",
    shortTitle: "Incident Commander (IC)",
    badge: "Dowodzenie • Rola kluczowa",
    standardType: "real",
    tags: ["incident commander", "ic", "dowódca incydentu", "strategia", "decyzje", "cp", "stanowisko dowodzenia"],
    summary:
      "Zakres odpowiedzialności, kluczowe cechy oraz codzienne błędy dowódcy incydentu (IC). W systemie amerykańskim IC ponosi pełną odpowiedzialność za strategię, bezpieczeństwo i rezultaty wszystkich działań na miejscu zdarzenia.",
    photoId: "veh_command_vehicle",
    basicInfo: [
      "Incident Commander (IC) jest jedyną osobą w pełni odpowiedzialną za zarządzanie całym zdarzeniem - w tym za wyznaczanie priorytetów (LIP: Life Safety, Incident Stabilization, Property Conservation), zatwierdzanie planu akcji (IAP), bezpieczeństwo wszystkich ratowników, zarządzanie zasobami oraz kontakt z mediami i innymi służbami.",
      "Ważna zasada amerykańskiej taktyki brzmi: „Command stays back and thinks” (dowódca stoi z tyłu i myśli). W przypadku złożonego lub groźnego pożaru IC nie ciągnie węży i nie wchodzi do zadymionego budynku - jeśli wejdzie do strefy gorącej, traci obraz całego zdarzenia, kontakt radiowy z innymi służbami i zdolność ratowania swoich ludzi.",
      "Stanowisko dowodzenia (Incident Command Post - ICP) powinno być wyraźnie oznaczone (np. zielone światło pozycyjne / flaga na wozie Battalion Chief, kamizelka), usytuowane w bezpiecznej strefie zimnej (Cold Zone), z dobrą widocznością na obiekt (o ile to możliwe) oraz spokojnym dostępem dla oficerów innych agencji.",
    ],
    purpose:
      "Zapewnienie spokojnego, strategicznego i bezstronnego przywództwa, które utrzymuje wszystkich ratowników w bezpieczeństwie oraz realizuje cele akcji.",
    whenToUse: [
      "Na każdym zdarzeniu operacyjnym - IC istnieje od momentu przyjazdu pierwszej jednostki aż do ogłoszenia „Command Terminated”.",
    ],
    equipment: [
      { name: "Pojazd dowódczy / tylna część wozu (Tailboard Command)", note: "Zależnie od skali zdarzenia" },
      { name: "Tablica dowodzenia (Command Board) z markerami i zegarem", note: "Śledzenie sił, zadań i czasu" },
      { name: "Kamizelka „INCIDENT COMMANDER” i dwa radia", note: "Jeden kanał Dispatch/Unified, drugi TAC" },
    ],
    flowchart: {
      title: "Główne obszary decyzji IC (Priorytety LIP)",
      nodes: [
        { id: "n1", label: "1. Life Safety (Ratowanie życia)", type: "start", detail: "Najwyższy priorytet: ratownicy, potem poszkodowani." },
        { id: "n2", label: "2. Incident Stabilization (Stabilizacja zdarzenia)", type: "process", detail: "Powstrzymanie rozwoju pożaru / wycieku / zagrożenia." },
        { id: "n3", label: "3. Property Conservation (Ochrona mienia)", type: "process", detail: "Ograniczenie strat po zapewnieniu bezpieczeństwa." },
        { id: "n4", label: "Stała kontrola bezpieczeństwa, PAR i zasobów", type: "end" },
      ],
    },
    steps: [
      {
        title: "Oceń zdarzenie i określ tryb działania",
        desc: "Podejmij świadomą decyzję: Offensive (natarcie wewnątrz / ratownictwo aktywne), Defensive (obrona z zewnątrz) lub Transitional/Investigative.",
      },
      {
        title: "Ustaw i oznacz Command Post (ICP)",
        desc: "Zostań w bezpiecznej strefie zimnej (Cold Zone), najlepiej tak, aby widzieć minimum dwie strony budynku lub cały pas wypadku.",
      },
      {
        title: "Deleguj zadania wykonawcze",
        desc: "Nie rób wszystkiego samodzielnie. Przydzielaj konkretne zadania zastępom („co” i „gdzie”), pozostawiając detale rzemiosła dowódcom tych zastępów.",
      },
      {
        title: "Stale aktualizuj ocenę ryzyka",
        desc: "Korzystaj z zasady zarządzania ryzykiem NFPA 1500: ryzykujemy bardzo wiele, by ratować życie; ryzykujemy mało, by ratować mienie; nie ryzykujemy niczym dla rzeczy już straconych.",
      },
    ],
    safety: {
      level: "warning",
      title: "Grzech główny dowódcy: „Tunnel Vision” (widzenie tunelowe)",
      items: [
        "IC, który chwyta prądownicę albo klęka przy jednym pacjencie, przestaje być dowódcą - całe zdarzenie zostaje bez nadzoru.",
        "Jeżeli sytuacja zmusza Cię jako pierwszego oficera do chwilowego działania ratowniczego (Fast Attack), niezwłocznie przekaż dowodzenie pierwszej kolejnej przybyłej jednostce lub Battalion Chief.",
      ],
    },
    rpExample: {
      title: "Praca Battalion 18 jako IC na stanowisku dowodzenia",
      dispatch: "Płonie dwupiętrowy hotel w Vinewood. Na miejscu 3 wozy gaśnicze, drabina, 2 zespoły Medic i LSPD.",
      radio: [
        "Wszystkie jednostki, tu Vinewood Command - stanowisko dowodzenia (ICP) znajduje się na skrzyżowaniu Vinewood i Alta przy wozie Battalion 18 z zielonym światłem. Dowódca patrolu LSPD oraz kierownik Medic proszę o podejście na rozmowę Face-to-Face.",
      ],
      narrative: [
        "Battalion 18 rozkłada tablicę na klapie wozu, nie wchodzi w dym, patrzy na cały budynek i płynnie zarządza ewakuacją oraz współpracą ze służbami.",
      ],
      rpNote:
        "Odgrywanie IC w FiveM RP polega na rozmowie, planowaniu i spokojnym kierowaniu zespołami - to jedna z najbardziej satysfakcjonujących ról na serwerze.",
    },
    commonMistakes: [
      "Wchodzenie IC do wnętrza budynku razem z pierwszą rotą na większym pożarze.",
      "Mikrozarządzanie (tłumaczenie doświadczonemu strażakowi, jak ma trzymać wąż zamiast wskazać cel zadania).",
      "Brak widocznego oznaczenia ICP (policja i inne jednostki nie wiedzą, gdzie się zgłosić).",
      "Ignorowanie sygnałów zmęczenia i czasu pracy rot w strefie gorącej.",
    ],
    relatedIds: ["cat06-ics", "cat06-pierwszy-dowodca", "cat06-przekazywanie-dowodzenia", "cat06-iap"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500", "nfpa_1710"],
  },
  {
    id: "cat06-pierwszy-dowodca",
    categoryId: "cat-06",
    code: "6.3",
    title: "Pierwszy dowódca na miejscu (First-Arriving Officer & Command Modes)",
    shortTitle: "Pierwszy dowódca",
    badge: "Dowodzenie • Pierwsze 5 minut",
    standardType: "real",
    tags: ["pierwszy dowódca", "first arriving", "fast attack", "investigating", "command mode", "360 walkaround", "initial ic"],
    summary:
      "Trzy tryby zachowania pierwszego oficera przybywającego na miejsce zdarzenia (Investigating, Fast Attack, Stationary Command) oraz zasady bezpiecznego obchodu 360° w pierwszych minutach akcji.",
    photoId: "veh_fire_engine",
    basicInfo: [
      "Zanim na miejsce dotrze Battalion Chief, dowodzenie zawsze przejmuje dowódca pierwszej przybyłej jednostki (zazwyczaj Captain lub Lieutenant z pierwszego Engine). W amerykańskiej doktrynie (m.in. Blue Card / Brunacini) ma on do wyboru trzy tryby dowodzenia początkowego.",
      "1) Investigating Mode (Tryb rozpoznawczy): z zewnątrz nie widać dymu ani ognia (Nothing Showing). Oficer pozostawia ekipę w pobliżu wozu, sam lub z jednym strażakiem idzie sprawdzić przyczynę alarmu, cały czas zachowując łączność jako tymczasowy IC.",
      "2) Fast Attack Mode (Tryb szybkiego ataku): bezpośrednie zagrożenie życia (np. człowiek w oknie, szybko rozwijający się pożar parterowego domu) wymaga natychmiastowej ingerencji pierwszego zastępu. Oficer wchodzi do środka lub prowadzi akcję z wozu, meldując przez radio, że tymczasowo łączy dowodzenie z działaniem, a kolejna jednostka musi jak najszybciej przejąć stacjonarne dowodzenie (Stationary Command).",
      "3) Stationary Command Mode (Tryb stacjonarnego dowodzenia): od samego początku zdarzenie jest zbyt duże lub złożone (np. duży magazyn, szkoła, szpital, karambol), by pierwszy oficer mógł biegać z wężem. Zostaje na zewnątrz, prowadzi dowodzenie z bezpiecznego punktu i kieruje nadjeżdżającymi siłami.",
    ],
    purpose:
      "Zapewnienie ciągłości dowodzenia od pierwszej sekundy bez paraliżowania natychmiastowego ratowania życia, gdy jest ono naprawdę potrzebne.",
    whenToUse: [
      "Za każdym razem, gdy Twoja jednostka przyjeżdża na miejsce zdarzenia jako pierwsza.",
    ],
    equipment: [
      { name: "Radiotelefon i zestaw PPE (gotowość do wejścia w Fast Attack)", note: "Nie wiadomo co zastaniesz po obchodzie 360°" },
      { name: "Kamera termowizyjna (TIC)", note: "Nieoceniona podczas obchodu rozpoznawczego 360°" },
    ],
    flowchart: {
      title: "Wybór trybu pierwszego dowódcy",
      nodes: [
        { id: "n1", label: "Pierwsza jednostka na miejscu + meldunek Size-Up", type: "start" },
        { id: "n2", label: "Czy widać aktywne zagrożenie (dym, ogień, urazy)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n4", label: "Investigating Mode (rozpoznanie + utrzymanie Command)", type: "end" },
        { id: "n3", label: "Czy zdarzenie jest duże/złożone lub wymaga szybkiego dowodzenia zewnętrznego?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Stationary Command Mode (zostajesz na zewnątrz)", type: "end" },
        { id: "n6", label: "Fast Attack Mode (ratujesz / tłumisz + prosisz o szybkie przejęcie IC)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ogłoś przyjazd i wstępny tryb pracy",
        desc: "Natychmiast wskaż w radiu nazwę dowodzenia (np. „Carson Command”) oraz tryb (Investigating / Fast Attack / Command).",
      },
      {
        title: "Wykonaj szybki obchód 360° (jeśli to możliwe)",
        desc: "Sprawdź tył budynku (strona Charlie), obecność piwnicy, butli gazowych, okien z ludźmi, dróg ucieczki oraz ewentualnego rozprzestrzeniania się na sąsiadów.",
      },
      {
        title: "Podaj zadania swojej załodze i kolejnym wozom",
        desc: "Wyraźnie powiedz operatorowi pompy, czy ma przygotować zasilanie z hydrantu oraz gdzie ma się ustawić drugi wóz (np. zostaw miejsce na drabinę!).",
      },
      {
        title: "Bądź gotowy na szybkie przekazanie dowodzenia",
        desc: "W trybie Fast Attack jak najszybciej przygotuj zwięzły briefing dla nadjeżdżającego Battalion Chief lub kolejnego oficera.",
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapka niekończącego się „Fast Attack”",
      items: [
        "Tryb Fast Attack jest rozwiązaniem chwilowym! Nie można dowodzić 4 wozami siedząc na kolanach w zadymionym salonie.",
        "Jeżeli nie da się bezpiecznie obejść budynku dookoła (np. mur, urwisko, duży obiekt), powiedz to w radiu wprost: „360 incomplete - brak dostępu do strony Charlie”.",
      ],
    },
    rpExample: {
      title: "Pierwszy Engine wybiera Fast Attack przy zagrożeniu życia",
      dispatch: "Pożar parterowego domu - zgłoszenie krzyków w środku.",
      radio: [
        "Dispatch, tu Engine 18 na miejscu. Parterowy dom mieszkalny, gęsty dym z drzwi wejściowych. Przechodzimy w tryb Fast Attack z celem ratowania życia. Engine 18 tymczasowo pełni funkcję El Rancho Command. Battalion 18 - proszę o szybkie przejęcie dowodzenia po przyjeździe.",
      ],
      narrative: [
        "Pierwsza jednostka błyskawicznie rzuca się do ratowania osoby wewnątrz, a kolejny przybywający oficer z miejsca wie, że musi przejąć stacjonarny Command.",
      ],
      rpNote:
        "Ten model idealnie pasuje do małej obsady na FiveM RP: gdy jest tylko jeden wóz, możesz legalnie wejść i ratować, zachowując jednak poprawną procedurę.",
    },
    commonMistakes: [
      "Brak ogłoszenia nazwy Command przez pierwszą przybyłą jednostkę.",
      "Pomijanie obchodu 360° i przeoczenie pożaru piwnicy lub butli LPG za domem.",
      "Zastawienie jedynego miejsca pod oknem dla wozu drabinowego (Truck).",
    ],
    relatedIds: ["cat05-meldowanie-przyjazdu", "cat06-incident-commander", "cat06-przekazywanie-dowodzenia"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "lafd"],
  },
  {
    id: "cat06-przekazywanie-dowodzenia",
    categoryId: "cat-06",
    code: "6.4",
    title: "Przekazywanie dowodzenia (Transfer of Command)",
    shortTitle: "Przekazywanie dowodzenia",
    badge: "Dowodzenie • Briefing 5-punktowy",
    standardType: "real",
    tags: ["transfer of command", "przekazanie dowodzenia", "briefing", "battalion chief", "ciągłość dowodzenia", "face-to-face", "ics 201"],
    summary:
      "Formalna i bezpieczna procedura przekazania roli Incident Commandera wyższemu rangą lub bardziej doświadczonemu oficerowi (np. z Engine 18 na Battalion 18) - bez luki w dowodzeniu i bez dezinformacji pozostałych zastępów.",
    photoId: "veh_battalion_chief",
    schematicId: "transfer_command",
    basicInfo: [
      "Przekazanie dowodzenia (Transfer of Command) odbywa się najczęściej wtedy, gdy na miejsce dociera wyższy przełożony (np. Battalion Chief), gdy pierwszy oficer jest w trybie Fast Attack i musi skupić się na swoim zespole, albo przy zmianie zmian na długotrwałej akcji.",
      "Złota zasada mówi: obecny IC pozostaje dowódcą aż do wyraźnego momentu zakończenia briefingu i oficjalnego ogłoszenia w radiu, że nowy IC przejął dowodzenie. Nigdy nie następuje „chwila bez dowódcy”.",
      "Standardowy briefing (Face-to-Face lub wyjątkowo przez radio przy Fast Attack) opiera się na 5 elementach (w skrócie opartych o formularz ICS 201): 1) Aktualna sytuacja i zagrożenia, 2) Co zostało zrobione i jaki jest tryb (Offensive/Defensive), 3) Lokalizacja i zadania wszystkich aktualnych zasobów (Accountability), 4) Znane zagrożenia i sprawy bezpieczeństwa, 5) Oczekujące zasoby i najbliższe potrzeby.",
    ],
    purpose:
      "Zapewnienie płynnego, bezstratnego przejścia dowodzenia bez utraty kontroli nad ratownikami znajdującymi się w strefie zagrożenia.",
    whenToUse: [
      "Po przybyciu Battalion Chief lub oficera wyższego stopnia (uwaga: wyższy oficer może też świadomie zdecydować, by NIE przejmować dowodzenia, zostając w roli doradcy / Safety!).",
      "Gdy obecny IC musi się wycofać, zmienić rolę lub kończy służbę.",
      "Gdy incydent przekształca się w wieloagencyjny (przekazanie do Unified Command).",
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board) lub formularz ICS 201", note: "Fizyczne przekazanie stanu sił i zadań" },
      { name: "Kamizelka IC", note: "Czytelny symbol przejęcia roli" },
    ],
    flowchart: {
      title: "Etapy bezpiecznego Transfer of Command",
      nodes: [
        { id: "n1", label: "Przybycie nowego oficera (np. Battalion 18)", type: "start" },
        { id: "n2", label: "Briefing 5-punktowy (najlepiej Face-to-Face)", type: "process", detail: "Sytuacja, zadania, lokalizacja ludzi, zagrożenia, potrzeby." },
        { id: "n3", label: "Przekazanie tablicy dowodzenia i kamizelki", type: "process" },
        { id: "n4", label: "Ogłoszenie w radiu do WSZYSTKICH jednostek + Dispatch", type: "process", detail: "„Battalion 18 przejmuje [Nazwa] Command”." },
        { id: "n5", label: "Nowa rola dotychczasowego IC (np. Fire Attack / Operations)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Oceń, czy przekazanie jest zasadne",
        desc: "Jeśli pożar jest już prawie ugaszony (np. mały śmietnik), wyższy rangą oficer nie musi przejmować dowodzenia na siłę.",
      },
      {
        title: "Przeprowadź krótki briefing Face-to-Face",
        desc: "Przekaż aktualną sytuację, liczbę i położenie wszystkich rot w budynku, potencjalne zagrożenia (np. niestabilny dach) oraz zamówione, jeszcze nieprzybyłe jednostki.",
      },
      {
        title: "Ogłoś zmianę w radiu",
        desc: "Nowy IC mówi: „Wszystkie jednostki i Dispatch, tu Battalion 18 - przejmuję [Ulica] Command. Engine 18 przechodzi do roli [nowa funkcja]”.",
      },
      {
        title: "Potwierdź przyjęcie przez Dispatch",
        desc: "Dispatch aktualizuje w dzienniku nazwę nowego IC i potwierdza słyszalność.",
      },
    ],
    safety: {
      level: "warning",
      title: "Nigdy nie przejmuj dowodzenia „w biegu” przez telefon lub z daleka",
      items: [
        "Przejmowanie dowodzenia bez pełnego briefingu powoduje, że nowy IC nie wie, czy w piwnicy jest właśnie rota na końcówce powietrza.",
        "Nazwa dowodzenia („Davis Command”) powinna pozostać taka sama - zmienia się tylko osoba dowodząca.",
      ],
    },
    rpExample: {
      title: "Transfer of Command z Engine 18 na Battalion 18",
      dispatch: "Pożar sklepu w Strawberry. Na miejscu pracuje Engine 18 i Truck 18, dojeżdża Battalion 18.",
      radio: [
        "Strawberry Command, tu Battalion 18 - jestem na miejscu przy Twoim wozie, podchodzę po briefing.",
        "[Krótka rozmowa Face-to-Face: sytuacja, 2 roty w środku, odcięty gaz, brak poszkodowanych, w drodze Medic 18]",
        "Wszystkie jednostki i Dispatch, tu Battalion 18. Zakończyłem briefing i przejmuję rolę Strawberry Command. Engine 18 przejmuje grupę Fire Attack w środku, Truck 18 bez zmian na wentylacji.",
        "Dispatch przyjął - Battalion 18 jest teraz Strawberry Command.",
      ],
      narrative: [
        "W ciągu 45 sekund dowodzenie płynnie przechodzi do wozu dowodzenia bez najmniejszej przerwy w koordynacji.",
      ],
      rpNote:
        "W FiveM RP zawsze ogłaszaj Transfer of Command wyraźnie w radiu - inaczej połowa graczy nadal będzie wołać poprzednią jednostkę.",
    },
    commonMistakes: [
      "Przejęcie dowodzenia przez radio z odległości 2 km przed dotarciem na miejsce.",
      "Brak ogłoszenia w radiu, że nastąpiła zmiana (chaos w eterze).",
      "Pominięcie nowej roli dotychczasowego dowódcy.",
      "Zmiana nazwy Command bez powodu.",
    ],
    relatedIds: ["cat06-pierwszy-dowodca", "cat06-incident-commander", "cat06-accountability-par"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
  {
    id: "cat06-podzial-odpowiedzialnosci",
    categoryId: "cat-06",
    code: "6.5",
    title: "Podział odpowiedzialności (Divisions & Groups)",
    shortTitle: "Podział odpowiedzialności",
    badge: "Dowodzenie • Geografia vs Funkcja",
    standardType: "real",
    tags: ["division", "group", "odcinek", "grupa", "alpha", "bravo", "charlie", "delta", "piętro", "podział ról"],
    summary:
      "Standardowe amerykańskie oznaczenia stron budynku (Alpha, Bravo, Charlie, Delta), podział geograficzny (Divisions - gdzie) oraz funkcjonalny (Groups - co robimy), które eliminują nieporozumienia w dużych akcjach.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Aby uniknąć pomyłek wynikających z perspektywy („z lewej strony budynku - ale z czyjej lewej?”), w amerykańskiej straży pożarnej wszystkie cztery strony obiektu oznacza się zgodnie z ruchem wskazówek zegara literami alfabetu fonetycznego: Alpha (front / strona adresowa), Bravo (lewa strona patrząc z ulicy), Charlie (tył budynku), Delta (prawa strona).",
      "W systemie ICS istnieją dwa podstawowe typy podziału zadań: Division (Dywizja - podział GEOGRAFICZNY, np. „Division 1” oznacza całe 1. piętro, „Charlie Division” oznacza tył budynku) oraz Group (Grupa - podział FUNKCJONALNY niezależny od piętra, np. „Ventilation Group”, „Search Group”, „Medical Group”, „Extrication Group”).",
      "Każdy z tych poddziałów ma jednego lidera (Supervisor), co utrzymuje zasadę Unity of Command oraz Span of Control - IC rozmawia z 3-5 liderami, a nie z 15 pojedynczymi strażakami.",
    ],
    purpose:
      "Wprowadzenie jednoznacznej mapy miejsca zdarzenia oraz czytelnego podziału obowiązków, tak aby żadne zadanie się nie dublowało i żadna strona budynku nie została pominięta.",
    whenToUse: [
      "Strony A/B/C/D: na absolutnie każdym zdarzeniu budowlanym (nawet przy jednym wozie).",
      "Divisions i Groups: gdy na miejscu pracują 3+ zastępy lub działania odbywają się jednocześnie na kilku piętrach / w kilku strefach.",
    ],
    equipment: [
      { name: "Tablica dowodzenia z rysunkiem budynku A/B/C/D", note: "Podstawa jasnej komunikacji" },
      { name: "Oznaczenia pięter (Floor Designations)", note: "Parter = Division 1 (w USA to 1st Floor!), piętro = Division 2 itd." },
    ],
    flowchart: {
      title: "Division (Geografia) vs Group (Funkcja)",
      nodes: [
        { id: "n1", label: "Potrzeba podzielenia zbyt dużej liczby zastępów", type: "start" },
        { id: "n2", label: "Czy zadania są związane z konkretnym miejscem/piętrem?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Utwórz DIVISION (np. Division 2, Bravo Division)", type: "process", detail: "Odpowiada za wszystko w tym obszarze." },
        { id: "n4", label: "Utwórz GROUP (np. Search, Vent, Medical, Water Supply)", type: "process", detail: "Odpowiada za funkcję na całym zdarzeniu." },
        { id: "n5", label: "Wyznacz 1 lidera (Supervisor) dla każdego podziału", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ustal stronę Alpha od pierwszego meldunku",
        desc: "Zwykle jest to front budynku z głównym wejściem / adresem. W razie wątpliwości IC wskazuje głośno: „Strona Alpha to ściana od ulicy Vinewood”.",
      },
      {
        title: "Uwzględnij różnicę pięter USA vs Europa",
        desc: "W USA „1st Floor / Division 1” to nasz parter, „2nd Floor / Division 2” to nasze 1. piętro! Warto jasno zaznaczać tę konwencję w ramach zespołu RP.",
      },
      {
        title: "Nie krzyżuj zadań bez wiedzy lidera",
        desc: "Zespół wchodzący na piętro objęte przez Division 2 zawsze melduje się liderowi Division 2.",
      },
    ],
    table: {
      caption: "Standardowe strony budynku (A/B/C/D) oraz podział ICS",
      headers: ["Oznaczenie", "Znaczenie", "Przykład komunikatu"],
      rows: [
        ["Alpha (A)", "Front budynku / główna strona adresowa", "Wejście główne od strony Alpha"],
        ["Bravo (B)", "Lewy bok (patrząc od Alpha)", "Sąsiedni budynek zagrożony po stronie Bravo"],
        ["Charlie (C)", "Tył budynku", "Płomienie wychodzą z okna na stronie Charlie"],
        ["Delta (D)", "Prawy bok (patrząc od Alpha)", "Drabina ustawiona na rogu Alpha/Delta"],
        ["Division 1 / 2", "Podział geograficzny (piętro / sektor)", "Division 2 sprawdza korytarz na wyższej kondygnacji"],
        ["Medical / Vent Group", "Podział funkcjonalny (zadanie)", "Medical Group przejmuje triage wszystkich rannych"],
      ],
    },
    safety: {
      level: "info",
      title: "Spójna geometria ratuje w trakcie MAYDAY",
      items: [
        "W przypadku zaginięcia ratownika informacja „róg Charlie/Delta” precyzyjnie wskazuje RIT właściwą ćwiartkę budynku niezależnie od widoczności.",
      ],
    },
    rpExample: {
      title: "Wyznaczenie stron budynku i grup na akcji",
      dispatch: "Pożar dwupiętrowego motelu przy Sandy Shores.",
      radio: [
        "Wszystkie jednostki, tu Motel Command. Strona Alpha to front od parkingu. Engine 18 obejmuje grupę Fire Attack na parterze (Division 1). Truck 18 to Search & Vent na piętrze (Division 2). Medic 18 otwiera Medical Group na parkingu przed stroną Alpha.",
      ],
      narrative: [
        "Każda jednostka wie dokładnie, gdzie działa, jak opisywać okna/drzwi i kto odpowiada za koordynację w danym miejscu.",
      ],
      rpNote:
        "Na FiveM RP pamiętaj, że część polskich graczy myli „1st Floor” z polskim 1. piętrem - możesz zawsze dopowiedzieć w nawiasie/planie „Division 1 (parter)”.",
    },
    commonMistakes: [
      "Mówienie „z lewej strony domu” albo „na podwórku” zamiast Bravo/Charlie.",
      "Mylenie strony Bravo (lewa) ze stroną Delta (prawa).",
      "Wysyłanie załogi na zajęte już piętro bez przekazania jej pod nadzór lidera Division.",
    ],
    relatedIds: ["cat06-ics", "cat06-operations-section", "cat05-komunikaty-alarmowe"],
    sourceIds: ["fema_nims", "usfa", "lafd", "safd_rp"],
  },
  {
    id: "cat06-organizacja-miejsca",
    categoryId: "cat-06",
    code: "6.6",
    title: "Organizacja miejsca zdarzenia (Scene Organization & Apparatus Positioning)",
    shortTitle: "Organizacja miejsca",
    badge: "Dowodzenie • Logistyka & Dojazd",
    standardType: "real",
    tags: ["ustawienie wozów", "positioning", "apparatus", "droga pożarowa", "blokowanie", "truck placement", "scene layout"],
    summary:
      "Zasady mądrego ustawiania pojazdów, utrzymywania drożnych pasów dla drabiny (Truck) i karetek (Medic) oraz wyznaczania miejsc takich jak Rehab, Triage, Command Post i Staging.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Dobrze zorganizowane miejsce zdarzenia poznaje się już po pierwszych 3 minutach: pierwszy Engine zostawia przód budynku dla wozu drabinowego (Truck), karetki nie blokują wyjazdu, a wozy wsparcia nie najeżdżają na rozwinięte węże.",
      "Kluczowa reguła amerykańskich departamentów to priorytet dla drabiny („Save the Front for the Truck”): Truck potrzebuje twardego podłoża, miejsca na rozłożenie podpór (outriggers) oraz kąta pracy pod oknami - dlatego pierwszy Engine staje nieco z przodu lub nieco za obiektem (lub lekko z boku).",
      "Na każdym średnim i dużym zdarzeniu należy fizycznie wydzielić 5 kluczowych punktów: 1) Stanowisko dowodzenia (ICP), 2) Strefę zbiórki i segregacji medycznej (Triage / Treatment), 3) Strefę odpoczynku i regeneracji strażaków (Rehab), 4) Strefę wyczekiwania (Staging Area), 5) Jasno wydzielone korytarze wyjazdowe dla karetek (Loading Zone).",
    ],
    purpose:
      "Zapobieganie zablokowaniu sceny, przyspieszenie ewakuacji rannych i umożliwienie skutecznej pracy drabin oraz linii zasilających.",
    whenToUse: [
      "Podczas każdego zatrzymania i ustawiania pojazdu na miejscu pożaru, wypadku lub zdarzenia masowego.",
    ],
    equipment: [
      { name: "Pachołki drogowe, taśmy odgradzające i flary", note: "Wyraźne rozdzielenie ruchu pieszego i kołowego" },
      { name: "Oświetlenie robocze pojazdów (Scene Lights)", note: "Bezpieczeństwo w nocy i przy ograniczonej widoczności" },
    ],
    flowchart: {
      title: "Kolejność organizacji przestrzeni na miejscu zdarzenia",
      nodes: [
        { id: "n1", label: "Zatrzymanie pierwszego Engine (zostaw front dla Truck)", type: "start" },
        { id: "n2", label: "Wyznaczenie kierunku dojazdu i wyjazdu (pętla / jeden kierunek)", type: "process" },
        { id: "n3", label: "Wydzielenie ICP, Triage oraz miejsca dla Medic", type: "process" },
        { id: "n4", label: "Wyznaczenie Rehab (w cieniu/chłodzie, z dala od dymu)", type: "process" },
        { id: "n5", label: "Zabezpieczenie obwodu zewnętrznego przez policję (LSPD/SAHP)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Stosuj „Block / Protect” na drogach szybkiego ruchu",
        desc: "Na autostradzie pierwszy ciężki wóz gaśniczy ustawia się pod kątem (ok. 30-45°) przed miejscem wypadku jako fizyczna tarcza (fend-off position) chroniąca ratowników i karetki.",
      },
      {
        title: "Zachowaj bezpieczną odległość od strefy zawalenia",
        desc: "Przy pożarach dużych ścian ceglanych i dachów ustaw wozy w odległości min. 1,5 × wysokość budynku (Collapse Zone).",
      },
      {
        title: "Nie przejeżdżaj po wężach strażackich",
        desc: "Każdy kierowca musi pilnować, by nie najeżdżać na rozwinięte linie (zwłaszcza duże linie zasilające LDH).",
      },
    ],
    safety: {
      level: "warning",
      title: "Zasada wyjazdu i spalin",
      items: [
        "Strefa Rehab (odpoczynek i picie wody) oraz ICP zawsze muszą znajdować się pod wiatr (upwind) od dymu i spalin agregatów.",
        "Karetki Medic parkują przodem w stronę wolnego wyjazdu (no backing required), aby po załadowaniu pacjenta nie musieć cofać w tłumie.",
      ],
    },
    rpExample: {
      title: "Ustawienie jednostek przed płonącym apartamentowcem",
      dispatch: "Pożar mieszkania na 3. piętrze w Rockford Hills.",
      radio: [
        "Rockford Command, tu Engine 18 - zatrzymujemy się lekko za frontem budynku od strony Alpha/Delta, zostawiamy pełny podjazd przed głównymi oknami dla Truck 18. Medic 18 proszę o postój na prawym pasie przodem do wyjazdu na północ.",
      ],
      narrative: [
        "Kiedy Truck 18 nadjeżdża 2 minuty później, natychmiast rozkłada podpory idealnie pod oknem zagrożonego mieszkania.",
      ],
      rpNote:
        "W FiveM RP dobrze ustawione pojazdy z włączonym oświetleniem i pachołkami od razu wyglądają jak profesjonalna amerykańska akcja ratownicza.",
    },
    commonMistakes: [
      "Parkowanie pierwszego wozu dokładnie na środku przed drzwiami (brak miejsca dla drabiny).",
      "Zastawienie ambulansu dwoma radiowozami policji („karetka nie może wyjechać z pacjentem”).",
      "Ustawianie ICP i Rehab z zawietrznej, prosto w gryzącym dymie.",
    ],
    relatedIds: ["cat06-strefy-bezpieczenstwa", "cat06-staging-area", "cat06-safety-officer"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500", "nfpa_1901"],
  },
  {
    id: "cat06-strefy-bezpieczenstwa",
    categoryId: "cat-06",
    code: "6.7",
    title: "Strefy bezpieczeństwa (Hot, Warm, Cold & Collapse Zones)",
    shortTitle: "Strefy bezpieczeństwa",
    badge: "Dowodzenie • Ochrona życia",
    standardType: "real",
    tags: ["strefy bezpieczeństwa", "hot zone", "warm zone", "cold zone", "collapse zone", "idlh", "taśma", "ppe"],
    summary:
      "Podział miejsca zdarzenia na strefy ryzyka (Gorąca, Ciepła, Zimna) oraz Strefę Zawalenia (Collapse Zone). Określa, jaki poziom ochrony osobistej (PPE) i czyje upoważnienie są wymagane do wejścia do każdej z nich.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "System strefowania (Control Zones) wywodzi się z ratownictwa HazMat, ale w nowoczesnej straży pożarnej USA stosuje się go na każdym poważnym zdarzeniu - od pożarów budynków po wypadki drogowe i ratownictwo techniczne.",
      "Hot Zone (Strefa gorąca / IDLH): obszar bezpośredniego zagrożenia życia i zdrowia (wnętrze płonącego obiektu, strefa wycieku, wrak pojazdu podczas cięcia). Wstęp mają wyłącznie w pełni wyposażeni ratownicy w odpowiednim PPE/SCBA z zadaniem od IC.",
      "Warm Zone (Strefa ciepła / wsparcia): bezpośrednie sąsiedztwo strefy gorącej (miejsce rozdzielania sprzętu, pracy pompy, RIT, dekontaminacji). Wymaga odpowiedniego PPE podstawowego (bez konieczności ciągłego oddychania z aparatu) oraz ścisłej ewidencji.",
      "Cold Zone (Strefa zimna / bezpieczna): obszar poza zasięgiem bezpośredniego zagrożenia (ICP, Staging, Rehab, ambulanse oczekujące, policja, media). Nie wymaga odzieży bojowej ani SCBA, ale nie jest otwarty dla gapiów (wyznacza się obwód policyjny).",
      "Collapse Zone (Strefa zawalenia): wyznaczana przy pożarach konstrukcyjnych, niestabilnych ścianach i trybie obronnym (Defensive). Zazwyczaj wynosi co najmniej 1,5 × wysokość zagrożonej ściany (ang. 1.5x Wall Height).",
    ],
    purpose:
      "Fizyczne oddzielenie niechronionych osób i personelu wsparcia od zagrożeń oraz narzucenie dyscypliny doboru środków ochrony osobistej (PPE).",
    whenToUse: [
      "Na wszystkich pożarach budynków, działaniach HazMat, wypadkach drogowych oraz zdarzeniach z ryzykiem zawalenia lub wybuchu.",
    ],
    equipment: [
      { name: "Taśmy ostrzegawcze (Fire Line / Do Not Cross)", note: "Wyznaczenie granicy Cold/Warm i strefy zawalenia" },
      { name: "Pachołki i sygnalizatory świetlne", note: "Szybkie wyznaczenie pasa buforowego przy drodze" },
      { name: "Tablica dowodzenia (oznaczanie stref)", note: "Informacja dla nowych jednostek" },
    ],
    flowchart: {
      title: "Zasady wstępu do stref zdarzenia",
      nodes: [
        { id: "n1", label: "Wyznaczenie stref przez IC / Safety Officer", type: "start" },
        { id: "n2", label: "Hot Zone (IDLH): pełne PPE + SCBA + zgłoszone zadanie", type: "warning" },
        { id: "n3", label: "Warm Zone: PPE podstawowe + RIT / dekontaminacja / wsparcie", type: "process" },
        { id: "n4", label: "Cold Zone: ICP, Staging, Rehab, EMS - bez gapiów", type: "process" },
        { id: "n5", label: "Collapse Zone (1,5× wysokość ściany): całkowity zakaz wstępu", type: "warning" },
      ],
    },
    steps: [
      {
        title: "Określ strefy od razu po Size-Up",
        desc: "Wskaż granice widoczne w terenie (np. „za linią krawężnika strefa zimna, od frontu domu strefa ciepła, w środku gorąca”).",
      },
      {
        title: "Egzekwuj pełne PPE w Hot i Warm Zone",
        desc: "Nikt bez hełmu, ubrań bojowych i/lub SCBA (np. ratownik medyczny w koszulce, policjant, dziennikarz) nie przekracza granicy strefy gorącej.",
      },
      {
        title: "Oznacz strefę zawalenia w trybie Defensive",
        desc: "Po przejściu w tryb obronny odsuń ludzi i węże poza strefę 1,5 × wysokość zagrożonej ściany.",
      },
    ],
    safety: {
      level: "danger",
      title: "Ogranicz liczbę osób w strefie zagrożenia",
      items: [
        "W strefie gorącej powinno przebywać wyłącznie tylu strażaków, ilu jest absolutnie potrzebnych do wykonania zadania.",
        "Osoby postronne, media i rodziny należy kierować wyłącznie poza linię policyjną w strefie zimnej (Cold Zone).",
      ],
    },
    rpExample: {
      title: "Wydzielenie Collapse Zone przy płonącej ścianie ceglanej",
      dispatch: "Duży pożar starej fabryki w Cypress Flats.",
      radio: [
        "Wszystkie jednostki, tu Safety 18. Ściana frontowa Alpha wykazuje widoczne pęknięcia przy dachu. Wyznaczam Collapse Zone na odległość 20 metrów od ściany. Proszę wszystkich o natychmiastowe opuszczenie tego pasa i ustawienie działka wodnego z bezpiecznej odległości.",
      ],
      narrative: [
        "Dowódca potwierdza rozkaz i przenosi taśmę ostrzegawczą - gdy część muru faktycznie upada 10 minut później, żaden strażak nie znajduje się w strefie rażenia.",
      ],
      rpNote:
        "Używaj komend `/do` lub pachołków/taśm w FiveM RP, aby jednoznacznie pokazać innym graczom granice strefy bezpiecznej i gorącej.",
    },
    commonMistakes: [
      "Wpuszczanie gapiów lub niechronionych funkcjonariuszy policji w zadymioną strefę ciepłą.",
      "Przechodzenie w tryb Defensive przy jednoczesnym staniu tuż pod płonącą ścianą.",
      "Brak wyraźnej kontroli nad tym, czy wszyscy w Hot Zone mają włączone aparaty SCBA.",
    ],
    relatedIds: ["cat06-safety-officer", "cat06-organizacja-miejsca", "cat05-zgloszenie-zagrozenia"],
    sourceIds: ["osha_hazwoper", "osha_fire", "nfpa_1500", "fema_nims"],
  },
  {
    id: "cat06-iap",
    categoryId: "cat-06",
    code: "6.8",
    title: "Incident Action Plan (IAP - Plan działań na incydencie)",
    shortTitle: "Incident Action Plan (IAP)",
    badge: "Dowodzenie • Cele & Strategia",
    standardType: "real",
    tags: ["iap", "incident action plan", "plan działań", "management by objectives", "okres operacyjny", "strategia", "ics 202"],
    summary:
      "Każde zdarzenie musi mieć jasny plan (IAP) określający cele na najbliższy czas. Na małej akcji jest on krótki i ustny (w głowie IC oraz przez radio), na dużej - pisemny na formularzach ICS 202-205.",
    photoId: "command_post",
    basicInfo: [
      "W systemie FEMA NIMS zarządzanie odbywa się przez cele (Management by Objectives). Incident Action Plan (IAP) to spójny zestaw odpowiedzi na trzy pytania: 1) Co chcemy osiągnąć (cele taktyczne i strategiczne)?, 2) Jak i kim to zrobimy (przydział zasobów)?, 3) Jak zapewnimy bezpieczeństwo i łączność?",
      "Na 90% rutynowych interwencji (pożar auta, małego mieszkania, wypadek) IAP jest prosty, ustny i mieści się w 3 zdaniach na tablicy dowodzenia (np. „Cel 1: uwolnienie pacjenta przez Engine 18; Cel 2: ocena medyczna przez Medic 18; Cel 3: zabezpieczenie drogi przez SAHP; tryb: stabilizacja i transport”).",
      "Na długotrwałych, wieloalarmowych zdarzeniach (pożary lasów, katastrofy budowlane, duże powodzie) IAP tworzy sekcja Planning dla konkretnego okresu operacyjnego (Operational Period - zazwyczaj 12 godzin) z użyciem standardowych formularzy FEMA: ICS 202 (Cele), ICS 203 (Struktura), ICS 204 (Przydział zadań), ICS 205 (Plan łączności) oraz ICS 206 (Plan medyczny).",
    ],
    purpose:
      "Zapewnienie, że wszystkie zespoły i agencje pracują w jednym kierunku według wspólnych priorytetów, zamiast działać chaotycznie.",
    whenToUse: [
      "Każda akcja: krótki ustny IAP od momentu ustanowienia Command.",
      "Długie i masowe zdarzenia: pisemny IAP aktualizowany na każdą zmianę (Operational Period).",
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board)", note: "Uproszczony IAP dla akcji 1-2 godzinnych" },
      { name: "Pakiet formularzy FEMA ICS (201-206)", note: "Dla dużych sztabów i zdarzeń wieloalarmowych" },
    ],
    flowchart: {
      title: "Tworzenie i aktualizacja IAP (Planning P - uproszczony)",
      nodes: [
        { id: "n1", label: "Ocena sytuacji (Size-Up i zagrożenia)", type: "start" },
        { id: "n2", label: "Ustalenie jasnych celów (SMART - priorytet LIP)", type: "process" },
        { id: "n3", label: "Dobór strategii (Offensive/Defensive) i przydział zasobów", type: "process" },
        { id: "n4", label: "Przekazanie planu wszystkim liderom i sprawdzenie bezpieczeństwa", type: "process" },
        { id: "n5", label: "Monitorowanie postępów (raporty CAN) i korekta IAP", type: "end" },
      ],
    },
    steps: [
      {
        title: "Formułuj cele krótkie i mierzalne",
        desc: "Zamiast „ugasimy ten pożar”, mów: „1. Zakończyć przeszukanie 2. piętra w 10 minut; 2. Zatrzymać rozprzestrzenianie na budynek sąsiedni Bravo; 3. Zapewnić ciągłą wodę z hydrantu przy rogu”.",
      },
      {
        title: "Uwzględnij element bezpieczeństwa w każdym planie",
        desc: "IAP musi zawierać jasny punkt: gdzie jest RIT, jaki jest kanał alarmowy i czy obowiązuje strefa zawalenia.",
      },
      {
        title: "Przekaż zmiany wszystkim zastępom",
        desc: "Gdy cel się zmienia (np. przejście z natarcia na obronę), natychmiast poinformuj wszystkie jednostki - stary plan przestaje obowiązywać.",
      },
    ],
    table: {
      caption: "Ustny IAP (mała akcja / FiveM RP) vs Pisemny IAP (duży incydent)",
      headers: ["Cecha", "Ustny IAP (rutynowa akcja)", "Pisemny IAP (FEMA ICS 202-206)"],
      rows: [
        ["Czas trwania akcji", "Do ok. 1-2 godzin", "Wielogodzinny lub wielodniowy"],
        ["Autor", "Incident Commander (IC)", "Planning Section (zatwierdza IC)"],
        ["Forma", "Zapisy na Command Board + radio", "Wydrukowany/cyfrowy pakiet dla liderów"],
        ["Przykładowe zdarzenie", "Pożar mieszkania, wypadek 2 aut", "Pożar lasu w górach Chiliad, zawalenie bloku"],
      ],
    },
    safety: {
      level: "info",
      title: "Plan musi być żywy",
      items: [
        "IAP nie jest dokumentem do schowania do szuflady - jeśli warunki na miejscu uległy gwałtownej zmianie, dowódca musi natychmiast zmodyfikować plan.",
      ],
    },
    rpExample: {
      title: "Zwięzły ustny IAP ogłoszony na początku akcji",
      dispatch: "Pożar warsztatu samochodowego z obecnością butli spawalniczych.",
      radio: [
        "Wszystkie jednostki, tu Popular Command - nasz plan działań (IAP) na najbliższe 15 minut: 1) Bezpieczeństwo - utrzymujemy dystans od tylnego magazynu ze względu na butle. 2) Engine 18 schładza ściany i zabezpiecza ekspozycję Bravo. 3) Truck 18 kontroluje dach z bezpiecznego kąta. 4) LSPD zamyka ruch na całej ulicy. RIT w gotowości przy Engine 14.",
      ],
      narrative: [
        "W 15 sekund każda służba poznaje wspólny cel, ograniczenia bezpieczeństwa i swoje konkretne miejsce w układance.",
      ],
      rpNote:
        "W FiveM RP 3-4 krótkie punkty IAP wygłoszone przez IC podnoszą poziom realizmu i błyskawicznie redukują chaos.",
    },
    commonMistakes: [
      "Brak jasno wyrażonego planu („każdy robi to, co uważa za słuszne”).",
      "Trzymanie się przestarzałego planu mimo całkowitej zmiany sytuacji pożarowej.",
      "Niedodanie zabezpieczenia RIT i planu łączności do celów akcji.",
    ],
    relatedIds: ["cat06-ics", "cat06-incident-commander", "cat05-meldunki-sytuacyjne", "cat06-wieksze-zdarzenia"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa"],
  },
  {
    id: "cat06-accountability-par",
    categoryId: "cat-06",
    code: "6.9",
    title: "Accountability (Ewidencja ratowników & PAR)",
    shortTitle: "Accountability / PAR",
    badge: "KRYTYCZNY • Bezpieczeństwo ratowników",
    standardType: "real",
    tags: ["accountability", "par", "personnel accountability report", "ewidencja", "passport", "tagi", "2-in 2-out", "stan osobowy"],
    summary:
      "System ścisłej ewidencji każdego ratownika przebywającego w strefie zagrożenia (Accountability) oraz procedura sprawdzania pełnego stanu osobowego - PAR (Personnel Accountability Report).",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Accountability (odpowiedzialność/ewidencja personelu) to fundament NFPA 1500 i OSHA. W każdej sekundzie trwania akcji dowódca (IC) musi wiedzieć dokładnie: 1) Kto znajduje się na miejscu zdarzenia, 2) W jakim zespole pracuje, 3) Gdzie dokładnie się znajduje, 4) Jakie zadanie wykonuje.",
      "W USA stosuje się systemy znaczników (np. PASSPORT - plastikowe karty z nazwiskami załogi przekazywane przy wejściu do strefy lub do oficera ds. ewidencji / dowódcy) oraz tablicę dowodzenia IC. Nikt nie wchodzi w strefę IDLH w pojedynkę - obowiązuje zasada „Crew Integrity” (zawsze min. 2 osoby wchodzą i wychodzą razem).",
      "PAR (Personnel Accountability Report) to oficjalny meldunek stanu osobowego: dowódca każdego zastępu fizycznie (wzrokowo/głosowo) przelicza swoich ludzi i melduje przez radio, że wszyscy są obecni lub którego strażaka brakuje. Przykładowy meldunek: „Engine 18 - PAR: 4 z 4, wszyscy obecni, brak obrażeń”.",
    ],
    purpose:
      "Całkowite wyeliminowanie sytuacji, w której zagubiony lub poszkodowany strażak zostaje niezauważony w strefie zagrożenia.",
    whenToUse: [
      "Ciągle: ewidencja (Accountability) od wejścia pierwszego zastępu aż do odjazdu.",
      "Obowiązkowy PAR: 1) Po ogłoszeniu MAYDAY, 2) Po nagłym wycofaniu / ewakuacji (Evacuation Tones), 3) Przy zmianie trybu z Offensive na Defensive, 4) Po nagłym zdarzeniu (np. flashover, zawalenie), 5) Co określony interwał czasowy (zwykle 15-20 minut) lub przy zgłoszeniu „Under Control”.",
    ],
    equipment: [
      { name: "Znaczniki ewidencyjne (Accountability Tags / PASSPORT)", note: "Przekazywane przed wejściem do strefy gorącej" },
      { name: "Tablica dowodzenia (Accountability Board) i zegar", note: "Przypomina o terminach sprawdzenia PAR" },
      { name: "System radiowy (potwierdzenie stanu przez każdego lidera)", note: "Głosowa weryfikacja załogi" },
    ],
    flowchart: {
      title: "Przeprowadzenie sprawdzenia stanu osobowego (PAR)",
      nodes: [
        { id: "n1", label: "Zdarzenie wyzwalające (MAYDAY / Ewakuacja / 20 min / Defensive)", type: "start" },
        { id: "n2", label: "IC wywołuje kolejno każdy zastęp z prośbą o PAR", type: "process" },
        { id: "n3", label: "Dowódca zastępu fizycznie liczy swoją ekipę", type: "process", detail: "Kontakt wzrokowy lub bezpośredni głosowy - nie „chyba są”." },
        { id: "n4", label: "Czy wszyscy członkowie zastępu są bezpieczni i potwierdzeni?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Meldunek: „[Jednostka] PAR - wszyscy obecni (np. 4 z 4)”", type: "end" },
        { id: "n6", label: "Brak kontaktu = natychmiastowa aktywacja RIT / procedura MAYDAY!", type: "warning" },
      ],
    },
    steps: [
      {
        title: "Utrzymuj spójność załogi (Crew Integrity)",
        desc: "Partnerzy nigdy się nie rozdzielają w dymie. Wchodzicie razem, pracujecie razem, wychodzicie razem.",
      },
      {
        title: "Zawsze zgłaszaj wejście i wyjście ze strefy IDLH",
        desc: "Kieruj meldunek do IC lub lidera swojego sektora z liczbą osób i drzwiami wejścia/wyjścia.",
      },
      {
        title: "Sprawdź fizycznie zanim zameldujesz PAR",
        desc: "Nie wolno mówić „PAR OK” z pamięci - musisz zobaczyć lub usłyszeć każdego członka załogi.",
      },
    ],
    safety: {
      level: "danger",
      title: "Brak jednej osoby w PAR = kryzys najwyższego stopnia",
      items: [
        "Jeżeli chociaż jeden strażak nie odpowiada lub brakuje go przy liczeniu, traktuje się to natychmiast jak MAYDAY i kieruje RIT na jego ostatnie znane miejsce.",
        "Nie wolno robić „freelancingu” - samotne wejście do budynku z innego wozu całkowicie niszczy system Accountability.",
      ],
    },
    rpExample: {
      title: "Wywołanie PAR po ewakuacji z powodu ryzyka zawalenia dachu",
      dispatch: "Służby wycofały się z płonącej hali przemysłowej po sygnale 3 długich dźwięków Air Horn.",
      radio: [
        "Wszystkie jednostki, tu Industrial Command. Przeprowadzamy obowiązkowy PAR. Engine 18, podaj stan.",
        "Command, Engine 18 - PAR: 4 z 4 obecni przy wozie, wszyscy cali.",
        "Przyjęto Engine 18. Truck 18, podaj stan.",
        "Command, Truck 18 - PAR: 3 z 3 obecni na parkingu przed Alpha.",
        "Przyjęto Truck 18. Medic 18, podaj stan.",
        "Command, Medic 18 - PAR: 2 z 2 obecni przy ambulansie.",
        "Dispatch, zapisz: pełny PAR na Industrial Command, wszyscy ratownicy bezpieczni.",
      ],
      narrative: [
        "W 30 sekund dowódca ma twarde, zweryfikowane potwierdzenie, że nikt nie został pod zawalającym się dachem.",
      ],
      rpNote:
        "W FiveM RP przeprowadzenie PAR na głos po dużej ewakuacji to absolutna wizytówka dobrze wyszkolonego oddziału SAFD.",
    },
    commonMistakes: [
      "Meldując PAR - zakładanie, że kolega „pewnie już stoi przy wozie”, bez faktycznego sprawdzenia.",
      "Rozdzielanie roty w budynku w celu szybszego przeszukania różnych pokojów.",
      "Zapominanie o zgłoszeniu do IC, gdy jednostka opuszcza miejsce zdarzenia lub przenosi się na tył obiektu.",
    ],
    relatedIds: ["cat05-komunikaty-alarmowe", "cat05-rozpoczecie-dzialan", "cat06-safety-officer"],
    sourceIds: ["nfpa_1500", "osha_fire", "niosh_fire", "fema_nims"],
  },
  {
    id: "cat06-zarzadzanie-zasobami",
    categoryId: "cat-06",
    code: "6.10",
    title: "Zarządzanie zasobami (Resource Management & Rotation)",
    shortTitle: "Zarządzanie zasobami",
    badge: "Dowodzenie • Kadry, woda & Rehab",
    standardType: "real",
    tags: ["resource management", "zarządzanie zasobami", "rotacja", "rehab", "statusy", "available", "assigned", "out of service"],
    summary:
      "Jak kontrolować status każdej jednostki (Assigned, Available, Out of Service), zarządzać wymianą zmęczonych strażaków (Rotacja / Rehab) oraz nie dopuszczać do wyczerpania zapasów wody, powietrza i energii załóg.",
    photoId: "veh_fire_engine",
    basicInfo: [
      "Zasoby w systemie ICS (FEMA NIMS) obejmują nie tylko ludzi i pojazdy, lecz także wodę, powietrze (butle SCBA), środki pianotwórcze, paliwo, narzędzia i sprzęt specjalistyczny. Każdy zasób na scenie znajduje się zawsze w jednym z trzech statusów: Assigned (przydzielony do zadania), Available (dostępny - zazwyczaj w Staging Area), Out of Service (niedostępny z powodu usterki, wyczerpania lub odpoczynku załogi).",
      "Jedną z najbardziej niedocenianych funkcji dowodzenia jest planowanie rotacji i odpoczynku (Rehabilitation / Rehab zgodnie z NFPA 1584). Ciężka praca w pełnym PPE i aparacie SCBA błyskawicznie powoduje przegrzanie i odwodnienie - po zużyciu zazwyczaj 1-2 butli powietrza (lub 20-40 minut ciężkiej akcji) rota musi trafić do strefy Rehab na chłodzenie, wodę, sprawdzenie parametrów życiowych i wymianę butli.",
      "System typowania zasobów (Resource Typing - Type I-IV) w USA pomaga precyzyjnie zamawiać odpowiednią kategorię sprzętu (np. duży wóz miejski Type I vs zwrotny leśny Type III/IV w góry Chiliad).",
    ],
    purpose:
      "Utrzymanie ciągłości i wysokiej wydajności działań przez wiele godzin bez dopuszczania do skrajnego wyczerpania strażaków lub braku wody/powietrza.",
    whenToUse: [
      "Od momentu przybycia drugiej jednostki aż do zwolnienia ostatniego pojazdu.",
      "Szczególnie podczas długotrwałych pożarów budynków, upałów (Wildland) oraz nocnych akcji technicznych.",
    ],
    equipment: [
      { name: "Tablica dowodzenia z rubryką statusów (Assigned / Staging / Rehab)", note: "Przejrzysty podgląd dostępnych sił" },
      { name: "Stacja Rehab (namiot/cień, woda, elektrolity, chusteczki chłodzące, sprzęt EMS)", note: "Uzupełnienie sił i kontrola medyczna" },
      { name: "Zapasowe butle SCBA lub pojazd wsparcia oddechowego (Air/Light Unit)", note: "Szybka podmiana na miejscu" },
    ],
    flowchart: {
      title: "Cykl życia zasobu podczas incydentu",
      nodes: [
        { id: "n1", label: "Wezwanie i przyjazd (Check-In w Staging / ICP)", type: "start" },
        { id: "n2", label: "Status: AVAILABLE (gotowy do przydziału)", type: "process" },
        { id: "n3", label: "Status: ASSIGNED (wykonuje konkretne zadanie)", type: "process" },
        { id: "n4", label: "Zużycie 1-2 butli lub zmęczenie? → Kieruj do REHAB", type: "decision", yesTo: "n5", noTo: "n3" },
        { id: "n5", label: "Status: OUT OF SERVICE (Rehab / refill / odpoczynek)", type: "process" },
        { id: "n6", label: "Powrót do gotowości lub zwolnienie (Demobilization)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Śledź trzy statusy każdej jednostki",
        desc: "Na tablicy dowodzenia od razu oddziel: kto aktywnie pracuje, kto czeka w rezerwie (Staging) i kto się regeneruje (Rehab).",
      },
      {
        title: "Planuj rotację z wyprzedzeniem",
        desc: "Wysyłaj świeżą rotę z rezerwy zanim zmęczony zespół zgłosi „kończy nam się powietrze” - zapewnisz wtedy ciągłość podawania wody.",
      },
      {
        title: "Dbaj o demobilizację (zwalnianie zbędnych sił)",
        desc: "Zwalniaj w pierwszej kolejności jednostki potrzebne w innych rejonach miasta, aby nie osłabiać osłony przeciwpożarowej całego San Andreas.",
      },
    ],
    safety: {
      level: "warning",
      title: "Ochrona zdrowia i życia w Rehab",
      items: [
        "W USA zawały serca i stres cieplny (cardiac events / heat stress) są jedną z głównych przyczyn zgonów strażaków na służbie (wg raportów USFA/NIOSH).",
        "Każdy ratownik w Rehab powinien zdjąć hełm i kurtkę bojową, usiąść w cieniu, uzupełnić płyny i zostać sprawdzony przez Medic (tętno, ciśnienie, samopoczucie).",
      ],
    },
    rpExample: {
      title: "Rotacja rot i skierowanie do Rehab",
      dispatch: "Długie dogaszanie pożaru w magazynie przy temperaturze +34°C.",
      radio: [
        "Command, tu Engine 18 - kończymy drugą butlę powietrza, załoga mocno przegrzana.",
        "Przyjęto Engine 18. Engine 14 ze Staging przejmuje Waszą linię natarcia. Engine 18, po przekazaniu linii udajcie się natychmiast do strefy Rehab za wozem Medic 18 - zmiana butli, woda i kontrola ciśnienia.",
      ],
      narrative: [
        "Zamiast wysyłać tych samych strażaków aż do zasłabnięcia, IC wykorzystuje świeży zastęp ze Staging i bezpiecznie regeneruje pierwszą załogę.",
      ],
      rpNote:
        "Odegranie krótkiego postoju w Rehab (zdjęcie kasku, łyk wody, szybkie badanie Medic) dodaje ogromnej wiarygodności i daje świetne interakcje RP.",
    },
    commonMistakes: [
      "Utrzymywanie pierwszej roty w akcji do skrajnego wyczerpania mimo dostępnych rezerw.",
      "Brak zwalniania zbędnych wozów po opanowaniu zagrożenia.",
      "Zapominanie o zapasie wody/butli powietrznych przy długotrwałych pożarach.",
    ],
    relatedIds: ["cat06-staging-area", "cat06-ics", "cat05-zakonczenie-dzialan"],
    sourceIds: ["fema_nims", "usfa_stats", "nfpa_1500", "niosh_fire"],
  },
  {
    id: "cat06-staging-area",
    categoryId: "cat-06",
    code: "6.11",
    title: "Staging Area (Strefa wyczekiwania zasobów)",
    shortTitle: "Staging Area",
    badge: "Dowodzenie • Kontrola dopływu sił",
    standardType: "real",
    tags: ["staging", "staging area", "strefa wyczekiwania", "level 1", "level 2", "check-in", "brak korków"],
    summary:
      "Zasady działania strefy wyczekiwania (Staging Level 1 i Level 2), która chroni miejsce zdarzenia przed korkiem z wozów ratowniczych i daje IC natychmiastowy dostęp do gotowych rezerw.",
    photoId: "veh_fire_engine",
    basicInfo: [
      "Staging Area to bezpieczny punkt w strefie zimnej (Cold Zone), w którym nadjeżdżające pojazdy oczekują w pełnej gotowości na oficjalny przydział od IC - zamiast podjeżdżać „na pałę” pod sam pożar i blokować drogi.",
      "W amerykańskiej straży wyróżnia się dwa poziomy: Level 1 Staging (dla pierwszych 1-2 minut rutynowego wyjazdu - np. drugi i trzeci wóz zatrzymują się przy ostatnim skrzyżowaniu/hydrancie w zasięgu ok. 1-2 przecznic od obiektu i czekają na polecenie) oraz Level 2 Staging (dla dużych zdarzeń wieloalarmowych - dedykowany parking, stacja lub plac z własnym oficerem Staging Area Manager, który prowadzi listę obecności Check-In i wysyła jednostki na żądanie Operations/IC).",
      "Pojazdy w strefie Staging muszą stać w szyku umożliwiającym łatwy wyjazd dowolnej jednostki (bez zastawiania siebie nawzajem), z włączonym nasłuchiem radiowym i załogą gotową do działania w ciągu 3 minut (w pełnym PPE).",
    ],
    purpose:
      "Zapobieganie paraliżowi komunikacyjnemu i samowolnemu włączaniu się załóg (freelancing) oraz utrzymanie szybkiej rezerwy operacyjnej dla IC.",
    whenToUse: [
      "Level 1: automatycznie przy każdym zdarzeniu, gdy przybywają kolejne wozy poza pierwszym Engine/Truck bez konkretnego zadania.",
      "Level 2: przy drugim i wyższym alarmie, dużych wypadkach masowych, zdarzeniach HazMat i pożarach lasów.",
    ],
    equipment: [
      { name: "Kamizelka „STAGING” i podkładka Check-In (ICS 211)", note: "Na zdarzeniach Level 2" },
      { name: "Oznaczenie lokalizacji (duży parking / plac / stacja)", note: "Zawsze w strefie zimnej, z łatwym dojazdem i wyjazdem" },
    ],
    flowchart: {
      title: "Zasady zgłaszania do strefy Staging",
      nodes: [
        { id: "n1", label: "Dodatkowa jednostka zbliża się do miejsca zdarzenia", type: "start" },
        { id: "n2", label: "Czy masz już konkretny przydział od IC?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Jedź bezpośrednio do wyznaczonego zadania", type: "end" },
        { id: "n4", label: "Zatrzymaj się w Staging (Level 1 lub wyznaczony Level 2)", type: "process" },
        { id: "n5", label: "Zamelduj: „[Jednostka] w Staging, gotowi do przydziału”", type: "process" },
        { id: "n6", label: "Czekaj w gotowości (PPE + radio), nie blokuj wyjazdu", type: "end" },
      ],
    },
    steps: [
      {
        title: "Wybierz odpowiednią lokalizację dla Staging",
        desc: "Miejsce musi być w strefie zimnej, z dala od dymu, dobrze oświetlone i mieć co najmniej dwa wjazdy/wyjazdy (pętla przejezdna).",
      },
      {
        title: "Parkuj tak, by nie blokować innego typu wozu",
        desc: "Grupuj pojazdy według typu: Engine razem, Medic razem, Truck/Specjalistyczne osobno - ułatwia to natychmiastowe wysłanie dokładnie tego sprzętu, którego szuka IC.",
      },
      {
        title: "Utrzymuj gotowość załogi",
        desc: "Staging to nie przerwa kawowa - strażacy pozostają przy wozach w gotowości do błyskawicznego wyjazdu na rozkaz IC.",
      },
    ],
    safety: {
      level: "info",
      title: "Różnica między Staging a Base/Rehab",
      items: [
        "W Staging stoją jednostki w 100% gotowe do akcji (Available). Jednostki zużyte, bez wody lub z przegrzaną załogą jadą do Rehab / Base (Out of Service).",
      ],
    },
    rpExample: {
      title: "Zgłoszenie jednostki do strefy Staging Level 2",
      dispatch: "Drugi alarm - duży pożar hali magazynowej w Elysian Island.",
      radio: [
        "Elysian Command, tu Engine 22. Dojeżdżamy od strony północnej, brak widocznego przydziału - meldujemy się w strefie Staging na parkingu przy stacji benzynowej (Level 2), gotowi do działania.",
        "Przyjęto Engine 22 - zgłoście się do Staging Manager (Truck 14) i pozostańcie na nasłuchu TAC 1 jako nasza rezerwa.",
      ],
      narrative: [
        "Drogi dojazdowe wokół hali pozostają całkowicie wolne, a IC wie, że ma pod ręką świeży wóz gaśniczy oddalony o zaledwie 45 sekund drogi.",
      ],
      rpNote:
        "Jeśli bierzesz udział w większym evencie FiveM RP z kilkoma wozami i widzisz, że przy ogniu jest już ciasno, samodzielne zaproponowanie postoju w Staging wygląda bardzo profesjonalnie.",
    },
    commonMistakes: [
      "Podjeżdżanie każdym kolejnym wozem pod sam zderzak pierwszego Engine.",
      "Opuszczanie pojazdów przez załogę w strefie Staging i gawędzenie z daleka od radia.",
      "Zastawienie karetki na parkingu przez ciężki wóz gaśniczy.",
    ],
    relatedIds: ["cat06-zarzadzanie-zasobami", "cat06-organizacja-miejsca", "cat05-prosba-o-wsparcie"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat06-safety-officer",
    categoryId: "cat-06",
    code: "6.12",
    title: "Safety Officer (Incident Safety Officer - Oficer bezpieczeństwa)",
    shortTitle: "Safety Officer",
    badge: "Dowodzenie • Kontrola ryzyka",
    standardType: "real",
    tags: ["safety officer", "iso", "oficer bezpieczeństwa", "ryzyko", "stop work", "nfpa 1521", "nfpa 1500", "zawalenie"],
    summary:
      "Rola Incident Safety Officera (ISO), który jako niezależne oczy i uszy IC stale monitoruje zagrożenia konstrukcyjne, zachowanie dymu, użycie PPE oraz posiada uprawnienie natychmiastowego wstrzymania niebezpiecznego działania (Stop Work Authority).",
    photoId: "hero_firefighters",
    basicInfo: [
      "Safety Officer (Incident Safety Officer - ISO, regulowany m.in. przez NFPA 1521 i NFPA 1500) wchodzi w skład Command Staff i podlega bezpośrednio Incident Commanderowi. Jeśli na miejscu nie wyznaczono osobnej osoby, funkcję Safety Officer domyślnie pełni sam IC.",
      "Jego jedynym zadaniem jest zapobieganie wypadkom i zgonom ratowników: stale obchodzi budynek (360°), obserwuje objawy zmian pożarowych (pulsujący dym, ryzyko backdraftu/flashoveru), sprawdza stan konstrukcji (dachy kratownicowe - truss roofs, pęknięcia ścian), kontroluje wyznaczenie Collapse Zone, obecność RIT oraz noszenie kompletnego PPE i SCBA.",
      "Safety Officer posiada wyjątkowe uprawnienie tzw. Stop Work Authority (prawo do natychmiastowego przerwania niebezpiecznej operacji): w sytuacji bezpośredniego zagrożenia życia może nakazać natychmiastowe wycofanie ratowników nawet bez wcześniejszego pytania IC o zgodę - musi jednak natychmiast poinformować IC o podjętej decyzji.",
    ],
    purpose:
      "Oddzielenie ciągłego nadzoru nad bezpieczeństwem od bieżącego kierowania walką z ogniem, co minimalizuje ryzyko ślepej plamki (Tunnel Vision) u dowódcy.",
    whenToUse: [
      "Automatycznie na każdym większym pożarze budynku, zdarzeniu HazMat, ratownictwie technicznym/wysokościowym lub przy pracy wielu zastępów.",
      "Zawsze gdy w działaniach występuje podwyższone ryzyko (dach kratownicowy, substancje chemiczne, niestabilna skarpa, prąd, noc).",
    ],
    equipment: [
      { name: "Kamizelka „SAFETY OFFICER” i pełne PPE", note: "Musi móc bezpiecznie podejść blisko strefy ciepłej/gorącej" },
      { name: "Kamera termowizyjna (TIC) i latarka dużej mocy", note: "Wykrywanie ukrytych punktów ciepła i uszkodzeń konstrukcji" },
      { name: "Radiotelefon z dostępem do kanałów Command i TAC", note: "Natychmiastowa łączność w razie zagrożenia" },
    ],
    flowchart: {
      title: "Model działania Incident Safety Officera",
      nodes: [
        { id: "n1", label: "Wyznaczenie ISO przez IC (lub przyjazd oficera Safety)", type: "start" },
        { id: "n2", label: "Ciągły obchód i obserwacja zagrożeń (budynek, dym, PPE, RIT)", type: "process" },
        { id: "n3", label: "Czy wykryto zagrożenie bezpośrednie dla życia?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n5", label: "Zalecenie korygujące dla IC / lidera zespołu", type: "end" },
        { id: "n4", label: "STOP WORK AUTHORITY: natychmiast przerwij / wycofaj ludzi", type: "warning" },
        { id: "n6", label: "Natychmiast poinformuj IC i zaktualizuj strefy / IAP", type: "end" },
      ],
    },
    steps: [
      {
        title: "Skup się wyłącznie na bezpieczeństwie",
        desc: "Safety Officer nie rozwija węży i nie kieruje taktyką gaśniczą - jego umysł ma być wolny do wypatrywania ryzyka.",
      },
      {
        title: "Sprawdź krytyczne punkty od razu po przybyciu",
        desc: "Obecność i gotowość RIT, wyznaczone strefy A/B/C/D i Collapse Zone, poprawny montaż podpór, odłączenie gazu/prądu oraz pełne PPE w strefie ciepłej/gorącej.",
      },
      {
        title: "Współpracuj ściśle z IC",
        desc: "Informuj IC o rosnącym ryzyku (np. „za 10 minut konstrukcja dachu może stracić nośność”), pomagając mu na czas podjąć decyzję o przejściu w tryb Defensive.",
      },
    ],
    safety: {
      level: "danger",
      title: "Prawo do wstrzymania prac (Stop Work)",
      items: [
        "W sytuacji bezpośredniego zagrożenia bezpieczeństwa żadna ranga ani pośpiech nie ograniczają prawa ISO do zatrzymania niebezpiecznej czynności.",
        "Gdy ISO widzi, że zespół na dachu pracuje bez zabezpieczenia, albo stoi w gęstym dymie bez aparatu SCBA - ma obowiązek zareagować natychmiast.",
      ],
    },
    rpExample: {
      title: "Interwencja Safety Officera przy zagrożonym dachu",
      dispatch: "Pożar supermarketu - dym zaczyna pulsować z okolic szczelin dachowych.",
      radio: [
        "EMERGENCY TRAFFIC - tu Safety 18. Zauważam ciężki, ciemny, pulsujący dym oraz lekkie ugięcie w centralnej części dachu. Wstrzymuję dalszą pracę na dachu - Truck 18, natychmiast opuśćcie dach! Command, rekomenduję niezwłoczne przejście w tryb obronny.",
        "Przyjęto Safety 18! Wszystkie jednostki, tu Command - potwierdzam, przechodzimy w tryb obronny, wszyscy opuszczają obiekt i dach.",
      ],
      narrative: [
        "Decyzja podjęta na czas chroni całą rotę przed wpadnięciem w konstrukcję lekkiego dachu (truss roof).",
      ],
      rpNote:
        "Rola Safety Officera na FiveM RP świetnie sprawdza się dla starszych strażaków lub instruktorów obserwujących i podnoszących poziom bezpieczeństwa całej akcji.",
    },
    commonMistakes: [
      "Wciąganie Safety Officera do prostych zadań fizycznych (np. noszenia sprzętu).",
      "Wahanie przed przerwaniem niebezpiecznej czynności z powodu „szacunku dla stopnia”.",
      "Pomijanie kontroli PPE u policji i ratowników medycznych kręcących się w strefie ciepłej.",
    ],
    relatedIds: ["cat06-strefy-bezpieczenstwa", "cat06-accountability-par", "cat05-zgloszenie-zagrozenia", "cat05-komunikaty-alarmowe"],
    sourceIds: ["fema_nims", "nfpa_1500", "niosh_fire", "usfa"],
  },
  {
    id: "cat06-operations-section",
    categoryId: "cat-06",
    code: "6.13",
    title: "Operations Section (Sekcja operacyjna - OPS)",
    shortTitle: "Operations Section",
    badge: "Dowodzenie • Taktyka w polu",
    standardType: "real",
    tags: ["operations section", "ops", "sekcja operacyjna", "operations chief", "taktyka", "span of control", "branch"],
    summary:
      "Kiedy i jak powoływać Operations Section Chief (OSC), który przejmuje bezpośrednie dowodzenie wszystkimi siłami taktycznymi w polu, aby IC mógł skupić się na strategii, innych agencjach i całym zdarzeniu.",
    photoId: "command_post",
    basicInfo: [
      "Gdy zdarzenie rośnie (np. pracuje 5-7 i więcej zastępów, wiele Division/Group lub wiele służb), jeden dowódca (IC) nie jest w stanie jednocześnie kierować każdym wozem w ogniu, rozmawiać z policją, zamawiać zasoby w Dispatch i planować kolejnego kroku.",
      "Wtedy IC powołuje Operations Section Chief (OPS / OSC). W systemie ICS to OPS „ma ręce na taktyce” - koordynuje pracę wszystkich Division (piętra/boki), Group (Search, Vent, Medical, Water Supply), zespołów RIT oraz Staging, realizując cele ustalone przez IC w IAP.",
      "Taki podział odblokowuje IC: podczas gdy OPS nadzoruje gaszenie i ratowanie na kanale taktycznym (TAC), IC może prowadzić Unified Command z LSPD/SAHP, zarządzać mediami (PIO), logistyką i strategią ogólną.",
    ],
    purpose:
      "Utrzymanie bezpiecznej rozpiętości kierowania (Span of Control) i wyraźnego podziału pomiędzy strategią (IC) a bieżącą taktyką (Operations).",
    whenToUse: [
      "Zazwyczaj przy zdarzeniach drugiego alarmu (2nd Alarm) i większych.",
      "Kiedy IC przekracza 5-7 bezpośrednio podległych jednostek lub działają równoległe, złożone odcinki (np. pożar + duża akcja medyczna).",
    ],
    equipment: [
      { name: "Kamizelka „OPERATIONS” i własna tablica taktyczna", note: "Często pracuje obok IC w ICP lub bliżej strefy ciepłej" },
      { name: "Dedykowany kanał taktyczny (TAC)", note: "Utrzymuje kontakt z Division/Group Supervisors" },
    ],
    flowchart: {
      title: "Podział ról pomiędzy IC i Operations (OPS)",
      nodes: [
        { id: "n1", label: "Incident Commander (IC): Strategia, IAP, zasoby, inne służby", type: "start" },
        { id: "n2", label: "Operations Section Chief (OPS): Bezpośrednia taktyka w polu", type: "process", detail: "Przejmuje kanał TAC i raporty CAN." },
        { id: "n3", label: "Division / Group Supervisors (np. Div 1, Div 2, Medical, RIT)", type: "process" },
        { id: "n4", label: "Poszczególne zastępy (Engine, Truck, Medic)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Powołaj OPS na wyraźny komunikat radiowy",
        desc: "IC ogłasza: „Wszystkie jednostki na TAC 1 - Battalion 14 przejmuje rolę Operations. Wszystkie raporty taktyczne i CAN kierujecie od teraz do Operations”.",
      },
      {
        title: "Przekaż cele, nie mikrozarządzaj",
        desc: "IC mówi OPS, CO ma być osiągnięte (np. „powstrzymać pożar na 3. piętrze”), a OPS decyduje, JAK rozstawić linie i grupy.",
      },
      {
        title: "Utrzymuj ścisłą łączność IC ↔ OPS",
        desc: "Najlepiej Face-to-Face przy tym samym wozie dowodzenia lub na osobnym kanale Command, aby nie mieszać decyzji strategicznych z pracą rot.",
      },
    ],
    safety: {
      level: "info",
      title: "Jeden głos na taktyce",
      items: [
        "Po powołaniu Operations, IC nie powinien jednocześnie wydawać sprzecznych poleceń pojedynczym zastępom z pominięciem OPS (złamanie Unity of Command).",
      ],
    },
    rpExample: {
      title: "Powołanie Operations podczas dużego pożaru hotelu",
      dispatch: "2nd Alarm w Vinewood - na miejscu 6 wozów SAFD i 3 karetki.",
      radio: [
        "Wszystkie jednostki na TAC 1, tu Vinewood Command. Aby utrzymać kontrolę, powołuję Battalion 14 jako Operations Chief. Od teraz raporty CAN, pytania o zadania i zmiany w strefie budynku kierujecie bezpośrednio do Operations na TAC 1. Ja zostaję jako Command w ICP i koordynuję wsparcie z LSPD oraz szpitalami.",
      ],
      narrative: [
        "Kanał Command i kanał taktyczny są od siebie odseparowane - żadna strona się nie zagłusza i każdy wie, kto jest jego bezpośrednim przełożonym.",
      ],
      rpNote:
        "OPS jest genialnym rozwiązaniem na dużych eventach FiveM RP (np. masowy pożar lasu lub katastrofa lotnicza), gdzie jest dużo graczy SAFD.",
    },
    commonMistakes: [
      "Powołanie OPS na małym pożarze jednego auta (niepotrzebna biurokracja).",
      "Mieszanie się IC w bieżące polecenia OPS na kanale taktycznym.",
      "Brak ogłoszenia w radiu, że od teraz zastępy mają raportować do OPS zamiast do Command.",
    ],
    relatedIds: ["cat06-ics", "cat06-podzial-odpowiedzialnosci", "cat06-wieksze-zdarzenia"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa"],
  },
  {
    id: "cat06-komunikacja-operacyjna",
    categoryId: "cat-06",
    code: "6.14",
    title: "Komunikacja operacyjna w ICS (Incident Communications Plan)",
    shortTitle: "Komunikacja operacyjna",
    badge: "Dowodzenie • Architektura kanałów",
    standardType: "hybrid",
    tags: ["komunikacja operacyjna", "ics 205", "command channel", "tac", "dispatch", "interoperability", "multi-agency"],
    summary:
      "Jak organizować kanały radiowe w strukturze ICS (Dispatch vs Command vs Tactical vs Mutual Aid), aby zapewnić łączność między wszystkimi zespołami i służbami bez przeciążania jednego pasma.",
    photoId: "fire_radio",
    basicInfo: [
      "Sprawny system dowodzenia (ICS) rozpada się natychmiast, gdy zawiedzie plan łączności. W USA większe incydenty korzystają ze standaryzowanego planu ICS 205 (Incident Radio Communications Plan), który jasno przypisuje każdy kanał do konkretnej funkcji.",
      "Typowa architektura kanałów pożarniczych obejmuje: 1) Dispatch Channel - alarmowanie, wyjazdy, statusy, zamawianie posiłków i kontakt z centralą; 2) Command Channel - rozmowa na linii IC ↔ OPS ↔ Safety ↔ Staging ↔ inne służby; 3) Tactical Channels (TAC 1, TAC 2, TAC 3) - bezpośrednia praca w sektorach (np. TAC 1 dla pożaru na parterze, TAC 2 dla grupy medycznej/ratownictwa); 4) Mutual Aid / Interop Channel - wspólny kanał dla straży, policji i innych służb (wyłącznie w języku Plain Text!).",
      "W FiveM RP ze względu na uproszczenia serwerowe często dysponujemy mniejszą liczbą częstotliwości - wtedy kluczową rolą dowódcy jest świadome rozdzielanie rozmów: np. Kanał 1 = Dispatch / Ogólny, Kanał 2 = SAFD TAC 1 (działania wewnętrzne), Kanał 3 = Joint / Interop (koordynacja z LSPD/LSSD/SAHP/EMS).",
    ],
    purpose:
      "Zapewnienie drożnej, przewidywalnej i interoperacyjnej łączności na małych i wielosłużbowych zdarzeniach.",
    whenToUse: [
      "Na każdym zdarzeniu, w którym pracuje więcej niż 2 zastępy lub uczestniczą inne służby.",
      "Przy zmianie sytuacji na złożoną (np. wydzielenie osobnego kanału podczas MAYDAY).",
    ],
    equipment: [
      { name: "Radiotelefon wielokanałowy", note: "Szybki dostęp do kanałów TAC i Interop" },
      { name: "Plan łączności (ICS 205) na tablicy ICP", note: "Każdy lider zna aktualny podział kanałów" },
    ],
    flowchart: {
      title: "Podział kanałów w strukturze ICS (przykład)",
      nodes: [
        { id: "n1", label: "Kanał główny DISPATCH (alarmowanie, statusy, nowe zasoby)", type: "start" },
        { id: "n2", label: "Kanał COMMAND / INTEROP (IC, OPS, Safety, LSPD, EMS)", type: "process", detail: "Wyłącznie Plain Text (NIMS)." },
        { id: "n3", label: "TAC 1 - Główne działania gaśnicze / ratownicze", type: "process" },
        { id: "n4", label: "TAC 2 - Oddzielna grupa (np. Medical / Vent / RIT)", type: "process" },
        { id: "n5", label: "W razie MAYDAY: wydzielenie osobnego kanału dla reszty akcji", type: "warning" },
      ],
    },
    steps: [
      {
        title: "Przypisz kanały na początku akcji",
        desc: "Już przy potwierdzeniu zgłoszenia Dispatch lub IC wskazuje główny kanał taktyczny dla tego incydentu.",
      },
      {
        title: "Upewnij się, że wszyscy przeszli i słyszą",
        desc: "Gdy kierujesz zastęp na nowy kanał TAC, poproś o krótkie potwierdzenie: „Engine 18 na TAC 2, głośno i wyraźnie”.",
      },
      {
        title: "Utrzymuj stały nasłuch na kanale wyjściowym",
        desc: "IC lub kierowca przy pompie powinien mieć możliwość jednoczesnego monitorowania kanału Dispatch i TAC (scan lub dwa radia).",
      },
    ],
    table: {
      caption: "Uproszczona mapa kanałów dla SAFD Station 18 (porównanie IRL i FiveM RP)",
      headers: ["Typ kanału", "Przeznaczenie (USA / ICS 205)", "Uproszczenie FiveM RP"],
      rows: [
        ["Dispatch", "Dysponowanie, statusy, wsparcie zewnętrzne", "Kanał główny frakcji SAFD"],
        ["TAC 1", "Działania gaśnicze / ratownicze na incydencie", "Kanał taktyczny akcji (np. SAFD TAC 1)"],
        ["TAC 2", "Druga akcja lub osobna grupa (Medical/HazMat)", "Drugi kanał taktyczny na duże eventy"],
        ["Command / Interop", "Koordynacja IC ↔ LSPD ↔ LSSD ↔ EMS", "Wspólny kanał międzyfrakcyjny (Plain Text!)"],
      ],
    },
    safety: {
      level: "warning",
      title: "Interoperacyjność wymaga jasnego języka",
      items: [
        "Na kanałach międzyagencyjnych (Interop) absolutnie zakazane są lokalne kody „10-XX” czy slang wewnętrzny jednej frakcji.",
        "Po zakończeniu akcji każdy zastęp musi wrócić z kanału TAC na kanał główny Dispatch.",
      ],
    },
    rpExample: {
      title: "Wydzielenie kanału Interop ze służbami LSPD/EMS",
      dispatch: "Duży wypadek masowy na autostradzie Senora Freeway.",
      radio: [
        "Senora Command, tu Battalion 18. Z powodu dużej liczby patroli SAHP i jednostek EMS proszę o przeniesienie koordynacji dowódców na kanał wspólny Interop 1. Zastępy gaśnicze i cięcie hydrauliczne zostają na TAC 1.",
      ],
      narrative: [
        "Rozdzielenie pasma eliminuje wzajemne zagłuszanie między ratownikami wycinającymi drzwi a oficerami zamykającymi pas ruchu.",
      ],
      rpNote:
        "Jeśli Twój serwer FiveM RP nie pozwala na szybkie przełączanie częstotliwości lub ma tylko 1 radio, trzymaj się zasady krótkich transmisji i Plain Text - to najważniejszy substytut wielokanałowości.",
    },
    commonMistakes: [
      "Brak poinformowania nowego zastępu, na którym kanale działa reszta akcji.",
      "Przejście dowódcy na kanał TAC i utrata kontaktu z Dispatch.",
      "Zapominanie o przełączeniu radia z powrotem na kanał główny po zakończeniu interwencji.",
    ],
    relatedIds: ["cat05-podstawy-komunikacji", "cat06-ics", "cat06-unified-command"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
  {
    id: "cat06-wieksze-zdarzenia",
    categoryId: "cat-06",
    code: "6.15",
    title: "Organizacja większych zdarzeń (Multi-Alarm & IMT)",
    shortTitle: "Większe zdarzenia",
    badge: "Dowodzenie • Skalowanie ICS",
    standardType: "real",
    tags: ["multi-alarm", "2nd alarm", "3rd alarm", "imt", "katastrofa", "branch", "sztab", "duże zdarzenia", "long duration"],
    summary:
      "Jak płynnie skalować strukturę SAFD, gdy rutynowe zdarzenie wymyka się spod kontroli i zamienia w pożar 2./3. alarmu, katastrofę budowlaną lub wielogodzinny pożar lasu (Incident Management Team - IMT).",
    photoId: "multi_agency_scene",
    basicInfo: [
      "W systemie amerykańskim duże incydenty skaluje się za pomocą poziomów alarmów (1st Alarm, 2nd Alarm, 3rd Alarm / Greater Alarm). Każdy kolejny poziom automatycznie wysyła zdefiniowany pakiet jednostek (np. dodatkowe wozy Engine, Truck, Battalion Chief, wóz z powietrzem Air/Light, pojazdy dowodzenia, EMS Supervisor).",
      "Gdy skala akcji przekracza możliwości lokalnej stacji i trwa wiele godzin lub dni (np. ogromny pożar w górach Chiliad / Paleto Forest), powołuje się Incident Management Team (IMT) - wyspecjalizowany sztab zarządzania, który obsadza wszystkie sekcje ICS (Command, Operations, Planning, Logistics, Finance/Admin) oraz prowadzi cykliczne odprawy dla zmian (Operational Periods).",
      "Na tak dużych akcjach struktura geograficzna może zostać pogłębiona: pomiędzy Operations Section a Division/Group pojawiają się gałęzie (Branches, np. „Fire Branch”, „Medical Branch”, „Law Enforcement Branch”), aby w żadnym miejscu nie złamać zasady Span of Control (3-7).",
    ],
    purpose:
      "Zapewnienie, że wzrost skali zdarzenia nie doprowadzi do załamania dowodzenia, chaosu logistycznego ani braku kontroli nad dziesiątkami ratowników.",
    whenToUse: [
      "Przy pożarach rozprzestrzeniających się na wiele budynków lub duże powierzchnie leśne.",
      "Przy wypadkach masowych (MCI - Mass Casualty Incident), katastrofach kolejowych/lotniczych i poważnych zdarzeniach HazMat.",
      "Podczas dużych eventów serwerowych FiveM RP angażujących wszystkie frakcje publiczne.",
    ],
    equipment: [
      { name: "Mobilne centrum dowodzenia (Mobile Command Unit / MCU)", note: "Zaawansowana łączność, mapy, sala narad" },
      { name: "Pełny zestaw tablic ICS i formularzy (201-214)", note: "Dokumentacja na potrzeby zmian i analizy powypadkowej" },
      { name: "Pojazd wsparcia logistycznego (Air/Light, Rehab, Fuel Tender)", note: "Samowystarczalność w polu" },
    ],
    flowchart: {
      title: "Eskalacja struktury od 1st Alarm do IMT",
      nodes: [
        { id: "n1", label: "1st Alarm (lokalne jednostki - IC + ewent. Division/Group)", type: "start" },
        { id: "n2", label: "2nd Alarm (eskalacja: Operations + Safety + Staging Level 2 + Rehab)", type: "process" },
        { id: "n3", label: "3rd+ Alarm (Branches, pełny sztab Planning/Logistics, Unified Command)", type: "process" },
        { id: "n4", label: "Zdarzenie wielodniowe → powołanie IMT i Operational Periods (12h)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Eskaluj wcześnie (Order Early)",
        desc: "Jeśli już w 5. minucie widzisz, że ogień przekracza możliwości dwóch wozów - natychmiast podnieś alarm (2nd Alarm), zanim braknie wody i ludzi.",
      },
      {
        title: "Obsadzaj kluczowe stanowiska sztabowe w kolejności",
        desc: "Po IC najpierw: Operations + Safety Officer + Staging Manager. Kolejnym krokiem są Logistics (woda/powietrze/Rehab), PIO (komunikacja medialna) i Planning.",
      },
      {
        title: "Zadbaj o oddelegowanie rzecznika (PIO) i punktu dla mediów",
        desc: "Przy dużym zdarzeniu media i tłum natychmiast pojawią się na miejscu - wyznaczony Public Information Officer (PIO) chroni IC przed wywiadami i dezinformacją.",
      },
    ],
    table: {
      caption: "Przykładowa skala alarmów SAFD (uproszczenie wzorowane na USA / LAFD)",
      headers: ["Poziom", "Typowe zdarzenie", "Kluczowe elementy ICS"],
      rows: [
        ["1st Alarm (Standard)", "Mały pożar domu / warsztatu / wypadek 2 aut", "IC (First Officer lub Battalion), ewent. Safety"],
        ["2nd Alarm (Większy)", "Płonący blok, duża hala, pożar w WUI", "IC + OPS + Safety + Staging Lv.2 + Rehab"],
        ["3rd+ Alarm / Greater", "Pożar wielu budynków, katastrofa, duży las", "Unified Command + Branches + Logistics + Planning + PIO"],
      ],
    },
    safety: {
      level: "warning",
      title: "Nie trać kontroli przy napływie nowych wozów",
      items: [
        "Najgroźniejszy moment dużego zdarzenia to gwałtowny napływ jednostek wzajemnej pomocy (Mutual Aid), które nie meldują się w Staging - prowadzi to do całkowitej utraty Accountability.",
        "Na akcjach trwających powyżej 2-3 godzin bezwzględnie uruchom pełną logistykę: jedzenie, wodę, toalety i rotację kadr.",
      ],
    },
    rpExample: {
      title: "Organizacja 3. alarmu w Paleto Forest",
      dispatch: "Duży pożar lasu zagraża zabudowaniom przy Paleto Bay (WUI).",
      radio: [
        "Dispatch, tu Paleto Command - podnosimy do 3rd Alarm i wnioskujemy o Unified Command z SASPR oraz LSSD. Powołuję Branch Pożarowy (Operations - Battalion 18) i Branch Ewakuacji/Ruchu (LSSD/SASPR). Strefa Staging Level 2 na dużym parkingu przy tartaku. Wszystkie nowo przybyłe jednostki zgłaszają się do Check-In.",
      ],
      narrative: [
        "Zamiast chaosu i dwudziestu pojazdów w lesie powstaje czytelny system gałęzi dowodzenia z bezpieczną ewakuacją mieszkańców.",
      ],
      rpNote:
        "Tego typu schemat jest świetną bazą dla dużych eventów międzyfrakcyjnych na FiveM RP - każda służba ma wyraźne zadanie i nie wchodzi w drogę innym.",
    },
    commonMistakes: [
      "Próba zarządzania 3-alarmowym pożarem przez jedną osobę bez Operations i Staging.",
      "Pomijanie roli PIO i wpuszczanie reporterów pod same wozy gaśnicze.",
      "Brak zaplanowanej logistyki i zmiany załóg na długotrwałym evencie.",
    ],
    relatedIds: ["cat06-ics", "cat06-operations-section", "cat06-unified-command", "cat06-staging-area"],
    sourceIds: ["fema_nims", "fema_ics_forms", "calfire", "lafd", "safd_rp"],
  },
  {
    id: "cat06-unified-command",
    categoryId: "cat-06",
    code: "6.16",
    title: "Współpraca wielu jednostek (Unified Command)",
    shortTitle: "Unified Command",
    badge: "Dowodzenie • Multi-Agency (NIMS)",
    standardType: "real",
    tags: ["unified command", "uc", "multi-agency", "współpraca", "lspd", "lssd", "sahp", "saspr", "ems", "joint icp"],
    summary:
      "Model wspólnego dowodzenia (Unified Command - UC), w którym dowódcy różnych służb (SAFD, LSPD, LSSD, SAHP, SASPR, EMS) stoją w jednym stanowisku dowodzenia (ICP), wspólnie ustalają cele i wydają rozkazy wyłącznie własnym ludziom bez utraty niezależności.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Unified Command (UC) stosuje się zawsze wtedy, gdy zdarzenie obejmuje jurysdykcję lub kompetencje prawne więcej niż jednej agencji (np. wypadek drogowy na autostradzie: SAFD ratuje życie, SAHP prowadzi śledztwo i kontroluje ruch, EMS transportuje; lub duży pożar budynku z podejrzeniem podpalenia: SAFD + LSPD).",
      "Największą zaletą Unified Command jest to, że żadna służba nie „rządzi” drugą i nie traci swoich uprawnień prawnych. Dowódcy stoją ramię w ramię w jednym wspólnym ICP (Joint Incident Command Post), wspólnie tworzą JEDEN plan działań (IAP), wspólnie uzgadniają priorytety i przekazują jeden spójny przekaz do mediów (Joint Information Center / JIC).",
      "W ramach UC nadal obowiązuje zasada Unity of Command: dowódca SAFD wydaje rozkazy swoim strażakom (często przez wspólnego Operations Chief), dowódca LSPD swoim policjantom itd. Dzięki temu eliminuje się spory kompetencyjne („ja tu jestem ważniejszy!”).",
    ],
    purpose:
      "Bezkolizyjne, partnerskie połączenie kompetencji straży pożarnej, policji, straży leśnej i EMS pod jednym wspólnym planem działań i bez zbędnej rywalizacji między służbami.",
    whenToUse: [
      "Na zdarzeniach z udziałem co najmniej dwóch różnych służb o równie istotnej roli (SAFD + LSPD / LSSD / SAHP / SASPR / EMS / agencje federalne).",
      "Przy incydentach z ofiarami masowymi (MCI), zagrożeniu aktywnym sprawcą (Active Shooter / Rescue Task Force), pożarach lasów (WUI) i wypadkach HazMat.",
    ],
    equipment: [
      { name: "Wspólne stanowisko dowodzenia (Joint ICP)", note: "Jeden namiot, wóz dowodzenia lub wydzielone miejsce" },
      { name: "Kanał łączności Interop (Plain Text)", note: "Wspólny dla dowódców wszystkich agencji" },
      { name: "Wspólna tablica celów IAP", note: "Jedna lista priorytetów widoczna dla wszystkich" },
    ],
    flowchart: {
      title: "Struktura Unified Command (UC)",
      nodes: [
        { id: "n1", label: "Unified Command (ICP): SAFD IC + LSPD/LSSD/SAHP IC + EMS Lead", type: "start" },
        { id: "n2", label: "Wspólne ustalenie celów (jeden IAP) i stref bezpieczeństwa", type: "process" },
        { id: "n3", label: "Wspólne funkcje: Safety, PIO (jeden przekaz), Liaison", type: "process" },
        { id: "n4", label: "Skoordynowana realizacja przez sekcje (każda służba wykonuje swoje role)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Zidentyfikuj wszystkie kluczowe agencje i zaproś ich dowódców do ICP",
        desc: "Na miejscu zdarzenia szybko ustal: „Kto jest dowódcą LSPD/SAHP na scenie? Proszę o podejście do mojego wozu dowodzenia w celu otwarcia Unified Command”.",
      },
      {
        title: "Uzgodnij priorytety i strefy",
        desc: "Wspólnie wyznaczcie granicę strefy zimnej/gorącej, trasy wyjazdu karetek, blokady dróg oraz kolejność zabezpieczenia dowodów (po zakończeniu ratowania życia!).",
      },
      {
        title: "Mów jednym językiem (Plain Text)",
        desc: "Na spotkaniach UC oraz kanale wspólnym bezwzględnie stosuj język wolny od resortowego żargonu i niejednoznacznych kodów „10-XX”.",
      },
      {
        title: "Uzgodnij jednolity komunikat zewnętrzny (JIC / PIO)",
        desc: "Policja i straż nie powinny podawać mediom sprzecznej liczby poszkodowanych ani różnych przyczyn zdarzenia.",
      },
    ],
    table: {
      caption: "Typowy podział odpowiedzialności w Unified Command (San Andreas / FiveM RP)",
      headers: ["Służba", "Główna odpowiedzialność", "Współpraca z SAFD"],
      rows: [
        ["SAFD (Station 18)", "Gaszenie, ratownictwo techniczne/wysokościowe, HazMat, EMS na miejscu", "Prowadzi działania w strefie gorącej i ciepłej"],
        ["LSPD / LSSD", "Bezpieczeństwo publiczne, tłum, obwód policyjny, ewakuacja, dochodzenie", "Zamyka Cold Zone i chroni strażaków przed zagrożeniem"],
        ["SAHP", "Autostrady i drogi szybkiego ruchu, ruch kołowy, wypadki komunikacyjne", "Organizuje objazdy i eskorty karetek"],
        ["SASPR", "Parki, rezerwaty, tereny leśne i dzikie (Wildland)", "Wsparcie terenowe, ewakuacja szlaków i przewodnictwo"],
        ["EMS / Szpitale", "Zaawansowane czynności medyczne (ALS), transport i dystrybucja do szpitali", "Koordynacja Triage i strefy załadunku (Loading Zone)"],
      ],
    },
    safety: {
      level: "info",
      title: "Kiedy przekazuje się pierwszeństwo dowodzenia?",
      items: [
        "W przypadku zagrożenia kryminalnego (np. strzelanina, ładunek wybuchowy) strefę gorącą kontroluje policja (SWAT/LSPD), a SAFD czeka lub działa w bezpiecznie wyznaczonej strefie (Warm/Cold Zone).",
        "Po zakończeniu akcji ratowniczej i ugaszeniu pożaru miejsce zdarzenia z podejrzeniem przestępstwa (podpalenie, śmiertelny wypadek) formalnie przejmuje policja / śledczy.",
      ],
    },
    rpExample: {
      title: "Utworzenie Unified Command (SAFD + LSPD + SAHP)",
      dispatch: "Karambol ciężarówki z cysterną paliwową na zjeździe z autostrady w Paleto.",
      radio: [
        "Dispatch oraz wszystkie agencje na kanale Interop 1, tu Battalion 18 (SAFD). Ze względu na udział wielu służb otwieramy Unified Command w rejonie wozu Battalion 18 (strefa zimna, 150 m pod wiatr). Dowódcy SAHP i LSSD, proszę o podejście na wspólny briefing - ustalimy jeden plan zamknięcia autostrady, strefy HazMat i ewakuacji.",
      ],
      narrative: [
        "Po 2 minutach w jednym punkcie stoją dowódcy wszystkich trzech frakcji: SAFD koncentruje się na wycieku i zagrożeniu pożarowym, SAHP kieruje objazdem, a LSSD zabezpiecza pobliskie osiedle.",
      ],
      rpNote:
        "Unified Command to jeden z najlepszych elementów FiveM RP - pozwala uniknąć toksycznych kłótni „kto ma ważniejszą frakcję” i zamienia akcję w prawdziwą współpracę.",
    },
    commonMistakes: [
      "Próba wydawania bezpośrednich rozkazów przez strażaka policjantowi (lub odwrotnie) ponad głową jego dowódcy.",
      "Tworzenie dwóch oddzielnych stanowisk dowodzenia (SAFD na jednym końcu ulicy, LSPD na drugim) bez wzajemnej rozmowy.",
      "Używanie skrótów i kodów numerycznych zrozumiałych tylko w jednej frakcji.",
      "Przekazywanie mediom sprzecznych danych bez uzgodnienia w UC.",
    ],
    relatedIds: ["cat06-ics", "cat06-komunikacja-operacyjna", "cat06-wieksze-zdarzenia", "cat05-podstawy-komunikacji"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
];
