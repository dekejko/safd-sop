/**
 * Kategoria 01: Informacje podstawowe
 * SAFD Station 18 (Beavers) — Standard Operating Procedures (SOP)
 * 15 artykułów (1.1–1.15) zgodnych z articleSchema.js.
 */

export const CAT01_ARTICLES = [
  {
    id: "cat01-czym-jest-safd",
    categoryId: "cat-01",
    code: "1.1",
    title: "Czym jest SAFD? (San Andreas Fire Department)",
    shortTitle: "Czym jest SAFD?",
    badge: "Organizacja • FiveM RP",
    standardType: "rp",
    tags: ["SAFD", "San Andreas Fire Department", "Station 18", "Beavers", "Fire Department", "podstawy", "FiveM RP"],
    summary:
      "San Andreas Fire Department (SAFD) to fikcyjna stanowa służba ratowniczo-gaśnicza i medyczna działająca na serwerze FiveM RolePlay, wzorowana na amerykańskich departamentach straży pożarnej (przede wszystkim z Kalifornii, takich jak LAFD, LACoFD i CAL FIRE).",
    photoId: "hero_firefighters",
    basicInfo: [
      "San Andreas Fire Department (SAFD) to profesjonalna, umundurowana formacja odpowiadająca za ochronę życia, zdrowia, mienia oraz środowiska na terenie całego stanu San Andreas — od gęstej zabudowy Los Santos po obszary wiejskie Blaine County, Paleto Bay i tereny leśne.",
      "W odróżnieniu od polskiego modelu (PSP/OSP i oddzielnego PRM), w USA większość miejskich i hrabiowskich departamentów straży pożarnej działa w modelu all-hazards (wszystkie zagrożenia). Oznacza to, że SAFD realizuje jednocześnie działania gaśnicze, ratownictwo techniczne, ratownictwo medyczne (EMS), reagowanie na materiały niebezpieczne (HazMat) oraz walkę z pożarami lasów (Wildland).",
      "Portal szkoleniowy jest przypisany do jednostki bazowej SAFD Station 18 (Beavers). Wszystkie procedury w tej dokumentacji wyraźnie oddzielają realne amerykańskie standardy (NFPA, FEMA/NIMS, OSHA, USFA, AHA) od uproszczeń przyjętych na potrzeby płynnej rozgrywki FiveM RolePlay."
    ],
    purpose:
      "Zapewnienie każdemu nowemu i doświadczonemu strażakowi spójnego obrazu tego, czym jest SAFD, jak funkcjonuje na tle amerykańskich realiów oraz jakie miejsce w strukturze zajmuje Station 18.",
    whenToUse: [
      "Podczas wdrożenia rekruta (Probationary Firefighter) na początku służby w SAFD.",
      "Przed pierwszym wyjazdem operacyjnym, aby zrozumieć zakres działania departamentu.",
      "Gdy podczas interwencji RP konieczne jest wyjaśnienie roli SAFD obywatelom lub innym służbom.",
      "Podczas przygotowań do egzaminu podstawowego w Akademii SAFD."
    ],
    equipment: [
      { name: "Podręcznik SAFD Station 18 SOP", note: "Podstawowy dokument szkoleniowy i operacyjny" },
      { name: "Identyfikator służbowy / odznaka SAFD (Badge)", note: "Potwierdzenie przynależności do departamentu" },
      { name: "Umundurowanie służbowe (Duty Uniform / Class B)", linkId: "cat01-zachowanie-podczas-sluzby", note: "Strój codzienny w stacji i poza działaniami gaśniczymi" },
      { name: "Radio służbowe", note: "Utrzymywanie łączności z Dispatch i dowódcą zmiany" }
    ],
    flowchart: {
      title: "Model funkcjonowania SAFD (All-Hazards)",
      nodes: [
        { id: "n1", type: "start", label: "Zgłoszenie 911 do Dispatch", detail: "Pożar, wypadek, nagłe zachorowanie lub zagrożenie środowiskowe." },
        { id: "n2", type: "decision", label: "Czy zdarzenie mieści się w kompetencjach SAFD?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Dysponowanie sił ze Station 18 / sąsiednich stacji", detail: "Dobór pojazdów: Engine, Truck, Rescue, Squad lub Brush." },
        { id: "n4", type: "warning", label: "Przekierowanie / wsparcie innych służb", detail: "Zdarzenia wyłącznie porządkowe lub kryminalne obsługuje LEA (LSPD/LSSD/SAHP)." },
        { id: "n5", type: "process", label: "Działania na miejscu w systemie ICS", detail: "Ochrona życia, stabilizacja zagrożenia, ochrona mienia i środowiska." },
        { id: "n6", type: "end", label: "Zakończenie akcji i raport", detail: "Powrót do gotowości bojowej (In Service) i odnotowanie interwencji." }
      ]
    },
    steps: [
      {
        title: "Poznaj charakter formacji",
        desc: "Zapamiętaj, że SAFD to służba ratownicza o profilu amerykańskiego Fire Department, a nie polska PSP. Posługujemy się amerykańską terminologią (np. Engine, Battalion Chief, Incident Commander), wyjaśnianą w SOP po polsku.",
        checklist: ["Zrozum różnicę między rolą Fire/EMS a służbami porządkowymi (Law Enforcement).", "Używaj prawidłowej nazwy: San Andreas Fire Department (SAFD)."]
      },
      {
        title: "Rozpoznaj zakres all-hazards",
        desc: "Każdy strażak SAFD jest przygotowywany do szerokiego spektrum zdarzeń: od prostych interwencji medycznych po złożone pożary budynków, wypadki i pożary terenów zielonych."
      },
      {
        title: "Odróżniaj standard realny od RP",
        desc: "Zwracaj uwagę na oznaczenia artykułów: Realny standard USA, Uproszczenie RP oraz Hybryda. Dzięki temu unikniesz przenoszenia fikcyjnych skrótów na prawdziwą wiedzę pożarniczą."
      },
      {
        title: "Reprezentuj Station 18 (Beavers)",
        desc: "Niezależnie od stopnia i roli na zmianie, Twoje zachowanie na służbie buduje wizerunek całej stacji oraz departamentu w oczach graczy i społeczności serwera."
      }
    ],
    safety: {
      level: "info",
      title: "Zasada nadrzędna — Realizm i granice RP",
      items: [
        "SAFD jest fikcyjną jednostką FiveM RP. Nie przedstawiaj zasad serwerowych jako obowiązującego prawa w USA ani w Polsce.",
        "Bezpieczeństwo ratowników (Life Safety) stoi zawsze przed ratowaniem mienia — w RP również unikamy nierealistycznego „heroizmu”."
      ]
    },
    rpExample: {
      title: "Wyjaśnienie roli SAFD na miejscu kolizji w Los Santos",
      dispatch: "Engine 18, Rescue 18 — respond to a two-vehicle collision with possible injuries, Vespucci Blvd & Palomino Ave.",
      radio: [
        "Engine 18: \"Dispatch, Engine 18 en route, crew of four.\"",
        "Engine 18: \"Engine 18 on scene, two vehicles moderate damage, blocking lane two. Assuming Vespucci Command.\""
      ],
      narrative: [
        "Kierowca jednego z aut jest zdezorientowany i pyta strażaków, dlaczego nie przyjechało „osobne pogotowie”.",
        "Strażak Engine 18 spokojnie wyjaśnia, że SAFD realizuje zarówno zabezpieczenie techniczne, jak i ratownictwo medyczne (Fire-based EMS), a Rescue 18 już bada drugiego uczestnika zdarzenia.",
        "Równocześnie z policjantem LSPD ustalane są role: policja zabezpiecza ruch i dokumentuje kolizję, a SAFD odpowiada za opiekę nad poszkodowanymi i usunięcie zagrożeń pożarowych."
      ],
      rpNote: "W krótkiej interwencji pokaż wielozadaniowość amerykańskiego Fire Department oraz naturalną współpracę z Law Enforcement bez wchodzenia w ich kompetencje."
    },
    commonMistakes: [
      "Traktowanie SAFD jak policji (np. wystawianie mandatów, samodzielne prowadzenie pościgów lub przeszukań).",
      "Mieszanie polskiego nazewnictwa (np. „JRG”, „KDR”, „GBA”) z amerykańskim bez potrzeby zamiast trzymać się przyjętego standardu SOP.",
      "Przekonanie, że strażak SAFD zajmuje się wyłącznie gaszeniem ognia i ignoruje zdarzenia medyczne lub techniczne.",
      "Brak rozróżnienia między fikcyjną strukturą SAFD a rzeczywistymi departamentami (LAFD/LACoFD)."
    ],
    relatedIds: ["cat01-historia-charakterystyka", "cat01-zakres-obowiazkow", "cat01-podzial-jednostki-stacje"],
    sourceIds: ["safd_rp", "lafd", "lacofd", "usfa"]
  },
  {
    id: "cat01-historia-charakterystyka",
    categoryId: "cat-01",
    code: "1.2",
    title: "Historia i charakterystyka jednostki",
    shortTitle: "Historia i charakterystyka",
    badge: "Organizacja • FiveM RP",
    standardType: "hybrid",
    tags: ["historia", "SAFD", "Kalifornia", "Station 18", "Beavers", "WUI", "charakterystyka"],
    summary:
      "SAFD łączy fikcyjną historię rozwoju służb pożarniczych stanu San Andreas z realną charakterystyką południowej Kalifornii: gęstą urbanistyką, rozległą siecią autostrad, górami oraz wysokim zagrożeniem pożarami lasów.",
    photoId: "fire_station",
    basicInfo: [
      "W świecie gry San Andreas Fire Department powstał z połączenia lokalnych miejskich kompanii gaśniczych Los Santos oraz hrabiowskich placówek obsługujących Blaine County i tereny górskie wokół Mount Chiliad. Celem integracji było ujednolicenie łączności, szkoleń i procedur dowodzenia.",
      "Charakterystyka operacyjna SAFD jest silnie wzorowana na realiach południowej Kalifornii (LAFD, LACoFD i CAL FIRE). Departament mierzy się jednocześnie z pożarami budynków wielorodzinnych i magazynów, wypadkami na wielopasmowych autostradach (Freeways), ratownictwem wodnym i górskim oraz sezonowymi pożarami zarośli na styku lasów i zabudowy (WUI — Wildland-Urban Interface).",
      "W ramach struktury SAFD Station 18 (Beavers) pełni rolę wszechstronnej stacji liniowej utrzymującej stałą gotowość bojową. Jej znak rozpoznawczy symbolizuje wytrwałość, pracę zespołową oraz praktyczne podejście do trudnych zadań ratowniczych."
    ],
    purpose:
      "Zrozumienie specyfiki geograficznej i operacyjnej San Andreas oraz tradycji jednostki Station 18, która kształtuje sposób szkolenia i planowania działań.",
    whenToUse: [
      "Podczas odpraw wprowadzających dla nowych członków Station 18.",
      "W trakcie uroczystości, szkoleń historycznych lub spotkań z innymi frakcjami.",
      "Gdy planujesz scenariusz RP uwzględniający specyfikę terenu (miasto, góry, wybrzeże, tereny pustynne).",
      "Podczas tworzenia tła fabularnego własnej postaci strażaka SAFD."
    ],
    equipment: [
      { name: "Kronika / archiwum Station 18 (RP)", note: "Zapis ważnych akcji i wydarzeń stacji" },
      { name: "Mapa rejonów operacyjnych San Andreas", note: "Rozróżnienie stref miejskich, przemysłowych i leśnych" },
      { name: "Umundurowanie wyjściowe (Class A / Dress Uniform)", linkId: "cat01-profesjonalizm-etyka", note: "Na uroczystości i oficjalne spotkania" }
    ],
    flowchart: {
      title: "Wpływ środowiska San Andreas na profil jednostki",
      nodes: [
        { id: "n1", type: "start", label: "Zróżnicowany teren San Andreas", detail: "Miasto, autostrady, góry, lasy i wybrzeże." },
        { id: "n2", type: "decision", label: "Czy zdarzenie dotyczy terenu miejskiego?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Profil miejski (wzór LAFD)", detail: "Pożary strukturalne, wypadki, EMS, obiekty komercyjne." },
        { id: "n4", type: "process", label: "Profil hrabiowski / leśny (wzór LACoFD / CAL FIRE)", detail: "Pożary zarośli, WUI, ratownictwo górskie i dowóz wody." },
        { id: "n5", type: "process", label: "Wspólny standard ICS i wyposażenia", detail: "Jednolite procedury SAFD niezależnie od rejonu." },
        { id: "n6", type: "end", label: "Spójna gotowość całego departamentu", detail: "Station 18 może wspierać sąsiednie rejony w ramach pomocy wzajemnej." }
      ]
    },
    steps: [
      {
        title: "Poznaj środowisko działania",
        desc: "Zwracaj uwagę na różnice między gęstym centrum Los Santos (krótki czas dojazdu, sieć hydrantów) a terenami Blaine County i gór (dłuższy dojazd, ograniczona woda, trudny teren)."
      },
      {
        title: "Zrozum inspirację kalifornijską",
        desc: "W południowej Kalifornii kluczową rolę odgrywają wiatr, niska wilgotność, suche zarośla, hydranty mokre (wet barrel) i rozbudowany system ICS. To wszystko przekłada się na procedury SAFD."
      },
      {
        title: "Dbaj o dziedzictwo i spójność RP",
        desc: "Tradycja Station 18 (Beavers) polega na wzajemnym szacunku, utrzymywaniu porządku w remizie i przekazywaniu wiedzy młodszym strażakom przez doświadczonych mentorów."
      },
      {
        title: "Buduj wiarygodną historię jednostki",
        desc: "Nie wymyślaj w trakcie akcji nieistniejących skandali czy fikcyjnych uprawnień federalnych — opieraj się na oficjalnej charakterystyce SAFD."
      }
    ],
    safety: {
      level: "info",
      title: "Rozgraniczenie fikcji i faktów historycznych",
      items: [
        "Historia samego SAFD i przydomek „Beavers” są elementami fikcyjnymi stworzonymi dla serwera FiveM RP.",
        "Realne wzorce operacyjne (np. rozwój systemu ICS po wielkich pożarach w Kalifornii w latach 70. XX wieku) pochodzą z historii amerykańskiego pożarnictwa (FEMA/CAL FIRE)."
      ]
    },
    rpExample: {
      title: "Rozmowa w remizie przed pierwszym dyżurem rekruta",
      dispatch: "Brak aktywnego wezwania — czas szkolenia porannego w Station 18.",
      narrative: [
        "Kapitan oprowadza nowego Probationary Firefighter po garażu (Apparatus Bay) i wskazuje tablicę pamiątkową Station 18 Beavers.",
        "Wyjaśnia, dlaczego na ścianie wisi mapa zarówno Los Santos, jak i okolic Paleto Bay oraz masywu Mount Chiliad — załoga musi być gotowa zmienić taktykę z pożaru mieszkania na ochronę domów przy suchym wietrze z gór.",
        "Podkreśla, że tradycja stacji to przede wszystkim solidna robota, a nie efekciarstwo."
      ],
      rpNote: "Elementy lore (maskotka Beavers, historia stacji) świetnie budują klimat w remizie, ale podczas akcji priorytetem pozostają zwięzłe, profesjonalne procedury."
    },
    commonMistakes: [
      "Mieszanie fikcyjnych wydarzeń historycznych SAFD z prawdziwą historią LAFD lub CAL FIRE.",
      "Ignorowanie warunków lokalnych San Andreas (np. traktowanie terenów górskich tak samo jak centrum miasta z hydrantami co 100 metrów).",
      "Brak znajomości podstawowego charakteru służby wzorowanej na Kalifornii."
    ],
    relatedIds: ["cat01-czym-jest-safd", "cat01-misja-wartosci", "cat01-podzial-jednostki-stacje"],
    sourceIds: ["safd_rp", "lafd", "lacofd", "calfire"]
  },
  {
    id: "cat01-zakres-obowiazkow",
    categoryId: "cat-01",
    code: "1.3",
    title: "Zakres obowiązków SAFD",
    shortTitle: "Zakres obowiązków",
    badge: "Kompetencje • Standard Hybrydowy",
    standardType: "hybrid",
    tags: ["obowiązki", "kompetencje", "all-hazards", "EMS", "HazMat", "ratownictwo", "gaszenie pożarów"],
    summary:
      "SAFD odpowiada za pełne spektrum zadań ratowniczo-gaśniczych (model all-hazards): gaszenie pożarów, ratownictwo medyczne, techniczne, chemiczne, wodne, wysokościowe, leśne oraz profilaktykę.",
    photoId: "residential_house_fire",
    basicInfo: [
      "Podstawowe kompetencje amerykańskiego Fire Department wynikają z zasady ochrony życia, stabilizacji zdarzenia i ochrony mienia. W praktyce oznacza to, że strażacy SAFD są pierwszą linią reagowania przy niemal każdym zagrożeniu fizycznym, chemicznym lub medycznym.",
      "W ramach codziennej służby departament realizuje: gaszenie pożarów budynków i pojazdów, walkę z pożarami lasów i zarośli (Wildland), ratownictwo drogowe (Extrication), pierwszą pomoc i ratownictwo medyczne (EMS), wstępną ocenę zagrożeń HazMat, ratownictwo specjalistyczne (wodne, wysokościowe, poszukiwawczo-ratownicze) oraz działania prewencyjne.",
      "Równie ważne jest rozumienie tego, czego SAFD nie robi: departament nie prowadzi śledztw kryminalnych, nie egzekwuje prawa ruchu drogowego, nie zatrzymuje podejrzanych ani nie zastępuje prokuratora czy koronera."
    ],
    purpose:
      "Jasne wyznaczenie granic kompetencji SAFD, aby załogi dokładnie wiedziały, jakie zadania podejmują samodzielnie, a kiedy należy wezwać wsparcie wyspecjalizowanych służb lub zespołów.",
    whenToUse: [
      "Podczas wstępnej oceny zgłoszenia (Dispatch) i dojazdu na miejsce zdarzenia.",
      "Gdy na miejscu pojawia się spór kompetencyjny między służbami (np. Fire vs Law Enforcement).",
      "Podczas planowania szkoleń okresowych dla strażaków Station 18.",
      "W sytuacjach wymagających wezwania jednostek specjalistycznych (HazMat, Technical Rescue, Air Ops)."
    ],
    equipment: [
      { name: "Pełny zestaw PPE / Turnout Gear", note: "Podstawowa ochrona do działań gaśniczych i technicznych" },
      { name: "Zestaw medyczny BLS / Trauma Bag", note: "Do interwencji EMS i wsparcia poszkodowanych" },
      { name: "Podstawowe narzędzia ręczne i hydrauliczne", note: "Dostęp do poszkodowanych i ratownictwo drogowe" },
      { name: "Detektor wielogazowy / lornetka / ERG", note: "Rozpoznanie zagrożeń środowiskowych i HazMat" }
    ],
    flowchart: {
      title: "Klasyfikacja zdarzenia w zakresie obowiązków SAFD",
      nodes: [
        { id: "n1", type: "start", label: "Zdarzenie w rejonie operacyjnym", detail: "Odebrane przez Dispatch lub zauważone na patrolu." },
        { id: "n2", type: "decision", label: "Czy występuje zagrożenie życia, pożar, wypadek lub skażenie?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Podjęcie działań przez SAFD", detail: "Zabezpieczenie sceny, triaż, gaszenie lub stabilizacja." },
        { id: "n4", type: "end", label: "Zdarzenie poza profilem pilnym", detail: "Przekazanie do odpowiedniej instytucji miejskiej lub LEA." },
        { id: "n5", type: "decision", label: "Czy wymagane są siły specjalistyczne?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "warning", label: "Wezwij HazMat / Tech Rescue / Wildland / Air Ops", detail: "Nie przekraczaj własnego poziomu wyszkolenia i sprzętu." },
        { id: "n7", type: "end", label: "Realizacja zadania siłami własnymi", detail: "Przekazanie bezpiecznego miejsca właścicielowi lub policji." }
      ]
    },
    steps: [
      {
        title: "Gaszenie pożarów i ochrona przed ogniem",
        desc: "Obejmuje pożary budynków (Structure Fires), pojazdów (Vehicle Fires), traw i lasów (Brush/Wildland Fires) oraz dogaszanie i kontrolę pogorzeliska (Overhaul)."
      },
      {
        title: "Ratownictwo techniczne i drogowe",
        desc: "Zabezpieczenie miejsca wypadku, stabilizacja pojazdów, uwalnianie osób zakleszczonych (Extrication), usuwanie zagrożeń energetycznych i wycieków."
      },
      {
        title: "Ratownictwo medyczne (Fire-based EMS)",
        desc: "Udzielanie pomocy medycznej w zakresie posiadanych uprawnień (EMR/EMT/Paramedic), prowadzenie resuscytacji (RKO/AED) oraz przygotowanie pacjenta do transportu."
      },
      {
        title: "Reagowanie wstępne na zagrożenia specjalistyczne",
        desc: "W przypadku HazMat, katastrof budowlanych czy akcji wodnych/górskich strażacy liniowi izolują strefę zagrożenia i wzywają zespoły specjalistyczne, nie ryzykując nieprzygotowanego wejścia."
      },
      {
        title: "Prewencja i gotowość stacji",
        desc: "Obowiązki obejmują również kontrolę sprzętu, ćwiczenia, przeglądy hydrantów oraz edukację obywateli w zakresie bezpieczeństwa pożarowego."
      }
    ],
    table: {
      caption: "Obszary działania SAFD i granice kompetencji",
      headers: ["Obszar", "Zakres SAFD", "Kto przejmuje lub wspiera"],
      rows: [
        ["Pożary budynków i aut", "Rozpoznanie, gaszenie, ewakuacja, oddymianie, overhaul", "Policja: ruch i zabezpieczenie; Fire Marshal/Investigator: przyczyny podpaleń"],
        ["Wypadki drogowe", "Zabezpieczenie ppoż., stabilizacja, dostęp, pomoc medyczna", "LEA: ustalenie winy, ruch, protokół; pomoc drogowa: odholowanie"],
        ["Nagłe zachorowania (EMS)", "Ocena ABCDE, BLS/ALS, stabilizacja i transport (Rescue/RA)", "Szpital / lekarz dyżurny: dalsza diagnostyka i leczenie"],
        ["HazMat", "Rozpoznanie z dystansu, izolacja strefy, wstępna dekontaminacja", "Zespół HazMat Technician oraz odpowiednie służby środowiskowe"],
        ["Przestępstwa / bójki / broń", "Oczekiwanie na zabezpieczenie sceny (Stage Away), następnie EMS", "LSPD / LSSD / SAHP: pacyfikacja i zabezpieczenie taktyczne"]
      ]
    },
    safety: {
      level: "warning",
      title: "Zasada działania w granicach wyszkolenia",
      items: [
        "W przypadku zdarzeń z bronią lub przemocą nie wjeżdżaj na nieoznakowane lub niezabezpieczone miejsce — czekaj w strefie bezpiecznej (Staging) na sygnał od policji.",
        "Nie podejmuj zadań HazMat Technician ani ratownictwa wysokościowego bez wymaganego przeszkolenia i sprzętu (NFPA 1500 / 1670/2500)."
      ]
    },
    rpExample: {
      title: "Pożar samochodu z podejrzeniem podpalenia",
      dispatch: "Engine 18 — vehicle fire behind the strip mall, Strawberry Ave. Unknown cause.",
      radio: [
        "Engine 18: \"Engine 18 on scene, single sedan fully involved, no exposures threatened. Pulling bumper line.\"",
        "Engine 18: \"Fire knocked down. Requesting LSPD for suspicious circumstances — possible accelerant odor.\""
      ],
      narrative: [
        "Załoga Engine 18 gasi pojazd i sprawdza, czy w środku lub w pobliżu nie ma osób poszkodowanych.",
        "Po ugaszeniu strażacy zauważają ślady wskazujące na możliwe podpalenie, ale nie przeszukują terenu jak detektywi ani nie zatrzymują świadków.",
        "Informują Dispatch i LSPD, chronią ślady przed zadeptaniem i przekazują miejsce funkcjonariuszom po zakończeniu dogaszania."
      ],
      rpNote: "Świetny przykład pokazania profesjonalnego rozdziału kompetencji: SAFD gasi i chroni ślady, a policja i Fire Investigator badają aspekt kryminalny."
    },
    commonMistakes: [
      "Wchodzenie na aktywną strzelaninę bez potwierdzenia bezpiecznej sceny od Law Enforcement.",
      "Przeszukiwanie kieszeni poszkodowanych w celu „sprawdzenia dowodu lub broni” zamiast skupienia na pomocy medycznej.",
      "Podejmowanie prac z wyciekiem nieznanej substancji chemicznej w zwykłym stroju bojowym bez aparatu SCBA i izolacji strefy.",
      "Zaniedbywanie obowiązków niebojowych (inspekcje sprzętu, szkolenia, gotowość remizy)."
    ],
    relatedIds: ["cat01-czym-jest-safd", "cat01-wspolpraca-sluzby", "cat01-podzial-jednostki-stacje"],
    sourceIds: ["safd_rp", "nfpa_1710", "nfpa_1500", "nfpa_1670", "usfa"]
  },
  {
    id: "cat01-misja-wartosci",
    categoryId: "cat-01",
    code: "1.4",
    title: "Misja i wartości jednostki",
    shortTitle: "Misja i wartości",
    badge: "Kultura służby • FiveM RP",
    standardType: "rp",
    tags: ["misja", "wartości", "motto", "odwaga", "etyka", "Station 18", "Beavers"],
    summary:
      "Misją SAFD Station 18 jest szybka, profesjonalna i bezpieczna ochrona życia, mienia oraz środowiska. Wartości jednostki opierają się na haśle: Odwaga, Służba, Ochrona — Gotowi do działania.",
    photoId: "honor_guard_ceremony",
    basicInfo: [
      "Motto SAFD Station 18 brzmi: „Courage, Duty, Protection — Ready to Respond” (Odwaga, Służba, Ochrona — Gotowi do działania). Nie jest to jedynie slogan na naszywce, lecz praktyczny drogowskaz przy podejmowaniu decyzji zarówno w remizie, jak i podczas wymagających akcji.",
      "Priorytety taktyczne departamentu układają się w stałą kolejność, znaną w USA jako RECEO-VS / Life Safety First: 1. Ochrona życia (poszkodowanych i ratowników), 2. Stabilizacja zdarzenia, 3. Ochrona mienia i środowiska.",
      "W środowisku FiveM RP wartości jednostki przekładają się również na kulturę fair play: szacunek do innych graczy, budowanie realistycznej narracji ratowniczej oraz unikanie toksycznej rywalizacji."
    ],
    purpose:
      "Ukształtowanie wspólnego etosu pracy w Station 18, dzięki któremu każda zmiana podejmuje decyzje w duchu odpowiedzialności, solidarności i profesjonalizmu.",
    whenToUse: [
      "Podczas rozstrzygania trudnych wyborów taktycznych (ryzyko vs potencjalna korzyść).",
      "W codziennych relacjach w zespole oraz podczas szkolenia rekrutów.",
      "W kontakcie z obywatelami w sytuacjach silnego stresu, straty lub paniki.",
      "Podczas oficjalnych uroczystości departamentu i podsumowań po akcjach (After Action Review)."
    ],
    equipment: [
      { name: "Naszywka i odznaka Station 18 Beavers", note: "Symbol przynależności i odpowiedzialności" },
      { name: "Zasady etyczne i regulamin serwera", note: "Spójność zachowania IC oraz OOC" },
      { name: "Karta wartości / motto na odprawie", note: "Przypomnienie priorytetów przy starcie zmiany" }
    ],
    flowchart: {
      title: "Kompas wartości SAFD przy podejmowaniu decyzji",
      nodes: [
        { id: "n1", type: "start", label: "Sytuacja wymagająca decyzji", detail: "Na akcji lub w życiu stacji." },
        { id: "n2", type: "decision", label: "Czy działanie jest bezpieczne dla zespołu i nie naraża niepotrzebnie życia?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "decision", label: "Czy jest uczciwe, profesjonalne i zgodne z SOP?", yesTo: "n5", noTo: "n4" },
        { id: "n4", type: "warning", label: "Wstrzymaj się i skonsultuj z przełożonym", detail: "Przeanalizuj bezpieczniejszą alternatywę." },
        { id: "n5", type: "process", label: "Realizacja zadania w duchu służby", detail: "Wzajemne wsparcie, jasna komunikacja, szacunek." },
        { id: "n6", type: "end", label: "Godna reprezentacja SAFD Station 18", detail: "Zaufanie obywateli i zespołu." }
      ]
    },
    steps: [
      {
        title: "Odwaga (Courage) — rozsądna, nie brawurowa",
        desc: "Odwaga w straży pożarnej oznacza opanowanie strachu i wykonywanie trudnych zadań z wykorzystaniem procedur i sprzętu, a nie bezmyślne łamanie zasad bezpieczeństwa."
      },
      {
        title: "Służba (Duty) — gotowość każdego dnia",
        desc: "Punktualność, rzetelna kontrola sprzętu, chęć nauki i wspieranie partnera na zmianie to fundament prawdziwej służby."
      },
      {
        title: "Ochrona (Protection) — życie zawsze na pierwszym miejscu",
        desc: "Chronimy obywateli, ich mienie i środowisko, ale pamiętamy, że nie możemy nikomu pomóc, jeśli sami staniemy się kolejną ofiarą."
      },
      {
        title: "Braterstwo i szacunek (Brotherhood / Teamwork)",
        desc: "Na akcji nikt nie działa sam. Słuchamy uwag kolegów (również młodszych stopniem), gdy zauważają zagrożenie."
      }
    ],
    safety: {
      level: "info",
      title: "Odwaga nie oznacza nieśmiertelności",
      items: [
        "W amerykańskiej straży obowiązuje zasada zarządzania ryzykiem: „Risk a lot to save a lot; risk a little to save a little; risk nothing to save what is already lost”.",
        "Wycofanie się z niestabilnego, pustego budynku to nie tchórzostwo — to przejaw profesjonalizmu i troski o załogę."
      ]
    },
    rpExample: {
      title: "Decyzja o rezygnacji z wejścia do pustego magazynu",
      dispatch: "Engine 18, Truck 18 — confirmed structure fire, abandoned warehouse, Cypress Flats.",
      radio: [
        "Engine 18 (IC): \"All units, defensive operations only. Warehouse is confirmed vacant with roof sagging. Establishing collapse zone.\""
      ],
      narrative: [
        "Młody strażak pyta, czy nie powinni wejść do środka z linią gaśniczą, żeby „szybciej ugasić”.",
        "Kapitan przypomina zasadę ochrony życia: budynek jest pusty, dach grozi zawaleniem, więc nikt nie będzie ryzykował życia za puste ściany.",
        "Załoga prowadzi skuteczne gaszenie z zewnątrz z bezpiecznej odległości."
      ],
      rpNote: "Pokazanie świadomego wycofania się do taktyki defensywnej jest jednym z najbardziej realistycznych i wartościowych elementów RP strażackiego."
    },
    commonMistakes: [
      "Mylenie odwagi z brawurą i samotnym wbieganiem w ogień bez sprzętu oraz asekuracji.",
      "Lekceważenie drobnych zgłoszeń (np. zablokowane drzwi, fałszywy alarm) — każdy obywatel zasługuje na szacunek.",
      "Budowanie ego zamiast pracy zespołowej.",
      "Zapominanie o zasadzie: najpierw bezpieczeństwo, potem szybkość."
    ],
    relatedIds: ["cat01-historia-charakterystyka", "cat01-profesjonalizm-etyka", "cat01-podstawowe-zasady-sluzby"],
    sourceIds: ["safd_rp", "usfa", "nfpa_1500"]
  },
  {
    id: "cat01-podstawowe-zasady-sluzby",
    categoryId: "cat-01",
    code: "1.5",
    title: "Podstawowe zasady służby",
    shortTitle: "Podstawowe zasady",
    badge: "Regulamin • Hybryda USA/RP",
    standardType: "hybrid",
    tags: ["zasady", "bezpieczeństwo", "buddy system", "2-in 2-out", "gotowość", "dyscyplina"],
    summary:
      "Zbiór fundamentalnych reguł obowiązujących każdego strażaka SAFD od momentu wejścia na zmianę do jej zakończenia: bezpieczeństwo załogi, zasada pary (Buddy System), dyscyplina i gotowość sprzętu.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Praca w straży pożarnej wiąże się z realnym ryzykiem fizycznym i psychologicznym, dlatego departamenty w USA opierają służbę na żelaznych nawykach (zgodnych m.in. z NFPA 1500 i przepisami OSHA). Nawet w warunkach FiveM RP ich przestrzeganie gwarantuje spójność i realizm każdej akcji.",
      "Najważniejsze zasady to: nigdy nie działaj w pojedynkę w strefie zagrożenia (Buddy System / Crew Integrity), utrzymuj gotowość sprzętu przed i po każdym wyjeździe, wykonuj polecenia w ramach łańcucha dowodzenia oraz zachowuj trzeźwość umysłu i dyskrecję.",
      "Każdy członek Station 18 ma również prawo i obowiązek zgłosić natychmiastowe zagrożenie (Stop Work Authority), jeśli zauważy sytuację zagrażającą życiu innego strażaka lub poszkodowanego."
    ],
    purpose:
      "Wprowadzenie prostych, zapamiętywalnych reguł codziennego funkcjonowania, które chronią strażaków przed najczęstszymi błędami na służbie.",
    whenToUse: [
      "Przez cały czas trwania zmiany w Station 18 oraz w terenie.",
      "Podczas każdego wejścia do strefy IDLH (bezpośrednie zagrożenie dla życia i zdrowia).",
      "W trakcie przejmowania i przekazywania wozów oraz wyposażenia.",
      "Gdy istnieje wątpliwość, czy podjąć ryzykowne działanie bez wsparcia."
    ],
    equipment: [
      { name: "Środki ochrony osobistej (PPE) przypisane do załogi", note: "Kompletne i gotowe przy wozie (Turnout Gear)" },
      { name: "System ewidencji załogi (Accountability Tag / Passport)", note: "Śledzenie, kto jest w strefie zagrożenia" },
      { name: "Radio osobiste z kanałem taktycznym", note: "Stały kontakt z dowódcą i zespołem" }
    ],
    flowchart: {
      title: "Codzienna pętla podstawowych zasad służby",
      nodes: [
        { id: "n1", type: "start", label: "Objęcie służby", detail: "Trzeźwość, regulaminowe umundurowanie, meldunek." },
        { id: "n2", type: "process", label: "Sprawdzenie sprzętu i wozu", detail: "Gotowość bojowa przed pierwszym alarmem." },
        { id: "n3", type: "decision", label: "Czy na akcji zachowana jest zasada zespołu (min. 2 osoby)?", yesTo: "n4", noTo: "n5" },
        { id: "n4", type: "process", label: "Realizacja zadania wg rozkazu dowódcy", detail: "Stała łączność i kontrola zużycia powietrza/sił." },
        { id: "n5", type: "warning", label: "Zatrzymaj działanie — poczekaj na partnera / asekurację", detail: "Brak wyjątków, poza skrajnym ratowaniem życia wg oceny IC." },
        { id: "n6", type: "end", label: "Regeneracja, odtworzenie gotowości i raport", detail: "Wóz gotowy do kolejnego wyjazdu." }
      ]
    },
    steps: [
      {
        title: "Zasada zespołu (Crew Integrity / Buddy System)",
        desc: "W strefie zadymienia, ognia lub ruchu drogowego zawsze poruszaj się co najmniej w parach. Zespół wchodzi razem, pracuje razem i wychodzi razem."
      },
      {
        title: "Reguła 2-In / 2-Out (OSHA 29 CFR 1910.134)",
        desc: "Przy pożarach wewnętrznych w atmosferze IDLH na dwóch strażaków wchodzących do środka powinno przypadać dwóch gotowych do natychmiastowego ratunku na zewnątrz (wyjątek: potwierdzony bezpośredni ratunek życia)."
      },
      {
        title: "Gotowość do natychmiastowego wyjazdu",
        desc: "Po powrocie z interwencji najpierw doprowadź sprzęt, wodę i pojazd do pełnej gotowości (Restock / Refuel), dopiero potem odpoczywaj lub jedz posiłek."
      },
      {
        title: "Słuchaj poleceń i nie zmieniaj planu na własną rękę",
        desc: "Wykonywanie samowolnych manewrów (freelancing) dezorganizuje akcję i stwarza zagrożenie dla innych załóg."
      },
      {
        title: "Bezpieczeństwo komunikacji i dyskrecja",
        desc: "Nie nagrywaj i nie ujawniaj wrażliwych danych poszkodowanych osobom postronnym. Na radiu mów krótko, rzeczowo i w języku jawnym."
      }
    ],
    safety: {
      level: "danger",
      title: "Zakaz „freelancingu” i samotnych wejść",
      items: [
        "Samowolne działanie bez wiedzy dowódcy (freelancing) jest jedną z najczęstszych przyczyn wypadków śmiertelnych strażaków w raportach NIOSH.",
        "Jeżeli utracisz kontakt z partnerem lub zgubisz drogę w dymie, nie działaj chaotycznie — zatrzymaj się i zgłoś problem na radiu zgodnie z procedurą MAYDAY."
      ]
    },
    rpExample: {
      title: "Wstrzymanie samotnego wejścia do zadymionego budynku",
      dispatch: "Engine 18 — residential structure fire, smoke visible from second floor, Forum Drive.",
      radio: [
        "Engine 18: \"Engine 18 on scene, light smoke from alpha side. Waiting for Rescue 18 / Truck 18 to establish 2-in/2-out before interior entry unless confirmed rescue.\""
      ],
      narrative: [
        "Nowy strażak chce od razu wybić drzwi i wbiec do środka sam z prądownicą.",
        "Kierowca (Engineer) przypomina mu o zasadzie pary i 2-In/2-Out: dopóki nie mają kompletnego wsparcia albo potwierdzonej osoby wewnątrz, prowadzą rozpoznanie 360° i rozwijają linię z zewnątrz.",
        "Po dojeździe drugiej załogi zespół wchodzi już w pełnej obsadzie i pod nadzorem IC."
      ],
      rpNote: "Nawet na mniejszym serwerze, gdzie brakuje pełnych 4 osób na wozie, wyraźne trzymanie się zasady pary (min. 2 strażaków razem) i omówienie 2-In/2-Out nadaje akcji ogromny realizm."
    },
    commonMistakes: [
      "Freelancing — bieganie w inne miejsce akcji bez meldunku do IC lub kapitana.",
      "Wchodzenie do zadymionego budynku w pojedynkę bez asekuracji i łączności.",
      "Zostawianie pustego zbiornika wody lub rozładowanego sprzętu po zakończeniu akcji.",
      "Lekceważenie obowiązku zapięcia pasów w pojeździe lub braku pełnego PPE na miejscu akcji."
    ],
    relatedIds: ["cat01-rozpoczynanie-sluzby", "cat01-struktura-dowodzenia", "cat01-zachowanie-podczas-sluzby"],
    sourceIds: ["osha_fire", "nfpa_1500", "niosh_fire", "safd_rp"]
  },
  {
    id: "cat01-organizacja-fire-department",
    categoryId: "cat-01",
    code: "1.6",
    title: "Organizacja Fire Department",
    shortTitle: "Organizacja departamentu",
    badge: "Struktura • Standard Hybrydowy",
    standardType: "hybrid",
    tags: ["organizacja", "batalion", "biura", "dywizje", "Operations", "Training", "EMS", "Prevention"],
    summary:
      "Amerykański departament straży pożarnej dzieli się na piony funkcjonalne (biura/dywizje) — od operacji liniowych, przez ratownictwo medyczne i szkolenia, po prewencję oraz logistykę.",
    photoId: "command_post",
    basicInfo: [
      "Duży departament w USA, taki jak LAFD czy LACoFD, przypomina rozbudowaną instytucję podzieloną na wyraźne piony (Bureaus / Divisions). Dzięki temu załogi wyjazdowe mogą skupić się na akcjach ratowniczych, podczas gdy zaplecze dba o szkolenia, sprzęt, budynki i profilaktykę.",
      "W uproszczonej wersji SAFD Station 18 wyróżniamy kluczowe obszary: Pion Operacyjny (Operations — stacje liniowe, pojazdy i zmiany bojowe), Pion Medyczny (EMS Division — nadzór nad standardem EMT/Paramedic), Pion Szkoleniowy (Training Bureau — Akademia SAFD), Pion Prewencji i Dochodzeń (Fire Prevention / Fire Marshal) oraz Logistykę (Support Services — serwis wozów i magazyn).",
      "W małej obsadzie serwerowej jeden oficer może łączyć kilka ról administracyjnych, ale podział obowiązków pozostaje przejrzysty i zrozumiały."
    ],
    purpose:
      "Wyjaśnienie, jak działa cały organizm SAFD poza samym garażem stacji oraz do kogo zwracać się w sprawach szkoleń, sprzętu, procedur czy awansów.",
    whenToUse: [
      "Gdy potrzebujesz ustalić właściwy pion dla wniosku szkoleniowego, awansu lub zgłoszenia usterki.",
      "Podczas tworzenia rozbudowanych scenariuszy RP (np. inspekcja Fire Marshal, ćwiczenia z Training Bureau).",
      "W trakcie omawiania ścieżki kariery w SAFD."
    ],
    equipment: [
      { name: "Schemat organizacyjny SAFD", note: "Podział pionów i relacje służbowe" },
      { name: "System dokumentacji i formularzy (RP)", note: "Raporty ze szkoleń, przeglądów i interwencji" },
      { name: "Łączność służbowa (kanały administracyjne)", note: "Kontakt poza kanałem taktycznym" }
    ],
    flowchart: {
      title: "Podział funkcjonalny SAFD (uproszczony model USA)",
      nodes: [
        { id: "n1", type: "start", label: "Kierownictwo SAFD (Fire Chief / Deputy Chief)", detail: "Strategia, polityka departamentu, współpraca międzyagencyjna." },
        { id: "n2", type: "process", label: "Operations Division", detail: "Stacje, bataliony, zmiany bojowe — w tym Station 18." },
        { id: "n3", type: "process", label: "EMS & Training Division", detail: "Akademia, egzaminy, nadzór nad kompetencjami medycznymi." },
        { id: "n4", type: "process", label: "Prevention & Support Services", detail: "Inspekcje ppoż., dochodzenia pożarowe, logistyka i serwis." },
        { id: "n5", type: "decision", label: "Czy sprawa wymaga decyzji operacyjnej na akcji?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "warning", label: "Przekaż do łańcucha dowodzenia Operations / IC", detail: "Na akcji decyduje struktura ICS, nie administracja biurowa." },
        { id: "n7", type: "end", label: "Skieruj do właściwego biura/koordynatora", detail: "Rozwiązanie sprawy bez obciążania kanału bojowego." }
      ]
    },
    steps: [
      {
        title: "Rozróżniaj służbę operacyjną od administracyjnej",
        desc: "Na wyjazdach najważniejsze są decyzje dowódcy zdarzenia i stacji (Line Command). Kwestie szkoleń, budżetu czy regulaminu należą do pracy biurowej (Staff Functions)."
      },
      {
        title: "Poznaj rolę zmian bojowych (Shifts / Platoons)",
        desc: "W USA zawodowa straż działa zwykle w systemie rotacyjnym (np. Platoon A, B, C w cyklu 24/48 lub zmodyfikowanym kalifornijskim Kelly schedule). W FiveM RP często upraszczamy to do aktywnej zmiany na serwerze."
      },
      {
        title: "Współpracuj z pionem szkoleniowym",
        desc: "Wszystkie certyfikacje (np. kierowca-operator, EMT, Paramedic, HazMat) są nadawane i weryfikowane według standardów Akademii."
      },
      {
        title: "Zgłaszaj problemy właściwą drogą",
        desc: "Usterki techniczne sprzętu kieruj przez przełożonego do logistyki, a incydenty naruszenia bezpieczeństwa do Safety Officer lub dowództwa stacji."
      }
    ],
    table: {
      caption: "Główne piony organizacyjne w SAFD (na bazie realiów USA)",
      headers: ["Pion (Division / Bureau)", "Główne zadania", "Przykład w FiveM RP"],
      rows: [
        ["Operations (Operacyjny)", "Wyjazdy bojowe, obsada stacji, koordynacja batalionów", "Codzienne dyżury Engine 18, Truck 18, Rescue 18"],
        ["EMS (Medyczny)", "Protokoły medyczne, nadzór EMT/Paramedic, zapas leków", "Recertyfikacja BLS/ALS i kontrola toreb medycznych"],
        ["Training / Academy (Szkoleniowy)", "Rekrutacja, Akademia, egzaminy, ćwiczenia", "Egzaminy praktyczne dla Probationary Firefighter"],
        ["Fire Prevention (Prewencja)", "Kontrole budynków, zezwolenia, Fire Investigation", "Inspekcja lokalu lub ustalanie przyczyny pożaru"],
        ["Support / Logistics (Wsparcie)", "Serwis wozów, magazyny PPE, łączność", "Wycofanie wozu z usterką (Out of Service) do naprawy"]
      ]
    },
    safety: {
      level: "info",
      title: "Rozdział rzeczywistości od uproszczenia serwerowego",
      items: [
        "Realne departamenty jak LAFD zatrudniają tysiące osób i mają dziesiątki wyspecjalizowanych biur.",
        "W FiveM RP część pionów łączy się w rękach zarządu SAFD, ale warto zachować ich nazewnictwo i logikę pracy."
      ]
    },
    rpExample: {
      title: "Wykrycie usterki pompy podczas kontroli porannej",
      dispatch: "Brak aktywnego wezwania — rutynowy przegląd w Station 18.",
      radio: [
        "Engine 18 (Engineer): \"Dispatch, Engine 18 requesting temporary Out of Service for mechanical check — minor pump valve leak.\""
      ],
      narrative: [
        "Podczas testu pompy kierowca-operator zauważa nieszczelność zaworu i natychmiast powiadamia Kapitana.",
        "Zamiast jeździć uszkodzonym wozem, zgłaszają go jako Out of Service do pionu logistyki i na czas naprawy przechodzą na pojazd rezerwowy (Reserve Engine)."
      ],
      rpNote: "Użycie prostych elementów organizacji (Support/Logistics, Reserve Engine) sprawia, że świat gry żyje również poza samymi pożarami."
    },
    commonMistakes: [
      "Oczekiwanie, że każdy pojedynczy strażak liniowy jest jednocześnie śledczym od podpaleń, mechanikiem i szefem akademii.",
      "Załatwianie spraw administracyjnych (urlopy, awanse, egzaminy) na kanale radiowym przeznaczonym do akcji.",
      "Omijanie struktur pionowych bez uzasadnienia (brak poinformowania przełożonego stacji)."
    ],
    relatedIds: ["cat01-struktura-dowodzenia", "cat01-stopnie-sluzbowe", "cat01-podzial-jednostki-stacje"],
    sourceIds: ["lafd", "lacofd", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat01-struktura-dowodzenia",
    categoryId: "cat-01",
    code: "1.7",
    title: "Struktura dowodzenia (Chain of Command)",
    shortTitle: "Struktura dowodzenia",
    badge: "Dowodzenie • FEMA NIMS",
    standardType: "hybrid",
    tags: ["Chain of Command", "łańcuch dowodzenia", "Unity of Command", "Span of Control", "ICS", "dowodzenie"],
    summary:
      "Łańcuch dowodzenia (Chain of Command) określa jasną ścieżkę wydawania poleceń i raportowania — zarówno codziennie w remizie, jak i podczas akcji w ramach systemu ICS (Unity of Command i Span of Control).",
    photoId: "command_post",
    basicInfo: [
      "W amerykańskiej straży pożarnej obowiązują dwie kluczowe zasady pochodzące z systemu NIMS/ICS (FEMA): Unity of Command (jedność dowodzenia — każdy strażak raportuje bezpośrednio tylko do jednego przełożonego) oraz Span of Control (rozpiętość kierowania — jeden dowódca powinien kierować optymalnie 3 do 7 osobami lub zespołami, idealnie 5).",
      "Łańcuch dowodzenia w Station 18 idzie od strażaka/rekruta przez dowódcę zastępu (Company Officer — Lieutenant/Captain), Battalion Chief, aż po Assistant/Deputy Chief i Fire Chief. Na miejscu akcji obowiązuje jednak także zasada funkcji: pierwszy przybyły doświadczony strażak może pełnić rolę tymczasowego IC (Incident Commander) do czasu przekazania dowodzenia oficerowi.",
      "Zasada ta nie ma na celu tworzenia sztywnej biurokracji, lecz zapobieganie sprzecznym rozkazom w hałasie, stresie i ograniczonym czasie."
    ],
    purpose:
      "Zapewnienie płynnego przepływu informacji i jednoznacznych decyzji bez chaosu, duplikowania poleceń i pomijania przełożonych.",
    whenToUse: [
      "Przy przekazywaniu problemów, wniosków lub raportów w codziennej służbie (Chain of Command).",
      "Podczas każdej interwencji wymagającej koordynacji więcej niż jednej osoby lub pojazdu.",
      "W sytuacji, gdy wyższy oficer przejmuje dowodzenie (Transfer of Command) na miejscu zdarzenia.",
      "Gdy istnieje zagrożenie bezpieczeństwa — wówczas zgłaszasz je natychmiast do najbliższego przełożonego i IC."
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board)", note: "Śledzenie sił i przypisanych zadań na akcji" },
      { name: "Kanał taktyczny radia", note: "Spójny obieg informacji przez IC" },
      { name: "Kamizelka dowódcy (Command Vest)", note: "Wizualne oznaczenie IC w terenie" }
    ],
    flowchart: {
      title: "Przepływ informacji w Chain of Command",
      nodes: [
        { id: "n1", type: "start", label: "Potrzeba decyzji lub zgłoszenia", detail: "Strażak zauważa problem na stacji lub w akcji." },
        { id: "n2", type: "decision", label: "Czy jest to natychmiastowe zagrożenie życia (np. MAYDAY / zawalenie)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Natychmiastowy meldunek alarmowy na kanale taktycznym", detail: "Bezpieczeństwo omija szczeble administracyjne!" },
        { id: "n4", type: "process", label: "Zgłoś do bezpośredniego przełożonego", detail: "Company Officer (Lieutenant / Captain)." },
        { id: "n5", type: "decision", label: "Czy przełożony może rozwiązać sprawę na swoim poziomie?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "end", label: "Decyzja i realizacja zadania", detail: "Sprawa zamknięta na właściwym szczeblu." },
        { id: "n7", type: "process", label: "Eskalacja do Battalion Chief / wyższego dowództwa", detail: "Z zachowaniem ciągłości informacji." }
      ]
    },
    steps: [
      {
        title: "Stosuj Unity of Command",
        desc: "Słuchaj poleceń swojego bezpośredniego dowódcy (np. Captain na Engine 18), aby nie otrzymywać sprzecznych zadań od różnych osób jednocześnie."
      },
      {
        title: "Pilnuj Span of Control (3–7, optymalnie 5)",
        desc: "Jeżeli pod jednego IC podlega zbyt wiele załóg na dużej akcji, wyznacza się grupy lub sektory (np. Fire Attack, Search, Medical, Water Supply)."
      },
      {
        title: "Przekazuj polecenia i potwierdzaj ich odbiór",
        desc: "W stresie zawsze stosuj krótkie potwierdzenie (Echo / Read-back), aby dowódca miał pewność, że zrozumiałeś zadanie i miejsce jego wykonania."
      },
      {
        title: "Wiedz, kiedy wolno ominąć szczebel",
        desc: "Łańcuch dowodzenia jest święty w codziennych sprawach służbowych. Wyjątkiem są bezpośrednie zagrożenia życia, ewidentne naruszenia bezpieczeństwa oraz sprawy dyscyplinarne dotyczące właśnie Twojego przełożonego."
      }
    ],
    safety: {
      level: "warning",
      title: "Wyjątek bezpieczeństwa",
      items: [
        "Chain of Command nigdy nie może blokować zgłoszenia zagrożenia typu MAYDAY, spadającej konstrukcji czy nagłego pogorszenia stanu poszkodowanego.",
        "Na akcji unikaj wydawania poleceń bezpośrednio strażakom z innego wozu bez wiedzy ich Company Officera — zawsze komunikuj się przez dowódców lub IC."
      ]
    },
    rpExample: {
      title: "Przekazanie dowodzenia przy dużym pożarze",
      dispatch: "Engine 18, Truck 18, Battalion 18 — working commercial fire, La Mesa.",
      radio: [
        "Engine 18: \"Battalion 18, Engine 18 has La Mesa Command. Fire in rear warehouse, primary search underway by Truck 18.\"",
        "Battalion 18: \"Copy, Battalion 18 is assuming La Mesa Command. Engine 18, remain Fire Attack.\""
      ],
      narrative: [
        "Pierwszy na miejscu Kapitan Engine 18 objął wstępne dowodzenie i rozdzielił zadania.",
        "Po przybyciu Battalion 18 nie przerywa pracy załóg chaotycznymi krzykami — spokojnie odbiera krótki raport sytuacyjny i formalnie przejmuje Command z wozu dowódczego."
      ],
      rpNote: "Krótkie i jasne Transfer of Command natychmiast porządkuje nawet bardzo dynamiczną akcję z udziałem wielu graczy."
    },
    commonMistakes: [
      "Pisanie bezpośrednio do Fire Chief z błahą sprawą, którą powinien załatwić Kapitan zmiany.",
      "Wydawanie rozkazów na akcji przez strażaka niezwiązanego z dowodzeniem bez porozumienia z IC.",
      "Brak formalnego potwierdzenia przejęcia dowodzenia (dwóch dowódców myśli, że ma Command).",
      "Przeciążenie jednego IC na dużej akcji bez podziału na grupy lub sektory."
    ],
    relatedIds: ["cat01-organizacja-fire-department", "cat01-stopnie-sluzbowe", "cat01-obowiazki-stopni"],
    sourceIds: ["fema_nims", "fema_ics_forms", "safd_rp"]
  },
  {
    id: "cat01-stopnie-sluzbowe",
    categoryId: "cat-01",
    code: "1.8",
    title: "Stopnie służbowe (Ranks)",
    shortTitle: "Stopnie służbowe",
    badge: "Hierarchia • USA / SAFD RP",
    standardType: "hybrid",
    tags: ["stopnie", "ranks", "Probationary", "Firefighter", "Engineer", "Lieutenant", "Captain", "Battalion Chief", "Fire Chief"],
    summary:
      "Hierarchia stopni w SAFD Station 18 odzwierciedla amerykański system Fire Service — od strażaka stażysty (Probationary Firefighter) po komendanta departamentu (Fire Chief), z jasnym wskazaniem różnic lokalnych w USA.",
    photoId: "honor_guard_ceremony",
    basicInfo: [
      "W Stanach Zjednoczonych nazewnictwo stopni różni się między departamentami. Na przykład w dużych służbach kalifornijskich (LAFD, LACoFD) nie stosuje się stopnia Lieutenant na poziomie wozu — od razu funkcjonują Captain I i Captain II. Z kolei w wielu innych miastach USA (np. FDNY, Chicago) Lieutenant jest podstawowym dowódcą zastępu.",
      "W SAFD Station 18 stosujemy przejrzystą hierarchię przyjazną dla FiveM RP, która obejmuje zarówno stanowiska operacyjne (Probationary Firefighter, Firefighter, Engineer), kadrę liniową (Lieutenant/Captain), jak i dowództwo wyższe (Battalion Chief, Assistant/Deputy Chief, Fire Chief).",
      "Warto pamiętać, że w USA Firefighter/EMT oraz Firefighter/Paramedic oznaczają poziom kwalifikacji medycznych (licencję EMS), który często występuje równolegle do stopnia podstawowego strażaka."
    ],
    purpose:
      "Ujednolicenie rozpoznawania stopni, dystynkcji oraz podstawowej podległości służbowej w SAFD Station 18.",
    whenToUse: [
      "Podczas zwracania się do przełożonych w remizie i w obecności obywateli.",
      "Przy kompletowaniu obsady wozów (kto siada z przodu jako oficer, kto prowadzi jako Engineer).",
      "W trakcie omawiania wymagań do awansu w SAFD.",
      "Na uroczystościach oraz podczas przekazywania dowodzenia (Transfer of Command)."
    ],
    equipment: [
      { name: "Dystynkcje na kołnierzu / pagonach (Collar Brass / Badges)", note: "Oznaczenia stopni np. trąbki (Bugles) dla oficerów" },
      { name: "Oznaczenie kasku (Helmet Color / Shield)", note: "W wielu departamentach USA biały kask oznacza Chief Officera, czerwony/żółty — zależnie od jednostki" },
      { name: "Karta obsady zmiany (Station Roster)", note: "Aktualny wykaz stopni i funkcji na dyżurze" }
    ],
    flowchart: {
      title: "Ścieżka hierarchii stopni SAFD Station 18",
      nodes: [
        { id: "n1", type: "start", label: "Probationary Firefighter", detail: "Okres próbny, intensywna nauka i nadzór mentora." },
        { id: "n2", type: "process", label: "Firefighter (EMT / Paramedic)", detail: "Pełnoprawny strażak liniowy i ratownik." },
        { id: "n3", type: "decision", label: "Ścieżka specjalizacji?", yesTo: "n4", noTo: "n5" },
        { id: "n4", type: "process", label: "Engineer / Apparatus Operator", detail: "Ekspert od prowadzenia wozów, pomp i hydrauliki." },
        { id: "n5", type: "process", label: "Lieutenant / Captain (Company Officer)", detail: "Dowódca zastępu i zmiany w Station 18." },
        { id: "n6", type: "end", label: "Chief Officers (Battalion / Deputy / Fire Chief)", detail: "Dowodzenie wieloma stacjami i całym departamentem." }
      ]
    },
    steps: [
      {
        title: "Rozpoznawaj grupy stopni",
        desc: "Hierarchia dzieli się na trzy naturalne grupy: personel liniowy (Probationary Firefighter, Firefighter, Engineer), oficerów kompanii/zastępu (Lieutenant, Captain) oraz oficerów dowódczych (Battalion Chief, Assistant/Deputy Chief, Fire Chief)."
      },
      {
        title: "Zwracaj uwagę na symbolikę trąbek (Bugles)",
        desc: "W amerykańskiej tradycji strażackiej oficerowie noszą skrzyżowane lub równoległe trąbki (Bugles) — tradycyjnie: 1 = Lieutenant, 2 równoległe = Captain, 2–3 skrzyżowane = Battalion/District Chief, 4–5 skrzyżowanych = Deputy/Assistant/Fire Chief."
      },
      {
        title: "Szanuj funkcję, nie tylko naszywkę",
        desc: "Doświadczony Firefighter lub Engineer bywa nieocenionym wsparciem merytorycznym dla nowego oficera. Szacunek działa w obie strony."
      },
      {
        title: "Pamiętaj o elastyczności kolorów kasków",
        desc: "W USA nie ma jednego ogólnokrajowego przepisu na kolor kasku (np. w LAFD/LACoFD większość strażaków nosi żółte/czarne lub skórzane, a biały często oznacza Chief Officera). W SAFD stosujemy jednolitą zasadę serwerową określoną w Kat. 3."
      }
    ],
    table: {
      caption: "Tabela stopni służbowych SAFD Station 18 (od najniższego do najwyższego)",
      headers: ["Stopień (USA)", "Polskie znaczenie", "Grupa / Typowa rola", "Uwaga (USA vs RP)"],
      rows: [
        ["Probationary Firefighter", "Strażak stażysta („Probie”)", "Linia — szkolenie i asysta pod nadzorem", "Realny etap po ukończeniu Akademii"],
        ["Firefighter", "Strażak", "Linia — działania gaśnicze, techniczne i wsparcie EMS", "Podstawowy stopień operacyjny"],
        ["Firefighter / EMT lub Paramedic", "Strażak-ratownik (BLS/ALS)", "Linia + kwalifikacje medyczne", "W USA często uprawnienie równoległe do stopnia"],
        ["Engineer (Apparatus Operator)", "Kierowca-operator sprzętu i pompy", "Linia specjalistyczna — jazda alarmowa, pompa, woda", "W USA bardzo ceniona, oddzielna rola techniczna"],
        ["Lieutenant", "Porucznik", "Company Officer — młodszy dowódca zastępu", "Stosowany w wielu miastach USA; w LAFD pomijany (RP opcja)"],
        ["Captain", "Kapitan", "Company Officer — dowódca zmiany / stacji (Station 18)", "Kluczowy stopień dowódczy na wozie i w remizie"],
        ["Battalion Chief", "Dowódca batalionu", "Chief Officer — nadzór nad kilkoma stacjami i IC dużych akcji", "Standardowy pierwszy stopień wyższego dowodzenia"],
        ["Assistant / Deputy Chief", "Zastępca szefa departamentu", "Command Staff — zarządzanie pionami operacyjnymi", "Różne nazewnictwo szczegółowe zależnie od departamentu"],
        ["Fire Chief", "Szef departamentu (Komendant)", "Najwyższe dowództwo — strategia i polityka SAFD", "Jeden na cały departament"]
      ]
    },
    safety: {
      level: "info",
      title: "Dystynkcja nie zastępuje kompetencji",
      items: [
        "W FiveM RP unikaj rozdawania stopni wyższych wyłącznie za staż na serwerze — wyższy stopień oznacza większą odpowiedzialność za bezpieczeństwo i realizm gry innych.",
        "Różnice między departamentami w USA (np. brak stopnia Lieutenant w LAFD) są normalne; w SOP stosujemy model hybrydowy opisany w tabeli."
      ]
    },
    rpExample: {
      title: "Odprawa obsady w Station 18 przed zmianą",
      dispatch: "Brak wezwania — poranny Roll Call w Station 18.",
      narrative: [
        "Captain czyta listę dyżuru: na Engine 18 jako kierowca-operator wsiada Engineer, na tylne siedzenia (Backstep) Firefighter oraz Probationary Firefighter, a sam Captain zajmuje miejsce z przodu po stronie pasażera (Officer Seat).",
        "Rekrut nie zna jeszcze różnicy między skrzyżowanymi a równoległymi trąbkami — Engineer krótko tłumaczy mu oznaczenia oficerów, zanim ruszą na kontrolę sprzętu."
      ],
      rpNote: "Prawidłowe rozmieszczenie załogi w pojeździe według stopni (Officer z przodu, Engineer za kierownicą, Firefighter/Probie z tyłu) natychmiast podnosi realizm w RP."
    },
    commonMistakes: [
      "Mylenie roli Paramedica z dowódcą straży pożarnej (poziom medyczny ≠ stopień dowódczy).",
      "Traktowanie stopnia Engineer jak „zwykłego kierowcy” zamiast wykwalifikowanego operatora pompy i systemów hydraulicznych.",
      "Zwracanie się do Fire Chief lub Captain po imieniu przy obywatelach w sytuacjach oficjalnych.",
      "Kłótnie na akcji o to, kto ma wyższy stopień, zamiast szybkiego potwierdzenia funkcji IC."
    ],
    relatedIds: ["cat01-obowiazki-stopni", "cat01-struktura-dowodzenia", "cat01-podzial-jednostki-stacje"],
    sourceIds: ["lafd", "lacofd", "nfpa_1001", "safd_rp"]
  },
  {
    id: "cat01-obowiazki-stopni",
    categoryId: "cat-01",
    code: "1.9",
    title: "Obowiązki poszczególnych stopni",
    shortTitle: "Obowiązki stopni",
    badge: "Role • Standard Hybrydowy",
    standardType: "hybrid",
    tags: ["obowiązki stopni", "role", "Engineer", "Company Officer", "Captain", "Battalion Chief", "Probie"],
    summary:
      "Każdy stopień w SAFD odpowiada za konkretny wycinek działań — zarówno w garażu stacji, jak i po dojeździe na miejsce zdarzenia. Jasny podział ról eliminuje chaos i dublowanie czynności.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "W dobrze zgranej załodze strażackiej nikt nie musi pytać przy każdym pożarze, kto ma otworzyć hydrant, a kto rozwinąć linię natarcia. Te obowiązki wynikają wprost ze stanowiska (Ride Position) i stopnia na danej zmianie.",
      "Przykładowo: Engineer nie wbiega z pierwszą linią do płonącego mieszkania — jego zadaniem jest bezpieczne zaparkowanie wozu, uruchomienie pompy, pilnowanie ciśnienia i zasilania wodnego. Company Officer (Lieutenant/Captain) przeprowadza rozpoznanie (Size-Up), melduje sytuację do Dispatch i kieruje swoją załogą.",
      "Im wyższy stopień, tym mniej pracy czysto fizycznej z prądownicą, a więcej planowania, dbania o bezpieczeństwo (Safety) i koordynacji wielu zastępów."
    ],
    purpose:
      "Wyraźne przypisanie obowiązków do ról i stopni, aby każda jednostka Station 18 działała szybko, przewidywalnie i bez niepotrzebnych tarć.",
    whenToUse: [
      "Podczas przydzielania stanowisk na wozie na początku służby.",
      "W trakcie szkoleń taktycznych (szczególnie dla rekrutów i przyszłych operatorów).",
      "Podczas analizy przebiegu akcji (debriefing / AAR).",
      "Gdy strażak przygotowuje się do egzaminu na wyższy stopień."
    ],
    equipment: [
      { name: "Lista zadań stanowiskowych (Riding Assignment)", note: "Standardowy podział prac w pojeździe" },
      { name: "Checklisty przeglądowe wozu i sprzętu", note: "Przypisane do Engineer i Firefighter" },
      { name: "Tablica ICS dla Company / Battalion Officer", note: "Do zarządzania zadaniami i ewidencją załogi" }
    ],
    flowchart: {
      title: "Podział obowiązków po dojeździe Engine 18 na pożar",
      nodes: [
        { id: "n1", type: "start", label: "Dojazd Engine 18 na miejsce", detail: "Bezpieczne ustawienie pojazdu poza strefą zagrożenia." },
        { id: "n2", type: "decision", label: "Którą rolę pełnisz na zmianie?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Company Officer (Lieutenant/Captain)", detail: "Size-Up, raport radiowy, wstępne IC, nadzór nad bezpieczeństwem." },
        { id: "n4", type: "process", label: "Engineer / Firefighter", detail: "Podział na obsługę pompy/wody oraz linię natarcia/narzędzia." },
        { id: "n5", type: "process", label: "Wsparcie Battalion Chief (duża akcja)", detail: "Przejęcie IC, koordynacja kolejnych stacji i logistyki." },
        { id: "n6", type: "end", label: "Zgrana realizacja bez dublowania zadań", detail: "Bezpieczny przebieg interwencji." }
      ]
    },
    steps: [
      {
        title: "Probationary Firefighter (Probie)",
        desc: "Uczy się pod ścisłym nadzorem: sprawdza sprzęt, rozwija linie, nosi narzędzia, asystuje w zadaniach medycznych i chłonie wiedzę z każdej akcji. Nie podejmuje samodzielnych decyzji taktycznych."
      },
      {
        title: "Firefighter (oraz EMT / Paramedic)",
        desc: "Wykonuje zadania gaśnicze, poszukiwawcze, wentylacyjne, techniczne i medyczne w ramach swojego zespołu. Zawsze utrzymuje kontakt z partnerem i melduje postęp pracy dowódcy."
      },
      {
        title: "Engineer / Apparatus Operator",
        desc: "Odpowiada za bezpieczną jazdę alarmową (Due Regard), ustawienie wozu (Apparatus Placement), obsługę pompy i stabilizatorów drabiny, zasilanie wodne oraz stan techniczny pojazdu."
      },
      {
        title: "Lieutenant / Captain (Company Officer)",
        desc: "Dowodzi załogą i stacją: prowadzi poranną odprawę, wykonuje Size-Up, wydaje jasne polecenia, dba o dyscyplinę i szkoli młodszych strażaków."
      },
      {
        title: "Battalion Chief / Deputy Chief / Fire Chief",
        desc: "Battalion Chief nadzoruje wiele stacji i przejmuje dowodzenie na dużych akcjach. Deputy/Assistant Chief zarządzają całymi pionami, a Fire Chief odpowiada za strategię, politykę i reprezentowanie całego SAFD."
      }
    ],
    safety: {
      level: "warning",
      title: "Kiedy oficer nie powinien chwytać za prądownicę?",
      items: [
        "W miarę rozwoju akcji Company Officer i Battalion Chief muszą zachować tzw. „big picture” — obraz całej sytuacji. Gdy oficer w pełni zaangażuje się w pracę fizyczną, nikt nie pilnuje łączności, czasu pracy ani zagrożeń z zewnątrz.",
        "Wyjątkiem są małe, 2-osobowe obsady w początkowej fazie zdarzenia w RP (tzw. working officer)."
      ]
    },
    rpExample: {
      title: "Zgrany podział ról przy pożarze domu jednorodzinnego",
      dispatch: "Engine 18 — structure fire, single-story residence, Mirror Park.",
      radio: [
        "Engine 18 (Captain): \"Engine 18 on scene, single-story residential, heavy black smoke from garage. Engine 18 assuming Mirror Park Command, investigating alpha side.\""
      ],
      narrative: [
        "Captain wysiada i robi szybki obchód 360° (Size-Up), podając meldunek do Dispatch i prosząc o dodatkowe wsparcie.",
        "W tym samym czasie Engineer włącza pompę (Pump Engage), kontroluje ciśnienie i zabezpiecza dopływ wody, a para Firefighter + Probie wyciąga linię 1¾″ z wozu i czeka na komendę dowódcy."
      ],
      rpNote: "Nawet jeśli akcja trwa krótko, trzymanie się swojej roli zamiast „każdy łapie wszystko naraz” wygląda bardzo profesjonalnie."
    },
    commonMistakes: [
      "Engineer zostawia uruchomioną pompę bez nadzoru i biegnie gasić pożar.",
      "Battalion Chief skupia się na trzymaniu węża zamiast zarządzać kilkoma załogami z Command Post.",
      "Probationary Firefighter wydaje polecenia innym strażakom lub samodzielnie przejmuje kontakt z mediami.",
      "Brak ustalonej roli przed wyjazdem z garażu, co powoduje kłótnie na miejscu akcji."
    ],
    relatedIds: ["cat01-stopnie-sluzbowe", "cat01-struktura-dowodzenia", "cat01-rozpoczynanie-sluzby"],
    sourceIds: ["fema_nims", "nfpa_1710", "lafd", "safd_rp"]
  },
  {
    id: "cat01-podzial-jednostki-stacje",
    categoryId: "cat-01",
    code: "1.10",
    title: "Podział na jednostki i stacje (Station 18 — Beavers)",
    shortTitle: "Jednostki i Station 18",
    badge: "Struktura • Station 18 Beavers",
    standardType: "rp",
    tags: ["Station 18", "Beavers", "stacje", "Engine", "Truck", "Rescue", "Squad", "Battalion", "jednostki"],
    summary:
      "SAFD działa w oparciu o sieć stacji rozlokowanych w kluczowych rejonach stanu San Andreas. Naszą jednostką macierzystą jest wielozadaniowa SAFD Station 18 (Beavers).",
    photoId: "fire_station",
    basicInfo: [
      "W amerykańskim modelu straży pożarnej stacja (Fire Station) jest budynkiem, w którym stacjonuje jedna lub więcej jednostek wyjazdowych (Companies / Apparatus). Każda jednostka otrzymuje numer stacji i typ zadania, np. Engine 18, Truck 18, Rescue 18, Squad 18 czy Brush 18.",
      "Centralną jednostką niniejszego portalu SOP jest SAFD Station 18 (Beavers) — nasza stacja macierzysta, utrzymująca gotowość do działań miejskich, drogowych, medycznych oraz wsparcia okolicznych terenów leśnych i przemysłowych. Nazwa i maskotka „Beavers” (Bobry) symbolizują solidność, współpracę oraz skuteczne pokonywanie przeszkód terenowych i konstrukcyjnych.",
      "Pozostałe stacje w San Andreas (np. miejskie w Los Santos, portowe/lotniskowe, wiejskie w Sandy Shores czy górskie w Paleto Bay) współpracują ze Station 18 w ramach jednego systemu dysponowania i pomocy wzajemnej (Mutual Aid / Automatic Aid)."
    ],
    purpose:
      "Wyjaśnienie logiki numeracji stacji i znaków wywoławczych (Callsigns) oraz przedstawienie roli SAFD Station 18 (Beavers) w systemie bezpieczeństwa stanu.",
    whenToUse: [
      "Podczas zgłaszania gotowości pojazdu do Dispatch (np. „Engine 18 in service”).",
      "Przy planowaniu obsady wozów na zmianie w Station 18.",
      "Gdy na dużą akcję dysponowane są wspierające jednostki z innych rejonów.",
      "Podczas omawiania rejonu pierwszego rzutu (First-Due District)."
    ],
    equipment: [
      { name: "Engine 18 (wóz gaśniczy / Pumper)", note: "Podstawowa jednostka natarcia gaśniczego i wodnego" },
      { name: "Truck 18 / Ladder (wóz drabiniasty)", note: "Wentylacja, dostęp na wysokości, poszukiwania i ratownictwo" },
      { name: "Rescue 18 (ambulans / Paramedic Rescue)", note: "Interwencje EMS oraz wsparcie medyczne na akcjach" },
      { name: "Squad / Brush / Battalion 18 (zależnie od obsady)", note: "Wsparcie techniczne, pożary lasów lub dowodzenie" }
    ],
    flowchart: {
      title: "Logika numeracji i dysponowania ze Station 18",
      nodes: [
        { id: "n1", type: "start", label: "Alarm w rejonie First-Due lub wsparcia", detail: "Dispatch dobiera rodzaj wozu do typu zdarzenia." },
        { id: "n2", type: "decision", label: "Czy wymagana jest woda / gaszenie?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Wyjazd Engine 18 / Brush 18", detail: "Pożar strukturalny, auta lub zarośli." },
        { id: "n4", type: "process", label: "Wyjazd Rescue 18 / Squad / Truck 18", detail: "EMS, wypadek lub ratownictwo specjalistyczne." },
        { id: "n5", type: "decision", label: "Czy zdarzenie przekracza możliwości Station 18?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "warning", label: "Automatic / Mutual Aid z sąsiednich stacji", detail: "Dodatkowy batalion lub jednostki specjalistyczne." },
        { id: "n7", type: "end", label: "Obsługa zdarzenia i powrót do Station 18", detail: "Odtworzenie gotowości (In Service)." }
      ]
    },
    steps: [
      {
        title: "Rozumiej schemat nazewnictwa jednostek",
        desc: "Nazwa składa się z funkcji wozu i numeru stacji: np. Engine 18 (gaśniczy ze stacji 18), Truck 18 (drabina), Rescue 18 (ambulans), Water Tender 18 (cysterna), Battalion 18 (dowódca batalionu)."
      },
      {
        title: "Pamiętaj o rejonie pierwszego wyjazdu (First-Due)",
        desc: "Każda stacja ma obszar, do którego dojeżdża najszybciej. Załoga Station 18 powinna znać najważniejsze ulice, hydranty, szkoły, szpitale i zagrożenia w swoim rejonie."
      },
      {
        title: "Szanuj podział ról między Engine a Truck",
        desc: "Engine (Engine Company) odpowiada przede wszystkim za wodę i gaszenie pożaru. Truck (Truck / Ladder Company) zajmuje się dostępem, wentylacją, drabinami, poszukiwaniem osób i narzędziami."
      },
      {
        title: "Współdziałaj w ramach pomocy wzajemnej",
        desc: "Gdy Station 18 wyjeżdża na większą akcję poza swój rejon, stacje sąsiednie mogą czasowo zabezpieczać nasz teren (Move-Up / Backfill)."
      }
    ],
    table: {
      caption: "Przykładowe jednostki stacjonujące / przypisane do SAFD Station 18 (Beavers)",
      headers: ["Znak wywoławczy", "Typ jednostki", "Podstawowe przeznaczenie"],
      rows: [
        ["Engine 18", "Engine Company (Pumper)", "Linie natarcia, pompa, zbiornik wody, podstawowe ratownictwo i BLS"],
        ["Truck 18", "Truck / Ladder Company", "Drabina, wentylacja dachowa, otwieranie drzwi, poszukiwania, ratownictwo techniczne"],
        ["Rescue 18", "Rescue Ambulance (EMS)", "Opieka medyczna BLS/ALS (EMT/Paramedic) i transport do szpitala"],
        ["Brush 18", "Brush Patrol / Wildland", "Pożary traw, zarośli i trudno dostępne tereny WUI/leśne (sezonowo / w obsadzie)"],
        ["Battalion 18", "Battalion Chief Vehicle", "Mobilne stanowisko dowodzenia (Command Post) i koordynacja stacji"]
      ]
    },
    safety: {
      level: "info",
      title: "Fikcyjny charakter obsady Station 18",
      items: [
        "W rzeczywistości rzadko wszystkie wyspecjalizowane wozy znajdują się w jednej małej remizie bez podziału na osobne bataliony — zestaw pojazdów Station 18 jest dostosowany do potrzeb serwera FiveM RP.",
        "Nie uruchamiaj wszystkich wozów jednocześnie przy małej liczbie graczy na służbie — lepiej skompletować jedną dobrze obsadzoną załogę (np. Engine 18) niż 4 wozy po 1 osobie."
      ]
    },
    rpExample: {
      title: "Dysponowanie mieszanej załogi ze Station 18",
      dispatch: "Station 18 — Engine 18, Truck 18, Rescue 18: respond for a reported apartment fire, Little Seoul.",
      radio: [
        "Engine 18: \"Engine 18 en route.\"",
        "Truck 18: \"Truck 18 en route.\"",
        "Rescue 18: \"Rescue 18 en route, standing by for EMS support.\""
      ],
      narrative: [
        "Po sygnale alarmowym (Tones) każda załoga biegnie do swojego wozu w Apparatus Bay Station 18.",
        "Engine 18 wyjeżdża jako pierwszy, by zabezpieczyć hydrant i linię gaśniczą; Truck 18 skupi się na drabinach, wentylacji i wejściu siłowym; Rescue 18 przygotowuje się do przyjęcia ewentualnych poszkodowanych."
      ],
      rpNote: "Jasne przypisanie typów pojazdów sprawia, że każdy gracz ma sensowną, odmienną rolę podczas jednego pożaru."
    },
    commonMistakes: [
      "Wyjeżdżanie z remizy jednym wozem przez 4 graczy w 4 oddzielnych pojazdach bez potrzeby (rozproszenie obsady).",
      "Mylenie funkcji Engine (woda/gaszenie) z Truck (dostęp/wentylacja/drabina).",
      "Używanie losowych numerów stacji w radiu zamiast ustalonego znaku wywoławczego z początku zmiany.",
      "Parkowanie pojazdów prywatnych przed wyjazdami garażowymi (Apparatus Bay Doors)."
    ],
    relatedIds: ["cat01-czym-jest-safd", "cat01-organizacja-fire-department", "cat01-rozpoczynanie-sluzby"],
    sourceIds: ["safd_rp", "lafd", "lacofd", "nfpa_1710"]
  },
  {
    id: "cat01-rozpoczynanie-sluzby",
    categoryId: "cat-01",
    code: "1.11",
    title: "Zasady rozpoczynania służby (On-Duty / Shift Change)",
    shortTitle: "Rozpoczynanie służby",
    badge: "Procedura Stacji • Hybryda",
    standardType: "hybrid",
    tags: ["rozpoczęcie służby", "On Duty", "Apparatus Check", "SCBA", "odprawa", "Roll Call", "In Service"],
    summary:
      "Rozpoczęcie służby w Station 18 (Shift Change) obejmuje stawienie się w umundurowaniu, odprawę, przegląd pojazdu i sprzętu (Apparatus & SCBA Check), zameldowanie obsady oraz zgłoszenie gotowości do Dispatch.",
    photoId: "fire_station",
    basicInfo: [
      "W profesjonalnej straży pożarnej służba nie zaczyna się od kliknięcia przycisku i wyjazdu na miasto. Pierwsze minuty zmiany (Morning Check / Rig Check) decydują o tym, czy przy pożarze za pół godziny wszystko zadziała bez zarzutu — od aparatu oddechowego po pompę wody i torbę medyczną.",
      "W USA procedura zmiany służby (Relief / Shift Change) obejmuje krótkie przekazanie informacji od ustępującej zmiany: jakie są braki w sprzęcie, które hydranty lub drogi są nieczynne, a które jednostki są Out of Service.",
      "W warunkach FiveM RP całą kontrolę wozu można wykonać zwięźle i klimatycznie w ciągu kilku minut, zanim jednostka zgłosi status Available / In Service."
    ],
    purpose:
      "Zapewnienie pełnej gotowości osobowej i sprzętowej przed podjęciem pierwszego wezwania alarmowego.",
    whenToUse: [
      "Na początku każdego dyżuru w SAFD Station 18.",
      "Po przejęciu nowego lub rezerwowego pojazdu (Reserve Apparatus).",
      "Po powrocie z urlopu / dłuższej nieobecności (dodatkowe zapoznanie z aktualnymi ogłoszeniami SOP)."
    ],
    equipment: [
      { name: "Umundurowanie służbowe (Duty Uniform) + PPE", note: "Sprawdzenie kompletności i czystości" },
      { name: "Radio osobiste (sprawdzona bateria i kanał)", note: "Wykonanie krótkiego Radio Check" },
      { name: "Karta inspekcji wozu (Apparatus Check Sheet)", note: "Paliwo, woda, światła, sygnały, SCBA, sprzęt" },
      { name: "Identyfikator / Accountability Tag", note: "Przypięty do tablicy wybranej jednostki" }
    ],
    flowchart: {
      title: "Schemat rozpoczęcia służby w Station 18",
      nodes: [
        { id: "n1", type: "start", label: "Wejście do Station 18 i przebranie", detail: "Regulaminowe umundurowanie i odbiór radia." },
        { id: "n2", type: "process", label: "Roll Call / Odprawa zmiany", detail: "Przydział ról i wozów (Engine/Truck/Rescue)." },
        { id: "n3", type: "process", label: "Kontrola wozu i PPE (Rig Check)", detail: "Paliwo, woda, pompa, SCBA, torba EMS, światła." },
        { id: "n4", type: "decision", label: "Czy wykryto poważną usterkę bezpieczeństwa?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "warning", label: "Zgłoś Out of Service do przełożonego", detail: "Usuń usterkę lub przejdź na wóz rezerwowy." },
        { id: "n6", type: "process", label: "Radio Check i wpisanie na tablicę ewidencji", detail: "Potwierdzenie obsady w Dispatch." },
        { id: "n7", type: "end", label: "Status: In Service / Available", detail: "Gotowość do przyjęcia alarmu." }
      ]
    },
    steps: [
      {
        title: "Staw się punktualnie i w pełnym umundurowaniu",
        desc: "Przebierz się w regulaminowy strój służbowy (Duty Uniform) i sprawdź, czy masz przy sobie odznakę, latarkę, podstawowe rękawiczki oraz naładowane radio."
      },
      {
        title: "Odbierz odprawę (Briefing / Roll Call)",
        desc: "Ustal z przełożonym lub zespołem, kto jaką pełni rolę (Officer, Engineer, Firefighter, EMT/Paramedic) oraz czy są jakieś specjalne wydarzenia, objazdy lub zagrożenia pogodowe."
      },
      {
        title: "Wykonaj kontrolę wozu i sprzętu (Rig Check)",
        desc: "Sprawdź wizualnie stan pojazdu, poziom paliwa i wody w zbiorniku, działanie świateł ostrzegawczych i syreny, ciśnienie w butlach SCBA (oraz działanie alarmu PASS), poziom tlenu i stan torby medycznej."
      },
      {
        title: "Ułóż swój Turnout Gear (PPE)",
        desc: "Postaw spodnie z butami, kurtkę i hełm przy przydzielonym miejscu w pojeździe tak, aby wyjazd po alarmie nie tracił cennych sekund."
      },
      {
        title: "Zgłoś gotowość na radiu",
        desc: "Przekaż Dispatch krótką informację o znaku wywoławczym, liczebności załogi i statusie dostępności."
      }
    ],
    safety: {
      level: "warning",
      title: "Nie zgłaszaj gotowości bez sprawdzenia SCBA i hamulców",
      items: [
        "W realiach USA sprawdzenie aparatu oddechowego (SCBA) i alarmu PASS to absolutny priorytet przed każdym dyżurem (NFPA 1500 / 1852).",
        "Usterka zagrażająca bezpieczeństwu (niesprawne hamulce, wyciek paliwa, uszkodzone SCBA) wyklucza wóz z wyjazdu — zawsze zgłoś Out of Service."
      ]
    },
    rpExample: {
      title: "Szybkie wejście na zmianę na Engine 18",
      dispatch: "Kanał operacyjny Station 18.",
      radio: [
        "Engine 18: \"Dispatch, Engine 18 in service from Station 18, crew of three, available for calls.\""
      ],
      narrative: [
        "Strażak przychodzi do remizy, przebiera się i wita z partnerami. Krótko uzgadniają role: kto prowadzi, kto dowodzi, kto obsługuje linię.",
        "Po sprawdzeniu zbiornika wody, SCBA i torby trauma bag, kładą swoje Accountability Tags przy Engine 18 i zgłaszają gotowość na radiu."
      ],
      rpNote: "Nawet 2–3 minuty odegranego Rig Check na początku gry budują wspaniały nawyk zespołowy i klimat amerykańskiej remizy."
    },
    commonMistakes: [
      "Wejście na służbę i natychmiastowe wyjechanie „na patrol” bez kontroli paliwa, wody i sprzętu.",
      "Brak poinformowania Dispatch o tym, że jednostka jest już dostępna (In Service).",
      "Rozpoczynanie dyżuru w prywatnym stroju cywilnym lub niekompletnym umundurowaniu.",
      "Zostawianie prywatnego auta w garażu albo przed bramą wyjazdową."
    ],
    relatedIds: ["cat01-konczenie-sluzby", "cat01-podstawowe-zasady-sluzby", "cat01-zachowanie-podczas-sluzby"],
    sourceIds: ["nfpa_1500", "nfpa_1971", "safd_rp"]
  },
  {
    id: "cat01-konczenie-sluzby",
    categoryId: "cat-01",
    code: "1.12",
    title: "Zasady kończenia służby (Off-Duty / End of Shift)",
    shortTitle: "Kończenie służby",
    badge: "Procedura Stacji • FiveM RP",
    standardType: "hybrid",
    tags: ["zakończenie służby", "Off Duty", "Out of Service", "przekazanie zmiany", "raporty", "porządek"],
    summary:
      "Poprawne zakończenie służby gwarantuje, że kolejna zmiana przejmie czysty, zatankowany, uzupełniony i sprawny pojazd oraz pełną informację o zdarzeniach i ewentualnych usterkach.",
    photoId: "fire_station",
    basicInfo: [
      "Złota zasada amerykańskiej remizy mówi: zostaw stację i wóz w lepszym stanie, niż je zastałeś. Kończąca zmiana nie ma prawa zostawić brudnych węży, pustej butli SCBA, nieuzupełnionych bandaży czy niezgłoszonej usterki silnika.",
      "Przed zejściem ze służby (Off-Duty) należy domknąć dokumentację z interwencji, przekazać istotne informacje zmiennikowi lub przełożonemu oraz oficjalnie wyrejestrować jednostkę z Dispatch.",
      "Po ciężkiej lub traumatycznej akcji zakończenie służby to także właściwy moment na krótki debriefing zespołu (sprawdzenie samopoczucia kolegów)."
    ],
    purpose:
      "Utrzymanie ciągłości gotowości bojowej Station 18 oraz porządku organizacyjnego między zmianami.",
    whenToUse: [
      "Po zakończeniu każdego dyżuru w Station 18.",
      "Przed dłuższą przerwą lub wyjściem ze służby w trakcie dnia (status Out of Service).",
      "Po zakończeniu dużej akcji wielogodzinnej przed zdaniem pojazdu."
    ],
    equipment: [
      { name: "Dziennik / raporty interwencji (RP)", note: "Uzupełnione przed zejściem ze służby" },
      { name: "Środki do czyszczenia sprzętu i wozu", note: "Podstawowa higiena i dekontaminacja (Gross Decon)" },
      { name: "Zapasowe butle SCBA, materiały EMS i paliwo", note: "Odtworzenie pełnego stanu gotowości" }
    ],
    flowchart: {
      title: "Procedura zejścia ze służby (End of Shift)",
      nodes: [
        { id: "n1", type: "start", label: "Zbliża się koniec zmiany", detail: "Upewnij się, że nie ma aktywnego przydziału do akcji." },
        { id: "n2", type: "decision", label: "Czy jednostka nadal jest na akcji?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Dokończ działania lub przekaż odcinek zmiennikom", detail: "Nigdy nie opuszczaj miejsca akcji bez zgody IC!" },
        { id: "n4", type: "process", label: "Uzupełnienie wozu i porządek (Restock & Clean)", detail: "Paliwo, woda, butle SCBA, sprzęt medyczny, czystość kabiny." },
        { id: "n5", type: "process", label: "Domknięcie raportów i przekazanie uwag", detail: "Wszelkie usterki lub braki zgłoś następnej zmianie." },
        { id: "n6", type: "end", label: "Meldunek Off-Duty / Out of Service", detail: "Zdjęcie Accountability Tag i przebranie w strój cywilny." }
      ]
    },
    steps: [
      {
        title: "Nie zostawiaj aktywnego zdarzenia",
        desc: "Zawsze dokończ powierzoną interwencję lub poczekaj, aż przełożony/zmiennik formalnie Cię zluzuje (Relief). Wyjście z gry lub ze służby w środku akcji bez informacji psuje grę całemu zespołowi."
      },
      {
        title: "Odtwórz gotowość pojazdu",
        desc: "Zatankuj wóz, uzupełnij zbiornik wody, wymień zużyte butle SCBA, uzupełnij torbę medyczną i oczyść sprzęt z sadzy lub błota (ograniczenie ekspozycji na substancje rakotwórcze — NFPA 1500)."
      },
      {
        title: "Domknij raporty i zgłoś braki",
        desc: "Opisz zrealizowane akcje zgodnie z wymogami serwera. Każdą drobną awarię (np. przepalona żarówka, brak rękawiczek) przekaż dowództwu lub zapisz w uwagach."
      },
      {
        title: "Zgłoś zejście w Dispatch i zdejmij sprzęt",
        desc: "Podaj status Out of Service / Off Duty na radiu, zabierz swój tag z tablicy i odłóż służbowe radio oraz PPE do wyznaczonej szafki."
      }
    ],
    safety: {
      level: "info",
      title: "Higiena po akcji (Cancer Prevention)",
      items: [
        "Współczesne amerykańskie departamenty (NFPA 1500, USFA) kładą ogromny nacisk na czyszczenie zabrudzonego sprzętu i pranie ubrań roboczych po pożarze, aby nie wnosić toksycznej sadzy do części mieszkalnej remizy.",
        "Nie zabieraj zabrudzonego Turnout Gear do pokoju wypoczynkowego ani do prywatnego samochodu."
      ]
    },
    rpExample: {
      title: "Zdanie Engine 18 po wieczornym pożarze",
      dispatch: "Engine 18 po powrocie z pożaru w Cypress Flats.",
      radio: [
        "Engine 18: \"Dispatch, Engine 18 back at Station 18, going out of service for end of shift. Thank you for the support.\""
      ],
      narrative: [
        "Załoga wjeżdża do garażu, zwija zapasowe węże, płucze błoto z nadkoli i uzupełnia zużyte butle SCBA.",
        "Kapitan przekazuje krótką notatkę nocnej zmianie o jednym zaworze, który warto obserwować, po czym zdejmują identyfikatory i kończą służbę."
      ],
      rpNote: "Krótkie pożegnanie z Dispatch oraz uporządkowanie wozu to świetny finał każdego dyżuru."
    },
    commonMistakes: [
      "Nagłe wylogowanie / zejście ze służby bez poinformowania partnera lub Dispatch.",
      "Zostawienie wozu porzuconego na środku miasta lub z pustym bakiem przed remizą.",
      "Brak uzupełnienia sprzętu medycznego i butli po wyjeździe.",
      "Wchodzenie w brudnych butach i zadymionym PPE do pomieszczeń socjalnych stacji."
    ],
    relatedIds: ["cat01-rozpoczynanie-sluzby", "cat01-zachowanie-podczas-sluzby", "cat01-profesjonalizm-etyka"],
    sourceIds: ["nfpa_1500", "usfa", "safd_rp"]
  },
  {
    id: "cat01-zachowanie-podczas-sluzby",
    categoryId: "cat-01",
    code: "1.13",
    title: "Zachowanie podczas służby (On-Duty Conduct)",
    shortTitle: "Zachowanie na służbie",
    badge: "Dyscyplina • FiveM RP",
    standardType: "rp",
    tags: ["zachowanie", "dyscyplina", "mundur", "jazda", "remiza", "obyczaje", "Station 18"],
    summary:
      "Podczas służby każdy strażak SAFD reprezentuje mundur i zaufanie społeczne. Zasady obejmują kulturę słowa, wygląd munduru, bezpieczeństwo jazdy, porządek w remizie oraz powagę na miejscu zdarzenia.",
    photoId: "fire_academy_training",
    basicInfo: [
      "Wizerunek straży pożarnej w USA opiera się na ogromnym zaufaniu obywateli — ludzie wpuszczają strażaków do własnych domów w najgorszych chwilach życia. Dlatego standard zachowania na służbie (On-Duty Conduct) musi pozostać nienaganny przez cały czas noszenia munduru.",
      "W Station 18 dbamy o właściwy ubiór (brak mieszania ubrań cywilnych i elementów komicznych z mundurem), opanowany ton głosu na miejscu akcji, odpowiedzialną jazdę wozami bojowymi (nawet na sygnałach!) oraz szacunek do przestrzeni publicznej i prywatnej.",
      "Czas bez alarmu w remizie nie jest czasem bezczynności: przeznaczamy go na treningi, konserwację, odpoczynek w gotowości i budowanie zgranego zespołu — nie na bezcelowe jeżdżenie wozem bojowym po mieście."
    ],
    purpose:
      "Utrzymanie wysokiego poziomu kultury osobistej, dyscypliny i realizmu zachowania wszystkich strażaków Station 18.",
    whenToUse: [
      "Przez cały czas pozostawania On-Duty w mundurze SAFD.",
      "Podczas jazdy pojazdami departamentu w mieście i poza nim.",
      "W kontakcie z obywatelami, poszkodowanymi oraz mediami.",
      "Podczas przebywania na terenie remizy i wspólnych ćwiczeń."
    ],
    equipment: [
      { name: "Czysty i kompletny mundur służbowy", note: "Brak elementów nieregulaminowych" },
      { name: "Pasy bezpieczeństwa w pojeździe", note: "Obowiązkowe podczas każdej jazdy" },
      { name: "Opanowana komunikacja werbalna i radiowa", note: "Krótko, spokojnie, bez wulgaryzmów" }
    ],
    flowchart: {
      title: "Standard zachowania w sytuacjach służbowych",
      nodes: [
        { id: "n1", type: "start", label: "Sytuacja podczas dyżuru", detail: "W remizie, w drodze lub na akcji." },
        { id: "n2", type: "decision", label: "Czy na miejscu są obywatele, media lub inne służby?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Pełen profesjonalizm publiczny", detail: "Spokojny głos, postawa, szacunek, brak prywatnych żartów przy poszkodowanych." },
        { id: "n4", type: "process", label: "Kultura pracy w zespole", detail: "Koleżeńska atmosfera bez toksyczności i lekceważenia procedur." },
        { id: "n5", type: "decision", label: "Czy pojawiła się prowokacja lub konflikt?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "warning", label: "Zachowaj spokój — deeskaluj i powiadom przełożonego / LEA", detail: "Nie wdawaj się w kłótnie ani bójki." },
        { id: "n7", type: "end", label: "Godny wizerunek SAFD Station 18", detail: "Zaufanie społeczne i komfort współpracy." }
      ]
    },
    steps: [
      {
        title: "Dbaj o wygląd i mundur",
        desc: "Noś czyste, kompletne umundurowanie dopasowane do rodzaju zadania: Duty Uniform w stacji i na lekkich wyjazdach, pełne PPE przy pożarach i wypadkach, kamizelkę odblaskową na drodze."
      },
      {
        title: "Jedź odpowiedzialnie (Due Regard)",
        desc: "Światła i syrena (Code 3) to prośba o pierwszeństwo, a nie gwarancja, że wszyscy Cię zobaczą. Zwalniaj na skrzyżowaniach, nie urządzaj wyścigów i nigdy nie używaj sygnałów dla wygody poza akcją."
      },
      {
        title: "Zachowaj powagę przy poszkodowanych",
        desc: "Pamiętaj, że dla poszkodowanego to może być najtrudniejszy dzień w życiu. Nawet jeśli sytuacja jest w RP lekka, unikaj niestosownych żartów, tańców czy agresywnego tonu."
      },
      {
        title: "Reaguj spokojnie na prowokacje",
        desc: "Jeśli obywatel jest agresywny, nie krzycz i nie odpowiadaj przemocą — wycofaj się w bezpieczne miejsce i wezwij wsparcie policji (LSPD/LSSD)."
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo w ruchu drogowym",
      items: [
        "W raportach USFA/NIOSH wypadki drogowe podczas dojazdu i powrotu są jedną z głównych przyczyn śmierci i ciężkich obrażeń strażaków w USA.",
        "Obowiązuje bezwzględny zakaz jazdy pod wpływem alkoholu lub innych środków odurzających oraz bez zapiętych pasów."
      ]
    },
    rpExample: {
      title: "Prowokacyjny kierowca na miejscu zdarzenia",
      dispatch: "Engine 18 zabezpiecza kolizję na skrzyżowaniu Olympic Fwy / Strawberry Ave.",
      narrative: [
        "Zniecierpliwiony kierowca omija pachołek i krzyczy na strażaka, żeby „przestał się bawić w policjanta”.",
        "Strażak spokojnie prosi go o cofnięcie dla bezpieczeństwa ratowników i jednocześnie przez radio prosi Dispatch o wysłanie patrolu LSPD.",
        "Nikt nie wdaje się w pyskówkę ani nie rzuca wyzwisk — profesjonalna postawa szybko studzi emocje."
      ],
      rpNote: "Spokój i deeskalacja na oczach innych graczy budują reputację SAFD znacznie lepiej niż ostra wymiana zdań."
    },
    commonMistakes: [
      "Włączanie syren i świateł (Code 3) tylko po to, żeby szybciej wrócić na przerwę lub zjeść.",
      "Śpiewanie, przeklinanie lub spamowanie animacjami przy poszkodowanym albo ciele.",
      "Kierowanie wozem strażackim jak autem sportowym (ścinanie chodników, skoki, celowe taranowanie).",
      "Mieszanie żartów OOC z oficjalną komunikacją w obecności innych frakcji."
    ],
    relatedIds: ["cat01-profesjonalizm-etyka", "cat01-podstawowe-zasady-sluzby", "cat01-wspolpraca-sluzby"],
    sourceIds: ["safd_rp", "usfa_stats", "niosh_fire"]
  },
  {
    id: "cat01-profesjonalizm-etyka",
    categoryId: "cat-01",
    code: "1.14",
    title: "Profesjonalizm i etyka służbowa",
    shortTitle: "Profesjonalizm i etyka",
    badge: "Etyka • Standard Hybrydowy",
    standardType: "hybrid",
    tags: ["etyka", "profesjonalizm", "poufność", "HIPAA", "uczciwość", "neutralność", "szacunek"],
    summary:
      "Etyka służbowa w SAFD oznacza bezstronną pomoc każdemu człowiekowi, uczciwość w raportowaniu, ochronę danych medycznych (w USA zasada poufności w duchu HIPAA) oraz odpowiedzialne reprezentowanie jednostki.",
    photoId: "honor_guard_ceremony",
    basicInfo: [
      "Strażak i ratownik medyczny udzielają pomocy bez względu na to, kim jest poszkodowany — czy jest świadkiem, policjantem, celebrytą czy podejrzanym o przestępstwo. Wyłącznie stan medyczny i zagrożenie życia decydują o kolejności pomocy.",
      "W Stanach Zjednoczonych ochrona danych medycznych pacjenta jest ściśle regulowana (wzorcem jest poufność danych zdrowotnych — nie rozpowiadamy szczegółów urazów, chorób ani personaliów pacjentów osobom nieuprawnionym). W FiveM RP przekłada się to na profesjonalną dyskrecję na scenie i w kanałach publicznych.",
      "Profesjonalizm obejmuje również przyznawanie się do błędów: w kulturze bezpieczeństwa straży (Just Culture) szczere zgłoszenie pomyłki pozwala uniknąć jej powtórzenia w przyszłości."
    ],
    purpose:
      "Utrwalenie wysokich standardów etycznych, bezstronności i zaufania publicznego wobec członków SAFD Station 18.",
    whenToUse: [
      "W każdej interwencji medycznej, ratowniczej i gaśniczej.",
      "Podczas rozmów ze świadkami, rodziną poszkodowanego oraz mediami.",
      "W sytuacji popełnienia błędu operacyjnego lub zauważenia nadużycia.",
      "Podczas komunikacji w imieniu SAFD na zewnątrz (również w dokumentach RP)."
    ],
    equipment: [
      { name: "Zasady poufności pacjenta (dyskrecja w duchu USA)", note: "Nie ujawniamy wrażliwych danych osobom postronnym" },
      { name: "Rzetelna dokumentacja zdarzeń (PCR / raport)", note: "Wyłącznie fakty, bez ocen moralnych" },
      { name: "System zgłaszania zdarzeń poakcyjnych (AAR)", note: "Nauka z błędów zamiast ukrywania problemów" }
    ],
    flowchart: {
      title: "Dylemat etyczny — ścieżka postępowania",
      nodes: [
        { id: "n1", type: "start", label: "Sytuacja rodząca wątpliwość etyczną", detail: "Presja mediów, prywatna znajomość lub błąd własny." },
        { id: "n2", type: "decision", label: "Czy sprawa dotyczy bezpośredniego bezpieczeństwa pacjenta lub tajemnicy?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Chroń życie i zachowaj pełną poufność", detail: "Nie przekazuj danych osobom bez uprawnień." },
        { id: "n4", type: "decision", label: "Czy popełniono błąd procedury?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "process", label: "Zgłoś szczerze przełożonemu i wyciągnij wnioski", detail: "Kultura uczciwości buduje bezpieczniejszy zespół." },
        { id: "n6", type: "end", label: "Bezstronne i profesjonalne zakończenie sprawy", detail: "Czyste sumienie i wiarygodny mundur." }
      ]
    },
    steps: [
      {
        title: "Pomagaj bezstronnie",
        desc: "Podejrzany ranny w wypadku otrzymuje dokładnie taką samą profesjonalną opiekę medyczną jak osoba poszkodowana. Ocena winy należy do policji i sądu, nie do straży."
      },
      {
        title: "Chroń prywatność poszkodowanych",
        desc: "Nie opisuj publicznie intymnych szczegółów medycznych pacjenta, nie publikuj zdjęć poszkodowanych i nie plotkuj o interwencjach z osobami spoza zespołu."
      },
      {
        title: "Bądź uczciwy w raportach i słowach",
        desc: "W dokumentacji opisuj wyłącznie zaobserwowane fakty („pacjent zgłasza ból w klatce piersiowej”, a nie „pacjent na pewno udaje”). Nie fałszuj przebiegu akcji."
      },
      {
        title: "Nie nadużywaj stanowiska dla prywatnych korzyści",
        desc: "Nie wykorzystuj wozu służbowego, munduru ani autorytetu SAFD do załatwiania prywatnych spraw, unikania kontroli drogowych czy zastraszania innych."
      }
    ],
    safety: {
      level: "info",
      title: "Kultura uczciwości i braku strachu przed nauką",
      items: [
        "W profesjonalnych departamentach USA (NFPA 1500) błędy niezamierzone omawia się w celu poprawy szkolenia i procedur, a nie wyłącznie karania.",
        "Nieprzestrzeganie etyki (np. celowe zlekceważenie pacjenta lub korupcja) podważa zaufanie do całej jednostki Station 18."
      ]
    },
    rpExample: {
      title: "Reporter pyta o stan rannego podejrzanego",
      dispatch: "Zakończona akcja medyczna po wypadku w centrum Los Santos.",
      narrative: [
        "Przedstawiciel lokalnych mediów podbiega do strażaka z pytaniem: „Czy to ten sam człowiek, który uciekał przed policją i ile miał promili?”.",
        "Strażak uprzejmie odmawia komentowania personaliów i stanu zdrowia pacjenta, informując, że jednostka przekazała poszkodowanego do szpitala, a oficjalny komunikat może wydać Public Information Officer (PIO) lub policja."
      ],
      rpNote: "Pokazanie szacunku dla prywatności pacjenta i wskazanie roli PIO natychmiast wyróżnia wysoki poziom RP."
    },
    commonMistakes: [
      "Odmawianie pomocy medycznej lub celowe opóźnianie jej ze względu na sympatię/antypatię do postaci.",
      "Rozpowiadanie na czacie lokalnym lub przy gapiach diagnoz i prywatnych danych poszkodowanego.",
      "Wpisywanie w raportach emocjonalnych opinii zamiast obiektywnych faktów.",
      "Ukrywanie błędu podczas akcji, który mógł zagrozić bezpieczeństwu zespołu."
    ],
    relatedIds: ["cat01-misja-wartosci", "cat01-zachowanie-podczas-sluzby", "cat01-wspolpraca-sluzby"],
    sourceIds: ["safd_rp", "nfpa_1500", "nhtsa_ems"]
  },
  {
    id: "cat01-wspolpraca-sluzby",
    categoryId: "cat-01",
    code: "1.15",
    title: "Współpraca z innymi służbami (Wprowadzenie)",
    shortTitle: "Współpraca ze służbami",
    badge: "Unified Command • FEMA NIMS",
    standardType: "hybrid",
    tags: ["współpraca", "LSPD", "LSSD", "SAHP", "SASPR", "Dispatch", "EMS", "Unified Command", "interagency"],
    summary:
      "SAFD rzadko działa w pojedynkę. Skuteczna interwencja w San Andreas opiera się na jasnym podziale ról z Dispatch, LSPD, LSSD, SAHP, SASPR oraz szpitalami w duchu systemu Unified Command (FEMA/NIMS).",
    photoId: "fire_dispatch",
    basicInfo: [
      "Większość poważnych zdarzeń w San Andreas — wypadki drogowe, pożary w mieście, zaginięcia w górach czy zdarzenia masowe — wymaga ścisłej współpracy kilku formacji. Każdy z partnerów ma własny obszar odpowiedzialności i własne narzędzia.",
      "W amerykańskim systemie zarządzania kryzysowego (NIMS/ICS) narzędziem do takiej współpracy jest Unified Command (Dowodzenie Zintegrowane): dowódcy poszczególnych służb stoją obok siebie w jednym miejscu (Command Post), uzgadniają wspólny cel i wydają polecenia wyłącznie własnym załogom.",
      "Szczegółowe procedury międzyagencyjne opisuje Kategoria 14 — niniejszy artykuł stanowi podstawowe wprowadzenie dla każdego nowego członka Station 18."
    ],
    purpose:
      "Wyrobienie nawyku partnerskiej, rzeczowej komunikacji z pozostałymi służbami oraz wyeliminowanie konfliktów kompetencyjnych na miejscu akcji.",
    whenToUse: [
      "Na każdym wypadku drogowym wymagającym blokady pasa lub kierowania ruchem.",
      "Przy pożarach budynków i pojazdów w terenie miejskim lub leśnym.",
      "W trakcie zdarzeń z udziałem osób agresywnych lub uzbrojonych (zasada Stage Away).",
      "Podczas przekazywania pacjenta do szpitala lub wspólnych poszukiwań w terenie."
    ],
    equipment: [
      { name: "Wspólna łączność / kanał koordynacyjny (lub przez Dispatch)", note: "Przekazywanie kluczowych informacji bez chaosu" },
      { name: "Stanowisko dowodzenia (Unified Command Post)", note: "Wspólne miejsce rozmowy dowódców Fire i LEA" },
      { name: "Podstawowy język jawny (Plain Text — NIMS)", note: "Unikanie kodów niezrozumiałych dla innej służby" }
    ],
    flowchart: {
      title: "Schemat współpracy SAFD z partnerami na akcji",
      nodes: [
        { id: "n1", type: "start", label: "Zdarzenie wielosłużbowe", detail: "Obecność SAFD oraz LEA / innych służb." },
        { id: "n2", type: "decision", label: "Czy scena jest bezpieczna taktycznie (np. brak zagrożenia bronią)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Nawiąż kontakt z dowódcą partnera (Face-to-Face / Radio)", detail: "Ustalcie wspólne priorytety i strefy." },
        { id: "n4", type: "warning", label: "Czekaj w bezpiecznej odległości (Stage Away)", detail: "Wejście dopiero po potwierdzeniu od LEA." },
        { id: "n5", type: "process", label: "Unified Command — jasny podział ról", detail: "LEA: ruch/bezpieczeństwo; SAFD: pożar/ratownictwo/EMS." },
        { id: "n6", type: "end", label: "Wspólne zakończenie i otwarcie drogi/obiektu", detail: "Krótkie podziękowanie i powrót do gotowości." }
      ]
    },
    steps: [
      {
        title: "Używaj języka zrozumiałego dla wszystkich (Plain Text)",
        desc: "Różne służby używają różnych kodów dziesiątkowych. Podczas współpracy międzyagencyjnej NIMS nakazuje mówić prostym językiem (Plain Text), np. „zablokuj prawy pas”, zamiast niezrozumiałych skrótów."
      },
      {
        title: "Szukaj dowódcy, a nie dyskutuj z każdym osobno",
        desc: "Po dojeździe dowódca wozu SAFD nawiązuje krótki kontakt z dowódcą patrolu LEA na miejscu. Razem uzgadniacie, gdzie parkują wozy, którędy biegnie linia zabezpieczenia i kto odpowiada za ruch."
      },
      {
        title: "Szanuj kompetencje partnerów",
        desc: "Policja (LSPD, LSSD, SAHP) zabezpiecza scenę, ruch, świadków i dowody. Rangersi (SASPR) świetnie znają teren leśny i parki. Dispatch spina całą łączność. SAFD odpowiada za ratowanie życia, ogień, ratownictwo techniczne i EMS."
      },
      {
        title: "Otwarcie komunikuj zakończenie prac",
        desc: "Gdy straż kończy działania (np. uprzątnięcie jezdni i zabezpieczenie wraku), wyraźnie poinformuj policję przed odjazdem, aby nie otworzyła ruchu za wcześnie ani nie została bez informacji."
      }
    ],
    table: {
      caption: "Skrócony podział ról głównych służb w San Andreas",
      headers: ["Służba / Podmiot", "Główna rola na wspólnej akcji", "Współpraca z SAFD"],
      rows: [
        ["Dispatch (Centrala)", "Przyjmowanie 911, dysponowanie sił, logistyka łączności", "Kluczowy łącznik między SAFD a pozostałymi służbami"],
        ["LSPD / LSSD", "Bezpieczeństwo taktyczne, ruch, śledztwa (miasto / hrabstwo)", "Zabezpieczenie sceny pod EMS, blokady dróg przy pożarach"],
        ["SAHP", "Ruch i bezpieczeństwo na autostradach (Freeways)", "Ochrona strefy wypadku autostradowego (Blocking / Lane Closure)"],
        ["SASPR", "Parki, rezerwaty, tereny leśne i dzika przyroda", "Przewodnictwo terenowe i wsparcie przy pożarach lasów/gór"],
        ["Szpital / Lekarze", "Definitywna opieka medyczna po transporcie", "Przekazanie pacjenta z jasnym raportem (Hand-off)"]
      ]
    },
    safety: {
      level: "warning",
      title: "Wzajemne bezpieczeństwo na drodze i w sytuacjach wysokiego ryzyka",
      items: [
        "Współpraca na autostradach wymaga wyraźnego ustawienia blokady (Blocking) i stałego kontaktu wzrokowego — nie zakładaj, że policjant widzi strażaka wychodzącego za wóz.",
        "W przypadku zdarzeń kryminalnych nigdy nie naciskaj na policję, żeby wpuściła Cię wcześniej, niż uzna to za bezpieczne."
      ]
    },
    rpExample: {
      title: "Krótka koordynacja z SAHP na autostradzie",
      dispatch: "Engine 18, Rescue 18, SAHP — multi-vehicle accident, Great Ocean Highway northbound.",
      radio: [
        "Engine 18: \"Dispatch, Engine 18 requesting SAHP shut down northbound lanes one and two for firefighter safety.\"",
        "SAHP: \"Copy Engine 18, units moving in to close both lanes now.\""
      ],
      narrative: [
        "Na miejscu Kapitan Engine 18 podchodzi na chwilę do sierżanta SAHP i ustala strefę pracy: wozy SAFD parkują pod kątem (Blocking Angle), a patrol odprowadza ruch od tyłu.",
        "Dzięki krótkiej wymianie zdań bez kodów nikt sobie nie przeszkadza, a poszkodowani szybko trafiają pod opiekę Rescue 18."
      ],
      rpNote: "Nawet jedno krótkie zdanie Plain Text („potrzebujemy zamknięcia dwóch pasów”) wygląda znacznie lepiej niż dziesięć zawiłych kodów."
    },
    commonMistakes: [
      "Mówienie do innej służby niezrozumiałymi skrótami zamiast prostego języka Plain Text.",
      "Publiczne kłótnie z policjantem lub ratownikiem na oczach poszkodowanych.",
      "Opuszczanie miejsca wypadku bez poinformowania obecnego na miejscu patrolu LEA.",
      "Ignorowanie roli Dispatch i samodzielne dysponowanie cudzych jednostek."
    ],
    relatedIds: ["cat01-zakres-obowiazkow", "cat01-struktura-dowodzenia", "cat01-profesjonalizm-etyka"],
    sourceIds: ["fema_nims", "usfa", "safd_rp"]
  }
];
