export const CAT07_ARTICLES = [
  {
    id: "cat07-zgloszenie-pozaru-budynku",
    categoryId: "cat-07",
    code: "7.1",
    title: "Zgłoszenie pożaru budynku (Structure Fire Dispatch)",
    shortTitle: "Zgłoszenie pożaru",
    badge: "Dysponowanie • NFPA 1710",
    standardType: "hybrid",
    tags: ["zgłoszenie", "dispatch", "911", "structure fire", "alarm", "response", "first alarm", "budynek"],
    summary:
      "Procedura opisuje odbiór, weryfikację i kategoryzację zgłoszenia pożaru budynku przez Dispatch oraz przygotowanie załogi SAFD Station 18 do wyjazdu. Szybkie ustalenie typu obiektu, obecności osób w środku oraz widocznego dymu lub płomieni pozwala dobrać właściwy poziom dyspozycji już w pierwszej minucie zdarzenia.",
    photoId: "fire_smoke_column",
    basicInfo: [
      "W amerykańskim systemie ratowniczym (np. LAFD, LACoFD) pożar budynku otrzymuje status Structure Fire — już w zgłoszeniu 911 dyspozytor rozróżnia, czy chodzi o dom jednorodzinny (Single-Family Dwelling), budynek wielorodzinny (Apartment / Multi-Family), wieżowiec (High-Rise), magazyn (Warehouse), garaż (Garage) czy obiekt przemysłowy (Industrial Facility).",
      "Standard NFPA 1710 określa docelowe czasy reakcji zawodowej straży pożarnej: przyjęcie i zadysponowanie zgłoszenia (Alarm Handling), czas wyjazdu załogi z remizy (Turnout Time — 80 sekund dla pożaru) oraz dojazd pierwszej jednostki gaśniczej (First-Due Engine — 4 minuty w terenie miejskim).",
      "Na etapie wyjazdu (En Route) załoga analizuje informacje z terminala MDT (Mobile Data Terminal): adres, najbliższe hydranty, znane zagrożenia (Pre-Incident Plan), kierunek wiatru oraz potencjalne osoby uwięzione w budynku."
    ],
    purpose:
      "Ujednolicenie przyjęcia informacji ze zgłoszenia 911, właściwe dobranie pierwszego rzutu sił (First Alarm) oraz bezpieczne przygotowanie załogi w pełnym PPE jeszcze przed dojazdem na miejsce zdarzenia.",
    whenToUse: [
      "Każde zgłoszenie dymu, ognia, wybuchu lub aktywnego alarmu pożarowego (Fire Alarm) w budynku mieszkalnym, usługowym, garażowym, magazynowym lub przemysłowym.",
      "Zgłoszenia wielokrotne od różnych świadków (Multiple Calls) wskazujące na rozwinięty pożar — sygnał do rozważenia podniesienia alarmu jeszcze w drodze (Upgraded Response).",
      "Sytuacje, w których zgłaszający informuje o osobach uwięzionych w środku, osobach na balkonie lub o dymie na klatce schodowej."
    ],
    equipment: [
      { name: "Terminal MDT / CAD (Dane zgłoszenia i hydranty)", note: "Podgląd adresu, notatek z 911 i statusów jednostek." },
      { name: "Pełne środki ochrony osobistej PPE (Turnout Gear)", note: "Zakładane przed ruszeniem lub po zatrzymaniu przed wyjściem z wozu (zależnie od polityki pasów bezpieczeństwa)." },
      { name: "Aparat SCBA z wpiętym regulatorem i systemem PASS", note: "Szybka kontrola ciśnienia butli w trakcie jazdy (nie zakładać maski w ruchu bez uzasadnienia)." },
      { name: "Radiostacja nasobna i hełm z latarką", note: "Przełączenie na kanał taktyczny (Tac Channel) przydzielony przez Dispatch." },
      { name: "Mapa hydrantów / Pre-Incident Plan obiektu", note: "Wskazanie najbliższych punktów poboru wody i przyłączy FDC." }
    ],
    flowchart: {
      title: "Przebieg zgłoszenia i dysponowania pożaru budynku",
      nodes: [
        { id: "n1", label: "Wpływa zgłoszenie 911 / Alarm pożarowy", type: "start", detail: "Dyspozytor zbiera adres, rodzaj obiektu, informację o osobach w środku oraz widocznym dymie lub płomieniach." },
        { id: "n2", label: "Klasyfikacja typu obiektu (dom / mieszkanie / high-rise / magazyn / przemysł)", type: "process", detail: "Rodzaj budynku bezpośrednio decyduje o liczbie wysyłanych wozów (np. High-Rise Assignment wymaga znacznie większych sił niż dom jednorodzinny)." },
        { id: "n3", label: "Czy wiele zgłoszeń lub potwierdzone osoby w środku?", type: "decision", yesTo: "Podnieś priorytet (Working Fire / Rescue Assignment)", noTo: "Standardowy wyjazd First Alarm", detail: "Wiele telefonów z różnych miejsc zwykle oznacza zaawansowany pożar widoczny z daleka." },
        { id: "n4", label: "Wysłanie jednostek + przydział kanału taktycznego (Tac)", type: "process", detail: "Typowy skład: Engine, Truck/Ladder, Rescue/Ambulance i Battalion Chief (zależnie od typu obiektu)." },
        { id: "n5", label: "Wyjazd (Turnout) i analiza MDT w drodze (En Route)", type: "process", detail: "Dowódca ustala wstępny podział zadań załogi: linia gaśnicza, hydrant, narzędzia, poszukiwania." },
        { id: "n6", label: "Przyjazd na miejsce i przejście do procedury 7.2", type: "end", detail: "Zameldowanie On Scene, krótki opis sytuacji i rozpoczęcie Size-Up 360°." }
      ]
    },
    steps: [
      {
        title: "Odbiór alarmu i weryfikacja adresu",
        desc: "Załoga odbiera alarm stacyjny (Station Alerting) i potwierdza na MDT dokładny adres, skrzyżowanie referencyjne (Cross Street) oraz rodzaj budynku.",
        checklist: [
          "Sprawdź nazwę ulicy, numer lokalu/piętra oraz dostęp od tyłu obiektu.",
          "Zanotuj, czy obiekt ma garaż podziemny, system tryskaczowy lub materiały niebezpieczne."
        ]
      },
      {
        title: "Przydział zadań w drodze (Riding Assignments)",
        desc: "Oficer (Captain/Lieutenant) jeszcze w kabinie przydziela role załodze wozu Engine 18 lub Truck 18, aby po zatrzymaniu nie tracić sekund na dyskusję.",
        checklist: [
          "Driver/Engineer: ustawienie wozu, obsługa pompy, zaopatrzenie wodne.",
          "Nozzle FF & Backup FF: rozwinięcie linii natarcia (Attack Line).",
          "Officer: rozpoznanie Size-Up 360° i wstępne dowodzenie (IC)."
        ]
      },
      {
        title: "Potwierdzenie kanału taktycznego i warunków",
        desc: "W trakcie dojazdu oficer słucha aktualizacji z Dispatch (np. „zgłaszający słyszy trzaski”, „dym na 4. piętrze”, „dziecko może być w pokoju”) oraz obserwuje horyzont w poszukiwaniu słupa dymu (Header).",
        checklist: [
          "Wypatruj kolumny dymu już z odległości kilku przecznic.",
          "Zaplanuj dojazd bez blokowania pasa dla drabiny mechanicznej (Truck/Ladder)."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo podczas wyjazdu (Response Safety)",
      items: [
        "Wsiadaj do wozu dopiero po założeniu spodni i butów bojowych — zapnij pas bezpieczeństwa przed ruszeniem (standard NFPA 1500).",
        "Nie zakładaj maski SCBA ani hełmu utrudniającego przypięcie pasów w jadącym pojeździe, jeśli nie pozwalają na to przepisy bezpieczeństwa departmentu.",
        "Uważaj na skrzyżowaniach nawet na sygnałach uprzywilejowanych (Code 3) — zatrzymaj się lub zwolnij do pełnej widoczności („Due Regard”)."
      ]
    },
    rpExample: {
      title: "Alarm Structure Fire — dom mieszkalny w Davis",
      dispatch: "Dispatch: „Attention Engine 18, Truck 18, Rescue 18, Battalion 2 — respond Code 3 to 418 Grove Street, cross street Carson Avenue, for a reported residential structure fire. Multiple 911 callers report black smoke from the roof. Possible occupant trapped. Respond on Tac 2.”",
      radio: [
        "Engine 18: „Engine 18 responding to 418 Grove Street on Tac 2.”",
        "Dispatch: „Copy Engine 18, Battalion 2 also en route. Updated caller states flames visible from the rear window.”",
        "Engine 18: „Copy, Engine 18 confirming possible trapped occupant and flames from rear. Checking MDT for nearest hydrant.”"
      ],
      narrative: [
        "Po sygnale alarmowym załoga Station 18 w ciągu minuty zakłada sprzęt bojowy i melduje wyjazd. W drodze kapitan Engine 18 sprawdza na tablecie najbliższy hydrant na rogu Grove/Carson i rozdziela role.",
        "Dwie ulice przed celem z okien kabiny widać gęsty, ciemny dym unoszący się nad dachami. Kierowca informuje załogę, a kapitan przygotowuje się do przekazania wstępnego meldunku On Scene."
      ],
      rpNote: "W FiveM RP nie trzeba czekać pełnych 80 sekund ze stoperem, ale krótkie odegranie sprawdzenia adresu, przypisania ról i potwierdzenia wyjazdu radiem znacząco podnosi realizm."
    },
    commonMistakes: [
      "Wyjazd bez potwierdzenia dokładnego adresu i typu budynku (pomyłka mieszkania z domem lub magazynem).",
      "Brak podziału ról przed dojazdem — chaos po otwarciu drzwi wozu.",
      "Przeoczenie kolejnych aktualizacji od Dispatch (np. informacji o osobie uwięzionej lub wybuchu gazu).",
      "Jazda bez zapiętych pasów lub wjeżdżanie na skrzyżowanie na czerwonym świetle bez upewnienia się, że auta się zatrzymały."
    ],
    relatedIds: ["cat07-przyjazd-pierwszej", "cat07-size-up-360", "cat07-dobor-zasobow"],
    sourceIds: ["nfpa_1710", "nfpa_1500", "usfa", "safd_rp"]
  },
  {
    id: "cat07-przyjazd-pierwszej",
    categoryId: "cat-07",
    code: "7.2",
    title: "Przyjazd pierwszej jednostki (First-Due Arrival & Initial Report)",
    shortTitle: "Przyjazd pierwszej jednostki",
    badge: "Dowodzenie • Size-Up • RECEO-VS",
    standardType: "real",
    tags: ["first-due", "on scene", "arrival", "przyjazd", "receo-vs", "size-up", "command", "engine"],
    summary:
      "Pierwsze 60–90 sekund po przyjeździe pierwszej jednostki (First-Due Unit) decyduje o przebiegu całej akcji gaśniczej. Oficer musi poprawnie ustawić wóz, nadać zwięzły meldunek wstępny (Initial Size-Up Report), objąć dowodzenie (Assume Command) i określić tryb działań.",
    photoId: "residential_house_fire",
    schematicId: "size_up_receo",
    basicInfo: [
      "W taktyce USA obowiązuje zasada, że pierwsza jednostka na miejscu przejmuje dowodzenie (First-Arriving Officer Establishes Command), niezależnie od stopnia — do momentu formalnego przekazania go oficerowi wyższemu rangą (np. Battalion Chief).",
      "Prawidłowe ustawienie wozu Engine (Apparatus Placement) powinno zostawić front budynku (Side Alpha) wolny dla drabiny mechanicznej (Truck/Ladder), która potrzebuje miejsca do rozstawienia podpór i sięgnięcia dachu lub okien wyższych kondygnacji.",
      "Meldunek wstępny powinien być krótki, konkretny i w języku jawnym (Plain Text / NIMS): adres, wysokość i typ budynku, co widać (dym/ogień i skąd), tryb działań (Investigation / Offensive / Defensive), nazwa dowództwa oraz potrzeby dodatkowych sił."
    ],
    purpose:
      "Zapewnienie uporządkowanego startu akcji przez pierwszą jednostkę, wyeliminowanie samowolnych działań oraz szybkie poinformowanie Dispatch i nadjeżdżających jednostek o realnej skali zagrożenia.",
    whenToUse: [
      "Każdy pożar budynku, w którym załoga melduje się jako pierwsza na miejscu zdarzenia (First-On-Scene).",
      "Zmiana warunków po dojeździe w porównaniu do treści zgłoszenia (np. alarm fałszywy kontra pełny pożar rozwinięty).",
      "Sytuacje wymagające natychmiastowego podwyższenia dyspozycji (Upgrade to Working Structure Fire / Second Alarm)."
    ],
    equipment: [
      { name: "Radiostacja taktyczna (meldunek On Scene)", note: "Przekazanie Initial Radio Report bez zbędnego slangu." },
      { name: "Zestaw narzędzi rozpoznania (kamera termowizyjna TIC, Halligan, latarka)", note: "Oficer zabiera je na obchód 360°." },
      { name: "Wstępnie podłączona linia gaśnicza (Preconnect Attack Line)", note: "Gotowa do rozwinięcia natychmiast po decyzji o natarciu lub obronie." },
      { name: "Klucz hydrantowy i wąż zasilający (Supply Line / LDH)", note: "Zależnie od tego, czy pierwsza jednostka ciągnie zasilanie od razu (Laying In), czy zabezpiecza je druga." }
    ],
    flowchart: {
      title: "Pierwsze 60 sekund pierwszej jednostki (First-Due)",
      nodes: [
        { id: "n1", label: "Dojazd na miejsce — zatrzymanie poza strefą zawalenia", type: "start", detail: "Zostaw front budynku (Side Alpha) dla drabiny mechanicznej; zatrzymaj się przed lub za obiektem z dobrą widocznością." },
        { id: "n2", label: "Szybki ogląd z zewnątrz (Conditions Report)", type: "process", detail: "Określ liczbę kondygnacji, typ obiektu oraz kolor, gęstość i kierunek dymu/płomieni." },
        { id: "n3", label: "Czy widać aktywny pożar lub zagrożenie życia?", type: "decision", yesTo: "Przejmij Command + określ tryb (Offensive / Defensive)", noTo: "Tryb Investigation — sprawdź obiekt w 2-osobowym zespole", detail: "Brak widocznego dymu nie wyklucza pożaru wewnętrznego ani zadymienia ukrytego." },
        { id: "n4", label: "Nadaj Initial Radio Report (Plain Text)", type: "process", detail: "Adres, obiekt, warunki, przyjęty tryb, nazwa dowództwa (np. „Grove Street Command”) i prośba o dodatkowe zasoby." },
        { id: "n5", label: "Przeprowadź obchód Size-Up 360° i uruchom RECEO-VS", type: "process", detail: "Sprawdź tył budynku (Side Charlie), obecność piwnicy, osób na oknach oraz przyłącza mediów." },
        { id: "n6", label: "Wyznacz zadania dla drugiej jednostki i wdróż plan taktyczny", type: "end", detail: "Przekaż jasny rozkaz: zasilanie z hydrantu, linia zapasowa (RIC/RIT), przeszukanie lub wentylacja." }
      ]
    },
    steps: [
      {
        title: "Bezpieczne ustawienie pojazdu (Placement)",
        desc: "Zatrzymaj Engine nieco przed lub za budynkiem (Corner Positioning), aby widzieć dwie ściany naraz (np. Side Alpha i Bravo) i nie zablokować dojazdu Truck/Ladder.",
        checklist: [
          "Zachowaj dystans od wysokich ścian i linii energetycznych.",
          "Włącz światła ostrzegawcze i zaciągnij hamulec postojowy."
        ]
      },
      {
        title: "Meldunek wstępny i objęcie dowodzenia",
        desc: "Nadaj zwięzły meldunek do Dispatch, potwierdzając, że przejmujesz dowodzenie i nadając incydentowi nazwę od ulicy (np. „Grove Command”).",
        checklist: [
          "Typ i wysokość obiektu (np. „2-story single-family wood-frame dwelling”).",
          "Widoczne warunki (np. „heavy black smoke showing from side Alpha, fire from side Charlie”).",
          "Tryb działania i prośba o wzmocnienie (np. „establishing Grove Command, working fire, request full assignment”)."
        ]
      },
      {
        title: "Priorytety RECEO-VS",
        desc: "Po ocenie sytuacji ustaw działania według klasycznej kolejności amerykańskiej taktyki pożarniczej RECEO-VS: Rescue (ratowanie życia), Exposures (ochrona zagrożonych obiektów), Confinement (ograniczenie rozprzestrzeniania), Extinguishment (gaszenie), Overhaul (kontrola pogorzeliska) + Ventilation i Salvage (wentylacja i ochrona mienia)."
      }
    ],
    safety: {
      level: "warning",
      title: "Złota zasada pierwszej minuty",
      items: [
        "Nie wbiegaj do budynku w ciemno z samą gaśnicą lub bez rozpoznania tyłu obiektu (Side Charlie) — możesz przeoczyć piwnicę lub pożar rozwijający się od tyłu.",
        "Nie parkuj bezpośrednio przed frontem budynku jednorodzinnego lub wieżowca, jeśli nadjeżdża drabina mechaniczna.",
        "Pamiętaj: szybkie i spokojne 30 sekund myślenia (Size-Up) oszczędza minuty chaosu i ratuje życie załogi."
      ]
    },
    rpExample: {
      title: "Meldunek On Scene — Engine 18 jako pierwsza jednostka",
      dispatch: "Dispatch: „Engine 18, show you on scene at 418 Grove Street.”",
      radio: [
        "Engine 18: „Engine 18 on scene 418 Grove Street. We have a 2-story wood-frame residential dwelling, heavy dark pressurized smoke pushing from second-floor windows on Side Alpha, flames visible on Side Charlie. Engine 18 is establishing Grove Command in offensive mode after 360. Upgrading to a Working Fire.”",
        "Dispatch: „Copy Grove Command, 2-story residential, heavy smoke and fire visible, upgrading to Working Fire. Battalion 2, Engine 12, Rescue 22 and Truck 18 copying.”"
      ],
      narrative: [
        "Kierowca Engine 18 ustawia wóz tak, aby nie zająć podjazdu przed głównym wejściem — tam wjedzie Truck 18. Kapitan wychodzi z kamerą termowizyjną i radiem, nadaje meldunek i natychmiast kieruje się na obchód dookoła domu.",
        "Dwoje strażaków rozwija linię 1¾ cala przed drzwi wejściowe, czekając na potwierdzenie warunków z tyłu budynku i przybycie drugiej pary do spełnienia zasady 2-In/2-Out."
      ],
      rpNote: "Nawet na serwerze RP krótki, spokojny meldunek On Scene od pierwszej jednostki daje wszystkim nadjeżdżającym graczom jasny obraz sytuacji i eliminuje bezładne parkowanie."
    },
    commonMistakes: [
      "Brak podania nazwy dowództwa i trybu działań w meldunku wstępnym.",
      "Zablokowanie frontu budynku wozem gaśniczym tak, że drabina nie może rozłożyć podpór.",
      "Wejście do środka natychmiast po wysiadce bez sprawdzenia strony Bravo, Charlie i Delta.",
      "Rozpoczęcie zbyt długiego, chaotycznego monologu przez radio zamiast zwięzłego raportu Plain Text."
    ],
    relatedIds: ["cat07-size-up-360", "cat07-organizacja-dowodzenia", "cat07-dzialania-wewnetrzne"],
    sourceIds: ["fema_nims", "nfpa_1710", "usfa", "safd_rp"]
  },
  {
    id: "cat07-size-up-360",
    categoryId: "cat-07",
    code: "7.3",
    title: "Wstępna ocena sytuacji (Size-Up 360° & SAHF)",
    shortTitle: "Ocena sytuacji (Size-Up)",
    badge: "Taktyka • Size-Up 360°",
    standardType: "real",
    tags: ["size-up", "360", "alpha", "bravo", "charlie", "delta", "sahf", "dym", "walk-around"],
    summary:
      "Size-Up 360° to fizyczne obejście budynku dookoła i ocena czterech stron obiektu (Alpha, Bravo, Charlie, Delta) oraz odczytanie dymu metodą SAHF (Smoke, Air Track, Heat, Flame). Celem jest wykrycie ukrytych zagrożeń, piwnic, dróg ucieczki i realnego źródła ognia przed wprowadzeniem roty do środka.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "Amerykańska straż pożarna oznacza ściany budynku zgodnie z ruchem wskazówek zegara: Side Alpha (front / strona z adresem), Side Bravo (lewa patrząc od frontu), Side Charlie (tył) i Side Delta (prawa). Kondygnacje oznacza się jako Division 1 (parter), Division 2 (1. piętro) itd.",
      "Odczyt dymu (Reading Smoke) pomaga przewidzieć flashover lub backdraft: gęsty, ciemny, pulsujący i wydostający się pod ciśnieniem dym (Turbulent, Pressurized Black Smoke) świadczy o bogatym w paliwo, niedotlenionym pożarze tuż przed gwałtownym zapłonem.",
      "W dużych budynkach (wieżowiec, rozległy magazyn, kompleks przemysłowy) pełny obchód pieszy może trwać zbyt długo — wówczas dowódca dzieli rozpoznanie (np. pierwsza jednostka sprawdza front i boki, a druga wysyła zwiad na Side Charlie)."
    ],
    purpose:
      "Zdobycie pełnego obrazu rozwoju pożaru, układu kondygnacji (w tym niewidocznych od frontu piwnic — walk-out basement) oraz zagrożeń dla ratowników i cywilów przed podjęciem decyzji taktycznej.",
    whenToUse: [
      "Przed każdym wejściem do budynku objętego pożarem lub zadymieniem.",
      "Po każdej nagłej zmianie koloru dymu, wybuchu lub informacji o nowej osobie uwięzionej.",
      "Po przybyciu oficera wyższego rangą podczas przekazywania dowodzenia (Transfer of Command)."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Wykrywa przegrzane strefy na elewacji, w oknach, przy dachu i drzwiach." },
      { name: "Radiostacja taktyczna", note: "Natychmiastowe zgłoszenie odkryć z Side Charlie (np. pożar piwnicy, butle LPG)." },
      { name: "Latarka o dużej mocy", note: "Oświetlenie tylnych podwórek, okien piwnicznych i nieoświetlonych zaułków." },
      { name: "Narzędzie ręczne (np. Halligan)", note: "Sprawdzenie zamków bramy lub furtki na tyłach posesji." }
    ],
    flowchart: {
      title: "Schemat oceny 360° (Walk-Around)",
      nodes: [
        { id: "n1", label: "Start na Side Alpha (front z adresem)", type: "start", detail: "Oceń kondygnacje, dach, główne wejście, okna i zagrożone budynki obok." },
        { id: "n2", label: "Obejdź Side Bravo (lewa strona)", type: "process", detail: "Szukaj liczników gazu, skrzynek elektrycznych, wejść bocznych oraz odległości do sąsiedniego obiektu (Exposure B)." },
        { id: "n3", label: "Oceń Side Charlie (tył budynku)", type: "process", detail: "Najważniejszy punkt: sprawdź, czy nie ma stoku i piwnicy z wyjściem (Walk-Out Basement), tarasu, butli propanu lub widocznych poszkodowanych." },
        { id: "n4", label: "Czy obchód wykrył pożar piwnicy lub ryzyko zawalenia?", type: "decision", yesTo: "Ostrzeż wszystkich przez radio i zmień plan natarcia", noTo: "Przejdź na Side Delta i domknij 360°", detail: "Pożar piwnicy wymaga bezwzględnego sprawdzenia stabilności stropu nad nią." },
        { id: "n5", label: "Oceń Side Delta i domknij raport 360°", type: "end", detail: "Przekaż zwięzłą aktualizację do załogi i Dispatch: „360 complete” + najważniejsze ustalenia." }
      ]
    },
    steps: [
      {
        title: "Ocena konstrukcji i kondygnacji",
        desc: "Porównaj liczbę pięter z przodu i z tyłu domu. Na pochyłym terenie budynek z frontu wyglądający jak parterowy od tyłu może mieć pełną kondygnację piwniczną (Basement Fire).",
        checklist: [
          "Szukaj okienek piwnicznych (Basement Windows) i szybów wentylacyjnych.",
          "Zanotuj typ dachu i widoczne znaki lekkiej konstrukcji kratownicowej (Lightweight Truss)."
        ]
      },
      {
        title: "Analiza przepływu powietrza i dymu (SAHF)",
        desc: "Obserwuj zachowanie otworów: dym wydostający się górą przy jednoczesnym zasysaniu chłodnego powietrza dołem (Bidirectional Flow) to typowy obraz wentylowanego pożaru; pulsowanie i „oddychanie” dymu bez dopływu powietrza to ostrzeżenie przed backdraftem."
      },
      {
        title: "Identyfikacja zagrożeń i przeszkód dostępu",
        desc: "Sprawdź obecność krat w oknach, zamkniętych furtek, agresywnych psów, zbiorników paliwa/propanu, instalacji fotowoltaicznych (PV) oraz przewodów elektrycznych zwisających nad ziemią."
      },
      {
        title: "Meldunek „360 Complete”",
        desc: "Po powrocie na front przekaż przez radio konkretny wynik: czy istnieje piwnica, gdzie dokładnie znajduje się ognisko pożaru, czy są zagrożone obiekty sąsiednie oraz czy wejście jest możliwe."
      }
    ],
    safety: {
      level: "danger",
      title: "Kiedy nie wolno lekceważyć braku pełnego 360°",
      items: [
        "W przypadku braku możliwości fizycznego obejścia budynku (np. zablokowane przejście, zawalona ściana, duży magazyn) zamelduj otwarcie: „Incomplete 360 — unable to access Side Charlie”!",
        "NIGDY nie wchodź nad strefę pożaru piwnicy bez wcześniejszego rozpoznania i zabezpieczenia stropu.",
        "Uważaj na spadające szkło, elementy dachu oraz zerwane przewody energetyczne podczas obchodu boków budynku."
      ]
    },
    rpExample: {
      title: "Odkrycie pożaru piwnicy podczas obchodu 360°",
      dispatch: "Dispatch: „Grove Command, Battalion 2 is 2 minutes out. Update on 360?”",
      radio: [
        "Grove Command (E18): „360 complete on 418 Grove. Side Alpha shows 1 story, however Side Charlie reveals a full walk-out basement with active fire venting from the basement sliding door. No propane tanks noted, electric meter on Side Bravo intact. Updating strategy: knock down basement fire from Side Charlie before interior entry on Division 1.”",
        "Engine 12: „Engine 12 copying, staging backup line on Side Alpha.”"
      ],
      narrative: [
        "Na pierwszy rzut oka z ulicy budynek wygląda na mały dom parterowy z dymem w salonie. Dzięki obejściu posesji kapitan Engine 18 odkrywa jednak, że ogień hula w pełnej piwnicy widocznej dopiero od ogrodu.",
        "Ta jedna decyzja zapobiega wejściu roty na osłabioną podłogę parteru tuż nad płonącym stropem."
      ],
      rpNote: "W FiveM RP obejście budynku dookoła zajmuje dosłownie 15–20 sekund, a pozwala dodać realistyczne zwroty akcji (pożar z tyłu, butla LPG, osoba na tarasie)."
    },
    commonMistakes: [
      "Rezygnacja z obchodu 360°, mimo że dostęp dookoła budynku jest wolny.",
      "Mylenie stron Alpha/Bravo/Charlie/Delta (zawsze od frontu zgodnie z ruchem wskazówek zegara).",
      "Brak poinformowania załogi przez radio, że obchód był niepełny (Incomplete 360).",
      "Ignorowanie zmian koloru i pulsującego ruchu dymu zwiastującego flashover."
    ],
    relatedIds: ["cat07-przyjazd-pierwszej", "cat07-rozpoznanie-zagrozen", "cat07-zagrozenia-konstrukcyjne"],
    sourceIds: ["usfa", "niosh_fire", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat07-rozpoznanie-zagrozen",
    categoryId: "cat-07",
    code: "7.4",
    title: "Rozpoznanie zagrożeń w zależności od typu budynku",
    shortTitle: "Rozpoznanie zagrożeń",
    badge: "Analiza ryzyka • Hazard Assessment",
    standardType: "real",
    tags: ["zagrożenia", "dom", "mieszkanie", "wieżowiec", "high-rise", "magazyn", "garaż", "przemysłowy", "hazards"],
    summary:
      "Każdy typ obiektu generuje inne ryzyko taktyczne, tempo rozwoju ognia oraz ograniczenia ewakuacyjne. Artykuł systematycznie omawia różnice zagrożeń w domu jednorodzinnym, mieszkaniu, wieżowcu (high-rise), magazynie, garażu oraz obiekcie przemysłowym.",
    photoId: "warehouse_fire",
    basicInfo: [
      "Rozpoznanie zagrożeń dzieli się na zagrożenia dla życia (uwięzieni mieszkańcy, panika, brak drugiego wyjścia), zagrożenia pożarowe i środowiskowe (Flashover, Backdraft, toksyczny dym, materiały łatwopalne i chemikalia), zagrożenia techniczne (gaz ziemny, prąd pod napięciem, panele fotowoltaiczne, magazyny energii, windy) oraz zagrożenia konstrukcyjne (lekkie kratownice, otwarte przestrzenie magazynowe).",
      "Pożar domu jednorodzinnego różni się zasadniczo od pożaru mieszkania w bloku (ryzyko pionowego zadymienia klatki schodowej i wielu rodzin nad ogniem), wieżowca (brak zasięgu drabin z zewnątrz, konieczność użycia pionów wodnych Standpipe i wind pożarowych), garażu (paliwa, opony, butle gazowe, samochody EV), magazynu (wysokie regały, ogromne obciążenie ogniowe, szybkie zawalenie dachu) oraz obiektu przemysłowego (substancje HazMat, procesy technologiczne, silosy i rurociągi pod ciśnieniem)."
    ],
    purpose:
      "Wczesne rozpoznanie specyficznych zagrożeń dla danego typu obiektu, aby dostosować środki ochrony, bezpieczną odległość oraz tryb działań (Offensive vs Defensive).",
    whenToUse: [
      "Na każdym pożarze budynku — już podczas wstępnego Size-Up oraz po otrzymaniu nowych danych od właściciela, zarządcy obiektu lub straży zakładowej.",
      "Gdy załoga natrafia na nieoznakowane beczki, warsztat domowy, instalację fotowoltaiczną, stację ładowania EV lub znaki NFPA 704."
    ],
    equipment: [
      { name: "Detektor wielogazowy (4-gas monitor)", note: "Pomiar CO, H2S, O2 oraz dolnej granicy wybuchowości (LEL) — szczególnie w garażach, piwnicach i zakładach." },
      { name: "Kamera termowizyjna (TIC)", note: "Lokalizacja ukrytych ognisk w ścianach działowych, kanałach i stropach." },
      { name: "Przewodnik DOT ERG / tablice NFPA 704", note: "Szybka identyfikacja zagrożeń chemicznych w magazynach i fabrykach." },
      { name: "Lornetka / latarka inspekcyjna", note: "Bezpieczna ocena tablic, przewodów i konstrukcji dachu z dystansu." }
    ],
    flowchart: {
      title: "Klasyfikacja zagrożeń w obiekcie budowlanym",
      nodes: [
        { id: "n1", label: "Określ klasę obiektu (dom / mieszkanie / high-rise / garaż / magazyn / przemysł)", type: "start" },
        { id: "n2", label: "Sprawdź media: gaz, prąd, PV, magazyny energii, chemikalia", type: "process", detail: "Wyłączenie głównych zaworów i rozłączników realizuj przez przeszkolone służby lub wyznaczony zespół." },
        { id: "n3", label: "Czy wykryto materiały HazMat lub silnie toksyczny dym / eksplozje?", type: "decision", yesTo: "Wycofaj się z wiatrem, zwiększ strefę i wezwij HazMat", noTo: "Przejdź do oceny zagrożeń konstrukcyjnych", detail: "W obiektach przemysłowych i magazynach spalanie tworzyw/chemikaliów szybko przekracza zdolności standardowego natarcia." },
        { id: "n4", label: "Oceń konstrukcję nośną i czas trwania pożaru", type: "process", detail: "Sprawdź, czy dach opiera się na lekkich kratownicach (Lightweight Truss) lub niezabezpieczonej stali." },
        { id: "n5", label: "Zgłoś zidentyfikowane zagrożenia przez radio (Hazard Alert)", type: "end", detail: "Poinformuj wszystkie jednostki o lokalizacji zagrożenia, np. „Hazard: propane tank on Side Bravo”." }
      ]
    },
    steps: [
      {
        title: "Identyfikacja mediów (Utilities)",
        desc: "Zlokalizuj przyłącza gazu ziemnego, główną skrzynkę elektryczną (Service Panel), inwerter fotowoltaiki (Solar PV Disconnect) oraz zewnętrzne zbiorniki paliwa lub propanu. Uwaga: nawet po wyłączeniu głównego wyłącznika panele PV w słońcu wciąż wytwarzają napięcie."
      },
      {
        title: "Ocena specyfiki danego typu budynku",
        desc: "Skorzystaj z poniższej tabeli porównawczej, aby nie przenosić rutyny z domu jednorodzinnego na magazyn lub wieżowiec."
      },
      {
        title: "Oznakowanie i raportowanie zagrożeń",
        desc: "Każde istotne zagrożenie (osłabiony dach, butla acetylenu, dziura w podłodze, obecność EV w garażu) przekaż przez radio i wyznacz strefę ograniczoną taśmą lub przez Safety Officer."
      }
    ],
    table: {
      caption: "Porównanie głównych zagrożeń w 6 typach budynków",
      headers: ["Typ obiektu", "Główne zagrożenia pożarowe i życiowe", "Specyfika konstrukcyjna", "Kluczowy priorytet taktyczny"],
      rows: [
        ["Pożar domu (Single-Family)", "Uwięzieni domownicy (szczególnie w nocy), szybki flashover w nowoczesnych meblach, pożar piwnicy.", "Często konstrukcja drewniana (Wood-Frame) i lekkie kratownice dachowe.", "Natarcie wewnętrzne (jeśli bezpieczne), szybki Primary Search, 2-In/2-Out."],
        ["Pożar mieszkania (Multi-Family)", "Zadymienie klatek schodowych, panika na wyższych piętrach, pionowe szerzenie przez szachty.", "Ściany oddzielenia pożarowego (mogą być naruszone), balkony i korytarze.", "Ochrona dróg ewakuacji, kontrola klatki schodowej i mieszkań powyżej ognia."],
        ["Pożar wieżowca (High-Rise)", "Efekt kominowy (Stack Effect), trudna ewakuacja setek osób, brak zasięgu drabin z zewnątrz.", "Żelbet/stal, systemy Standpipe, windy pożarowe, strefy ciśnieniowe.", "Lobbing/Staging 2 piętra niżej, wpięcie do Standpipe, kontrola klatek (Attack vs Evac)."],
        ["Pożar magazynu (Warehouse)", "Ogromne obciążenie ogniowe, gęsty toksyczny dym, ryzyko utraty orientacji w dużej hali.", "Stalowe kratownice i płyty warstwowe; szybkie zawalenie dachu.", "Często wczesne przejście na działania zewnętrzne (Defensive) i obrona sąsiednich hal."],
        ["Pożar garażu (Garage / Auto Shop)", "Paliwa, oleje, opony, butle gazowe/acetylenowe, akumulatory samochodów EV/hybrydowych.", "Otwarte wrota, słabe stropy nad garażem lub konstrukcja podziemna (slab).", "Zabezpieczenie zagrożeń wybuchowych, wentylacja, kontrola spływu wody gaśniczej."],
        ["Obiekt przemysłowy (Industrial)", "Chemikalia (HazMat), pyły wybuchowe, wysokie ciśnienia, linie energetyczne WN, maszyny.", "Hala stalowa, antresole, rurociągi technologiczne, zbiorniki.", "Ścisła współpraca z zarządcą/strażą zakładową, strefy HazMat i wsparcie specjalistyczne."]
      ]
    },
    safety: {
      level: "danger",
      title: "Krytyczne sygnały nakazujące natychmiastowy odwrót",
      items: [
        "W garażu lub warsztacie: syczenie lub zmiana koloru zaworu butli ciśnieniowej (ryzyko BLEVE / wybuchu).",
        "W obiekcie przemysłowym lub magazynie: niezidentyfikowane opary, objawy podrażnienia u ratowników, płonące metale lub chemikalia reagujące z wodą.",
        "W każdym budynku: gwałtowne pulsowanie dymu (ryzyko backdraftu) lub gwałtowne nagrzewanie się górnej warstwy (flashover)."
      ]
    },
    rpExample: {
      title: "Rozpoznanie ukrytego zagrożenia w garażu przy domu",
      dispatch: "Dispatch: „Engine 18, caller states her husband stores welding tanks in the attached garage.”",
      radio: [
        "Grove Command (E18): „Copy Dispatch. All units be advised — possible welding cylinders, acetylene/oxygen, inside the attached garage on Side Delta. Maintaining standoff from garage door, defensive cooling from corner until confirmed.”",
        "Battalion 2: „Battalion 2 on scene, copying acetylene hazard. Truck 18, do not force the Delta garage door yet.”"
      ],
      narrative: [
        "Informacja o spawarce całkowicie zmienia taktykę dla przyległego garażu: zamiast podchodzić z narzędziem Halligan prosto pod bramę, załoga chowa się za narożnik i monitoruje temperaturę bram kamerą TIC."
      ],
      rpNote: "Pytanie świadków lub właściciela (cywila RP) o to, co przechowuje w garażu albo piwnicy, daje rewelacyjny, realistyczny materiał do dalszej gry."
    },
    commonMistakes: [
      "Traktowanie pożaru magazynu lub garażu dokładnie tak samo jak pożaru sypialni w domu.",
      "Zapominanie o panelach fotowoltaicznych (PV), które są pod napięciem także po odłączeniu licznika sieciowego.",
      "Ignorowanie tablic NFPA 704 na drzwiach obiektu usługowego lub fabryki.",
      "Wprowadzanie załogi bez detektora wielogazowego do zadymionych piwnic i garaży podziemnych."
    ],
    relatedIds: ["cat07-size-up-360", "cat07-zagrozenia-konstrukcyjne", "cat07-dobor-zasobow"],
    sourceIds: ["nfpa_704", "dot_erg", "osha_hazwoper", "usfa", "safd_rp"]
  },
  {
    id: "cat07-zabezpieczenie-terenu",
    categoryId: "cat-07",
    code: "7.5",
    title: "Zabezpieczenie terenu i strefy operacyjne",
    shortTitle: "Zabezpieczenie terenu",
    badge: "Strefy • Perimeter • Crowd Control",
    standardType: "hybrid",
    tags: ["zabezpieczenie", "perimeter", "taśma", "strefy", "hot zone", "warm zone", "cold zone", "kordon"],
    summary:
      "Wyznaczenie bezpiecznego obwodu (Perimeter) chroni cywilów przed spadającym gruzem, dymem i ruchem ciężkich wozów oraz pozwala utrzymać nieprzerwane drogi dojazdowe dla jednostek wsparcia, cystern i karetek.",
    photoId: "hero_firefighters",
    basicInfo: [
      "W amerykańskim systemie zarządzania miejscem zdarzenia stosuje się trzy strefy: Hot Zone (strefa bezpośredniego zagrożenia — wyłącznie załoga w pełnym PPE i SCBA), Warm Zone (strefa buforowa/wsparcia — sprzęt, RIC, dekontaminacja wstępna) oraz Cold Zone (strefa bezpieczna — dowodzenie ICP, Rehab, Staging, policja i media).",
      "Kordon bezpieczeństwa wyznacza się zawsze z uwzględnieniem strefy zawalenia ścian (Collapse Zone — co najmniej 1,5× wysokości ściany) oraz kierunku wiatru (odsuń cywilów z linii dymu — Upwind).",
      "Kontrola tłumu i ruchu drogowego (Crowd & Traffic Control) nie jest głównym zadaniem strażaków gaśniczych: dowódca jak najszybciej prosi LSPD / LSSD / SAHP o przejęcie zewnętrznego kordonu, aby zwolnić ratowników do działań."
    ],
    purpose:
      "Zapobieganie obrażeniom osób postronnych, utrzymanie przejezdnych pasów dla wozów pożarniczych i EMS oraz uporządkowanie rozmieszczenia sprzętu i ludzi.",
    whenToUse: [
      "Każdy pożar budynku — od niewielkiego pożaru kuchni w gęstej zabudowie po rozległy pożar magazynu.",
      "Zdarzenia przy drogach publicznych, w pobliżu szkół, centrów handlowych lub na osiedlach z dużym ruchem pieszych."
    ],
    equipment: [
      { name: "Taśma ostrzegawcza (Fire Line Tape)", note: "Wyznaczenie widocznej granicy strefy operacyjnej dla gapiów i mediów." },
      { name: "Pachołki drogowe i flary/lampy LED", note: "Zabezpieczenie pasów dojazdowych dla nadjeżdżających jednostek i węży zasilających." },
      { name: "Barierki / znaki objazdu (wsparcie PD/DOT)", note: "Długotrwałe blokowanie ulicy przy rozległych pożarach." },
      { name: "Mostki przejazdowe (Hose Bridges) — jeśli dostępne", note: "Ochrona węży zasilających (LDH) w wyjątkowych sytuacjach; domyślnie zakaz przejazdu po wężu!" }
    ],
    flowchart: {
      title: "Wyznaczanie stref bezpieczeństwa na pożarze budynku",
      nodes: [
        { id: "n1", label: "Określ kierunek wiatru i granice zagrożenia", type: "start", detail: "Wyznacz stronę nawietrzną (Upwind) pod stanowisko dowodzenia i Rehab." },
        { id: "n2", label: "Zabezpiecz strefę zawalenia (min. 1,5× wysokości ściany)", type: "process", detail: "Oznacz taśmą obszar przed wysokimi ścianami szczytowymi i uszkodzonymi balkonami." },
        { id: "n3", label: "Czy na miejscu jest policja do przejęcia kordonu zewnętrznego?", type: "decision", yesTo: "Przekaż LSPD/LSSD linię kordonu i utrzymanie objazdu", noTo: "Zażądaj PD przez Dispatch i oznacz strefę taśmą", detail: "Strażacy nie powinni wiązać całych rot w długotrwałe kierowanie ruchem." },
        { id: "n4", label: "Wyznacz korytarze: dojazd Truck/EMS i strefę Staging", type: "process", detail: "Wskaż wyraźnie miejsce dla wozów medycznych oraz strefę oczekiwania wsparcia." },
        { id: "n5", label: "Monitoruj kordon i stan węży zasilających", type: "end", detail: "Reaguj natychmiast na auta próbujące przejechać przez wąż LDH." }
      ]
    },
    steps: [
      {
        title: "Oddzielenie cywilów i gapiów",
        desc: "Wyprowadź ewakuowanych mieszkańców i obserwatorów poza strefę dymu i potencjalnego rozprysku szkła — najlepiej po stronie nawietrznej (Upwind) i w wyznaczonym punkcie zbiórki (Assembly Point)."
      },
      {
        title: "Ochrona węży zasilających i dróg dojazdu",
        desc: "Nie pozwalaj kierowcom cywilnym przejeżdżać po rozwiniętych liniach zasilających (LDH) — gwałtowny skok ciśnienia lub uszkodzenie węża może odciąć wodę pracującym w środku strażakom."
      },
      {
        title: "Współpraca z organami porządkowymi",
        desc: "Przekaż dowódcy patrolu PD dokładne punkty zamknięcia ulic (np. „Zamknąć skrzyżowanie Grove i Carson”) oraz wskaż, gdzie wpuścić nadjeżdżające karetki, pogotowie gazowe (Gas Co.) i energetykę."
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady wstępu do strefy pożaru",
      items: [
        "W strefie gorącej (Hot Zone) mogą przebywać wyłącznie ratownicy w pełnym PPE, którzy zostali wpisani w system ewidencji (Accountability).",
        "Właściciel budynku nie może wracać po dokumenty, pieniądze czy zwierzęta do zadymionego obiektu — ratownicy odpowiadają za powstrzymanie takiej próby.",
        "Gdy zerwana linia energetyczna leży na ziemi lub płocie, utrzymuj szeroki kordon bezpieczeństwa do potwierdzenia odłączenia zasilania przez energetykę."
      ]
    },
    rpExample: {
      title: "Zamknięcie ulicy i wydzielenie strefy dla gapiów",
      dispatch: "Dispatch: „Grove Command, LSPD Unit 4-Adam-12 arriving on scene for perimeter support.”",
      radio: [
        "Grove Command (E18): „4-Adam-12, shut down Grove Street between Carson and Forum. Keep all civilian traffic off our yellow LDH supply line coming from the hydrant on Carson. Keep civilians upwind on the north sidewalk.”",
        "4-Adam-12: „Copy Command, shutting down Grove between Carson and Forum, keeping lane open for Fire and EMS only.”"
      ],
      narrative: [
        "Policjanci ustawiają radiowozy w poprzek wlotów ulicy i kierują gapiów na bezpieczny chodnik pod wiatr. Dzięki temu druga karetka oraz cysterna wodna bez problemu wjeżdżają korytarzem ratowniczym prosto do strefy Warm Zone."
      ],
      rpNote: "W FiveM RP policjanci chętnie pomagają na pożarach — podanie im konkretnych nazw przecznic i informacji o wężu na asfalcie daje świetną kooperację między służbami."
    },
    commonMistakes: [
      "Pozwolenie tłumowi i pojazdom cywilnym na podjeżdżanie pod sam płonący budynek.",
      "Ustawienie punktu zbiórki ewakuowanych osób w gęstym dymie (Downwind).",
      "Brak osłony dla węża zasilającego, po którym przejeżdżają kolejne samochody.",
      "Rozciągnięcie kordonu zbyt blisko wysokiej ściany grożącej zawaleniem."
    ],
    relatedIds: ["cat07-zagrozenia-konstrukcyjne", "cat07-zaopatrzenie-wodne", "cat07-ewakuacja"],
    sourceIds: ["fema_nims", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat07-ewakuacja",
    categoryId: "cat-07",
    code: "7.6",
    title: "Ewakuacja ludności z budynku",
    shortTitle: "Ewakuacja",
    badge: "Ochrona życia • Rescue / Evacuation",
    standardType: "real",
    tags: ["ewakuacja", "evacuation", "cywile", "klatka schodowa", "shelter in place", "high-rise", "mieszkanie", "panika"],
    summary:
      "Ewakuacja ma absolutny priorytet w hierarchii RECEO-VS (litera R — Rescue). Jej sposób zależy od typu obiektu: od szybkiego wyprowadzenia domowników w domu jednorodzinnym po zarządzaną ewakuację pięter i strategię Shelter-in-Place w wieżowcach.",
    photoId: "highrise_fire",
    basicInfo: [
      "W domu jednorodzinnym lub małym lokalu priorytetem jest błyskawiczne wyprowadzenie wszystkich osób na zewnątrz i policzenie ich (Accountability) w bezpiecznym miejscu. Należy też wypytać mieszkańców o osoby starsze, dzieci lub zwierzęta, które mogły zostać w środku.",
      "W budynkach wielorodzinnych i wieżowcach (High-Rise) masowa, niekontrolowana ewakuacja wszystkimi windami grozi śmiercią — windy nie służą do ewakuacji podczas pożaru. Wyznacza się jedną klatkę schodową jako klatkę natarcia (Attack Stairwell, do której wprowadza się węże), a drugą jako klatkę ewakuacyjną (Evacuation Stairwell).",
      "W wybranych sytuacjach (np. pożar w innym mieszkaniu budynku żelbetowego z czystą klatką lub ciężkie zadymienie na korytarzu uniemożliwiające przejście) stosuje się strategię pozostania w lokalu (Shelter-in-Place) — uszczelnienie drzwi i wezwanie pomocy na okno, do czasu zabezpieczenia dróg wyjścia przez strażaków."
    ],
    purpose:
      "Sprawne i kontrolowane przemieszczenie osób zagrożonych pożarem i dymem do bezpiecznej strefy przy jednoczesnym ograniczeniu paniki i kolizji ewakuowanych z wkraczającymi rotami gaśniczymi.",
    whenToUse: [
      "Wszystkie pożary budynków zamieszkanych, biurowych, szkół, hoteli, galerii handlowych oraz hal z pracownikami.",
      "Zagrożenie wtórne w sąsiednim budynku (Exposures), gdy promieniowanie cieplne, dym lub ryzyko wybuchu zagrażają sąsiadom."
    ],
    equipment: [
      { name: "Megafon / system nagłośnienia budynku (PA System)", note: "Przekazywanie spokojnych komunikatów ewakuacyjnych w dużych obiektach." },
      { name: "Drabiny przystawne (Ground Ladders) i drabina mechaniczna", note: "Ewakuacja osób odciętych na balkonach lub piętrach." },
      { name: "Kaptury ewakuacyjne / zapasowy aparat (RIT Pack)", note: "Pomoc doraźna w zadymionym korytarzu (zależnie od wyposażenia)." },
      { name: "Koce / wózki / nosze ewakuacyjne (Stair Chair)", note: "Transport osób z niepełnosprawnościami lub seniorów." }
    ],
    flowchart: {
      title: "Decyzja ewakuacyjna w zależności od sytuacji",
      nodes: [
        { id: "n1", label: "Ustal liczbę osób w budynku i drożność wyjść", type: "start" },
        { id: "n2", label: "Czy droga ewakuacyjna jest wolna od gęstego dymu i ognia?", type: "decision", yesTo: "Prowadź zorganizowaną ewakuację klatką / wyjściem", noTo: "Rozważ Shelter-in-Place lub ratunek przez okno/drabinę", detail: "Wyprowadzanie cywilów prosto w czarny, gorący dym kończy się szybkim zatruciem." },
        { id: "n3", label: "Czy to budynek wielopiętrowy / wieżowiec (High-Rise)?", type: "decision", yesTo: "Rozdziel klatkę natarcia i ewakuacji + nadaj komunikat PA", noTo: "Ewakuuj całość budynku i sąsiednie zagrożone strefy", detail: "W wieżowcu priorytetem są piętro pożaru, piętro nad nim oraz 2 piętra powyżej." },
        { id: "n4", label: "Zabezpiecz osoby na punkcie zbiórki (Upwind) i przekaż do EMS", type: "process", detail: "Każdy z objawami podtrucia dymem lub poparzeniami wymaga oceny EMT/Paramedic." },
        { id: "n5", label: "Sprawdź listę obecności i przekaż info do Primary Search", type: "end", detail: "Informacja o brakującej osobie natychmiast ukierunkowuje przeszukanie." }
      ]
    },
    steps: [
      {
        title: "Kontrola dróg ucieczki i zakaz używania wind",
        desc: "Skieruj ewakuowanych najbliższą bezpieczną klatką schodową. Zablokuj dostęp do wind cywilnych (pożar może spowodować ich zatrzymanie na płonącym piętrze)."
      },
      {
        title: "Wywiad z ewakuowanymi i zarządcą",
        desc: "Ustal natychmiast, czy ktokolwiek pozostał w środku, gdzie ostatnio widziano brakującą osobę i czy w lokalu znajdują się osoby leżące lub wymagające asysty."
      },
      {
        title: "Wsparcie ewakuacji z zewnątrz (Rescue by Ladder)",
        desc: "Jeśli wyjście zostało odcięte, ustaw drabinę przystawną lub mechaniczną pod oknem/balkonem i prowadź poszkodowanego w dół spokojnym tempem — zawsze z asekuracją strażaka."
      },
      {
        title: "Triage medyczny osób ewakuowanych",
        desc: "Wszystkie osoby opuszczające zadymiony budynek kieruj do strefy EMS na szybką ocenę oddechu, sadzy w drogach oddechowych oraz ewentualnych urazów."
      }
    ],
    safety: {
      level: "warning",
      title: "Pułapki ewakuacyjne",
      items: [
        "W wieżowcach nie otwieraj drzwi na płonącym piętrze do klatki ewakuacyjnej bez pełnego zabezpieczenia — dym wciągnięty efektem kominowym sparaliżuje ewakuację.",
        "Osoby w panice mogą próbować wracać do mieszkań po klucze lub telefony — na wyjściu zawsze utrzymuj kontrolę (PD lub wyznaczony ratownik).",
        "Ewakuując ludzi z garażu podziemnego lub obiektu przemysłowego, pilnuj, aby nie kierowali się w stronę wjazdu wozów bojowych."
      ]
    },
    rpExample: {
      title: "Rozdzielenie klatek w budynku wielorodzinnym",
      dispatch: "Dispatch: „Engine 18, tenants on floor 4 are calling 911 saying the east hallway is filling with smoke.”",
      radio: [
        "Command (E18): „Truck 18, designate West Stairwell as Evacuation Stairwell and assist tenants from floors 3 and 4 down to the lobby. Engine 18 will take East Stairwell as Attack Stairwell with the standpipe pack.”",
        "Rescue 18: „Rescue 18 setting up medical triage in front of the lobby under the awning, upwind.”"
      ],
      narrative: [
        "Dwie osobne klatki pozwalają uniknąć zatoru: ewakuowani mieszkańcy w szlafrokach i z dziećmi schodzą zachodnią klatką w stronę ratowników medycznych, podczas gdy strażacy z wężami wchodzą wschodnią stroną prosto w kierunku ognia."
      ],
      rpNote: "W FiveM RP warto poprosić graczy-cywilów, aby odgrywali strach i słuchali poleceń dotyczących wyjścia zamiast biegać dookoła płonącego budynku."
    },
    commonMistakes: [
      "Wpuszczanie ewakuowanych osób tą samą klatką schodową, którą strażacy ciągną węże i sprzęt.",
      "Brak policzenia domowników lub pracowników po ewakuacji (nie wiadomo, kogo szukać).",
      "Pozwalanie cywilom na zjazd windami osobowymi podczas pożaru.",
      "Brak oceny medycznej osób, które „tylko trochę się nawdychały dymu” (ryzyko opóźnionego obrzęku dróg oddechowych)."
    ],
    relatedIds: ["cat07-poszukiwanie-poszkodowanych", "cat07-zabezpieczenie-terenu", "cat07-rozpoznanie-zagrozen"],
    sourceIds: ["usfa", "nfpa_1710", "fema_nims", "safd_rp"]
  },
  {
    id: "cat07-organizacja-dowodzenia",
    categoryId: "cat-07",
    code: "7.7",
    title: "Organizacja dowodzenia pożarem budynku (ICS / Command)",
    shortTitle: "Organizacja dowodzenia",
    badge: "ICS / NIMS • FEMA",
    standardType: "real",
    tags: ["dowodzenie", "ic", "ics", "nims", "battalion chief", "transfer of command", "division", "group", "unified command"],
    summary:
      "Skuteczne gaszenie pożaru budynku wymaga jednego dowódcy (Incident Commander — IC), jasnego podziału odcinków (Divisions / Groups) oraz kontrolowanego przekazywania dowodzenia (Transfer of Command) wraz ze wzrostem sił i środków.",
    photoId: "hero_firefighters",
    basicInfo: [
      "Zgodnie z systemem FEMA NIMS/ICS na początku zdarzenia dowodzenie obejmuje oficer pierwszej jednostki (np. Captain z Engine 18), pracujący często w trybie mobilnym (Fast Attack Mode). Gdy na miejscu pojawia się więcej wozów lub Battalion Chief, następuje formalne przekazanie dowodzenia do stałego stanowiska (Fixed Command Post) w strefie zimnej (Cold Zone).",
      "Struktura dowodzenia przy średnich i dużych pożarach dzieli teren na odcinki poziome/geograficzne zwane Divisions (np. Division 1 = parter, Division 2 = 1. piętro, Division Charlie = tył budynku) oraz odcinki funkcjonalne zwane Groups (np. Ventilation Group, Search Group, Water Supply Group, RIT Group).",
      "Zasada jedności dowodzenia (Unity of Command) oznacza, że każdy strażak raportuje tylko do jednego przełożonego, a optymalna rozpiętość kierowania (Span of Control) to 3 do 7 podwładnych (idealnie 5)."
    ],
    purpose:
      "Utrzymanie pełnej kontroli nad przebiegiem akcji, bezpieczeństwem rot, rozdziałem zadań oraz koordynacją między wieloma jednostkami bez przeciążenia jednego dowódcy.",
    whenToUse: [
      "Każdy pożar budynku z udziałem co najmniej dwóch jednostek (silniejsza rozbudowa wraz z eskalacją do 2nd/3rd Alarm).",
      "Przekazanie dowodzenia po przybyciu Battalion Chief lub podczas tworzenia Unified Command (np. z policją i EMS)."
    ],
    equipment: [
      { name: "Tablica taktyczna / Command Board (ICS 201)", note: "Śledzenie przypisanych jednostek, stref i czasu pracy butli SCBA." },
      { name: "Kamizelka dowódcy (IC Vest / Helmet Identification)", note: "Widoczne oznaczenie dowódcy zdarzenia dla wszystkich służb." },
      { name: "Dwie radiostacje lub zestaw w pojeździe Battalion Chief", note: "Oddzielny nasłuch kanału taktycznego (Tac) i dyspozycyjnego (Dispatch)." },
      { name: "Karty ewidencji załóg (Passport / Accountability Tags)", note: "Weryfikacja, kto dokładnie znajduje się w strefie gorącej." }
    ],
    flowchart: {
      title: "Rozbudowa i przekazywanie dowodzenia (Transfer of Command)",
      nodes: [
        { id: "n1", label: "Pierwsza jednostka przejmuje Command (First-Due IC)", type: "start", detail: "Oficer określa nazwę incydentu, tryb działania i wydaje rozkazy pierwszej i drugiej jednostce." },
        { id: "n2", label: "Przyjazd Battalion Chief (BC) / wyższego oficera", type: "process", detail: "BC spotyka się twarzą w twarz (lub przez radio przy dynamicznej sytuacji) z aktualnym IC." },
        { id: "n3", label: "Czy przekazano pełny briefing (warunki, zadania, ryzyka, PAR)?", type: "decision", yesTo: "Ogłoś przez radio formalny Transfer of Command", noTo: "Uzupełnij brakujące informacje przed przejęciem", detail: "Przekazanie dowodzenia bez briefingu grozi dublowaniem lub pominięciem kluczowych zadań." },
        { id: "n4", label: "Rozbuduj strukturę: Divisions, Groups, Safety Officer, RIT", type: "process", detail: "Utrzymuj Span of Control na poziomie 3–7 zespołów." },
        { id: "n5", label: "Utrzymuj raporty postępu (Benchmarks) do opanowania pożaru", type: "end", detail: "Zgłaszaj do Dispatch: Primary Search Clear, Fire Under Control, Loss Stopped." }
      ]
    },
    steps: [
      {
        title: "Stanowisko dowodzenia (Command Post)",
        desc: "Ustaw pojazd dowódczy (Battalion Chief SUV) po stronie nawietrznej (Upwind), z dobrą widocznością na front budynku, ale poza strefą zawalenia i poza głównym korytarzem dla drabin."
      },
      {
        title: "Formalny briefing i Transfer of Command",
        desc: "Przekazując dowodzenie, podaj w kolejności: status pożaru i dymu, wykonane zadania (360°, zasilanie, poszukiwania), rozmieszczenie wszystkich jednostek, znane zagrożenia oraz otwarte prośby o wsparcie."
      },
      {
        title: "Podział zadań i kontrola radiowa",
        desc: "Wszystkie komunikaty idą przez przypisanych liderów Divisions/Groups do IC (łańcuch dowodzenia), aby uniknąć blokowania kanału taktycznego przez pojedynczych strażaków."
      }
    ],
    safety: {
      level: "info",
      title: "Bezpieczeństwo i rola Safety Officer",
      items: [
        "Na każdym pożarze wielojednostkowym IC powinien wyznaczyć Incident Safety Officer (ISO), który nie gasi ognia, lecz wyłącznie obserwuje konstrukcję, dym, PPE i zmęczenie ratowników.",
        "Safety Officer ma prawo natychmiast wstrzymać niebezpieczne działanie („Stop Action Authority”) w razie zagrożenia życia ratowników.",
        "Dowódca (IC) po przejęciu stałego stanowiska NIE wchodzi do budynku z wężem — traci wtedy obraz całej akcji."
      ]
    },
    rpExample: {
      title: "Przekazanie dowodzenia z Engine 18 do Battalion 2",
      dispatch: "Dispatch: „Battalion 2 on scene at 418 Grove Street.”",
      radio: [
        "Battalion 2: „Engine 18, brief me for Transfer of Command.”",
        "Engine 18: „Copy BC. 2-story residential with walk-out basement fire on Charlie. Engine 18 attacking basement from Charlie, Engine 12 interior backup on Division 1, Truck 18 on roof prep. Water supply established on Carson hydrant. Primary search in progress on Division 1. Propane negative.”",
        "Battalion 2: „Copy all. Dispatch, Battalion 2 is assuming Grove Command. Engine 18 is now Charlie Division Supervisor.”"
      ],
      narrative: [
        "Po krótkim, konkretnym meldunku dowodzenie przechodzi do pojazdu dowódczego Battalion 2 z tablicą taktyczną, a kapitan Engine 18 może skupić się już wyłącznie na prowadzeniu działań gaśniczych od strony tyłu budynku."
      ],
      rpNote: "Ten podział ról działa genialnie na większych akcjach RP (4+ graczy): każdy ma swój konkretny odcinek i nie ma wzajemnego wchodzenia sobie w kompetencje."
    },
    commonMistakes: [
      "Dwóch dowódców jednocześnie wydających sprzeczne rozkazy przez radio.",
      "Dowódca zdarzenia (IC) chwytający za prądownicę i znikający w dymie.",
      "Przekazywanie dowodzenia bez podania dokładnego rozmieszczenia rot w środku.",
      "Brak ogłoszenia przez radio, kto aktualnie sprawuje funkcję Command."
    ],
    relatedIds: ["cat07-przyjazd-pierwszej", "cat07-bezpieczenstwo-ratownikow", "cat07-dobor-zasobow"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat07-dobor-zasobow",
    categoryId: "cat-07",
    code: "7.8",
    title: "Dobór odpowiednich zasobów i typów pojazdów (Alarm Assignments)",
    shortTitle: "Dobór zasobów",
    badge: "Flota • NFPA 1710 • Taktyka",
    standardType: "hybrid",
    tags: ["zasoby", "first alarm", "second alarm", "engine", "truck", "ladder", "squad", "tanker", "porównanie budynków"],
    summary:
      "Skala i skład sił wysyłanych na pożar budynku zależą od rodzaju konstrukcji, wysokości, obciążenia ogniowego oraz dostępności sieci hydrantowej. Artykuł zawiera kompleksową tabelę porównującą różnice między 6 kluczowymi typami pożarów budynków.",
    photoId: "water_supply_pump",
    basicInfo: [
      "Zasada NFPA 1710 wskazuje minimalne obsady i czasy dojazdu dla skutecznego zwalczania pożaru (Effective Response Force — ERF): inna liczba wozów i strażaków jest wymagana dla małego domu jednorodzinnego (ok. 15–17 strażaków w realnych warunkach USA), a znacznie większa dla wieżowca (High-Rise, ponad 40 osób w pierwszym rzucie).",
      "W rozgrywce FiveM RP liczby pojazdów i załóg są naturalnie uproszczone (zwykle 2–5 pojazdów), jednak logiczny dobór typów wozów pozostaje kluczowy: Engine odpowiada za wodę i linie gaśnicze, Truck/Ladder za drabiny, wentylację i poszukiwania, Squad/Rescue za ratownictwo techniczne i wsparcie RIT, Ambulance/Rescue za EMS, Battalion Chief za dowodzenie, a Tanker/Water Tender dowozi wodę tam, gdzie brakuje hydrantów."
    ],
    purpose:
      "Właściwe dopasowanie rodzaju i liczby pojazdów do skali oraz typu budynku, bez wysyłania zbyt słabych sił (brak rezerwy RIT i wody) lub blokowania małych ulic nadmiarem wozów.",
    whenToUse: [
      "Podczas dysponowania jednostek (First Alarm) oraz po rozpoznaniu wstępnym, gdy dowódca decyduje o eskalacji (Working Fire / 2nd Alarm).",
      "Przy pożarach w rejonach bez hydrantów (Paleto Bay, obrzeża Blaine County), gdzie trzeba włączyć cysterny (Water Tender)."
    ],
    equipment: [
      { name: "Engine Company (np. Engine 18)", note: "Pompa, zbiornik wody, węże natarcia i zasilania — rdzeń gaszenia." },
      { name: "Truck / Ladder Company (np. Truck 18)", note: "Drabina mechaniczna, wentylacja, wyważanie drzwi (Forcible Entry), poszukiwania." },
      { name: "Rescue / Squad Company", note: "Narzędzia specjalistyczne, wsparcie ratownicze, często rola RIT." },
      { name: "Battalion Chief / Command Unit", note: "Dowodzenie strategiczne, koordynacja ICS i bezpieczeństwo." },
      { name: "Water Tender / Tanker (obszary wiejskie)", note: "Transport dużych ilości wody do basenów przenośnych (Drop Tank)." }
    ],
    flowchart: {
      title: "Dobór poziomu zasobów według typu obiektu",
      nodes: [
        { id: "n1", label: "Rozpoznaj typ budynku i dostępność hydrantów", type: "start" },
        { id: "n2", label: "Dobierz bazowy skład (Engine + Truck + EMS + BC)", type: "process" },
        { id: "n3", label: "Czy brak hydrantów w promieniu operacyjnym?", type: "decision", yesTo: "Dołącz Water Tender / Tanker Shuttle", noTo: "Zasilanie z sieci hydrantowej", detail: "Na obrzeżach San Andreas (np. Sandy Shores) cysterny są kluczowe." },
        { id: "n4", label: "Czy obiekt to High-Rise, Magazyn lub Przemysłowy?", type: "decision", yesTo: "Podnieś alarm o dodatkowe Engine, Air/Light i ew. HazMat", noTo: "Utrzymaj First Alarm + obserwuj rozwój", detail: "Większy budynek = dłuższy czas pracy butli SCBA i potrzeba rotacji (Rehab)." },
        { id: "n5", label: "Wprowadź wsparcie przez strefę Staging", type: "end", detail: "Unikaj zablokowania bezpośredniego otoczenia pożaru." }
      ]
    },
    steps: [
      {
        title: "Oceń zapotrzebowanie na ludzi (Workforce), nie tylko na wodę",
        desc: "W pożarach wieżowców i dużych magazynów ograniczeniem jest zmęczenie ratowników i czas pracy butli SCBA (ok. 20–30 minut). Dlatego na duży pożar zawsze wzywa się rezerwę (Relief Crews) oraz wóz Air/Light lub Rehab wcześniej, niż zabraknie powietrza."
      },
      {
        title: "Wykorzystaj strefę oczekiwania (Staging)",
        desc: "Dodatkowe jednostki nie wjeżdżają na ślepo pod płonący budynek — zatrzymują się jedną przecznicę dalej (Level 1 Staging) i meldują gotowość, czekając na konkretne zadanie od IC."
      },
      {
        title: "Dostosuj obsadę do realiów RP",
        desc: "Jeśli na serwerze dostępna jest ograniczona liczba strażaków, łącz role logicznie (np. 1 Engine + 1 Truck + 1 Ambulance + BC), jasno określając przez radio, kto zabezpiecza linię rezerwową RIT i zaopatrzenie wodne."
      }
    ],
    table: {
      caption: "Kompleksowe porównanie pożarów: dom, mieszkanie, wieżowiec, magazyn, garaż i obiekt przemysłowy",
      headers: ["Typ pożaru", "Charakterystyka taktyczna", "Rekomendowane siły USA (IRL)", "Uproszczenie FiveM RP", "Główne ryzyko / Uwaga"],
      rows: [
        ["Pożar domu (Single-Family)", "Szybki dostęp z ziemi, mały dystans węży, częste natarcie wewnętrzne (Offensive).", "3–4 Engine, 1–2 Truck, 1 Rescue/Medic, 1–2 BC (ERF ~15–17 osób).", "1–2 Engine, 1 Truck/Rescue, 1 EMS (min. 4 osoby do 2-In/2-Out).", "Pożar piwnicy (Walk-Out), lekkie kratownice dachu."],
        ["Pożar mieszkania (Apartment)", "Wiele mieszkań w pionie, zadymione korytarze, konieczna ochrona sąsiednich lokali.", "4 Engine, 2 Truck, 1 Squad, 2 Medic, 2 BC (Working Fire).", "2 Engine, 1 Truck, 1–2 EMS, BC.", "Zadymienie klatki schodowej i rozprzestrzenianie przez szachty."],
        ["Pożar wieżowca (High-Rise)", "Brak zasięgu drabin z zewnątrz, praca na klatkach, zasilanie przez Standpipe/FDC.", "6–10+ Engine, 3–4 Truck, Air/Light, Rehab, 3+ BC, liczne EMS.", "2–3 Engine, 1 Truck, 1 Squad (Air/RIT), 2 EMS, BC.", "Efekt kominowy, logistyka wnoszenia sprzętu, wymiana butli."],
        ["Pożar magazynu (Warehouse)", "Ogromna powierzchnia, wysokie składowanie, bardzo duże zapotrzebowanie na wodę (GPM).", "4–6+ Engine, 2–3 Truck, Tanker (gdy brak hydrantów), Air/Light, BC.", "2 Engine, 1 Truck (Ladder Pipe), 1 Tanker (opcja), EMS, BC.", "Brak widoczności, szybkie zawalenie dachu stalowego -> Defensive."],
        ["Pożar garażu (Garage / Workshop)", "Ciasna przestrzeń, paliwa, butle spawalnicze, ryzyko samochodów elektrycznych (EV).", "2–3 Engine, 1 Truck, 1 Squad/Rescue, 1 Medic, 1 BC.", "1–2 Engine, 1 Squad/Rescue, 1 EMS.", "Wybuchające opony/butle, pożar EV, konstrukcja podziemna."],
        ["Obiekt przemysłowy (Industrial)", "Ryzyko chemiczne (HazMat), prąd WN, maszyny, rurociągi i zbiorniki technologiczne.", "Duży alarm + HazMat Unit, Foam Tender (piana), Technical Rescue, BC.", "2 Engine, 1 HazMat/Squad, 1 Tanker/Foam, 1–2 EMS, BC.", "Toksyczny dym i chemikalia — priorytet rozpoznania i stref HazMat."]
      ]
    },
    safety: {
      level: "warning",
      title: "Ryzyko niedoszacowania zasobów",
      items: [
        "Wysłanie jednego wozu bez rezerwy i wejście całą załogą do płonącego budynku łamie zasadę OSHA 2-In/2-Out i pozostawia ratowników bez zabezpieczenia.",
        "Nie czekaj z wezwaniem wsparcia (2nd Alarm) do chwili, gdy pożar obejmie już sąsiedni budynek — dodatkowe wozy potrzebują czasu na dojazd."
      ]
    },
    rpExample: {
      title: "Podniesienie alarmu przy pożarze magazynu w Cypress Flats",
      dispatch: "Dispatch: „Engine 18 on scene at 1200 Signal Street — reported commercial warehouse fire.”",
      radio: [
        "Signal Command (E18): „Signal Command on scene large single-story commercial warehouse, heavy black smoke and flame showing through the roof. Setting up defensive mode — upgrade to Second Alarm! Requesting additional Engine companies for master streams, Truck 18 for aerial pipe, HazMat assessment, and Air/Light unit.”",
        "Dispatch: „Copy Signal Command, upgrading to Second Alarm for warehouse fire.”"
      ],
      narrative: [
        "Dowódca nie traci czasu na próbę ratowania ogromnej płonącej hali jedną linią węża. Od razu wzywa ciężkie wsparcie wodne i drabinę mechaniczną do podawania wody z góry."
      ],
      rpNote: "Nawet jeśli na serwerze macie mniej pojazdów, jasne rozróżnienie między reakcją na mały dom a duży magazyn lub wieżowiec sprawia, że każda akcja wygląda inaczej i ciekawiej."
    },
    commonMistakes: [
      "Wzywanie na pożar wieżowca takich samych sił jak do pożaru śmietnika lub małego garażu.",
      "Brak przydzielenia roli RIT / wsparcia na większym pożarze.",
      "Wjeżdżanie wszystkimi jednostkami w wąską uliczkę zamiast użycia Staging.",
      "Nieuwzględnianie braku hydrantów na terenach pozamiejskich (brak cysterny)."
    ],
    relatedIds: ["cat07-rozpoznanie-zagrozen", "cat07-zaopatrzenie-wodne", "cat07-dzialania-zewnetrzne"],
    sourceIds: ["nfpa_1710", "lafd", "lacofd", "usfa", "safd_rp"]
  },
  {
    id: "cat07-zaopatrzenie-wodne",
    categoryId: "cat-07",
    code: "7.9",
    title: "Zaopatrzenie wodne (Water Supply, Hydrants & Standpipe)",
    shortTitle: "Zaopatrzenie wodne",
    badge: "Hydraulika • NFPA 1901",
    standardType: "real",
    tags: ["woda", "hydrant", "ldh", "supply line", "standpipe", "fdc", "tanker", "shuttle", "pompa"],
    summary:
      "Zbiornik wozu gaśniczego Engine wystarcza zazwyczaj jedynie na pierwsze 2–4 minuty intensywnego gaszenia. Niezawodne zasilanie ciągłe (Hydrant, Relay Pumping, Water Tender Shuttle lub przyłącze FDC w wieżowcach) jest warunkiem bezpiecznego wejścia do budynku.",
    photoId: "fire_hydrant",
    basicInfo: [
      "Standardowy amerykański Engine przewozi 500–750 galonów wody (ok. 1900–2800 l). Przy jednej linii natarcia 1¾ cala (150–180 GPM / ~570–680 l/min) woda kończy się błyskawicznie — dlatego priorytetem drugiej jednostki lub pierwszego kierowcy jest zasilenie wozu z hydrantu za pomocą węża dużej średnicy LDH (Large Diameter Hose, 4 lub 5 cali).",
      "W taktyce USA stosuje się dwie klasyczne techniki: Forward Lay (pierwszy Engine jedzie od hydrantu do pożaru, rozwijając za sobą wąż LDH) oraz Reverse Lay (rozwijanie od pożaru do hydrantu).",
      "W wieżowcach i dużych obiektach wyposażonych w suchy lub mokry pion (Standpipe System) wozy łączą się z przyłączem zewnętrznym FDC (Fire Department Connection) dwoma liniami wężowymi i podają zwiększone ciśnienie, aby załoga na wysokim piętrze miała odpowiedni przepływ z szafki hydrantowej."
    ],
    purpose:
      "Zapewnienie nieprzerwanej dostawy wody o odpowiednim wydatku i ciśnieniu przez cały czas trwania natarcia lub obrony.",
    whenToUse: [
      "Każdy pożar budynku większy niż drobny incydent ugaszony gaśnicą lub szybkim natarciem (Booster Line).",
      "Pożary magazynów, przemysłowe i wielopiętrowe wymagające działek wodnych (Master Streams — 500–1000+ GPM).",
      "Zdarzenia pozamiejskie (Sandy Shores, Grapeseed, Mount Chiliad) bez hydrantów — system wahadła cystern (Tanker Shuttle)."
    ],
    equipment: [
      { name: "Wąż zasilający LDH (4\" lub 5\") i klucz hydrantowy", note: "Podstawowe połączenie hydrant–autopompa." },
      { name: "Zawór kulowy / Hydrant Gate Valve", note: "Umożliwia szybkie otwarcie lub zamknięcie dopływu bez zatrzymywania pompy." },
      { name: "Pakiety klatkowe (High-Rise Pack / Standpipe Kit)", note: "Wąż 2½\" lub 1¾\" z manometrem i kluczem do przyłącza na piętrze." },
      { name: "Przenośny zbiornik wodny (Dump / Portable Tank)", note: "Podstawa systemu wahadłowego cystern poza siecią hydrantową." }
    ],
    flowchart: {
      title: "Schemat budowy zaopatrzenia wodnego",
      nodes: [
        { id: "n1", label: "Rozpoczęcie podawania wody ze zbiornika wozu (Tank Water)", type: "start", detail: "Daje czas na szybkie natarcie wstępne, lecz wymaga natychmiastowego wsparcia." },
        { id: "n2", label: "Czy w pobliżu znajduje się sprawny hydrant?", type: "decision", yesTo: "Zbuduj zasilanie LDH (Forward lub Reverse Lay)", noTo: "Uruchom Water Tender Shuttle (wahadło cystern)", detail: "Sprawdź ciśnienie i kolor czapki hydrantu (w USA koduje wydajność)." },
        { id: "n3", label: "Czy obiekt ma system Standpipe / FDC (np. wieżowiec, duży magazyn)?", type: "decision", yesTo: "Podepnij Engine pod FDC (zasilanie pionów i tryskaczy)", noTo: "Zasilaj bezpośrednio rozdzielacz / linie gaśnicze", detail: "Praca w wieżowcu bez podpięcia FDC grozi spadkiem ciśnienia na wyższych piętrach." },
        { id: "n4", label: "Przełącz pompę ze zbiornika na zasilanie zewnętrzne", type: "process", detail: "Operator pompy (Engineer) zgłasza przez radio: „Established continuous water supply”." },
        { id: "n5", label: "Monitoruj ciśnienie, poziom wody i stan węży", type: "end", detail: "W razie spadku przepływu natychmiast ostrzeż roty wewnętrzne!" }
      ]
    },
    steps: [
      {
        title: "Lokalizacja i przepłukanie hydrantu",
        desc: "Otwórz hydrant na chwilę przed podpięciem węża (Flush Hydrant), aby usunąć rdzę, kamienie i sprawdzić, czy zawór działa. Zawsze usuwaj ewentualne auta parkujące na hydrancie (z pomocą policji)."
      },
      {
        title: "Bezpieczne ułożenie linii LDH",
        desc: "Układaj wąż zasilający przy krawężniku, z dala od osi drogi, bez ostrych załamań (Kinks). Po nabiciu wodą wąż jest bardzo ciężki i nie da się go łatwo przesuwać."
      },
      {
        title: "Komunikacja Engineer ↔ Dowódca",
        desc: "Operator pompy potwierdza stabilne zasilanie hasłem „Water Supply Established” oraz ostrzega natychmiast, gdy poziom zbiornika spada poniżej połowy (Half Tank) lub jednej czwartej (Quarter Tank) przy pracy bez hydrantu."
      }
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia przy braku lub utracie wody",
      items: [
        "Wprowadzenie roty do rozwiniętego pożaru wnętrza bez potwierdzonego ciągłego zasilania jest jedną z głównych przyczyn tragedii (odwrót bez wody w momencie flashover).",
        "Nagłe otwieranie lub zamykanie zaworu głównego powoduje uderzenie hydrauliczne (Water Hammer), mogące rozerwać wąż lub uszkodzić pompę.",
        "Uważaj na pętle i przejeżdżające samochody po nieoznakowanym wężu LDH."
      ]
    },
    rpExample: {
      title: "Zabezpieczenie hydrantu i zasilanie FDC w wieżowcu",
      dispatch: "Dispatch: „Engine 12 arriving on scene, requesting assignment.”",
      radio: [
        "Command: „Engine 12, pick up the hydrant at Carson and Grove, lay 5-inch supply line to Engine 18, then assist pumping the FDC at the front corner.”",
        "Engine 12 Engineer: „Copy Command, picking up hydrant at Carson, establishing water supply to Engine 18 now.”",
        "Engine 12 Engineer: „Command, water supply established — 150 PSI to the FDC.”"
      ],
      narrative: [
        "Kierowca Engine 12 podpina wąż LDH pod hydrant na skrzyżowaniu, przepuszcza pierwsze ciśnienie do wozu Engine 18, a następnie podaje drugą nitkę wprost do przyłącza FDC, zasilając piony w budynku."
      ],
      rpNote: "Nawet krótkie odegranie zapięcia klucza i zameldowania „Water supply established” w FiveM RP natychmiast nadaje akcji profesjonalny rytm."
    },
    commonMistakes: [
      "Rozpoczęcie agresywnego natarcia wewnętrznego bez planu na zasilanie z hydrantu.",
      "Zapominanie o zasileniu przyłącza FDC w wieżowcach i obiektach z tryskaczami.",
      "Zostawienie węża na środku skrzyżowania bez osłony ze strony policji.",
      "Brak powiadomienia dowódcy o spadającym poziomie wody w zbiorniku."
    ],
    relatedIds: ["cat07-dzialania-zewnetrzne", "cat07-dzialania-wewnetrzne", "cat07-dobor-zasobow"],
    sourceIds: ["nfpa_1901", "nfpa_1710", "usfa", "safd_rp"]
  },
  {
    id: "cat07-dzialania-zewnetrzne",
    categoryId: "cat-07",
    code: "7.10",
    title: "Organizacja działań zewnętrznych (Defensive Strategy)",
    shortTitle: "Działania zewnętrzne",
    badge: "Taktyka obronna • Defensive",
    standardType: "real",
    tags: ["defensive", "zewnętrzne", "master stream", "deck gun", "ladder pipe", "exposures", "surround and drown", "magazine"],
    summary:
      "Działania zewnętrzne (obronne / Defensive Mode) polegają na gaszeniu pożaru wyłącznie z zewnątrz, z bezpiecznej odległości poza strefą zawalenia. Stosuje się je, gdy pożar jest zbyt rozwinięty, konstrukcja grozi zawaleniem albo nie ma przesłanek do ratowania życia w środku.",
    photoId: "warehouse_fire",
    basicInfo: [
      "W amerykańskiej taktyce istnieje fundamentalna zasada: „Risk a lot to save a lot (savable lives), risk a little to save a little (savable property), risk nothing to save what is already lost”. Gdy cały obiekt jest objęty ogniem lub nie ma realnej szansy przeżycia w środku, dowódca przechodzi na tryb Defensive.",
      "Główne narzędzia taktyki obronnej to prądy dużej wydajności (Master Streams): działko dachowe na wozie (Deck Gun), przenośne działko wodne (Portable Monitor / Blitzfire) oraz działko z drabiny mechanicznej (Aerial Ladder Pipe).",
      "Podstawowym celem nie jest już uratowanie spalonej bryły budynku, lecz ochrona sąsiednich zagrożonych obiektów (Exposure Protection — np. przyległego domu lub sąsiedniej hali magazynowej) i ograniczenie pożaru w granicach jednego obiektu."
    ],
    purpose:
      "Zatrzymanie rozprzestrzeniania pożaru i ochrona sąsiednich budynków przy maksymalnym bezpieczeństwie strażaków poza strefą zawalenia.",
    whenToUse: [
      "W pełni rozwinięte pożary magazynów, fabryk, opuszczonych budynków (Vacant Structures) oraz dachów w zaawansowanym stadium.",
      "Gdy istnieje bezpośrednie ryzyko zawalenia konstrukcji (wygięta stal, płonące kratownice dachowe, długi czas trwania pożaru).",
      "W przypadku niewystarczającej liczby ludzi/wody do bezpiecznego natarcia wewnętrznego lub po nagłym wycofaniu rot (Emergency Evacuation)."
    ],
    equipment: [
      { name: "Działko dachowe (Deck Gun) / Przenośny Monitor (Blitzfire)", note: "Wysoka wydajność 500–1200 GPM na duży dystans." },
      { name: "Drabina mechaniczna z działkiem (Ladder Pipe)", note: "Podawanie wody z góry prosto przez otwarty dach lub górne kondygnacje." },
      { name: "Linie 2½\" (Exposure Lines)", note: "Chłodzenie ścian i dachów sąsiednich budynków narażonych na promieniowanie cieplne." },
      { name: "Węże zasilające LDH i dodatkowe Engine/Tanker", note: "Działka obronne błyskawicznie pochłaniają ogromne ilości wody." }
    ],
    flowchart: {
      title: "Przebieg operacji obronnej (Defensive Operations)",
      nodes: [
        { id: "n1", label: "Decyzja dowódcy: „Defensive Mode — No Interior Operations”", type: "start", detail: "Wyraźnie ogłoś przez radio i upewnij się, że NIKT nie jest w środku (PAR!)." },
        { id: "n2", label: "Wycofaj personel poza strefę zawalenia (Collapse Zone)", type: "warning", detail: "Minimalna odległość = 1,5× wysokości ściany zagrożonego budynku." },
        { id: "n3", label: "Ustaw kurtyny i linie ochrony sąsiednich obiektów (Exposures)", type: "process", detail: "Najpierw chroń nieobjęte ogniem budynki po stronie zawietrznej (Downwind)." },
        { id: "n4", label: "Czy zaopatrzenie wodne utrzymuje ciśnienie dla Master Streams?", type: "decision", yesTo: "Uruchom działka Deck Gun / Ladder Pipe", noTo: "Wezwij dodatkowe Tankery / Engine i ogranicz liczbę linii", detail: "Ograniczona woda powinna iść w pierwszej kolejności na obronę sąsiadów." },
        { id: "n5", label: "Stopniowo stłum ogień (Surround & Drown) i przejdź do dogaszania", type: "end", detail: "Dopiero po pełnym ustabilizowaniu konstrukcji można zbliżyć się z liniami ręcznymi." }
      ]
    },
    steps: [
      {
        title: "Ogłoszenie trybu Defensive i potwierdzenie PAR",
        desc: "Dowódca musi kategorycznie zabronić wejścia do środka i potwierdzić meldunkiem PAR (Personnel Accountability Report), że wszyscy strażacy są na zewnątrz."
      },
      {
        title: "Ochrona sąsiednich obiektów (Exposures)",
        desc: "Ustaw linie 2½\" lub działka wodne pomiędzy płonącym obiektem a sąsiednimi ścianami, lasem lub zaparkowanymi pojazdami — sprawdzaj kamerą TIC okna i okapy sąsiadów."
      },
      {
        title: "Prądy dużej wydajności (Master Streams)",
        desc: "Podawaj zwarte prądy wody z bezpiecznego dystansu, szczególnie w głębokie strefy ognia. W przypadku zawalających się ścian nie ustawiaj wozów ani przenośnych działek w linii zawalenia (stawiaj je od narożników!)."
      }
    ],
    safety: {
      level: "danger",
      title: "Bezwzględny zakaz mieszania trybów bez kontroli",
      items: [
        "NIGDY nie podawaj działka wodnego (Master Stream) prosto w budynek, w którym wciąż mogą znajdować się strażacy! Potężny strumień może przewrócić ratownika, wywołać lawinę pary wodnej lub zawalić strop.",
        "Nie ustawiaj strażaków bezpośrednio przed ścianami szczytowymi magazynów (Unreinforced Masonry) podczas obrony.",
        "Przy pożarze obiektów przemysłowych i magazynów sprawdzaj, dokąd spływa skażona woda gaśnicza (cieki wodne, kanalizacja)."
      ]
    },
    rpExample: {
      title: "Ochrona sąsiedniego domu podczas pożaru garażu/magazynu",
      dispatch: "Dispatch: „All units on Tac 2, stand by for priority announcement from Signal Command.”",
      radio: [
        "Signal Command: „All units, Signal Street Warehouse is transitioning to DEFENSIVE operations ONLY. Nobody enters the structure. Confirm all crews out of the building and outside the collapse zone. Truck 18, set up aerial ladder pipe from the Alpha-Bravo corner. Engine 12, deploy 2½-inch exposure line protecting Bravo building.”",
        "Engine 18: „Engine 18 clear of the building, all 4 accounted for.”"
      ],
      narrative: [
        "Gdy stalowy dach magazynu zaczyna się uginać, dowódca nie ryzykuje życia załogi dla pustej hali. Zamiast tego woda z drabiny mechanicznej i dwóch linii bocznych skutecznie chroni sąsiednią hurtownię oddaloną o zaledwie 8 metrów."
      ],
      rpNote: "Tryb Defensive w FiveM RP bywa równie widowiskowy jak wejście do środka — pozwala pięknie wykorzystać działko na dachu Truck/Engine i zgrać zaopatrzenie wodne."
    },
    commonMistakes: [
      "Uruchomienie działka wodnego podczas gdy inna rota wciąż znajduje się w budynku.",
      "Zbyt bliskie parkowanie wozu i rozstawianie działka wewnątrz strefy zawalenia.",
      "Skupienie całej wody na zawalonej ruinie zamiast na ochronie niepłonących sąsiednich domów.",
      "Brak ogłoszenia zmiany strategii (Offensive → Defensive) przez radio."
    ],
    relatedIds: ["cat07-zagrozenia-konstrukcyjne", "cat07-zaopatrzenie-wodne", "cat07-bezpieczenstwo-ratownikow"],
    sourceIds: ["usfa", "niosh_fire", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat07-dzialania-wewnetrzne",
    categoryId: "cat-07",
    code: "7.11",
    title: "Działania wewnętrzne (Offensive / Interior Attack — 2-In/2-Out)",
    shortTitle: "Działania wewnętrzne",
    badge: "Natarcie • OSHA 2-In/2-Out",
    standardType: "real",
    trainingRequired:
      "Wymagane ukończone szkolenie podstawowe z zakresu gaszenia pożarów wewnętrznych (NFPA 1001 Fire Fighter I / Live Fire Training), aktualna certyfikacja pracy w SCBA oraz bezwzględne przestrzeganie zasady OSHA 29 CFR 1910.134 (2-In/2-Out).",
    tags: ["offensive", "interior", "wewnętrzne", "2-in/2-out", "osha", "scba", "attack line", "transitional", "gaszenie"],
    summary:
      "Działania wewnętrzne (Offensive Mode) to bezpośrednie wejście roty gaśniczej w pełnym PPE i SCBA do wnętrza płonącego budynku w celu ugaszenia ognia u źródła i ratowania życia. W USA podlegają one ścisłym wymogom bezpieczeństwa OSHA 2-In/2-Out.",
    photoId: "fire_nozzle",
    basicInfo: [
      "Zgodnie z federalną regulacją OSHA 29 CFR 1910.134(g)(4) podczas pożaru w atmosferze IDLH (Immediately Dangerous to Life or Health) w budynku muszą przebywać co najmniej 2 strażaków utrzymujących stały kontakt wzrokowy lub głosowy („2-In”), podczas gdy na zewnątrz czeka minimum 2 przeszkolonych i wyposażonych strażaków w gotowości ratunkowej („2-Out”).",
      "Jedynym wyjątkiem od zasady czekania na „2-Out” przed wejściem jest potwierdzona sytuacja bezpośredniego ratowania ludzkiego życia (Known Savable Life — np. słychać krzyk dziecka w pokoju), lecz dowódca musi niezwłocznie wezwać kolejne siły.",
      "Nowoczesna taktyka (np. badania NIST/UL FSRI) promuje również Transitional Attack (natarcie przejściowe): krótkie, 15–30-sekundowe zbicie największych płomieni z zewnątrz przez okno lub drzwi przed wejściem roty, co drastycznie obniża temperaturę i ryzyko flashover (nie zastępuje wejścia — ułatwia je!)."
    ],
    purpose:
      "Szybkie opanowanie ogniska pożaru od wewnątrz, stworzenie bezpiecznych warunków do poszukiwania poszkodowanych oraz zatrzymanie strat materialnych.",
    whenToUse: [
      "Pożary domów jednorodzinnych, mieszkań, małych obiektów usługowych oraz wydzielonych pomieszczeń w większych budynkach, gdy konstrukcja jest stabilna.",
      "Sytuacje, w których potwierdzono możliwość uratowania osób wewnątrz, a załoga dysponuje pełnym sprzętem SCBA, wodą i wsparciem 2-In/2-Out."
    ],
    equipment: [
      { name: "Pełne PPE (NFPA 1971) + SCBA + aktywowany alarm PASS", note: "Całkowite zapięcie kaptura, rękawic i kołnierza — zero odsłoniętej skóry." },
      { name: "Linia natarcia 1¾\" (Attack Line) + prądownica", note: "Przepływ 150–180 GPM; napełniona i odpowietrzona przed wejściem!" },
      { name: "Kamera termowizyjna (TIC) i narzędzie Halligan", note: "Nawigacja w zerowej widoczności oraz szybkie otwieranie drzwi." },
      { name: "Radiostacja taktyczna (dla każdego członka lub dowódcy roty)", note: "Utrzymywanie łączności i meldunków CAN." },
      { name: "Zapasowa linia gaśnicza i zespół 2-Out / RIT", note: "Gotowy na zewnątrz przed wejściem roty natarcia." }
    ],
    flowchart: {
      title: "Procedura wejścia wewnętrznego (OSHA 2-In/2-Out)",
      nodes: [
        { id: "n1", label: "Zakończony Size-Up 360° i ciągłe zasilanie wodne", type: "start" },
        { id: "n2", label: "Czy na miejscu są 2 strażacy na zewnątrz (2-Out / RIT)?", type: "decision", yesTo: "Kontynuuj — wejście zgodne z OSHA", noTo: "Sprawdź wyjątek ratowania życia (Known Rescue)!", detail: "Brak 2-Out bez zagrożenia życia = czekaj na drugą jednostkę lub wykonaj Transitional Attack z zewnątrz." },
        { id: "n3", label: "Sprawdź drzwi (Door Control), napełnij wąż, wejdź nisko", type: "process", detail: "Przed wejściem przetestuj prądownicę (Bleed the Line) i użyj techniki chłodzenia gazów (Gas Cooling)." },
        { id: "n4", label: "Dotrzyj do ogniska pożaru, zwalcz ogień i zamelduj CAN", type: "process", detail: "CAN = Conditions (warunki), Actions (działania), Needs (potrzeby)." },
        { id: "n5", label: "Czy rośnie temperatura/ciśnienie lub spada powietrze w butli?", type: "decision", yesTo: "Natychmiastowy odwrót lub ogłoszenie MAYDAY!", noTo: "Kontynuuj dogaszanie ukrytych ognisk", detail: "Zostaw zapas powietrza na bezpieczne wyjście (nie czekaj na pustą butlę!)." },
        { id: "n6", label: "Opanowanie ognia i przekazanie do kontroli / wentylacji", type: "end", detail: "Meldunek: „Fire Knocked Down”." }
      ]
    },
    steps: [
      {
        title: "Przygotowanie przy progu (Entry Point)",
        desc: "Sprawdź temperaturę drzwi grzbietem dłoni w rękawicy lub kamerą TIC, skontroluj przepływ prądownicy i włącz butle SCBA. Zamykaj drzwi za sobą lub wyznacz osobę do kontroli drzwi (Door Control), aby nie doprowadzać tlenu do ognia."
      },
      {
        title: "Poruszanie się w dymie i chłodzenie strefy podsufitowej",
        desc: "Wchodź w niskiej pozycji (Low Position), używając węża jako linii prowadzącej (Guide Line). Jeśli gazy pożarowe są gorące, stosuj krótkie impulsy prądem rozproszonym w górę (Penciling / Gas Cooling), aby uniknąć flashoveru."
      },
      {
        title: "Bezpośrednie zwalczanie źródła ognia i meldunek CAN",
        desc: "Zbij płomienie u podstawy materiału palnego (Straight/Narrow Fog Stream), sprawdź ściany i sufit kamerą TIC pod kątem rozprzestrzeniania ognia w pustkach, a następnie przekaż dowódcy krótki meldunek CAN."
      },
      {
        title: "Zarządzanie powietrzem (Air Management)",
        desc: "Kontroluj manometr SCBA co kilka minut. Kiedy uruchamia się alarm niskiego ciśnienia (Vibralert / Low-Air Alarm, ok. 25–33% butli zależnie od normy NFPA), cała rota MUSI być już w drodze na zewnątrz lub w strefie czystego powietrza."
      }
    ],
    safety: {
      level: "danger",
      title: "Żelazne zasady bezpieczeństwa w środku (Interior Survival)",
      items: [
        "Rota NIGDY się nie rozdziela (Crew Integrity) — strażak bez partnera traci ochronę.",
        "Nie stój w świetle drzwi ani nie otwieraj okien tuż przed natarciem bez uzgodnienia z dowódcą (nagły dopływ powietrza może wywołać Flashover / Flow Path!).",
        "W przypadku zgubienia się, odcięcia lub uwięzienia natychmiast aktywuj ręczny przycisk PASS i nadaj przez radio MAYDAY (z formułą LUNAR)."
      ]
    },
    rpExample: {
      title: "Wejście do mieszkania z zachowaniem 2-In/2-Out",
      dispatch: "Dispatch: „Grove Command, Engine 12 arriving on scene for backup.”",
      radio: [
        "Grove Command: „Engine 18 Attack, 2-Out is now in place with Engine 12. You are cleared for interior attack via Side Alpha front door. Report CAN once inside.”",
        "Engine 18 Attack: „Copy, going on air. Testing line, forcing front door now. Maintaining door control.”",
        "Engine 18 Attack (po 2 min): „Command, CAN report from Division 1: heavy smoke, moderate heat in living room, fire confined to sofa and kitchen cabinets. Knocking down flames now. Need vertical or horizontal ventilation once we call knocked down.”"
      ],
      narrative: [
        "Dwaj strażacy z Engine 18 wchodzą nisko w korytarz dopiero wtedy, gdy Engine 12 ustawia się przy drzwiach jako gotowy zespół 2-Out z własną linią. Krótkie impulsy wody chłodzą sufit, a główny prąd szybko tłumi płonącą kanapę."
      ],
      rpNote: "Na serwerze RP wystarczy odegrać na radiu lub `/me` czekanie na 2-Out (chyba że ratujecie gracza w środku!), kontrolę drzwi i krótki raport CAN — daje to niesamowity klimat prawdziwej amerykańskiej straży."
    },
    commonMistakes: [
      "Wejście pojedynczego strażaka (Freelancing) do płonącego budynku bez partnera.",
      "Wejście na sucho — bez odpowietrzenia i napełnienia węża przed przekroczeniem progu.",
      "Wchodzenie na stojąco prosto w najgorętszą warstwę dymu.",
      "Otwarcie na oścież drzwi/okien i spowodowanie gwałtownego rozwoju ognia w stronę roty.",
      "Ignorowanie alarmu niskiego powietrza w butli SCBA."
    ],
    relatedIds: ["cat07-poszukiwanie-poszkodowanych", "cat07-wentylacja-pozarowa", "cat07-bezpieczenstwo-ratownikow"],
    sourceIds: ["osha_fire", "nfpa_1001", "nfpa_1971", "nfpa_1500", "usfa", "safd_rp"]
  },
  {
    id: "cat07-poszukiwanie-poszkodowanych",
    categoryId: "cat-07",
    code: "7.12",
    title: "Poszukiwanie poszkodowanych (Primary & Secondary Search)",
    shortTitle: "Poszukiwanie osób",
    badge: "Ratowanie życia • Search & Rescue",
    standardType: "real",
    tags: ["search", "poszukiwanie", "primary search", "secondary search", "all clear", "poszkodowani", "ves", "ratunek"],
    summary:
      "Poszukiwanie w budynku dzieli się na dwa etapy: szybki, ukierunkowany Primary Search (podczas aktywnego pożaru w celu ratowania żywych osób) oraz dokładny Secondary Search (po opanowaniu ognia i oddymieniu, aby mieć 100% pewności, że nikt nie pozostał w środku).",
    photoId: "fire_smoke_column",
    basicInfo: [
      "Primary Search to szybkie sprawdzenie najbardziej prawdopodobnych miejsc pobytu ludzi (sypialnie, łóżka, podłoga pod oknami, łazienki, okolice drzwi wejściowych i szafy, w których często chowają się dzieci). Gdy rota zakończy przeszukanie piętra, melduje „Primary Search All Clear”.",
      "Secondary Search wykonuje się zazwyczaj inną rotą (świeży zespół, aby uniknąć tzw. ślepoty rutynowej!) dopiero po ugaszeniu głównego ognia i przewentylowaniu budynku. Sprawdza się wtedy każdy kąt, strych, piwnicę, przestrzenie pod łóżkami i za meblami.",
      "Wszystkie przeszukania odbywają się w zespołach minimum 2-osobowych, z kamerą termowizyjną (TIC), narzędziem ręcznym oraz systemem orientacji (Right-Hand lub Left-Hand Search przy ścianie albo użycie linki ratowniczej Search Rope w dużych halach)."
    ],
    purpose:
      "Maksymalnie szybkie odnalezienie i ewakuacja nieprzytomnych lub uwięzionych osób oraz formalne potwierdzenie, że budynek jest pusty.",
    whenToUse: [
      "Każdy pożar budynku zamieszkanego lub publicznego — nawet jeśli sąsiedzi twierdzą, że „chyba nikogo nie ma w domu” (dopóki nie sprawdzono środka, zakładamy obecność ludzi!).",
      "Sytuacje zgłoszenia zaginionego mieszkańca, dziecka lub pracownika (najwyższy priorytet — rozważenie techniki VES: Vent-Enter-Isolate-Search z okna sypialni po odpowiednim przeszkoleniu)."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Umożliwia szybkie skanowanie łóżek, podłogi i zakamarków w gęstym dymie." },
      { name: "Narzędzie ręczne (Halligan / siekiera strażacka)", note: "Zwiększa zasięg przeszukiwania w bok (Sweeping) oraz pozwala wyważyć zamknięte drzwi." },
      { name: "Linka poszukiwawcza (Search Rope)", note: "Niezbędna w magazynach, garażach podziemnych i dużych halach." },
      { name: "Pełne PPE + SCBA + radiostacja", note: "Stała gotowość do zgłoszenia odnalezienia poszkodowanego." }
    ],
    flowchart: {
      title: "Schemat Primary i Secondary Search",
      nodes: [
        { id: "n1", label: "Wejście zespołu Search (min. 2 osoby) pod osłoną / przy ścianie", type: "start", detail: "Wyznacz kierunek przeszukiwania: Left-Hand lub Right-Hand (np. trzymaj zawsze lewą rękę na ścianie)." },
        { id: "n2", label: "Przeszukuj systematycznie: podłoga, łóżka, szafy, łazienki", type: "process", detail: "Zamykaj drzwi od pomieszczeń już sprawdzonych (ochrona przed dymem i jasny sygnał „sprawdzone”)." },
        { id: "n3", label: "Czy znaleziono poszkodowanego?", type: "decision", yesTo: "Natychmiast zamelduj „Victim Found” i ewakuuj", noTo: "Kontynuuj do zakończenia piętra", detail: "Upewnij się, że nie pominiesz pomieszczenia zamkniętego na klucz." },
        { id: "n4", label: "Zamelduj: „Primary Search All Clear — [Division]”", type: "process", detail: "Podaj dokładnie, którego piętra dotyczy meldunek (np. Division 1, nie „cały dom” jeśli nie sprawdzono piwnicy!)." },
        { id: "n5", label: "Po opanowaniu ognia wykonaj Secondary Search inną rotą", type: "end", detail: "Dopiero wtedy ogłasza się „Secondary Search All Clear”." }
      ]
    },
    steps: [
      {
        title: "Wybór kierunku i orientacja",
        desc: "Ustal z partnerem stałą regułę (Left-Hand = trzymanie lewej ręki na ścianie lub Right-Hand). Jedna osoba nawiguje przy ścianie i kontroluje TIC, druga penetruje środek pokoju z użyciem narzędzia."
      },
      {
        title: "Sprawdzanie miejsc typowych dla ofiar",
        desc: "Nieprzytomne osoby najczęściej leżą blisko drzwi wyjściowych lub okien. Dzieci często chowają się pod łóżkami, w szafach lub w wannach. Zawsze sprawdzaj ręką (Sweep) całą przestrzeń pod kołdrą i materacem — TIC może nie przebić grubych tkanin!"
      },
      {
        title: "Wydobycie poszkodowanego i przekazanie do EMS",
        desc: "Po znalezieniu osoby nadaj przez radio dokładną lokalizację (np. „Victim found, Division 2, rear bedroom”), przeciągnij ją nisko po podłodze (Webbing / Blanket Drag / Two-Person Carry) do najbliższego wyjścia i natychmiast przekaż zespołowi EMS."
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo zespołów poszukiwawczych",
      items: [
        "W miarę możliwości prowadź przeszukanie pod osłoną linii gaśniczej (Attack Line), szczególnie w drodze między pokojami a ogniskiem pożaru.",
        "Nie polegaj wyłącznie na kamerze TIC — gorące przedmioty lub mokre ubranie potrafią maskować sylwetkę człowieka.",
        "Zawsze zamykaj drzwi do niezapalonego pokoju, jeśli prowadzisz działania blisko okna — ograniczysz rozwój pożaru."
      ]
    },
    rpExample: {
      title: "Odnalezienie nieprzytomnego lokatora na piętrze",
      dispatch: "Dispatch: „Grove Command, caller confirms her elderly father sleeps in the front bedroom on floor 2.”",
      radio: [
        "Truck 18 Search: „Command, Truck 18 Search — we have a victim found! Unresponsive adult male near the window in Division 2 front bedroom. Bringing him down the interior stairs now, request EMS at Alpha door.”",
        "Rescue 18: „Copy, EMS team standing by with stretcher and O2 at Side Alpha.”",
        "Truck 18 Search (po wyjściu): „Victim transferred to Rescue 18. Returning inside to complete Primary Search on Division 2.”"
      ],
      narrative: [
        "Zespół Truck 18 w pełnym zadymieniu idzie prawą ręką wzdłuż ściany, natrafiając kamerą termowizyjną i dotykiem na nieprzytomnego mężczyznę tuż pod parapetem. Szybko przenoszą go w dół po klatce prosto na ręce ratowników medycznych."
      ],
      rpNote: "W FiveM RP precyzyjne podawanie miejsca znalezienia NPC/gracza i przekazywanie go EMS (EMT/Paramedic) daje fantastyczną współpracę na scenie."
    },
    commonMistakes: [
      "Meldowanie „All Clear” dla całego budynku bez sprawdzenia strychu, piwnicy lub łazienek.",
      "Poleganie wyłącznie na kamerze TIC bez fizycznego sprawdzenia łóżek i szaf.",
      "Rozdzielenie się partnerów w gęstym dymie („sprawdź sam tamten pokój”).",
      "Pozostawianie otwartych drzwi za sobą i tworzenie ciągu powietrznego napędzającego ogień."
    ],
    relatedIds: ["cat07-ewakuacja", "cat07-dzialania-wewnetrzne", "cat07-bezpieczenstwo-ratownikow"],
    sourceIds: ["usfa", "nfpa_1001", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat07-wentylacja-pozarowa",
    categoryId: "cat-07",
    code: "7.13",
    title: "Wentylacja pożarowa (Horizontal, Vertical & PPV)",
    shortTitle: "Wentylacja pożarowa",
    badge: "Taktyka • Ventilation Control",
    standardType: "real",
    tags: ["wentylacja", "ventilation", "horizontal", "vertical", "ppv", "wentylator", "dach", "flow path", "koordynacja"],
    summary:
      "Wentylacja pożarowa usuwa gorące gazy, dym i parę wodną, poprawiając widoczność i warunki dla uwięzionych osób. Najważniejsza zasada nowoczesnego strażactwa brzmi: wentylacja musi być ściśle skoordynowana z podawaniem wody!",
    photoId: "fire_ventilation_roof",
    basicInfo: [
      "Wyróżnia się trzy główne rodzaje wentylacji: pozioma (Horizontal — otwieranie okien i drzwi zgodnie z wiatrem), pionowa (Vertical — wykonanie otworu w najwyższym punkcie dachu lub otwarcie świetlika nad ogniskiem pożaru) oraz mechaniczna nadciśnieniowa (PPV — Positive Pressure Ventilation za pomocą wentylatora dużej mocy ustawionego przed wejściem).",
      "Badania UL FSRI / NIST jednoznacznie wykazały, że niekontrolowane wybicie okien lub dziury w dachu PRZED gotowością roty z wodą dostarcza tlen do niedotlenionego pożaru (Ventilation-Limited Fire) i może błyskawicznie wywołać Flashover lub gwałtowne przemieszczenie płomieni (Flow Path) prosto na ratowników.",
      "Wentylacja pionowa na dachu jest zadaniem wysokiego ryzyka (zwykle realizowanym przez wyszkoloną załogę Truck/Ladder) — nigdy nie wykonuje się jej na kruchych dachach o lekkiej konstrukcji objętej już ogniem."
    ],
    purpose:
      "Bezpieczne odprowadzenie ciepła i toksycznego dymu z budynku, ułatwienie poszukiwań oraz szybsze ugaszenie pożaru poprzez kontrolę przepływu powietrza.",
    whenToUse: [
      "Wyłącznie na wyraźny rozkaz dowódcy (IC) i w koordynacji z rotą wewnętrzną posiadającą wodę na ognisku pożaru.",
      "Po opanowaniu głównego ognia (Knockdown) do szybkiego oddymienia pomieszczeń przed Secondary Search i Overhaul."
    ],
    equipment: [
      { name: "Wentylator oddymiający PPV (Positive Pressure Fan)", note: "Ustawiany po stronie nawietrznej (Upwind) z zachowaniem otworu wylotowego." },
      { name: "Pilarka łańcuchowa / przecinarka do dachów (K-12 / Vent Saw)", note: "Dla wentylacji pionowej realizowanej przez Truck Company." },
      { name: "Bosak strażacki (Pike Pole / New York Hook)", note: "Otwieranie okien i przebijanie sufitu podwieszanego pod otworem dachowym." },
      { name: "Drabina dachowa (Roof Ladder z hakami)", note: "Bezpieczne poruszanie się na stromych dachach." }
    ],
    flowchart: {
      title: "Zasady bezpiecznej koordynacji wentylacji",
      nodes: [
        { id: "n1", label: "Potrzeba poprawy widoczności lub usunięcia dymu", type: "start" },
        { id: "n2", label: "Czy rota natarcia jest na pozycji z gotową wodą lub ogień jest opanowany?", type: "decision", yesTo: "Przejdź do wyboru metody wentylacji", noTo: "STOP — nie otwieraj okien ani dachu! Zastosuj Door Control", detail: "Wentylacja bez wody podsyca ogień jak miech w kuźni." },
        { id: "n3", label: "Wybierz metodę: Horizontal / Vertical / PPV", type: "process", detail: "PPV stosuj ostrożnie — nie używaj jej w aktywnym, niezlokalizowanym pożarze w ścianach lub na poddaszu." },
        { id: "n4", label: "Wyznacz otwór wylotowy po stronie zawietrznej (Leeward/Downwind)", type: "process", detail: "Dla wentylacji poziomej nie wprowadzaj wiatru z tyłu prosto w plecy roty." },
        { id: "n5", label: "Ogłoś przez radio: „Ventilation open” i obserwuj kolor dymu", type: "end", detail: "Przejście dymu w biały (para) potwierdza skuteczne gaszenie; ciemny/szybki = eskalacja ognia!" }
      ]
    },
    steps: [
      {
        title: "Kontrola wejścia i kierunku wiatru",
        desc: "Sprawdź kierunek wiatru przed wybiciem okna lub postawieniem wentylatora. Nigdy nie otwieraj okna po stronie nawietrznej tuż za ogniem, jeśli między oknem a wyjściem pracują strażacy (Flow Path!)."
      },
      {
        title: "Wentylacja pozioma (Horizontal)",
        desc: "Po zgłoszeniu gotowości wody otwórz okno w pokoju z pożarem (wyjście dla gazów) i zachowaj kontrolę nad drzwiami wejściowymi."
      },
      {
        title: "Wentylacja mechaniczna PPV (po Knockdown lub z jasnym planem)",
        desc: "Ustaw wentylator ok. 1,8–2,5 m przed drzwiami, tak aby stożek powietrza wypełnił cały otwór drzwiowy (Seal the Doorway). Otwórz jedno dobrze dobrane okno wylotowe w strefie dymu (nie wszystko naraz!)."
      },
      {
        title: "Wentylacja pionowa (Vertical — Truck Company)",
        desc: "Przed wejściem na dach sprawdź stabilność (Sound the Roof) bosakiem lub toporkiem, zawsze miej drugą drogę ucieczki (druga drabina) i wytnij otwór w bezpiecznej strefie nad pożarem, nigdy bezpośrednio na uginającym się miejscu."
      }
    ],
    safety: {
      level: "danger",
      title: "Kiedy NIE WOLNO wykonywać wentylacji pionowej na dachu",
      items: [
        "Dach miękki, „gąbczasty” pod nogami lub wyginający się — natychmiastowa ewakuacja z dachu!",
        "Lekka kratownica dachowa (Lightweight Truss) objęta pożarem na poddaszu dłużej niż kilka minut.",
        "Brak uzgodnienia z dowódcą (IC) i rotą gaśniczą w środku — samowolne wybicie okna (Freelance Ventilation) zabija kolegów."
      ]
    },
    rpExample: {
      title: "Skoordynowana wentylacja po zbiciu ognia (PPV)",
      dispatch: "Dispatch: „Grove Command, monitoring Tac 2.”",
      radio: [
        "Engine 18 Attack: „Command, fire is knocked down on Division 1. Heavy lingering smoke, zero visibility for overhaul.”",
        "Grove Command: „Truck 18, set up PPV fan at Side Alpha door. Engine 18, open the living room window on Side Charlie to create exit point. Report when ready.”",
        "Truck 18: „Copy Command, PPV in place, starting positive pressure now.”"
      ],
      narrative: [
        "Dopiero po ugaszeniu płomieni załoga Truck 18 odpala wentylator nadciśnieniowy przed wejściem. Gęsty dym w ciągu dwóch minut wydobywa się wyjściem od strony ogrodu, odsłaniając wnętrze do bezpiecznego przeszukania i kontroli pogorzeliska."
      ],
      rpNote: "Krótka wymiana radiowa między rotą gaśniczą a zespołem wentylacyjnym pokazuje świetne zrozumienie amerykańskiej zasady Coordinate Ventilation with Fire Attack."
    },
    commonMistakes: [
      "Wybicie wszystkich okien od razu po przyjeździe wozu („żeby wyszedł dym”).",
      "Ustawienie wentylatora PPV bez otwarcia konkretnego otworu wylotowego dla dymu.",
      "Wpychanie dymu i gorących gazów wentylatorem na nieobjęte dotąd piętra lub na klatkę ewakuacyjną.",
      "Wchodzenie na dach objęty pożarem bez sprawdzenia jego nośności i drugiej drabiny."
    ],
    relatedIds: ["cat07-dzialania-wewnetrzne", "cat07-zagrozenia-konstrukcyjne", "cat07-kontrola-pogorzeliska"],
    sourceIds: ["usfa", "niosh_fire", "nfpa_1001", "safd_rp"]
  },
  {
    id: "cat07-zagrozenia-konstrukcyjne",
    categoryId: "cat-07",
    code: "7.14",
    title: "Zagrożenia konstrukcyjne (Lightweight Truss & Collapse Zones)",
    shortTitle: "Zagrożenia konstrukcyjne",
    badge: "Bezpieczeństwo • Structural Collapse",
    standardType: "real",
    tags: ["konstrukcja", "truss", "lightweight", "zawalenie", "collapse zone", "strop", "dach", "cegła", "stal"],
    summary:
      "Współczesne budynki często wykorzystują lekkie kratownice drewniane (Lightweight Wood Truss) oraz cienkościenne profile stalowe, które pod wpływem ognia mogą zawalić się znacznie szybciej niż stare belki lite. Rozpoznanie typu konstrukcji i wyznaczenie Collapse Zone ratuje życie załogi.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "Amerykańska straż pożarna dzieli konstrukcje na pięć klas (Type I Fire-Resistive do Type V Wood-Frame). Najbardziej podstępne podczas pożaru są dachy i stropy oparte na lekkiej kratownicy (Lightweight Truss) łączonej stalowymi płytkami kolczastymi (Gusset Plates) — po nagrzaniu płytki wypadają i cały dach potrafi runąć nagle bez ostrzeżenia.",
      "Strefa zawalenia (Collapse Zone) powinna mieć głębokość co najmniej 1,5 raza wysokości ściany zewnętrznej. W niej nie wolno parkować wozów (poza ściśle kontrolowanym stanowiskiem od narożnika budynku) ani ustawiać stanowisk obserwacyjnych.",
      "Szczególnie groźne są również niezbrojone ściany murowane (Unreinforced Masonry — częste w starszych magazynach i warsztatach Kalifornii) oraz stalowe dźwigary w halach (Open-Web Steel Joists), które wydłużają się i wypychają ściany nośne."
    ],
    purpose:
      "Wczesne rozpoznanie symptomów osłabienia konstrukcji i szybkie wycofanie ratowników z wnętrza oraz spod zagrożonych ścian przed zawaleniem.",
    whenToUse: [
      "Każdy pożar budynku trwający dłużej niż 10–15 minut w fazie rozwiniętej.",
      "Pożary dachów, poddaszy, piwnic (spód stropu), pustostanów, starych cegielni oraz hal stalowych."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Monitorowanie gwałtownego nagrzewania się stropu, poddasza i dźwigarów." },
      { name: "Taśma ostrzegawcza (Collapse Zone Perimeter)", note: "Wyznaczenie widocznej granicy bezpieczeństwa." },
      { name: "Syrena wozu / trąbka powietrzna (Air Horn)", note: "Sygnał natychmiastowej ewakuacji z budynku (3 długie sygnały lub ustalony standard departamentu)." },
      { name: "Lornetka dla Safety Officer", note: "Obserwacja pęknięć muru, wybrzuszeń i dymu wydobywającego się przez spoiny cegieł." }
    ],
    flowchart: {
      title: "Ocena ryzyka zawalenia konstrukcji",
      nodes: [
        { id: "n1", label: "Rozpoznaj typ konstrukcji (Type I–V) i czas trwania pożaru", type: "start" },
        { id: "n2", label: "Czy występują lekkie kratownice (Truss) lub ogień w poddaszu/piwnicy?", type: "decision", yesTo: "Skryty pożar skraca czas do zawalenia — wzmożony nadzór!", noTo: "Standardowe monitorowanie przez Safety Officer", detail: "Ogień w niechronionej przestrzeni nad sufitem może uszkodzić nośność w kilka minut." },
        { id: "n3", label: "Czy pojawiły się znaki ostrzegawcze (trzaski, wybrzuszenia, dym ze spoin)?", type: "decision", yesTo: "ALARM! Natychmiastowa ewakuacja wszystkich z budynku", noTo: "Kontynuuj nadzór z zewnątrz", detail: "Wybrzuszona ściana (Bowing Wall), miękki dach lub spadający tynk to ostatnie ostrzeżenie." },
        { id: "n4", label: "Oznacz Collapse Zone (min. 1,5× wysokość ściany)", type: "process", detail: "Przesuń załogi i sprzęt na narożniki budynku (Corner Safety)." },
        { id: "n5", label: "Przejdź na tryb Defensive i wykonaj PAR", type: "end", detail: "Potwierdź wyjście każdego strażaka!" }
      ]
    },
    steps: [
      {
        title: "Szukaj wczesnych znaków ostrzegawczych (Collapse Indicators)",
        desc: "Zwracaj uwagę na: ugięcie lub miękkość dachu, pękanie i wybrzuszanie się muru, pojawienie się dymu lub pary przez fugi cegieł, trzaski i odgłosy naprężenia, wpadanie stropu oraz nagłe wycofanie wody (ciężar wody wchłoniętej przez izolację dociąża osłabioną konstrukcję!)."
      },
      {
        title: "Oznaki na budynku (Truss Identification Placards)",
        desc: "W wielu stanach USA na elewacji obok wejścia umieszczane są czerwone trójkąty ostrzegawcze (Truss Placards: R = Roof, F = Floor, RF = oba), które natychmiast informują strażaków o lekkiej konstrukcji kratownicowej."
      },
      {
        title: "Sygnał ewakuacji awaryjnej (Evacuation Tone)",
        desc: "Gdy Safety Officer lub dowódca uzna ryzyko zawalenia za krytyczne, nadaje przez radio komunikat „EMERGENCY TRAFFIC — ALL PERSONNEL EVACUATE THE STRUCTURE” wsparty serią długich sygnałów Air Horn z wozu, a następnie przeprowadza pełny PAR."
      }
    ],
    safety: {
      level: "danger",
      title: "Dlaczego lekkie konstrukcje są tak niebezpieczne",
      items: [
        "W przeciwieństwie do grubych belek, które stopniowo się zwęglają, lekkie kratownice drewniane i stalowe nie dają długiego ostrzeżenia przed nagłym załamaniem.",
        "Pożar w garażu pod częścią mieszkalną lub w piwnicy uderza bezpośrednio w nośne belki podłogi nad głowami strażaków — zawsze sprawdzaj strop kamerą TIC i z zewnątrz!",
        "Woda podawana bez odpływu zwiększa masę na suficie/dachu — na płaskich dachach magazynów potrafi wywołać zawalenie nawet po zgaszeniu ognia."
      ]
    },
    rpExample: {
      title: "Natychmiastowa ewakuacja przed zawaleniem dachu",
      dispatch: "Dispatch: „Emergency traffic cleared on Tac 2.”",
      radio: [
        "Safety Officer: „EMERGENCY TRAFFIC! Command, bowing parapet wall on Side Alpha and heavy fire through lightweight roof trusses. Recommend immediate evacuation!”",
        "Battalion 2 (Command): „All units, EVACUATE THE STRUCTURE immediately! Repeat, abandon the building and establish a 1.5x collapse zone! Engineer 18, sound evacuation tones!”",
        "Engine 18: „Engine 18 out of the building, all 4 crew accounted for at Alpha-Bravo corner.”"
      ],
      narrative: [
        "Z wozu Engine 18 rozlegają się trzy długie sygnały pneumatycznej syreny. Obie roty rzucają zgaszony odcinek węża i błyskawicznie wybiegają na narożnik posesji. Pół minuty później część dachu z łoskotem zapada się do środka."
      ],
      rpNote: "Takie wydarzenie w FiveM RP przypomina wszystkim, dlaczego dowódca i Safety Officer zawsze patrzą na bryłę budynku z zewnątrz."
    },
    commonMistakes: [
      "Lekceważenie odgłosów trzaskania i miękkiego dachu.",
      "Przebywanie bezpośrednio pod wysoką ceglaną ścianą po jej nagrzaniu (zamiast przy narożniku).",
      "Parkowanie pojazdów i stawianie linii zasilających prosto w strefie zawalenia.",
      "Brak przeprowadzenia PAR natychmiast po ewakuacji awaryjnej."
    ],
    relatedIds: ["cat07-dzialania-zewnetrzne", "cat07-rozpoznanie-zagrozen", "cat07-bezpieczenstwo-ratownikow"],
    sourceIds: ["niosh_fire", "usfa", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat07-bezpieczenstwo-ratownikow",
    categoryId: "cat-07",
    code: "7.15",
    title: "Bezpieczeństwo ratowników (RIT, Accountability & Rehab)",
    shortTitle: "Bezpieczeństwo (RIT / PAR)",
    badge: "Ochrona ratowników • NFPA 1500",
    standardType: "real",
    tags: ["rit", "ric", "accountability", "par", "mayday", "lunar", "rehab", "safety officer", "2-in/2-out"],
    summary:
      "System bezpieczeństwa ratowników obejmuje trzy filary: ewidencję załóg (Accountability / PAR), dedykowany zespół szybkiej interwencji dla uwięzionych strażaków (RIT / RIC) oraz rotację i odnowę biologiczną (Rehab) z wymianą butli SCBA.",
    photoId: "hero_firefighters",
    basicInfo: [
      "Gdy początkowy zespół „2-Out” zostaje rozbudowany o dedykowaną załogę wyposażoną w zestaw ratunkowy RIT Pack (zapasowa butla z przedłużaczem i maską), narzędzia do wyważania, linę, kamerę TIC i nosze, powstaje RIT (Rapid Intervention Team — znany też jako RIC w Kalifornii/LAFD).",
      "System Accountability (np. tablice Passport/Tag) pozwala dowódcy w każdej sekundzie wiedzieć, kto znajduje się w strefie gorącej. Na kluczowe punkty kontrolne (zmiana trybu Offensive→Defensive, po 15–20 minutach, po wybuchu lub na hasło MAYDAY) przeprowadza się PAR (Personnel Accountability Report).",
      "Strefa Rehab (Rehabilitation) w strefie zimnej (Cold Zone) jest obowiązkowa w upalnym klimacie Kalifornii / San Andreas po zużyciu 1–2 butli SCBA: strażacy zdejmują kurtki, nawadniają się, mierzone jest im tętno i temperatura oraz wymienia się puste butle powietrza."
    ],
    purpose:
      "Zapobieganie śmierci i obrażeniom strażaków poprzez stałą wiedzę o miejscu pobytu każdej osoby, gotowość ratunkową na wypadek MAYDAY oraz przeciwdziałanie wyczerpaniu cieplnemu.",
    whenToUse: [
      "Każdy pożar budynku wymagający użycia SCBA w atmosferze IDLH.",
      "Każdy incydent, w którym ogłoszono zmianę trybu działań, sygnał ewakuacji, zawalenie lub MAYDAY."
    ],
    equipment: [
      { name: "Zestaw RIT Pack (Universal Air Connection + zapasowa butla)", note: "Podanie powietrza uwięzionemu strażakowi w ciemności." },
      { name: "Narzędzia wyburzeniowe / ratownicze RIT (piła, Halligan, nożyce)", note: "Szybkie wycięcie drogi ucieczki przez ścianę lub kraty." },
      { name: "Tablica Accountability / żetony imienne (Tags/Passports)", note: "Rozliczenie każdej roty przy wejściu do strefy gorącej." },
      { name: "Punkt Rehab (woda, elektrolity, cień, ciśnieniomierz, zapasowe butle)", note: "Monitoring parametrów życiowych przez EMS po ciężkiej pracy." }
    ],
    flowchart: {
      title: "Reakcja na sytuację krytyczną i MAYDAY",
      nodes: [
        { id: "n1", label: "Zdarzenie krytyczne (zawalenie / zgubienie / brak powietrza)", type: "start" },
        { id: "n2", label: "Ogłoszenie „MAYDAY × 3” + aktywacja alarmu PASS", type: "warning", detail: "Rota przekazuje meldunek LUNAR: Location, Unit, Name, Assignment/Air, Resources." },
        { id: "n3", label: "Dowódca przejmuje ciszę radiową (Emergency Traffic)", type: "process", detail: "Pozostałe jednostki nie prowadzą zwykłego ruchu radiowego (lub przenoszą się na drugi kanał Tac)." },
        { id: "n4", label: "Czy można wysłać RIT natychmiast z precyzyjnym celem?", type: "decision", yesTo: "Aktywuj zespół RIT + powołaj zapasowe RIT (Back-Up RIT)", noTo: "Ustal ostatnią znaną pozycję przez PAR i prowadź przeszukanie", detail: "Po wysłaniu pierwszego RIT dowódca musi od razu utworzyć nowy zespół rezerwowy." },
        { id: "n5", label: "Wydobycie strażaka + natychmiastowa opieka EMS", type: "end", detail: "Kontynuuj pełny PAR wszystkich pozostałych załóg." }
      ]
    },
    steps: [
      {
        title: "Prowadzenie ewidencji (Accountability) od pierwszych sekund",
        desc: "Każda rota wchodząca do środka zgłasza swoją liczebność, nazwę zadania i punkt wejścia (np. „Engine 18 Attack, 2 firefighters entering Side Alpha”). Oficer lub Aide zapisuje to na tablicy taktycznej."
      },
      {
        title: "Utworzenie dedykowanego RIT / RIC",
        desc: "Zespół RIT stoi przy wyznaczonym wejściu, nie zajmuje się gaszeniem ani zwijaniem węży. Obserwuje strukturę, przygotowuje drabiny do ewakuacji awaryjnej z wyższych okien i śledzi ruch radiowy."
      },
      {
        title: "Procedura PAR (Personnel Accountability Report)",
        desc: "Na polecenie IC każda jednostka odpowiada zwięźle: liczba osób + czy wszyscy są razem + lokalizacja (np. „Engine 18, PAR 4, all accounted for on Side Charlie”)."
      },
      {
        title: "Rotacja i Rehab",
        desc: "Po ciężkiej pracy w cieple i dymie skieruj załogę do strefy Rehab co najmniej na 10–20 minut. EMS mierzy podstawowe parametry życiowe (tętno, saturacja, ciśnienie) i decyduje o powrocie do akcji."
      }
    ],
    safety: {
      level: "danger",
      title: "Kiedy ogłaszać MAYDAY (Zasada wczesnego alarmu)",
      items: [
        "Nie czekaj do ostatniego oddechu w butli! Ogłoś MAYDAY natychmiast przy: spadku ciśnienia poniżej rezerwy bez widocznego wyjścia, zaplątaniu w kable, wpadnięciu w podłogę/dziurę, rozdzieleniu z partnerem lub uwięzieniu za zawalonymi elementami.",
        "Uwięziony strażak powinien pozostać spokojny, obniżyć zużycie powietrza (Skip-Breathing) i włączyć alarm PASS, aby naprowadzić zespół RIT dźwiękiem."
      ]
    },
    rpExample: {
      title: "Przeprowadzenie PAR i gotowość RIT podczas dużego pożaru",
      dispatch: "Dispatch: „Battalion 2, 15-minute benchmark timer elapsed.”",
      radio: [
        "Battalion 2 (Command): „All units on Tac 2, conducting PAR. Engine 18?”",
        "Engine 18: „Engine 18 PAR 4, all accounted for — 2 interior Division 1, 2 exterior.”",
        "Truck 18: „Truck 18 PAR 4, all accounted for — roof clear, staging at Alpha.”",
        "Squad 18 (RIC): „Squad 18 RIC PAR 3, standing by at Side Alpha with RIT Pack and rotary saw.”"
      ],
      narrative: [
        "Prosty 30-sekundowy check-in co 15 minut gwarantuje, że dowódca nigdy nie straci rachuby, kto jest w dymie. Gdy pierwsza rota wychodzi z wyczerpanymi butlami, wchodzi świeży zespół, a zmęczeni strażacy trafiają prosto na krzesła i wodę w punkcie Rehab."
      ],
      rpNote: "W FiveM RP scena ze zmęczeniem, zdjęciem hełmu, piciem wody przy karetce i krótkim sprawdzeniem ciśnienia w strefie Rehab dodaje niesamowitego realizmu!"
    },
    commonMistakes: [
      "Odciąganie zespołu RIT do zwykłych prac gaśniczych albo noszenia węży.",
      "Brak zeznań PAR po ewakuacji awaryjnej lub po upływie czasu pracy butli.",
      "Wstyd przed ogłoszeniem MAYDAY, gdy sytuacja jest już krytyczna (strata bezcennych sekund).",
      "Wysyłanie przegrzanych strażaków bez odpoczynku na kolejną butlę w pełnym ogniu."
    ],
    relatedIds: ["cat07-dzialania-wewnetrzne", "cat07-organizacja-dowodzenia", "cat07-zagrozenia-konstrukcyjne"],
    sourceIds: ["nfpa_1500", "osha_fire", "niosh_fire", "fema_nims", "safd_rp"]
  },
  {
    id: "cat07-po-opanowaniu-pozaru",
    categoryId: "cat-07",
    code: "7.16",
    title: "Działania po opanowaniu pożaru (Fire Under Control & Salvage)",
    shortTitle: "Po opanowaniu pożaru",
    badge: "Stabilizacja • Salvage & Confinement",
    standardType: "real",
    tags: ["under control", "knockdown", "salvage", "ochrona mienia", "oddymianie", "loss stopped", "stabilizacja"],
    summary:
      "Chwila zbicia głównego ognia (Fire Knocked Down / Under Control) to jeszcze nie koniec akcji. Teraz załogi wykonują Secondary Search, oddymianie, ochronę mienia przed wodą (Salvage) oraz zabezpieczają budynek pod kątem ukrytych zarzewi i dochodzenia pożarowego.",
    photoId: "fire_hose",
    basicInfo: [
      "W terminologii amerykańskiej rozróżnia się ważne kamienie milowe (Benchmarks): Knockdown (główny widoczny ogień zgaszony), Loss Stopped (zatrzymano powiększanie się strat) oraz Fire Under Control (pożar całkowicie opanowany, nie zagraża sąsiednim strefom i można rozpocząć kontrolowaną redukcję sił).",
      "Działania Salvage (ratowanie i ochrona mienia) obejmują zakrycie elektroniki i mebli plandekami (Salvage Covers), odcięcie uszkodzonych przewodów wodnych i tryskaczy (Sprinkler Wedges), odpompowanie zalanych pięter oraz wyniesienie cennych przedmiotów w suche miejsce.",
      "Na tym etapie dowódca może stopniowo odsyłać nadmiarowe jednostki z powrotem do gotowości (Releasing Units to Service), zostawiając wyłącznie zespoły niezbędne do wentylacji, Overhaul oraz dochodzenia (Fire Investigator / Arson Unit)."
    ],
    purpose:
      "Utrwalenie opanowania pożaru, zminimalizowanie wtórnych strat od wody i dymu oraz bezpieczne przejście z fazy bojowej do kontroli pogorzeliska.",
    whenToUse: [
      "Po zgłoszeniu „Fire Knocked Down” przez roty wewnętrzne i potwierdzeniu braku dalszego rozprzestrzeniania się ognia.",
      "Przed rozpoczęciem intensywnego rozbierania spalonych elementów konstrukcji (Overhaul)."
    ],
    equipment: [
      { name: "Plandeki ochronne (Salvage Covers) i kliny do tryskaczy", note: "Ochrona nieobjętych pożarem mieszkań poniżej i obok." },
      { name: "Wentylator PPV i oświetlenie sceny (Scene Lights)", note: "Umożliwienie bezpiecznego Secondary Search i oceny szkód." },
      { name: "Detektor wielogazowy (CO / HCN)", note: "Kontrola powietrza przed jakimkolwiek obniżeniem poziomu ochrony dróg oddechowych." },
      { name: "Kamera termowizyjna (TIC)", note: "Wstępne skanowanie ścian, podłóg i przewodów wentylacyjnych." }
    ],
    flowchart: {
      title: "Przejście od Knockdown do Under Control",
      nodes: [
        { id: "n1", label: "Zgaszenie głównych płomieni („Knockdown”)", type: "start" },
        { id: "n2", label: "Przeprowadź oddymianie i Secondary Search (inna rota)", type: "process", detail: "Potwierdź 100% pewności braku osób w obiekcie." },
        { id: "n3", label: "Zabezpiecz mienie przed wodą (Salvage) i wyłącz media", type: "process", detail: "Zakryj niezniszczone meble, zatrzymaj zbędny przepływ wody." },
        { id: "n4", label: "Czy zachodzi podejrzenie podpalenia (Arson)?", type: "decision", yesTo: "Ogranicz przesuwanie przedmiotów i wezwij Fire Investigator!", noTo: "Przejdź do pełnego Overhaul (SOP 7.17)", detail: "Przedwczesne rozgrzebanie miejsca zapłonu niszczy dowody." },
        { id: "n5", label: "Zamelduj „Fire Under Control” i zwolnij zbędne jednostki", type: "end", detail: "Utrzymaj nadzór aż do zakończenia Overhaul." }
      ]
    },
    steps: [
      {
        title: "Sprawdzenie rozprzestrzenienia (Check for Extension)",
        desc: "Skontroluj kamerą TIC sąsiednie mieszkania, strych, przestrzenie nad sufitami podwieszanymi oraz kanały instalacyjne. Ogień lubi „pełzać” w niewidocznych pustkach."
      },
      {
        title: "Ochrona mienia (Salvage)",
        desc: "Zakręć zawory uszkodzonych rur, użyj plandek na sprzętach domowych w sąsiednich pokojach i przekieruj nadmiar wody na zewnątrz (np. za pomocą ściągaczek lub rynien z plandek)."
      },
      {
        title: "Decyzja o dochodzeniu (Origin & Cause)",
        desc: "Jeśli pożar ma podejrzany charakter (dwa niezależne ogniska, zapach łatwopalnej cieczy, ślady włamania) albo doszło do ofiar śmiertelnych lub dużych strat, wstrzymaj intensywne rozbiórki do przyjazdu Fire Investigator / Arson Unit."
      }
    ],
    safety: {
      level: "warning",
      title: "Pułapka pozornego bezpieczeństwa po ugaszeniu",
      items: [
        "Nie zdejmuj aparatu SCBA natychmiast po zniknięciu płomieni! Gazy takie jak tlenek węgla (CO) i cyjanowodór (HCN) utrzymują się w powietrzu w śmiertelnych stężeniach długo po zgaszeniu ognia.",
        "Uważaj na osłabione schody, mokre i śliskie podłogi oraz zwisające z sufitu przewody."
      ]
    },
    rpExample: {
      title: "Meldunek Under Control i zabezpieczenie dowodów",
      dispatch: "Dispatch: „Battalion 2, please advise status of fire.”",
      radio: [
        "Grove Command (BC2): „Dispatch, Grove Street fire is officially UNDER CONTROL. Secondary search all clear on all divisions. Holding Engine 18 and Truck 18 for overhaul and salvage. Releasing Engine 12 and Rescue 22 back in service. Requesting Fire Investigator to respond for possible electrical origin in basement.”",
        "Dispatch: „Copy Under Control, releasing Engine 12 and Rescue 22. Fire Investigator notified.”"
      ],
      narrative: [
        "Gdy dym ustępuje, strażacy zamiast bezmyślnie lać kolejną wodę do czystego salonu, przykrywają telewizor i dokumenty rodziny plandeką ochronną oraz przygotowują pomieszczenie dla inspektora pożarowego."
      ],
      rpNote: "Takie detale (Salvage, wezwanie Fire Investigator, zwolnienie nadmiarowych wozów) sprawiają, że zakończenie akcji RP jest równie ciekawe jak sam wyjazd."
    },
    commonMistakes: [
      "Natychmiastowe zdjęcie masek SCBA bez pomiaru CO i HCN detektorem.",
      "Przelanie nieuszkodzonych pięter wodą z powodu braku działań Salvage.",
      "Zniszczenie śladów w miejscu powstania pożaru przed przybyciem śledczych.",
      "Brak formalnego ogłoszenia „Under Control” i czasu tego komunikatu w logu Dispatch."
    ],
    relatedIds: ["cat07-kontrola-pogorzeliska", "cat07-zakonczenie-dzialan", "cat07-wentylacja-pozarowa"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat07-kontrola-pogorzeliska",
    categoryId: "cat-07",
    code: "7.17",
    title: "Kontrola pogorzeliska (Overhaul)",
    shortTitle: "Kontrola pogorzeliska",
    badge: "Dogaszanie • Overhaul • SCBA",
    standardType: "real",
    tags: ["overhaul", "pogorzelisko", "zarzewie", "hot spots", "tic", "co", "rakotwórcze", "rekindle"],
    summary:
      "Overhaul to dokładne przeszukanie i dogaszenie wszystkich ukrytych zarzewi ognia (Hot Spots) w ścianach, stropach, meblach i izolacji, aby zapobiec ponownemu rozgorzeniu pożaru (Rekindle). Jest to faza szczególnie niebezpieczna pod względem toksycznych substancji i urazów.",
    photoId: "fire_overhaul",
    basicInfo: [
      "W statystykach USA ponowne rozgorzenie (Rekindle) po wyjeździe straży należy do najbardziej kosztownych błędów operacyjnych. Materiały takie jak watolina w materacach, pianka tapicerska, płyty wiórowe i celulozowa izolacja potrafią tlić się przez wiele godzin.",
      "Faza Overhaul jest również największym źródłem długofalowego narażenia strażaków na toksyczne gazy i cząsteczki rakotwórcze (sadza, dioksyny, WWA, azbest w starszych domach) — dlatego nowoczesne wytyczne NFPA 1500 i NIOSH nakazują utrzymywanie SCBA do czasu potwierdzenia bezpiecznych odczytów z detektora wielogazowego.",
      "W obiektach z podejrzeniem podpalenia rozbiórka odbywa się dopiero po dokumentacji fotograficznej i zgodzie Fire Investigator."
    ],
    purpose:
      "100% eliminacja ukrytych źródeł żaru (zero ryzyka ponownego zapłonu) oraz bezpieczna ochrona zdrowia strażaków przed zatruciem i urazami w zniszczonej konstrukcji.",
    whenToUse: [
      "Po zakończeniu aktywnego gaszenia i ogłoszeniu Fire Under Control.",
      "Po każdym pożarze budynku, garażu lub strychu przed opuszczeniem miejsca przez ostatnią jednostkę."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Precyzyjne wykrywanie ukrytych ognisk za płytami gipsowo-kartonowymi i w stropach." },
      { name: "Bosak (Pike Pole), Halligan, łopata i widły", note: "Otwieranie spalonych ścian, sufitów i przerzucanie mokrej izolacji." },
      { name: "Detektor wielogazowy (4-gas / CO, HCN)", note: "Monitorowanie stężenia toksycznych gazów przed obniżeniem ochrony oddechowej." },
      { name: "Zestaw do wstępnej dekontaminacji (Gross Decon)", note: "Płukanie sadzy z kombinezonów PPE przed powrotem do kabiny wozu." }
    ],
    flowchart: {
      title: "Procedura bezpiecznego Overhaul",
      nodes: [
        { id: "n1", label: "Potwierdź stabilność konstrukcji i zgodę Fire Investigator (jeśli wymagana)", type: "start" },
        { id: "n2", label: "Utrzymuj pełne PPE i SCBA (kontrola powietrza detektorem)", type: "warning", detail: "Zakaz zrzucania masek podczas rozbiórki w zamkniętym pokoju!" },
        { id: "n3", label: "Skanuj ściany, sufity, kanały i sterty mebli kamerą TIC", type: "process", detail: "Wyznacz wszystkie punkty o podwyższonej temperaturze." },
        { id: "n4", label: "Czy znaleziono ukryte zarzewia (Hot Spots)?", type: "decision", yesTo: "Otwórz przegrodę, dogaś delikatnym prądem i ponownie zmierz TIC", noTo: "Przejdź do ostatniego obchodu obiektu", detail: "Materace i kanapy wynieś na zewnątrz i dokładnie przelej." },
        { id: "n5", label: "Wstępna dekontaminacja załogi (Gross Decon) z sadzy", type: "end", detail: "Spłucz hełm, buty i kombinezon poza kabiną wozu." }
      ]
    },
    steps: [
      {
        title: "Systematyczna inspekcja kamerą termowizyjną",
        desc: "Przeskanuj każdą ścianę, sufit, przestrzeń przy kominie, gniazdka elektryczne i ościeżnice drzwiowe. Pamiętaj, że chłodna płyta gipsowo-kartonowa potrafi ukrywać żar w środku — w razie wątpliwości otwórz ją kontrolowanym nacięciem bosakiem."
      },
      {
        title: "Kontrola materiałów głębokich",
        desc: "Kanapy, materace, koce, stosy tektury i wióry z garażu wynieś na bezpieczny podjazd i dokładnie rozgrzeb, aby woda dotarła do samego środka. Unikaj lania przesadnej ilości wody na górnych kondygnacjach."
      },
      {
        title: "Ochrona przed cząstkami rakotwórczymi (Clean Cab Concept)",
        desc: "Zgodnie z nowoczesną profilaktyką nowotworową strażaków (NFPA 1500 / NIOSH) po zakończeniu Overhaul zmyj gruby brud i sadzę wodą na zewnątrz (Gross Decon), przetrzyj skórę twarzy i szyi chusteczkami, a silnie zabrudzone ubrania bojowe zapakuj do worka — nie wkładaj ich do kabiny wozu."
      }
    ],
    safety: {
      level: "danger",
      title: "Główne zagrożenia podczas dogaszania",
      items: [
        "Wdychanie toksycznego powietrza bez maski SCBA — największy cichy zabójca strażaków po pożarze.",
        "Urazy mechaniczne: gwoździe w deskach, potłuczone szkło, ostre blachy, poślizgnięcia na mokrych gruzach.",
        "Nieoczekiwane zawalenie nasiąkniętego wodą sufitu podwieszanego podczas pracy bosakiem."
      ]
    },
    rpExample: {
      title: "Wykrycie ukrytego zarzewia w ścianie przy pomocy TIC",
      dispatch: "Dispatch: „Engine 18, update on overhaul progress.”",
      radio: [
        "Engine 18 Officer: „Overhaul nearly complete on Division 1. TIC picked up a 380-degree hot spot inside the wall cavity behind the kitchen outlet. Opening drywall now and applying short burst of water. Keeping SCBA on per CO reading.”",
        "Battalion 2: „Copy Engine 18, good catch. Confirm clear with TIC after opening.”"
      ],
      narrative: [
        "Z zewnątrz ściana wydaje się nietknięta, ale ekran kamery termowizyjnej świeci jaskrawym pomarańczem tuż przy puszkach elektrycznych. Strażak przebija gips bosakiem i odkrywa tlącą się izolację, która za kilka godzin znów wznieciłaby pożar w środku nocy."
      ],
      rpNote: "Nawet krótkie użycie kamery TIC i pozostanie w maskach do końca Overhaul wyróżnia świadomą załogę RP na najwyższym poziomie."
    },
    commonMistakes: [
      "Przedwczesne zdjęcie masek SCBA („już się nie pali, tylko dymi”).",
      "Pominięcie sprawdzenia ścianek gipsowych, przewodów kominowych i strychu.",
      "Wsiadanie w ubraniu oblepionym sadzą wprost do kabiny wozu bez spłukania (Gross Decon).",
      "Pozostawienie tlącej się sofy lub materaca w środku budynku."
    ],
    relatedIds: ["cat07-po-opanowaniu-pozaru", "cat07-zakonczenie-dzialan", "cat07-bezpieczenstwo-ratownikow"],
    sourceIds: ["niosh_fire", "nfpa_1500", "usfa", "safd_rp"]
  },
  {
    id: "cat07-zakonczenie-dzialan",
    categoryId: "cat-07",
    code: "7.18",
    title: "Zakończenie działań i raport końcowy (Termination & NFIRS)",
    shortTitle: "Zakończenie działań",
    badge: "Zamknięcie akcji • Dokumentacja",
    standardType: "hybrid",
    tags: ["zakończenie", "termination", "raport", "nfirs", "handover", "fire watch", "powrót", "in service"],
    summary:
      "Ostatnia faza interwencji obejmuje formalne przekazanie obiektu właścicielowi lub policji, ewentualne zarządzenie dozoru pożarowego (Fire Watch), zbiórkę i odtworzenie gotowości sprzętu, debriefing załogi oraz wypełnienie raportu końcowego.",
    photoId: "fire_overhaul",
    basicInfo: [
      "W Stanach Zjednoczonych każdy pożar budynku wymaga sporządzenia szczegółowego raportu (wzorowanego na krajowym systemie NFIRS / NERIS): dokładne czasy (Dispatch, En Route, On Scene, Under Control, Clear), użyte jednostki, szacunkowe straty, przyczyna lub skierowanie do śledztwa, zużycie wody i lista poszkodowanych.",
      "Przed opuszczeniem miejsca dowódca sprawdza, czy nie pozostawiono żadnego sprzętu (węże, topory, kliny, latarki, TIC), a następnie formalnie przekazuje obiekt właścicielowi, zarządcy (Board-Up Company) lub policji (jeśli miejsce jest zabezpieczone jako dowód śledczy).",
      "Po powrocie do remizy (Station 18) załoga musi jak najszybciej przywrócić pełną gotowość bojową pojazdu (Return to Service): napełnienie zbiornika wodnego, wymiana zużytych butli SCBA, zwinięcie i wymiana mokrych węży na suche oraz szybkie omówienie zdarzenia (After-Action Review / Hot Wash)."
    ],
    purpose:
      "Bezpieczne zamknięcie interwencji, pełne udokumentowanie przebiegu zdarzenia oraz ekspresowe przywrócenie pełnej gotowości operacyjnej jednostki.",
    whenToUse: [
      "Po ukończeniu Overhaul, sprawdzeniu TIC bez anomalii termicznych i zakończeniu ewentualnych czynności inspektora pożarowego.",
      "Przed zgłoszeniem statusu „Clear / Available” do Dispatch."
    ],
    equipment: [
      { name: "Lista inwentarzowa sprzętu wozu", note: "Sprawdzenie kompletu narzędzi, radiostacji i masek przed ruszeniem." },
      { name: "Formularz przekazania obiektu / raportu (NFIRS / MDT Report)", note: "Dokumentacja stanu budynku, wyłączonych mediów i przekazania kluczy." },
      { name: "Zapasowe butle SCBA i suche węże w remizie", note: "Natychmiastowe odtworzenie gotowości po powrocie." }
    ],
    flowchart: {
      title: "Sekwencja zakończenia pożaru budynku",
      nodes: [
        { id: "n1", label: "Potwierdź brak ukrytych zarzewi i bezpieczne wyłączenie mediów", type: "start" },
        { id: "n2", label: "Przekaż obiekt właścicielowi / PD / Fire Investigator", type: "process", detail: "Poinformuj o konieczności kontroli (Fire Watch) i zakazie samodzielnego włączania gazu/prądu." },
        { id: "n3", label: "Spakuj sprzęt, zwiń węże i sprawdź stan osobowy (PAR)", type: "process", detail: "Upewnij się, że nic nie zostało na trawniku ani w piwnicy." },
        { id: "n4", label: "Zamelduj zamknięcie Command i status „Clear / Returning”", type: "process", detail: "Odwołaj ewentualne objazdy i powiadom Dispatch o zwolnieniu ulicy." },
        { id: "n5", label: "Odtworzenie gotowości w remizie + krótki Hot Wash", type: "end", detail: "Wymiana butli, węży, tankowanie wody, dokumentacja i mycie sprzętu." }
      ]
    },
    steps: [
      {
        title: "Bezpieczne przekazanie miejsca (Scene Handover)",
        desc: "Wyraźnie poinformuj właściciela lub zarządcę, które media zostały odcięte (np. gaz zamknięty przez Gas Co.), co wymaga przeglądu elektryka oraz czy obiekt nadaje się do zamieszkania (często przy większych pożarach pomaga American Red Cross)."
      },
      {
        title: "Sprawdzenie sprzętu i odwołanie kordonu",
        desc: "Zwiń węże i taśmy ostrzegawcze, upewnij się, że wszystkie narzędzia wróciły na swoje skrytki, a następnie zwolnij ulicę we współpracy z policją."
      },
      {
        title: "Meldunek końcowy i After-Action Review (Hot Wash)",
        desc: "Po powrocie do Station 18 przeprowadź 5-minutowe spokojne podsumowanie: co poszło dobrze, co wymaga poprawy następnym razem oraz czy nikt nie odczuwa objawów urazu lub stresu (w razie traumatycznego zdarzenia uruchom wsparcie Peer Support / CISD)."
      }
    ],
    safety: {
      level: "info",
      title: "Higiena i gotowość po ciężkim pożarze",
      items: [
        "Wóz pożarniczy wracający z pożaru jest „brudny” — najpierw umyj sprzęt i ubrania bojowe (nie susz ich w strefie sypialnej lub kuchni w remizie!).",
        "Jeśli w trakcie akcji załoga straciła lub uszkodziła wąż, prądownicę lub butlę SCBA, natychmiast zgłoś to w raporcie i wyłącz element z użycia."
      ]
    },
    rpExample: {
      title: "Formalne zamknięcie zdarzenia i powrót do Station 18",
      dispatch: "Dispatch: „Grove Command, confirming Fire Investigator cleared scene?”",
      radio: [
        "Grove Command (BC2): „Affirmative Dispatch. Scene turned over to homeowner and LSPD with board-up en route. All utilities secured, gas tagged out. Terminating Grove Command. Engine 18 and Truck 18 clearing, returning to quarters to restock.”",
        "Dispatch: „Copy Grove Command terminated at 23:14. All units clear, roadway reopened.”"
      ],
      narrative: [
        "Po zwinięciu węża LDH i umyciu zgrubnym butów załoga przekazuje właścicielowi krótkie zalecenie, by nie włączał bezpieczników przed wizytą elektryka. W remizie po krótkim podsumowaniu wszyscy wpisują raport z interwencji."
      ],
      rpNote: "Krótkie zakończenie z „Terminating Command”, przekazaniem obiektu i krótkim Hot Wash na remizie pięknie domyka całą pętlę gry."
    },
    commonMistakes: [
      "Odjazd bez sprawdzenia, czy właściciel wie o zakazie samodzielnego włączania odciętych mediów.",
      "Pozostawienie narzędzi lub węży w ogrodzie albo piwnicy.",
      "Brak wymiany butli SCBA i zatankowania wody po powrocie — niespodzianka przy następnym alarmie!",
      "Pominięcie dokumentacji końcowej (czasów, danych poszkodowanych, przyczyny)."
    ],
    relatedIds: ["cat07-kontrola-pogorzeliska", "cat07-po-opanowaniu-pozaru", "cat07-organizacja-dowodzenia"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "nfpa_1500", "safd_rp"]
  }
];
