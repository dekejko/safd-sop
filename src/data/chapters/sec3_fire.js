export const SEC3_CHAPTERS = [
  {
    id: "ch-301",
    code: "301",
    groupId: "fire",
    title: "Podstawy Pożarnictwa i Sprzęt Wodny",
    shortTitle: "Podstawy i Woda",
    badge: "Fizyka ognia",
    summary: "Czworościan spalania, klasy pożarów USA (NFPA), flashover vs backdraft, kolory hydrantów (NFPA 291) oraz podstawowy sprzęt wodny.",
    tags: ["pozar", "spalanie", "trojkat", "czworoscian", "klasy pozarow", "flashover", "backdraft", "dym", "gasnica", "hydrant", "waz", "pradownica", "woda", "promieniowanie", "konwekcja", "przewodzenie"],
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
        title: "Flashover vs Backdraft - kluczowe różnice",
        type: "table",
        headers: ["Cecha", "Flashover (Rozgorzenie)", "Backdraft (Ciąg wsteczny)"],
        rows: [
          ["Przyczyna", "Gwałtowne zapalenie się wszystkich powierzchni od wysokiej temperatury", "Nagły dopływ tlenu do nagrzanych, niedotlenionych gazów"],
          ["Objawy", "Ciemny dym, płomienie pod sufitem (rollover), skokowy wzrost ciepła", "Pulsujący żółto-brązowy dym, gorące szyby, brak widocznego ognia"],
          ["Działanie", "Chłodzenie gazów pożarowych i wycofanie przed pełnym rozgorzeniem", "Nie otwieraj gwałtownie drzwi; wentylacja od góry lub kontrola otworu"],
        ]
      },
      {
        id: "ch-301-s4",
        title: "Hydranty, węże i prądownice",
        type: "cards",
        cols: 3,
        items: [
          { title: "Hydranty USA (NFPA 291)", photoId: "fire_hydrant", badge: "Woda", desc: "Kolor nasady/czapki wskazuje orientacyjną wydajność przepływu w USA: niebieski = bardzo wysoka, zielony = dobra, pomarańczowy = średnia, czerwony = niska." },
          { title: "Węże pożarnicze", photoId: "fire_hose", badge: "Linie", desc: "Linie gaśnicze (attack lines) służą do bezpośredniego gaszenia w środku; grube węże zasilające (LDH) doprowadzają wodę z hydrantu do pompy." },
          { title: "Prądownice i gaśnice", photoId: "fire_extinguisher", badge: "Natarcie", desc: "Prądownica (nozzle) zmienia kształt strumienia (zwarty/rozproszony mgłowy). Gaśnicę przenośną obsługujesz wg zasady PASS (wyciągnij zawleczkę, celuj, naciśnij, zamiataj)." },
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
        id: "ch-302-s2",
        title: "Kto co robi: Engine vs Truck",
        type: "cards",
        cols: 2,
        items: [
          { title: "Engine Company (Główna siła gaśnicza)", badge: "E18", photoId: "veh_fire_engine", desc: "Zabezpiecza wodę z hydrantu, rozwija linie gaśnicze, wchodzi gasić pożar i chroni zagrożone pomieszczenia." },
          { title: "Truck Company (Wsparcie i ratownictwo)", badge: "T18", photoId: "fire_ventilation_roof", desc: "Wyważa drzwi (forcible entry), przeszukuje pomieszczenia, prowadzi wentylację (okna/dach), stawia drabiny i kontroluje media." },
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
        id: "ch-303-s3",
        title: "Zagrożenia akumulatorowe w EV - pamiętaj",
        type: "alert",
        level: "danger",
        alertTitle: "Thermal Runaway i ponowny zapłon",
        items: [
          "Zawsze pracuj w pełnym PPE i SCBA (gazy z baterii Li-Ion są silnie toksyczne).",
          "Ugaszony płomień nie oznacza końca - uszkodzona bateria potrafi zapalić się ponownie po wielu minutach lub godzinach.",
          "Nie dotykaj pomarańczowych przewodów wysokiego napięcia i nie podnoś/nie podpieraj pojazdu bezpośrednio pod pakietem baterii."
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
          { title: "Atak z ziemi i woda", photoId: "wildland_crew_line", badge: "Linia", desc: "Budowa pasa mineralnego (Pulaski, McLeod), lekkie wozy Brush 4x4, dowóz wody przez Water Tender." },
          { title: "Wsparcie z powietrza", photoId: "wildland_air_drop", badge: "CAL FIRE / Air", desc: "Śmigłowce i samoloty zrzucają wodę lub retardant przed frontem ognia - oczyść strefę zrzutu z ludzi." },
          { title: "Ochrona domów (WUI)", photoId: "wui_structure_protection", badge: "WUI", desc: "Odsunięcie paliw spod okien, sprawdzenie dróg ucieczki dla wozu, decyzja czy obiekt jest bezpieczny do obrony." },
        ]
      },
      {
        id: "ch-304-s4",
        title: "Dogaszanie (Mop-Up)",
        type: "text",
        content: "Po zatrzymaniu frontu dokładnie przelej tlące się pnie i korzenie przy granicy pogorzeliska oraz sprawdź strefę dotykiem lub kamerą termowizyjną (Cold Trailing), żeby wiatr nie rozdmuchał ognia ponownie."
      }
    ]
  }
];
