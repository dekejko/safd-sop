export const SEC6_CHAPTERS = [
  {
    id: "ch-601",
    code: "601",
    groupId: "ops",
    title: "Sytuacyjne Wezwania Alarmowe",
    shortTitle: "Wezwania (16)",
    badge: "Szybkie karty",
    summary: "16 praktycznych kart najczęstszych wezwań: zgłoszenie, potrzebne jednostki, 4-5 krótkich kroków działania i gotowy meldunek radiowy.",
    tags: ["wezwania", "scenariusze", "interwencje", "pozar domu", "mieszkanie", "magazyn", "samochod", "stacja", "las", "trawa", "wypadek", "karambol", "rko", "nieprzytomny", "gaz", "co", "hazmat", "winda", "wysokosc", "sar", "katastrofa", "mci"],
    sourceIds: ["fema_nims", "usfa", "aha_cpr", "dot_erg", "safd_rp"],
    sections: [
      {
        id: "ch-601-s1",
        title: "Karty wezwań - pożary i HAZMAT",
        type: "callout_grid",
        items: [
          {
            id: "call-house", category: "Pożar budynku", priority: "Alarmowy", photoId: "residential_house_fire",
            title: "Pożar domu jednorodzinnego",
            dispatch: "Zgłoszenie o gęstym dymie z dachu domu mieszkalnego w Mirror Park.",
            units: ["E18", "T18", "RA18", "B18"],
            steps: ["Size-Up 360 i objęcie IC", "Podłączenie do hydrantu i linia gaśnicza", "Sprawdzenie czy ktoś jest w środku (2-In/2-Out)", "Wentylacja i kontrola poddasza kamerą TIC"],
            radio: "E18 na miejscu. Pożar domu jednorodzinnego, widoczny dym z dachu. Wykonuję 360, obejmuję Mirror Park IC."
          },
          {
            id: "call-apt", category: "Pożar budynku", priority: "Alarmowy", photoId: "highrise_fire",
            title: "Pożar mieszkania / wieżowca",
            dispatch: "Alarm pożarowy i dym z 4. piętra budynku wielorodzinnego na Alta St.",
            units: ["E18", "T18", "E19", "B18", "RA18"],
            steps: ["Ustal punkt dowodzenia w lobby", "Podziel klatki na bojową i ewakuacyjną", "Zasil pion hydrantowy (standpipe)", "Przeszukaj piętro pożaru i piętro wyżej"],
            radio: "B18 przejmuje Alta IC. Ogień ograniczony do mieszkania 402, trwa kontrola zadymienia na 5. piętrze."
          },
          {
            id: "call-wh", category: "Pożar przemysłowy", priority: "Krytyczny", photoId: "warehouse_fire",
            title: "Pożar magazynu",
            dispatch: "Ogień z dachu dużej hali magazynowej w Cypress Flats, brak informacji o osobach.",
            units: ["TF18", "B18", "RA18", "HM18"],
            steps: ["Sprawdź tablice NFPA 704 i manifest", "Wyznacz strefę zawalenia (Collapse Zone)", "Przy niepewnym dachu przejdź na obronę z zewnątrz", "Wezwij dodatkowe zasilanie wodne i wsparcie LSPD"],
            radio: "B18: tryb defensywny, wszystkie roty na zewnątrz strefy zawalenia. Proszę o drugi alarm i wsparcie policji."
          },
          {
            id: "call-car", category: "Pożar pojazdu", priority: "Alarmowy", photoId: "car_fire",
            title: "Pożar samochodu / pojazdu EV",
            dispatch: "Płonący samochód na poboczu w La Mesa, kierowca poza pojazdem.",
            units: ["E18", "LSPD/SAHP"],
            steps: ["Ustaw wóz blokujący pod kątem", "Potwierdź typ napędu (benzyna/LPG/EV)", "Natarcie 45 stopni w SCBA i kliny pod koła", "Przy EV: duże chłodzenie baterii i kontrola TIC"],
            radio: "E18 na miejscu. Auto osobowe w ogniu, brak osób w środku. Podajemy jedną linię, droga zwężona."
          },
          {
            id: "call-gas-st", category: "Krytyczny", priority: "Krytyczny", photoId: "gtav_gas_station",
            title: "Pożar stacji benzynowej",
            dispatch: "Płomień przy dystrybutorze na stacji przy Route 68, ludzie uciekają.",
            units: ["E18", "T18", "B18", "HM18", "LSSD"],
            steps: ["Użyj wyłącznika awaryjnego E-Stop z bezpiecznej strony", "Wyznacz duży perymetr i ewakuuj okolicę", "Użyj piany klasy B (nie rozchlapuj wody)", "Chłódź zbiorniki i cysternę z bezpiecznego dystansu"],
            radio: "Route 68 IC: strefa izolacji wokół stacji, E-Stop aktywny. Proszę o wsparcie LSSD do blokady drogi."
          },
          {
            id: "call-wild", category: "Wildland", priority: "Alarmowy", photoId: "wildfire_california",
            title: "Pożar lasu / trawy (WUI)",
            dispatch: "Szybko rosnący pożar zarośli przy zboczu Mount Chiliad przy silnym wietrze.",
            units: ["BP18", "E3", "WT18", "B18", "FIRE1"],
            steps: ["Ustanów LCES przed wejściem na linię", "Monitoruj kierunek wiatru i drogi odwrotu", "Chroń zagrożone domy (WUI)", "Po opanowaniu wykonaj dokładny Mop-Up"],
            radio: "BP18: front kieruje się na wschód pod wiatr. LCES ustawione, proszę o Water Tender i zrzut z powietrza."
          },
          {
            id: "call-gas", category: "HAZMAT", priority: "Priorytet", photoId: "gas_detector",
            title: "Wyciek gazu / alarm czujnika CO",
            dispatch: "Zapach gazu lub piszczący czujnik CO w budynku mieszkalnym w Paleto Bay.",
            units: ["E18", "RA18", "Utility"],
            steps: ["Podejście bez źródeł zapłonu (nie dzwoń dzwonkiem!)", "Wejście wyłącznie w SCBA z detektorem wielogazowym", "Ewakuuj mieszkańców i odetnij główny zawór", "Przewietrz i przekaż instalację pogotowiu gazowemu"],
            radio: "E18: wykryto podwyższone CO, budynek ewakuowany. Trwa przewietrzanie, czekamy na technika gazowego."
          },
          {
            id: "call-haz", category: "HAZMAT", priority: "Krytyczny", photoId: "hazmat_chemical_spill",
            title: "Wyciek substancji chemicznej",
            dispatch: "Rozlana nieznana substancja z beczek przy zakładzie w La Puerta.",
            units: ["E18", "HM18", "B18", "RA18", "LSPD"],
            steps: ["Zatrzymaj się pod wiatr i z góry", "Odczytaj tablice DOT/NFPA 704 lornetką i sprawdź ERG", "Wyznacz strefy Hot / Warm / Cold", "Nie wchodź do Hot Zone - poczekaj na HAZMAT Team"],
            radio: "HM18: ustanowiono strefy bezpieczeństwa pod wiatr. Trwa dekontaminacja wstępna, brak wejść do Hot Zone."
          },
        ]
      },
      {
        id: "ch-601-s2",
        title: "Karty wezwań - wypadki, EMT i ratownictwo",
        type: "callout_grid",
        items: [
          {
            id: "call-mvc", category: "Wypadek", priority: "Alarmowy", photoId: "vehicle_stabilization",
            title: "Wypadek drogowy / dachowanie",
            dispatch: "Auto na dachu w Banham Canyon, kierowca uwięziony w środku.",
            units: ["E18", "R18", "RA18", "LSSD"],
            steps: ["Zabezpiecz drogę i załóż kamizelkę ANSI", "Stabilizuj auto podporami (struts) i klinami", "Zabezpiecz szybę i pasażera, odłącz aku", "Wykonaj dostęp hydrauliczny i przekaż pacjenta EMT"],
            radio: "E18: pojazd stabilizowany, 1 osoba uwięziona, przytomna. R18 wykonuje dostęp przez tylne drzwi."
          },
          {
            id: "call-hwy", category: "Autostrada", priority: "Krytyczny", photoId: "highway_crash_blocking",
            title: "Karambol na autostradzie",
            dispatch: "Zderzenie kilku aut na Senora Freeway we mgle, liczne zgłoszenia.",
            units: ["E18", "R18", "RA18", "RA19", "B18", "SAHP"],
            steps: ["Ustaw pełną blokadę (blocking) + poproś SAHP o zamknięcie", "Szybka ocena liczby poszkodowanych (triage START)", "Wyznacz Staging Area dla kolejnych ambulansów", "Najpierw czerwoni pacjenci, potem żółci"],
            radio: "Senora IC: 5 pojazdów, 6 poszkodowanych (2 czerwonych). Proszę o zamknięcie pasa północnego przez SAHP."
          },
          {
            id: "call-cpr", category: "EMT", priority: "Krytyczny", photoId: "cpr_aed_training",
            title: "Nagłe zatrzymanie krążenia (RKO)",
            dispatch: "Mężczyzna ok. 55 lat upadł w Rockford Plaza, brak oddechu.",
            units: ["E18", "RA18 / M18"],
            steps: ["Oceń bezpieczeństwo i potwierdź brak oddechu/tętna", "Natychmiast zacznij uciski 100-120/min, 5-6 cm", "Podłącz AED jak najszybciej i wykonuj polecenia", "Zmieniaj osobę uciskającą co 2 min, przekaż ALS (MIST)"],
            radio: "E18 na miejscu. Pacjent nieprzytomny bez oddechu, rozpoczęto RKO i podłączono AED."
          },
          {
            id: "call-unresp", category: "EMT", priority: "Alarmowy", photoId: "ems_unconscious_care",
            title: "Osoba nieprzytomna / duszność",
            dispatch: "Zgłoszenie o silnej duszności lub nieprzytomnej osobie przy Legion Square.",
            units: ["RA18", "E18"],
            steps: ["Bezpieczeństwo miejsca (ostre przedmioty, agresja)", "Ocena c-ABCDE i drożności dróg oddechowych", "Pozycja ułatwiająca oddychanie + tlen wg wskazań", "Wezwij ALS/Paramedic przy pogorszeniu stanu"],
            radio: "RA18: pacjent z silną dusznością, przytomny. Podajemy tlen, prosimy o wsparcie Paramedica."
          },
          {
            id: "call-elev", category: "Techniczne", priority: "Priorytet", photoId: "elevator_rescue",
            title: "Osoba uwięziona w windzie",
            dispatch: "Dwie osoby utknęły między 2. a 3. piętrem w Arcadius Center.",
            units: ["T18", "E18"],
            steps: ["Utrzymaj kontakt głosowy z osobami w kabinie", "Odłącz zasilanie windy w maszynowni (LOTO)", "Sprawdź czy nie ma zagrożenia upadkiem do szybu", "Użyj klucza awaryjnego lub poczekaj na serwis wind"],
            radio: "T18: zasilanie wyłączone, osoby spokojne i bez obrażeń. Przystępujemy do bezpiecznego otwarcia drzwi."
          },
          {
            id: "call-rope", category: "Specjalistyczne", priority: "Krytyczny", photoId: "rope_rescue",
            title: "Osoba na wysokości",
            dispatch: "Pracownik wisi w uprzęży na konstrukcji budowlanej na ok. 30 m.",
            units: ["R18", "HR18", "T18", "RA18"],
            steps: ["Zabezpiecz teren pod obiektem", "Zadzwoń po zespół Rope Rescue / US&R", "Wdróż system dwulinowy (robocza + asekuracyjna)", "Po zdjęciu ocena EMT (ryzyko urazu wiszenia)"],
            radio: "HR18: system linowy rozstawiony, ratownik schodzi do poszkodowanego. EMT w gotowości na dole."
          },
          {
            id: "call-sar", category: "SAR", priority: "Priorytet", photoId: "mountain_sar_helicopter",
            title: "Poszukiwania zaginionej osoby",
            dispatch: "Turysta nie wrócił ze szlaku w Raton Canyon od wieczora.",
            units: ["BP18", "R18", "FIRE1", "LSSD / SASPR"],
            steps: ["Ustal ostatnie znane miejsce (LKP)", "Zbuduj Unified Command z LSSD / SASPR", "Wyślij szybkie patrole na szlaki i wsparcie śmigłowca", "Po odnalezieniu stabilizacja i ewakuacja"],
            radio: "Raton IC: zespół naziemny sprawdza północny szlak, śmigłowiec prowadzi przelot wzdłuż kanionu."
          },
          {
            id: "call-col", category: "Katastrofa", priority: "Krytyczny", photoId: "usar_rubble_rescue",
            title: "Katastrofa budowlana / MCI",
            dispatch: "Częściowe zawalenie ściany budynku w Murrieta Heights, możliwi ludzie pod gruzem.",
            units: ["TF18", "HR18", "B18", "RA18", "RA19", "LSPD"],
            steps: ["Wyznacz strefę zawalenia i ewakuuj gapie", "Zastosuj segregację START dla widocznych poszkodowanych", "Hasło ALL QUIET do nasłuchu zasypanych", "Nie wchodź pod niestabilny strop - wezwij US&R"],
            radio: "Murrieta IC: aktywacja MCI i zespołu US&R. Strefa zawalenia zabezpieczona, trwa segregacja START."
          },
        ]
      }
    ]
  },
  {
    id: "ch-602",
    code: "602",
    groupId: "ops",
    title: "Akademia SAFD i Szkolenia",
    shortTitle: "Akademia i Egzaminy",
    badge: "Szkolenie",
    summary: "Ścieżka szkolenia od Probationary Firefighter do samodzielnego strażaka oraz zakres egzaminu teoretycznego i praktycznego.",
    heroPhotoId: "div_instructors_academy",
    tags: ["akademia", "szkolenie", "probie", "egzamin", "teoria", "praktyka", "instruktor", "ftd"],
    sourceIds: ["nfpa_1001", "safd_rp"],
    sections: [
      {
        id: "ch-602-s0",
        title: "Ścieżka od Probationary do pełnego strażaka (4 kroki)",
        type: "steps",
        steps: [
          { title: "1. Poznanie stacji, wozów i mundurów", desc: "Zaczynasz od zapoznania się z Station 18 lub Stacja 69, łańcuchem dowodzenia (Chain of Command), doborem stroju (Class A/B/C vs bojówka) oraz pełnym przeglądem sprzętu (SCBA >=90%, alarm bezruchu PASS, radio, latarka i zawartość skrytek wozu)." },
          { title: "2. Trening praktyczny z instruktorem", desc: "Pod okiem instruktora (metoda 4 kroków NFPA 1041) ćwiczysz podstawy gaszenia, rozwijanie węży 1.75\" (linia ataku) i 5\" LDH (hydrant), łączność Clear Speech z kodami statusowymi (1, 2, 3, 4, 6, 7), stabilizację wraków i pierwszą pomoc BLS (3S + XABCDE)." },
          { title: "3. Egzamin teoretyczny i 5 arkuszy FTD", desc: "Zdajesz test ogólny w zakładce Szkolenia (30 pytań, wymagane minimum 80% czyli 24/30) oraz zaliczasz na żywo 5 praktycznych arkuszy FTD (wynik Pass lub spokojna poprawka Retest)." },
          { title: "4. Awans na Firefighter i wybór dywizji", desc: "Po pozytywnym odbiorze otrzymujesz pełny stopień Firefighter i możesz zdobywać specjalistyczne certyfikaty oraz wchodzić do dywizji (01-08: Apparatus & Drabina, SAR / US&R, HAZMAT, EMT Bureau, Air Ops, Marine Unit, Fire Marshals Office)." },
        ]
      },
      {
        id: "ch-602-s1",
        title: "Czego dokładnie musi nauczyć się Probie (Station 18 / Stacja 69)",
        type: "table",
        headers: ["Blok szkolenia", "Co sprawdzamy w praktyce", "Zaliczenie"],
        rows: [
          ["Podstawy i mundury", "Chain of Command, stopnie, dobór munduru (Class A/B/C vs bojówka) i kontrola wozu", "Rozmowa + checklista"],
          ["PPE i SCBA", "Szybkie ubranie bojówki, sprawdzenie butli (>=90%), maski, alarmu rezerwy i PASS", "Demonstracja na stacji"],
          ["Łączność i ICS", "Clear Speech + Kody 1, 2, 3, 4, 6, 7, Size-Up 360, CAN, PAR i MAYDAY LUNAR", "Ćwiczenie na radiu"],
          ["Gaśnictwo", "Klasy pożarów, hydrant 5\", linia 1.75\", ciśnienie 6-8 bar, zasada 2-In/2-Out", "Symulacja pożaru domu"],
          ["Wypadki drogowe", "Blocking 20-30°, stabilizacja pojazdu, odpinanie minusa (-) i zasady EV", "Symulacja MVC"],
          ["Podstawy medyczne BLS", "3S + c-ABCDE, staza, RKO 100-120/min, AED, SAMPLE i przekazanie MIST", "Scenariusz medyczny"],
          ["Dalsze specjalizacje (po awansie)", "Osobne certyfikaty: Drabina, SAR / US&R, HAZMAT, EMT Bureau, Air Ops, Marine, FMO", "Egzamin dywizyjny"],
        ]
      },
      {
        id: "ch-602-s1b",
        title: "Jak działają egzaminy i poprawka (Retest)",
        type: "list",
        items: [
          { label: "Egzamin teoretyczny (30 pytań)", text: "Wymagane minimum 80% poprawnych odpowiedzi (24 / 30). Pod każdym pytaniem po zakończeniu masz krótkie wyjaśnienie błędów." },
          { label: "Arkusze praktyczne FTD (5 modułów)", text: "Instruktor sprawdza na żywo: Basic Recruit, SCBA/PPE, Radio & ICS, Extrication/MVC oraz Final Probie Sign-Off." },
          { label: "Co jeśli dostaniesz Retest?", text: "To nie jest porażka - instruktor jasno tłumaczy błąd (szczególnie BHP), ćwiczysz dany element jeszcze raz i podchodzisz ponownie bez presji." },
        ]
      },
      {
        id: "ch-602-s1c",
        title: "Dalszy rozwój: 8 ścieżek dywizyjnych i certyfikatów",
        type: "table",
        headers: ["Nr", "Ścieżka", "Zakres obowiązków i uprawnień"],
        rows: [
          ["01", "Apparatus & Aerial Operations", "Obsługa autopompy w barach, dowóz wody Tanker 88 i drabina Ladder 7 (certyfikat)"],
          ["02", "Search & Rescue (SAR / US&R)", "Liny 2-linowe, gruzowisko ALL QUIET, przestrzenie zamknięte i ciężkie MVC"],
          ["03", "HAZMAT Division", "Wycieki chemii, NFPA 704, ERG, strefy Hot/Warm/Cold, Level A/B/C i Decon"],
          ["04", "EMT Bureau", "BLS vs ALS (Emergency Medical Technician), stany nagłe, segregacja START, tlenoterapia i raporty PCR"],
          ["05", "Air Operations", "Śmigłowiec Guardian, lądowiska LZ, wciągarka Hoist i zrzuty Bambi Bucket"],
          ["06", "Marine / Swiftwater Unit", "Ratownictwo wodne i portowe, zakaz bojówki w wodzie, rzutka Throw Bag"],
          ["07", "Fire Marshals Office (FMO)", "Dochodzenia popożarowe (V-pattern, Arson) oraz inspekcje ppoż. lokali"],
          ["08", "Training & Instructors Bureau", "Prowadzenie Akademii, metoda NFPA 1041, bezpieczeństwo poligonu i AAR"],
        ]
      },
      {
        id: "ch-602-s1d",
        title: "Najważniejsze pojęcia i kody, które musisz znać na start",
        type: "list",
        items: [
          { label: "Kody statusowe 1, 2, 3, 4, 6, 7", text: "Kod 1 = zwykła jazda bez sygnałów; Kod 2 = pilnie (same światła); Kod 3 = alarmowo (światła + syrena); Kod 4 = sytuacja opanowana / bezpiecznie; Kod 6 = przyjazd i działania na miejscu; Kod 7 = przerwa / poza służbą." },
          { label: "Clear Speech (Plain Text) i PTT", text: "Przez radio mówisz prostym, jednoznacznym językiem zamiast kodów 10 (wszystkie służby muszą rozumieć to samo), wciskając przycisk PTT na sekundę przed pierwszym słowem." },
          { label: "Size-Up 360° (strony A-B-C-D)", text: "Szybki obchód wokół budynku po przyjeździe: Alpha (front adresowy), dalej zgodnie z zegarem Bravo (lewa), Charlie (tył) i Delta (prawa)." },
          { label: "Meldunek CAN i sprawdzenie PAR", text: "CAN = Warunki (Conditions), Działania (Actions), Potrzeby (Needs). PAR = radiowe potwierdzenie liczby i bezpieczeństwa strażaków w Twojej rocie." },
          { label: "MAYDAY i LUNAR", text: "MAYDAY ogłasza się wyłącznie przy bezpośrednim zagrożeniu życia strażaka; podajesz kolejno Lokalizację, Jednostkę, Nazwisko, Zadanie/Powietrze i Zasoby (LUNAR), a reszta załóg milknie." },
          { label: "Zasada OSHA 2-In / 2-Out i priorytety RECEO-VS", text: "Do dymu (IDLH) wchodzą minimum dwie osoby w SCBA, gdy dwie gotowe czekają na zewnątrz (RIT). Priorytety: Ratowanie życia (Rescue) -> Ochrona sąsiednich obiektów -> Odcięcie ognia -> Gaszenie -> Dogaszanie (Overhaul)." },
          { label: "Podstawy medyczne (3S + XABCDE + MIST)", text: "Bezpieczeństwo sceny i rękawiczki (3S), najpierw masywny krwotok stazą (X) i oddech/RKO, a potem krótkie przekazanie pacjenta (Mechanizm, Obrażenia, Parametry, Zabiegi)." },
          { label: "Arkusze FTD (Pass / Retest)", text: "Praktyczne karty oceny u instruktora (5 modułów Probie): Pass oznacza bezpieczne zaliczenie, a Retest wskazuje konkretny błąd do spokojnego przećwiczenia przed następną próbą." },
        ]
      },
      {
        id: "ch-602-s2",
        title: "Jak uczyć się najszybciej w zakładce Szkolenia",
        type: "alert",
        level: "info",
        alertTitle: "Skorzystaj z interaktywnej zakładki Szkolenia",
        content: "W górnym menu kliknij 'Szkolenia'. Najpierw przerób 8 obrazkowych ścieżek dywizyjnych (48 lekcji, ściągawki, słowniczki, meldunki radiowe i mini-quizy), a następnie utrwal wiedzę z 45 fiszek i próbnego egzaminu (30 pytań, próg 80%)."
      }
    ]
  }
];
