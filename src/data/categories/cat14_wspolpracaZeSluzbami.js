export const CAT14_ARTICLES = [
  {
    id: "cat14-safd-lspd",
    categoryId: "cat-14",
    code: "14.1",
    title: "SAFD i LSPD (Miejska Policja — Los Santos)",
    shortTitle: "SAFD i LSPD",
    badge: "Współpraca • Hybryda USA / RP",
    standardType: "hybrid",
    tags: [
      "LSPD",
      "policja miejska",
      "Los Santos",
      "perimetr",
      "scena bezpieczna",
      "scene not safe",
      "unified command",
      "współpraca",
    ],
    summary:
      "Zasady współdziałania SAFD Station 18 z miejską policją (LSPD) na terenie Los Santos. Obejmuje zabezpieczenie bezpieczeństwa załóg („Scene Safety”), odgradzanie ulic, ochronę dowodów w dochodzeniach pożarowych oraz przekazywanie dowodzenia między strefą zagrożenia i strefą bezpieczeństwa.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): NIE każda z wymienionych w tej kategorii służb (LSPD, LSSD, SAHP, SASPR, osobny EMS) funkcjonuje na każdym serwerze FiveM. W zależności od struktury serwera role policji mogą być połączone w jedną frakcję lub podzielone jurysdykcyjnie — adaptuj procedurę do realnej obsady serwera.",
      "W modelu amerykańskim LSPD (odpowiednik policji miejskiej, np. LAPD) odpowiada za porządek publiczny, ochronę miejsca przestępstwa, ruch drogowy w mieście oraz uzbrojone zagrożenia. SAFD odpowiada za ratowanie życia, gaszenie pożarów, pomoc medyczną i zagrożenia techniczne/HazMat.",
      "Zasada bezwzględna: przy zdarzeniach z udziałem broni palnej, noża, agresywnego tłumu lub podejrzanego ładunku (Active Threat / Assault) SAFD NIE wchodzi na miejsce, dopóki LSPD nie zgłosi wyraźnie „Scene is secure / Cold Zone”.",
    ],
    purpose:
      "Wyznaczenie jasnych granic kompetencji między SAFD i LSPD w środowisku miejskim, zapewniające szybkie i bezpieczne działania bez wzajemnego blokowania dróg dojazdowych czy zacierania śladów.",
    whenToUse: [
      "Każde zdarzenie drogowe, pożar lub interwencja medyczna na terenie jurysdykcji miejskiej Los Santos.",
      "Wezwania wysokiego ryzyka (strzelanina, pobicie, agresywna osoba, podejrzenie podpalenia).",
      "Konieczność zamknięcia ulicy miejskiej, ewakuacji bloku lub kontroli tłumu.",
    ],
    equipment: [
      { name: "Wspólny kanał radiowy / łączność przez Dispatch (Inter-agency Patch)" },
      { name: "Kamizelki odblaskowe ANSI (dla widoczności obu służb przy jezdni)" },
      { name: "Taśmy odgradzające (Fire Line vs Crime Scene Tape)" },
    ],
    flowchart: {
      title: "Schemat współpracy SAFD — LSPD",
      nodes: [
        { id: "n1", label: "Zdarzenie w mieście Los Santos", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy występuje zagrożenie przemocą, bronią lub agresywnym tłumem?", type: "decision", yesTo: "n3", noTo: "n5" },
        { id: "n3", label: "SAFD zatrzymuje się w bezpiecznym Staging Area (2–3 przecznice dalej)", type: "warning", yesTo: "n4" },
        { id: "n4", label: "Czekaj na jednoznaczne potwierdzenie LSPD: „Scene Secure”", type: "process", yesTo: "n5" },
        { id: "n5", label: "LSPD zabezpiecza perimetr zewnętrzny i ruch; SAFD prowadzi strefę ratowniczą", type: "process", yesTo: "n6" },
        { id: "n6", label: "Czy podejrzewane jest podpalenie (Arson) lub przestępstwo?", type: "decision", yesTo: "n7", noTo: "n8" },
        { id: "n7", label: "Zachowaj ślady podczas gaszenia/overhaul; przekaż miejsce śledczym LSPD / Fire Marshal", type: "process", yesTo: "n8" },
        { id: "n8", label: "Wymiana danych do raportów i wspólne otwarcie ulicy po zakończeniu akcji", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Strefowanie wjazdu (Parking Discipline)",
        desc: "Radiowozy LSPD parkują na perymetrze zewnętrznym i blokują pasy ruchu, zostawiając otwarte miejsce bezpośrednio przed budynkiem lub wrakiem dla wozów Engine, Truck i Ambulance.",
      },
      {
        title: "2. Weryfikacja bezpieczeństwa i wejście",
        desc: "Na incydentach kryminalnych LSPD najpierw sprawdza i zabezpiecza obszar. Strażacy nie przekraczają linii wyznaczonej przez policję bez uzgodnienia z dowódcą patrolu.",
      },
      {
        title: "3. Ochrona dowodów (Evidence Preservation)",
        desc: "Podczas akcji ratowniczej lub dogaszania (Overhaul) staraj się nie przenosić niepotrzebnie podejrzanych przedmiotów (kanistry, broń, łuski). Jeśli musisz coś ruszyć dla ratowania życia — poinformuj o tym oficera LSPD.",
      },
      {
        title: "4. Przekazanie informacji i zamknięcie",
        desc: "Po opanowaniu sytuacji dowódcy wymieniają podstawowe dane (liczba poszkodowanych, szpital docelowy, podejrzenia przyczyny) i wspólnie ustalają moment otwarcia drogi.",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo załóg przy wspólnych interwencjach z LSPD",
      items: [
        "Nie wchodź do budynku lub na miejsce strzelaniny bez potwierdzenia „Scene Secure” od policji (chyba że działa dedykowany Rescue Task Force).",
        "Adaptuj procedurę do serwera — jeśli na danym serwerze nie ma podziału LSPD/LSSD, stosuj zasady dla dostępnej policji.",
        "Nie spieraj się na radiu ani przed cywilami — konflikty kompetencyjne rozstrzygają wyłącznie dowódcy zmian (IC / Watch Commander).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pożar lokalu w Mission Row z podejrzeniem podpalenia",
      dispatch:
        "„Engine 18, Truck 18, Ambulance 18, LSPD — zgłoszenie pożaru sklepu w Mission Row. Świadkowie widzieli uciekającą osobę z kanistrem.”",
      radio: [
        "LSPD 1-Adam-12: „Dispatch, jesteśmy na miejscu. Sprawdziliśmy wnętrze od wejścia — brak uzbrojonego sprawcy, teren zabezpieczony. Blokujemy ulicę po obu stronach dla wozów SAFD.”",
        "Engine 18: „Copy LSPD, wjeżdżamy od wschodu. Po ugaszeniu zostawimy tylne drzwi i ślad kanistra nietknięte dla Waszego detektywa i Fire Marshal.”",
      ],
      narrative: [
        "LSPD przejmuje kontrolę nad gapiami i przesłuchuje świadków z bezpiecznego dystansu.",
        "Strażacy gaszą ogień, unikając zalewania i deptania podejrzanych śladów przy kasie bardziej niż jest to konieczne.",
      ],
      rpNote:
        "Pamiętaj: jeśli Twój serwer nie posiada funkcji Fire Marshal, rolę śledczą po pożarze przejmuje policja (LSPD) lub dedykowany inspektor.",
    },
    commonMistakes: [
      "Wjeżdżanie karetką lub Engine prosto w aktywną strefę strzelaniny przed zabezpieczeniem.",
      "Parkowanie radiowozów bezpośrednio przed hydrantem lub bramą wjazdową dla drabiny.",
      "Zalewanie i bezrefleksyjne wyrzucanie dowodów podpalenia przez okno podczas Overhaul.",
    ],
    relatedIds: ["cat14-role-division", "cat14-scene-security", "cat14-unified-command"],
    sourceIds: ["fema_nims", "lafd", "usfa", "safd_rp"],
  },
  {
    id: "cat14-safd-lssd",
    categoryId: "cat-14",
    code: "14.2",
    title: "SAFD i LSSD (Biuro Szeryfa — Blaine County)",
    shortTitle: "SAFD i LSSD",
    badge: "Współpraca • Hybryda USA / RP",
    standardType: "hybrid",
    tags: [
      "LSSD",
      "sheriff",
      "szeryf",
      "Blaine County",
      "Sandy Shores",
      "Paleto Bay",
      "wiejskie",
      "ewakuacja",
      "współpraca",
    ],
    summary:
      "Współdziałanie SAFD z Biurem Szeryfa (LSSD) w rozległych rejonach podmiejskich i wiejskich (Blaine County, Sandy Shores, Grapeseed, Paleto Bay). Skupia się na długim czasie dojazdu, ewakuacjach przy pożarach lasów (Wildland) oraz poszukiwaniach terenowych.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): nie każdy serwer posiada osobne Biuro Szeryfa (LSSD) — w przypadku serwerów z jedną połączoną policją stosuj niniejsze wskazówki do patroli operujących poza centrum miasta.",
      "W realiach południowej Kalifornii (wzorem LACoFD + LASD) szeryf zarządza rozległym hrabstwem, gdzie czas dojazdu wsparcia jest dłuższy, a sieć dróg rzadsza. Dlatego kluczowe jest wczesne ustalenie wspólnego punktu zbiórki (Staging), czytelne oznaczanie dróg ewakuacji oraz wzajemna pomoc na pierwszych minutach.",
      "Podczas dużych pożarów buszu lub lasów (WUI / Wildland) to właśnie zastępcy szeryfa prowadzą powiadamianie mieszkańców i egzekwowanie stref ewakuacji (Evacuation Orders), pozwalając strażakom skupić się na obronie domów i linii gaśniczej.",
    ],
    purpose:
      "Usprawnienie reakcji ratowniczo-porządkowej na rozległych terenach Blaine County, gdzie duże odległości wymagają ścisłej koordynacji patroli szeryfa i jednostek SAFD.",
    whenToUse: [
      "Zdarzenia w Sandy Shores, Grapeseed, Harmony, Paleto Bay i na terenach rolniczych.",
      "Ewakuacje osiedli i domków przy pożarach lasów (Wildland / WUI).",
      "Poszukiwania zaginionych osób (SAR) lub wypadki na nieutwardzonych drogach.",
    ],
    equipment: [
      { name: "Mapy rejonowe i jasne oznaczenie dróg dojazdowych (Ingress/Egress)" },
      { name: "System łączności międzyagencyjnej przez Dispatch lub wspólny kanał Tac" },
      { name: "Megafony w pojazdach do ogłaszania ewakuacji" },
    ],
    flowchart: {
      title: "Schemat współpracy SAFD — LSSD",
      nodes: [
        { id: "n1", label: "Zdarzenie na terenie hrabstwa (Blaine County)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Kto dotarł pierwszy na miejsce?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "LSSD pierwszy: wstępne zabezpieczenie, ocena dymu/ofiar i wyznaczenie drogi dla SAFD", type: "process", yesTo: "n5" },
        { id: "n4", label: "SAFD pierwsze: rozpocznij ratowanie życia, zgłoś potrzebę blokady drogi do Dispatch", type: "process", yesTo: "n5" },
        { id: "n5", label: "Utwórz wspólne dowodzenie (Unified Command) przy dużym pożarze / SAR / ewakuacji", type: "process", yesTo: "n6" },
        { id: "n6", label: "LSSD prowadzi ewakuację mieszkańców i perimetr; SAFD realizuje gaszenie i EMS", type: "process", yesTo: "n7" },
        { id: "n7", label: "Wymiana meldunków i bezpieczny powrót mieszkańców po odwołaniu zagrożenia", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Pierwszy patrol jako „oczy i uszy”",
        desc: "Na wsi zastępca szeryfa często dociera pierwszy. Krótka informacja radiowa o kolorze dymu, przejezdności drogi szutrowej czy liczbie ofiar oszczędza strażakom cenne minuty.",
      },
      {
        title: "2. Organizacja tras wjazdowych (Ingress / Egress)",
        desc: "W rejonach o jednej drodze dojazdowej (np. ślepe uliczki w Paleto Forest) LSSD pilnuje, aby uciekający mieszkańcy nie zablokowali wjazdu wozów gaśniczych (Brush / Engine / Water Tender).",
      },
      {
        title: "3. Ewakuacje przy pożarach lasów (Wildland)",
        desc: "SAFD określa strefy zagrożenia (Evacuation Warning vs Mandatory Evacuation Order) na podstawie wiatru i rozwoju ognia. LSSD realizuje powiadamianie „od drzwi do drzwi” i kieruje ruchem.",
      },
      {
        title: "4. Dokumentacja i zakończenie",
        desc: "Zawsze potwierdzaj wspólnie z LSSD, że wszystkie ewakuowane sektory są puste i bezpieczne przed wycofaniem blokad drogowych.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia na terenach wiejskich",
      items: [
        "Wąskie drogi bez hydrantów — radiowozy LSSD muszą zostawiać zatoczki dla cystern wodnych (Water Tender).",
        "W rejonach pozamiejskich mogą występować „martwe strefy” radiowe — potwierdzaj kluczowe rozkazy.",
        "Dostosuj nazewnictwo do swojego serwera RP, jeśli hrabstwo obsługuje jedna frakcja policyjna.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pożar zarośli zbliżający się do domów w Sandy Shores",
      dispatch:
        "„Brush 18, Engine 18, Water Tender 18, LSSD — duży pożar suchych traw przy wschodnim wjeździe do Sandy Shores, silny wiatr w stronę zabudowań.”",
      radio: [
        "LSSD 2-Charlie-14: „SAFD, tu LSSD. Jestem na Algonquin Blvd, płomienie przeskakują rów 200 m od pierwszych przyczep. Zaczynamy informować mieszkańców, którą drogą ewakuować?”",
        "Battalion 18: „Copy LSSD, przejmujemy Unified Command. Wysyłajcie mieszkańców na zachód w stronę Senora Fwy. Zostawcie północny pas wolny dla Water Tender 18!”",
      ],
      narrative: [
        "Zastępcy szeryfa jeżdżą od domu do domu z sygnałem dźwiękowym i megafonem, kierując cywilów z dala od dymu.",
        "Strażacy ustawiają linię obrony budynków (Structure Protection) i prowadzą dowóz wody wahadłowy bez korkowania się na wjeździe.",
      ],
      rpNote:
        "Krótkie, czytelne kierunki świata (północ/południe/wschód/zachód) znacząco ułatwiają koordynację między SAFD i LSSD na otwartym terenie.",
    },
    commonMistakes: [
      "Brak wydzielonego pasa dla cystern wodnych (Water Tender) podczas pożaru bez hydrantów.",
      "Samodzielne wprowadzanie strażaków w rejon ewakuacji kryminalnej zamiast delegowania tego policji.",
      "Kierowanie ewakuowanych cywilów w tę samą stronę, z której nadjeżdżają wozy strażackie.",
    ],
    relatedIds: ["cat14-safd-saspr", "cat14-unified-command", "cat14-role-division"],
    sourceIds: ["lacofd", "calfire", "fema_nims", "safd_rp"],
  },
  {
    id: "cat14-safd-sahp",
    categoryId: "cat-14",
    code: "14.3",
    title: "SAFD i SAHP (Policja Autostradowa — Highway Patrol)",
    shortTitle: "SAFD i SAHP",
    badge: "Współpraca • Traffic Incident Mgmt",
    standardType: "hybrid",
    tags: [
      "SAHP",
      "highway patrol",
      "autostrada",
      "TIM",
      "blocking",
      "objazd",
      "karambol",
      "bezpieczeństwo drogowe",
    ],
    summary:
      "Zasady wspólnych działań na drogach szybkiego ruchu i autostradach (Great Ocean Hwy, Senora Fwy, Olympic Fwy, Del Perro Fwy) wzorowane na amerykańskich wytycznych TIM (Traffic Incident Management). Skupia się na ochronie strażaków przed uderzeniem pędzących pojazdów.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): nie wszystkie serwery posiadają wydzielone SAHP (odpowiednik kalifornijskiego CHP). Jeśli na Twoim serwerze autostrady obsługuje LSPD lub LSSD, stosuj tę samą procedurę drogową.",
      "Autostrada to jedno z najbardziej śmiertelnych miejsc pracy ratowników — w USA potrącenia przez przejeżdżające auta (Struck-By) należą do najczęstszych przyczyn śmierci strażaków i policjantów. Dlatego najważniejszym elementem współpracy z SAHP jest koncepcja „Quick Clearance & Safe Blocking”.",
      "Wozy strażackie ustawiają się ukośnie pod kątem (Fend-Off / Blocking Position) jako tarcza fizyczna dla strefy roboczej, natomiast SAHP zapewnia wczesne ostrzeganie (Advance Warning) kilkaset metrów wcześniej, kierowanie ruchem, pełne zamknięcie jezdni oraz śledztwo powypadkowe.",
    ],
    purpose:
      "Maksymalizacja ochrony ratowników przed potrąceniem na autostradzie oraz szybkie, bezpieczne udrożnienie trasy po zakończeniu akcji ratowniczej.",
    whenToUse: [
      "Wypadek drogowy, dachowanie lub pożar pojazdu na autostradzie lub ekspresówce.",
      "Wyciek paliwa, ładunek ciężarówki na jezdni lub karambol.",
      "Konieczność lądowania śmigłowca medycznego (Air Rescue / HEMS) bezpośrednio na autostradzie.",
    ],
    equipment: [
      { name: "Kamizelki odblaskowe o wysokiej widoczności (ANSI Class 2/3) — bezwzględny wymóg!" },
      { name: "Pachołki drogowe, flary LED (zamiast ogniowych przy wycieku paliwa!) i tablice świetlne" },
      { name: "Wóz strażacki ustawiony w pozycji Blocking (koła skręcone w stronę od strefy roboczej)" },
    ],
    flowchart: {
      title: "Schemat współpracy SAFD — SAHP na autostradzie",
      nodes: [
        { id: "n1", label: "Wypadek / pożar na drodze szybkiego ruchu", type: "start", yesTo: "n2" },
        { id: "n2", label: "Ustaw pierwszy wóz ukośnie (Blocking) + włącz światła ostrzegawcze + załóż kamizelkę ANSI", type: "process", yesTo: "n3" },
        { id: "n3", label: "Czy ruch jest wystarczająco spowolniony i bezpieczny?", type: "decision", yesTo: "n5", noTo: "n4" },
        { id: "n4", label: "SAHP wdraża Traffic Break lub pełne zamknięcie pasów / zjazdu przed zdarzeniem", type: "warning", yesTo: "n5" },
        { id: "n5", label: "SAFD prowadzi ratownictwo techniczne / gaszenie / EMS pod osłoną wozu", type: "process", yesTo: "n6" },
        { id: "n6", label: "Czy planowane jest lądowanie śmigłowca na jezdni?", type: "decision", yesTo: "n7", noTo: "n8" },
        { id: "n7", label: "Pełne zamknięcie obu kierunków przez SAHP przed podejściem Air Rescue", type: "process", yesTo: "n8" },
        { id: "n8", label: "Quick Clearance: usunięcie wraków (laweta), sprzątnięcie jezdni, otwarcie pasów", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Bezpieczne ustawienie (Blocking) i widoczność",
        desc: "Kierowca Engine/Rescue ustawia wóz 15–30 m przed wrakiem pod kątem ok. 20–30°, ze skręconymi przednimi kołami na zewnątrz strefy roboczej (w razie uderzenia z tyłu wóz nie wjedzie w ratowników).",
      },
      {
        title: "2. Traffic Break i wczesne ostrzeganie",
        desc: "SAHP rozkłada zwężenie pasa dużo wcześniej (stożki, radiowóz na szczycie wzniesienia / przed zakrętem) albo wykonuje manewr Traffic Break (kontrolowane spowalnianie wszystkich pasów).",
      },
      {
        title: "3. Zakaz używania flar ogniowych przy paliwie",
        desc: "Gdy z wraku wycieka benzyna lub gaz, na jezdni wolno stosować wyłącznie flary LED lub pachołki — nigdy otwartych flar ogniowych!",
      },
      {
        title: "4. Szybkie udrożnienie (Quick Clearance)",
        desc: "Gdy poszkodowani zostaną zabrani, priorytetem jest szybkie przywrócenie płynności ruchu (korki są częstą przyczyną wypadków wtórnych na końcu zatoru).",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasada Zero-Trust na autostradzie",
      items: [
        "NIGDY nie odwracaj się plecami do nadjeżdżającego ruchu bez wyznaczonego obserwatora.",
        "Nie wchodź na czynne pasy ruchu — poproś SAHP o pełne wstrzymanie ruchu (Traffic Stop/Break).",
        "Przy pożarze na jezdni lub wycieku paliwa NIE używaj ogniowych flar drogowych.",
        "Zawsze zakładaj kamizelkę odblaskową ponad umundurowaniem (jeśli nie wchodzisz w bezpośrednią strefę ognia).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Dachowanie busa na Great Ocean Highway",
      dispatch:
        "„Engine 18, Rescue 18, Ambulance 18, SAHP — dachowanie busa na Great Ocean Hwy na wysokości Chumash, pas południowy zablokowany.”",
      radio: [
        "SAHP 304: „Dispatch, SAHP on scene. Zamykam oba pasy południowe za pomocą Traffic Break 300 m przed zakrętem. Zostawiam prawy pas wolny do wjazdu SAFD.”",
        "Engine 18: „SAHP, dzięki za blokadę! Ustawiamy Engine 18 w pozycji Fend-Off 20 m przed busem, proszę utrzymać zamknięcie również podczas startu śmigłowca — potrzebujemy lądowiska na jezdni.”",
      ],
      narrative: [
        "SAHP działa przed zakrętem, aby żaden rozpędzony kierowca nie wpadł niespodziewanie na pracujących ratowników.",
        "Po zabezpieczeniu i wycięciu poszkodowanego obydwie służby sprawnie koordynują odlot i szybkie uprzątnięcie trasy.",
      ],
      rpNote:
        "Jeśli na Twoim serwerze nie ma SAHP, poproś LSPD lub LSSD o utworzenie analogicznej blokady przed zakrętem lub szczytem wzniesienia.",
    },
    commonMistakes: [
      "Brak osłony wozem strażackim (Blocking Position) i praca bez kamizelek odblaskowych.",
      "Rozkładanie pachołków 5 metrów za wrakiem zamiast w bezpiecznej odległości przed nim.",
      "Używanie otwartych flar ogniowych w pobliżu wyciekającego paliwa.",
      "Przechodzenie przez czynne pasy autostrady bez wstrzymania ruchu przez policję.",
    ],
    relatedIds: ["cat14-scene-security", "cat14-role-division", "cat14-mass-casualty"],
    sourceIds: ["fema_nims", "usfa", "calfire", "safd_rp"],
  },
  {
    id: "cat14-safd-saspr",
    categoryId: "cat-14",
    code: "14.4",
    title: "SAFD i SASPR (Straż Parków i Lasów — Park Rangers)",
    shortTitle: "SAFD i SASPR",
    badge: "Współpraca • Tereny Zielone / RP",
    standardType: "hybrid",
    tags: [
      "SASPR",
      "park rangers",
      "rangerzy",
      "parki",
      "lasy",
      "Mount Chiliad",
      "Raton Canyon",
      "wildland",
      "SAR",
    ],
    summary:
      "Współdziałanie SAFD ze służbą parków stanowych (SASPR — San Andreas State Park Rangers) w rezerwatach, lasach, na szlakach górskich i nad jeziorami. Rangerzy wnoszą bezcenną znajomość lokalnych szlaków, zamykania stref leśnych oraz przepisów ochrony przyrody.",
    photoId: "mountain_sar_helicopter",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): służba SASPR występuje tylko na części serwerów RolePlay. Jeśli na Twoim serwerze jej nie ma, zadania te przejmują LSSD/policja oraz zespoły leśne/SAR SAFD.",
      "W realiach amerykańskich Park Rangers (np. California State Parks / National Park Service) łączą kompetencje porządkowe, znajomość topografii terenu chronionego oraz pierwsze reagowanie w przypadku wypadków turystów czy pożarów traw.",
      "Podczas wspólnych akcji w lasach (Mount Chiliad, Paleto Forest, Raton Canyon, Chiliad Wilderness) SAFD odpowiada za taktykę gaśniczą i ratownictwo medyczne, natomiast SASPR prowadzi nawigację po wąskich szlakach, blokadę wejść na szlaki, kontakt z turystami oraz obsługę wątków przyrodniczych (np. agresywne dzikie zwierzęta lub nielegalne ogniska).",
    ],
    purpose:
      "Wykorzystanie lokalnej wiedzy terenowej SASPR do szybszego dotarcia do poszkodowanych, skutecznej ochrony przyrody i bezpiecznego zamknięcia terenów leśnych w czasie zagrożenia.",
    whenToUse: [
      "Wypadki turystów, wspinaczy lub rowerzystów na szlakach w parkach stanowych.",
      "Pożary lasów, nielegalne ogniska oraz zadymienia w rejonach chronionych.",
      "Zaginięcia osób w lasach i kanionach (operacje Wilderness SAR).",
      "Incydenty na jeziorach lub brzegach rzek na terenie rezerwatów (np. Alamo Sea, Cassidy Creek).",
    ],
    equipment: [
      { name: "Terenowe pojazdy (4x4 / UTV) do poruszania się po szlakach" },
      { name: "Mapy szlaków z nazwami punktów orientacyjnych (Trail Markers)" },
      { name: "Łączność radiowa odporna na osłabienie sygnału w kanionach" },
    ],
    flowchart: {
      title: "Schemat współpracy SAFD — SASPR",
      nodes: [
        { id: "n1", label: "Zdarzenie w lesie, górach lub rezerwacie przyrody", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy na miejscu lub w pobliżu są jednostki SASPR?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "SASPR wskazuje najszybszy dojazd 4x4, zamyka szlaki i prowadzi wywiad z turystami", type: "process", yesTo: "n5" },
        { id: "n4", label: "SAFD samodzielnie uruchamia rozpoznanie terenowe / informuje LSSD o braku SASPR", type: "process", yesTo: "n5" },
        { id: "n5", label: "Połączone działania (Unified Command): SAFD = ogień/EMS/rescue, SASPR = dostęp/ochrona/porządek", type: "process", yesTo: "n6" },
        { id: "n6", label: "Ewakuacja poszkodowanego / opanowanie pożaru i ocena zagrożeń przyrodniczych", type: "process", yesTo: "n7" },
        { id: "n7", label: "Zwolnienie szlaku lub utrzymanie zamknięcia z tablicami ostrzegawczymi", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Lokalny przewodnik (Local Knowledge)",
        desc: "Poproś SASPR o wskazanie bram pożarowych (Fire Gates), kluczy do szlabanów oraz odcinków, którymi w ogóle przejedzie pojazd 4x4 bez zaklinowania.",
      },
      {
        title: "2. Zamknięcie szlaków i ochrona turystów",
        desc: "Kiedy SAFD gasi pożar lub sprowadza rannego wciągarką, SASPR wstrzymuje ruch pieszy i rowerowy na wejściach do parku.",
      },
      {
        title: "3. Ochrona dowodów przy pożarach lasu",
        desc: "Jeśli podejrzewane jest nielegalne ognisko lub celowe podpalenie w lesie, SAFD chroni punkt zapłonu (Point of Origin) i przekazuje miejsce śledczym / SASPR.",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo na terenach parkowych",
      items: [
        "W przypadku zgłoszenia zagrożenia ze strony dzikiego zwierzęcia (np. puma/kuguar na szlaku) SAFD pozostaje z tyłu, zabezpieczając drogę odwrotu — nie próbuj odławiać zwierzęcia.",
        "Nie forsuj zamkniętych bramek terenowych bez kontaktu z zarządcą/SASPR — możesz uszkodzić wóz.",
        "Zawsze zostawiaj informacje w bazie Trailhead, dokąd i w ile osób ruszasz w głąb lasu.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Nielegalne ognisko wywołujące pożar w Paleto Forest",
      dispatch:
        "„Brush 18, Patrol 18, SASPR — zgłoszenie dymu w pobliżu punktu widokowego w Paleto Forest. Możliwa obecność obozowiska.”",
      radio: [
        "SASPR 42: „SAFD, tu SASPR. Otwieram szlaban pożarowy od drogi północnej, teren przejezdny wyłącznie dla 4x4 (Brush/Patrol). Na miejscu widać resztki ogniska i 3 ha suchych krzewów.”",
        "Brush 18: „Copy SASPR! Zostawiamy ciężkie Engine na asfalcie, wjeżdżamy Brush 18 z Twoim pilotem. Proszę o zamknięcie szlaku dla rowerzystów.”",
      ],
      narrative: [
        "SASPR ułatwia dojazd do trudnego punktu i rozmawia z turystami, którzy próbowali uciec przed dymem.",
        "SAFD zabezpiecza strefę ogniem przy użyciu LCES oraz linii gaśniczej z wozu terenowego Brush.",
      ],
      rpNote:
        "Jeśli na Twoim serwerze nie ma frakcji SASPR, świetnie odegra ją LSSD w pojeździe terenowym lub jednostka patrolowa SAFD.",
    },
    commonMistakes: [
      "Próba wjechania ciężkim wozem drogowym na stromy, nieutwardzony szlak bez konsultacji z rangerem.",
      "Brak zamknięcia wejść na szlaki — przypadkowi turyści wchodzący w strefę pożaru lub pracującego wirnika śmigłowca.",
      "Zadeptanie miejsca powstania pożaru (Point of Origin) przed dokumentacją.",
    ],
    relatedIds: ["cat14-safd-lssd", "cat14-unified-command", "cat14-role-division"],
    sourceIds: ["calfire", "nwcg_lces", "fema_nims", "safd_rp"],
  },
  {
    id: "cat14-safd-ems",
    categoryId: "cat-14",
    code: "14.5",
    title: "SAFD i EMS (Wspólne działania medyczne i transport)",
    shortTitle: "SAFD i EMS",
    badge: "Współpraca • EMS / Transport",
    standardType: "hybrid",
    tags: [
      "EMS",
      "karetka",
      "paramedic",
      "EMT",
      "handover",
      "MIST",
      "przekazanie pacjenta",
      "transport",
      "SAFD",
    ],
    summary:
      "Procedura współdziałania załóg strażackich (First Responder / Engine / Rescue) z osobnym zespołem EMS / pogotowiem ratunkowym (jeśli na serwerze FiveM EMS funkcjonuje jako odrębna frakcja lub osobny wydział). Obejmuje schemat przekazania pacjenta (Handover) i rolę wsparcia przy noszach i RKO.",
    photoId: "veh_ambulance",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): w USA (np. LAFD, LACoFD) ratownictwo medyczne bardzo często należy bezpośrednio do straży pożarnej (Fire-Based EMS). Na serwerach FiveM jednak spotyka się oba modele: połączony (SAFD ma własne Ambulance) albo rozdzielony (osobne EMS / SAMS / Pillbox Hospital). Ten SOP reguluje współpracę obu zespołów.",
      "Strażacy na pierwszym wozie (Engine/Truck) często docierają przed karetką i rozpoczynają działania krytyczne (drożność dróg oddechowych, ucisk krwotoku, RKO i AED). Gdy przybywa zespół wyższego poziomu (Paramedic / Ambulance), przejmuje odpowiedzialność kliniczną po krótkim, ustrukturyzowanym raporcie.",
      "Zasada płynności: strażacy NIE odchodzą nagle, przerywając uciśnięcia klatki piersiowej! Pomagają dokończyć cykl RKO, przenoszą pacjenta na nosze (Lifting Assistance), a przy krytycznym pacjencie jeden strażak może pełnić rolę kierowcy karetki (Rider / Driver), aby obaj ratownicy EMS mogli pracować z tyłu.",
    ],
    purpose:
      "Zapewnienie ciągłości opieki nad pacjentem bez strat czasowych przy przekazaniu (Transfer of Care) oraz maksymalnie bezpieczne i sprawne wsparcie fizyczne dla załogi karetki.",
    whenToUse: [
      "Każda interwencja medyczna, gdzie straż (Engine/Rescue) współpracuje z karetką (SAFD Ambulance lub zewnętrznym EMS).",
      "Nagłe zatrzymanie krążenia (NZK), ciężki uraz, udar lub wypadek komunikacyjny.",
      "Zdarzenie masowe wymagające koordynacji wielu karetek (Transportation Group).",
    ],
    equipment: [
      { name: "Torba medyczna First Responder / AED (na wozach Engine / Rescue)" },
      { name: "Nosze transportowe, deska ortopedyczna lub płachta ewakuacyjna (MegaMover)" },
      { name: "Karta pacjenta / zwięzły schemat raportu ustnego (np. MIST lub SBAR)" },
    ],
    flowchart: {
      title: "Schemat przekazania pacjenta (Transfer of Care)",
      nodes: [
        { id: "n1", label: "Engine / First Responder na miejscu przed karetką", type: "start", yesTo: "n2" },
        { id: "n2", label: "Ocena ABCDE, kontrola krwotoków, RKO/AED lub tlenoterapia (wg uprawnień)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Przyjazd zespołu EMS / Paramedic — ciągłość działań bez przerywania RKO", type: "process", yesTo: "n4" },
        { id: "n4", label: "Zwięzłe przekazanie raportu (wiek, mechanizm, objawy, podjęte działania, czas)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy wymagana jest pomoc przy noszach / RKO w drodze do karetki?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Załoga Engine zapewnia pomoc w zniesieniu, zabezpieczeniu i załadunku", type: "process", yesTo: "n7" },
        { id: "n7", label: "EMS przejmuje pacjenta i potwierdza szpital docelowy; Engine odnotowuje czas przekazania", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Pierwsza stabilizacja (Zero Pause)",
        desc: "Natychmiast zaadresuj stany bezpośrednio zagrażające życiu (masywne krwotoki, brak oddechu). Zapisz godzinę rozpoczęcia RKO oraz liczbę ewentualnych wyładowań AED.",
      },
      {
        title: "2. Krótki raport przekazania (Handover — MIST)",
        desc: "Gdy ratownicy EMS podchodzą do pacjenta, przekaż im w 20–30 sekund kluczowe fakty: M (Mechanism — co się stało), I (Injuries — stwierdzone urazy), S (Signs — parametry, przytomność, oddech), T (Treatments — co zrobiono i kiedy).",
      },
      {
        title: "3. Współpraca przy transporcie (Lift Assist)",
        desc: "Dwie osoby z EMS nie zawsze bezpiecznie zniosą pacjenta z 3. piętra lub po stromym nasypie. Strażacy zabezpieczają ciężar, prowadzą asekurację i usuwają przeszkody na klatce schodowej.",
      },
      {
        title: "4. Dokumentacja i czyszczenie",
        desc: "Po odjeździe karetki uzupełnij zużyte materiały w torbie medycznej, odkaź ręce i sprzęt oraz zanotuj jednostkę EMS, która przejęła pacjenta.",
      },
    ],
    safety: {
      level: "info",
      title: "Higiena i komunikacja kliniczna",
      items: [
        "Stosuj pełne środki ochrony przed zakażeniem (rękawiczki nitrylowe, ochrona oczu przy krwotokach).",
        "Nie przekraczaj swojego zakresu kompetencji (EMT/First Responder vs Paramedic) — nie sugeruj leków, jeśli nie masz uprawnień.",
        "Nie zostawiaj zużytych opatrunków ani igieł na miejscu akcji (pojemniki Biohazard / Sharps).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Zatrzymanie krążenia w biurze, przekazanie z Engine do SAMS/Ambulance",
      dispatch:
        "„Engine 18, SAMS Medic 4 — nieprzytomny mężczyzna 55 lat, brak oddechu w biurze przy Alta St. Ochrona zaczęła uciśnięcia.”",
      radio: [
        "Engine 18: „SAMS Medic 4, tu Engine 18. Pacjent w lobby, prowadzimy RKO, AED założyło elektrody — 1 wyładowanie przed 2 minutami. Czekamy na Was z noszami przy głównym wejściu.”",
      ],
      narrative: [
        "Załoga Engine 18 nie przerywa uciśnięć w momencie otwarcia drzwi przez Medic 4 — zmiana następuje dopiero po zakończonym cyklu.",
        "Dowódca Engine przekazuje szybki raport MIST, a następnie dwaj strażacy pomagają bezpiecznie przenieść pacjenta do karetki i otwierają przejazd.",
      ],
      rpNote:
        "W FiveM RP krótki raport MIST („wiek, co się stało, od kiedy RKO, ile wyładowań AED, co podano”) robi ogromne wrażenie profesjonalizmu i oszczędza czas obu frakcji.",
    },
    commonMistakes: [
      "Przerwanie RKO na minutę w momencie przyjazdu karetki, aby „podać raport”.",
      "Chaotyczne przekazywanie pacjenta przez 4 różne osoby naraz.",
      "Brak pomocy fizycznej przy znoszeniu pacjenta z piętra lub wąskiego miejsca.",
      "Niesprecyzowanie, czy na miejscu zostaje jakaś rodzina wymagająca informacji.",
    ],
    relatedIds: ["cat14-role-division", "cat14-info-transfer", "cat14-mass-casualty"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "lafd", "safd_rp"],
  },
  {
    id: "cat14-safd-dispatch",
    categoryId: "cat-14",
    code: "14.6",
    title: "SAFD i Dispatch (Centrum Dyspozytorskie / 911)",
    shortTitle: "SAFD i Dispatch",
    badge: "Współpraca • Komunikacja / RP",
    standardType: "hybrid",
    tags: [
      "dispatch",
      "dyspozytor",
      "911",
      "CAD",
      "alarmowanie",
      "statusy",
      "radio",
      "en route",
      "on scene",
      "plain text",
    ],
    summary:
      "Zasady współdziałania jednostek SAFD Station 18 z dyspozytorem (Dispatch / 911 Communications Center). Precyzuje obieg informacji od przyjęcia zgłoszenia, przez zmianę statusów (En Route, On Scene, Under Control), aż po prośbę o posiłki i obsługę w systemie CAD lub w warunkach braku żywego dyspozytora RP.",
    photoId: "fire_dispatch",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): nie każdy serwer posiada żywego gracza w roli Dispatch 24/7. Gdy dyspozytor jest aktywny, utrzymuj pełną dyscyplinę radiową. Gdy go brakuje — funkcję koordynacji podstawowej tymczasowo przejmuje najwyższy rangą dowódca (Battalion / Shift Supervisor) z zachowaniem przejrzystych komunikatów do pozostałych służb.",
      "Dispatch jest centralnym punktem nerwowym każdej akcji: przyjmuje zgłoszenie (wywiad 911), nadaje priorytet, dobiera siły i środki (Alarm Assignment), śledzi statusy oraz zapewnia połączenie między SAFD, policją, EMS, gazownią i szpitalami.",
      "Naczelną zasadą pracy z Dispatch jest zwięzłość i Plain Text (jasny, potoczny język wg NIMS — bez kodów cyfrowych mylących inne agencje). Każdy meldunek musi pozwolić dyspozytorowi błyskawicznie zapisać czas i fakt w dzienniku zdarzeń (CAD / Incident Log).",
    ],
    purpose:
      "Utrzymanie czystego kanału komunikacji, dokładnej historii czasowej zdarzenia (Timestamps) i sprawnego dysponowania posiłków bez powtórzeń i nieporozumień.",
    whenToUse: [
      "Każdy wyjazd służbowy od momentu ogłoszenia alarmu do powrotu do remizy (In Quarters).",
      "Zmiana statusu jednostki, raport z przyjazdu (Size-Up) i prośba o dodatkowe zasoby.",
      "Wprowadzenie priorytetu radiowego (Emergency Traffic / MAYDAY).",
    ],
    equipment: [
      { name: "Radio pokładowe oraz przenośne (przycisk awaryjny Emergency Button)" },
      { name: "System CAD / MDT (jeśli obecny na serwerze FiveM)" },
      { name: "Szablon komunikacji Plain Text i meldunków CAN" },
    ],
    flowchart: {
      title: "Cykl komunikacji SAFD — Dispatch",
      nodes: [
        { id: "n1", label: "Zgłoszenie 911 → Alarm dla Station 18 (co, gdzie, zagrożenia)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Potwierdzenie i wyjazd: „Engine 18 En Route”", type: "process", yesTo: "n3" },
        { id: "n3", label: "Przyjazd i pierwszy raport: „Engine 18 On Scene” + krótki Size-Up + przejęcie Command", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy wymagane są dodatkowe służby / wsparcie (LSPD, HazMat, EMS, 2nd Alarm)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "IC prosi Dispatch konkretnie o typ zasobu i lokalizację Staging Area", type: "process", yesTo: "n6" },
        { id: "n6", label: "Aktualizacje postępów (Search All Clear, Fire Under Control, Loss Stopped)", type: "process", yesTo: "n7" },
        { id: "n7", label: "Zwolnienie jednostek („Available”) i powrót do remizy („In Quarters”)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Pierwsze przyjęcie i potwierdzenie alarmu",
        desc: "Odpowiadaj jasno i krótko: identyfikator + status (np. „Engine 18, responding”). Nie czytaj na głos całej dyspozycji — potwierdzasz tylko gotowość i ewentualny brak obsady.",
      },
      {
        title: "2. Standardowe znaczniki czasu (Timestamps)",
        desc: "Dispatch rejestruje kluczowe momenty: En Route, On Scene, Command Established, Primary Search Clear, Under Control, Unit Available. Pomoże to w późniejszych raportach i analizie czasu reakcji.",
      },
      {
        title: "3. Jak prosić o inne służby przez Dispatch",
        desc: "Jeśli LSPD nie nasłuchuje tego samego kanału, używaj dyspozytora jako mostu: podaj kto, gdzie ma dojechać, czego oczekujesz i gdzie jest bezpieczne wejście.",
      },
      {
        title: "4. Brak żywego dyspozytora (Tryb RP)",
        desc: "Gdy na serwerze nie ma gracza w roli Dispatch, komunikuj krótkie statusy na kanale ogólnym służb (np. „Engine 18 → Station 18, wyjazd na...” lub „LSPD, potrzebujemy blokady drogi przy...”).",
      },
    ],
    safety: {
      level: "info",
      title: "Dyscyplina kanału przy pracy z Dispatch",
      items: [
        "W chwili komunikatu MAYDAY lub Emergency Traffic WSZYSCY natychmiast milkną — pierwszeństwo ma zagrożony strażak i IC.",
        "Używaj Plain Text (zamiast tajemniczych kodów 10-xx, które różnią się między służbami).",
        "Nie zgaduj informacji — mów krótko, co rzeczywiście widzisz.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wzorcowa wymiana z Dispatch podczas pożaru domu",
      dispatch:
        "„Station 18 — Structure Fire, 412 Grove Street. Zgłoszenie gęstego dymu z dachu, możliwe osoby w środku. Przydzielone: Engine 18, Truck 18, Rescue 18, Battalion 18.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 en route.”",
        "Engine 18: „Dispatch, Engine 18 on scene 412 Grove. Parterowy budynek mieszkalny, aktywny ogień z okna od strony Alpha. Przejmuję Grove Command, przechodzimy do ataku wewnętrznego. Proszę o LSPD do kontroli tłumu.”",
        "Dispatch: „Copy Grove Command, LSPD powiadomione. Czas przyjazdu zanotowany, przypominam o timerze 10 min.”",
      ],
      narrative: [
        "Dispatch prowadzi chronologię (timer co 10–15 minut przypominający IC o raportach PAR / postępach).",
        "W razie nieobecności dyspozytora te same zwięzłe zdania trafiają na kanał dowodzenia między dowódcami.",
      ],
      rpNote:
        "Dobry Dispatch na serwerze FiveM potrafi całkowicie odmienić klimat gry — szanuj jego czas, nie zasypując go monologami.",
    },
    commonMistakes: [
      "Mówienie w jednym oddechu przez 30 sekund bez przerwy (blokowanie kanału).",
      "Brak podania własnego znaku wywoławczego na początku i końcu ważnego rozkazu.",
      "Używanie kodów cyfrowych (10-kodów), których nie rozumie druga służba.",
      "Zapominanie o zgłoszeniu powrotu jednostki do gotowości (Available).",
    ],
    relatedIds: ["cat14-info-transfer", "cat14-joint-operations", "cat14-role-division"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
  {
    id: "cat14-joint-operations",
    categoryId: "cat-14",
    code: "14.7",
    title: "Wspólne działania (Joint Multi-Agency Operations)",
    shortTitle: "Wspólne działania",
    badge: "Operacje • Hybryda USA / RP",
    standardType: "hybrid",
    tags: [
      "joint operations",
      "wspólne działania",
      "multi-agency",
      "interoperacyjność",
      "staging",
      "bezpieczeństwo",
      "NIMS",
    ],
    summary:
      "Ogólna rama operacyjna dla akcji, w których biorą udział dwie lub więcej służby równocześnie (SAFD + policja + EMS + wsparcie cywilne). Ujednolica strefowanie, dyscyplinę parkowania, wzajemny szacunek dowódców oraz unikanie dublowania poleceń.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): dopasuj zakres wspólnych działań do faktycznej listy frakcji obecnych na danym serwerze. Nawet jeśli na serwerze działają tylko 2 służby (np. policja + straż/EMS), poniższe zasady pozostają w pełni aktualne.",
      "W systemie NIMS (National Incident Management System) kluczowym celem jest interoperacyjność: niezależnie od koloru munduru i logotypu na drzwiach, wszystkie służby posługują się wspólnym językiem (Plain Text), jedną strukturą sektorów i jasnymi strefami bezpieczeństwa.",
      "Najczęstszym źródłem tarcia podczas wspólnych akcji nie jest brak umiejętności, lecz brak punktu kontaktu twarzą w twarz (Face-to-Face Liaison). Dowódcy powinni spotkać się przy pojeździe dowodzenia (ICP) tak szybko, jak to możliwe.",
    ],
    purpose:
      "Zlikwidowanie chaosu na dużych zdarzeniach wieloagencyjnych poprzez jednoznaczny podział priorytetów, przestrzeni fizycznej i łączności.",
    whenToUse: [
      "Każde zdarzenie trwające powyżej kilkunastu minut z udziałem min. dwóch różnych służb.",
      "Zdarzenia wymagające jednoczesnego ratowania życia, blokady dróg i zabezpieczenia dowodów.",
      "Planowane zabezpieczenia imprez masowych i uroczystości publicznych.",
    ],
    equipment: [
      { name: "Kamizelki identyfikacyjne dowódców i punkty zbiórki (ICP, Staging Area)" },
      { name: "Zapisane na tablicy sektory i przypisane służby" },
      { name: "Jednolity czas i jasne nazewnictwo stron budynku (Alpha/Bravo/Charlie/Delta)" },
    ],
    flowchart: {
      title: "Schemat synchronizacji wspólnych działań",
      nodes: [
        { id: "n1", label: "Zdarzenie z udziałem 2+ służb", type: "start", yesTo: "n2" },
        { id: "n2", label: "Spotkanie liderów twarzą w twarz w punkcie ICP (Establishment)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Ustalcie wspólny cel nadrzędny (Life Safety → Incident Stabilization → Property)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Rozdzielcie strefy fizyczne (Hot / Warm / Cold + Traffic Perimeter)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Ustalcie jeden kanał komunikacji między liderami (Command Channel)", type: "process", yesTo: "n6" },
        { id: "n6", label: "Regularne krótkie odprawy synchronizacyjne co 10–15 min", type: "process", yesTo: "n7" },
        { id: "n7", label: "Stopniowa demobilizacja i wspólny briefing końcowy (Hot Wash)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Zasada „Jednej twarzy” (Liaison)",
        desc: "Zamiast pięciu strażaków rozmawiających z pięcioma policjantami, wyznacz punkt kontaktowy (IC / Liaison Officer), który zbiera pytania i zatwierdza zmiany.",
      },
      {
        title: "2. Priorytet życia przed dochodzeniem",
        desc: "Dopóki istnieje realna szansa na uratowanie człowieka lub powstrzymanie rozprzestrzeniającego się ognia/wycieku, ratowanie życia ma pierwszeństwo przed ochroną dowodów i szybkością otwarcia drogi — chyba że zagrożone jest bezpieczeństwo samych ratowników.",
      },
      {
        title: "3. Wzajemne wsparcie zasobów",
        desc: "Policja blokuje i chroni perimetr, straż gasi, tnie i ratuje, EMS stabilizuje i przewozi. Unikaj przejmowania nieswoich zadań bez zgody dowódcy drugiej służby.",
      },
    ],
    safety: {
      level: "info",
      title: "Kultura współpracy między służbami",
      items: [
        "Używaj jasnego nazewnictwa: „Side Alpha” (front budynku), „Eastbound lane” (pas wschodni) zamiast „tam z tyłu”.",
        "Każdy funkcjonariusz wchodzący w strefę zagrożenia (Hot Zone) musi spełniać wymagania ochronne tej strefy.",
        "Ewentualne nieporozumienia rozwiązuj spokojnie na boku (poza uszami cywilów) po zakończeniu fazy krytycznej.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Karambol ciężarówki i 3 aut na skrzyżowaniu w Rockford Hills",
      dispatch:
        "„All Agencies — poważny wypadek na skrzyżowaniu Rockford Dr, wyciek paliwa, 4 poszkodowanych, duże korki i tłum gapiów.”",
      radio: [
        "Battalion 18: „LSPD Watch Commander, spotkajmy się przy masce mojego SUV-a (ICP). Wy trzymacie 4 wloty skrzyżowania i gapiów, moje wozy biorą stabilizację i cięcie, a EMS tworzy punkt medyczny na trawniku po stronie Delta.”",
      ],
      narrative: [
        "Krótkie spotkanie liderów trwa zaledwie 30 sekund, ale natychmiast zaprowadza pełny porządek na całej ulicy.",
        "Każda służba wie dokładnie, gdzie jest jej miejsce, gdzie kierować poszkodowanych i który kanał służy do ważnych komunikatów.",
      ],
      rpNote:
        "Spotkanie twarzą w twarz dowódców w grze RP (z użyciem kamizelek lub wyraźnych aut dowodzenia) buduje najlepszą narrację dla wszystkich obecnych graczy.",
    },
    commonMistakes: [
      "Brak spotkania dowódców — każda służba działa osobno według własnych domysłów.",
      "Blokowanie strefy medycznej lub hydrantu przez pojazdy innych frakcji.",
      "Wydawanie bezpośrednich rozkazów funkcjonariuszom innej służby z pominięciem ich przełożonego.",
    ],
    relatedIds: ["cat14-role-division", "cat14-unified-command", "cat14-mass-casualty"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },
  {
    id: "cat14-role-division",
    categoryId: "cat-14",
    code: "14.8",
    title: "Podział odpowiedzialności (Role Matrix między służbami)",
    shortTitle: "Podział ról",
    badge: "Kompetencje • Tabela porównawcza",
    standardType: "hybrid",
    tags: [
      "podział ról",
      "odpowiedzialność",
      "tabela",
      "matrix",
      "SAFD",
      "LSPD",
      "LSSD",
      "SAHP",
      "SASPR",
      "EMS",
      "Dispatch",
    ],
    summary:
      "Kompletna tabela porównująca główne obowiązki, ograniczenia i kluczowe kompetencje wszystkich służb potencjalnie uczestniczących w zdarzeniu (SAFD, LSPD, LSSD, SAHP, SASPR, EMS, Dispatch). Ułatwia szybkie uniknięcie sporów kompetencyjnych w terenie i w FiveM RP.",
    photoId: "command_post",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): poniższa tabela prezentuje pełny, klasyczny model amerykański (inspirowany Los Angeles / Kalifornią). NIE każda z wymienionych służb istnieje na każdym serwerze FiveM! Jeśli na Twoim serwerze EMS jest częścią SAFD albo nie ma SASPR/SAHP, przenieś odpowiednie wiersze do dostępnej frakcji.",
      "Jasny podział odpowiedzialności minimalizuje ryzyko wystąpienia „efektu niczyjej odpowiedzialności” (np. nikt nie zabezpieczył tyłu budynku) oraz „dublowania działań” (np. trzy osoby dzwonią po ten sam śmigłowiec).",
      "Pamiętaj: niezależnie od głównej roli każda służba ma prawo i obowiązek zareagować doraźnie w sytuacji bezpośredniego zagrożenia życia (np. policjant podaje opatrunek uciskowy do czasu przyjazdu SAFD/EMS).",
    ],
    purpose:
      "Dostarczenie jednoznacznej matrycy odniesienia dla strażaków Station 18, kadry dowódczej oraz instruktorów Akademii do szybkiego rozdziału zadań na zdarzeniach wieloagencyjnych.",
    whenToUse: [
      "Podczas planowania struktury Unified Command na dużych akcjach.",
      "Na etapie szkolenia podstawowego w Akademii SAFD (Rozdział 14).",
      "W przypadku wątpliwości co do pierwszeństwa działań pomiędzy służbami.",
    ],
    equipment: [
      { name: "Tabela podziału ról jako podręczna karta w pojeździe dowodzenia (Battalion)" },
      { name: "Formularz ICS 201 (Organizational Chart)" },
    ],
    table: {
      caption: "Porównanie głównych ról i odpowiedzialności służb (adaptować do realnej obsady serwera FiveM RP)",
      headers: ["Służba", "Główna odpowiedzialność", "Typowa strefa działania", "Czego ZWYKLE nie robi"],
      rows: [
        [
          "SAFD (Station 18)",
          "Gaszenie pożarów, ratownictwo techniczne/specjalistyczne, HazMat, wstępna pomoc medyczna / Fire-EMS",
          "Hot Zone i Warm Zone (bezpieczne wyłącznie od zagrożeń kryminalnych)",
          "Nie ściga sprawców, nie prowadzi śledztw kryminalnych, nie zatrzymuje uzbrojonych osób",
        ],
        [
          "LSPD (Policja miejska)",
          "Bezpieczeństwo publiczne, uzbrojone zagrożenia, perimetr zewnętrzny, ochrona dowodów, ruch w mieście",
          "Cold Zone + perimetr; czyszczenie strefy aktywnego zagrożenia",
          "Nie wchodzi do zadymionego wnętrza pożaru ani strefy HazMat bez SCBA/wsparcia",
        ],
        [
          "LSSD (Biuro Szeryfa)",
          "Jurysdykcja hrabstwa (Blaine County), ewakuacje wiejskie/WUI, wsparcie poszukiwań (SAR), perimetr",
          "Tereny podmiejskie, wiejskie, drogi powiatowe i dzielnice poza miastem",
          "Nie prowadzi taktyki gaśniczej ani zaawansowanego ratownictwa technicznego",
        ],
        [
          "SAHP (Highway Patrol)",
          "Autostrady, Traffic Break, zamykanie pasów ruchu, śledztwa powypadkowe, Quick Clearance",
          "Autostrady, drogi szybkiego ruchu, zjazdy i pasy awaryjne",
          "Nie prowadzi akcji gaśniczych ani nie zastępuje stabilizacji wraku sprzętem hydraulicznym",
        ],
        [
          "SASPR (Park Rangers)",
          "Rezerwaty, parki stanowe, szlaki górskie, nawigacja terenowa, ochrona przyrody, zamykanie szlaków",
          "Góry (Mount Chiliad), lasy (Paleto Forest), kaniony i jeziora",
          "Nie gasi dużych pożarów leśnych bez wsparcia wyspecjalizowanych jednostek Brush/Air",
        ],
        [
          "EMS (Karetki / SAMS)*",
          "Zaawansowana medycyna (Paramedic/ALS), segregacja (we wsparciu), stabilizacja i transport do szpitala",
          "Cold/Warm Zone, Treatment Area, punkt transportowy i szpital",
          "Nie wchodzi w ogień, niezabezpieczone wraki ani pod uzbrojony ostrzał",
        ],
        [
          "Dispatch (911 / CAD)*",
          "Przyjmowanie zgłoszeń, dysponowanie sił, śledzenie statusów i czasu (Timestamps), łącznik między służbami",
          "Centrum dyspozytorskie (poza strefą bezpośredniego zagrożenia)",
          "Nie przejmuje taktycznego dowodzenia w terenie (doradza i koordynuje zasoby)",
        ],
      ],
    },
    flowchart: {
      title: "Schemat rozstrzygania wątpliwości kompetencyjnych",
      nodes: [
        { id: "n1", label: "Pojawia się nowe zadanie na miejscu zdarzenia", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy to zagrożenie kryminalne, broń lub kontrola ruchu/gapiów?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Rola główna: policja (LSPD / LSSD / SAHP / SASPR wg terenu)", type: "process", yesTo: "n7" },
        { id: "n4", label: "Czy to ogień, zadymienie, wrak, wysokość, woda lub HazMat?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Rola główna: SAFD (zgodnie z uprawnieniami i sprzętem)", type: "process", yesTo: "n7" },
        { id: "n6", label: "Rola główna: opieka medyczna / transport → EMS (lub Fire-Based EMS SAFD)", type: "process", yesTo: "n7" },
        { id: "n7", label: "Przekaż jasny komunikat w Unified Command i zanotuj przydzieloną służbę", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Rozpoznaj obecne na serwerze frakcje",
        desc: "Na początku zmiany lub dużego zdarzenia upewnij się, jakie służby faktycznie pełnią dyżur — nie wzywaj nieistniejącego wydziału.",
      },
      {
        title: "2. Przypisz głównego lidera (Lead Agency)",
        desc: "Zależnie od typu zdarzenia wiodącą rolę obejmuje policja (przestępstwo/pościg), SAFD (pożar/wypadek/HazMat/rescue) albo Unified Command (złożone zdarzenia mieszane).",
      },
      {
        title: "3. Unikaj luk na styku ról",
        desc: "Sprawdź wprost np.: „kto odpowiada za odcięcie gazu?”, „kto eskortuje karetkę?”, „kto pilnuje dowodów przy aucie?”.",
      },
    ],
    safety: {
      level: "info",
      title: "Elastyczność w ramach zdrowego rozsądku",
      items: [
        "Gwiazdka (*) oznacza role, które na części serwerów FiveM są zintegrowane z SAFD lub zastąpione automatycznym systemem.",
        "Matryca nie zabrania pomagania sobie w kryzysie (np. policjant podaje gaśnicę, strażak osłania pacjenta) — zabrania jedynie niekompetentnego przejmowania cudzych procedur.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wypadek ze skutkiem śmiertelnym i uciekającym kierowcą",
      dispatch:
        "„SAFD, LSPD, EMS — czołowe zderzenie w Vespucci, 2 osoby uwięzione, sprawca ucieka pieszo na północ.”",
      radio: [
        "LSPD: „SAFD, bierzemy pościg i świadków na perymetrze; dwie jednostki zostają do blokady jezdni.”",
        "Battalion 18: „Copy! SAFD bierze wycięcie z wraku i stabilizację, a EMS odpowiada za przejęcie i transport do szpitala. Sprawdźcie, gdzie zostawić pas dla koronera po zakończeniu.”",
      ],
      narrative: [
        "Każda służba skupia się na tym, w czym jest najlepsza: nikt nie biega w pełnym ubraniu bojowym za przestępcą, a policjant nie tnie dachu bez sprzętu hydraulicznego.",
      ],
      rpNote:
        "Takie rozdzielenie zadań sprawia, że żaden gracz na serwerze nie czuje się pominięty ani pozbawiony sensu swojej frakcji.",
    },
    commonMistakes: [
      "Próba przejęcia śledztwa kryminalnego przez załogę gaśniczą.",
      "Wymuszanie na policji wejścia do zadymionego budynku po zaginionego bez aparatów SCBA.",
      "Brak dostosowania scenariusza do faktycznej obsady serwera FiveM RP.",
    ],
    relatedIds: ["cat14-unified-command", "cat14-joint-operations", "cat14-scene-security"],
    sourceIds: ["fema_nims", "nfpa_1710", "lafd", "safd_rp"],
  },
  {
    id: "cat14-scene-security",
    categoryId: "cat-14",
    code: "14.9",
    title: "Zabezpieczenie miejsca zdarzenia (Scene Security & Perimeter)",
    shortTitle: "Zabezpieczenie miejsca",
    badge: "Bezpieczeństwo • Strefowanie",
    standardType: "hybrid",
    tags: [
      "scene security",
      "perimetr",
      "taśma",
      "strefy",
      "hot zone",
      "warm zone",
      "cold zone",
      "media",
      "cywile",
    ],
    summary:
      "Zasady wyznaczania podwójnego perymetru (strefy operacyjnej SAFD oraz zewnętrznego pierścienia policji), kontroli gapiów i mediów, bezpiecznego parkowania oraz ochrony sprzętu na miejscu akcji. Dotyczy wszystkich zdarzeń miejskich i pozamiejskich.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): niezależnie od tego, ile służb policyjnych jest aktywnych na serwerze, brak fizycznego perymetru błyskawicznie prowadzi do potrąceń, podjeżdżania ciekawskich pod węże pożarowe oraz utrudniania dostępu dla karetek.",
      "Standardowe zabezpieczenie obejmuje: (1) Hot Zone (strefa bezpośredniego zagrożenia — tylko personel z pełnym PPE i zadaniem), (2) Warm Zone (strefa wsparcia, dekontaminacji i narzędzi), oraz (3) Cold Zone (strefa bezpieczna — Command Post, EMS Treatment, Staging). Poza nimi policja tworzy Outer Perimeter odgradzający tłum i ruch drogowy.",
      "Kluczowym elementem zabezpieczenia jest ochrona zasobów: nikt obcy nie powinien przechodzić obok otwartych schowków wozów strażackich ani zbliżać się do pracujących agregatów czy węży pod ciśnieniem.",
    ],
    purpose:
      "Eliminacja zagrożeń ze strony ruchu ulicznego, gapiów i osób postronnych oraz utrzymanie płynnych korytarzy dojazdowych dla wszystkich służb.",
    whenToUse: [
      "Każde zdarzenie na drodze publicznej lub w przestrzeni ogólnodostępnej.",
      "Akcje przyciągające tłumy gapiów lub przedstawicieli mediów (News / Reporter RP).",
      "Incydenty z materiałami niebezpiecznymi, zawaleniami lub niestabilnymi budynkami.",
    ],
    equipment: [
      { name: "Taśmy ostrzegawcze (Fire Line / Do Not Cross)" },
      { name: "Pachołki, barykady drogowe, pojazdy ustawione w pozycji ochronnej" },
      { name: "Kamizelki odblaskowe ANSI i latarki kierunkowe" },
    ],
    flowchart: {
      title: "Schemat budowania perymetru",
      nodes: [
        { id: "n1", label: "Przyjazd pierwszej jednostki na miejsce zdarzenia", type: "start", yesTo: "n2" },
        { id: "n2", label: "Oceń zagrożenia: ogień, upadek elementów, ruch drogowy, dym, prąd, agresja", type: "process", yesTo: "n3" },
        { id: "n3", label: "Wyznacz Hot Zone (tylko PPE/zadanie) i ustaw wóz tak, by nie blokować posiłków", type: "process", yesTo: "n4" },
        { id: "n4", label: "Czy na miejscu jest policja do utworzenia Outer Perimeter?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Policja przejmuje tłum, media i kierowanie ruchem; SAFD utrzymuje linię wewnętrzną", type: "process", yesTo: "n7" },
        { id: "n6", label: "Użyj taśmy, pachołków i poproś Dispatch o wsparcie policyjne", type: "warning", yesTo: "n7" },
        { id: "n7", label: "Wyznacz miejsce dla mediów (Press Staging) i kontroluj wjazd/wyjazd wozów", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Strefa wewnętrzna (Inner / Fire Line)",
        desc: "Wyznaczona przez SAFD wokół budynku, wraku lub rozlewiska. Przekraczają ją wyłącznie wyznaczeni ratownicy i osoby zaproszone przez IC (np. technik gazowni).",
      },
      {
        title: "2. Strefa zewnętrzna (Outer Perimeter)",
        desc: "Zabezpieczana przez policję (LSPD/LSSD/SAHP). Chroni ruch drogowy, zapobiega przejeżdżaniu aut po wężach gaśniczych i odsuwa gapiów poza zasięg dymu i odłamków.",
      },
      {
        title: "3. Obsługa mediów i gapiów (PIO / Press Area)",
        desc: "Wyznacz bezpieczny punkt dla dziennikarzy z widokiem na odległą część zdarzenia, zamiast kazać im biegać pod nogami ratowników. Oficjalnych wypowiedzi udziela wyłącznie IC lub PIO.",
      },
      {
        title: "4. Demontaż perymetru",
        desc: "Nie zdejmuj blokad dopóki na jezdni leżą węże, rozbite szkło, śliska piana lub niezabezpieczone przewody energetyczne.",
      },
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia wynikające ze złego perymetru",
      items: [
        "Przejechanie samochodu przez linię wężową (grozi uszkodzeniem węża i uderzeniem prądu wody / utratą wody u roty wewnątrz!).",
        "Wdychanie toksycznego dymu lub odłamki wybuchu wśród gapiów.",
        "Kradzież lub uszkodzenie sprzętu ze schowków wozu bez nadzoru.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pożar domu na ruchliwej ulicy w Vinewood przy obecności gapiów",
      dispatch:
        "„Engine 18, Truck 18, LSPD — pożar poddasza przy Eclipse Blvd, tłum cywilów nagrywa zdarzenie bezpośrednio przed budynkiem.”",
      radio: [
        "Engine 18: „LSPD, potrzebujemy natychmiast Outer Perimeter od obu skrzyżowań — gapiowie stoją w zasięgu spadających dachówek i blokują rozłożenie linii do hydrantu!”",
        "LSPD: „Copy, tworzymy blokadę 40 m dalej, wyznaczamy róg ulicy na Press Area.”",
      ],
      narrative: [
        "Policja spokojnie, ale stanowczo odsuwa nagrywających poza bezpieczną linię, dzięki czemu strażacy bez przeszkód podpinają się pod hydrant.",
      ],
      rpNote:
        "W FiveM RP nawet proste postawienie obiektów (pachołków / barierek) i jedno zdanie na /me znacznie podnosi dyscyplinę pozostałych graczy.",
    },
    commonMistakes: [
      "Brak ochrony węży leżących w poprzek jezdni przed przejeżdżającymi pojazdami.",
      "Dopuszczanie cywilów lub reporterów bezpośrednio za strefę roboczą i do wnętrza strefy medycznej.",
      "Zbyt wczesne zdejmowanie barierek, kiedy na drodze nadal jest śliski olej lub pracujący sprzęt.",
    ],
    relatedIds: ["cat14-safd-sahp", "cat14-role-division", "cat14-info-transfer"],
    sourceIds: ["fema_nims", "nfpa_1500", "usfa", "safd_rp"],
  },
  {
    id: "cat14-info-transfer",
    categoryId: "cat-14",
    code: "14.10",
    title: "Przekazywanie informacji (Inter-Agency Information Flow)",
    shortTitle: "Przekazywanie informacji",
    badge: "Komunikacja • NIMS / Plain Text",
    standardType: "hybrid",
    tags: [
      "przekazywanie informacji",
      "CAN",
      "MIST",
      "briefing",
      "hand-off",
      "plain text",
      "tajemnica",
      "HIPAA",
      "RODO",
    ],
    summary:
      "Zasady szybkiego, precyzyjnego i bezpiecznego przekazywania informacji pomiędzy SAFD, policją, EMS, dyspozytorem i szpitalem. Obejmuje schematy CAN (taktyka), MIST (medycyna), ochronę danych pacjenta oraz zasady komunikacji z mediami.",
    photoId: "fire_radio",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): niezależnie od liczby aktywnych agencji na serwerze, większość błędów na dużych akcjach wynika z niepełnego lub plotkarskiego przekazywania faktów („chyba ktoś jeszcze jest w środku”, „wygląda jak coś chemicznego”).",
      "System NIMS promuje stosowanie ustrukturyzowanych, krótkich formatów: CAN (Conditions — sytuacja, Actions — wykonane działania, Needs — potrzeby) do meldunków operacyjnych oraz MIST (Mechanism, Injuries, Signs, Treatments) do przekazywania pacjenta. Wszystko odbywa się w Plain Text bez kodów cyfrowych.",
      "Ważna kwestia etyczna i prawna (w USA zasada HIPAA): danych medycznych, nazwisk ofiar śmiertelnych ani wrażliwych szczegółów stanu zdrowia NIE podaje się otwartym tekstem w radiu ani do kamer dziennikarzy — wyłącznie niezbędnymi kanałami lub bezpośrednio zespołowi medycznemu / śledczym.",
    ],
    purpose:
      "Eliminacja szumu informacyjnego, domysłów i błędów przy zmianie dowodzenia lub przekazywaniu pacjenta między służbami.",
    whenToUse: [
      "Zmiana dowódcy incydentu (Transfer of Command).",
      "Przekazanie pacjenta między First Responderem (Engine) a EMS/szpitalem.",
      "Wspólne meldunki sytuacyjne w Unified Command i raporty do mediów (PIO).",
    ],
    equipment: [
      { name: "Notatnik polowy / tablica dowodzenia / ICS 201" },
      { name: "Standardowe karty CAN oraz MIST" },
      { name: "Wydzielony kanał dowodzenia (Command) lub spotkanie bezpośrednie" },
    ],
    flowchart: {
      title: "Schemat obiegu krytycznej informacji",
      nodes: [
        { id: "n1", label: "Nowy fakt (zagrożenie, ofiara, zmiana sytuacji)", type: "start", yesTo: "n2" },
        { id: "n2", label: "Czy informacja dotyczy bezpośredniego zagrożenia życia?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Natychmiastowy komunikat priorytetowy (Emergency Traffic / Plain Text) + żądanie potwierdzenia", type: "warning", yesTo: "n6" },
        { id: "n4", label: "Uporządkuj informację: CAN (taktycznie) lub MIST (medycznie)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Czy zawiera dane wrażliwe pacjenta lub ofiary śmiertelnej?", type: "decision", yesTo: "n7", noTo: "n6" },
        { id: "n7", label: "Przekaż wyłącznie bezpośrednio / twarzą w twarz — NIE na otwartym kanale radiowym!", type: "process", yesTo: "n8" },
        { id: "n6", label: "Nadaj krótko na właściwym kanale i uzyskaj potwierdzenie (Repeat Back)", type: "process", yesTo: "n8" },
        { id: "n8", label: "Zanotuj godzinę przekazania w dzienniku (CAD / ICS 214)", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Oddziel fakty od przypuszczeń",
        desc: "Zawsze mów precyzyjnie: „widzę czarny dym z 2. piętra” zamiast „cały dom się zawali”. Jeśli coś pochodzi od świadka — zaznacz to słowem „niepotwierdzone”.",
      },
      {
        title: "2. Format CAN (Taktyka i dowodzenie)",
        desc: "Podczas briefingu dla przybywającego dowódcy podaj: Conditions (co się dzieje i gdzie), Actions (jakie linie/załogi działają), Needs (jakie siły są potrzebne).",
      },
      {
        title: "3. Powtórzenie kluczowego rozkazu (Echo / Repeat Back)",
        desc: "Krytyczne polecenia (np. ewakuacja, zamknięcie zaworu, zmiana kanału, MAYDAY) muszą być powtórzone przez odbiorcę, aby potwierdzić poprawne zrozumienie.",
      },
      {
        title: "4. Ochrona prywatności i oficjalny przekaz",
        desc: "Nazwiska ofiar śmiertelnych nie trafiają do mediów ani na radio przed powiadomieniem rodziny przez odpowiednie organy (koroner / policja).",
      },
    ],
    safety: {
      level: "warning",
      title: "Kiedy brak potwierdzenia informacji zabija",
      items: [
        "Wysłanie komunikatu „ewakuacja!” bez potwierdzenia od roty wewnątrz budynku (Echo) jest skrajnie niebezpieczne.",
        "Nie ukrywaj drobnych błędów lub awarii sprzętu (np. brak wody w hydrancie) — natychmiast informuj IC.",
        "Unikaj przekazywania plotek z drugiej ręki do mediów (PIO odpowiada za oficjalny komunikat).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Przekazanie dowodzenia między pierwszym Engine a Battalion 18",
      dispatch: "„Battalion 18 on scene — przejmuję briefing CAN od Engine 18.”",
      radio: [
        "Engine 18 → Battalion 18 (twarzą w twarz / Command): „Conditions: piętrowy sklep, pożar zaplecza, brak widocznych ofiar na zewnątrz, prąd odłączony. Actions: jedna linia 1¾ cala wchodzi przez Alpha, LSPD zamyka ulicę. Needs: Truck do wentylacji i jedna karetka w pogotowiu (Staging).”",
        "Battalion 18: „Copy, przejmuję dowodzenie jako Grove Command. Dispatch, zanotuj Transfer of Command.”",
      ],
      narrative: [
        "Całe przekazanie zajmuje kilkanaście sekund i zawiera absolutnie wszystkie informacje potrzebne nowemu dowódcy do podjęcia decyzji.",
      ],
      rpNote:
        "Jeśli grasz z innymi służbami na FiveM, naucz się krótkiej formuły CAN oraz Echo (powtórzenie kluczowego rozkazu). To znak rozpoznawczy świetnego RP.",
    },
    commonMistakes: [
      "Mówienie nazwisk poszkodowanych i diagnoz na otwartym radiu słyszanym przez cywili.",
      "Brak oznaczenia, które informacje pochodzą od świadków i są jeszcze niepotwierdzone.",
      "Długie, chaotyczne monologi bez struktury CAN/MIST.",
      "Brak potwierdzenia (Echo) przy krytycznych rozkazach dotyczących bezpieczeństwa.",
    ],
    relatedIds: ["cat14-safd-dispatch", "cat14-unified-command", "cat14-safd-ems"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nhtsa_ems", "safd_rp"],
  },
  {
    id: "cat14-unified-command",
    categoryId: "cat-14",
    code: "14.11",
    title: "Wspólne dowodzenie (Unified Command — ICS / NIMS)",
    shortTitle: "Wspólne dowodzenie",
    badge: "Dowodzenie • FEMA ICS / NIMS",
    standardType: "hybrid",
    tags: [
      "unified command",
      "wspólne dowodzenie",
      "IC",
      "ICS",
      "NIMS",
      "ICP",
      "LCES",
      "IAP",
      "multi-agency",
    ],
    summary:
      "Szczegółowa procedura tworzenia i prowadzenia Unified Command (wspólnego dowodzenia) przy złożonych incydentach wieloagencyjnych oraz pożarach lasów / terenów otwartych (z odniesieniem do schematu LCES). Każda służba zachowuje władzę nad swoimi ludźmi, ale realizuje JEDEN wspólny plan działania (IAP).",
    photoId: "command_post",
    schematicId: "lces_wildland",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): Unified Command (UC) można utworzyć już z dwoma służbami (np. SAFD + LSPD). Nie czekaj na obecność pięciu różnych frakcji — adaptuj liczbę miejsc w sztabie UC do realnej obsady serwera.",
      "W systemie FEMA ICS / NIMS Unified Command NIE oznacza chaosu ani braku lidera. Oznacza, że uprawnieni przedstawiciele uczestniczących agencji stoją razem w jednym punkcie (ICP — Incident Command Post), wspólnie uzgadniają priorytety oraz jeden Plan Działania (IAP — Incident Action Plan), a następnie każda agencja wydaje rozkazy swoim jednostkom.",
      "W działaniach terenowych i leśnych (Wildland / WUI — jak ilustruje załączony schemat LCES) Unified Command integruje także bezpieczeństwo załóg (Lookouts — obserwatorzy, Communications — łączność, Escape Routes — drogi ucieczki, Safety Zones — strefy bezpieczne) oraz ewakuacje cywilne realizowane przez policję lub szeryfa.",
    ],
    purpose:
      "Zapewnienie jedności celów i skoordynowanego planu działania na dużych, wielosłużbowych zdarzeniach bez naruszania wewnętrznej hierarchii żadnej ze służb.",
    whenToUse: [
      "Duże pożary budynków wymagające ewakuacji kwartału lub śledztwa w sprawie podpalenia.",
      "Pożary lasów (Wildland / WUI) wymagające połączenia taktyki SAFD, ewakuacji LSSD/LSPD i wsparcia SASPR.",
      "Zdarzenia masowe (MCI), katastrofy budowlane, incydenty HazMat oraz aktywne zagrożenia.",
      "Długotrwałe poszukiwania zaginionych (SAR).",
    ],
    equipment: [
      { name: "Pojazd / punkt dowodzenia (ICP / Battalion SUV) z zielonym światłem lub chorągiewką" },
      { name: "Tablica ICS + formularz ICS 201 (sytuacja, mapa, struktura, cele)" },
      { name: "Wspólna łączność Command i wydzielone kanały taktyczne (Tac)" },
      { name: "Plan bezpieczeństwa terenu / LCES (dla pożarów lasów i rozległych zdarzeń)" },
    ],
    flowchart: {
      title: "Schemat działania Unified Command",
      nodes: [
        { id: "n1", label: "Złożone zdarzenie angażujące 2+ służby lub jurysdykcje", type: "start", yesTo: "n2" },
        { id: "n2", label: "Wskaż lokalizację ICP (bezpieczna Cold Zone, widoczne oznaczenie)", type: "process", yesTo: "n3" },
        { id: "n3", label: "Liderzy służb gromadzą się fizycznie w ICP (np. SAFD + LSPD/LSSD + EMS)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Wspólnie zatwierdźcie cele operacyjne i jeden plan (IAP) + Safety Officer / LCES", type: "process", yesTo: "n5" },
        { id: "n5", label: "Wyznaczcie jednego rzecznika / Operations Section Chief do komunikacji", type: "process", yesTo: "n6" },
        { id: "n6", label: "Każdy lider przekazuje zatwierdzone zadania swoim własnym jednostkom", type: "process", yesTo: "n7" },
        { id: "n7", label: "Czy sytuacja zmieniła się istotnie lub zakończono cele?", type: "decision", yesTo: "n8", noTo: "n4" },
        { id: "n8", label: "Wspólna decyzja o deeskalacji, demobilizacji i zakończeniu Unified Command", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Fizyczne utworzenie ICP",
        desc: "Zatrzymaj pojazd dowodzenia w strefie bezpiecznej (Cold Zone), z dobrą widocznością i z dala od hałasu pomp. Powiadom Dispatch i inne agencje o dokładnym miejscu ICP.",
      },
      {
        title: "2. Jedność celów (One Plan — IAP)",
        desc: "Liderzy w krótkiej naradzie ustalają 3–5 mierzalnych celów na najbliższy okres (np. ewakuować ulicę Północną, utrzymać linię obrony przy domach, przygotować lądowisko). W działaniach leśnych zawsze weryfikują system LCES.",
      },
      {
        title: "3. Jedna osoba odpowiedzialna za bezpieczeństwo (Safety Officer)",
        desc: "Wyznacz Safety Officer z prawem natychmiastowego przerwania niebezpiecznej operacji dowolnej jednostki (Stop Work Authority).",
      },
      {
        title: "4. Spójna komunikacja zewnętrzna i zakończenie",
        desc: "Oficjalny komunikat do mediów i do centrali musi brzmieć jednakowo z ust każdej agencji. Na końcu liderzy wspólnie potwierdzają bezpieczeństwo przed rozwiązaniem UC.",
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapki Unified Command",
      items: [
        "Unified Command NIE działa na odległość „przez 3 różne kanały radiowe” — wymaga obecności liderów w jednym miejscu (lub na wspólnym dedykowanym kanale).",
        "W pożarach terenowych i leśnych bez sprawdzonego LCES (schemat!) nie wolno wysyłać ludzi w głąb kanionów ani zarośli.",
        "Nie wydawaj sprzecznych rozkazów: jeśli zmienia się priorytet, najpierw uzgodnij to z resztą sztabu UC.",
      ],
    },
    rpExample: {
      title: "FiveM RP — Pożar lasu w rejonie Mount Chiliad wymagający ewakuacji i zamknięcia szlaków",
      dispatch:
        "„Battalion 18, LSSD Supervisor, SASPR Supervisor — pożar lasu w szybko rosnących warunkach wiatrowych przy północnym stoku Chiliad. Utworzyć Unified Command.”",
      radio: [
        "Battalion 18: „Wszystkie jednostki, ICP i Unified Command utworzone przy zjeździe z autostrady na Paleto Forest Rd. Obecni: SAFD, LSSD i SASPR. Wspólne cele: 1) LCES aktywne (Lookout na grzbiecie), 2) SASPR zamyka szlaki, 3) LSSD ewakuuje domki na południu, 4) SAFD broni linii zabudowy.”",
      ],
      narrative: [
        "Zamiast trzech oddzielnych dowódców krzyczących w radiu, wszyscy trzej liderzy stoją przy otwartym bagażniku SUV-a dowodzenia i nanoszą kierunek wiatru na mapę.",
        "Każdy z nich wraca z krótkim rozkazem do swoich podległych ludzi — akcja jest cicha, spokojna i wzorowo skoordynowana.",
      ],
      rpNote:
        "Unified Command i schemat LCES świetnie pokazują, że na dużych akcjach kluczowe decyzje zapadają w głowach liderów przy ICP, a nie przez chaotyczne bieganie z wężem.",
    },
    commonMistakes: [
      "Próba stworzenia „Unified Command” bez faktycznego kontaktu między liderami służb.",
      "Sprzeczne komunikaty wysyłane przez dwie różne agencje do cywilów lub dyspozytora.",
      "Brak weryfikacji dróg ucieczki i stref bezpiecznych (LCES) w działaniach terenowych.",
      "Rozrost sztabu do absurdalnych rozmiarów przy małym zdarzeniu, które ogarnie jeden IC.",
    ],
    relatedIds: ["cat14-joint-operations", "cat14-role-division", "cat14-mass-casualty"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nwcg_lces", "calfire", "safd_rp"],
  },
  {
    id: "cat14-mass-casualty",
    categoryId: "cat-14",
    code: "14.12",
    title: "Zdarzenia masowe (Mass Casualty / Major Incidents)",
    shortTitle: "Zdarzenia masowe (MCI)",
    badge: "MCI • START Triage / ICS",
    standardType: "hybrid",
    tags: [
      "MCI",
      "mass casualty",
      "zdarzenie masowe",
      "START triage",
      "triage",
      "treatment",
      "transportation",
      "staging",
      "major incident",
    ],
    summary:
      "Organizacja działań wielosłużbowych przy zdarzeniach masowych (karambol autobusu, wybuch w lokalu, katastrofa kolejowa, strzelanina masowa), gdzie liczba poszkodowanych przekracza możliwości pierwszych załóg. Omawia podział ICS (Triage / Treatment / Transport / Staging) i segregację START.",
    photoId: "command_post",
    basicInfo: [
      "Uwaga serwerowa (FiveM RP): na serwerze FiveM zdarzenie masowe może oznaczać już 5–8 ciężko rannych graczy lub poszkodowanych NPC, jeśli na dyżurze są tylko 1–2 karetki i jeden Engine. Adaptuj skalę struktury MCI do dostępnych sił serwera.",
      "W momencie ogłoszenia MCI (Mass Casualty Incident) zmienia się filozofia ratownictwa: zamiast maksymalnej opieki nad pierwszą osobą priorytetem staje się szybkie zidentyfikowanie najbardziej zagrożonych pacjentów, których można uratować prostymi zabiegami (system segregacji START: Zielony — chodzący, Żółty — odroczony, Czerwony — natychmiastowy, Czarny — zgon/brak oznak życia po udrożnieniu dróg oddechowych).",
      "Strukturę medyczną dzieli się zwykle na 3 strefy: Triage Group (rozpoznanie i znaczniki kolorowe), Treatment Group (stabilizacja w bezpiecznym punkcie zbiórki z podziałem na maty kolorowe) oraz Transportation Group (koordynacja karetek, helikopterów i rozdział pacjentów do różnych szpitali, by nie zablokować jednego SOR-u).",
    ],
    purpose:
      "Uratowanie jak największej liczby osób przy gwałtownym przeciążeniu sił ratowniczych i zapobieżenie paraliżowi szpitali oraz dróg dojazdowych.",
    whenToUse: [
      "Liczba poszkodowanych przekracza możliwości natychmiastowej obsługi i transportu przez pierwsze siły.",
      "Wypadek autokaru, tramwaju/pociągu, duży karambol na autostradzie.",
      "Wybuch gazu, zawalenie stropu w budynku publicznym lub atak na tłum.",
    ],
    equipment: [
      { name: "Zestawy segregacyjne START (kolorowe opaski / kartki Triage Tags)" },
      { name: "Kolorowe plandeki / oznaczenia stref Treatment (Czerwona, Żółta, Zielona)" },
      { name: "Tablica Transportation Officer (monitorowanie liczby i kierunku odjeżdżających karetek)" },
      { name: "Dodatkowe środki opatrunkowe (stazy taktyczne, opatrunki hemostatyczne) w dużej liczbie" },
    ],
    table: {
      caption: "Segregacja medyczna START (Simple Triage and Rapid Treatment) — skrót operacyjny",
      headers: ["Kolor (Tag)", "Znaczenie", "Typowe kryteria", "Priorytet działania"],
      rows: [
        ["CZERWONY", "Immediate (Natychmiastowy)", "Oddech >30/min lub <10/min, brak tętna na promieniowej / powrót włośniczkowy >2s, brak reakcji na polecenia", "Stabilizacja i transport jako PIERWSZY"],
        ["ŻÓŁTY", "Delayed (Odroczony)", "Nie chodzi, ale oddycha normalnie, stabilne krążenie i spełnia polecenia (np. złamanie kości udowej)", "Opieka i transport w DRUGIEJ kolejności"],
        ["ZIELONY", "Minor (Lekki / Walking Wounded)", "Osoba chodząca o własnych siłach, drobne urazy lub stres", "Odprowadzić do punktu zbiorczego z dala od strefy"],
        ["CZARNY", "Deceased / Expectant", "Brak oddechu mimo ręcznego udrożnienia dróg oddechowych", "Nie prowadzić długiego RKO w pierwszej fali MCI"],
      ],
    },
    flowchart: {
      title: "Schemat organizacji Mass Casualty Incident (MCI)",
      nodes: [
        { id: "n1", label: "Zdarzenie z wieloma poszkodowanymi", type: "start", yesTo: "n2" },
        { id: "n2", label: "Ogłoś „MCI Declared” w Dispatch, określ szacowaną liczbę ofiar i poproś o wsparcie", type: "warning", yesTo: "n3" },
        { id: "n3", label: "Utwórz Unified Command + Staging Area (blokuj wjazd luzem do epicentrum)", type: "process", yesTo: "n4" },
        { id: "n4", label: "Wykonaj segregację START (wyprowadź zielonych, oznacz czerwonych/żółtych/czarnych)", type: "process", yesTo: "n5" },
        { id: "n5", label: "Przenoś pacjentów z Hot Zone do strefy Treatment (Czerwona/Żółta/Zielona)", type: "process", yesTo: "n6" },
        { id: "n6", label: "Transportation Officer rozsyła karetki/Air Rescue (najpierw Czerwoni) do różnych szpitali", type: "process", yesTo: "n7" },
        { id: "n7", label: "Zlicz wszystkie oznaczone ofiary, zwolnij strefy i przeprowadź debriefing po ciężkiej akcji", type: "end" },
      ],
    },
    steps: [
      {
        title: "1. Ogłoszenie MCI i wstrzymanie tunelowej wizji",
        desc: "Dowódca pierwszego wozu NIE zaczyna leczyć pierwszej napotkanej osoby — natychmiast ogłasza MCI, podaje szacowaną liczbę poszkodowanych oraz rodzaj zagrożenia i prosi o zasoby (ambulanse, autobusy ewakuacyjne, śmigłowiec, policję).",
      },
      {
        title: "2. Szybkie oddzielenie chodzących (Walking Wounded)",
        desc: "Głośno ogłoś: „Każdy, kto może iść o własnych siłach, proszę przejść pod radiowóz / do zielonej flagi!”. To błyskawicznie odsiewa lżej rannych i odsłania najcięższe przypadki.",
      },
      {
        title: "3. Segregacja i tylko zabiegi ratujące życie (RPM)",
        desc: "Podczas Triage wykonuje się wyłącznie trzy błyskawiczne czynności: otwarcie dróg oddechowych, ucisk masywnego krwotoku (staza) i oznaczenie kolorem. Każdą osobę ocenia się w ok. 30–60 sekund.",
      },
      {
        title: "4. Kontrola karetek i rozdział szpitali (Transportation)",
        desc: "Jeśli wyślesz 8 pacjentów jednocześnie do jednego szpitala Pillbox, zablokujesz SOR. Transportation Officer notuje numer karetki, kolor pacjenta i przypisuje różne placówki (np. Pillbox, Central LS, Mount Zonah, Paleto Clinic).",
      },
      {
        title: "5. Wsparcie psychologiczne po akcji",
        desc: "Zdarzenia masowe są skrajnie obciążające dla ratowników i cywilów. Po zakończeniu akcji dowódca organizuje krótkie spotkanie (Hot Wash / CISM debriefing) i monitoruje stan zmęczenia ludzi.",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasady bezpieczeństwa w zdarzeniu masowym",
      items: [
        "W przypadku strzelaniny lub wybuchu zawsze zakładaj ryzyko wtórnego zagrożenia (drugi sprawca / wtórny ładunek).",
        "Nie parkuj wszystkich karetek razem bezpośrednio w wąskiej ulicy (zablokują same siebie — stosuj Staging i ruch jednokierunkowy).",
        "Każdy poszkodowany musi zostać policzony (zapobieganie zagubieniu pacjenta w zamieszaniu).",
      ],
    },
    rpExample: {
      title: "FiveM RP — Wypadek autobusu miejskiego w centrum Los Santos (8 rannych)",
      dispatch:
        "„All Units — wypadek autobusu i 2 aut przy Legion Square. Wielu poszkodowanych na chodniku i w środku.”",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene. Ogłaszam MCI! Szacuję ok. 8 poszkodowanych, bus na boku. Przejmuję Legion Command. Proszę o 4 karetki, Rescue 18, Battalion 18 i LSPD do pełnej blokady i punktu Staging na ulicy obok.”",
        "EMS Medical Group: „Command, Triage zakończone: 2 czerwonych, 3 żółtych, 3 zielonych. Zieloni siedzą przy policji na chodniku Alpha. Karetki wjeżdżają pojedynczo ze Staging po czerwonych — pierwszy jedzie do Pillbox, drugi do Mount Zonah.”",
      ],
      narrative: [
        "Dzięki jednemu komunikatowi głosowemu („kto może chodzić — na róg ulicy!”) tłum wokół autobusu natychmiast się rozrzedza.",
        "Ratownicy prowadzą krótkie, realistyczne opisy /do dla kolorów Triage i płynny ruch karetek bez korków na jednym wjeździe.",
      ],
      rpNote:
        "Nawet przy mniejszej liczbie graczy na serwerze świetnie sprawdza się połączenie żywych graczy z poszkodowanymi NPC dla zbudowania prawdziwej skali MCI.",
    },
    commonMistakes: [
      "Brak ogłoszenia MCI i „ugrzęźnięcie” pierwszej załogi przy jednym lekko rannym cywilu.",
      "Rozpoczęcie długiego RKO w pierwszej minucie Triage przy innych pacjentach czekających z masywnym krwotokiem.",
      "Wysyłanie wszystkich karetek w jedno miejsce i do tego samego szpitala (brak Transportation Officer).",
      "Chaos w parkowaniu karetek uniemożliwiający wyjazd pierwszego załadowanego pojazdu.",
    ],
    relatedIds: ["cat14-unified-command", "cat14-safd-ems", "cat14-safd-sahp"],
    sourceIds: ["fema_nims", "nhtsa_ems", "redcross", "usfa", "safd_rp"],
  },
];
