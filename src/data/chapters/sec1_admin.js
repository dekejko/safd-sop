export const SEC1_CHAPTERS = [
  {
    id: "ch-101",
    code: "101",
    groupId: "admin",
    title: "Organizacja SAFD, Chain of Command i Stopnie",
    shortTitle: "Organizacja i Stopnie",
    badge: "Administracja",
    summary: "Struktura San Andreas Fire Department (Station 18 i Stacja 69), łańcuch dowodzenia, stopnie służbowe, stacje i uprawnienia operacyjne.",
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
        title: "Jak wygląda zwykły dyżur",
        type: "steps",
        steps: [
          { title: "Wejście na służbę i przydział", desc: "Wchodzisz do remizy, meldujesz gotowość na radiu i w systemie CAD, zakładasz mundur stacyjny (Class B/C lub roboczy) i sprawdzasz, do jakiego wozu zostałeś przydzielony (np. Engine 46, Ladder 7, Rescue 1).", photoId: "fire_station" },
          { title: "Szybki przegląd wozu i SCBA", desc: "Sprawdzasz ciśnienie w butli SCBA (min. 90%), czy alarm bezruchu PASS działa, czy radio i latarka są naładowane oraz czy na wozie jest woda, węże i apteczka. Sprzęt sprawdzasz zawsze przed wyjazdem, nigdy dopiero na miejscu pożaru.", photoId: "equipment_inspection" },
          { title: "Wyjazd na alarm", desc: "Po sygnale od Dispatch spokojnie i szybko dobierasz ubranie do rodzaju zdarzenia (pełna bojówka z SCBA do ognia/dymu, bojówka bez SCBA do wypadku drogowego, mundur stacyjny na EMS), wsiadasz i zapinasz pasy bezpieczeństwa.", photoId: "alarm_turnout" },
          { title: "Powrót, sprzątanie i raport", desc: "Po powrocie tankujesz wóz, uzupełniasz wodę, wymieniasz puste butle SCBA, suszysz węże i spłukujesz sadzę ze stroju. Po każdej akcji pożarniczej sporządzasz raport wraz ze zdjęciami w naszym systemie raportów (zakładka Raporty w SOP).", photoId: "fire_crew_briefing" },
        ]
      },
      {
        id: "ch-101-s2",
        title: "Łańcuch dowodzenia (Chain of Command)",
        type: "alert",
        level: "warning",
        alertTitle: "Zasada bezwzględna - do kogo najpierw iść",
        content: "Każdy ma jednego bezpośredniego przełożonego: Probationary i Firefighter zgłaszają sprawy do Lieutenant lub Captain, a Captain do Battalion Chief i wyżej (Command). Pomijanie szczebli (np. pisanie od razu do Fire Chief) jest dopuszczalne wyłącznie, gdy sprawa dotyczy nadużycia przełożonego albo w nagłym zagrożeniu życia (MAYDAY)."
      },
      {
        id: "ch-101-s3",
        title: "Stopnie służbowe SAFD",
        type: "table",
        intro: "Oficjalna hierarchia stopni i ról SAFD (od dowództwa Command po okres próbny i personel cywilny).",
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
          { title: "Station 18 i Stacja 69", badge: "Stacje", desc: "Przydziały stacyjne SAFD określają przypisanie do remizy, pełnione dyżury oraz dostęp do stref operacyjnych." },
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
          { label: "Obowiązkowe raportowanie", text: "Z każdej akcji pożarniczej musi zostać sporządzony raport wraz ze zdjęciami przez nasz system raportów w zakładce Raporty w SOP." },
          { label: "Koniec służby", text: "Zatankuj i odstaw pojazd do garażu, uzupełnij zużyty sprzęt, dopilnuj wpisania raportów ze zdjęciami w zakładce Raporty i zamelduj zejście ze służby na radiu." },
          { label: "System ostrzeżeń (Strike System)", text: "Kary dyscyplinarne SAFD: upomnienie słowne -> wpis dyscyplinarny (strike) -> zawieszenie -> degradacja lub wydalenie ze służby." },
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
          { photoId: "station18_workwear", label: "Strój roboczy na stacji / wyjazd techniczny (Station 18)" },
        ]
      },
      {
        id: "ch-102-s1c",
        title: "Zasada Stage Away - agresja, broń palna i niebezpieczne osoby",
        type: "alert",
        level: "danger",
        alertTitle: "Nie wjeżdżaj na niezabezpieczone miejsce przemocy",
        items: [
          "Gdy zgłoszenie dotyczy strzałów, broni białej, bójki, pobicia lub agresywnego tłumu, załoga SAFD zatrzymuje wóz 1-2 przecznice przed adresem (poza linią wzroku zagrożenia).",
          "Przez radio meldujesz do Dispatch: \"Stage Away\" i podajesz dokładną ulicę postoju. Światła i syrenę możesz wyciszyć na dojeździe, aby nie eskalować sytuacji.",
          "Załoga wchodzi na miejsce WYŁĄCZNIE po wyraźnym potwierdzeniu \"Kod 4 - miejsce zabezpieczone\" od LSPD lub LSSD. Bezpieczeństwo ratowników zawsze poprzedza wejście do pacjenta."
        ]
      },
      {
        id: "ch-102-s2",
        title: "Warianty strojów - kiedy wybrać co",
        type: "table",
        intro: "Nie musisz zgadywać w szatni: większość strojów ma wariant służbowy (Class A/B/C) oraz bojowy (z aparatem SCBA lub bez). Jeśli zgłoszenie mówi o dymie, ogniu lub nieznanym zapachu - zawsze bierzesz wersję z SCBA.",
        headers: ["Wariant", "Kiedy używasz", "Uwagi i przykład"],
        rows: [
          ["Class A", "Uroczystości, awanse, wizyty oficjalne", "Pełny mundur galowy - nie wyjeżdżasz w nim na pożar"],
          ["Class B / C", "Dyżur w remizie, wyjazdy EMS, przeglądy i patrole", "Wygodna koszula / polo stacyjne; brak ochrony przed ogniem i szkłem"],
          ["Bojówka BEZ SCBA", "Wypadki drogowe, zabezpieczenie drogi, cięcie blachy bez dymu", "Chroni przed szkłem, ostrym metalem i chłodem, nie krępuje ruchów"],
          ["Bojówka Z SCBA", "Pożary budynków, aut, garaży, gęsty dym, wycieki gazu", "Maska + butla obowiązkowe przed wejściem w każdy dym i atmosferę IDLH"],
        ]
      },
      {
        id: "ch-102-s2b",
        title: "Katalog umundurowania SAFD - kategorie i role",
        type: "table",
        intro: "Podział zestawów umundurowania dostępnych w szatni SAFD dla poszczególnych stopni, sekcji i załóg.",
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
          { label: "Autostrady i tereny górskie", text: "Współpraca z SAHP / LSSD / SASPR zgodnie z właściwością terytorialną. W górach priorytetem są jednostki terenowe Brush i śmigłowiec." },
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
    badge: "Sprzęt",
    summary: "Wizualny przegląd wyposażenia strażaka: od ubrania bojowego i SCBA po narzędzia ręczne, kamerę termowizyjną i sprzęt hydrauliczny.",
    tags: ["wyposazenie", "ppe", "scba", "pass", "helm", "kolory helmow", "helmet colors", "ubranie", "turnout", "halligan", "topor", "tic", "kamera", "detektor", "hydrauliczny", "rozpierak", "pila", "stabilizator", "podpora", "wentylator", "ppv", "motopompa", "pompa", "nosze", "r1", "torba r1", "narzedzia", "sprzet", "kominiarka", "rekawice", "buty", "latarka"],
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
        id: "ch-103-s2a",
        title: "Jak działa butla SCBA w praktyce",
        type: "list",
        items: [
          { label: "Ile naprawdę masz powietrza?", text: "Na etykiecie butli może być napisane 45 minut, ale w ciężkim wysiłku (bieganie, dym, stres) realny czas pracy to ok. 20-30 minut. Dlatego zawsze planujesz wyjście z zapasem." },
          { label: "Kiedy włącza się alarm rezerwy?", text: "Gdy ciśnienie spadnie do ok. 33% (jedna trzecia butli), aparat zaczyna głośno piszczeć lub wibrować. To sygnał do NATYCHMIASTOWEGO wyjścia z budynku, a nie kończenia pokoju." },
          { label: "Co to jest system PASS?", text: "Mały czujnik na uprzęży SCBA. Jeśli strażak nie rusza się przez ok. 30 sekund, PASS uruchamia bardzo głośną syrenę i błyski, dzięki którym koledzy znajdą go w gęstym dymie." },
          { label: "Dlaczego robimy Gross Decon i Clean Cab?", text: "Sadza na bojówce zawiera toksyczne i rakotwórcze związki. Spłukanie ubrania wodą po wyjściu z ognia (Gross Decon) i niepakowanie brudnego stroju do kabiny wozu (Clean Cab) chronią zdrowie całej załogi." },
        ]
      },
      {
        id: "ch-103-s2b",
        title: "Kolory hełmów (Helmet Colors - tradycja USA)",
        type: "table",
        intro: "Kolor hełmu pozwala natychmiast rozpoznać rolę i szczebel dowodzenia na miejscu zdarzenia.",
        headers: ["Kolor hełmu", "Stopień / rola", "Zastosowanie"],
        rows: [
          ["Czarny / Żółty", "Firefighter / Probationary Firefighter", "Załoga bojowa, strażacy operacyjni oraz kadeci na okresie próbnym"],
          ["Czerwony / Pomarańczowy", "Captain / Lieutenant", "Oficerowie stacji, dowódcy zastępów i sekcji (w tym SAR / HAZMAT)"],
          ["Biały", "Chief / Command", "Dowództwo departamentu (Fire Chief, Chief Deputy, Deputy Chief, Assistant Chief, Battalion Chief)"],
        ]
      },
      {
        id: "ch-103-s3",
        title: "Galeria wyposażenia - najważniejsze elementy",
        type: "cards",
        cols: 3,
        items: [
          { id: "eq-turnout", title: "Ubranie bojowe (Turnout Gear)", badge: "PPE", photoId: "ppe_turnout_gear", desc: "3 warstwy: ognioodporna zewnętrzna, membrana paroprzepuszczalna i podszewka termiczna. Chroni przed żarem i wodą." },
          { id: "eq-helmet", title: "Hełm strażacki i maska", badge: "PPE", photoId: "fire_helmet", desc: "Hełm chroni głowę przed uderzeniami i żarem, a maska oddechowa zapewnia szczelność w zadymieniu (kolory oznaczają funkcję)." },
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
          { id: "eq-ems", title: "Torba medyczna R1 / EMS / AED", badge: "Medyczne", photoId: "medical_kit_ems", desc: "Zestaw R1 / BLS: opatrunki, staza taktyczna, kołnierz, worek AMBU (BVM), tlen i defibrylator AED." },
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
    badge: "9 wozów + EMS",
    summary: "Aktualna flota pojazdów SAFD: 9 jednostek gaśniczych, ratowniczych, dowódczych i lotniczych oraz planowane karetki EMS (wkrótce).",
    tags: ["pojazdy", "flota", "engine", "engine 46", "ladder", "ladder 7", "tanker", "tanker 88", "rescue", "rescue 1", "squad 8", "command post", "ofc", "st18", "battalion", "battalion 15", "guardian", "air ops", "smiglowiec", "karetka", "ambulans", "ems", "hazmat"],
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
        id: "ch-104-s1b",
        title: "Karetki EMS w drodze",
        type: "alert",
        level: "info",
        alertTitle: "Aktualizacja floty",
        content: "Karetki EMS (BLS / ALS) dojdą do floty SAFD w ramach kolejnej dostawy pojazdów transportowych."
      },
      {
        id: "ch-104-s2",
        title: "Szybka tabela pojazdów floty SAFD",
        type: "table",
        headers: ["Pojazd", "Znak", "Typowa obsada", "Główne zadanie"],
        rows: [
          ["Fire Engine (Engine 46)", "ENGINE 46", "3-4 osoby", "Woda, pompa, węże, prądownice i pierwsza pomoc BLS"],
          ["Ladder Truck (Ladder 7 - st.18)", "LADDER 7 / st.18", "4 osoby", "Drabina mechaniczna, wentylacja dachu, wyważanie drzwi, SAR"],
          ["Tanker (Tanker 88)", "TANKER 88", "1-2 osoby", "Cysterna wodna do wahadłowego dowozu wody poza miastem i w lasach"],
          ["Heavy Rescue (Rescue 1)", "RESCUE 1", "2-4 osoby", "Sprzęt hydrauliczny, podpory stabilizacyjne, piły, oświetlenie i US&R"],
          ["HazMat / Rescue Squad (Squad 8)", "SQUAD 8", "2-4 osoby", "Zdarzenia chemiczne (HazMat), wycieki, detekcja gazów i wsparcie techniczne"],
          ["Command Post (Command Post ST18)", "COMMAND ST18", "2+ osoby", "Mobilne centrum dowodzenia ICS na duże i długotrwałe akcje"],
          ["Office of the Fire Chief (OFC ST18)", "OFC ST18", "1-2 osoby", "Pojazd dowódczy Office of the Fire Chief (nadzór i koordynacja Command)"],
          ["Battalion Chief (Battalion 15)", "BATTALION 15", "1-2 osoby", "Szybki dojazd, rozpoznanie i przejęcie roli Incident Commander (IC)"],
          ["Air Ops Helicopter (Guardian)", "GUARDIAN / AIR OPS", "2-3 osoby", "Poszukiwania górskie (SAR), rozpoznanie pożarów lasów i wsparcie z powietrza"],
          ["Ambulance / Karetka EMS (wkrótce)", "EMS (wkrótce)", "2 ratowników", "Zabezpieczenie medyczne i transport poszkodowanych (BLS / ALS)"],
        ]
      },
      {
        id: "ch-104-s3",
        title: "Przegląd pojazdów ze zdjęciami floty",
        type: "cards",
        cols: 3,
        items: [
          {
            id: "veh-fire-engine",
            title: "Fire Engine (Engine 46)",
            badge: "ENGINE 46",
            meta: "Obsada: 3-4 osoby",
            photoId: "veh_fire_engine",
            desc: "Podstawowy wóz gaśniczy. Zabiera wodę, pompę, węże, prądownice i podstawowy sprzęt BLS.",
            equipment: [
              'Węże 1.75" (Attack Line), 2.5" oraz 5" LDH + prądownice i rozdzielacz Wye',
              "Klucz hydrantowy oraz gaśnica przenośna",
              "Aparaty SCBA z maskami, zapasowe butle oraz system PASS",
              "Halligan + topór (Irons), kamera termowizyjna (TIC) i detektor wielogazowy",
              "Torba medyczna R1 / EMS, staza taktyczna, worek AMBU (BVM), tlen i AED",
              "Pachołki drogowe, kamizelki ANSI, radiostacje i latarki"
            ],
            mustCheck: [
              "Poziom wody w zbiorniku głównym oraz poprawna praca zaworów i manometrów pompy",
              "Ciśnienie w każdej butli SCBA (min. 90%), test alarmu bezruchu PASS i czystość masek",
              "Naładowana bateria w kamerze TIC, detektorze wielogazowym, radiach i latarkach",
              "Komplet węży poprawnie zwiniętych bez przetarć oraz gotowość torby R1 i AED"
            ]
          },
          {
            id: "veh-ladder-truck",
            title: "Ladder Truck (Ladder 7 - st.18)",
            badge: "LADDER 7 / st.18",
            meta: "Obsada: 4 osoby",
            photoId: "veh_ladder_truck",
            desc: "Wóz z drabiną mechaniczną do pracy na wysokości, wentylacji dachowej, wyważania drzwi i SAR.",
            equipment: [
              "Drabina mechaniczna z podporami stabilizacyjnymi oraz podkładami",
              "Halligan + topór (Irons), piła ratownicza (tarczowa) i wentylator oddymiający (PPV)",
              "Aparaty SCBA z zapasowymi butlami, system PASS i kamera termowizyjna (TIC)",
              "Liny robocze i asekuracyjne oraz uprzęże do podstawowej asekuracji",
              "Torba medyczna R1 / EMS, staza taktyczna, AED i gaśnica przenośna",
              "Pachołki drogowe, kamizelki ANSI, radiostacje i latarki"
            ],
            mustCheck: [
              "Sprawność podpór hydraulicznych drabiny, stan podkładów i panelu sterowania",
              "Poziom paliwa oraz sprawność rozruchu piły tarczowej i wentylatora PPV",
              "Ciśnienie w butlach SCBA (min. 90%), test PASS i pełna bateria kamery TIC",
              "Obecność zestawu Irons (Halligan + topór) oraz nieuszkodzonych lin w skrytce"
            ]
          },
          {
            id: "veh-tanker",
            title: "Tanker (Tanker 88)",
            badge: "TANKER 88",
            meta: "Obsada: 1-2 osoby",
            photoId: "veh_water_tender",
            desc: "Cysterna wodna do wahadłowego dowozu dużych ilości wody tam, gdzie brakuje hydrantów (poza miastem, lasy).",
            equipment: [
              'Węże zasilające 5" LDH, 2.5" oraz lekkie linie leśne 1" / 1.5"',
              "Sprzęt dowozu wody, zbiornik przenośny i klucz hydrantowy",
              "Motopompa przenośna do poboru wody ze zbiorników otwartych",
              "Narzędzia leśne (Pulaski, McLeod) i gaśnica przenośna",
              "Aparat SCBA, pachołki drogowe, kamizelki ANSI, radiostacja i latarka",
              "Podstawowa torba medyczna R1 / EMS"
            ],
            mustCheck: [
              "Pełne napełnienie zbiornika wody oraz szczelność zaworu zrzutowego",
              "Obecność i stan zbiornika przenośnego oraz węży 5\" LDH w skrytkach",
              "Sprawność motopompy przenośnej (paliwo i stan węży ssawnych)",
              "Zapas narzędzi leśnych (Pulaski, McLeod) i naładowana radiostacja"
            ]
          },
          {
            id: "veh-rescue1",
            title: "Heavy Rescue (Rescue 1)",
            badge: "RESCUE 1",
            meta: "Obsada: 2-4 osoby",
            photoId: "veh_heavy_rescue",
            desc: "Ciężki wóz ratownictwa technicznego: sprzęt hydrauliczny, podpory stabilizacyjne, piły, oświetlenie i akcje US&R.",
            equipment: [
              "Rozpierak i nożyce hydrauliczne (Jaws of Life) oraz cylindry rozpierające",
              "Stabilizatory pojazdu (podpory) i komplet klinów pod koła",
              "Piła ratownicza (tarczowa), Halligan + topór (Irons) i wentylator PPV",
              "Liny robocze i asekuracyjne, uprzęże, trójnóg ratowniczy i ochrona krawędzi",
              "Aparaty SCBA, zapasowe butle, kamera TIC i detektor wielogazowy",
              "Torba medyczna R1 / EMS, kołnierz, deska, nosze, staza, tlen i AED",
              "Pachołki drogowe, kamizelki ANSI, radiostacje i latarki"
            ],
            mustCheck: [
              "Sprawność hydrauliki (rozpierak, nożyce, przewody lub akumulatory) bez wycieków",
              "Pełny komplet podpór stabilizacyjnych i klinów w skrytkach bocznych",
              "Stan lin, uprzęży, karabinków i trójnogu - zero przetarć i zabrudzeń chemicznych",
              "Kalibracja i bateria detektora wielogazowego, kamery TIC oraz ciśnienie w butlach SCBA"
            ]
          },
          {
            id: "veh-squad8",
            title: "HazMat / Rescue Squad (Squad 8)",
            badge: "SQUAD 8",
            meta: "Obsada: 2-4 osoby",
            photoId: "veh_hazmat_unit",
            desc: "Wóz specjalistyczny do zdarzeń chemicznych (HazMat), wycieków, detekcji gazów oraz wsparcia ratownictwa technicznego.",
            equipment: [
              "Kombinezony HazMat Level A / Level B i szczelne rękawice chemiczne",
              "Detektory wielogazowe (CO, O2, H2S, LEL) i kamera termowizyjna (TIC)",
              "Poradnik ERG, lornetka do odczytu tablic DOT / NFPA 704 i taśma strefowa",
              "Zestaw dekontaminacyjny (baseny, prysznic wstępny, worki na skażony sprzęt)",
              "Aparaty SCBA z zapasowymi butlami, system PASS oraz Halligan + topór (Irons)",
              "Torba medyczna R1 / EMS, tlen medyczny, pachołki drogowe i kamizelki ANSI"
            ],
            mustCheck: [
              "Szczelność i kompletność kombinezonów Level A / B (brak rozdarć, sprawne zamki)",
              "Włączone testy i pełna bateria detektorów wielogazowych oraz obecność poradnika ERG",
              "Zapas taśmy strefowej (Hot/Warm/Cold), zestawu dekontaminacyjnego i worków na odpady",
              "Ciśnienie w butlach SCBA (min. 90%) oraz gotowość lornetki w kabinie"
            ]
          },
          {
            id: "veh-command-post",
            title: "Command Post (Command Post ST18)",
            badge: "COMMAND ST18",
            meta: "Obsada: 2+ osoby",
            photoId: "veh_command_vehicle",
            desc: "Mobilne centrum dowodzenia ICS na duże, długotrwałe i wieloagencyjne akcje (łączność, planowanie, sztab).",
            equipment: [
              "Tablica dowodzenia ICS / ewidencji ratowników (Accountability / PAR)",
              "Kamizelki funkcyjne IC i Safety Officer",
              "Radiostacje taktyczne (zapasowe baterie) i lornetka",
              "Poradnik ERG oraz mapy sektorów i dokumentacja raportowa",
              "Gaśnica przenośna, torba medyczna R1 / EMS i AED",
              "Pachołki drogowe, kamizelki ANSI i latarki"
            ],
            mustCheck: [
              "Zapasowe baterie i sprawna łączność na wszystkich radiostacjach sztabowych",
              "Czysta tablica dowodzenia ICS, markery oraz komplet kamizelek IC / Safety",
              "Obecność aktualnego poradnika ERG, lornetki i zestawu do prowadzenia PAR",
              "Gotowość torby R1, AED i gaśnicy w bagażniku pojazdu"
            ]
          },
          {
            id: "veh-ofc",
            title: "Office of the Fire Chief (OFC ST18)",
            badge: "OFC ST18",
            meta: "Obsada: 1-2 osoby",
            photoId: "veh_ofc_chief",
            desc: "Pojazd dowódczy Office of the Fire Chief (najwyższe dowództwo Command) do nadzoru i koordynacji akcji.",
            equipment: [
              "Kamizelka dowódcy IC oraz przenośna tablica dowodzenia ICS",
              "Radiostacje taktyczne i lornetka do zdalnego rozpoznania",
              "Poradnik ERG i dokumentacja operacyjna",
              "Aparat SCBA, bojówka dowódcza z białym hełmem",
              "Torba medyczna R1 / EMS, staza taktyczna, AED i gaśnica przenośna",
              "Kamizelki odblaskowe ANSI, pachołki drogowe i latarka"
            ],
            mustCheck: [
              "Naładowane radiostacje, latarka oraz gotowy zestaw dokumentów i poradnik ERG",
              "Ciśnienie w butli SCBA i kompletność ubrania bojowego w bagażniku",
              "Obecność kamizelki IC, lornetki, gaśnicy oraz sprawdzonej torby R1 z AED"
            ]
          },
          {
            id: "veh-battalion",
            title: "Battalion Chief (Battalion 15)",
            badge: "BATTALION 15",
            meta: "Obsada: 1-2 osoby",
            photoId: "veh_battalion_chief",
            desc: "Pickup dowódcy batalionu do szybkiego dojazdu, rozpoznania i przejęcia roli Incident Commander (IC).",
            equipment: [
              "Tablica dowodzenia ICS / PAR i kamizelki IC oraz Safety Officer",
              "Kamera termowizyjna (TIC), detektor wielogazowy i lornetka",
              "Poradnik ERG oraz radiostacje taktyczne",
              "Pełna bojówka, biały hełm, aparat SCBA z zapasową butlą i PASS",
              "Torba medyczna R1 / EMS, staza taktyczna, tlen, AED i gaśnica przenośna",
              "Pachołki drogowe, taśma strefowa, kamizelki ANSI i latarka"
            ],
            mustCheck: [
              "Czysta tablica dowodzenia ICS z markerami i komplet kamizelek funkcyjnych w bagażniku",
              "Bateria w kamerze TIC, detektorze wielogazowym, radiostacjach i latarce",
              "Ciśnienie w butli SCBA (min. 90%) oraz sprawny alarm bezruchu PASS",
              "Zapas pachołków, taśmy strefowej, poradnik ERG oraz stan torby R1 i AED"
            ]
          },
          {
            id: "veh-guardian",
            title: "Air Ops Helicopter (Guardian)",
            badge: "GUARDIAN / AIR OPS",
            meta: "Obsada: 2-3 osoby",
            photoId: "veh_air_guardian",
            desc: "Śmigłowiec ratowniczy SAFD Air Ops do poszukiwań górskich (SAR), rozpoznania pożarów lasów i wsparcia z powietrza.",
            equipment: [
              "Radiostacje lotnicze / taktyczne oraz lornetka do rozpoznania",
              "Kamera termowizyjna (TIC) do poszukiwań osób i wykrywania zarzewi",
              "Liny ratownicze, uprzęże oraz podstawowy zestaw do ewakuacji SAR",
              "Torba medyczna R1 / EMS, staza taktyczna, tlen medyczny i AED",
              "Kamizelki PFD (przy lotach nad wodą) i gaśnica przenośna",
              "Latarki i elementy oznaczenia punktu lądowiska LZ"
            ],
            mustCheck: [
              "Łączność radiowa na kanale ziemia-powietrze oraz naładowane baterie w TIC",
              "Kompletność i stan lin ratowniczych, uprzęży oraz kamizelek PFD",
              "Zabezpieczona torba R1, zapas tlenu medycznego, staza i sprawny AED",
              "Wolny przedział ładunkowy bez luźnych przedmiotów grożących zaczepieniem"
            ]
          },
          {
            id: "veh-ambulance",
            title: "Ambulance / Karetka EMS (wkrótce)",
            badge: "EMS (wkrótce)",
            meta: "Obsada: 2 ratowników",
            photoId: "veh_ambulance",
            desc: "Karetki pogotowia (BLS / ALS) do zabezpieczenia i transportu poszkodowanych - w planach wdrożenia do floty SAFD.",
            equipment: [
              "Nosze ratownicze (EMS), deska ortopedyczna i kołnierze szyjne",
              "Torba medyczna R1 / EMS, staza taktyczna, opatrunki i worek AMBU (BVM)",
              "Tlen medyczny (butle główna i przenośna) oraz defibrylator AED",
              "Monitor / defibrylator ALS i torba leków (WYŁĄCZNIE dla Paramedic)",
              "Radiostacje, latarki, kamizelki ANSI i gaśnica przenośna"
            ],
            mustCheck: [
              "Ciśnienie w butlach tlenu medycznego (główna i przenośna) oraz drożność reduktora",
              "Sprawność i bateria monitora ALS / AED, zapas elektrod i staz taktycznych",
              "Uzupełnione opatrunki, rękawiczki oraz czystość i blokada noszy ratowniczych",
              "Plomba i termin ważności zestawu leków (kontrola przez Certyfikowanego Paramedic)"
            ]
          },
        ]
      }
    ]
  }
];
