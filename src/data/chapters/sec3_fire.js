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
        title: "Etapy gaszenia samochodu i otwieranie zablokowanej maski",
        type: "steps",
        steps: [
          { title: "Natarcie pod kątem 45 stopni i schłodzenie opon", desc: "Podejdź z rogu pojazdu (45°), podaj wodę w kierunku komory silnika oraz podwozia. Schłodź opony i przestrzeń pod autem, uważając na pękające felgi/amortyzatory i spływające paliwo." },
          { title: "Otwieranie zablokowanej maski (Halligan + szczelina)", desc: "Gdy linka maski stopi się w ogniu, nie szarp jej gołymi rękami. Podważ róg maski lub atrapę chłodnicy Halliganem i w szczelinę podawaj krótkie strzały wody z linii 1.75\", aby zbić płomień zanim w pełni uniesiesz maskę." },
          { title: "Zbicie ognia w kabinie i bagażniku", desc: "Otwieraj drzwi powoli, osłaniając twarz za krawędzią dachu. Ugaś tapicerkę i sprawdź bagażnik (często jest tam butla LPG lub kanister paliwa)." },
          { title: "Kontrola zbiornika paliwa i TIC", desc: "Zbadaj spód auta oraz okolice korka wlewu kamerą termowizyjną TIC, zabezpiecz rozlany olej/paliwo przed spływem do kanalizacji i odłącz czarny minus (-) na akumulatorze 12V." },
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
      }
    ]
  }
];
