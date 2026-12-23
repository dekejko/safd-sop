export const CAT16_ARTICLES = [
  {
    id: "cat16-recruit-academy",
    categoryId: "cat-16",
    code: "16.1",
    title: "Akademia SAFD (Station 18 Recruit Academy)",
    shortTitle: "Akademia SAFD",
    badge: "Szkolenie • Program RP / NFPA 1001",
    standardType: "hybrid",
    tags: [
      "akademia",
      "recruit academy",
      "rekrut",
      "probationary",
      "probie",
      "szkolenie",
      "SAFD",
      "Station 18",
    ],
    summary:
      "Ramowy opis programu Akademii Rekrutów SAFD Station 18, wzorowanego na amerykańskim standardzie szkolenia podstawowego NFPA 1001 i zaadaptowanego pod praktyczną rozgrywkę FiveM RP. Przedstawia strukturę modułów, wymagania wobec rekrutów (Probationary Firefighter) oraz ścieżkę przejścia do służby liniowej.",
    photoId: "fire_academy_training",
    basicInfo: [
      "W amerykańskiej straży pożarnej kandydat przechodzi przez wymagającą Akademię (Recruit Academy) opartą na normie NFPA 1001 (Standard for Fire Fighter Professional Qualifications), a po jej ukończeniu odbywa okres próbny jako Probationary Firefighter („Probie”) pod nadzorem starszych strażaków.",
      "Na potrzeby FiveM RP Akademia Station 18 została podzielona na praktyczne, zwarte bloki: od kultury organizacyjnej i BHP, przez wyposażenie i łączność, aż po podstawy pożarnictwa, ratownictwa technicznego, medycznego i egzamin praktyczny. Celem nie jest „sztywna szkoła na pamięć”, tylko przygotowanie gracza do bezpiecznego, klimatycznego i spójnego RP.",
      "Każdy uczestnik otrzymuje opiekuna (Field Training Officer — FTO / Instruktor) oraz jasną kartę postępów z kryteriami zaliczenia. Zaliczenie Akademii otwiera drogę do samodzielnych wyjazdów w składzie Engine, Truck i Ambulance oraz późniejszych specjalizacji (Technical Rescue, HazMat, Wildland).",
    ],
    purpose:
      "Zapewnienie jednolitego, wysokiego poziomu wyszkolenia wszystkich nowych członków SAFD Station 18 oraz wykształcenie bezpiecznych nawyków taktycznych i komunikacyjnych już od pierwszego dnia służby.",
    whenToUse: [
      "Przy przyjęciu nowego rekruta (Candidate / Recruit) do jednostki SAFD Station 18.",
      "Podczas cyklicznego odświeżania podstawowych umiejętności (Refresher Training).",
      "Jako oficjalny plan zajęć dla kadry instruktorskiej i FTO.",
    ],
    equipment: [
      { name: "Dziennik postępów rekruta / Checklista instruktorska (16.14)" },
      { name: "Zestaw ćwiczebny PPE, aparat SCBA oraz radiostacja treningowa" },
      { name: "Plac ćwiczeń / remiza Station 18 jako środowisko szkoleniowe" },
    ],
    table: {
      caption: "Struktura modułowa Akademii SAFD Station 18 (model FiveM RP)",
      headers: ["Blok", "Tematyka główna", "Forma zajęć", "Weryfikacja"],
      rows: [
        ["Moduł 1", "Struktura SAFD, etyka, zasady RP i BHP (16.2, 16.10)", "Wykład + dyskusja", "Pytania kontrolne"],
        ["Moduł 2", "Wyposażenie osobiste PPE/SCBA i inspekcja (16.3)", "Pokaz + ćwiczenie praktyczne", "Czas założenia + check"],
        ["Moduł 3", "Łączność radiowa, Plain Text, CAN i MAYDAY (16.4)", "Symulacje radiowe", "Próbny meldunek"],
        ["Moduł 4", "Organizacja działań, ICS i dowodzenie (16.5, 16.9)", "Tablica + scena na placu", "Briefing Size-Up"],
        ["Moduł 5", "Pożarnictwo, węże, hydranty i wypadki (16.6, 16.7)", "Poligon / scenki RP", "Ocena instruktora"],
        ["Moduł 6", "Podstawy EMS, ABCDE, RKO/AED (16.8)", "Warsztat medyczny", "Egzamin praktyczny"],
        ["Finał", "Test teoretyczny + egzamin praktyczny + ocena (16.11–16.15)", "Scenariusz kompleksowy", "Decyzja Pass / Retest"],
      ],
    },
    flowchart: {
      title: "Ścieżka rekruta w Akademii Station 18",
      nodes: [
        { id: "n1", label: "Przyjęcie do rekrutacji (Rozmowa / OOC & IC)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Szkolenie podstawowe i moduły 1–6 (teoria + praktyka RP)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Egzamin teoretyczny (16.11) + Egzamin praktyczny (16.12)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy kandydat spełnił wszystkie kryteria bezpieczeństwa i RP?", type: "decision", yesTo: "n6", noTo: "n5" },
        { id: "n5", label: "Dodatkowe zajęcia wyrównawcze (Remediation) z FTO + poprawka", type: "warning", yesTo: "n3" },
        { id: "n6", label: "Awans na Probationary Firefighter (okres próbny pod nadzorem)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Orientacja i zasady gry",
        desc: "Omów misję Station 18, podział standardów realnych (NFPA/FEMA) od uproszczeń RP, zasady kultury komunikacji i bezpieczny sposób zadawania pytań OOC.",
      },
      {
        title: "2. Nauka przez działanie (Hands-On)",
        desc: "Minimalizuj czytanie długich definicji. Po 10 minutach teorii od razu przechodźcie do konkretnej scenki praktycznej z radiem, wozem lub symulacją pożaru.",
      },
      {
        title: "3. Indywidualna informacja zwrotna (Feedback)",
        desc: "Po każdym bloku instruktor wskazuje 2 mocne strony rekruta oraz 1–2 konkretne rzeczy do poprawy przed egzaminem.",
      },
      {
        title: "4. Okres próbny (Probationary Phase)",
        desc: "Po zdaniu egzaminu nowy strażak jeździ na akcje pod opieką starszych członków załogi — uczy się realnej pracy zespołowej w zmiennych warunkach.",
      },
    ],
    safety: {
      level: "info",
      title: "Zasady kultury szkoleniowej w Akademii",
      items: [
        "W czasie szkolenia nie ma „głupich pytań” — lepiej zapytać w remizie niż zgadywać przy pożarze.",
        "FTO uczy i koryguje z szacunkiem; poniżanie rekrutów („toksyczne musztry”) jest niezgodne z etosem Station 18.",
        "Słowo „SAFETY STOP / PAUSE RP” przerywa ćwiczenie natychmiast, jeśli wystąpi niejasność lub błąd techniczny.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pierwszy dzień rekruta w Station 18",
      dispatch: "„Training Channel — brak aktywnych wyjazdów alarmowych. Rozpoczynamy dzień 1. Akademii.”",
      radio: [
        "Instructor (FTO): „Probie Kowalski, zgłoś się na placu przed garażem 2 w umundurowaniu codziennym (Station Wear). Zaczynamy od sprawdzenia wozu Engine 18 i zapoznania z radiostacją.”",
      ],
      narrative: [
        "Rekrut oprowadzany jest po remizie, poznaje podział zadań na wozach i przeprowadza swój pierwszy bezpieczny przegląd sprzętu (/me i /do).",
        "Na końcu dnia odbywa krótką symulację meldunku radiowego bez stresu prawdziwej akcji.",
      ],
      rpNote:
        "Świetna atmosfera na starcie zatrzymuje graczy w frakcji na długo. Dobra Akademia buduje zaufanie między instruktorem a rekrutem.",
    },
    commonMistakes: [
      "Przeprowadzanie 3-godzinnego wykładu głosowego bez żadnej praktycznej scenki RP.",
      "Wypuszczanie nieprzeszkolonych rekrutów na samodzielne wyjazdy i dowodzenie akcją.",
      "Brak jednolitej checklisty — każdy instruktor uczy zupełnie innych nawyków.",
    ],
    relatedIds: ["cat16-basic-training", "cat16-practical-exams", "cat16-candidate-evaluation"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "usfa", "safd_rp"],
  },
  {
    id: "cat16-basic-training",
    categoryId: "cat-16",
    code: "16.2",
    title: "Szkolenie podstawowe (Basic Recruit Orientation)",
    shortTitle: "Szkolenie podstawowe",
    badge: "Szkolenie • Fundamenty",
    standardType: "hybrid",
    tags: [
      "szkolenie podstawowe",
      "orientation",
      "dyscyplina",
      "łańcuch dowodzenia",
      "check wozu",
      "apparatus check",
      "remiza",
    ],
    summary:
      "Pierwszy blok szkolenia obejmujący codzienne obowiązki strażaka na zmianie w Station 18: znajomość łańcucha dowodzenia, poranną kontrolę wozów (Apparatus Check), zasady zachowania na alarmie i podstawy kultury RP w jednostce pożarniczej.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Zanim rekrut wejdzie do pożaru lub dotknie nożyc hydraulicznych, musi rozumieć podstawy funkcjonowania remizy: kto wydaje rozkazy (Chain of Command), gdzie znajduje się sprzęt na wozach oraz jak wygląda rutynowy dzień służby (odprawa zmiany, przegląd pojazdów, utrzymanie gotowości).",
      "W amerykańskiej kulturze pożarniczej ogromną rolę odgrywa znajomość układu schowków (Compartment Check). W ciemności i dymie strażak nie może szukać narzędzia — musi wiedzieć dokładnie, w której skrytce wozu Engine 18 leży topór Halligan, detektor gazu czy torba medyczna.",
      "W FiveM RP blok podstawowy uczy również poprawnego rozdziału komunikacji IC (w grze) od OOC, używania komend narracyjnych /me i /do oraz spokojnego, zdecydowanego reagowania po usłyszeniu dzwonka alarmowego (Tones).",
    ],
    purpose:
      "Przygotowanie rekruta do płynnego funkcjonowania w strukturze zmiany oraz nauczenie go codziennych nawyków utrzymania gotowości bojowej.",
    whenToUse: [
      "W pierwszym dniu Akademii SAFD dla każdego nowego członka.",
      "Przy powrocie do frakcji po długiej przerwie (onboarding).",
    ],
    equipment: [
      { name: "Formularz dziennego przeglądu wozu (Daily Truck Check)" },
      { name: "Wóz bojowy Engine 18 (do nauki rozkładu schowków)" },
      { name: "Schemat stopni i łańcucha dowodzenia SAFD Station 18" },
    ],
    flowchart: {
      title: "Przebieg rutynowego początku zmiany (Shift Start)",
      nodes: [
        { id: "n1", label: "Stawienie się na służbie i założenie Station Wear", type: "start", yesTo: "n2" },
        { id: "n2", label: "Odprawa zmiany (Roll Call / Briefing) — przydział wozów i ról", type: "process", yesTo: "n3" },
        { id: "n3", label: "Poranny przegląd sprzętu i pojazdów (Apparatus & PPE Check)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy wykryto usterkę lub brakujący sprzęt?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Zgłoś natychmiast do Officer / Captain — uzupełnij lub oznacz wóz", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Zgłoszenie gotowości do Dispatch — oczekiwanie na alarm lub ćwiczenia", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Łańcuch dowodzenia i stopnie",
        desc: "Rekrut poznaje hierarchię: od Probationary Firefighter i Firefighter, przez Engineer (Driver/Operator) i Lieutenant/Captain, po Battalion Chief i Command Staff. Wie, kto kieruje jego działaniami na zmianie.",
      },
      {
        title: "2. Codzienny przegląd wozu (Apparatus Check)",
        desc: "Sprawdzenie poziomu wody/paliwa, świateł ostrzegawczych, syren, pomp, stanu węży, narzędzi ręcznych oraz butli SCBA (ciśnienie, szczelność, alarm PASS).",
      },
      {
        title: "3. Reakcja na alarm (Turnout Time)",
        desc: "Ćwiczenie sprawnego i spokojnego dojścia do wozu (bez biegania po mokrej posadzce i potrącania innych), założenia spodni i butów bojowych oraz zajęcia wyznaczonego fotela z zapiętym pasem.",
      },
      {
        title: "4. Zasady RP w remizie i na wyjeździe",
        desc: "Krótkie przypomnienie: realistyczne opisy /me i /do, brak bezpodstawnego używania syren bez wyjazdu alarmowego, szacunek dla innych służb i graczy cywilnych.",
      },
    ],
    safety: {
      level: "info",
      title: "Bezpieczeństwo w samej remizie",
      items: [
        "W garażu nie biegamy bezmyślnie (ryzyko poślizgnięcia na mokrej posadzce lub uderzenia o otwarty schowek).",
        "W wozie jedziemy wyłącznie na fotelach z zapiętym pasem — nie stoimy ani nie „ubieramy butów w ruchu” bez zabezpieczenia.",
        "Przy cofaniu wozu w remizie ZAWSZE wyznaczamy osobę naprowadzającą z tyłu (Backer / Spotter).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Przegląd wozu i rola Backera przy cofaniu",
      dispatch: "„Poranna służba w Station 18, brak aktywnych alarmów.”",
      radio: [
        "Recruit: „Captain, Engine 18 sprawdzony: woda i paliwo pełne, światła i syrena sprawne, wszystkie 4 butle SCBA nabite powyżej 4000 PSI, brak ubytków w torbie medycznej.”",
      ],
      narrative: [
        "Kiedy załoga wraca z wyjazdu, rekrut wysiada w kamizelce i staje w widocznym miejscu lusterka kierowcy jako Backer, dając wyraźne znaki do bezpiecznego wjazdu w bramę.",
      ],
      rpNote:
        "Te drobne rytuały (sprawdzenie butli, Backer przy cofaniu, zapięcie pasa) odróżniają doświadczoną jednostkę RP od przypadkowej grupy graczy.",
    },
    commonMistakes: [
      "Brak znajomości rozkładu schowków wozu („gdzie jest Halligan?” podczas pożaru).",
      "Cofanie ciężkiego wozu bez obserwatora z tyłu (Backer).",
      "Włączanie syren i świateł dla zabawy na patrolu po mieście.",
    ],
    relatedIds: ["cat16-recruit-academy", "cat16-ppe-training", "cat16-instructor-checklists"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "usfa", "safd_rp"],
  },
  {
    id: "cat16-ppe-training",
    categoryId: "cat-16",
    code: "16.3",
    title: "Wyposażenie osobiste — szkolenie praktyczne (PPE & SCBA)",
    shortTitle: "Wyposażenie (PPE/SCBA)",
    badge: "Szkolenie • NFPA 1971 / SCBA",
    standardType: "hybrid",
    tags: [
      "PPE",
      "SCBA",
      "PASS",
      "turnout gear",
      "zakładanie",
      "budynek",
      "wymiana butli",
      "inspekcja",
      "bunkierki",
    ],
    summary:
      "Praktyczny trening poprawnego zakładania, sprawdzania i konserwacji ubrania bojowego (Turnout Gear) oraz aparatu ochrony dróg oddechowych (SCBA) wraz z urządzeniem alarmowym PASS. Uczy bezwzględnego unikania luk w ochronie termicznej (np. goła szyja lub nadgarstki) oraz procedury wymiany butli.",
    photoId: "scba_pack",
    basicInfo: [
      "Ubranie bojowe (Turnout Gear wg NFPA 1971 / 1970) i aparat powietrzny (SCBA) stanowią jedyną barierę między ciałem strażaka a temperaturą rzędu kilkuset stopni oraz toksycznymi gazami pożarowymi (CO, HCN).",
      "W amerykańskich akademiach rekrut uczy się dokładnej kolejności zakładania: spodnie z butami → kominiarka ognioodporna (Nomex Hood) na szyję → kurtka i zamknięcie kołnierza → uprząż i noszak SCBA → maska i test szczelności → kaptur na krawędź maski → hełm i pasek podbródkowy → rękawice. Każda luka na skórze to ryzyko oparzenia w ułamku sekundy.",
      "W FiveM RP nawet przy uproszczeniu skryptowym zakładania stroju gracz musi odegrać świadome kontrole bezpieczeństwa: sprawdzenie ciśnienia butli, włączenie alarmu bezruchu PASS oraz unikanie siedzenia w zadymionym wnętrzu bez SCBA.",
    ],
    purpose:
      "Wykształcenie odruchowego, bezbłędnego zakładania i sprawdzania PPE/SCBA oraz zasad higieny po pożarze (zapobieganie nowotworom zawodowym / Decon).",
    whenToUse: [
      "Obowiązkowe ćwiczenie dla każdego rekruta przed pierwszym wyjazdem do pożaru.",
      "Okresowe testy szybkości i dokładności (Donning Drills).",
    ],
    equipment: [
      { name: "Pełny komplet Turnout Gear (kurtka, spodnie, buty, hełm, kominiarka, rękawice)" },
      { name: "Aparat powietrzny SCBA z maską i zaworem płucnym + aktywny PASS" },
      { name: "Chusteczki dekontaminacyjne (Wipes) do czyszczenia szyi i dłoni po pożarze" },
    ],
    flowchart: {
      title: "Sekwencja sprawdzenia PPE / SCBA przed wejściem",
      nodes: [
        { id: "n1", label: "Założenie spodni, butów, kominiarki i kurtki (sprawdź zapięcia rzep/zamek)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Założenie SCBA, sprawdzenie manometru (butla pełna) i aktywacja alarmu PASS", type: "process", yesTo: "n3" },
        { id: "n3", label: "Założenie maski, test szczelności (zakryj wlot, weź wdech) i naciągnięcie kominiarki", type: "process", yesTo: "n4" },
        { id: "n4", label: "Partner Check (Buddy Check): czy są widoczne jakiekolwiek odsłonięte fragmenty skóry?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Natychmiast popraw kominiarkę, kołnierz, rękawice i pasek hełmu", type: "warning", yesTo: "n4" },
        { id: "n6", label: "Załóż hełm, pasek podbródkowy i rękawice — gotowy do wejścia (2-In / 2-Out)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Inspekcja przed założeniem",
        desc: "Sprawdź wizualnie, czy strój nie ma rozdarć, wypalonych dziur, niesprawnych zamków lub ciężkiego zabrudzenia substancjami łatwopalnymi (smar, benzyna).",
      },
      {
        title: "2. Test SCBA i PASS (Donning & Air Check)",
        desc: "Otwórz zawór butli do końca, nasłuchuj krótkiego alarmu rozruchowego PASS oraz dźwięku gwizdka niskiego ciśnienia (Low-Air Alarm). Po założeniu maski sprawdź jej szczelność.",
      },
      {
        title: "3. Wzajemna kontrola (Buddy Check)",
        desc: "Zawsze druga osoba z roty obchodzi Cię dookoła i ręką poprawia kaptur pod kołnierzem, paski SCBA oraz zapięcia kurtki.",
      },
      {
        title: "4. Wstępna dekontaminacja po wyjściu (Gross Decon)",
        desc: "Po ciężkim pożarze zmyj sadzę ze stroju wodą na zewnątrz, wytrzyj twarz i szyję chusteczkami oraz nie wnoś brudnego Turnout Gear do kabiny wozu ani jadalni remizy (profilaktyka chorób nowotworowych).",
      },
    ],
    safety: {
      level: "danger",
      title: "Krytyczne błędy ochrony osobistej",
      items: [
        "NIGDY nie zdejmuj maski SCBA podczas dogaszania (Overhaul) bez wcześniejszego pomiaru detektorem CO/HCN — właśnie wtedy pochłania się najwięcej toksyn.",
        "Nie wchodź w zadymioną strefę z mokrym, nieosuszonym paskiem lub odsłoniętym uchem/szyją (błyskawiczne oparzenie parą wodną).",
        "Zawsze zostawiaj rezerwę powietrza na powrót — alarm niskiego ciśnienia (zwykle ok. 33% butli) to sygnał do wyjścia, a nie do „kończenia ostatniego pokoju”!",
      ],
    },
    rpExample: {
      title: "FiveM RP — Test zakładania SCBA i Buddy Check przed ćwiczeniem w dymie",
      dispatch: "„Ćwiczenie placowe Station 18 — czas gotowości roty przed wejściem do komory dymowej.”",
      radio: [
        "Instructor: „Rota 1, wykonajcie Buddy Check przed drzwiami. Co sprawdzasz, Kowalski?”",
        "Recruit: „Manometr pełny, PASS aktywny, kominiarka przykrywa całą szyję i uszy, brak gołej skóry przy nadgarstkach, pasek hełmu zapięty. Gotowi do wejścia.”",
      ],
      narrative: [
        "Instruktor symbolicznie wskazuje „nieszczelność” przy kołnierzu (/do), zmuszając drugiego rekruta do dokładnej, dotykowej kontroli.",
        "Po zakończeniu ćwiczenia rekruci symulują przetarcie szyi chusteczkami i odłożenie brudnego sprzętu poza strefę czystą.",
      ],
      rpNote:
        "Odgrywanie Buddy Check i pilnowanie poziomu powietrza (/do „alarm niskiego ciśnienia SCBA!”) to jeden z najbardziej wciągających elementów RP pożarniczego.",
    },
    commonMistakes: [
      "Brak naciągnięcia kominiarki na krawędź maski i pozostawienie odsłoniętej szyi.",
      "Zapominanie o odkręceniu zaworu butli lub sprawdzeniu alarmu bezruchu PASS.",
      "Zdejmowanie maski SCBA w gęstym dymie albo podczas rozmowy radiowej w środku pożaru.",
    ],
    relatedIds: ["cat16-basic-training", "cat16-safety-training", "cat16-firefighting-basics"],
    sourceIds: ["nfpa_1971", "nfpa_1001", "osha_fire", "niosh_fire", "safd_rp"],
  },
  {
    id: "cat16-comms-training",
    categoryId: "cat-16",
    code: "16.4",
    title: "Łączność — ćwiczenia radiowe (Radio & MAYDAY Drills)",
    shortTitle: "Łączność",
    badge: "Szkolenie • NIMS / Plain Text",
    standardType: "hybrid",
    tags: [
      "łączność",
      "radio",
      "plain text",
      "CAN",
      "MAYDAY",
      "LUNAR",
      "emergency traffic",
      "echo",
      "drills",
    ],
    summary:
      "Praktyczny trening dyscypliny radiowej dla rekrutów Station 18: zasada Plain Text (bez zbędnych 10-kodów), poprawne używanie znaku wywoławczego, zwięzłe raporty CAN, powtarzanie rozkazów krytycznych (Echo) oraz odgrywanie alarmu MAYDAY z meldunkiem LUNAR.",
    photoId: "fire_radio",
    basicInfo: [
      "Radio jest linią życia strażaka. Najczęstszy błąd nowych graczy w FiveM RP to zbyt długie, nerwowe monologi radiowe, ucinanie pierwszych wyrazów (brak pauzy po naciśnięciu PTT) lub używanie sprzecznych 10-kodów, których nie rozumie druga służba.",
      "Zasada trzech „C” w łączności: Clear (jasno i wyraźnie), Concise (krótko i na temat), Controlled (bez krzyku i paniki). Przed wciśnięciem PTT w głowie układamy całe zdanie: „KOGO wzywam — KTO mówi — CO chcę przekazać”.",
      "Kluczowym ćwiczeniem w Akademii jest symulacja MAYDAY (zagrożony, zagubiony lub uwięziony strażak). Rekrut uczy się trzykrotnego wywołania „MAYDAY, MAYDAY, MAYDAY!”, natychmiastowej ciszy wszystkich pozostałych oraz przekazania danych LUNAR (Location, Unit, Name, Assignment/Air, Resources needed).",
    ],
    purpose:
      "Wykształcenie spokojnego, krótkiego i jednoznacznego sposobu komunikacji radiowej nawet w warunkach dużego stresu i hałasu.",
    whenToUse: [
      "Podczas Akademii SAFD przed dopuszczeniem rekruta do głównego kanału służbowego.",
      "W trakcie comiesięcznych ćwiczeń odświeżających (MAYDAY Drill).",
    ],
    equipment: [
      { name: "Dwie radiostacje na różnych stanowiskach (np. inne pomieszczenia w remizie)" },
      { name: "Kartki ze scenariuszami (np. brak wody, zawalony strop, MAYDAY, rozmiar pożaru)" },
    ],
    flowchart: {
      title: "Schemat poprawnej transmisji radiowej",
      nodes: [
        { id: "n1", label: "Upewnij się, że kanał jest wolny (Listen before speaking)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Ułóż w myślach: Kogo wzywasz + Kto mówi + Zwięzła treść", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wciśnij PTT, odczekaj ok. 0,5 s, mów normalnym tonem (Plain Text)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy to krytyczny rozkaz lub zagrożenie życia (np. ewakuacja / MAYDAY)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Odbiorca MUSI powtórzyć treść (Echo / Repeat Back) — reszta milczy", type: "warning", yesTo: "n7" },
        { id: "n6", label: "Odbiorca krótko potwierdza „Copy” lub podaje odpowiedź CAN", type: "process", yesTo: "n7" },
        { id: "n7", label: "Zakończ komunikację i zwolnij kanał dla innych jednostek", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Ćwiczenie „Krótki Size-Up” (15 sekund)",
        desc: "Instruktor pokazuje obraz lub opisuje sytuację (np. płonący garaż). Rekrut ma maksymalnie 15 sekund na nadanie statusu On Scene, opisu budynku, dymu i przejęcia Command.",
      },
      {
        title: "2. Ćwiczenie „Echo” (Rozkaz krytyczny)",
        desc: "Instruktor nadaje rozkaz ewakuacji albo wyłączenia prądu. Rekrut powtarza kluczową część zdania, aby wykluczyć nieporozumienie w hałasie.",
      },
      {
        title: "3. Ćwiczenie „MAYDAY / LUNAR”",
        desc: "W trakcie rozmowy w tle instruktor ogłasza: „strop się załamał, nie widzisz wyjścia!”. Rekrut bez paniki nadaje MAYDAY ×3, następnie krótko: gdzie jest, z jakiej jednostki, jak się nazywa, co robi/ile ma powietrza i czego potrzebuje.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa w łączności radiowej",
      items: [
        "W chwili MAYDAY absolutnie nikt poza zagrożonym, IC i RIT nie wchodzi na kanał (Radio Silence!).",
        "Nigdy nie krzycz do mikrofonu — przesterowany krzyk staje się całkowicie niezrozumiały.",
        "Używaj jasnego języka Plain Text zamiast trudnych do zapamiętania kodów liczbowych.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Próbny MAYDAY podczas ćwiczeń w remizie",
      dispatch: "„Symulacja radiowa — kanał treningowy.”",
      radio: [
        "Recruit: „MAYDAY, MAYDAY, MAYDAY! Command, tu Firefighter Kowalski, Engine 18!”",
        "Instructor (IC): „All units, hold all traffic — EMERGENCY TRAFFIC! Kowalski, nadaj swój LUNAR.”",
        "Recruit: „Location: 2. piętro, strona Charlie, za łóżkiem. Unit: Engine 18 Nozzle. Name: Kowalski. Assignment/Air: poszukiwania, spadłem przez dziurę w podłodze, 1800 PSI powietrza, brak poważnych ran. Resources: drabina i zespół RIT od tyłu!”",
      ],
      narrative: [
        "Po zakończeniu treningu instruktor ocenia przede wszystkim spokój głosu, brak paniki oraz to, czy podano ilość pozostałego powietrza (Air) i stronę budynku.",
      ],
      rpNote:
        "Jeśli w prawdziwej akcji RP użyjesz MAYDAY z pełnym LUNAR, wszyscy gracze w Twojej okolicy poczują prawdziwy dreszcz realizmu.",
    },
    commonMistakes: [
      "Wchodzenie na kanał w środku cudzej transmisji lub długie „eee... ten... no...” przed zdaniem.",
      "Brak powtórzenia informacji o ilości pozostałego powietrza w meldunku LUNAR.",
      "Rozgadanie się osób pobocznych w momencie, gdy ktoś inny ma sytuację awaryjną.",
    ],
    relatedIds: ["cat16-command-training", "cat16-practical-exams", "cat16-scenarios-training"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1001", "safd_rp"],
  },
  {
    id: "cat16-operations-org",
    categoryId: "cat-16",
    code: "16.5",
    title: "Organizacja działań — ćwiczenie ról na wozie i placu",
    shortTitle: "Organizacja działań",
    badge: "Szkolenie • Crew Roles / ICS",
    standardType: "hybrid",
    tags: [
      "organizacja działań",
      "role na wozie",
      "nozzle",
      "backup",
      "engineer",
      "officer",
      "2-in 2-out",
      "staging",
    ],
    summary:
      "Praktyczna nauka podziału zadań w załodze (Officer, Engineer/Driver, Nozzle Firefighter, Backup/Hook Firefighter) oraz podstawowych reguł porządku na miejscu akcji: zasada 2-In / 2-Out, strefowanie (Hot/Warm/Cold), kontrola obecności (Accountability) oraz Staging.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Dobra akcja pożarnicza wygląda jak dobrze wyćwiczony zespół sportowy — każdy z góry wie, za co odpowiada po wyjściu z kabiny. Zanim Engine 18 wjedzie na ulicę, załoga zna swoje fotele: Officer (dowódca załogi i radio), Engineer (pompa, woda, kliny pod koła, ustawienie wozu), Nozzle (prądownik — pierwszy wchodzi na pożar) oraz Backup / Hydrant (zabezpieczenie linii i rozwijanie odcinków).",
      "Jeśli na serwerze FiveM wóz jedzie tylko w 2 osoby, te same funkcje są elastycznie łączone (np. Driver obsługuje pompę i zostaje jako punkt wsparcia / zabezpieczenie, a druga osoba czeka lub pełni rolę wspólną z kolejnym wozem), ale NIGDY nie wolno naruszać zasady 2-In / 2-Out w przypadku bezpośredniego ataku wewnętrznego (wyjątkiem jest potwierdzone natychmiastowe ratowanie życia — Rescue Mode wg OSHA 29 CFR 1910.134).",
      "Szkolenie uczy także prostego parkowania (First-Due pozostawia miejsce dla drabiny Truck!) oraz zasady „Jedno zadanie dla jednego zespołu” (Unity of Command).",
    ],
    purpose:
      "Eliminacja chaosu po wyjściu z wozu poprzez przypisanie jasnych ról każdemu członkowi obsady i wyćwiczenie podstawowych schematów porządku na miejscu akcji.",
    whenToUse: [
      "Na etapie przechodzenia rekruta z teorii do pierwszych zespołowych ćwiczeń na placu.",
      "Podczas zgrania nowo uformowanej obsady zmiany w Station 18.",
    ],
    equipment: [
      { name: "Wóz Engine 18 (z wyraźnym przydziałem miejsc w kabinie)" },
      { name: "Pachołki lub tabliczka Accountability (Tagi nazwisk)" },
      { name: "Tablica suchościeralna do rozrysowania pozycji wozów i stron Alpha–Delta" },
    ],
    flowchart: {
      title: "Schemat pierwszych 60 sekund po przyjeździe Engine 18",
      nodes: [
        { id: "n1", label: "Dojazd do zdarzenia — Officer melduje „On Scene” i ocenia dym/budynek", type: "start", yesTo: "n2" },
        { id: "n2", label: "Engineer ustawia wóz (nie blokuje miejsca dla Truck!), kliny + pompa", type: "process", yesTo: "n3" },
        { id: "n3", label: "Nozzle + Backup rozwijają linię roboczą i zakładają pełne SCBA", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy na miejscu jest potwierdzone zagrożenie życia wewnątrz lub aktywne 2-In/2-Out?", type: "decision", yesTo: "n6", noTo: "n5" },
        { id: "n5", label: "Przygotuj linię przed drzwiami / kontroluj ogień z zewnątrz i poczekaj na drugą rotę (RIT)", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Oddaj tagi Accountability do dowódcy, wejdź razem jako jedna zwarta rota", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie stron budynku (Alpha / Bravo / Charlie / Delta)",
        desc: "Ucz rekrutów nazywać zawsze stronę frontową (od ulicy/adresu) jako Alpha, a dalej zgodnie z ruchem wskazówek zegara: Bravo (lewa), Charlie (tył), Delta (prawa).",
      },
      {
        title: "2. Podział ról w kabinie",
        desc: "Każdy rekrut ćwiczy po kolei rolę Nozzle, Backup i Engineer, aby rozumieć wzajemne trudności (np. że Backup nie może dopuścić, by wąż zaklinował się na progu drzwi).",
      },
      {
        title: "3. Kontrola obecności (Accountability) i 2-In / 2-Out",
        desc: "Nikt nie wchodzi sam do płonącego budynku („no freelancing”). Rota zawsze liczy minimum dwie osoby pozostające ze sobą w kontakcie głosowym lub dotykowym.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zakaz „samowolki” (Freelancing)",
      items: [
        "Samodzielne bieganie strażaka po budynku bez wiedzy Officer lub bez partnera jest ciężkim naruszeniem bezpieczeństwa.",
        "Nie blokuj najlepszego miejsca przed frontem budynku zwykłym Engine, jeśli za chwilę dojedzie Truck (drabina potrzebuje zasięgu i przestrzeni pod podpory).",
        "Adaptuj liczbę osób do realiów serwera FiveM, ale nie rezygnuj z wzajemnej asekuracji.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Zgrane wyjście załogi Engine 18 na placu treningowym",
      dispatch: "„Ćwiczenie placowe: pożar parterowego magazynu, brak informacji o osobach w środku.”",
      radio: [
        "Officer: „Engine 18 On Scene. Parterowy magazyn, czarny dym z drzwi Alpha. Przejmuję Warehouse Command. Engineer, zabezpiecz pompę; Nozzle i Backup, ciągniemy linię 1¾ i czekamy na Truck 18 jako nasz 2-Out.”",
      ],
      narrative: [
        "Każdy rekrut wychodzi z kabiny bez chaosu i bez pytającego wzroku „co mam robić?” — po 40 sekundach wąż leży prosto pod drzwiami, a dowódca robi szybkie obejście 360°.",
      ],
      rpNote:
        "Jeśli w grze macie mniejszą obsadę, ćwiczcie role dwuosobowe (np. Engine = 2 graczy + Rescue = 2 graczy łączący się w 2-In / 2-Out).",
    },
    commonMistakes: [
      "Wszyscy 4 strażacy biegną do jednej rury albo wszyscy stoją przy drzwiach i nikt nie włącza pompy.",
      "Wchodzenie pojedynczo do zadymionego obiektu (łamanie zasady Buddy System).",
      "Mylenie prawej i lewej strony budynku zamiast prostego nazewnictwa Alpha/Bravo/Charlie/Delta.",
    ],
    relatedIds: ["cat16-basic-training", "cat16-command-training", "cat16-firefighting-basics"],
    sourceIds: ["fema_nims", "osha_fire", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat16-firefighting-basics",
    categoryId: "cat-16",
    code: "16.6",
    title: "Podstawy pożarnictwa — ćwiczenia praktyczne",
    shortTitle: "Podstawy pożarnictwa",
    badge: "Szkolenie • Taktyka / NFPA 1001",
    standardType: "hybrid",
    tags: [
      "podstawy pożarnictwa",
      "flashover",
      "backdraft",
      "prądownica",
      "wąż",
      "hydrant",
      "wentylacja",
      "overhaul",
      "TIC",
    ],
    summary:
      "Praktyczny blok szkolenia pożarniczego obejmujący rozpoznawanie zjawisk ekstremalnych (Flashover, Backdraft), bezpieczne otwieranie drzwi (Door Control), rozwijanie węży, pracę prądownicą, podłączenie do hydrantu, podstawy wentylacji i dogaszanie (Overhaul).",
    photoId: "fire_academy_training",
    basicInfo: [
      "Ten moduł uczy rekruta podstaw zachowania ognia i bezpiecznego użycia wody. Nie chodzi o to, aby bezmyślnie „zalewać dym z daleka”, lecz żeby schłodzić gorące gazy pod sufitem, odciąć dopływ tlenu tam gdzie to konieczne (Door Control) i dotrzeć do zarzewia ognia bez spowodowania poparzenia parowego.",
      "Rekrut musi umieć rozpoznać znaki ostrzegawcze Backdraft (gęsty żółto-szary dym „pulsujący” ze szpar, gorące klamki, okopcone szyby bez widocznego ognia) oraz Flashover (szybko opadająca warstwa gorącego dymu, promieniowanie żaru, płomienie przeskakujące po suficie — Rollover).",
      "W ćwiczeniach na placu zawsze utrwala się zasady: sprawdzanie drzwi grzbietem rękawicy przed otwarciem, niska pozycja ciała pod dymem (Stay Low), oraz używanie kamery termowizyjnej (TIC) do szukania ukrytych zarzewi w ścianach.",
    ],
    purpose:
      "Wykształcenie bezpiecznych i skutecznych odruchów podczas ataku pożarowego, zasilania wodnego oraz końcowej fazy dogaszania (Overhaul).",
    whenToUse: [
      "Podstawowy trening pożarniczy w Akademii SAFD Station 18.",
      "Ćwiczenia podtrzymujące nawyki pracy z wężami i hydrantu dla czynnych strażaków.",
    ],
    equipment: [
      { name: "Wąż gaśniczy (1¾ cala jako Attack Line) + linia zasilająca (Supply / LDH)" },
      { name: "Prądownica (Nozzle) z regulacją strumienia (zwarta / mgłowa)" },
      { name: "Hydrant (symulowany lub w grze), klucz hydrantowy i kamera termowizyjna (TIC)" },
    ],
    flowchart: {
      title: "Schemat bezpiecznego wejścia i ataku pożarowego",
      nodes: [
        { id: "n1", label: "Zatrzymaj się przed drzwiami do strefy pożaru (niska pozycja, naładowana linia)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Oceń dym, temperaturę drzwi (grzbiet rękawicy) i oznaki Backdraft/Flashover", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Oznaki Backdraft! NIE otwieraj szeroko drzwi — wentylacja / chłodzenie / ostrzeż IC", type: "warning", yesTo: "n5" },
        { id: "n4", label: "Uchyl drzwi kontrolowanie (Door Control), schłodź sufit krótkimi pulsami (Gas Cooling)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Przesuwaj się nisko w głąb (Search & Attack), kontroluj temperaturę kamerą TIC", type: "process", yesTo: "n6" },
        { id: "n6", label: "Po ugaszeniu: ostrożny Overhaul (w SCBA!) + kontrola ścian pod kątem ukrytych ognisk", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznanie dymu i oznak krytycznych",
        desc: "Rekrut potrafi opisać 4 cechy dymu (objętość, prędkość, gęstość, kolor — Volume, Velocity, Density, Color) i wyjaśnić, kiedy nie wolno otworzyć drzwi bez przygotowania.",
      },
      {
        title: "2. Rozwinięcie węża i zasilanie z hydrantu",
        desc: "Ćwiczenie prostego ułożenia pętli bez załamań (Kinks), prawidłowej komunikacji z Engineer („Water on!” / „Charge the line!”) oraz sprawnego podpięcia do hydrantu.",
      },
      {
        title: "3. Kontrola drzwi (Door Control) i praca prądownicą",
        desc: "Ćwiczenie krótkich impulsów wody w górną warstwę dymu (unikanie długiego pryskania strumieniem mgłowym, który zaburza równowagę cieplną i parzy strażaków!).",
      },
      {
        title: "4. Overhaul i ochrona mienia (Salvage)",
        desc: "Sprawdzenie ścian kamerą TIC, wyłączenie resztek żaru i ochrona nieuszkodzonych rzeczy klienta przed zbędnym zalaniem.",
      },
    ],
    safety: {
      level: "danger",
      title: "Czego unikać podczas nauki gaszenia",
      items: [
        "Wchodzenie na stojąco w zadymione pomieszczenie (pod sufitem temperatura jest wielokrotnie wyższa!).",
        "Niekontrolowane rozbicie okien po stronie przeciwnej (tworzy ciąg powietrzny kierujący płomień prosto na rotę — Flow Path!).",
        "Stałe, długie lanie prądem mgłowym do wnętrza (tworzy ogromną ilość pary parzącej samych ratowników).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Symulacja oceny drzwi i Flow Path na placu Station 18",
      dispatch: "„Ćwiczenie poligonowe — dym wydobywa się z drzwi pokoju.”",
      radio: [
        "Recruit (Nozzle): „Engine 18 Command, na wejściu gęsty, ciemny, pulsujący dym przy górnej krawędzi drzwi. Szyba okopcona — możliwe ryzyko Backdraft! Wstrzymuję wejście, czekam na decyzję wentylacji.”",
      ],
      narrative: [
        "Instruktor zmienia opis /do z „lekki biały dym” na „czarny, szybki dym i gorąca klamka”, aby sprawdzić, czy rekrut nie wejdzie na ślepo.",
        "Prawidłowa reakcja (zatrzymanie się, kontrola drzwi, zgłoszenie zagrożenia) kończy się wysoką oceną.",
      ],
      rpNote:
        "Zrozumienie pojęć Backdraft, Flashover i Flow Path pozwala rekrutowi opisywać pożar w RP jak zawodowy strażak z USA.",
    },
    commonMistakes: [
      "Otwarcie drzwi i jednoczesne rozbicie wszystkich okien bez uzgodnienia z rotą gaśniczą.",
      "Zapominanie o załamaniach węża na narożniku drzwi (brak ciśnienia u prądownika).",
      "Zdjęcie SCBA od razu po zniknięciu widocznych płomieni w trakcie dogaszania.",
    ],
    relatedIds: ["cat16-ppe-training", "cat16-operations-org", "cat16-scenarios-training"],
    sourceIds: ["nfpa_1001", "usfa", "nfpa_1500", "safd_rp"],
  },
  {
    id: "cat16-tech-rescue-training",
    categoryId: "cat-16",
    code: "16.7",
    title: "Ratownictwo techniczne — szkolenie wprowadzające",
    shortTitle: "Ratownictwo techniczne",
    badge: "Szkolenie • Extrication / Awareness",
    standardType: "hybrid",
    tags: [
      "ratownictwo techniczne",
      "wypadek",
      "stabilizacja",
      "kliny",
      "hydraulika",
      "nożyce",
      "rozpieracz",
      "szkło",
      "poduszki powietrzne",
    ],
    summary:
      "Blok praktyczny wprowadzający rekrutów do bezpiecznego ratownictwa drogowego (Auto Extrication) oraz poziomu Awareness w dziedzinach specjalistycznych (liny, woda, wykop, przestrzeń zamknięta). Uczy kolejności: zabezpieczenie → stabilizacja → dostęp → ewakuacja.",
    photoId: "veh_heavy_rescue",
    basicInfo: [
      "W Akademii podstawowej rekrut uczy się przede wszystkim bezpiecznego postępowania przy wypadkach samochodowych (najczęstszy typ ratownictwa technicznego na serwerze FiveM) oraz poznaje wyraźne granice swoich kompetencji (poziom Awareness wg NFPA 1670/2500 — kiedy bezwzględnie wezwać specjalistów od lin, wody, wykopów czy HazMat).",
      "Złota reguła cięcia pojazdu: „Nie zaczynaj ciąć drzwi, dopóki wrak nie jest ustabilizowany i odłączony od zasilania (lub sprawdzony pod kątem poduszek powietrznych i baterii EV)!”. Drgający samochód może pogorszyć uraz kręgosłupa pacjenta.",
      "W ćwiczeniach RP kładzie się nacisk na komunikację z poszkodowanym w środku („Usiądź spokojnie, zaraz zakryjemy Cię kocem, będzie głośny dźwięk szkła”) oraz ochronę oczu i dłoni przed odłamkami.",
    ],
    purpose:
      "Przekazanie bezpiecznej metodyki uwalniania osób z pojazdów oraz wyraźnego rozumienia granic uprawnień technicznych.",
    whenToUse: [
      "Standardowy moduł techniczny w Akademii Station 18.",
      "Ćwiczenia zespołowe na wycofanym wraku pojazdu (Auto Extrication Drill).",
    ],
    equipment: [
      { name: "Kliny schodkowe (Step Chocks), podpory stabilizacyjne (Struts)" },
      { name: "Narzędzia hydrauliczne: nożyce (Cutter), rozpieracz (Spreader), cylinder (Ram)" },
      { name: "Wybitak do szyb (Window Punch), osłona na ostre krawędzie i twarda płachta (Patient Shield)" },
    ],
    flowchart: {
      title: "Kolejność działań — Wypadek drogowy (Extrication)",
      nodes: [
        { id: "n1", label: "Zdarzenie drogowe z uwięzionym poszkodowanym", type: "start", yesTo: "n2" },
        { id: "n2", label: "Zabezpiecz ruch (Blocking + kamizelka ANSI) i przygotuj gaśnicę/linię ochronną", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wykonaj 360° wokół auta (paliwo, prąd, EV/hybryda, poduszki powietrzne)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Ustabilizuj wrak (kliny, podpory) i spróbuj najpierw otworzyć drzwi ręcznie („Try Before You Pry”)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy potrzebne jest cięcie hydrauliczne?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Zakryj pacjenta kocem/osłoną, sprawdź ukryte ładunki airbag, usuń szkło i tnij", type: "process", yesTo: "n7" },
        { id: "n7", label: "Ochrona ostrych krawędzi, bezpieczna ewakuacja kręgosłupa i przekazanie EMS", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. „Try Before You Pry”",
        desc: "Zawsze najpierw spróbuj otworzyć wszystkie cztery drzwi normalną klamką (od wewnątrz lub zewnątrz) — często oszczędza to 10 minut pracy hydrauliką.",
      },
      {
        title: "2. Stabilizacja i identyfikacja EV",
        desc: "Podłóż kliny tak, aby wrak nie poruszył się na zawieszeniu podczas pracy. Sprawdź emblematy auta (EV / Hybrid) oraz pomarańczowe przewody wysokiego napięcia.",
      },
      {
        title: "3. Odsłanianie słupków (Peel & Peek)",
        desc: "Zanim przetniesz słupek nożycami, oderwij plastikową osłonę i sprawdź, czy nie kryje się tam nabój poduszki powietrznej (Airbag Cylinder) — przecięcie go może spowodować wybuch!",
      },
      {
        title: "4. Granica kompetencji (Awareness)",
        desc: "Instruktor sprawdza, czy rekrut potrafi poprawnie odmówić samodzielnego wejścia do wykopu, studzienki czy nurtu rzeki i zamiast tego wezwać zespół Technical Rescue.",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo przy wraku i narzędziach hydraulicznych",
      items: [
        "Pełne PPE do ratownictwa technicznego (gogle, rękawice techniczne, kask — nie zostawiaj gołej skóry przy szkle).",
        "ZAKAZ stawania bezpośrednio przed niewybuchniętą poduszką powietrzną (kierownica/słupek) bez osłony.",
        "Nie tnij pomarańczowych kabli wysokiego napięcia w pojazdach elektrycznych i hybrydowych!",
      ],
    },
    rpExample: {
      title: "FiveM RP — „Try Before You Pry” i Peel & Peek na szkoleniu",
      dispatch: "„Ćwiczenie placowe: wrak pojazdu oparty o barierkę, jedna osoba w środku.”",
      radio: [
        "Recruit: „Stabilizacja klinami zakończona, gaśnica w gotowości. Przed cięciem słupka B ściągam plastikową tapicerkę — sprawdzam obecność kurtyny i naboju poduszki powietrznej. Pacjent osłonięty kocem.”",
      ],
      narrative: [
        "Zamiast napisać jednym zdaniem `/me wycina drzwi nożycami`, rekrut rozbija akcję na realistyczne kroki: stabilizacja, sprawdzenie klamki, osłona pacjenta, sprawdzenie słupka, cięcie i zabezpieczenie krawędzi.",
      ],
      rpNote:
        "Rozsądne tempo cięcia w FiveM RP daje załodze medycznej (EMS) czas na realistyczne uspokojenie i badanie kierowcy wewnątrz kabiny.",
    },
    commonMistakes: [
      "Rozpoczęcie cięcia auta bez uprzedniej stabilizacji (podskakujący wrak).",
      "Brak osłonięcia pacjenta przed odłamkami szkła i głośnym dźwiękiem narzędzi.",
      "Pomijanie kontroli słupków pod kątem nabojów poduszek powietrznych i baterii EV.",
    ],
    relatedIds: ["cat16-ppe-training", "cat16-ems-training", "cat16-practical-exams"],
    sourceIds: ["nfpa_1670", "nfpa_1001", "usfa", "safd_rp"],
  },
  {
    id: "cat16-ems-training",
    categoryId: "cat-16",
    code: "16.8",
    title: "Ratownictwo medyczne — podstawy dla strażaków (First Responder / EMT)",
    shortTitle: "Ratownictwo medyczne",
    badge: "Szkolenie • AHA / NHTSA EMS",
    standardType: "hybrid",
    tags: [
      "EMS szkolenie",
      "ABCDE",
      "RKO",
      "AED",
      "CPR",
      "staza",
      "tourniquet",
      "krwotok",
      "EMT",
      "paramedic",
      "MIST",
    ],
    summary:
      "Praktyczny moduł medyczny dla rekrutów Station 18 skupiony na podstawowych interwencjach ratujących życie (First Responder / poziom EMT): ocena ABCDE, kontrola masywnych krwotoków (Stop the Bleed), wysokiej jakości RKO z użyciem AED wg wytycznych AHA, tlenoterapia oraz zwięzłe przekazanie pacjenta (MIST).",
    photoId: "veh_ambulance",
    basicInfo: [
      "Podział kompetencji w USA (NHTSA EMS Scope of Practice): strażak na poziomie First Responder / EMT opanowuje perfekcyjnie podstawy ratujące życie (drożność dróg oddechowych, stazy i opatrunki uciskowe, RKO/AED, tlen, stabilizacja urazów), podczas gdy zaawansowane procedury lekowe (ALS, leki dożylne, intubacja dotchawicza) należą wyłącznie do Paramedic.",
      "Szkolenie w Akademii SAFD uczy, że podstawy wygrywają bitwy: uciśnięcie krwotoku tętniczego w ciągu pierwszej minuty oraz natychmiastowe uciśnięcia klatki piersiowej i wczesna defibrylacja AED dają pacjentowi największą szansę przeżycia.",
      "Rekruci ćwiczą także krótką, rzeczową komunikację z pacjentem i jego rodziną oraz profesjonalny raport MIST przekazywany przyjeżdżającej karetce.",
    ],
    purpose:
      "Pewne i bezbłędne opanowanie podstawowych procedur medycznych (BLS / Stop the Bleed) przez każdego strażaka Station 18 z zachowaniem jasnych granic kompetencji EMT vs Paramedic.",
    whenToUse: [
      "Obowiązkowy blok medyczny Akademii SAFD przed służbą na wozach Engine / Rescue / Ambulance.",
      "Cykliczne przypomnienie techniki RKO i obsługi AED.",
    ],
    equipment: [
      { name: "Torba medyczna BLS / First Responder + rękawiczki nitrylowe" },
      { name: "Trenażer AED (elektrody szkoleniowe)" },
      { name: "Staza taktyczna (CAT Tourniquet), opatrunek uciskowy i gaza hemostatyczna" },
      { name: "Maska twarzowa / worek samorozprężalny (BVM) i zestaw do tlenoterapii" },
    ],
    flowchart: {
      title: "Schemat oceny pacjenta (First Responder / ABCDE)",
      nodes: [
        { id: "n1", label: "Scene Safe + rękawiczki (BSI/PPE) — podejście do pacjenta", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy jest masywny krwotok tętniczy?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Natychmiastowy ucisk / staza taktyczna (Stop the Bleed) i zanotuj godzinę!", type: "warning", yesTo: "n4" },
        { id: "n4", label: "Sprawdź reakcję i oddech (max. 10 sek.). Czy oddycha prawidłowo?", type: "decision", yesTo: "n6", noTo: "n5" },
        { id: "n5", label: "Wezwij EMS/Paramedic, rozpocznij RKO (100–120/min) i użyj AED najszybciej jak się da", type: "warning", yesTo: "n7" },
        { id: "n6", label: "Dokończ ABCDE (drogi oddechowe, oddech, krążenie, świadomość, urazy/koc)", type: "process", yesTo: "n7" },
        { id: "n7", label: "Przygotuj krótki raport MIST i płynnie przekaż pacjenta załodze Ambulance / Paramedic", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczeństwo sceny i rękawiczki (BSI)",
        desc: "Zawsze najpierw sprawdź otoczenie i załóż rękawiczki nitrylowe — w stresie to najłatwiejszy krok do pominięcia.",
      },
      {
        title: "2. Szybka tamowanie krwotoków (Stop the Bleed)",
        desc: "Mocny ucisk bezpośredni lub staza wysoko na kończynie nad raną (z wyraźnym zapisaniem godziny założenia na opasce lub czole pacjenta).",
      },
      {
        title: "3. RKO wysokiej jakości i bezpieczne AED (AHA)",
        desc: "Głębokość 5–6 cm, tempo 100–120/min, pełna relaksacja klatki piersiowej. Podczas analizy rytmu i wyładowania AED głośna komenda „Wszyscy z dala! / Clear!” oraz wzrokowa kontrola, czy nikt nie dotyka pacjenta.",
      },
      {
        title: "4. Granica kompetencji (EMT vs Paramedic) i raport MIST",
        desc: "Rekrut wie, których procedur nie wykonuje bez uprawnień Paramedic, i potrafi przekazać zwięzłe MIST bez przerywania uciśnięć.",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo i etyka podczas udzielania pomocy",
      items: [
        "Przed wyładowaniem AED upewnij się, że nikt nie dotyka pacjenta i klatka piersiowa jest sucha (uważaj po deszczu/basenie!).",
        "Stosuj rękawiczki przy każdym kontakcie z płynami ustrojowymi; nie rozrzucaj zużytych igieł ani opatrunków.",
        "Nie udawaj lekarza / Paramedic, jeśli Twoja postać lub szkolenie obejmuje wyłącznie poziom First Responder / EMT.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Egzaminacyjny scenariusz RKO/AED z przekazaniem do Paramedic",
      dispatch: "„Ćwiczenie medyczne w Station 18: nieprzytomny cywil na parkingu przed sklepem.”",
      radio: [
        "Recruit: „Dispatch, nieprzytomny mężczyzna, brak oddechu. Zaczynam RKO, zakładam AED, proszę o priorytet dla Ambulance / Paramedic.”",
      ],
      narrative: [
        "Rekrut nie zapomina o sprawdzeniu sceny, rękawiczkach i głośnym sprawdzeniu reakcji pacjenta przed oceną oddechu.",
        "Przy włączeniu AED kontroluje wizualnie okolicę i głośno krzyczy „Clear!”, a po dołączeniu Paramedic oddaje płynny raport MIST bez chaotycznej pauzy.",
      ],
      rpNote:
        "Jeśli serwer FiveM posiada zaawansowane skrypty medyczne lub osobny szpital, dostosuj nazewnictwo leków i procedur do polityki swojego serwera.",
    },
    commonMistakes: [
      "Brak sprawdzenia bezpieczeństwa i brak założenia rękawiczek przed dotknięciem rannego.",
      "Przerwanie ucisku klatki piersiowej na długi czas podczas szukania opatrunków lub rozmowy.",
      "Zapomnienie o zapisaniu godziny założenia stazy taktycznej.",
      "Używanie procedur ALS (leki dożylne, intubacja) na postaci zwykłego rekruta / EMT.",
    ],
    relatedIds: ["cat16-tech-rescue-training", "cat16-practical-exams", "cat16-scenarios-training"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },
  {
    id: "cat16-command-training",
    categoryId: "cat-16",
    code: "16.9",
    title: "Dowodzenie — warsztaty IC i ICS dla rekrutów i dowódców",
    shortTitle: "Dowodzenie",
    badge: "Szkolenie • ICS-100/200 / RP",
    standardType: "hybrid",
    tags: [
      "dowodzenie",
      "IC",
      "ICS",
      "Size-Up",
      "CAN",
      "Transfer of Command",
      "Accountability",
      "Safety Officer",
      "tablica",
    ],
    summary:
      "Szkolenie podstawowe z amerykańskiego systemu dowodzenia (ICS/NIMS): pierwszy meldunek Size-Up, nazywanie incydentu, zarządzanie maksymalnie 5–7 jednostkami (Span of Control), wyznaczanie Safety Officer oraz płynne przekazywanie dowodzenia (Transfer of Command).",
    photoId: "command_post",
    basicInfo: [
      "Nawet młody strażak musi znać podstawy dowodzenia, ponieważ bardzo często pierwszy przyjeżdżający wóz (First-Due Engine) obejmuje chwilowe dowodzenie (Initial Command), zanim dotrze Battalion Chief.",
      "Podstawowa zasada ICS (FEMA NIMS) to „Span of Control” — jeden dowódca powinien bezpośrednio nadzorować optymalnie 3 do 7 osób lub zespołów (cel: 5). Gdy zdarzenie rośnie, dzieli się je na proste funkcje lub grupy (Operations, Safety, Medical/Triage, Staging).",
      "Dobry IC NIE chwyta za pierwszą prądownicę, gdy na miejscu działają już inne jednostki. Jego zadaniem jest patrzeć z dystansu (Big Picture), pilnować czasu i bezpieczeństwa ludzi, wzywać wsparcie z wyprzedzeniem i reagować na zmiany.",
    ],
    purpose:
      "Przygotowanie załogi do pewnego obejmowania początkowego dowodzenia (Initial IC), sprawnej pracy w strukturze ICS oraz bezpiecznego przekazywania dowodzenia przełożonym.",
    whenToUse: [
      "Warsztaty teoretyczno-praktyczne w Akademii Station 18.",
      "Przygotowanie kandydatów do awansu na stopień Engineer / Lieutenant / Captain.",
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board) lub karta ICS 201" },
      { name: "Plany fikcyjnych budynków / zdjęcia sytuacyjne do ćwiczenia Size-Up" },
      { name: "Kamizelka IC i radiostacja treningowa" },
    ],
    flowchart: {
      title: "Schemat pierwszych decyzji Incident Commandera (IC)",
      nodes: [
        { id: "n1", label: "First-Due przyjazd — szybki Size-Up (budynek, dym/ogień, ofiary, ryzyko)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Nazwij dowodzenie (np. „Grove Command”) i wybierz tryb: Atak vs Obrona", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wykonaj obchód 360° (jeśli bezpieczne) — sprawdź zagrożenia na stronie Charlie!", type: "process", yesTo: "n4" },
        { id: "n4", label: "Przypisz jasne zadania przybywającym jednostkom (nie przekraczaj 5–7 grup)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy na miejsce przybył wyższy dowódca (Battalion Chief)?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Wykonaj briefing CAN i przekaż dowodzenie (Transfer of Command) w radiu", type: "process", yesTo: "n7" },
        { id: "n7", label: "Regularnie kontroluj bezpieczeństwo, wodę, powietrze (PAR) i postępy do „Under Control”", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Pierwszy raport z przyjazdu (Radio Size-Up)",
        desc: "Rekrut ćwiczy prosty szablon: (1) lokalizacja i status, (2) co widać (rodzaj obiektu, kolor/siła dymu), (3) tryb działania (Offensive — ratowanie/atak vs Defensive — z zewnątrz), (4) przejęcie dowodzenia (np. „Alta Command”), (5) natychmiastowe potrzeby.",
      },
      {
        title: "2. Wybór strategii (Offensive vs Defensive)",
        desc: "Zawsze ucz zasady: „Będziemy ryzykować dużo, aby uratować dające się uratować życie; trochę, aby uratować cenne mienie; NICZEGO nie ryzykujemy dla tego, co już jest stracone”.",
      },
      {
        title: "3. Ćwiczenie „Hands-Off Command”",
        desc: "Instruktor pilnuje, aby w ćwiczeniu IC został przy samochodzie z notatnikiem i nie uciekał z siekierą w stronę dymu — dowódca w środku budynku traci orientację na całość akcji!",
      },
    ],
    safety: {
      level: "info",
      title: "Zasady zdrowego dowodzenia w Station 18",
      items: [
        "Jeden incydent = jeden jasny IC (lub jedno Unified Command).",
        "Transfer of Command następuje ZAWSZE jawnie przez radio — nigdy „po cichu”.",
        "Na każdym większym pożarze lub zdarzeniu technicznym wyznacz osobnego Safety Officer.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Ćwiczenie „Stołowy IC” (Tabletop Drill)",
      dispatch: "„Symulacja: pożar restauracji w Vespucci, ogień w kuchni wychodzi na dach.”",
      radio: [
        "Candidate IC: „Vespucci Command ustanowione przy rogu Alpha/Bravo. Engine 18 wchodzi z linią przez front na kuchnię, Truck 18 idzie sprawdzić dach pod kątem wentylacji — najpierw oceńcie nośność! Proszę o LSPD do zamknięcia ulicy i drugą karetkę na Staging.”",
      ],
      narrative: [
        "Instruktor w trakcie ćwiczenia wrzuca niespodzianki („hydrant nie działa!”, „zaczęła się walić ściana od tyłu!”) i ocenia, czy kandydat spokojnie zmienia strategię z ofensywnej na defensywną i zarządza PAR.",
      ],
      rpNote:
        "Tzw. Tabletop Exercises (ćwiczenia przy tablicy/mapie w remizie) trwają 20 minut, a uczą dowodzenia lepiej niż dziesięć chaotycznych wyjazdów.",
    },
    commonMistakes: [
      "„Mikrozarządzanie” z wejściem IC do wnętrza budynku zamiast obserwacji całości z zewnątrz.",
      "Brak ogłoszenia nazwy dowodzenia (wszyscy krzyczą „Command!” nie wiadomo do kogo).",
      "Brak obchodu 360° i przeoczenie ofiar lub butli z gazem z tyłu obiektu (strona Charlie).",
    ],
    relatedIds: ["cat16-comms-training", "cat16-operations-org", "cat16-scenarios-training"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat16-safety-training",
    categoryId: "cat-16",
    code: "16.10",
    title: "Bezpieczeństwo — BHP i prewencja wypadków (Safety Training)",
    shortTitle: "Bezpieczeństwo",
    badge: "Szkolenie • NFPA 1500 / NIOSH",
    standardType: "real",
    tags: [
      "bezpieczeństwo",
      "BHP",
      "NFPA 1500",
      "risk management",
      "Stop Work Authority",
      "rak",
      "decon",
      "zdrowie psychiczne",
      "NIOSH",
    ],
    summary:
      "Moduł edukacyjny o bezpieczeństwie fizycznym, chemicznym i psychicznym strażaka, oparty na normie NFPA 1500 i raportach NIOSH. Wyjaśnia profil ryzyka w straży pożarnej, prawo każdego ratownika do przerwania niebezpiecznej akcji (Stop Work Authority), dekontaminację po pożarze oraz wsparcie po traumatycznych zdarzeniach.",
    photoId: "equipment_inspection",
    basicInfo: [
      "Najczęstszymi przyczynami śmierci strażaków w USA (wg USFA i NIOSH) wcale nie są tylko płomienie — to przede wszystkim nagłe zdarzenia sercowe i przeciążenia, wypadki drogowe/potrącenia w drodze i na autostradzie, zawalenia konstrukcji oraz choroby zawodowe (nowotwory wywołane toksynami dymu).",
      "Standard NFPA 1500 wprowadza jasny profil ryzyka (Risk Management Profile): ryzykuj życie ratownika TYLKO tam, gdzie istnieje realna szansa uratowania czyjegoś życia. Gdy nie ma szans na uratowanie ludzi, akcję prowadzimy ostrożnie z zewnątrz (Defensive).",
      "W Station 18 obowiązuje zasada Stop Work Authority: nawet najmłodszy Probationary Firefighter ma obowiązek i prawo głośno zgłosić zagrożenie, które przeoczył dowódca (np. pękający mur, zerwany kabel pod napięciem, nadjeżdżający TIR).",
    ],
    purpose:
      "Utrwalenie kultury bezpieczeństwa, w której powrót każdego strażaka do domu (Everyone Goes Home) jest ważniejszy od brawury, presji czasu i sprzętu.",
    whenToUse: [
      "Wprowadzenie w Akademii SAFD oraz jako temat odpraw bezpieczeństwa (Safety Stand-Down).",
      "Po każdej poważnej sytuacji bliskiej wypadku (Near Miss) w trakcie akcji lub ćwiczeń.",
    ],
    equipment: [
      { name: "Kamizelki odblaskowe ANSI, pełne PPE/SCBA i chusteczki do wstępnej dekontaminacji" },
      { name: "Księga / formularz Near Miss do analizy zagrożeń bez karania zgłaszającego" },
      { name: "Zestaw nawodnienia i chłodzenia (Rehab Cooler — woda, elektrolity)" },
    ],
    flowchart: {
      title: "Model zarządzania ryzykiem (NFPA 1500)",
      nodes: [
        { id: "n1", label: "Planowany manewr podczas akcji lub ćwiczeń", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy istnieje potwierdzona szansa na uratowanie życia ludzkiego?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Można podjąć skalkulowane ryzyko — wyłącznie z pełnym PPE, SCBA, 2-In/2-Out i RIT", type: "process", yesTo: "n6" },
        { id: "n4", label: "Czy to ochrona ważnego mienia w bezpiecznych warunkach?", type: "decision", yesTo: "n5", noTo: "n7" },
        { id: "n5", label: "Działaj ostrożnie z ograniczonym ryzykiem (kontrola konstrukcji i dróg odwrotu)", type: "process", yesTo: "n6" },
        { id: "n7", label: "Strategia DEFENSIVE (z zewnątrz) — zero ryzykowania życia za puste/spalone ściany!", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Po akcji: Gross Decon, nawodnienie (Rehab) i ewentualny raport Near Miss", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczeństwo w drodze do zdarzenia",
        desc: "Zawsze zapinaj pasy w wozie, nie przekraczaj bezpiecznej prędkości na mokrej drodze i zatrzymaj się na chwilę przed czerwonym światłem (Intersection Clearing) — wóz na sygnale nie jest nieśmiertelny.",
      },
      {
        title: "2. Stop Work Authority (Zatrzymaj zagrożenie)",
        desc: "Jeśli widzisz linię elektryczną na metalowym płocie, pochyloną ścianę albo brak asekuracji — krzycz „STOP! SAFETY HAZARD!”. Nie czekaj z uprzejmości, aż skończy mówić przełożony.",
      },
      {
        title: "3. Higiena po pożarze (Cancer Prevention)",
        desc: "Zmyj sadzę ze sprzętu przed wejściem do kabiny, przetrzyj twarz/szyję/dłonie chusteczkami i wypierz ubranie bojowe po ciężkiej akcji.",
      },
      {
        title: "4. Rehab i higiena psychiczna",
        desc: "Pij wodę, wymieniaj zmęczone roty po 1–2 butlach SCBA. Po traumatycznym zdarzeniu (np. śmierć dziecka) rozmowa w zespole i wsparcie psychologiczne (Peer Support) to oznaka siły, nie słabości.",
      },
    ],
    safety: {
      level: "danger",
      title: "Główne przyczyny tragedii (z raportów NIOSH)",
      items: [
        "Brak zapiętych pasów i zbyt szybka jazda wozem do zdarzenia.",
        "Potrącenia na drodze przez brak blokady pojazdem lub kamizelki ANSI.",
        "Wejście w dym lub na niestabilny dach bez asekuracji i bez oceny konstrukcji.",
        "Zdejmowanie SCBA zbyt wcześnie oraz bagatelizowanie objawów wyczerpania cieplnego.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Zgłoszenie zagrożenia przez najmłodszego rekruta (Stop Work Authority)",
      dispatch: "„Ćwiczenie / akcja: nocny pożar opuszczonej stodoły.”",
      radio: [
        "Probie: „STOP, Captain! Na dachu od strony Bravo zerwana linia energetyczna leży na blaszanym płocie — iskrzy!”",
        "Captain: „Dobre oko, Probie! Wstrzymujemy podejście od Bravo, wyznaczamy strefę wykluczenia i czekamy na odłączenie prądu przez energetyków.”",
      ],
      narrative: [
        "Przełożony dziękuje rekrutowi za głośne zatrzymanie akcji, zamiast karcić go za przerwanie polecenia. To buduje zdrową kulturę bezpieczeństwa.",
      ],
      rpNote:
        "W FiveM RP również warto dbać o bezpieczeństwo jazdy do zdarzenia (nie taranowanie cywilów na każdym zakręcie) — to ogromnie podnosi poziom całego serwera.",
    },
    commonMistakes: [
      "„Syndrom bohatera” — wchodzenie w zawalający się pusty budynek, by wyglądać odważnie.",
      "Pędzenie wozem gaśniczym na pełnym gazie bez zwalniania na skrzyżowaniach.",
      "Karanie lub wyśmiewanie rekruta za zgłoszenie potencjalnego zagrożenia.",
    ],
    relatedIds: ["cat16-ppe-training", "cat16-recruit-academy", "cat16-instructor-checklists"],
    sourceIds: ["nfpa_1500", "niosh_fire", "usfa_stats", "safd_rp"],
  },
  {
    id: "cat16-theory-exams",
    categoryId: "cat-16",
    code: "16.11",
    title: "Egzaminy teoretyczne — struktura i przykładowe pytania",
    shortTitle: "Egzaminy teoretyczne",
    badge: "Weryfikacja • Akademia RP",
    standardType: "rp",
    tags: [
      "egzamin teoretyczny",
      "test",
      "pytania",
      "wiedza",
      "zaliczenie",
      "próg",
      "akademia",
      "powtórka",
    ],
    summary:
      "Wytyczne do przeprowadzania krótkich, rzeczowych egzaminów teoretycznych w Akademii SAFD Station 18. Zamiast „pułapek na pamięć” test sprawdza rozumienie kluczowych procedur bezpieczeństwa, łączności, ICS, pożarnictwa, EMS i współpracy ze służbami.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Egzamin teoretyczny w FiveM RP nie powinien przypominać suchego testu na prawo jazdy z podchwytliwymi przecinkami. Powinien trwać 15–25 minut (np. 20–25 pytań jednokrotnego wyboru lub 10–15 pytań sytuacyjnych zadawanych ustnie) i sprawdzać rzeczy, które realnie decydują o jakości i bezpieczeństwie gry.",
      "Proponowany próg zaliczenia dla Station 18: 80% punktów ogólnych ORAZ 100% poprawności w pytaniach krytycznych dla życia (tzw. Red Line Questions — np. „czy wchodzisz do studzienki bez SCBA i pomiaru?”, „co robisz przy komunikacie MAYDAY?”).",
      "Jeśli kandydat nie osiągnie progu, otrzymuje jasną informację zwrotną o brakujących tematach i może podejść do poprawki po krótkim powtórzeniu z instruktorem (FTO).",
    ],
    purpose:
      "Sprawdzenie, czy kandydat rozumie nadrzędne zasady bezpieczeństwa, dowodzenia i terminologii SAFD przed przystąpieniem do egzaminu praktycznego.",
    whenToUse: [
      "Po zakończeniu bloków teoretycznych Akademii SAFD (przed praktycznym torem zadań).",
      "Przy egzaminach awansowych (np. weryfikacja wiedzy na stopień dowódczy).",
    ],
    equipment: [
      { name: "Arkusz pytań lub formularz testowy (np. Google Forms / Discord / rozmowa ustna)" },
      { name: "Karta klucza odpowiedzi z wyraźnie oznaczonymi pytaniami krytycznymi (Red Line)" },
    ],
    table: {
      caption: "Proponowany rozkład pytań egzaminu teoretycznego (25 pytań — 20 min)",
      headers: ["Obszar wiedzy", "Liczba pytań", "Przykładowe zagadnienie", "Pytanie Red Line?"],
      rows: [
        ["BHP, PPE i SCBA", "5", "Kiedy nie wolno zdejmować maski SCBA? (Overhaul!)", "Tak"],
        ["Łączność radiowa i ICS", "5", "Co oznacza skrót LUNAR i CAN? Zasada Plain Text", "Tak (MAYDAY)"],
        ["Pożarnictwo podstawowe", "5", "Oznaki Backdraft/Flashover, nazewnictwo stron Alpha–Delta", "Tak (Flow Path)"],
        ["Ratownictwo techniczne i Spec.", "4", "Kolejność przy wypadku; „Reach, Throw, Row, Go”; Confined Space", "Tak (zakaz wejścia)"],
        ["Podstawy EMS", "3", "Granica EMT vs Paramedic, RKO/AED i raport MIST", "Tak (bezpieczeństwo AED)"],
        ["Współpraca ze służbami", "3", "Kiedy SAFD wchodzi na zdarzenie z bronią palną? („Scene Secure”)", "Tak"],
      ],
    },
    flowchart: {
      title: "Przebieg egzaminu teoretycznego i poprawki",
      nodes: [
        { id: "n1", label: "Kandydat ukończył moduły 1–6 Akademii", type: "start", yesTo: "n2" },
        { id: "n2", label: "Rozpoczęcie testu (bez pomocy notatek, jasny limit czasu)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Sprawdzenie wyniku: min. 80% punktów oraz zaliczone pytania Red Line?", type: "decision", yesTo: "n6", noTo: "n4" },
        { id: "n4", label: "Omówienie błędów z FTO + krótka powtórka tematów (Remediation)", type: "warning", yesTo: "n5" },
        { id: "n5", label: "Drugie podejście (inne pytania z tej samej puli po min. 24h)", type: "process", yesTo: "n3" },
        { id: "n6", label: "Zaliczenie teorii — dopuszczenie do egzaminu praktycznego (16.12)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Jasne zasady przed startem",
        desc: "Poinformuj kandydata o czasie trwania, progu zaliczenia (80%) i istnieniu pytań krytycznych bezpieczeństwa.",
      },
      {
        title: "2. Nacisk na sytuacje praktyczne",
        desc: "Zamiast pytać „z którego roku pochodzi norma X?”, zapytaj: „Jesteś przed drzwiami, z których bucha pulsujący ciemnożółty dym — co robisz i co zgłaszasz?”.",
      },
      {
        title: "3. Omówienie każdej pomyłki",
        desc: "Niezależnie od wyniku zawsze przejdź razem po błędnych odpowiedziach — egzamin to także moment nauki.",
      },
    ],
    safety: {
      level: "info",
      title: "Uczciwość i celowość egzaminu",
      items: [
        "Nie wymagaj uczenia się na pamięć numerów wszystkich norm NFPA — wymagaj zrozumienia zasad bezpieczeństwa i działania.",
        "Nie dawaj gotowych odpowiedzi przed testem — to obniża wartość odznaki i szkodzi bezpieczeństwu zespołu RP.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Przykładowe pytanie sytuacyjne podczas egzaminu ustnego",
      dispatch: "„Rozmowa egzaminacyjna w sali szkoleniowej Station 18.”",
      radio: [
        "Instruktor: „Pytanie Red Line: przyjeżdżasz jako pierwszy do studzienki kanalizacyjnej. W środku leży nieprzytomny robotnik, kolega krzyczy żebyś wskoczył. Co robisz?”",
        "Kandydat: „Zatrzymuję kolegę przed wejściem! Nie schodzę bez pomiaru detektorem i aparatu SCBA oraz wsparcia Confined Space Rescue. Wyznaczam perimetr i zgłaszam sytuację do Dispatch.”",
      ],
      narrative: [
        "Proste pytanie sytuacyjne natychmiast weryfikuje, czy kandydat faktycznie zrozumiał sens szkolenia, a nie tylko przeklikał stronę.",
      ],
      rpNote:
        "Ustna forma egzaminu (np. 10–15 pytań w 15 minut) świetnie sprawdza się na serwerach FiveM, bo eliminuje bezmyślne kopiowanie z przeglądarki.",
    },
    commonMistakes: [
      "Testowanie wiedzy z mało ważnych liczb lub historii zamiast realnych zachowań na akcji.",
      "Przepuszczanie kandydata mimo rażącego błędu w pytaniu krytycznym bezpieczeństwa (Red Line).",
      "Brak informacji zwrotnej po nieudanym podejściu.",
    ],
    relatedIds: ["cat16-recruit-academy", "cat16-practical-exams", "cat16-candidate-evaluation"],
    sourceIds: ["nfpa_1001", "fema_nims", "safd_rp"],
  },
  {
    id: "cat16-practical-exams",
    categoryId: "cat-16",
    code: "16.12",
    title: "Egzaminy praktyczne — tor zadań i kryteria zaliczenia",
    shortTitle: "Egzaminy praktyczne",
    badge: "Weryfikacja • Hands-On RP",
    standardType: "rp",
    tags: [
      "egzamin praktyczny",
      "stacje",
      "tor zadań",
      "symulacja",
      "PPE",
      "radio",
      "wypadek",
      "EMS",
      "zaliczenie",
    ],
    summary:
      "Standaryzowany opis egzaminu praktycznego w Akademii SAFD Station 18, podzielonego na 4–5 krótkich stacji operacyjnych (PPE/SCBA, łączność/Size-Up, pożar/atak, wypadek drogowy, pierwsza pomoc EMS). Pozwala sprawiedliwie ocenić nawyki gracza w działaniu pod umiarkowanym stresem.",
    photoId: "fire_academy_training",
    basicInfo: [
      "Teoria pokazuje, co kandydat wie — egzamin praktyczny pokazuje, co naprawdę zrobi, gdy zadzwoni alarm i trzeba działać z radiem, kolegą z roty i nieoczekiwaną zmianą sytuacji.",
      "Rekomendowany model Station 18 to cztery główne stacje po 5–10 minut: (1) Stacja PPE/SCBA i Buddy Check, (2) Stacja Łączności i Size-Up (w tym krótki MAYDAY), (3) Stacja Taktyki (pożar z kontrolą drzwi albo wypadek drogowy z „Try Before You Pry”), oraz (4) Stacja Medyczna (ABCDE + RKO/AED + MIST).",
      "Każdą stację ocenia instruktor przy użyciu jednolitej checklisty (16.14). Oceniana jest przede wszystkim metoda, bezpieczeństwo, komunikacja i realizm RP — a nie bezmyślny pośpiech czy klikanie skryptów.",
    ],
    purpose:
      "Obiektywne potwierdzenie gotowości operacyjnej rekruta do bezpiecznego udziału w realnych wyjazdach na służbie.",
    whenToUse: [
      "Na zakończenie Akademii SAFD po zaliczeniu egzaminu teoretycznego.",
      "Jako egzamin sprawdzający po dłuższej nieobecności lub po negatywnej ocenie na służbie.",
    ],
    equipment: [
      { name: "Checklista egzaminacyjna dla każdej stacji (16.14)" },
      { name: "Wóz Engine 18, sprzęt ćwiczebny SCBA, pachołki, pojazd do symulacji wypadku" },
      { name: "Minimum 2 instruktorów (lub 1 instruktor + pozorowany poszkodowany / Dispatch)" },
    ],
    flowchart: {
      title: "Przebieg egzaminu praktycznego Station 18",
      nodes: [
        { id: "n1", label: "Odprawa przed egzaminem: zasady „SAFETY STOP”, opis stacji i ról", type: "start", yesTo: "n2" },
        { id: "n2", label: "Stacja 1: Inspekcja PPE/SCBA, poprawne założenie i Buddy Check", type: "process", yesTo: "n3" },
        { id: "n3", label: "Stacja 2: Próbny wyjazd, Size-Up w Plain Text + meldunek LUNAR/MAYDAY", type: "process", yesTo: "n4" },
        { id: "n4", label: "Stacja 3: Symulacja taktyczna (pożar + kontrola drzwi LUB wypadek + stabilizacja)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Stacja 4: Interwencja medyczna (BSI, krwotok/RKO/AED, raport MIST)", type: "process", yesTo: "n6" },
        { id: "n6", label: "Krótkie podsumowanie (Hot Wash) i wpis wyniku Pass / Retest do karty kandydata", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Przygotowanie pozoracji i roli instruktora",
        desc: "Instruktor nie podpowiada podczas stacji — jedynie opisuje warunki środowiska przez /do (np. „czarny dym rośnie”, „auto buja się na zawieszeniu”, „AED mówi: zalecane wyładowanie”).",
      },
      {
        title: "2. Obserwacja kryteriów bezpieczeństwa (Go / No-Go)",
        desc: "Natychmiastowe niezaliczenie stacji (No-Go) następuje przy rażącym złamaniu bezpieczeństwa: np. wejście w dym bez SCBA, wycięcie auta z pacjentem bez osłony i stabilizacji, wyładowanie AED gdy ktoś dotyka pacjenta.",
      },
      {
        title: "3. Omówienie wyników bezpośrednio po torze",
        desc: "Kandydat od razu dowiaduje się, co zrobił wzorowo, a nad czym musi popracować podczas okresu próbnego (Probationary Phase).",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo i zasady fair-play w trakcie egzaminu",
      items: [
        "W przypadku realnego wyjazdu alarmowego (lub błędu gry) egzamin zatrzymuje się bezpiecznym hasłem „PAUSE RP”.",
        "Instruktorzy oceniają wszystkich kandydatów tymi samymi kryteriami bez faworyzowania.",
        "Nie wymagaj perfekcji w pierwszej minucie — szukaj bezpiecznego myślenia, opanowania i znajomości procedur.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wrzutka trudności na Stacji 3 (Wypadek drogowy)",
      dispatch: "„Symulacja: samochód osobowy uderzył w drzewo, kierowca przytomny, skarży się na ból szyi.”",
      radio: [
        "Instruktor (/do): „Podczas podchodzenia słyszysz syczenie i czujesz zapach paliwa pod maską.”",
        "Kandydat: „Zatrzymuję się, zgłaszam wyciek do IC/Partnera, prosimy o gotową linię/gaśnicę w asekuracji, stabilizujemy pojazd klinami i dopiero próbujemy otworzyć drzwi klamką.”",
      ],
      narrative: [
        "Niespodziewany bodziec sprawdza, czy rekrut reaguje spokojnie i przestawia priorytety na bezpieczeństwo.",
      ],
      rpNote:
        "Najlepsze egzaminy praktyczne to takie, po których kandydat mówi „to było trudne, ale mega fajne i dużo mnie nauczyło!”.",
    },
    commonMistakes: [
      "Brak ustalonej checklisty — subiektywna ocena „na oko” po sympatii do gracza.",
      "Wrzucanie 10 katastrof jednocześnie na jednego rekruta bez jasnej roli.",
      "Brak debriefingu i wyjaśnienia, co było błędem.",
    ],
    relatedIds: ["cat16-theory-exams", "cat16-scenarios-training", "cat16-instructor-checklists"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "aha_cpr", "safd_rp"],
  },
  {
    id: "cat16-scenarios-training",
    categoryId: "cat-16",
    code: "16.13",
    title: "Scenariusze szkoleniowe (Training Drills Bank)",
    shortTitle: "Scenariusze szkoleniowe",
    badge: "Ćwiczenia • Biblioteka Drillów RP",
    standardType: "rp",
    tags: [
      "scenariusze szkoleniowe",
      "drills",
      "ćwiczenia",
      "symulacje",
      "tabletop",
      "pożar",
      "wypadek",
      "HazMat",
      "SAR",
    ],
    summary:
      "Gotowy bank krótkich, powtarzalnych scenariuszy treningowych (20–40 minut) do przeprowadzania na dyżurach i w Akademii SAFD Station 18. Zawiera scenariusze podstawowe, zaawansowane oraz tzw. „Quick Drills” idealne na spokojniejsze godziny na serwerze.",
    photoId: "fire_academy_training",
    basicInfo: [
      "Dobra jednostka nie czeka z nauką na wielki pożar — ćwiczy krótkie scenki w spokojnych momentach zmiany. Regularne 20-minutowe „Company Drills” utrzymują zgranie załogi, sprawdzają radio i budują pewność siebie u rekrutów.",
      "Wszystkie poniższe scenariusze zostały zaprojektowane tak, aby nie wymagały tłumów pozorowanych graczy — wystarczą 2–5 osób i odrobina narracji instruktora na /do.",
      "Każde ćwiczenie kończy się 5-minutowym Hot Wash (3 pytania: Co poszło dobrze? Co poszło źle lub wymaga poprawy? Co zmieniamy następnym razem?).",
    ],
    purpose:
      "Dostarczenie kadrze i dowódcom zmian gotowych, sprawdzonych tematów ćwiczeń podnoszących poziom taktyczny i jakość RP w Station 18.",
    whenToUse: [
      "Podczas codziennych ćwiczeń zmiany (Shift Training / Company Drill).",
      "W trakcie zajęć praktycznych Akademii SAFD oraz szkoleń doskonalących.",
    ],
    equipment: [
      { name: "Standardowe wyposażenie wozu Engine / Rescue / Ambulance" },
      { name: "Kanał treningowy lub lokalna komunikacja (nie zaśmiecaj głównego kanału służb!)" },
      { name: "Krótka karta celów szkoleniowych + notatnik do Hot Wash" },
    ],
    table: {
      caption: "Gotowa biblioteka ćwiczeń (Training Drills) — Station 18",
      headers: ["Nazwa drillu", "Czas", "Min. osób", "Główny cel szkoleniowy"],
      rows: [
        ["D1: Fast Turnout & Size-Up", "15 min", "2–4", "Szybkie wyjście, role na wozie i 15-sekundowy meldunek On Scene"],
        ["D2: Smoke & Backdraft Check", "20 min", "2–4", "Ocena 4 cech dymu, Door Control, zakaz tworzenia Flow Path"],
        ["D3: Single-Vehicle Extrication", "30 min", "3–5", "Blocking, stabilizacja klinami, Try Before You Pry, Peel & Peek"],
        ["D4: MAYDAY / RIT Drill", "25 min", "3–5", "Meldunek LUNAR, cisza radiowa, wysłanie RIT i PAR"],
        ["D5: Awareness Stop-Check", "15 min", "2–4", "Studzienka / HazMat / kabel — odmowa wejścia i wezwanie specjalistów"],
        ["D6: Mass Casualty Mini-Triage", "25 min", "3–6", "Ogłoszenie MCI, wyprowadzenie Zielonych i segregacja START (6 pozoracji)"],
      ],
    },
    flowchart: {
      title: "Cykl przeprowadzenia udanego ćwiczenia zmiany (Company Drill)",
      nodes: [
        { id: "n1", label: "Wybierz 1 konkretny cel (np. „Door Control” lub „Meldunek LUNAR”)", type: "start", yesTo: "n2" },
        { id: "n2", label: "5 min odprawy: zasady bezpieczeństwa, kanał radiowy i rola każdego", type: "process", yesTo: "n3" },
        { id: "n3", label: "15–25 min realnego wykonania scenariusza (z 1–2 utrudnieniami /do)", type: "process", yesTo: "n4" },
        { id: "n4", label: "5 min Hot Wash: Co dobrze? Co do poprawy? Jeden wniosek do służby", type: "process", yesTo: "n5" },
        { id: "n5", label: "Posprzątaj sprzęt, uzupełnij butle/gaśnice i zgłoś pełną gotowość jednostki", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Wybierz jeden główny temat",
        desc: "Nie łącz pożaru, HazMatu, helikoptera i strzelaniny w jedno ćwiczenie dla rekrutów. Skup się na jednym celu, żeby załoga wyszła z wyraźnym nawykiem.",
      },
      {
        title: "2. Wyznacz osobny kanał lub bezpieczny teren",
        desc: "Powiadom pozostałe służby lub Dispatch, jeśli korzystacie z otwartego terenu, żeby nikt nie potraktował ćwiczeń jako prawdziwego alarmu.",
      },
      {
        title: "3. Wstrzymaj trening przy prawdziwym alarmie",
        desc: "Ćwiczenie nigdy nie opóźnia realnego zgłoszenia ratunkowego. Ustal wcześniej, kto zostaje przy sprzęcie, a kto wraca do wozu na alarm.",
      },
    ],
    safety: {
      level: "info",
      title: "Zasady bezpieczeństwa w czasie ćwiczeń",
      items: [
        "W komunikacji zawsze używaj przedrostka „EXERCISE / TRAINING” na początku meldunków ćwiczebnych.",
        "Nie wywołuj realnych panicznych alertów w sieci dla innych frakcji bez uprzedzenia.",
        "Po skończonym ćwiczeniu zawsze odtwórz pełną gotowość wozu (nie zostawiaj pustej wody ani rozładowanego radia!).",
      ],
    },
    rpExample: {
      title: "FiveM RP — 20-minutowe ćwiczenie „D5: Awareness Stop-Check”",
      dispatch: "„TRAINING — symulacja wycieku nieznanej cieczy z przewróconej beczki na parkingu remizy.”",
      radio: [
        "Instructor: „TRAINING, TRAINING: widzisz beczkę z pomarańczowym rombem, kierowca kaszle obok. Co robi Engine 18?”",
        "Crew: „TRAINING: zatrzymujemy się pod wiatr 100 m przed miejscem! Zakładamy lornetkę/zoom, nie dotykamy beczki, wzywamy HazMat i izolujemy teren.”",
      ],
      narrative: [
        "Całe ćwiczenie zajmuje kwadrans w spokojny wieczór, a uczy wszystkich niezwykle ważnego nawyku podchodzenia pod wiatr.",
      ],
      rpNote:
        "Prefiks „TRAINING” na początku meldunku chroni przed zamieszaniem, gdy inni gracze słyszą radio.",
    },
    commonMistakes: [
      "Przeprowadzanie zbyt długich i przekombinowanych ćwiczeń bez jednego jasnego celu.",
      "Pomijanie krótkiego Hot Wash po zakończeniu scenki.",
      "Brak prefiksu „TRAINING” przy próbnym wywołaniu MAYDAY.",
    ],
    relatedIds: ["cat16-practical-exams", "cat16-instructor-checklists", "cat16-comms-training"],
    sourceIds: ["nfpa_1001", "fema_nims", "usfa", "safd_rp"],
  },
  {
    id: "cat16-instructor-checklists",
    categoryId: "cat-16",
    code: "16.14",
    title: "Checklisty instruktorskie (FTO & Academy Evaluation Lists)",
    shortTitle: "Checklisty instruktorskie",
    badge: "Narzędzia • Dla Instruktorów",
    standardType: "rp",
    tags: [
      "checklisty",
      "instruktor",
      "FTO",
      "lista kontrolna",
      "ocena",
      "PPE",
      "SCBA",
      "radio",
      "EMS",
      "akademia",
    ],
    summary:
      "Kompletny zestaw list kontrolnych dla instruktorów i Field Training Officers (FTO) w SAFD Station 18. Gwarantuje, że każdy rekrut przejdzie dokładnie te same kluczowe punkty kontrolne — bez pomijania zasad bezpieczeństwa czy zapominania o ważnych krokach.",
    photoId: "equipment_inspection",
    basicInfo: [
      "Checklisty usuwają czynnik „wydawało mi się, że to omawialiśmy”. Instruktor zaznacza pozycje w trakcie szkolenia i egzaminu w prostej skali: Zaliczone (P — Pass), Wymaga Poprawy (NI — Needs Improvement) lub Niezaliczone (F — Fail / Go-No-Go).",
      "Każda checklista jest krótka i praktyczna — skupia się wyłącznie na obserwowalnych zachowaniach (np. „założył rękawiczki nitrylowe”, „wykonał Buddy Check”, „zgłosił kierunek wiatru”), a nie na ogólnych wrażeniach typu „fajnie gra”.",
      "W Station 18 każdy FTO podpisuje checklistę kandydata (lub zapisuje w panelu/dokumencie frakcji), aby przełożony mógł jednym rzutem oka sprawdzić gotowość nowego strażaka do służby liniowej.",
    ],
    purpose:
      "Standaryzacja szkolenia i egzaminowania między różnymi instruktorami oraz zapewnienie pełnej przejrzystości wymagań dla rekrutów.",
    whenToUse: [
      "Podczas każdego egzaminu praktycznego (16.12) oraz podczas sprawdzania postępów na zmianie próbnej.",
      "Do szybkiego przygotowania stanowiska szkoleniowego przed przyjściem rekrutów.",
    ],
    equipment: [
      { name: "Druk / arkusz cyfrowy z poniższymi listami kontrolnymi" },
      { name: "Dostęp do karty kandydata w dokumentacji frakcji" },
    ],
    table: {
      caption: "Skrócona karta kontrolna instruktora (FTO) — Poziom Podstawowy Station 18",
      headers: ["Obszar", "Kryterium obserwowalne (co musi wykonać kandydat)", "Krytyczne (Go/No-Go)?", "Status"],
      rows: [
        ["Remiza / Wóz", "Zna rozkład schowków, sprawdza butle SCBA, używa Backera przy cofaniu", "Nie", "P / NI / F"],
        ["PPE / SCBA", "Pełne ubranie bez gołej skóry, aktywny PASS, Buddy Check przed wejściem", "TAK", "P / NI / F"],
        ["Łączność", "Plain Text, 15s Size-Up, Echo przy krytycznym rozkazie, MAYDAY + LUNAR", "TAK (MAYDAY)", "P / NI / F"],
        ["Pożarnictwo", "Rozpoznaje cechy dymu/Backdraft, Door Control, niska pozycja, SCBA w Overhaul", "TAK", "P / NI / F"],
        ["Wypadek / Tech.", "Blocking, kamizelka ANSI, stabilizacja, Try Before You Pry, Peel & Peek", "TAK (stabilizacja)", "P / NI / F"],
        ["Technical Awareness", "Odmawia wejścia do studzienki/wody/gruzu bez certyfikatu i wzywa wsparcie", "TAK", "P / NI / F"],
        ["EMS / BLS", "Rękawiczki, Stop the Bleed, RKO/AED z komendą Clear!, zwięzłe MIST", "TAK (AED Clear)", "P / NI / F"],
        ["Współpraca", "Czeka na Scene Secure przy broni, szanuje podział ról i perimetr", "TAK", "P / NI / F"],
      ],
    },
    flowchart: {
      title: "Jak instruktor korzysta z checklisty w praktyce",
      nodes: [
        { id: "n1", label: "Przygotuj listę i przekaż kandydatowi jasne cele przed ćwiczeniem", type: "start", yesTo: "n2" },
        { id: "n2", label: "Obserwuj milcząco (wtrącaj się tylko przy naruszeniu bezpieczeństwa!)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Zaznacz obiektywne statusy (P / NI / F) i zanotuj 1 konkretny przykład zachowania", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy wystąpiło „F” w punkcie krytycznym (Go/No-Go)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Wyjaśnij ryzyko, przećwicz od nowa dany element i zaplanuj ponowne sprawdzenie", type: "warning", yesTo: "n6" },
        { id: "n6", label: "Przekaż podpisany arkusz kandydatowi i archiwizuj w karcie szkoleniowej (16.15)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Przygotowanie stanowiska",
        desc: "Sprawdź przed zajęciami: czy mamy działające radia treningowe, miejsce na placu, ustalone warunki pozoracji i czy inni członkowie wiedzą o ćwiczeniu.",
      },
      {
        title: "2. Notowanie faktów zamiast etykiet",
        desc: "Zamiast pisać „chaotyczny”, napisz: „nie podał ilości powietrza w LUNAR i zapomniał o zapięciu paska hełmu”. Dzięki temu kandydat wie dokładnie, co poprawić.",
      },
      {
        title: "3. Weryfikacja spójności między instruktorami",
        desc: "Raz na jakiś czas kadra FTO powinna wspólnie omówić oceny z ostatnich akademii, aby nikt nie zaniżał ani nie zawyżał poprzeczki.",
      },
    ],
    safety: {
      level: "info",
      title: "Etyka instruktorska",
      items: [
        "Kandydat ma prawo zobaczyć swoją wypełnioną checklistę i zapytać o uzasadnienie każdej uwagi.",
        "Nie zmieniaj wymagań egzaminu w trakcie jego trwania — bądź przewidywalny i uczciwy.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wpis FTO do karty po ćwiczeniu zmiany",
      dispatch: "„Koniec ćwiczenia placowego w Station 18.”",
      radio: [
        "FTO (notatka): „Probie Nowak — Stacja Wypadek: [P] Blocking i kamizelka, [P] Stabilizacja klinami, [NI] Zapomniał o sprawdzeniu słupka pod kątem poduszki powietrznej przed cięciem (Peel & Peek). Omówione, powtórka na kolejnej zmianie.”",
      ],
      narrative: [
        "Krótka, rzeczowa notatka pozwala kolejnej zmianie i drugiemu FTO od razu wiedzieć, co warto jeszcze raz przećwiczyć.",
      ],
      rpNote:
        "Nawet prosta kopia tej tabeli na kanale Discord / arkuszu Google znacząco podnosi porządek i profesjonalizm akademii.",
    },
    commonMistakes: [
      "Wypełnianie checklisty z pamięci dwa dni po egzaminie.",
      "Wpisywanie ogólników zamiast konkretnych zachowań do poprawy.",
      "Ignorowanie oznaczenia Go/No-Go z powodu braku czasu lub sympatii.",
    ],
    relatedIds: ["cat16-practical-exams", "cat16-candidate-evaluation", "cat16-recruit-academy"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "safd_rp"],
  },
  {
    id: "cat16-candidate-evaluation",
    categoryId: "cat-16",
    code: "16.15",
    title: "Ocena kandydata — kryteria końcowe i okres próbny (Probationary Evaluation)",
    shortTitle: "Ocena kandydata",
    badge: "Weryfikacja • Decyzja końcowa",
    standardType: "rp",
    tags: [
      "ocena kandydata",
      "probationary",
      "feedback",
      "DOR",
      "awanse",
      "poprawka",
      "remediation",
      "pass",
      "retest",
      "station 18",
    ],
    summary:
      "Sprawiedliwy i przejrzysty system końcowej oceny rekruta oraz monitorowania jego postępów w okresie próbnym (Probationary Firefighter — „Probie”). Łączy wyniki teorii, egzaminu praktycznego, dyscypliny bezpieczeństwa oraz postawy w zespole i jakości RolePlay.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Końcowa decyzja o przyjęciu kandydata do pełnoprawnej służby w Station 18 nigdy nie powinna zależeć od jednego pytania ani jednego wrażenia. System oceny łączy cztery filary: (1) Bezpieczeństwo i procedury (kluczowy filtr Go/No-Go), (2) Łączność i praca zespołowa, (3) Wiedza teoretyczna i praktyczna (16.11–16.12) oraz (4) Kultura i jakość RolePlay.",
      "Możliwe są trzy jasne werdykty końcowe: PASS (awans na Probationary Firefighter), CONDITIONAL / REMEDIATION (przedłużenie nauki lub konkretny plan poprawy słabszego obszaru + powtórka) oraz NOT RECOMMENDED / FAIL (wyraźny brak postępów lub powtarzające się naruszenia bezpieczeństwa i kultury serwera).",
      "Nawet po zdaniu Akademii rekrut pozostaje przez pewien czas w okresie próbnym (Probationary Phase). W tym czasie zbiera krótkie oceny z realnych wyjazdów (odpowiednik Daily Observation Report — DOR), co zapewnia płynne i wspierające wdrożenie w życie Station 18.",
    ],
    purpose:
      "Zapewnienie obiektywnej, motywującej i bezpiecznej ścieżki oceny rekrutów — chroniącej zespół przed niedoszkoleniem, a jednocześnie dającej każdemu uczciwą szansę rozwoju.",
    whenToUse: [
      "Na podsumowanie Akademii SAFD Station 18.",
      "Na koniec okresu próbnego (Probationary Sign-Off) przed pełnym awansem na Firefighter.",
    ],
    equipment: [
      { name: "Wynik egzaminu teoretycznego (16.11) oraz wypełnione checklisty praktyczne (16.14)" },
      { name: "Krótkie raporty z dyżurów próbnych (DOR / notatki dowódców zmian)" },
    ],
    table: {
      caption: "Matryca końcowej oceny kandydata — SAFD Station 18",
      headers: ["Filar oceny", "Waga / Rola", "Poziom oczekiwany (Pass)", "Sygnał ostrzegawczy (Remediation / Fail)"],
      rows: [
        ["Bezpieczeństwo (Safety)", "Filtr krytyczny (Go/No-Go)", "Przestrzega PPE/SCBA, Stop Work, 2-In/2-Out, granic Awareness", "Lekceważy życie, wchodzi bez SCBA, brawura mimo uwag"],
        ["Teoria i procedury", "Min. 80% + Red Line", "Rozumie podstawy pożaru, ICS, wypadków, EMS i współpracy", "Błędy w pytaniach Red Line lub brak przygotowania"],
        ["Praktyka i łączność", "Egzamin 4 stacji (16.12)", "Spokojne radio Plain Text, CAN/MIST, płynna praca z wozem", "Panika, blokowanie kanału, pomijanie kluczowych kroków"],
        ["Praca zespołowa i RP", "Ocena ciągła FTO", "Słucha poleceń, szanuje inne służby, realistyczne /me /do", "Samowolka (freelancing), brak szacunku, toksyczne zachowanie"],
      ],
    },
    flowchart: {
      title: "Schemat decyzji końcowej dla rekruta",
      nodes: [
        { id: "n1", label: "Zebranie wyników: test (16.11) + tor (16.12) + obserwacja FTO", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy zaliczone wszystkie filary bezpieczeństwa (Go/No-Go) i min. 80% teorii?", type: "decision", yesTo: "n3", noTo: "n5" },
        { id: "n3", label: "Czy kultura RP, dyscyplina i współpraca w zespole są na dobrym poziomie?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "PASS — uroczyste włączenie do Station 18 (Probationary / pełnoprawny Firefighter)", type: "end" },
        { id: "n5", label: "Czy błędy są naprawialne krótkim doszkoleniem?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "REMEDIATION — jasny plan poprawy (1–2 cele) + ponowna weryfikacja przez innego FTO", type: "warning", yesTo: "n2" },
        { id: "n7", label: "FAIL — spokojne, rzeczowe uzasadnienie i ew. zaproszenie na kolejną rekrutację", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozmowa podsumowująca w atmosferze szacunku",
        desc: "Przekaż wynik zawsze najpierw indywidualnie (nie przy całej remizie). Zacznij od konkretnych mocnych stron kandydata, a następnie omów punkty wymagające pracy.",
      },
      {
        title: "2. Zasada „Brak niespodzianek”",
        desc: "Rekrut nie może być zaskoczony oceną negatywną — wszelkie poważniejsze uwagi powinny być komunikowane na bieżąco już w trakcie Akademii i okresu próbnego.",
      },
      {
        title: "3. Plan naprawczy (Remediation)",
        desc: "Jeśli kandydat wymaga poprawki, podaj precyzyjny zakres (np. „powtórz tylko stację łączności MAYDAY i test SCBA”) oraz termin kolejnego podejścia.",
      },
      {
        title: "4. Oficjalny Sign-Off i gratulacje",
        desc: "Po zaliczeniu wszystkich etapów oficjalnie wpisz kandydata w skład zmiany Station 18, podaj mu pierwsze zasady samodzielnej służby i wskaż dalsze możliwości rozwoju (np. szkolenie Technical Rescue, Wildland lub EMT/Paramedic).",
      },
    ],
    safety: {
      level: "info",
      title: "Dlaczego przejrzysta ocena chroni całą frakcję",
      items: [
        "Wspólne, obiektywne kryteria eliminują zarzuty o faworyzowanie lub złą wolę.",
        "Dobrze oceniony i doceniony młody strażak szybko staje się filarem Station 18 i przyszłym instruktorem.",
        "Poważna poprawka lub odmowa przy rażących błędach bezpieczeństwa chroni resztę zespołu podczas prawdziwych wyjazdów.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Rozmowa końcowa po Akademii Station 18",
      dispatch: "„Biuro Captaina w Station 18 — koniec Akademii.”",
      radio: [
        "Captain: „Kowalski, teoria 92%, wszystkie pytania Red Line bezbłędne. Na torze praktycznym świetny spokój w radiu i rewelacyjne MIST. Jedna drobna uwaga z okresu próbnego: pamiętaj o głośniejszym sprawdzaniu klamki przed cięciem auta. Gratuluję — witamy jako Probationary Firefighter w Station 18!”",
      ],
      narrative: [
        "Konkretne docenienie i jedna rzecz do pilnowania w praktyce sprawiają, że rekrut wychodzi ze spotkania zmotywowany i dumny z noszenia munduru.",
      ],
      rpNote:
        "Zawsze kończ okres Akademii krótkim, klimatycznym momentem w grze (wręczenie odznaki / wpis na listę zmiany) — gracze pamiętają takie chwile miesiącami.",
    },
    commonMistakes: [
      "Ocenianie kandydata dopiero na końcu bez bieżącego feedbacku w trakcie szkolenia.",
      "Upublicznianie negatywnej oceny i ośmieszanie rekruta przed całym zespołem.",
      "Brak jasnych kryteriów, co dokładnie trzeba poprawić przed ponownym egzaminem.",
    ],
    relatedIds: ["cat16-recruit-academy", "cat16-theory-exams", "cat16-instructor-checklists"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "usfa", "safd_rp"],
  },
];
