export const SEC1_CHAPTERS = [
  {
    id: "ch-101",
    code: "101",
    groupId: "admin",
    title: "Organizacja SAFD, Chain of Command i Stopnie",
    shortTitle: "Organizacja i Stopnie",
    badge: "Administracja",
    summary: "Struktura San Andreas Fire Department (Station 18 i Stacja 69), łańcuch dowodzenia, stopnie służbowe, stacje i uprawnienia zgodne z rolami Discord.",
    heroPhotoId: "fire_station",
    tags: ["safd", "station 18", "stacja 69", "beavers", "stopnie", "rangi", "chain of command", "dowodzenie", "dywizje", "struktura", "chief deputy", "assistant chief", "lieutenant of sar", "lieutenant of hazmat", "paramedic in charge", "certyfikowany paramedic", "pracownik cywilny", "drabina", "szkolenie z uzycia drabiny"],
    sourceIds: ["lafd", "lacofd", "nfpa_1710", "safd_rp"],
    sections: [
      {
        id: "ch-101-s1",
        title: "Czym jest SAFD - Station 18 i Stacja 69",
        type: "text",
        content: [
          "San Andreas Fire Department (SAFD) odpowiada za gaszenie pożarów, ratownictwo medyczne (EMS), ratownictwo techniczne, chemiczne (HAZMAT) oraz akcje poszukiwawczo-ratownicze (Search & Rescue) na terenie stanu San Andreas.",
          "Jednostka operuje ze stacji Station 18 (główna baza podręcznika, maskotka: Beavers) oraz Stacja 69. Obie obsługują wezwania miejskie, autostradowe oraz pożary terenów zielonych (WUI)."
        ]
      },
      {
        id: "ch-101-s1a",
        title: "Nasza remiza - Station 18",
        type: "photo_grid",
        cols: 2,
        items: [
          { photoId: "fire_station", label: "Budynek główny - SAFD Station 18" },
          { photoId: "station18_sign", label: "Tablica wjazdowa - San Andreas Fire Department Station 18" },
        ]
      },
      {
        id: "ch-101-s1b",
        title: "Jak wygląda zwykły dyżur (dla początkujących)",
        type: "steps",
        steps: [
          { title: "Wejście na służbę i przydział", desc: "Wchodzisz do remizy, meldujesz się w CAD/radiu, zakładasz mundur stacyjny i sprawdzasz na jaki wóz trafiasz.", photoId: "fire_station" },
          { title: "Szybki przegląd wozu i SCBA", desc: "Sprawdzasz ciśnienie w butli SCBA, alarm PASS, radio, latarkę, wodę i sprzęt w skrytkach wozu.", photoId: "equipment_inspection" },
          { title: "Wyjazd na alarm", desc: "Po sygnale od Dispatch ubierasz właściwe ubranie (bojówka do ognia/wypadku, stacyjny na EMS) i wyjeżdżasz w pasach.", photoId: "veh_fire_engine" },
          { title: "Powrót, sprzątanie i raport", desc: "Tankujesz wóz, uzupełniasz sprzęt/butle, wpisujesz krótki raport ze zdarzenia i omawiasz akcję z załogą.", photoId: "fire_crew_briefing" },
        ]
      },
      {
        id: "ch-101-s2",
        title: "Łańcuch dowodzenia (Chain of Command)",
        type: "alert",
        level: "warning",
        alertTitle: "Zasada bezwzględna",
        content: "Sprawy służbowe zgłaszasz zawsze do swojego bezpośredniego przełożonego. Pomijanie szczebli (np. pisanie od razu do Fire Chief z pominięciem Captaina) jest dopuszczalne wyłącznie w sprawach nadużyć przełożonego lub w sytuacji zagrożenia życia (MAYDAY)."
      },
      {
        id: "ch-101-s3",
        title: "Stopnie służbowe SAFD",
        type: "table",
        intro: "Oficjalna hierarchia stopni i ról SAFD zgodna ze strukturą serwera (od dowództwa Command po okres próbny i personel cywilny).",
        headers: ["Grupa", "Stopień / rola", "Główna odpowiedzialność"],
        rows: [
          ["Command", "Fire Chief", "Szef departamentu, polityka, awanse, decyzje końcowe"],
          ["Command", "Chief Deputy", "Główny zastępca Fire Chief, nadzór nad pracą całego departamentu"],
          ["Command", "Deputy Chief", "Zastępca szefa, nadzór nad operacjami i pionami specjalistycznymi"],
          ["Command", "Assistant Chief", "Asystent szefa, koordynacja działań operacyjnych i administracyjnych"],
          ["Command", "Battalion Chief", "Dowódca batalionu, przejmuje IC na dużych zdarzeniach"],
          ["Oficerowie stacji / sekcji", "Captain", "Dowódca stacji lub zmiany, nadzór nad wozami i załogą na akcji"],
          ["Oficerowie stacji / sekcji", "Lieutenant", "Zastępca dowódcy stacji, szkolenia, wsparcie IC"],
          ["Oficerowie stacji / sekcji", "Lieutenant Of SAR", "Dowódca sekcji Search & Rescue, koordynacja poszukiwań i ratownictwa"],
          ["Oficerowie stacji / sekcji", "Lieutenant Of HAZMAT", "Dowódca sekcji HAZMAT, nadzór nad akcjami chemicznymi i strefami"],
          ["Pion medyczny (EMS)", "Paramedic In Charge", "Dowódca medyczny akcji, nadzór nad zespołami EMS"],
          ["Pion medyczny (EMS)", "Certyfikowany Paramedic", "Ratownik medyczny z uprawnieniami ALS (EKG, leki, zaawansowane drogi)"],
          ["Kadra operacyjna", "Engineer", "Kierowca-operator pompy, drabiny i sprzętu na pojeździe"],
          ["Kadra operacyjna", "Firefighter/Paramedic", "Strażak z uprawnieniami Paramedic (działania gaśnicze i ALS)"],
          ["Kadra operacyjna", "Firefighter", "Pełnoprawny strażak - działania gaśnicze, techniczne i BLS"],
          ["Kadra operacyjna", "Probationary Firefighter", "Okres próbny, zawsze działa pod nadzorem starszego stopnia"],
          ["Wsparcie", "Pracownik cywilny", "Wsparcie administracyjne, techniczne i logistyczne bez wyjazdów bojowych"],
        ]
      },
      {
        id: "ch-101-s4",
        title: "Dywizje, stacje i uprawnienia",
        type: "cards",
        cols: 3,
        items: [
          { title: "Search & Rescue", badge: "SAR", desc: "Poszukiwania zaginionych, ratownictwo wysokościowe, wodne i górskie. Sekcją kieruje Lieutenant Of SAR." },
          { title: "HAZMAT", badge: "Chemiczne", desc: "Substancje niebezpieczne, wycieki, detekcja, strefy Hot/Warm/Cold i dekontaminacja. Nadzór: Lieutenant Of HAZMAT." },
          { title: "Emergency Medical Services", badge: "EMS", desc: "Zespoły medyczne BLS/ALS: Paramedic In Charge, Certyfikowany Paramedic oraz Firefighter/Paramedic." },
          { title: "Szkolenie z użycia drabiny", badge: "Certyfikat", desc: "Dodatkowe uprawnienie wymagane do bezpiecznej obsługi drabiny mechanicznej (Truck / Ladder Company)." },
          { title: "Station 18 i Stacja 69", badge: "Stacje", desc: "Przydziały stacyjne SAFD. Role na Discordzie określają przypisanie do remizy (oraz dostęp służbowy - rola Dostęp)." },
          { title: "Pracownik cywilny", badge: "Wsparcie", desc: "Zaplecze logistyczne, administracyjne i techniczne wspierające pracę obu stacji." },
        ]
      }
    ]
  },
  {
    id: "ch-102",
    code: "102",
    groupId: "admin",
    title: "Zasady Służby, Umundurowanie i Jurysdykcja",
    shortTitle: "Służba i Mundury",
    badge: "Regulamin",
    summary: "Najważniejsze zasady zachowania na służbie, aktualna szafka strojów SAFD (Class A/B/C oraz bojówki z SCBA lub bez) i obszar działania.",
    tags: ["zasady", "mundur", "uniform", "turnout", "strike", "jurysdykcja", "sluzba", "regulamin", "class a", "class b", "class c", "scba", "hazmat", "engine", "ladder", "rescue squad", "tanker", "paramedic", "probationary", "marine unit", "general purpose", "engineer", "fire marshals", "air ops", "instructors"],
    sourceIds: ["lafd", "safd_rp"],
    sections: [
      {
        id: "ch-102-s1",
        title: "Podstawowe zasady służby",
        type: "list",
        items: [
          { label: "Start służby", text: "Sprawdź status w CAD/radiu, dobierz właściwy mundur, wykonaj szybki przegląd wozu i SCBA." },
          { label: "Bezpieczeństwo przed szybkością", text: "Nie wyjeżdżaj bez pasów i bez potwierdzonego celu wezwania. Zero samowolnego self-dispatching na duże akcje bez zgody." },
          { label: "Dyscyplina i kultura", text: "Profesjonalne podejście do obywateli i innych służb. W sytuacjach konfliktowych załatwiaj sprawę przez przełożonego." },
          { label: "Koniec służby", text: "Zatankuj i odstaw pojazd do garażu, uzupełnij zużyty sprzęt, wpisz raport i zamelduj zejście ze służby na radiu." },
          { label: "System ostrzeżeń (Strike System)", text: "Typowe sankcje RP: ostrzeżenie słowne -> wpis/strike -> zawieszenie -> degradacja lub wydalenie (wg regulaminu serwera)." },
        ]
      },
      {
        id: "ch-102-s1b",
        title: "Jak wyglądają 3 główne rodzaje ubioru",
        type: "photo_grid",
        cols: 3,
        items: [
          { photoId: "honor_guard_ceremony", label: "Mundur stacyjny / galowy (Class A / B / C)" },
          { photoId: "ppe_turnout_gear", label: "Ubranie bojowe (z SCBA lub bez)" },
          { photoId: "eq_rotary_saw", label: "Strój roboczy na stacji / wyjazd techniczny (Station 18)" },
        ]
      },
      {
        id: "ch-102-s2",
        title: "Warianty strojów - kiedy wybrać co",
        type: "table",
        intro: "Wiele strojów w naszej szafce posiada warianty Class A / B / C oraz wersję bojową Z aparatem SCBA lub BEZ aparatu SCBA. Zawsze dobieraj zestaw adekwatny do wezwania.",
        headers: ["Wariant", "Kiedy używasz", "Uwagi"],
        rows: [
          ["Class A", "Uroczystości, awanse, wizyty oficjalne", "Mundur galowy"],
          ["Class B / C", "Dyżur na stacji, wyjazdy EMS, czynności służbowe bez zagrożenia ogniem", "Mundur stacyjny / koszula / polo"],
          ["Bojówka BEZ SCBA", "Wypadki drogowe, zabezpieczenie terenu, cięcie blachy bez dymu", "Pełna ochrona przed urazami, swoboda ruchu"],
          ["Bojówka Z SCBA", "Pożary budynków, pożary pojazdów, gęsty dym, gazy", "Obowiązkowo aparat oddechowy przed wejściem w dym"],
        ]
      },
      {
        id: "ch-102-s2b",
        title: "Szafka strojów SAFD w grze - kategorie i role",
        type: "table",
        intro: "Dokładny podział strojów dostępnych w szafce SAFD na serwerze.",
        headers: ["Kategoria", "Dostępne stroje w szafce", "Przeznaczenie / warianty"],
        rows: [
          ["Dowództwo (Command / Oficerowie)", "Fire Chief, Deputy Chief, Ass. Chief, Captain, Lieutenant", "Warianty Class A/B/C oraz bojówka (z SCBA lub bez)"],
          ["SPEC", "Hazmat", "Działania chemiczne i strefa skażona"],
          ["UNIT - Podstawowe wozy", "Engine, Ladder, Rescue Squad, Tanker", "Strój przypisany do załogi konkretnego typu wozu (z SCBA lub bez)"],
          ["UNIT - Medyczne i operacyjne", "Paramedic, Engineer, Probationary, General Purpose", "Zespół EMS, kierowca-operator, kadet na okresie próbnym, strój ogólny"],
          ["UNIT - Jednostki specjalne i szkolenie", "Marine Unit, Air Ops, Fire Marshals Off., Instructors", "Ratownictwo wodne, operacje lotnicze, dochodzenia pożarowe, instruktorzy"],
        ]
      },
      {
        id: "ch-102-s3",
        title: "Jurysdykcja San Andreas",
        type: "list",
        items: [
          { label: "Miasto Los Santos", text: "Gęsta zabudowa, wieżowce, port, lotnisko, stacje paliw. Krótkie czasy dojazdu, większa rola drabin (Truck) i hydrantów." },
          { label: "Blaine County i Paleto Bay", text: "Dłuższe dojazdy, rzadsza sieć hydrantów (ważne cysterny Water Tender), częste pożary lasów i wypadki na Route 68 / Great Ocean Hwy." },
          { label: "Autostrady i tereny górskie", text: "Współpraca z SAHP / LSSD / SASPR (zależnie od regulaminu serwera). W górach priorytetem są jednostki terenowe Brush i śmigłowiec." },
        ]
      }
    ]
  },
  {
    id: "ch-103",
    code: "103",
    groupId: "admin",
    title: "Wyposażenie Osobiste (PPE / SCBA) i Sprzęt",
    shortTitle: "Wyposażenie i SCBA",
    badge: "Sprzęt IRL",
    summary: "Wizualny przegląd wyposażenia strażaka: od ubrania bojowego i SCBA po narzędzia ręczne, kamerę termowizyjną i sprzęt hydrauliczny.",
    tags: ["wyposazenie", "ppe", "scba", "pass", "helm", "ubranie", "turnout", "halligan", "topor", "tic", "kamera", "detektor", "hydrauliczny", "rozpierak", "pila", "stabilizator", "podpora", "wentylator", "ppv", "motopompa", "pompa", "nosze", "narzedzia", "sprzet", "kominiarka", "rekawice", "buty", "latarka"],
    sourceIds: ["nfpa_1971", "nfpa_1500", "osha_fire"],
    sections: [
      {
        id: "ch-103-s1",
        title: "Schemat ubrania bojowego (PPE)",
        type: "schematic",
        schematicId: "ppe_diagram",
        caption: "Kompletny zestaw ochrony osobistej strażaka (Turnout / Bunker Gear)"
      },
      {
        id: "ch-103-s2",
        title: "Budowa aparatu SCBA i systemu PASS",
        type: "schematic",
        schematicId: "scba_diagram",
        caption: "SCBA (Self-Contained Breathing Apparatus) - powietrze sprężone, nie czysty tlen"
      },
      {
        id: "ch-103-s3",
        title: "Galeria wyposażenia - najważniejsze elementy",
        type: "cards",
        cols: 3,
        items: [
          { id: "eq-turnout", title: "Ubranie bojowe (Turnout Gear)", badge: "PPE", photoId: "ppe_turnout_gear", desc: "3 warstwy: ognioodporna zewnętrzna, membrana paroprzepuszczalna i podszewka termiczna. Chroni przed żarem i wodą." },
          { id: "eq-helmet", title: "Hełm strażacki", badge: "PPE", photoId: "fire_helmet", desc: "Chroni głowę przed uderzeniami, spadającymi elementami i ciepłem. Kolory często oznaczają funkcję (np. biały = dowódca)." },
          { id: "eq-gloves", title: "Rękawice, buty i kominiarka", badge: "PPE", photoId: "fire_gloves_boots", desc: "Rękawice dają pewny chwyt i barierę termiczną; buty mają podnosek i wkładkę antyprzebiciową; kominiarka Nomex/PBI osłania szyję i uszy." },
          { id: "eq-scba", title: "Aparat SCBA + maska", badge: "Oddech", photoId: "scba_pack", desc: "Nadciśnieniowy aparat powietrzny obowiązkowy w każdym dymie i środowisku IDLH. Zawsze sprawdź manometr i szczelność maski przed wejściem." },
          { id: "eq-pass", title: "System PASS", badge: "Alarm", photoId: "pass_alarm", desc: "Wbudowany w SCBA alarm bezruchu (ok. 30 s). Emituje głośny sygnał dźwiękowy i światło, by ratownicy odnaleźli nieprzytomnego kolegę." },
          { id: "eq-radio", title: "Radiostacja i latarka", badge: "Łączność", photoId: "fire_radio", desc: "Przenośne radio z mikrofonogłośnikiem (pod kurtką przeciw ciepłu) i latarka kątowa lub nahełmowa do pracy w zerowej widoczności." },
          { id: "eq-halligan", title: "Halligan + Topór (Irons)", badge: "Siłowe", photoId: "halligan_tool", desc: "Klasyczny zestaw do wyważania drzwi (Forcible Entry), rozbijania zamków, otwierania ścian i podważania elementów." },
          { id: "eq-axe", title: "Topór strażacki", badge: "Ręczne", photoId: "fire_axe", desc: "Wersja płaska (Flathead) współgra z Halliganem jako młot; wersja z dziobem (Pickhead) służy do otwierania dachów i sufitów." },
          { id: "eq-tic", title: "Kamera termowizyjna (TIC)", badge: "Rozpoznanie", photoId: "thermal_camera", desc: "Pokazuje różnice temperatur w dymie: pomaga znaleźć ukryte zarzewia ognia, poszkodowanych oraz przegrzane baterie EV." },
          { id: "eq-gas", title: "Detektor wielogazowy", badge: "Pomiar", photoId: "gas_detector", desc: "Mierzy m.in. CO, O2, H2S oraz LEL (dolną granicę wybuchowości). Obowiązkowy przy zgłoszeniach zapachu gazu i alarmach CO." },
          { id: "eq-hyd", title: "Rozpierak hydrauliczny (Jaws of Life)", badge: "Techniczne", photoId: "hydraulic_rescue_tool", desc: "Rozpieracze, nożyce i cylindry do otwierania drzwi, dachów i uwalniania poszkodowanych z rozbitych pojazdów." },
          { id: "eq-saw", title: "Piła ratownicza (tarczowa)", badge: "Cięcie", photoId: "eq_rotary_saw", desc: "Cięcie metalu, kłódek, bram garażowych, blachy i otworów wentylacyjnych w dachu." },
          { id: "eq-stabilizer", title: "Stabilizator pojazdu (Podpora)", badge: "Stabilizacja", photoId: "vehicle_stabilization", desc: "Teleskopowa podpora z pasem zapadkowym do zabezpieczenia rozbitego lub leżącego na boku auta przed cięciem." },
          { id: "eq-ppv", title: "Wentylator oddymiający (PPV)", badge: "Wentylacja", photoId: "eq_ppv_fan", desc: "Ustawiany przed wejściem do budynku, aby szybko wypchnąć dym po opanowaniu ognia (tylko na rozkaz dowódcy)." },
          { id: "eq-pump", title: "Motopompa przenośna", badge: "Woda", photoId: "eq_portable_pump", desc: "Przenośna pompa spalinowa do poboru wody ze zbiorników, stawów lub pompowania wody z zalanych pomieszczeń." },
          { id: "eq-stretcher", title: "Nosze ratownicze (EMS)", badge: "EMS", photoId: "eq_stretcher", desc: "Nosze na kółkach z blokadą do bezpiecznego transportu poszkodowanego do ambulansu." },
          { id: "eq-ems", title: "Torba medyczna EMS / AED", badge: "Medyczne", photoId: "medical_kit_ems", desc: "Podstawowy zestaw BLS: opatrunki, staza taktyczna, kołnierz, worek AMBU (BVM), tlen i defibrylator AED." },
        ]
      },
      {
        id: "ch-103-s4",
        title: "Kontrola i konserwacja - 3 złote zasady",
        type: "list",
        items: [
          "Na początku każdej zmiany sprawdź ciśnienie w butli SCBA, działanie PASS, baterię radia i latarki oraz czystość maski.",
          "Po pożarze przeprowadź wstępne spłukanie sadzy (Gross Decon) na zewnątrz i oddziel brudną bojówkę od kabiny wozu.",
          "Uszkodzony hełm, pęknięty wąż lub niesprawny SCBA natychmiast wycofaj z użycia i zgłoś dowódcy."
        ]
      }
    ]
  },
  {
    id: "ch-104",
    code: "104",
    groupId: "admin",
    title: "Flota Pojazdów SAFD",
    shortTitle: "Flota Pojazdów",
    badge: "16 typów",
    summary: "Podział ról wszystkich typów wozów SAFD bez wymyślania fikcyjnych parametrów pomp czy zbiorników. Zdjęcia przedstawiają naszą flotę z serwera i pojazdy referencyjne.",
    tags: ["pojazdy", "flota", "engine", "engine 46", "ladder", "ladder 7", "truck", "rescue", "heavy rescue", "battalion", "battalion 15", "command", "ofc", "st18", "brush", "wildland", "tender", "ambulance", "paramedic", "hazmat", "utility", "support", "air and light"],
    sourceIds: ["nfpa_1901", "nfpa_1710", "lafd", "lacofd", "calfire"],
    sections: [
      {
        id: "ch-104-s1",
        title: "Schemat podziału zadań floty",
        type: "schematic",
        schematicId: "apparatus_types",
        caption: "Kto za co odpowiada na miejscu zdarzenia"
      },
      {
        id: "ch-104-s2",
        title: "Szybka tabela pojazdów (wg wzoru USA / DOSARP)",
        type: "table",
        headers: ["Pojazd", "Znak", "Typowa obsada", "Główne zadanie"],
        rows: [
          ["Fire Engine (Engine 46)", "E46", "3-4 osoby", "Woda, pompa, linie gaśnicze, pierwsza pomoc BLS"],
          ["Ladder Truck (Ladder 7 - st.18)", "L7 / st.18", "4 osoby", "Drabina, wentylacja dachu, wyważanie drzwi, SAR"],
          ["Light Force / Task Force", "LF / TF", "Zespół", "Połączenie Trucka + Engine (LF) lub dodatkowego Engine (TF)"],
          ["Rescue / Heavy Rescue", "R18", "2-4 osoby", "Sprzęt hydrauliczny, stabilizacja, ratownictwo techniczne"],
          ["Brush / Wildland Engine", "BP / E3", "2-4 osoby", "Terenowy dojazd w góry i lasy, ochrona WUI"],
          ["Water Tender", "WT18", "1-2 osoby", "Dowóz dużej ilości wody tam, gdzie nie ma hydrantów"],
          ["Ambulance / Paramedic (RA)", "RA18 / M18", "2 osoby", "Transport medyczny BLS oraz zaawansowana pomoc ALS"],
          ["Battalion Chief (Battalion 15)", "B15", "1-2 osoby", "Dowódca batalionu, przejęcie IC, łączność i rozpoznanie"],
          ["Office of the Fire Chief (OFC ST18)", "OFC ST18", "1-2 osoby", "Pojazd dowódczy Office of the Fire Chief, koordynacja ICS"],
          ["HazMat Unit", "HM18", "2-4 osoby", "Wykrywanie i neutralizacja substancji niebezpiecznych"],
          ["Air & Light / Support / Utility", "AL / U / S", "1-2 osoby", "Butle SCBA, oświetlenie, logistyka i Rehab"],
        ]
      },
      {
        id: "ch-104-s3",
        title: "Przegląd pojazdów ze zdjęciami floty",
        type: "cards",
        cols: 3,
        items: [
          { id: "veh-fire-engine", title: "Fire Engine (Engine 46)", badge: "E46", meta: "Obsada: 3-4 osoby", photoId: "veh_fire_engine", desc: "Podstawowy wóz gaśniczy. Zabiera wodę, węże, prądownice i podstawowy sprzęt medyczny." },
          { id: "veh-ladder-truck", title: "Ladder Truck (Ladder 7 - st.18)", badge: "L7 / st.18", meta: "Obsada: 4 osoby", photoId: "veh_ladder_truck", desc: "Drabina mechaniczna do pracy na wysokości, wentylacji dachowej i akcji ratowniczych." },
          { id: "veh-truck-company", title: "Truck Company (Tiller)", badge: "T18", meta: "Obsada: 4 osoby", photoId: "veh_truck_company", desc: "Zwrotna drabina przegubowa do wąskich ulic. Nie ma dużej pompy - skupia się na wsparciu i otwieraniu." },
          { id: "veh-rescue-truck", title: "Rescue Truck", badge: "R18", meta: "Obsada: 2-4 osoby", photoId: "veh_rescue_truck", desc: "Szybki wóz techniczny na wypadki drogowe, stabilizację i uwalnianie poszkodowanych." },
          { id: "veh-heavy-rescue", title: "Heavy Rescue (US&R)", badge: "HR18", meta: "Obsada: 4 osoby", photoId: "veh_heavy_rescue", desc: "Ciężkie ratownictwo: katastrofy budowlane, wykopaliska, zawalenia i złożone wypadki ciężarówek." },
          { id: "veh-battalion", title: "Battalion Chief (Battalion 15)", badge: "B15", meta: "Obsada: 1-2 osoby", photoId: "veh_battalion_chief", desc: "Pickup dowódcy batalionu z radiostacjami i wyposażeniem ICS do przejęcia roli IC." },
          { id: "veh-command", title: "Office of the Fire Chief (OFC ST18)", badge: "OFC ST18", meta: "Obsada: 1-2 osoby", photoId: "veh_command_vehicle", desc: "Pojazd dowódczy Office of the Fire Chief do nadzoru i koordynacji dużych zdarzeń." },
          { id: "veh-brush", title: "Brush Truck", badge: "BP18", meta: "Obsada: 2 osoby", photoId: "veh_brush_truck", desc: "Lekki wóz 4x4 do szybkiego ataku w trudnym terenie, kanionach i na szlakach." },
          { id: "veh-wildland", title: "Wildland Fire Engine", badge: "Type 3", meta: "Obsada: 3-4 osoby", photoId: "veh_wildland_engine", desc: "Uterenowiony wóz gaśniczy (wzór CAL FIRE) do obrony zabudowań WUI i linii pożarowej." },
          { id: "veh-tender", title: "Water Tender", badge: "WT18", meta: "Obsada: 1-2 osoby", photoId: "veh_water_tender", desc: "Cysterna wodna do wahadłowego dowozu wody (Water Shuttle) poza miastem." },
          { id: "veh-ambulance", title: "Ambulance (BLS)", badge: "RA18", meta: "Obsada: 2 EMT", photoId: "veh_ambulance", desc: "Ambulans transportowy do podstawowego zabezpieczenia i przewozu pacjentów do szpitala." },
          { id: "veh-paramedic", title: "Paramedic Unit (ALS)", badge: "M18 / RA", meta: "Obsada: 2 Paramedic", photoId: "veh_paramedic_unit", desc: "Jednostka zaawansowanego ratownictwa medycznego (monitor EKG, leki, intubacja)." },
          { id: "veh-hazmat", title: "HazMat Unit", badge: "HM18", meta: "Obsada: specjaliści", photoId: "veh_hazmat_unit", desc: "Wóz chemiczny: kombinezony poziomu A/B, detektory, materiały sorpcyjne i dekontaminacja." },
          { id: "veh-utility", title: "Utility Vehicle", badge: "U18", meta: "Obsada: 1-2 osoby", photoId: "veh_utility_vehicle", desc: "Pickup logistyczny do przewozu sprzętu, paliwa, węży zapasowych i zabezpieczenia dróg." },
          { id: "veh-support", title: "Support / Rehab Unit", badge: "S18", meta: "Obsada: 1-2 osoby", photoId: "veh_support_vehicle", desc: "Wsparcie załóg przy długich akcjach: woda pitna, odpoczynek, chłodzenie i wymiana ubrań." },
          { id: "veh-air-light", title: "Air & Light Unit", badge: "AL18", meta: "Obsada: 1-2 osoby", photoId: "veh_air_light_unit", desc: "Mobilna sprężarka do napełniania butli SCBA i maszty oświetleniowe do nocnych akcji." },
        ]
      }
    ]
  }
];
