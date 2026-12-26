export const SEC3_CHAPTERS = [
  {
    id: "ch-301",
    code: "301",
    groupId: "fire",
    title: "Podstawy Pożarnictwa, Węże i Hydranty",
    shortTitle: "Węże, Hydranty i Ogień",
    badge: "Fizyka i woda",
    summary: 'Najprościej o ogniu, amerykańskich średnicach węży (1", 1.75", 2.5", 5" LDH), hydrantach w San Andreas, gaśnicy P.A.S.S. oraz Flashover vs Backdraft.',
    tags: ["pozar", "spalanie", "trojkat", "czworoscian", "klasy pozarow", "flashover", "backdraft", "dym", "gasnica", "pass", "hydrant", "waz", "weze", "1.75", "2.5", "5 ldh", "ldh", "attack line", "supply line", "cisnienie", "bary", "bar", "pompa", "water hammer", "maksymalne cisnienie", "rozdzielacz", "wye", "pradownica", "woda", "promieniowanie", "konwekcja", "przewodzenie"],
    sourceIds: ["usfa", "nfpa_1001", "nfpa_1710"],
    sections: [
      {
        id: "ch-301-s1",
        title: "Trójkąt i czworościan spalania",
        type: "schematic",
        schematicId: "fire_tetrahedron",
        caption: "Usunięcie paliwa, tlenu, ciepła lub przerwanie reakcji łańcuchowej gasi pożar"
      },
      {
        id: "ch-301-s2",
        title: "Klasy pożarów w USA i dobór środka gaśniczego",
        type: "table",
        headers: ["Klasa", "Co się pali", "Skuteczny środek", "Czego unikać"],
        rows: [
          ["Klasa A", "Drewno, papier, tekstylia, tworzywa", "Woda, piana, proszek ABC", "-"],
          ["Klasa B", "Ciecze i gazy palne (benzyna, olej, LPG)", "Piana gaśnicza, CO2, proszek BC/ABC", "Silny prąd zwarty wody (rozchlapywanie)"],
          ["Klasa C", "Urządzenia elektryczne pod napięciem", "CO2, proszek ABC/BC, środki czyste", "Woda i piana przed odcięciem zasilania"],
          ["Klasa D", "Metale palne (magnez, tytan, sód)", "Specjalny proszek klasy D", "Woda i zwykłe gaśnice (wybuchowa reakcja)"],
          ["Klasa K", "Oleje i tłuszcze kuchenne (gastronomia)", "Środek chemiczny mokry (Wet Chemical)", "Woda (natychmiastowy wyrzut płonącego oleju)"],
        ]
      },
      {
        id: "ch-301-s3",
        title: "Flashover vs Backdraft - porównanie zjawisk",
        type: "table",
        headers: ["Cecha", "Flashover (nagły zapłon pokoju)", "Backdraft (wybuch po otwarciu drzwi)"],
        rows: [
          ["Co się dzieje?", "W pokoju robi się tak gorąco, że naraz zapalają się wszystkie meble, dywan i ściany.", "Ogień zjadł prawie cały tlen. Gdy nagle otworzysz drzwi i wpuścisz powietrze, dym wybucha."],
          ["Po czym poznasz?", "Coraz gęstszy czarny dym, języki ognia pod sufitem i ogromny żar.", "Pulsujący żółto-brązowy dym, bardzo gorące okna, świst powietrza przy drzwiach."],
          ["Co robić?", "Chłódź dym pod sufitem krótkimi strzałami wody lub wycofaj się na zewnątrz.", "Nie otwieraj gwałtownie drzwi! Najpierw zrób otwór u góry lub kontroluj dopływ powietrza."],
        ]
      },
      {
        id: "ch-301-s4a",
        title: "Rodzaje węży pożarniczych i skąd płynie woda",
        type: "schematic",
        schematicId: "fire_hoses_types",
        caption: "Im grubszy wąż, tym więcej wody - ale trudniej z nim biegać"
      },
      {
        id: "ch-301-s4c",
        title: "Ciśnienie wody w wężach i ochrona pompy (w barach)",
        type: "table",
        intro: "Orientacyjne wartości ciśnienia roboczego na wyjściu z pompy wozu (Engine) według standardów NFPA 1961 i praktyki pożarniczej. Przekroczenie limitu grozi rozerwaniem węża, wyrwaniem łącznika lub uszkodzeniem uszczelnień pompy.",
        headers: ["Linia / typ węża", "Zalecane ciśnienie robocze", "Maksimum bezpieczeństwa", "Ryzyko przekroczenia"],
        rows: [
          ['5" LDH (Linia zasilająca z hydrantu / cysterny)', "3 - 7 bar (50 - 100 PSI)", "12 - 13 bar (ok. 185 PSI)", "Rozerwanie węża zasilającego, uszkodzenie zaworu wlotowego pompy"],
          ['2.5" (Ciężkie natarcie / zasilanie rozdzielacza)', "7 - 11 bar (100 - 160 PSI)", "15 - 16 bar (ok. 220 - 250 PSI)", "Utrata panowania nad linią, pęknięcie węża przy łączniku"],
          ['1.75" (Podstawowa linia natarcia - domy, auta)', "7 - 10 bar (100 - 150 PSI)", "15 - 16 bar (ok. 220 - 250 PSI)", "Silny odrzut prądownicy (przewrócenie roty), pęknięcie węża"],
          ['1" / 1.5" (Linia leśna / szybkie natarcie)', "5 - 8 bar (70 - 115 PSI)", "10 - 12 bar (ok. 150 - 175 PSI)", "Przetarcie lub rozerwanie lekkiego węża w terenie"],
        ]
      },
      {
        id: "ch-301-s4d",
        title: "Ochrona pompy i wozu - na co uważać",
        type: "alert",
        level: "warning",
        alertTitle: "Maksymalne ciśnienie i uderzenie wodne (Water Hammer)",
        items: [
          "Sama pompa wozu nie wybucha jak ładunek wybuchowy, ale praca powyżej 15 - 16 bar oraz gwałtowne skoki ciśnienia mogą rozerwać wąż, wyrwać łączniki pod ciśnieniem i uszkodzić zawory lub uszczelnienia pompy.",
          "Zawsze otwieraj i zamykaj prądownicę oraz zawory na panelu pompy powoli - nagłe zamknięcie przy dużym przepływie wywołuje uderzenie wodne (Water Hammer).",
          "Operator pompy (Engineer) pilnuje manometrów oraz regulatora ciśnienia (Pressure Governor), a przy zamkniętej prądownicy na własnym zbiorniku włącza obieg chłodzenia pompy (Pump Cooler), aby nie przegrzać układu."
        ]
      },
      {
        id: "ch-301-s4b",
        title: "Hydranty w San Andreas i gaśnica P.A.S.S.",
        type: "schematic",
        schematicId: "hydrant_pass_guide",
        caption: "Zawsze przepłucz hydrant i sprawdź ciśnienie przed podłączeniem linii 5\" LDH / 2.5\""
      },
      {
        id: "ch-301-s4e",
        title: "Strumień zwarty vs mgłowy oraz podłączenie hydrantu",
        type: "list",
        items: [
          { label: "Kiedy strumień zwarty (Straight Stream)?", text: "Ma daleki zasięg i dużą moc - używasz go, by trafić prosto w źródło ognia, zbić płomienie w głębi pokoju albo schłodzić gorący sufit z bezpiecznej odległości." },
          { label: "Kiedy strumień mgłowy (Fog)?", text: "Rozpyla wodę w szeroką mgłę - używasz go do szybkiego schłodzenia gorących gazów lub ochrony przed promieniowaniem cieplnym na otwartej przestrzeni. Nie pchaj szerokiej mgły długo w głąb pokoju z ogniem, bo wypchniesz gorącą parę prosto na kolegów!" },
          { label: "Podłączenie hydrantu w 4 krokach", text: "1. Odkręć zaślepkę i na sekundę przepłucz hydrant (wyrzucisz rdzę i kamyki). 2. Przykręć wąż 5\" LDH do dużego wyjścia. 3. Wolno otwórz hydrant do końca (bez skoku ciśnienia). 4. Na panelu Engine 46 płynnie przełącz zasilanie ze zbiornika na hydrant." },
        ]
      },
      {
        id: "ch-301-s4",
        title: "Sprzęt wodny i zjawiska pożarowe na zdjęciach",
        type: "cards",
        cols: 3,
        items: [
          { title: "Hydrant (San Andreas)", photoId: "fire_hydrant", badge: "Woda", desc: 'Na ulicach San Andreas hydranty są zazwyczaj żółte (na terenach prywatnych także czerwone). Podepnij linię zasilającą 5" LDH lub 2.5" do pompy, a poza miastem wezwij Tanker 88.' },
          { title: 'Węże (1", 1.75", 2.5", 5" LDH)', photoId: "fire_hose", badge: "Linie", desc: '5" LDH (Large Diameter Hose) i 2.5" zasilają pompę lub ciężkie natarcie. 1.75" (Attack Line) to podstawowy wąż do domów i aut, a 1"/1.5" służy do lasów i szybkiego natarcia.' },
          { title: "Prądownica (Nozzle)", photoId: "fire_nozzle", badge: "Strumień", desc: "Końcówka węża: przełączasz ją na strumień zwarty (daleki zasięg) albo rozproszony mgłowy (ochrona przed żarem)." },
          { title: "Pompa na wozie (Engine)", photoId: "water_supply_pump", badge: "Zasilanie", desc: "Engine ma własny zbiornik (na szybki start) i pompę, która tłoczy wodę z hydrantu dalej do węży." },
          { title: "Gaśnica przenośna (P.A.S.S.)", photoId: "fire_extinguisher", badge: "Mały ogień", desc: "Wyciągnij zawleczkę -> Celuj w podstawę ognia -> Naciśnij dźwignię -> Zamiataj z boku na bok." },
          { title: "Rozgorzenie / trening ogniowy", photoId: "fire_flashover_training", badge: "Zagrożenie", desc: "Ogień i dym potrafią gwałtownie przyspieszyć. Dlatego do wnętrza wchodzisz zawsze w pełnym PPE i SCBA." },
        ]
      },
      {
        id: "ch-301-s5",
        title: "Czytanie dymu przed wejściem (Reading Smoke)",
        type: "table",
        intro: "Dym to niespalone paliwo pod ciśnieniem. Zanim wejdziesz do środka, przez 5 sekund obserwuj cztery cechy dymu (objętość, prędkość, gęstość, kolor):",
        headers: ["Wygląd dymu", "Co się dzieje w środku", "Jak się zachować"],
        rows: [
          ["Jasny biały, lekki, wolny", "Początek pożaru albo odparowanie wody po skutecznym laniu", "Sprawdź źródło z kamerą TIC, przygotuj standardową linię 1.75\""],
          ["Ciemnoszary, gęstnieje", "Palą się tworzywa i meble, rośnie temperatura pod sufitem", "Pełne SCBA, sprawdź temperaturę drzwi przed otwarciem, krótkie strzały w dym"],
          ["Czarny, bardzo szybki, turbulentny", "Skrajnie gorący dym gotowy do nagłego zapłonu (ryzyko Flashover)", "NIE stój wyprostowany, natychmiast chłódź sufit krótkimi strzałami albo pracuj z progu"],
          ["Żółto-brązowy, pulsuje ze szczelin", "Brakuje tlenu i tli się żar - groźba wybuchu po otwarciu (Backdraft)", "NIE otwieraj drzwi na oścież! Najpierw wentylacja od góry lub kontrola dopływu powietrza"],
        ]
      },
      {
        id: "ch-301-s6",
        title: "Jak zachowywać się na każdym pożarze - 6 żelaznych nawyków",
        type: "steps",
        steps: [
          { title: "Zawsze pracuj w parze (nigdy sam)", desc: "W dymie i ogniu wchodzisz minimum we dwóch, utrzymując kontakt wzrokowy, głosowy lub dotykowy. Samotne oddalenie się od roty (freelancing) to najczęstsza przyczyna wezwania MAYDAY." },
          { title: "Trzymaj się nisko przy podłodze", desc: "Najwyższa temperatura i najbardziej gęsty dym zbierają się pod sufitem. Przy podłodze jest znacznie chłodniej, bezpieczniej dla maski i masz dużo lepszą widoczność." },
          { title: "Sprawdzaj drzwi przed otwarciem", desc: "Zanim otworzysz zamknięte drzwi, sprawdź temperaturę grzbietem dłoni w rękawicy lub kamerą TIC. Stań z boku za ścianą (nie na wprost otworu!), lekko uchyl, oceń dym i natychmiast schłódź sufit wodą." },
          { title: "Kontroluj drzwi (Door Control)", desc: "Każde otwarte drzwi bez wody dostarczają świeży tlen i przyspieszają pożar. Zamykaj lub przymykaj za sobą drzwi do pomieszczeń bez natarcia, aby odciąć ciąg powietrza." },
          { title: "Pamiętaj o orientacji po wężu", desc: "W całkowitym zadymieniu wąż 1.75\" zawsze wskazuje drogę powrotną do wyjścia. Męskie/żeńskie złączki pomagają wyczuć kierunek po ciemku (zawsze sprawdzaj wyjście do tyłu)." },
          { title: "Pilnuj manometru SCBA i wyjścia", desc: "Regularnie patrz na ciśnienie w butli lub wskazanie na masce HUD. Gdy włącza się alarm rezerwy przy 33%, bez dyskusji wycofujesz się razem z partnerem na świeże powietrze." },
        ]
      },
      {
        id: "ch-301-s7",
        title: "Współpraca roty na linii gaśniczej (Przodownik vs Pomocnik)",
        type: "table",
        headers: ["Rola na wężu", "Co robi w trakcie natarcia", "Najczęstszy błąd do uniknięcia"],
        rows: [
          ["Przodownik (Nozzleman)", "Trzyma prądownicę, sprawdza drzwi, podaje krótkie pulsy wody w gorący dym pod sufitem i gasi źródło ognia.", "Ciągłe lanie szerokim strumieniem bez przerwy (tworzy parzącą parę i zalewa budynek)."],
          ["Pomocnik (Backup)", "Podciąga zapas węża za zakrętami, pilnuje sufitu za plecami przodownika kamerą TIC oraz kontroluje zapas powietrza pary.", "Puszczanie węża na zakręcie drzwi lub wyprzedzanie przodownika w ciasnym korytarzu."],
        ]
      }
    ]
  },
  {
    id: "ch-302",
    code: "302",
    groupId: "fire",
    title: "Pożary Budynków (Structure Fires)",
    shortTitle: "Pożary Budynków",
    badge: "Taktyka",
    summary: "Klasy obiektów (wzór DOSARP), podział ról Engine vs Truck, priorytety RECEO-VS, zasada OSHA 2-In/2-Out, wentylacja i dogaszanie.",
    heroPhotoId: "structure_fire_flames",
    tags: ["pozar budynku", "dom", "mieszkanie", "wiezowiec", "high rise", "magazyn", "garaz", "przemyslowy", "2-in 2-out", "size-up", "receo", "wentylacja", "overhaul", "rit"],
    sourceIds: ["osha_fire", "nfpa_1710", "usfa", "niosh_fire"],
    sections: [
      {
        id: "ch-302-s0",
        title: "Typowe budynki w stanie San Andreas",
        type: "photo_grid",
        cols: 3,
        items: [
          { photoId: "residential_house_fire", label: "Dom jednorodzinny (Paleto / Mirror Park)" },
          { photoId: "highrise_fire", label: "Blok / Wieżowiec (Eclipse Towers / Alta)" },
          { photoId: "warehouse_fire", label: "Magazyn / Hala przemysłowa (La Mesa / Cypress)" },
        ]
      },
      {
        id: "ch-302-s1",
        title: "Różnice między typami budynków",
        type: "table",
        headers: ["Obiekt", "Główne zagrożenie", "Priorytet / taktyka"],
        rows: [
          ["Dom jednorodzinny", "Szybki rozwój ognia, lekka konstrukcja, poddasze", "Size-Up 360, przeszukanie, linia do środka i ochrona sąsiadów"],
          ["Mieszkanie / blok", "Klatki schodowe pełne dymu, wielu lokatorów", "Kontrola drzwi, pion hydrantowy (standpipe), ewakuacja lub schronienie"],
          ["Wieżowiec (High-Rise)", "Logistyka, czas dotarcia, efekt kominowy", "Lobby Command, winda strażacka, piętro zbiórki poniżej pożaru"],
          ["Magazyn", "Duża powierzchnia, regały, lekkie wiązary dachowe", "Wczesna decyzja o obronie z zewnątrz (defensive) i strefa zawalenia"],
          ["Garaż", "Paliwa, opony, butle gazowe, ładowarki EV", "Ochrona sąsiedniej ściany mieszkalnej, chłodzenie butli z dystansu"],
          ["Obiekt przemysłowy", "Chemikalia, maszyny, napięcie, ryzyko wybuchu", "Sprawdź tablice NFPA 704, wsparcie HazMat i wyłączenie mediów"],
        ]
      },
      {
        id: "ch-302-s1a",
        title: "Strony budynku A-B-C-D i strefa zawalenia",
        type: "schematic",
        schematicId: "building_sides_abcd",
        caption: "Zawsze liczysz zgodnie z ruchem wskazówek zegara: front to A (Alpha)"
      },
      {
        id: "ch-302-s1b",
        title: "Jak wygląda akcja w budynku - 4 proste kroki",
        type: "steps",
        steps: [
          { title: "Obejście 360 i ocena dymu", desc: "Sprawdzasz front, boki i tył budynku (A-B-C-D), szukasz ludzi w oknach i decydujesz czy wchodzicie do środka.", photoId: "residential_house_fire" },
          { title: "Wejście siłowe i linia z wodą", desc: "Najpierw przygotowana woda w wężu! Potem Truck otwiera drzwi (Halligan + topór) i para strażaków wchodzi w SCBA.", photoId: "forcible_entry" },
          { title: "Wentylacja (dopiero na sygnał dowódcy)", desc: "Wypuszczenie gorącego dymu przez okno, dach lub wentylatorem PPV ułatwia widzenie, ale dopiero gdy w środku jest już woda.", photoId: "eq_ppv_fan" },
          { title: "Dogaszanie (Overhaul) i kamera TIC", desc: "Otwierasz podejrzane ściany/sufity i sprawdzasz kamerą termowizyjną czy nie tli się ogień (nadal w SCBA!).", photoId: "fire_overhaul" },
        ]
      },
      {
        id: "ch-302-s2",
        title: "Kto co robi: Engine vs Truck",
        type: "cards",
        cols: 2,
        items: [
          { title: "Engine Company (Główna siła gaśnicza)", badge: "Engine 46", photoId: "veh_fire_engine", desc: "Zabezpiecza wodę z hydrantu, rozwija linie gaśnicze, wchodzi gasić pożar i chroni zagrożone pomieszczenia." },
          { title: "Truck Company (Wsparcie i ratownictwo)", badge: "Ladder 7", photoId: "fire_ventilation_roof", desc: "Wyważa drzwi (forcible entry), przeszukuje pomieszczenia, prowadzi wentylację (okna/dach), stawia drabiny i kontroluje media." },
        ]
      },
      {
        id: "ch-302-s3",
        title: "Priorytety taktyczne RECEO-VS",
        type: "schematic",
        schematicId: "size_up_receo",
        caption: "Ratowanie życia zawsze przed ochroną mienia"
      },
      {
        id: "ch-302-s3b",
        title: "Co oznaczają RECEO-VS, wentylacja, 3x Air Horn i RIT?",
        type: "list",
        items: [
          { label: "RECEO-VS (kolejność działań)", text: "R - Rescue (ratuj ludzi), E - Exposures (chroń sąsiednie domy), C - Confinement (zatrzymaj ogień, by nie szedł dalej), E - Extinguishment (ugaś źródło), O - Overhaul (dogaszaj ukryte zarzewia z kamerą TIC). Równolegle: V - Ventilation (wypuść dym) i S - Salvage (zabezpiecz mienie przed wodą)." },
          { label: "Dlaczego nie wybijasz okna bez wody?", text: "Świeże powietrze z zewnątrz działa jak miech w kominku. Najpierw rota w środku musi mieć pełne ciśnienie w wężu, a dopiero na znak dowódcy otwierasz okno lub uruchamiasz wentylator PPV." },
          { label: "Sygnał 3x Air Horn (natychmiastowa ewakuacja)", text: "Trzy długie trąbnięcia klaksonem wozu oznaczają: NATYCHMIAST przerwij pracę i wyjdź najkrótszą drogą z budynku (np. grozi zawalenie dachu). Na zewnątrz od razu meldunek PAR!" },
          { label: "Ekipa RIT / RIC (ratownicy dla strażaków)", text: "Wydzielona para/trójka czekająca na zewnątrz z własną liną, Halliganem i zapasową butlą SCBA. Nie gasi ognia - istnieje wyłącznie po to, żeby błyskawicznie wyciągnąć kolegę po usłyszeniu MAYDAY." },
        ]
      },
      {
        id: "ch-302-s3c",
        title: "Przeszukanie pomieszczeń (Primary & Secondary Search) i kontrola mediów",
        type: "steps",
        steps: [
          { title: "Przeszukanie wstępne (Primary Search)", desc: "Szybkie sprawdzenie pokoi przez rotę w SCBA (zawsze w parze i z kamerą TIC). Trzymaj jedną rękę (prawą lub lewą) przy ścianie, sprawdzaj podłogę, pod łóżkami, w szafach i łazienkach - tam najczęściej kryją się poszkodowani." },
          { title: "Oznaczanie sprawdzonych pomieszczeń", desc: "Po wyjściu z pokoju zamknij drzwi i wyraźnie zamelduj przez radio dowódcy IC, które pomieszczenie jest sprawdzone (np. \"Parter, pokój po lewej czysty\"). Zapobiega to powtórnemu traceniu czasu przez drugą rotę." },
          { title: "Przeszukanie dokładne (Secondary Search)", desc: "Odbywa się po opanowaniu pożaru i oddymieniu pomieszczeń przez inną rotę niż ta od Primary Search (dla świeżego oka). Dokładnie sprawdza się gruz, kanapy i trudno dostępne kąty." },
          { title: "Kontrola mediów (prąd, gaz, woda)", desc: "Przed intensywnym laniem wody i dogaszaniem (Overhaul) wyłącz główny wyłącznik prądu w rozdzielni, zakręć główny zawór gazu przy liczniku i - przy pękniętych rurach - zawór wody. Chroni to załogę przed porażeniem i wtórnym wybuchem." },
        ]
      },
      {
        id: "ch-302-s4",
        title: "Schemat decyzji: natarcie wewnętrzne czy obrona zewnętrzna",
        type: "flowchart",
        flowchart: {
          title: "Pożar budynku - decyzja dowódcy",
          nodes: [
            { id: "a", type: "start", label: "Przyjazd pierwszej jednostki i Size-Up 360" },
            { id: "b", type: "decision", label: "Czy jest bezpiecznie wejść i są min. 4 osoby (2-In / 2-Out)?", yesTo: "Tryb ofensywny (wewnątrz)", noTo: "Tryb defensywny lub ratunek życia", detail: "Wyjątek od 2-In/2-Out (OSHA 29 CFR 1910.134) dotyczy wyłącznie potwierdzonej próby ratowania życia w bezpośrednim zagrożeniu." },
            { id: "c", type: "process", label: "Linia gaśnicza + przeszukanie + wentylacja skoordynowana z IC" },
            { id: "d", type: "warning", label: "Pogorszenie konstrukcji / brak dachu -> ewakuacja (3x Air Horn)" },
            { id: "e", type: "end", label: "Opanowanie, Overhaul z TIC i kontrola pogorzeliska" },
          ]
        }
      },
      {
        id: "ch-302-s5",
        title: "Wymóg szkolenia i OSHA 2-In / 2-Out",
        type: "alert",
        level: "danger",
        alertTitle: "Niebezpieczeństwo śmiertelne",
        content: "Działania wewnętrzne wymagają pełnego PPE, SCBA i przeszkolenia. Zgodnie z OSHA 29 CFR 1910.134 w strefie dymu pracują minimum 2 osoby, podczas gdy 2 kolejne zabezpieczają je na zewnątrz (ekipa RIT)."
      },
      {
        id: "ch-302-s6",
        title: "Sygnały ostrzegawcze zawalenia i natychmiastowego odwrotu",
        type: "table",
        intro: "Gdy pojawi się którykolwiek z poniższych objawów w budynku, przerywasz pracę, wychodzisz z rotą na zewnątrz i natychmiast informujesz dowódcę IC:",
        headers: ["Sygnał ostrzegawczy", "Co oznacza", "Natychmiastowa reakcja"],
        rows: [
          ["Trzaski, strzały belek lub betonu", "Konstrukcja traci nośność pod wpływem żaru", "Wycofanie roty do bezpiecznego wyjścia i meldunek IC"],
          ["Miękka, uginająca się podłoga lub schody", "Spalona konstrukcja pod stopami może się zarwać", "Rozłóż ciężar, wróć po wężu, nie skacz i ostrzeż inne roty"],
          ["Wybrzuszone lub pękające ściany nośne", "Ryzyko zawalenia ściany na zewnątrz (strefa 1,5x wysokości)", "Opuść budynek i odsuń ludzi oraz wozy poza strefę zawalenia"],
          ["Nagły spływ wody lub tynku przez sufit", "Poddasze/piętro wyżej gromadzi ciężką wodę nad głową", "Przerwij wejście pod ten strop - przejdź na obronę z zewnątrz"],
          ["Gwałtowny wzrost żaru lub wsysanie dymu", "Zbliża się Flashover albo Backdraft", "Opuść pokój, zamknij drzwi i meldunek alarmowy do IC"],
        ]
      },
      {
        id: "ch-302-s7",
        title: "Odpoczynek po akcji (Rehab), wymiana butli i Gross Decon",
        type: "list",
        items: [
          { label: "Kiedy idziesz na Rehab", text: "Po zużyciu 1-2 butli SCBA albo po ciężkim natarciu i wentylacji obowiązkowo schodzisz do strefy odpoczynku (Rehab) przed kolejnym wejściem." },
          { label: "Co robisz w Rehab", text: "Zdejmujesz hełm i rozpinasz kurtkę bojową (lub ściągasz w cieniu), pijesz wodę lub elektrolity i dajesz zespołowi EMS zmierzyć tętno oraz temperaturę." },
          { label: "Gross Decon i Clean Cab", text: "Zanim wsiądziesz z powrotem do kabiny wozu, spłukujesz z bojówki i butów sadzę strumieniem wody i pakujesz brudny sprzęt poza czystą kabinę załogi." },
          { label: "Wymiana butli i test SCBA", text: "W zużytym aparacie wymieniasz butlę na pełną (min. 90%), wycierasz maskę i na sucho sprawdzasz szczelność oraz alarm PASS." },
        ]
      }
    ]
  },
  {
    id: "ch-303",
    code: "303",
    groupId: "fire",
    title: "Pożary Pojazdów i Aut Elektrycznych (EV)",
    shortTitle: "Pożary Pojazdów",
    badge: "W tym EV",
    summary: "Zabezpieczenie drogi, podejście 45 stopni, różnice między autem spalinowym, ciężarówką, autobusem, motocyklem, cysterną i pojazdem EV.",
    heroPhotoId: "car_fire",
    tags: ["pozar samochodu", "pozar pojazdu", "ciezarowka", "autobus", "motocykl", "ev", "elektryczny", "hybryda", "bateria", "thermal runaway", "cysterna"],
    sourceIds: ["usfa_stats", "dot_erg", "nfpa_1001"],
    sections: [
      {
        id: "ch-303-s0",
        title: "Różne pojazdy - różne zagrożenia",
        type: "photo_grid",
        cols: 3,
        items: [
          { photoId: "car_fire", label: "Auto osobowe - podejście pod kątem 45 stopni" },
          { photoId: "ev_fire_hazard", label: "Auto EV / hybryda - duże chłodzenie baterii" },
          { photoId: "truck_bus_fire", label: "Ciężarówka / autobus - ładunek i ewakuacja" },
        ]
      },
      {
        id: "ch-303-s1",
        title: "Szybkie porównanie typów pojazdów",
        type: "table",
        headers: ["Pojazd", "Największe zagrożenie", "Kluczowa zasada gaszenia"],
        rows: [
          ["Samochód osobowy", "Siłowniki maski/zderzaków, paliwo, magnez", "Podejście pod kątem ok. 45 stopni, kliny pod koła"],
          ["Ciężarówka", "Nieznany ładunek, duże zbiorniki diesla, opony", "Sprawdź manifest / tablice DOT, zabezpiecz spływ paliwa"],
          ["Autobus", "Duża liczba pasażerów, butle CNG/LPG lub baterie", "Najpierw ewakuacja; przy strumieniu z zaworu PRD nie gaś płomienia bez odcięcia gazu"],
          ["Motocykl", "Wyciek paliwa na gorący wydech, łatwe przewrócenie", "Uważaj na odskok paliwa; stabilizuj przed dogaszaniem"],
          ["EV / Hybryda", "Thermal Runaway baterii Li-Ion, toksyczne gazy (HF), ponowny zapłon", "Dużo wody do chłodzenia pakietu, kontrola TIC, izolacja po akcji"],
          ["Cysterna paliwowa", "BLEVE, rozległy pożar rozlewiska", "Duża bezpieczna odległość pod wiatr, przewodnik DOT ERG, chłodzenie zbiornika"],
        ]
      },
      {
        id: "ch-303-s1b",
        title: "Ustawienie Engine 46 i strefy bezpieczeństwa wokół pojazdu",
        type: "list",
        items: [
          { label: "Ustawienie pod wiatr (Upwind) i pod górę (Uphill)", text: "Parkujesz wóz 15-30 metrów przed płonącym pojazdem, zawsze od strony nawietrznej (dym nie leci na załogę ani pompę) oraz wyżej na wzniesieniu, żeby płonące paliwo nie spłynęło pod opony Engine 46." },
          { label: "Blokowanie pasa ruchu (Blocking 20-30°)", text: "Ustawiasz ciężki wóz pod lekkim skosem przed miejscem akcji i skręcasz przednie koła w bok od ratowników, osłaniając pracującą załogę przed nadjeżdżającymi autami." },
          { label: "Strefy zakazane z przodu i z tyłu (strefa 45°)", text: "Nigdy nie stawaj wprost przed maską ani prosto za zderzakiem tylnym - rozgrzane siłowniki gazowe i zderzaki wystrzeliwują jak pociski na kilkanaście metrów. Podchodzisz wyłącznie z rogu pod kątem ok. 45 stopni." },
          { label: "Kliny pod koła płonącego pojazdu", text: "Gdy ogień przepali linkę hamulca ręcznego lub przewody hamulcowe na pochyłej drodze, auto potrafi nagle stoczyć się prosto na ratowników. Podłóż kliny pod koła jak najszybciej z bezpiecznego boku." },
        ]
      },
      {
        id: "ch-303-s1c",
        title: "Szybkie rozpoznanie przed podaniem wody (5 pytań w 10 sekund)",
        type: "list",
        items: [
          { label: "1. Czy ktoś jest w środku?", text: "Ratowanie życia ma pierwszeństwo przed gaszeniem blachy - szukasz osób w kabinie i przy drodze." },
          { label: "2. Jaki to napęd?", text: "Szukasz oznaczeń EV / Hybrid / LPG / CNG, rury wydechowej, butli w bagażniku lub pomarańczowych przewodów." },
          { label: "3. Czy wycieka paliwo po spadku?", text: "Sprawdzasz kałuże pod autem i kierunek spływu w stronę kratek kanalizacyjnych lub sąsiednich aut." },
          { label: "4. Czy to ciężarówka / dostawczak?", text: "Sprawdzasz obecność pomarańczowych tablic DOT / diamentu HazMat oraz przewożonego ładunku." },
          { label: "5. Co wisi nad ogniem?", text: "Patrzysz w górę na linie energetyczne, wiaty stacji benzynowych, elewacje domów lub suche zarośla przy poboczu." },
        ]
      },
      {
        id: "ch-303-s2",
        title: "Schemat akcji przy pożarze pojazdu",
        type: "flowchart",
        flowchart: {
          title: "Pożar pojazdu - 5 etapów",
          nodes: [
            { id: "v1", type: "start", label: "Zabezpieczenie pasa ruchu (woz blokujący pod kątem)" },
            { id: "v2", type: "process", label: "Ocena osób w środku, wycieków, paliwa i typu napędu (EV/LPG/DOT)" },
            { id: "v3", type: "decision", label: "Czy to pojazd EV lub z tablicą HazMat/cysterna?", yesTo: "Duży dystans, ciągłe chłodzenie / ERG", noTo: "Standardowy atak 45 stopni w SCBA" },
            { id: "v4", type: "process", label: "Dogaszenie silnika/wnętrza, kontrola kamerą TIC" },
            { id: "v5", type: "end", label: "Przekazanie pomocy drogowej / strefa izolacji dla EV" },
          ]
        }
      },
      {
        id: "ch-303-s2b",
        title: "Etapy gaszenia samochodu i otwieranie zablokowanej maski (6 kroków)",
        type: "steps",
        steps: [
          { title: "1. Zabezpiecz drogę, podejście pod wiatr i kliny", desc: "Ustaw wóz osłonowy pod kątem 20-30° pod wiatr i z góry, załóż kamizelkę ANSI przy ruchu drogowym i podłóż kliny pod koła płonącego auta." },
          { title: "2. Pełne PPE + SCBA i linia 1.75\" (7-8 bar)", desc: "Dym z palącego się auta zawiera silnie toksyczne spaliny plastików, gumy i pianek tapicerki. Każdy ratownik przy linii ma zapiętą bojówkę i maskę SCBA." },
          { title: "3. Natarcie 45° - najpierw opony, podwozie i kabina", desc: "Zbliżasz się z rogu (45°), zbijasz główny ogień z zewnątrz oraz chłodzisz rozgrzane opony i spód auta. Uwaga na nagłe pęknięcie przegrzanej opony i pryskający olej/paliwo." },
          { title: "4. Komora silnika i otwieranie zablokowanej maski", desc: "Gdy linka maski stopiła się w ogniu, podważ róg maski lub szczelinę przy reflektorze Halliganem i podaj w środek krótkie strzały wody zanim całkowicie podniesiesz pokrywę. Jeśli w silniku błyszczy biały ogień magnezu i iskry - lej dużo wody z lekkiego dystansu." },
          { title: "5. Kabina i kontrola bagażnika", desc: "Otwieraj drzwi powoli z boku za krawędzią słupka, dogaś fotele i podsufitkę. Zawsze otwórz i sprawdź bagażnik pod kątem butli LPG, kanistrów z paliwem oraz akumulatora 12V." },
          { title: "6. Dogaszanie TIC, odłączenie 12V i ochrona kratek", desc: "Sprawdź komorę, nadkola i okolice zbiornika paliwa kamerą TIC, odepnij czarny minus (-) na akumulatorze 12V i zabezpiecz kratki deszczowe przed spływem paliwa." },
        ]
      },
      {
        id: "ch-303-s2c",
        title: "Pożary pojazdów elektrycznych (EV) i hybrydowych - pełny protokół",
        type: "table",
        headers: ["Etap / objaw EV", "Na czym polega zagrożenie", "Prawidłowe działanie SAFD"],
        rows: [
          ["Rozpoznanie EV", "Brak wydechu, gniazdo ładowania, oznaczenia Hybrid/EV, brak hałasu silnika", "Załóż wysokie napięcie od pierwszej sekundy; odsuń kluczyk bezprzewodowy min. 5 m"],
          ["Thermal Runaway baterii", "Syczenie spod podłogi, gęsty biały/toksyczny dym (HF), strzały pojedynczych ogniw", "Nie podchodź blisko bez SCBA; nie gasisz baterii jednym szybkim strzałem"],
          ["Chłodzenie pakietu HV", "Ogniwa pod podłogą nagrzewają się ponownie mimo zgaszenia karoserii", "Zapewnij ciągłą wodę z hydrantu lub Tanker 88 i podawaj dużo wody pod podwozie na obudowę baterii"],
          ["Po zgaszeniu i izolacja", "Ryzyko wtórnego samozapłonu nawet po kilkudziesięciu minutach", "Obserwuj pakiet kamerą TIC przez 15-30 min; laweta ustawia auto w strefie izolacji min. 15 m od budynków i innych aut"],
        ]
      },
      {
        id: "ch-303-s2d",
        title: "Auta LPG/CNG, ciężarówki, autobusy i cysterny - kluczowe różnice",
        type: "list",
        items: [
          { label: "Zawór bezpieczeństwa PRD (LPG / CNG)", text: "Gdy słyszysz głośny świst lub widzisz ostry język ognia wychodzący spod bagażnika albo z dachu autobusu gazowego, działa zawór bezpieczeństwa upuszczający ciśnienie. Chłodź zbiornik dużą ilością wody z osłoniętej pozycji i NIE zdmuchuj samego płomienia z zaworu przed odcięciem gazu." },
          { label: "Ciężarówki i ciągniki siodłowe", text: "Posiadają po obu stronach ramy potężne zbiorniki oleju napędowego i bardzo duże opony o wysokim ciśnieniu - wybuch opony ciężarowej może poważnie zranić ratownika. Zawsze sprawdź manifest ładunku i tablice DOT." },
          { label: "Autobusy pasażerskie", text: "Priorytetem absolutnym jest szybka ewakuacja wszystkich pasażerów przez drzwi i wyjścia awaryjne oraz rozliczenie liczby osób przed wejściem z linią gaśniczą do tylnej komory silnika." },
          { label: "Cysterny paliwowe (BLEVE)", text: "Jeśli ogień obejmuje główny zbiornik paliwa lub gazu, wyznacz szeroki kordon ewakuacji według poradnika ERG, chroń sąsiednie obiekty z dystansu i wycofaj załogę przy gwałtownym wzroście dźwięku zaworu bezpieczeństwa." },
        ]
      },
      {
        id: "ch-303-s2e",
        title: "Gotowe meldunki radiowe dla pożaru pojazdu",
        type: "radio",
        items: [
          {
            label: "Dojazd na pożar samochodu",
            text: "Dispatch, tu Engine 46 na miejscu Kod 6 przy drodze stanowej. Samochód osobowy całkowicie objęty ogniem na poboczu, brak osób w środku. Blokujemy prawy pas pod kątem i podajemy linię 1.75\" w SCBA."
          },
          {
            label: "Rozpoznanie EV i prośba o wodę",
            text: "Dispatch od Engine 46: potwierdzono pożar baterii w pojeździe elektrycznym, ciągły dym spod podwozia. Prosimy o Tanker 88 lub wsparcie do ciągłego chłodzenia pakietu oraz policję do zamknięcia obu pasów."
          },
          {
            label: "Zakończenie akcji (Kod 4)",
            text: "Dispatch od Engine 46: pożar pojazdu ugaszony, akumulator 12V odpięty, brak gorących punktów na kamerze TIC. Sytuacja opanowana Kod 4, wracamy po sprzątnięciu jezdni i spisaniu raportu."
          }
        ]
      },
      {
        id: "ch-303-s3b",
        title: "Gdzie jest bateria EV i akumulator 12V?",
        type: "schematic",
        schematicId: "car_battery_disconnect",
        caption: "Pomarańczowych przewodów wysokiego napięcia nigdy nie dotykaj ani nie tnij!"
      },
      {
        id: "ch-303-s3",
        title: "Zagrożenia akumulatorowe, EV i cysterny",
        type: "alert",
        level: "danger",
        alertTitle: "Dlaczego podejście 45°, Thermal Runaway i BLEVE są tak groźne",
        items: [
          "Dlaczego podchodzisz do auta pod kątem 45°? Rozgrzane siłowniki maski, klapy bagażnika i zderzaków potrafią wystrzelić jak pociski prosto do przodu lub do tyłu - z rogu (45°) jesteś bezpieczny.",
          "Thermal Runaway (auto EV / hybryda): uszkodzona bateria litowo-jonowa sama się nagrzewa i zapala kolejne ogniwa, wydzielając silnie toksyczne gazy. Nawet po zgaszeniu płomienia może zapalić się ponownie po godzinie - dlatego lejemy dużo wody pod podwozie i kontrolujemy temperaturę kamerą TIC.",
          "BLEVE (cysterna / butla LPG): gdy zbiornik z gazem lub paliwem długo stoi w ogniu, ciśnienie w środku rozrywa go potężnym wybuchem. Przy płonącym zaworze PRD w autobusie CNG/LPG nie zdmuchuj płomienia przed odcięciem gazu, bo powstanie wybuchowa chmura!",
          "Zawsze pracuj w pełnym PPE i SCBA, nie dotykaj pomarańczowych kabli wysokiego napięcia i nie podpieraj auta pod baterią."
        ]
      }
    ]
  },
  {
    id: "ch-304",
    code: "304",
    groupId: "fire",
    title: "Pożary Lasów i Roślinności (Wildland / WUI)",
    shortTitle: "Pożary Lasów",
    badge: "CAL FIRE / LCES",
    summary: "Realia San Andreas (południowa Kalifornia): wpływ wiatru i stoku, system bezpieczeństwa LCES, sprzęt terenowy i obrona zabudowań WUI.",
    heroPhotoId: "wildfire_california",
    tags: ["pozary lasow", "wildland", "brush", "lces", "cal fire", "wui", "trawa", "wiatr", "pogoda", "mop up", "san andreas", "mount chiliad"],
    sourceIds: ["calfire", "nwcg_lces", "lacofd"],
    sections: [
      {
        id: "ch-304-s1",
        title: "System bezpieczeństwa LCES (obowiązkowy przed pracą na linii)",
        type: "schematic",
        schematicId: "lces_wildland",
        caption: "Lookouts, Communications, Escape Routes, Safety Zones (NWCG / CAL FIRE)"
      },
      {
        id: "ch-304-s1b",
        title: "LCES i podstawowe pojęcia leśne",
        type: "list",
        items: [
          { label: "L - Lookouts (Obserwatorzy)", text: "Strażak stojący wyżej z dobrym widokiem, który ostrzega załogę, gdy ogień zmienia kierunek lub przeskakuje wiatrem za plecy." },
          { label: "C - Communications (Łączność)", text: "Sprawdzone radio i wspólny kanał między załogą, obserwatorem, dowódcą i śmigłowcem Guardian." },
          { label: "E - Escape Routes (Drogi ewakuacji)", text: "Zawsze min. dwie znane, oczyszczone ścieżki ucieczki w dół stoku lub na spalony już teren." },
          { label: "S - Safety Zones (Strefy bezpieczeństwa)", text: "Duża, niepalna przestrzeń (np. szeroki asfalt, wypalony plac bez trawy), gdzie przeżyjesz bez sprzętu, jeśli ogień Cię otoczy." },
          { label: "Anchor Point (punkt zakotwiczenia)", text: "Bezpieczne miejsce (np. droga, potok, spalona ziemia), od którego ZACZYNASZ kopać pas mineralny - dzięki temu ogień nie obejdzie Cię od pleców." },
        ]
      },
      {
        id: "ch-304-s2",
        title: "Co napędza pożar w San Andreas",
        type: "list",
        items: [
          { label: "Wiatr (np. Santa Ana)", text: "Szybko zmienia kierunek frontu i przenosi żar (spotting) daleko przed linię ognia." },
          { label: "Ukształtowanie terenu", text: "Ogień biegnie znacznie szybciej pod górę i w wąskich kanionach (efekt kominowy)." },
          { label: "Pogoda i wilgotność", text: "Niska wilgotność i susza (Red Flag Warning) oznaczają ekstremalne tempo spalania suchych zarośli (chaparral)." },
          { label: "Strefa bezpieczeństwa", text: "Zasada orientacyjna NWCG: odległość od płomieni to min. 4x ich maksymalna wysokość (dla samego promieniowania cieplnego, większa przy wietrze/stoku)." },
        ]
      },
      {
        id: "ch-304-s3",
        title: "Działania w terenie i WUI",
        type: "cards",
        cols: 3,
        items: [
          { title: "Atak z ziemi i pas mineralny", photoId: "wildland_crew_line", badge: "Linia", desc: "Narzędziami (Pulaski, McLeod) zdzierasz trawę i ściółkę aż do gołej ziemi, aby ogień nie miał paliwa. W trudnym terenie pracują lekkie wozy Brush 4x4 z dowozem wody przez Tanker 88." },
          { title: "Wsparcie z powietrza", photoId: "wildland_air_drop", badge: "CAL FIRE / Air", desc: "Śmigłowce i samoloty zrzucają wodę lub retardant przed frontem ognia - oczyść strefę zrzutu z ludzi, bo uderzenie wody łamie konary." },
          { title: "Ochrona domów (WUI)", photoId: "wui_structure_protection", badge: "WUI", desc: "Najpierw sprawdź, czy masz drogę ucieczki dla wozu. Odsuń suche drewno i śmieci spod okien, zamknij drzwi/garaż - jeśli ogień jest silniejszy niż obrona, wycofaj się do Safety Zone." },
        ]
      },
      {
        id: "ch-304-s4",
        title: "Dogaszanie (Mop-Up) vs Cold Trailing",
        type: "text",
        content: [
          "Mop-Up to aktywne przekopywanie i obfite przelewanie wodą tlących się pni, korzeni i popiołu przy granicy pogorzeliska, żeby wiatr za godzinę nie rozdmuchał pożaru na nowo.",
          "Cold Trailing to ostrożne sprawdzenie granicy ognia gołą dłonią (zawsze bez pośpiechu nad ziemią) lub kamerą termowizyjną TIC, aby wykryć ukryte ciepłe miejsca pod popiołem."
        ]
      },
      {
        id: "ch-304-s5",
        title: "Atak bezpośredni (Direct) vs Pośredni (Indirect) w terenie",
        type: "table",
        headers: ["Metoda", "Kiedy stosujesz", "Na czym polega w praktyce"],
        rows: [
          ["Atak bezpośredni (Direct Attack)", "Płomienie niskie (poniżej ok. 1,2 m), słaby wiatr, bezpieczna strefa spalonej ziemi z boku", "Gaszenie krawędzi ognia bezpośrednio wodą z linii 1\" lub wykopywanie pasa mineralnego tuż przy linii spalania"],
          ["Atak pośredni (Indirect Attack)", "Wysokie płomienie, silny wiatr, strome kaniony lub ogień wchodzący w korony drzew", "Wycofanie ludzi na drogę lub szeroki grzbiet z przodu ognia i budowa szerokiego pasa mineralnego z bezpiecznym zapasem czasu"],
        ]
      },
      {
        id: "ch-304-s6",
        title: "Zasady zachowania strażaka na linii pożaru lasu",
        type: "list",
        items: [
          { label: "Nigdy nie trać łączności z Lookouts", text: "Strażak w wąwozie lub za grzbietem nie widzi zmiany wiatru za plecami - musisz słyszeć komunikaty obserwatora i mieć ustaloną ścieżkę do Safety Zone." },
          { label: "Uważaj na drzewa (Widowmakers) i staczające się pnie", text: "Wypalone od dołu pnie i gałęzie potrafią runąć bez ostrzeżenia. Jeśli pracujesz na zboczu, pilnuj kamieni i kłód mogących zjechać z góry." },
          { label: "Nawodnienie i ochrona przed udarem cieplnym", text: "Praca w terenie trwa długo i szybko odwadnia. Regularnie pij wodę, kontroluj partnera pod kątem zawrotów głowy i rób krótkie zmiany przy obronie domów WUI." },
        ]
      }
    ]
  }
];
