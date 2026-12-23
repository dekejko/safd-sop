export const SEC1_CHAPTERS = [
  {
    id: "ch-101",
    code: "101",
    groupId: "admin",
    title: "Organizacja SAFD, Chain of Command i Stopnie",
    shortTitle: "Organizacja i Stopnie",
    badge: "Administracja",
    summary: "Struktura San Andreas Fire Department (Station 18), łańcuch dowodzenia, stopnie służbowe i podział na dywizje. Konkretnie, bez zbędnego tekstu.",
    heroPhotoId: "fire_station",
    tags: ["safd", "station 18", "beavers", "stopnie", "rangi", "chain of command", "dowodzenie", "dywizje", "struktura"],
    sourceIds: ["lafd", "lacofd", "nfpa_1710", "safd_rp"],
    sections: [
      {
        id: "ch-101-s1",
        title: "Czym jest SAFD - Station 18",
        type: "text",
        content: [
          "San Andreas Fire Department (SAFD) odpowiada za gaszenie pożarów, ratownictwo medyczne (EMS), ratownictwo techniczne, chemiczne (HazMat) oraz akcje poszukiwawczo-ratownicze na terenie stanu San Andreas.",
          "Station 18 (maskotka: Beavers) to główna stacja operacyjna w tym podręczniku. Łączy szybkie reagowanie na wezwania miejskie, autostradowe oraz pożary terenów zielonych (WUI)."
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
        intro: "Układ wzorowany na amerykańskich departamentach (LAFD / DOSARP). Dokładna lista rang na serwerze może być uproszczona zgodnie z regulaminem.",
        headers: ["Grupa", "Stopień (EN)", "Główna rola"],
        rows: [
          ["High Command", "Fire Chief", "Szef departamentu, polityka, awanse, decyzje końcowe"],
          ["High Command", "Deputy Chief", "Zastępca szefa, nadzór nad operacjami i dywizjami"],
          ["Command", "Battalion Chief (I / II)", "Dowódca batalionu, przejmuje IC na dużych zdarzeniach"],
          ["Supervisory", "Captain (I / II)", "Dowódca stacji lub zmiany, nadzór nad wozami na akcji"],
          ["Supervisory", "Lieutenant", "Zastępca dowódcy stacji, szkolenia, wsparcie IC"],
          ["Specialist / Field", "Engineer / Apparatus Operator", "Kierowca-operator pompy, drabiny i sprzętu na wozie"],
          ["Specialist / Field", "Firefighter III / Paramedic (PIC)", "Ratownik medyczny ALS, dowodzi medycznie nad EMT"],
          ["Field Staff", "Firefighter II / Senior FF", "Doświadczony strażak, wspiera szkolenie młodszych"],
          ["Field Staff", "Firefighter I / EMT", "Podstawowe działania gaśnicze, techniczne i BLS"],
          ["Trainee", "Probationary Firefighter (Probie)", "Okres próbny, zawsze działa pod nadzorem starszego stopnia"],
        ]
      },
      {
        id: "ch-101-s4",
        title: "Dywizje i specjalizacje",
        type: "cards",
        cols: 3,
        items: [
          { title: "Fire Suppression", badge: "Podstawa", desc: "Gaszenie pożarów budynków, pojazdów i obiektów. Trzon załóg Engine i Truck." },
          { title: "EMS (BLS / ALS)", badge: "Medyczne", desc: "Ambulanse (RA) i zespoły ratownicze. Wyraźny podział na EMT (BLS) i Paramedic (ALS)." },
          { title: "Technical Rescue / USAR", badge: "Szkolenie", desc: "Wypadki ciężkie, ratownictwo wysokościowe, wodne, zawalenia i przestrzenie zamknięte." },
          { title: "Wildland / Brush", badge: "Teren", desc: "Pożary lasów, wzgórz i ochrona zabudowań na styku las-miasto (WUI)." },
          { title: "HazMat", badge: "Szkolenie", desc: "Substancje chemiczne, wycieki, dekontaminacja, detekcja i strefy bezpieczeństwa." },
          { title: "Training Division", badge: "Akademia", desc: "Szkolenia wstępne Probie, egzaminy praktyczne, certyfikacje i kontrola jakości." },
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
    summary: "Najważniejsze zasady zachowania na służbie, dobór umundurowania (bez chodzenia w bojówce bez powodu) oraz obszar działania.",
    tags: ["zasady", "mundur", "uniform", "turnout", "strike", "jurysdykcja", "sluzba", "regulamin"],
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
          { label: "Koniec służby", text: "Zatankuj i odstaw pojazd do garażu, uzupełnij zużyty sprzęt, wpisz raport i zamelduj zejście ze służby (10-7)." },
          { label: "System ostrzeżeń (Strike System)", text: "Typowe sankcje RP: ostrzeżenie słowne -> wpis/strike -> zawieszenie -> degradacja lub wydalenie (wg regulaminu serwera)." },
        ]
      },
      {
        id: "ch-102-s2",
        title: "Umundurowanie - co kiedy nosić",
        type: "table",
        intro: "Wzór amerykański (LSFD / LAFD): nie chodzimy cały dzień w pełnej bojówce (Turnout Gear) po stacji ani na zwykłe wizyty medyczne.",
        headers: ["Zestaw", "Kiedy używasz", "Uwagi"],
        rows: [
          ["Class A (Galowy)", "Uroczystości, pogrzeby, promocje, sądy", "Pełna kurtka, krawat, odznaka, czapka"],
          ["Class B / C (Stacyjny)", "Dyżur na stacji, wyjazdy BLS/EMS, kontrola", "Koszula lub polo SAFD, spodnie taktyczne, buty"],
          ["Turnout / Bunker Gear", "Pożary budynków/pojazdów, wypadki drogowe", "Obowiązkowy przy ogniu, dymie i cięciu blachy"],
          ["Wildland PPE (Żółty/Zielony)", "Pożary lasów, traw i zarośli (Brush)", "Lżejsze i oddychające - nigdy do wnętrza budynku"],
          ["Kamizelka odblaskowa ANSI", "Działania na drodze lub autostradzie", "Zawsze na zewnątrz pojazdu w ruchu (wyjątek: pożar)"],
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
    tags: ["wyposazenie", "ppe", "scba", "pass", "helm", "ubranie", "turnout", "halligan", "topor", "tic", "kamera", "detektor", "hydrauliczny", "narzedzia", "sprzet", "kominiarka", "rekawice", "buty", "latarka"],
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
          { id: "eq-hyd", title: "Sprzęt hydrauliczny (Jaws of Life)", badge: "Techniczne", photoId: "hydraulic_rescue_tool", desc: "Rozpieracze, nożyce i cylindry do wycinania drzwi, dachów i uwalniania poszkodowanych z rozbitych pojazdów." },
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
    summary: "Podział ról wszystkich typów wozów SAFD bez wymyślania fikcyjnych parametrów pomp czy zbiorników. Każde zdjęcie to rzeczywisty pojazd.",
    tags: ["pojazdy", "flota", "engine", "ladder", "truck", "rescue", "heavy rescue", "battalion", "command", "brush", "wildland", "tender", "ambulance", "paramedic", "hazmat", "utility", "support", "air and light"],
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
          ["Fire Engine (Pumper)", "E18", "3-4 osoby", "Woda, pompa, linie gaśnicze, pierwsza pomoc BLS"],
          ["Ladder / Truck Company", "T18", "4 osoby", "Drabina, wentylacja dachu, wyważanie drzwi, SAR"],
          ["Light Force / Task Force", "LF / TF", "Zespół", "Połączenie Trucka + Engine (LF) lub dodatkowego Engine (TF)"],
          ["Rescue / Heavy Rescue", "R18", "2-4 osoby", "Sprzęt hydrauliczny, stabilizacja, ratownictwo techniczne"],
          ["Brush / Wildland Engine", "BP / E3", "2-4 osoby", "Terenowy dojazd w góry i lasy, ochrona WUI"],
          ["Water Tender", "WT18", "1-2 osoby", "Dowóz dużej ilości wody tam, gdzie nie ma hydrantów"],
          ["Ambulance / Paramedic (RA)", "RA18 / M18", "2 osoby", "Transport medyczny BLS oraz zaawansowana pomoc ALS"],
          ["Battalion / Command Vehicle", "B18 / CM18", "1-2 osoby", "Dowodzenie akcją ICS, łączność, planowanie"],
          ["HazMat Unit", "HM18", "2-4 osoby", "Wykrywanie i neutralizacja substancji niebezpiecznych"],
          ["Air & Light / Support / Utility", "AL / U / S", "1-2 osoby", "Butle SCBA, oświetlenie, logistyka i Rehab"],
        ]
      },
      {
        id: "ch-104-s3",
        title: "Przegląd pojazdów ze zdjęciami IRL",
        type: "cards",
        cols: 3,
        items: [
          { id: "veh-fire-engine", title: "Fire Engine (Pumper)", badge: "E18", meta: "Obsada: 3-4 osoby", photoId: "veh_fire_engine", desc: "Podstawowy wóz gaśniczy. Zabiera wodę, węże, prądownice i podstawowy sprzęt medyczny." },
          { id: "veh-ladder-truck", title: "Ladder Truck", badge: "T18", meta: "Obsada: 4 osoby", photoId: "veh_ladder_truck", desc: "Drabina mechaniczna do pracy na wysokości, wentylacji dachowej i akcji ratowniczych." },
          { id: "veh-truck-company", title: "Truck Company (Tiller)", badge: "T18", meta: "Obsada: 4 osoby", photoId: "veh_truck_company", desc: "Zwrotna drabina przegubowa do wąskich ulic. Nie ma dużej pompy - skupia się na wsparciu i otwieraniu." },
          { id: "veh-rescue-truck", title: "Rescue Truck", badge: "R18", meta: "Obsada: 2-4 osoby", photoId: "veh_rescue_truck", desc: "Szybki wóz techniczny na wypadki drogowe, stabilizację i uwalnianie poszkodowanych." },
          { id: "veh-heavy-rescue", title: "Heavy Rescue (US&R)", badge: "HR18", meta: "Obsada: 4 osoby", photoId: "veh_heavy_rescue", desc: "Ciężkie ratownictwo: katastrofy budowlane, wykopaliska, zawalenia i złożone wypadki ciężarówek." },
          { id: "veh-battalion", title: "Battalion Chief Vehicle", badge: "B18", meta: "Obsada: 1-2 osoby", photoId: "veh_battalion_chief", desc: "SUV dowódcy batalionu z radiostacjami i tablicą dowodzenia ICS do przejęcia roli IC." },
          { id: "veh-command", title: "Command Vehicle", badge: "CM18", meta: "Obsada: 2+ osoby", photoId: "veh_command_vehicle", desc: "Mobilne centrum dowodzenia na wielogodzinne lub wieloagencyjne zdarzenia i pożary lasów." },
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
