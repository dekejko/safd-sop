export const CAT12_ARTICLES = [
  {
    id: "cat12-czym-jest-hazmat",
    categoryId: "cat-12",
    code: "12.1",
    title: "Czym jest HazMat? (Hazardous Materials & Poziomy Wyszkolenia)",
    shortTitle: "Czym jest HazMat?",
    badge: "Podstawy • OSHA / NFPA 470",
    standardType: "real",
    tags: ["HazMat", "hazardous materials", "OSHA", "HAZWOPER", "Awareness", "Operations", "Technician", "materiały niebezpieczne"],
    summary:
      "HazMat (Hazardous Materials) to wszelkie substancje chemiczne, biologiczne, radiologiczne lub wybuchowe, które mogą zagrażać życiu, zdrowiu, mieniu lub środowisku. Zgodnie z OSHA HAZWOPER (29 CFR 1910.120) kluczowy jest ścisły podział ról między poziomami Awareness, Operations i Technician.",
    photoId: "veh_hazmat_unit",
    basicInfo: [
      "Materiałem niebezpiecznym może być benzyna w cysternie, chlor w basenie miejskim, amoniak w chłodni, nawozy sztuczne w magazynie rolniczym, nieznana beczka przy autostradzie albo środek chemiczny po wypadku ciężarówki w dokach Los Santos.",
      "W amerykańskim systemie bezpieczeństwa (OSHA 29 CFR 1910.120(q)(6)) ratowników ściśle dzielą uprawnienia wynikające ze szkolenia. Żaden strażak bez odpowiedniego certyfikatu nie może przekroczyć granic swoich kompetencji — zwłaszcza wchodzić do Strefy Gorącej (Hot Zone)!",
      "Poziom Awareness (świadomość): rozpoznaj zagrożenie z bezpiecznej odległości, NIE dotykaj, zabezpiecz teren i wezwij specjalistyczne siły. Poziom Operations (operacyjny — typowy dla załóg Engine/Truck): działania obronne (defensive) z zewnątrz źródła wycieku — izolacja, ewakuacja, podstawowe tamowanie z daleka i wsparcie dekontaminacji.",
      "Poziom Technician (technik HazMat — specjalistyczny HazMat Team): wyłącznie ci ratownicy mogą wchodzić do Strefy Gorącej w specjalistycznym kombinezonie (Level A/B), wykonywać pomiary z bliska oraz prowadzić działania ofensywne (offensive) — uszczelnianie, przepompowywanie i neutralizację."
    ],
    purpose:
      "Wprowadzenie podstawowych zasad bezpieczeństwa przy materiałach niebezpiecznych oraz jednoznaczne rozgraniczenie uprawnień Awareness, Operations i Technician.",
    whenToUse: [
      "Przy każdym podejrzeniu wycieku substancji chemicznej, paliwa, gazu, dymu o nietypowym zapachu/kolorze lub obecności tablic ostrzegawczych.",
      "Jako pierwsza reguła szkoleniowa w Akademii SAFD Station 18 przed dopuszczeniem do jakichkolwiek interwencji HazMat."
    ],
    equipment: [
      { name: "Lornetka", note: "Podstawowe narzędzie poziomu Awareness do odczytu tablic z bezpiecznej odległości" },
      { name: "ERG 2024 (Emergency Response Guidebook)", note: "Poradnik wstępnych działań i odległości izolacji" },
      { name: "Radiotelefon i taśma izolacyjna", note: "Szybkie wezwanie HazMat Team i zabezpieczenie strefy" }
    ],
    flowchart: {
      title: "Podział ról według poziomu wyszkolenia OSHA",
      nodes: [
        { id: "hm1", label: "Podejrzenie materiału niebezpiecznego", type: "start", detail: "Zatrzymaj się pod wiatr i wyżej (upwind, uphill)." },
        { id: "hm2", label: "Jaki jest Twój poziom przeszkolenia?", type: "decision", yesTo: "hm3", noTo: "hm4" },
        { id: "hm3", label: "HazMat Technician (uprawniony Team)", type: "process", detail: "Możliwe wejście do Hot Zone w Level A/B po decyzji IC i przy Backup Team." },
        { id: "hm4", label: "Awareness / Operations (Engine, Truck, Patrol)", type: "warning", detail: "ZAKAZ wejścia do Hot Zone! Tylko rozpoznanie z daleka, izolacja, ewakuacja i obrona." },
        { id: "hm5", label: "Koordynacja ze specjalistycznym HazMat Team", type: "end", detail: "Przekaż zebrane informacje, kierunek wiatru i granice stref." }
      ]
    },
    steps: [
      {
        title: "Stosuj złotą zasadę: Rozpoznaj i nie wchodź",
        desc: "Zawsze zatrzymuj pojazd pod wiatr (upwind) i wyżej (uphill). Zamiast podbiegać do rozlania, najpierw sprawdź otoczenie lornetką."
      },
      {
        title: "Respektuj granicę Awareness / Operations vs Technician",
        desc: "Załoga zwykłego wozu Engine (Awareness/Operations) nie zakłada stroju Level A ani nie biegnie zakręcać zaworu na pękniętej cysternie z nieznanym gazem."
      },
      {
        title: "Ostrzeż innych i wezwij HazMat Team",
        desc: "W meldunku radiowym jasno określ, że zdarzenie może mieć charakter HazMat, aby kolejne jednostki nie wjechały prosto w chmurę toksyczną."
      }
    ],
    table: {
      caption: "Porównanie poziomów wyszkolenia HazMat (OSHA 29 CFR 1910.120)",
      headers: ["Poziom", "Kto najczęściej posiada", "Do czego uprawnia", "Czego NIE wolno robić"],
      rows: [
        ["Awareness", "Policja, patrol, rekruci, służby miejskie", "Rozpoznanie z daleka, izolacja wstępna, powiadomienie", "Zbliżanie się, dotykanie, wchodzenie w strefę wycieku"],
        ["Operations", "Załogi Engine / Truck / Rescue (SAFD)", "Działania obronne (defensive) z zewnątrz, ewakuacja, podstawowa dekontaminacja", "Wejście do Hot Zone w celu uszczelnienia wycieku"],
        ["Technician", "Specjalistyczny HazMat Team", "Działania ofensywne w Hot Zone (Level A/B), pomiary, zamykanie wycieku", "Działanie solo bez zespołu asekuracyjnego (Backup) i Decon"]
      ]
    },
    safety: {
      level: "danger",
      title: "Zero wyjątków dla nieprzeszkolonych strażaków",
      items: [
        "Standardowy strój strukturalny (turnout gear) oraz aparat SCBA nie zapewniają wystarczającej ochrony przed wieloma oparami żrącymi i toksycznymi przenikającymi przez skórę!",
        "Nieprzeszkolony ratownik, który wbiegnie do Strefy Gorącej (Hot Zone) bez HazMat Team, najczęściej staje się kolejną ofiarą."
      ]
    },
    rpExample: {
      title: "Powstrzymanie pochopnego podejścia do wycieku chemicznego",
      dispatch: "Dispatch: Engine 18, zgłoszona rozbita furgonetka przy magazynach w dokach Los Santos. Z tyłu cieknie zielonkawa ciecz i czuć ostry zapach.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 stopping 300 feet upwind and uphill. Visible placards and vapor cloud — operations level only. We are NOT approaching the vehicle. Isolating area and requesting HazMat Team and additional Engine for decon corridor.”"
      ],
      narrative: [
        "Załoga Engine 18 zachowuje się wzorowo zgodnie z poziomem Operations: zatrzymuje wóz daleko pod wiatr, ostrzega inne pojazdy i czeka na HazMat Team.",
        "Nikt nie wysiada z wozu z gaśnicą, aby 'zobaczyć, co wycieka'."
      ],
      rpNote: "Świadome powstrzymanie się przed wejściem do Hot Zone w RP bywa trudniejsze niż bohaterska akcja — ale właśnie to odróżnia realistyczną straż od filmu akcji."
    },
    commonMistakes: [
      "Wjechanie pojazdem prosto w nieznaną mgłę lub chmurę oparów bez rozpoznania.",
      "Przekonanie, że strój bojowy strażaka chroni przed wszystkimi chemikaliami i kwasami.",
      "Wysyłanie załogi Engine (poziom Operations) do zakręcania zaworu w środku Hot Zone."
    ],
    relatedIds: ["cat12-izolacja-strefy", "cat12-strefa-goraca", "cat12-wspolpraca-hazmat-team"],
    sourceIds: ["osha_hazwoper", "dot_erg", "safd_rp"]
  },
  {
    id: "cat12-klasy-dot",
    categoryId: "cat-12",
    code: "12.2",
    title: "Rodzaje materiałów niebezpiecznych (9 klas DOT)",
    shortTitle: "9 klas DOT",
    badge: "Klasyfikacja • U.S. DOT",
    standardType: "real",
    tags: ["DOT", "9 klas", "Explosives", "Gases", "Flammable", "Oxidizers", "Toxic", "Radioactive", "Corrosive", "Miscellaneous", "tabela"],
    summary:
      "Departament Transportu USA (U.S. DOT) dzieli wszystkie materiały niebezpieczne w transporcie na 9 podstawowych klas (Hazard Classes 1–9). Znajomość numerów klas i kolorów tablic pozwala natychmiast ocenić główne ryzyko jeszcze z dużej odległości.",
    photoId: "hazmat_tanker_placard",
    basicInfo: [
      "System 9 klas DOT obowiązuje na amerykańskich drogach, kolejach i lotniskach — w tym na autostradach stanu San Andreas (Great Ocean Hwy, Route 68, Olympic Freeway) oraz w porcie Los Santos.",
      "Każda klasa posiada odrębny numer (cyfra na dole rombu ostrzegawczego), charakterystyczny kolor tła i symbol graficzny. Część klas ma podklasy (divisions), np. 2.1 (gazy palne) vs 2.3 (gazy trujące).",
      "Uwaga: numer klasy wskazuje główne zagrożenie, ale niektóre substancje mają zagrożenia wtórne (subsidiary hazards), np. materiał może być jednocześnie łatwopalny i toksyczny albo żrący i utleniający."
    ],
    purpose:
      "Szybkie przyporządkowanie zaobserwowanej tablicy lub ładunku do odpowiedniej klasy zagrożeń i wstępnych działań ochronnych.",
    whenToUse: [
      "Podczas rozpoznania z bezpiecznej odległości każdego wypadku ciężarówki, cysterny lub wagonu.",
      "Podczas inspekcji przemysłowych i magazynów w porcie oraz strefie przemysłowej."
    ],
    equipment: [
      { name: "Lornetka", note: "Odczyt cyfry klasy na dole rombu i symbolu graficznego" },
      { name: "ERG 2024", note: "Szybkie sprawdzenie przewodnika pomarańczowego po klasie lub numerze UN" }
    ],
    flowchart: {
      title: "Rozpoznanie klasy DOT na miejscu zdarzenia",
      nodes: [
        { id: "d1", label: "Zauważony romb ostrzegawczy (placard)", type: "start", detail: "Odczyt z bezpiecznej odległości pod wiatr." },
        { id: "d2", label: "Czy jest widoczny 4-cyfrowy numer UN/NA?", type: "decision", yesTo: "d3", noTo: "d4" },
        { id: "d3", label: "Sprawdź w żółtej sekcji ERG 2024", type: "process", detail: "Najdokładniejszy sposób identyfikacji substancji." },
        { id: "d4", label: "Sprawdź klasę (1–9) i kolor tablicy", type: "process", detail: "Użyj tabeli przewodników z okładki ERG (Guide 111 dla nieznanych)." },
        { id: "d5", label: "Wdróż wstępne strefy izolacji i wezwij HazMat", type: "end", detail: "Nie zbliżaj się niezależnie od 'niewinnej' klasy." }
      ]
    },
    steps: [
      {
        title: "Odczytaj kolor i symbol główny tablicy",
        desc: "Pomarańczowy oznacza materiały wybuchowe (1), czerwony palność (2.1/3/4.1), żółty utleniacze (5), biały toksyczność lub zakażenie (6) oraz czarno-biały substancje żrące (8)."
      },
      {
        title: "Sprawdź cyfrę klasy na dolnym wierzchołku",
        desc: "Cyfra od 1 do 9 na samym dole rombu jednoznacznie wskazuje klasę DOT."
      },
      {
        title: "Pamiętaj o zagrożeniach wtórnych",
        desc: "Nigdy nie zakładaj, że wyłącznie główne zagrożenie stanowi problem (np. cysterna paliwowa lub transport kwasów może także generować gazy wybuchowe lub silnie toksyczne)."
      }
    ],
    table: {
      caption: "9 klas materiałów niebezpiecznych według U.S. DOT (z przykładami dla San Andreas)",
      headers: ["Klasa", "Nazwa (EN / PL)", "Kolor tablicy", "Podklasy / przykłady"],
      rows: [
        ["1", "Explosives (Materiały wybuchowe)", "Pomarańczowy", "1.1–1.6: dynamit, fajerwerki, amunicja, materiały strzałowe"],
        ["2", "Gases (Gazy)", "Czerwony / Zielony / Biały", "2.1 palne (propan), 2.2 niepalne (azot, tlen med.), 2.3 trujące (chlor, amoniak)"],
        ["3", "Flammable & Combustible Liquids (Ciecze palne)", "Czerwony", "Benzyna, diesel, etanol, rozpuszczalniki (najczęstsze cysterny)"],
        ["4", "Flammable Solids (Ciała stałe palne)", "Pasy czerw.-białe / Biało-czerw. / Niebieski", "4.1 łatwo zapalne, 4.2 samozapalne, 4.3 niebezpieczne w kontakcie z wodą (sód, magnez)"],
        ["5", "Oxidizers & Organic Peroxides (Utleniacze i nadtlenki)", "Żółty / Czerwono-żółty", "5.1 saletra amonowa, nadtlenek wodoru; 5.2 nadtlenki organiczne"],
        ["6", "Toxic & Infectious Substances (Trujące i zakaźne)", "Biały", "6.1 pestycydy, cyjanki; 6.2 odpady medyczne / biologiczne"],
        ["7", "Radioactive Materials (Materiały promieniotwórcze)", "Żółto-biały (trójlistek)", "Izotopy medyczne, przemysłowe źródła radiacyjne"],
        ["8", "Corrosives (Materiały żrące)", "Biało-czarny", "Kwas siarkowy, kwas solny, ług sodowy, elektrolit akumulatorowy"],
        ["9", "Miscellaneous (Różne niebezpieczne)", "Biało-czarne pasy u góry", "Baterie litowo-jonowe, suchy lód, gorący asfalt, substancje zagrażające środowisku"]
      ]
    },
    safety: {
      level: "warning",
      title: "Pułapki klas 4.3, 5 i 2.3",
      items: [
        "Klasa 4.3 (niebieska tablica — Dangerous When Wet) reaguje gwałtownie z wodą — zalanie pożaru wodą może wywołać eksplozję lub chmurę toksycznego gazu!",
        "Klasa 5 (utleniacze) może podsycać pożar nawet bez dostępu powietrza i reagować wybuchowo z paliwami.",
        "Klasa 2.3 (gazy trujące — biała tablica z czaszką) wymaga natychmiastowej ewakuacji na ogromną odległość zgodnie z zielonymi stronami ERG."
      ]
    },
    rpExample: {
      title: "Identyfikacja kolizji ciężarówki z klasą 8 na Olympic Freeway",
      dispatch: "Dispatch: Engine 18, wypadek ciężarówki skrzyniowej na Olympic Freeway. Z naczepy wypływa dymiąca ciecz.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 viewing from uphill through binoculars. White-and-black placard, Class 8 Corrosive — possible acid spill. Stopping all freeway traffic 300 feet upwind, requesting HazMat Team and SAHP for full closure.”"
      ],
      narrative: [
        "Załoga błyskawicznie rozpoznaje czarno-białą tablicę klasy 8 (substancje żrące), unika użycia wody bez weryfikacji reaktywności i odcina ruch na autostradzie.",
        "Informacja pozwala Dispatch od razu uruchomić HazMat Team."
      ],
      rpNote: "Odczytanie samej klasy (np. Class 3, Class 8, Class 2.3) jest szybkie i bardzo naturalne do wplecenia w dialog radiowy FiveM RP."
    },
    commonMistakes: [
      "Mylenie klasy 3 (ciecz palna) z klasą 2.1 (gaz palny — ryzyko wybuchu BLEVE zbiornika).",
      "Polewanie wodą nieznanego ładunku klasy 4.3 (niebieska tablica).",
      "Lekceważenie klasy 9 — np. duże transporty baterii litowo-jonowych potrafią wydzielać toksyczne gazy i ponownie zapalać się godzinami."
    ],
    relatedIds: ["cat12-oznaczenia-zagrozen", "cat12-tablice-dot", "cat12-erg-2024"],
    sourceIds: ["dot_erg", "osha_hazwoper"]
  },
  {
    id: "cat12-oznaczenia-zagrozen",
    categoryId: "cat-12",
    code: "12.3",
    title: "Oznaczenia zagrożeń (Hazard Communication & Container Clues)",
    shortTitle: "Oznaczenia zagrożeń",
    badge: "Identyfikacja • OSHA / DOT",
    standardType: "real",
    tags: ["oznaczenia", "GHS", "SDS", "MSDS", "Shipping Papers", "etykiety", "opakowania", "kształt cysterny"],
    summary:
      "Informacje o materiale niebezpiecznym nie pochodzą wyłącznie z jednej tablicy. Ratownik szuka sześciu głównych wskazówek: lokalizacji obiektu, kształtu opakowania/cysterny, tablic i etykiet (NFPA 704, DOT, GHS), dokumentów przewozowych (Shipping Papers / SDS), cech fizycznych chmury oraz urządzeń pomiarowych (wyłącznie poziom Technician lub przeszkolone wsparcie).",
    photoId: "hazmat_tanker_placard",
    basicInfo: [
      "W USA stosuje się równolegle kilka systemów oznaczania: DOT Placards (transport drogowy/kolejowy), NFPA 704 'Fire Diamond' (obiekty stacjonarne i magazyny), etykiety GHS / OSHA HazCom (pojemniki w zakładach pracy) oraz dokumentację SDS (Safety Data Sheet, dawniej MSDS).",
      "Nawet jeśli tablice spłonęły lub odpadły w wypadku, bardzo wiele mówi sam kształt pojemnika (container shape): np. zaokrąglone zbiorniki ciśnieniowe (MC-331 / DOT-112) przewożą gazy pod ciśnieniem (np. propan, chlor), natomiast spłaszczone owalne cysterny (MC-306 / DOT-406) wożą zazwyczaj paliwa ciekłe (benzyna, diesel).",
      "Dokumenty przewozowe (Shipping Papers) nazywają się różnie zależnie od transportu: Bill of Lading (droga), Waybill/Consist (kolej), Dangerous Cargo Manifest (statek w porcie Los Santos), Air Bill (lotnictwo). Zawsze przechowuje się je w wyznaczonych miejscach (np. kabina kierowcy po stronie kierowcy!).",
      "Uwaga: nigdy nie zbliżaj się do wraku lub chmury wyłącznie po to, aby 'wyciągnąć papiery z kabiny' — bezpieczeństwo ratownika ma zawsze pierwszeństwo."
    ],
    purpose:
      "Wieloźródłowa identyfikacja zagrożenia z bezpiecznej odległości przed podjęciem decyzji taktycznych.",
    whenToUse: [
      "Przy braku czytelnej tablicy DOT lub zniszczeniu etykiet przez pożar.",
      "Podczas interwencji w halach przemysłowych, chłodniach, warsztatach i porcie.",
      "W razie wątpliwości co do zawartości pojemników zbiorczych (bębny, IBC, butle)."
    ],
    equipment: [
      { name: "Lornetka", note: "Obserwacja etykiet, kształtu zaworów i wycieku" },
      { name: "Dokumentacja obiektu (Knox Box / Pre-Plan)", note: "Lista chemikaliów przechowywanych w magazynie" },
      { name: "ERG 2024", note: "Wbudowane rysunki kształtów cystern i wagonów!" }
    ],
    flowchart: {
      title: "6 wskazówek rozpoznawania zagrożenia (6 Clues)",
      nodes: [
        { id: "oz1", label: "Zatrzymaj się w bezpiecznej odległości", type: "start", detail: "Wykorzystaj obserwację wizualną." },
        { id: "oz2", label: "1) Lokalizacja i profil obiektu", type: "process", detail: "Basen (chlor), chłodnia (amoniak), farma (nawozy/pestycydy)." },
        { id: "oz3", label: "2) Kształt pojemnika / cysterny", type: "process", detail: "Zbiornik ciśnieniowy vs cieczowy vs kriogeniczny." },
        { id: "oz4", label: "3) Tablice (NFPA 704, DOT, GHS) i 4) Dokumenty (SDS)", type: "process", detail: "Popytaj kierowcę lub zarządcę obiektu w bezpiecznej strefie." },
        { id: "oz5", label: "5) Zmysły z daleka (dym, szron, dźwięk) i 6) Detektory", type: "warning", detail: "Nigdy nie wąchaj i nie smakuj substancji celowo!" },
        { id: "oz6", label: "Przekaż pełen obraz do IC i HazMat Team", type: "end", detail: "Weryfikuj dane w kilku źródłach jednocześnie." }
      ]
    },
    steps: [
      {
        title: "Oceń miejsce zdarzenia (Occupancy & Location)",
        desc: "Chłodnia przemysłowa sugeruje amoniak, stacja wodociągowa chlor, zakład rolniczy pestycydy i nawozy azotowe, a lakiernia rozpuszczalniki łatwopalne."
      },
      {
        title: "Odszukaj kierowcę lub pracownika w strefie bezpiecznej",
        desc: "Świadkowie, którzy uciekli z obiektu lub kabiny, często posiadają dokumenty przewozowe (Bill of Lading) lub wiedzę o rozlanym ładunku."
      },
      {
        title: "Rozpoznaj profil zbiornika w ERG",
        desc: "Skorzystaj ze szkiców wagonów i cystern drogowych w przewodniku ERG 2024 — nawet bez tablicy możesz trafnie wskazać, czy zbiornik jest pod wysokim ciśnieniem."
      },
      {
        title: "Ostrożnie traktuj zmysły",
        desc: "Słyszalny głośny syk (uwalnianie gazu), oszronienie rur/zbiornika lub nienaturalnie żółto-zielona chmura to oczywiste dowody zagrożenia — ale brak zapachu NIE oznacza bezpieczeństwa (np. tlenek węgla jest bezwonny!)."
      }
    ],
    safety: {
      level: "danger",
      title: "Zasada kategorycznego zakazu",
      items: [
        "Nigdy nie podchodź do kabiny dymiącej ciężarówki tylko po to, aby zabrać dokumenty przewozowe (Shipping Papers).",
        "Nigdy nie używaj węchu, dotyku ani wzroku z bliska jako 'testu' do rozpoznania nieznanej substancji."
      ]
    },
    rpExample: {
      title: "Rozpoznanie nieoznaczonej cysterny po kształcie i miejscu",
      dispatch: "Dispatch: Unit 18, wypadek cysterny na Route 68 — tablice boczne zostały zerwane w wyniku uderzenia.",
      radio: [
        "Engine 18: „Command, placards missing, but rounded pressure-vessel tank silhouette resembles MC-331 LPG/ammonia carrier. Frost visible around rear relief valve and driver escaped safely upwind — bringing Bill of Lading to Staging.”"
      ],
      narrative: [
        "Załoga rozpoznaje kształt zbiornika ciśnieniowego oraz widoczne oszronienie przy zaworze, co od razu sygnalizuje wyciek gazu skroplonego pod ciśnieniem.",
        "Nie wchodzą po dokumenty — kierowca sam przynosi list przewozowy na bezpieczne spotkanie."
      ],
      rpNote: "Pytanie ocalonego kierowcy o dokumenty przewozowe (Bill of Lading) na bezpiecznym uboczu to bardzo realistyczny element śledztwa HazMat w RP."
    },
    commonMistakes: [
      "Rezygnacja z ostrożności tylko dlatego, że na beczce lub pojeździe nie widać żadnej tablicy ostrzegawczej.",
      "Poleganie na zmyśle węchu — wiele śmiertelnie trujących gazów znieczula węch lub jest bezwonnych.",
      "Wchodzenie w głąb magazynu po segregator SDS bez ochrony i pozwolenia IC."
    ],
    relatedIds: ["cat12-nfpa-704", "cat12-tablice-dot", "cat12-erg-2024"],
    sourceIds: ["dot_erg", "osha_hazwoper", "nfpa_704"]
  },
  {
    id: "cat12-nfpa-704",
    categoryId: "cat-12",
    code: "12.4",
    title: "System NFPA 704 (Fire Diamond)",
    shortTitle: "System NFPA 704",
    badge: "Stacjonarne • NFPA 704",
    standardType: "real",
    tags: ["NFPA 704", "Fire Diamond", "Health", "Flammability", "Instability", "Special Hazards", "OX", "W", "SA"],
    summary:
      "NFPA 704 (tzw. 'Fire Diamond' — romb pożarowy) to amerykański system oznaczania zagrożeń w obiektach stacjonarnych: magazynach, zbiornikach, laboratoriach i fabrykach. Składa się z czterech pól ocenianych w skali od 0 (minimalne) do 4 (ekstremalne): Niebieski (Zdrowie), Czerwony (Palność), Żółty (Niestabilność) i Biały (Zagrożenia specjalne).",
    photoId: "nfpa_704_diamond",
    schematicId: "nfpa_704",
    basicInfo: [
      "Niebieskie pole (lewe — Health / Zdrowie): określa ostre zagrożenie dla zdrowia w warunkach pożaru lub awarii (od 0 = zwykły materiał do 4 = krótka ekspozycja może być śmiertelna).",
      "Czerwone pole (górne — Flammability / Palność): ocenia podatność na zapłon (od 0 = nie pali się do 4 = gazy i bardzo lotne ciecze odparowujące i palące się gwałtownie w normalnej temperaturze).",
      "Żółte pole (prawe — Instability / Niestabilność, nie mylić ze starszym pojęciem 'reaktywność'!): określa podatność substancji na gwałtowną przemianę chemiczną, polimeryzację lub detonację (od 0 = stabilna do 4 = zdolna do detonacji w normalnych warunkach).",
      "Białe pole (dolne — Special Hazards / Zagrożenia specjalne): w aktualnym standardzie NFPA 704 (edycja 2022) oficjalnie przewiduje trzy symbole: przekreślone 'W' (reaguje gwałtownie z wodą!), 'OX' (utleniacz) oraz 'SA' (gaz duszący prosty — simple asphyxiant gas)."
    ],
    purpose:
      "Błyskawiczna ocena poziomu ryzyka dla strażaków dojeżdżających do pożaru lub wycieku w obiektach przemysłowych i magazynowych.",
    whenToUse: [
      "Podczas każdego dojazdu do obiektów przemysłowych, magazynów paliw, chłodni, stacji uzdatniania wody i laboratoriów.",
      "Przed podaniem wody do wnętrza nieznanego budynku (obowiązkowe sprawdzenie symbolu przekreślonego 'W'!)."
    ],
    equipment: [
      { name: "Lornetka", note: "Odczyt cyfr 0–4 z bezpiecznej odległości" },
      { name: "Plan operacyjny obiektu (Pre-Incident Plan)", note: "NFPA 704 nie podaje nazwy substancji — sprawdź SDS!" }
    ],
    flowchart: {
      title: "Odczyt i reakcja na tablicę NFPA 704",
      nodes: [
        { id: "nf1", label: "Zauważony romb NFPA 704 na bramie lub zbiorniku", type: "start", detail: "Pamiętaj: dotyczy obiektu stacjonarnego (nie ciężarówki)." },
        { id: "nf2", label: "Sprawdź białe pole (Special Hazards)", type: "process", detail: "Czy widnieje przekreślone W, OX lub SA?" },
        { id: "nf3", label: "Czy jest przekreślone 'W' (Water Reactive)?", type: "decision", yesTo: "nf4", noTo: "nf5" },
        { id: "nf4", label: "STOP — nie podawaj wody bez potwierdzenia!", type: "warning", detail: "Woda może spowodować wybuch lub toksyczną reakcję." },
        { id: "nf5", label: "Czy któraś cyfra wynosi 3 lub 4?", type: "decision", yesTo: "nf6", noTo: "nf7" },
        { id: "nf6", label: "Wysokie ryzyko — włącz tryb defensywny i HazMat Team", type: "warning", detail: "Izolacja z daleka, zakaz wejścia bez pełnej oceny SDS." },
        { id: "nf7", label: "Kontynuuj z odpowiednim PPE i rozpoznaniem SDS", type: "end", detail: "Ustal konkretną nazwę substancji przed wejściem." }
      ]
    },
    steps: [
      {
        title: "Czytaj zgodnie z ruchem wskazówek od góry lub kolorami",
        desc: "Zapamiętaj kolejność: Lewo = Niebieski (Zdrowie), Góra = Czerwony (Ogień), Prawo = Żółty (Niestabilność), Dół = Biały (Specjalne)."
      },
      {
        title: "Traktuj wartości 3 i 4 jako czerwony alarm",
        desc: "Każda trójka lub czwórka w którymkolwiek polu oznacza bardzo wysokie zagrożenie i konieczność ostrożnego podejścia obronnego oraz weryfikacji SDS."
      },
      {
        title: "Pamiętaj, czego NFPA 704 NIE mówi",
        desc: "Romb nie podaje nazwy substancji, ilości w magazynie ani nie dotyczy transportu drogowego (choć w praktyce czasem bywa naklejany błędnie na kontenery). Nie zastępuje SDS!"
      }
    ],
    table: {
      caption: "Skala 0–4 oraz symbole specjalne w systemie NFPA 704",
      headers: ["Pole / Kolor", "Znaczenie", "0 (minimum)", "4 (maksimum)"],
      rows: [
        ["Niebieskie (Health)", "Zagrożenie zdrowia", "Normalny materiał (brak szczególnego ryzyka)", "Krótka ekspozycja może być śmiertelna"],
        ["Czerwone (Flammability)", "Palność / temperatura zapłonu", "Nie pali się w typowych warunkach", "Błyskawicznie odparowuje i pali się (gaz/skrajnie lotna ciecz)"],
        ["Żółte (Instability)", "Niestabilność chemiczna", "Normalnie stabilny nawet w ogniu", "Zdolny do detonacji lub wybuchowego rozkładu w temp. pokojowej"],
        ["Białe (Special)", "Zagrożenia specjalne (oficjalne)", "—", "W (przekreślone: reaktywny z wodą), OX (utleniacz), SA (simple asphyxiant)"]
      ]
    },
    safety: {
      level: "danger",
      title: "Przekreślone 'W' i wartość 4 w żółtym polu",
      items: [
        "Przekreślone 'W' oznacza kategoryczny zakaz użycia wody bez weryfikacji substancji i decyzji HazMat Team.",
        "Cyfra 3 lub 4 w żółtym polu (Instability) grozi nieprzewidzianą eksplozją pod wpływem wstrząsu lub ciepła — natychmiast wycofaj załogę i ogłoś ewakuację!"
      ]
    },
    rpExample: {
      title: "Odczyt NFPA 704 przed halą chemiczną w Cypress Flats",
      dispatch: "Dispatch: Engine 18, alarm pożarowy i kłęby białego dymu z magazynu w Cypress Flats.",
      radio: [
        "Engine 18: „Command, Engine 18 staging 200 feet upwind. Large NFPA 704 diamond on the main door reads Blue 3, Red 2, Yellow 3, White W-strikethrough! Do NOT apply water — requesting HazMat Team and facility SDS immediately.”"
      ],
      narrative: [
        "Szybki rzut oka przez lornetkę ratuje załogę przed bezmyślnym wlaniem wody na substancję silnie reaktywną z wodą (W-strikethrough) oraz niestabilną (Yellow 3).",
        "Dowódca wstrzymuje atak wewnętrzny i przechodzi w pozycję bezpiecznej izolacji."
      ],
      rpNote: "Zapamiętanie sekwencji 'Health-Flammability-Instability-Special' (niebieski-czerwony-żółty-biały) sprawia, że każda akcja przemysłowa w RP wygląda bardzo profesjonalnie."
    },
    commonMistakes: [
      "Mylenie kolorów (np. czytanie niebieskiego jako wody zamiast zdrowia!).",
      "Używanie przestarzałego hasła 'Reaktywność' dla żółtego pola bez świadomości obecnego terminu 'Instability'.",
      "Używanie znaków nieoficjalnych (np. 'ALK', 'COR', 'BIO') jako oficjalnych kodów NFPA 704 — w normie 704 oficjalne są W, OX i SA."
    ],
    relatedIds: ["cat12-oznaczenia-zagrozen", "cat12-tablice-dot", "cat12-nieznana-substancja"],
    sourceIds: ["nfpa_704", "osha_hazwoper"]
  },
  {
    id: "cat12-tablice-dot",
    categoryId: "cat-12",
    code: "12.5",
    title: "Tablice ostrzegawcze (DOT Placards & UN/NA ID Numbers)",
    shortTitle: "Tablice DOT i numery UN",
    badge: "Transport • U.S. DOT / ERG",
    standardType: "real",
    tags: ["DOT Placard", "UN number", "NA number", "pomarańczowy panel", "4-cyfrowy numer", "1203", "1075", "1017", "1005"],
    summary:
      "Tablice DOT (placards) to duże romby umieszczane na czterech stronach pojazdów przewożących materiały niebezpieczne. W połączeniu z czterocyfrowym numerem identyfikacyjnym UN/NA (na środku tablicy lub na oddzielnym pomarańczowym prostokącie) pozwalają błyskawicznie znaleźć dokładną substancję w poradniku ERG.",
    photoId: "hazmat_tanker_placard",
    basicInfo: [
      "Każdy duży ładunek podlegający regulacjom DOT musi posiadać tablice ostrzegawcze po wszystkich czterech stronach pojazdu (przód, tył, lewy i prawy bok). Uwaga: dla małych ilości lub ładunków mieszanych stosuje się czasem tablicę 'DANGEROUS' — oznacza to, że na pojeździe znajduje się kilka różnych klas zagrożeń!",
      "Czterocyfrowy numer UN (United Nations) lub NA (North America — stosowany w USA i Kanadzie) jednoznacznie identyfikuje konkretną substancję lub grupę substancji w żółtej sekcji poradnika ERG 2024.",
      "Przykłady numerów, które każdy strażak w San Andreas powinien kojarzyć z dróg i magazynów: UN 1203 (benzyna / Gasoline), UN 1993 (ciecz palna n.o.s., np. olej napędowy/diesel), UN 1075 (propan / gaz LPG), UN 1017 (chlor / Chlorine), UN 1005 (amoniak bezwodny / Ammonia).",
      "Jeśli w wypadku uczestniczy ładunek nieoznakowany albo numer jest nieczytelny z powodu ognia, należy zastosować ogólną kartę zagrożenia (Guide 111 w pomarańczowej sekcji ERG — Mixed Load / Unidentified Cargo)."
    ],
    purpose:
      "Dokładne odczytanie tablic ostrzegawczych i numerów UN/NA w celu natychmiastowego określenia tożsamości ładunku bez zbliżania się do wraku.",
    whenToUse: [
      "Przy każdym zdarzeniu drogowym lub kolejowym z udziałem cystern, ciężarówek skrzyniowych i kontenerów morskich.",
      "Kiedy trzeba precyzyjnie przekazać dane Dispatch oraz HazMat Team."
    ],
    equipment: [
      { name: "Lornetka o dużym powiększeniu", note: "Klucz do bezpiecznego odczytu 4-cyfrowego numeru UN z 50–100+ m" },
      { name: "ERG 2024 (papierowy lub aplikacja)", note: "Weryfikacja numeru UN na żółtych stronach" }
    ],
    flowchart: {
      title: "Odczyt tablic DOT i numerów UN/NA",
      nodes: [
        { id: "td1", label: "Zidentyfikuj romb / pomarańczowy prostokąt na pojeździe", type: "start", detail: "Sprawdź z boku lub z tyłu pod wiatr." },
        { id: "td2", label: "Czy widzisz 4-cyfrowy numer UN/NA?", type: "decision", yesTo: "td3", noTo: "td4" },
        { id: "td3", label: "Wpisz numer do żółtych stron ERG 2024", type: "process", detail: "Odczytaj nazwę substancji i numer pomarańczowego przewodnika." },
        { id: "td4", label: "Czy jest to tablica 'DANGEROUS' lub spalona?", type: "decision", yesTo: "td5", noTo: "td6" },
        { id: "td5", label: "Użyj Guide 111 (ładunek mieszany / nieznany)", type: "warning", detail: "Stosuj maksymalną ostrożność i wezwij HazMat Team." },
        { id: "td6", label: "Odczytaj samą klasę DOT i sprawdź okładkę ERG", type: "end", detail: "Zastosuj wskazówki ochronne dla danej klasy." }
      ]
    },
    steps: [
      {
        title: "Szukaj numeru z bezpiecznego kąta",
        desc: "Użyj lornetki od strony nawietrznej. Upewnij się, że nie mylisz cyfr (np. 1202 diesel vs 1203 benzyna vs 1017 chlor)."
      },
      {
        title: "Przekaż numer i klasę do Dispatch",
        desc: "Dyżurny ma dostęp do baz danych i może równolegle z Tobą sprawdzić dokumentację ERG i CHEMTREC."
      },
      {
        title: "Sprawdź, czy substancja nie jest podświetlona na zielono w ERG",
        desc: "W żółtej i niebieskiej sekcji ERG niektóre wpisy są zaznaczone na zielono — oznacza to zagrożenie wdychaniem gazów toksycznych (TIH/PIH) i obowiązek sprawdzenia zielonych stron (odległości izolacji!)."
      }
    ],
    table: {
      caption: "Przykładowe popularne numery UN na drogach San Andreas",
      headers: ["Numer UN", "Substancja (EN / PL)", "Klasa DOT", "Uwaga ERG"],
      rows: [
        ["1203", "Gasoline (Benzyna)", "3 (Czerwona)", "Bardzo lotna i palna; Guide 128"],
        ["1993", "Flammable liquid, n.o.s. (np. Diesel)", "3 (Czerwona)", "Powszechny przewóz; Guide 128"],
        ["1075", "Petroleum gases, liquefied (LPG / Propan)", "2.1 (Czerwona)", "Ryzyko BLEVE w pożarze; Guide 115"],
        ["1017", "Chlorine (Chlor)", "2.3 (Biała — trucizna)", "Wyróżnione na zielono! Sprawdź zielone strony (TIH)"],
        ["1005", "Ammonia, anhydrous (Amoniak bezwodny)", "2.3 / 2.2", "Wyróżnione na zielono! Silnie toksyczny i żrący"],
        ["1824", "Sodium hydroxide solution (Ług sodowy)", "8 (Czarno-biała)", "Silnie żrąca zasada; Guide 154"]
      ]
    },
    safety: {
      level: "warning",
      title: "Pułapka tablicy 'DANGEROUS' i małych ilości",
      items: [
        "Brak tablicy DOT na samochodzie dostawczym NIE gwarantuje braku chemikaliów — poniżej ustawowego progu wagowego (placarding threshold) kierowca nie musi jej montować!",
        "Tablica z napisem DANGEROUS ostrzega przed mieszanym ładunkiem kilku różnych klas — w razie pożaru lub wycieku traktuj ją jak wysokie ryzyko."
      ]
    },
    rpExample: {
      title: "Odczyt UN 1017 na uszkodzonej cysternie kolejowej w Blaine County",
      dispatch: "Dispatch: Unit 18, wykolejony wagon cysterna na linii towarowej koło Grapeseed.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 viewing railcar from 500 feet uphill. White Class 2.3 toxic placard, ID number 1-0-1-7 — Chlorine! Highlighted green in ERG. Initiating immediate large-scale downwind evacuation, requesting HazMat Team and LSSD.”"
      ],
      narrative: [
        "Przez lornetkę załoga odczytuje UN 1017, błyskawicznie identyfikując silnie toksyczny chlor.",
        "Informacja o zielonym podświetleniu w ERG od razu wymusza szeroką ewakuację na stronę zawietrzną."
      ],
      rpNote: "Odczytanie konkretnego numeru UN (np. 1203, 1075, 1017) w RP daje bardzo realistyczny obraz pracy amerykańskiej straży i ułatwia zgranie z Dispatch."
    },
    commonMistakes: [
      "Podbieganie pod cysternę bez lornetki, aby 'z bliska spisać numer'.",
      "Pomijanie zielonego podświetlenia w ERG przy gazach toksycznych (np. chlor 1017, amoniak 1005).",
      "Zakładanie, że biała furgonetka bez tablic jest w 100% wolna od groźnych chemikaliów."
    ],
    relatedIds: ["cat12-erg-2024", "cat12-klasy-dot", "cat12-rozpoznanie-zagrozenia"],
    sourceIds: ["dot_erg", "osha_hazwoper"]
  },
  {
    id: "cat12-erg-2024",
    categoryId: "cat-12",
    code: "12.6",
    title: "Transport materiałów niebezpiecznych (ERG 2024 — Emergency Response Guidebook)",
    shortTitle: "Poradnik ERG 2024",
    badge: "Transport • U.S. DOT / PHMSA",
    standardType: "real",
    tags: ["ERG", "ERG 2024", "yellow pages", "blue pages", "orange pages", "green pages", "TIH", "PIH", "Initial Isolation"],
    summary:
      "Emergency Response Guidebook (ERG, aktualna edycja 2024) to obowiązkowe narzędzie na każdym wozie pożarniczym w Ameryce Północnej, przeznaczone do pierwszych 15–30 minut zdarzenia transportowego HazMat. Opiera się na czterech kolorowych sekcjach: żółtej, niebieskiej, pomarańczowej i zielonej.",
    photoId: "veh_hazmat_unit",
    basicInfo: [
      "Białe strony na początku ERG zawierają schematy kształtów cystern i wagonów, tablic DOT oraz instrukcję szybkiego użycia poradnika. Główna część pracy opiera się jednak na czterech kodowanych kolorami sekcjach.",
      "Żółte strony (Yellow Section): indeks substancji posortowany rosnąco według 4-cyfrowego numeru identyfikacyjnego UN/NA. Wskazuje nazwę substancji i numer odpowiedniego przewodnika w sekcji pomarańczowej.",
      "Niebieskie strony (Blue Section): indeks substancji posortowany alfabetycznie według nazwy chemicznej. Stosowany, gdy znamy nazwę (np. z dokumentu przewozowego lub od kierowcy), ale nie mamy numeru UN.",
      "Pomarańczowe strony (Orange Section): serce poradnika — ponad 60 przewodników (Guides 111–175), opisujących potencjalne zagrożenia (pożar/wybuch i zdrowie), bezpieczeństwo publiczne (strefy ewakuacji i PPE) oraz działania ratownicze (pożar, wyciek, pierwsza pomoc).",
      "Zielone strony (Green Section): tabele wstępnej izolacji i działań ochronnych (Initial Isolation and Protective Action Distances) dla substancji silnie toksycznych przy wdychaniu (TIH/PIH — Tabela 1), materiałów wytwarzających gazy toksyczne w kontakcie z wodą (Tabela 2) oraz dużych wycieków konkretnych gazów (Tabela 3). Substancje te są w żółtej i niebieskiej sekcji podświetlone na zielono!"
    ],
    purpose:
      "Szybkie i poprawne wyszukanie zagrożeń oraz wstępnych odległości ewakuacyjnych w pierwszych minutach po wypadku transportowym HazMat.",
    whenToUse: [
      "W kabinie wozu podczas dojazdu i zaraz po zatrzymaniu w bezpiecznej odległości.",
      "W pierwszych 15–30 minutach zdarzenia — do czasu przybycia HazMat Team i wyspecjalizowanego wsparcia technicznego (np. CHEMTREC)."
    ],
    equipment: [
      { name: "Książka ERG 2024 w kabinie każdego wozu", note: "Musi być pod ręką u dowódcy załogi (Company Officer)" },
      { name: "Aplikacja mobilna PHMSA ERG (opcjonalnie)", note: "Uzupełnienie — wersja drukowana nie wymaga baterii ani zasięgu" }
    ],
    flowchart: {
      title: "Jak korzystać z ERG 2024 (krok po kroku)",
      nodes: [
        { id: "erg1", label: "Zidentyfikuj numer UN lub nazwę substancji", type: "start", detail: "Jeśli nic nie wiesz → od razu Guide 111!" },
        { id: "erg2", label: "Znajdź wpis w Żółtej (UN) lub Niebieskiej (nazwa) sekcji", type: "process", detail: "Odczytaj 3-cyfrowy numer Guide (pomarańczowe)." },
        { id: "erg3", label: "Czy wpis jest podświetlony na ZIELONO?", type: "decision", yesTo: "erg4", noTo: "erg5" },
        { id: "erg4", label: "Otwórz ZIELONE strony — Tabela 1/2/3!", type: "warning", detail: "Ustal promień izolacji początkowej i dystans ewakuacji z wiatrem (dzień/noc!)." },
        { id: "erg5", label: "Przeczytaj cały POMARAŃCZOWY przewodnik", type: "process", detail: "Zastosuj wskazówki PPE, pożaru, wycieku i ewakuacji." },
        { id: "erg6", label: "Przekaż wyniki do IC i HazMat Team", type: "end", detail: "Aktualizuj wraz z danymi z dokumentów przewozowych." }
      ]
    },
    steps: [
      {
        title: "Wybierz właściwy indeks (Żółty vs Niebieski)",
        desc: "Znasz 4 cyfry (np. 1075)? Otwórz sekcję żółtą. Znasz nazwę (np. Chlorine)? Otwórz sekcję niebieską."
      },
      {
        title: "Otwórz wskazany przewodnik w sekcji Pomarańczowej",
        desc: "Zawsze czytaj wszystkie 3 bloki: Potential Hazards (Zagrożenia), Public Safety (Bezpieczeństwo i ewakuacja) oraz Emergency Response (Pożar, wyciek, pierwsza pomoc)."
      },
      {
        title: "Sprawdź zielone podświetlenie (Tabela 1–3)",
        desc: "Jeśli nazwa jest na zielonym tle, a substancja NIE płonie (wyciek), zastosuj dystanse z zielonych stron! Zwróć uwagę na różnicę między dniem (Day) i nocą (Night) — w nocy chmura toksyczna trzyma się bliżej ziemi i leci znacznie dalej!"
      }
    ],
    table: {
      caption: "Cztery kolorowe sekcje Emergency Response Guidebook (ERG 2024)",
      headers: ["Kolor sekcji", "Zawartość", "Kiedy używamy", "Kluczowa uwaga"],
      rows: [
        ["Żółta (Yellow)", "Indeks według numeru UN/NA (4 cyfry)", "Kiedy odczytaliśmy numer na tablicy", "Zielone tło = sprawdź też sekcję zieloną!"],
        ["Niebieska (Blue)", "Indeks alfabetyczny według nazwy", "Kiedy znamy nazwę z papierów lub od kierowcy", "Zielone tło = sprawdź też sekcję zieloną!"],
        ["Pomarańczowa (Orange)", "Przewodniki działań (Guides 111–175)", "Zawsze — główne instrukcje taktyczne i ewakuacja", "Guide 111 dla ładunku nieznanego / mieszanego"],
        ["Zielona (Green)", "Tabele izolacji (TIH/PIH, woda, duże wycieki)", "Dla wpisów podświetlonych na zielono (gdy nie ma pożaru)", "Zawsze sprawdzaj kolumnę DAY vs NIGHT oraz wielkość wycieku (Small/Large)"]
      ]
    },
    safety: {
      level: "warning",
      title: "Ograniczenia ERG 2024",
      items: [
        "ERG służy wyłącznie do wstępnej fazy reagowania (first 15–30 minutes) — nie zastępuje wiedzy technicznej HazMat Team ani pełnej karty SDS.",
        "Pamiętaj: dystanse ochronne w nocy (Night) są w tabelach zielonych znacznie większe niż w dzień ze względu na spokojniejszą atmosferę (brak pionowego mieszania powietrza)!"
      ]
    },
    rpExample: {
      title: "Wyszukanie Guide w ERG podczas dojazdu",
      dispatch: "Dispatch: Engine 18, wyciek z cysterny przy stacji kolejowej — kierowca potwierdza przewóz chloru (Chlorine).",
      radio: [
        "Engine 18 Officer: „Checking ERG 2024 Blue pages for Chlorine — UN 1017, Guide 124, highlighted green! Checking Green pages Table 1 for large spill, downwind distance is much larger at night. IC, please expand downwind evacuation immediately.”"
      ],
      narrative: [
        "Oficer podczas jazdy sprawdza indeks niebieski, przechodzi do przewodnika 124 i weryfikuje zieloną tabelę dystansów dla warunków nocnych.",
        "Pozwala to wydać precyzyjny rozkaz ewakuacji jeszcze przed wyjściem z kabiny."
      ],
      rpNote: "Nawet samo wspomnienie 'sprawdzam żółte/pomarańczowe/zielone strony ERG 2024' brzmi autentycznie i natychmiast podnosi jakość akcji HazMat w RP."
    },
    commonMistakes: [
      "Używanie dystansu dziennego (Day) podczas nocnego wycieku toksycznego gazu.",
      "Pomijanie zielonych stron dla substancji oznaczonych zielonym tłem.",
      "Wymyślanie procedur zamiast skorzystania z Guide 111 przy ładunku nieznanym."
    ],
    relatedIds: ["cat12-tablice-dot", "cat12-izolacja-strefy", "cat12-nieznana-substancja"],
    sourceIds: ["dot_erg", "osha_hazwoper"]
  },
  {
    id: "cat12-rozpoznanie-zagrozenia",
    categoryId: "cat-12",
    code: "12.7",
    title: "Rozpoznanie zagrożenia (Safe Distance, Upwind & Uphill)",
    shortTitle: "Rozpoznanie z bezpiecznej odległości",
    badge: "Taktyka • Awareness / Operations",
    standardType: "real",
    tags: ["upwind", "uphill", "upstream", "rule of thumb", "kciuk", "safe distance", "dojazd", "size-up HazMat"],
    summary:
      "W działaniach HazMat pierwszy błąd jest najczęściej błędem dojazdu. Podstawowa zasada to zatrzymanie się pod wiatr (upwind), wyżej (uphill) i w górę nurtu wody (upstream) w bezpiecznej odległości pozwalającej obserwować zdarzenie bez kontaktu z oparami czy cieczą.",
    photoId: "gas_detector",
    basicInfo: [
      "Nigdy nie podjeżdżaj do podejrzanego miejsca zdarzenia 'z automatu' jak do zwykłej stłuczki. Obserwuj oznaki zagrożenia z daleka: nienaturalne chmury gazu/mgły, martwe ptaki lub owady, omdlałych świadków, głośne syczenie, pęknięte beczki lub nietypowy osad na asfalcie.",
      "Ustawienie 'Upwind & Uphill' (pod wiatr i pod górę) wykorzystuje fizykę: wiatr odpycha lekkie i lotne opary od Ciebie, a wiele toksycznych gazów (np. chlor, propan) jest cięższych od powietrza i zbiera się w zagłębieniach terenu oraz kanałach burzowych.",
      "Trzecim elementem jest 'Upstream' — nie zatrzymuj się wzdłuż rowu ani strumienia poniżej wycieku, bo palne lub żrące ciecze spływają w dół i mogą się zapalić pod kołami Twojego wozu.",
      "W USA stosuje się prostą wizualną regułę 'Rule of Thumb': wyciągnij ramię przed siebie z uniesionym kciukiem i zamknij jedno oko. Jeśli cały obszar zdarzenia nie mieści się za szerokością Twojego kciuka — stoisz za blisko!"
    ],
    purpose:
      "Bezpieczne podejście pierwszej jednostki i zebranie informacji kluczowych dla HazMat Team bez narażenia ratowników na zatrucie lub wybuch.",
    whenToUse: [
      "Przy dojeździe do każdego wypadku ciężarówki, pożaru przemysłowego, zgłoszenia 'dziwnego zapachu' lub wielu jednocześnie omdlałych osób.",
      "Kiedy nie masz pewności, co znajduje się w rozbitym pojeździe lub magazynie."
    ],
    equipment: [
      { name: "Lornetka", note: "Podstawa zdalnej obserwacji bez wjazdu w strefę" },
      { name: "Wskaźnik wiatru (flaga, dym, nitka na antenie)", note: "Ustalenie kierunku napływu powietrza jeszcze przed zatrzymaniem" },
      { name: "Radiotelefon", note: "Natychmiastowe ostrzeżenie innych nadjeżdżających jednostek o złym dojeździe" }
    ],
    flowchart: {
      title: "Bezpieczny dojazd do potencjalnego zdarzenia HazMat",
      nodes: [
        { id: "rz1", label: "Zbliżanie do zgłoszenia z podejrzeniem HazMat", type: "start", detail: "Zwolnij wcześniej i obserwuj horyzont, dym i wiatr." },
        { id: "rz2", label: "Czy wiatr wieje od zdarzenia w Twoją stronę?", type: "decision", yesTo: "rz3", noTo: "rz4" },
        { id: "rz3", label: "Zmień trasę dojazdu na stronę nawietrzną!", type: "warning", detail: "Nie przejeżdżaj przez opary ani po rozlanej cieczy." },
        { id: "rz4", label: "Zatrzymaj się pod wiatr, wyżej i w górę nurtu (Rule of Thumb)", type: "process", detail: "Pozostań w pojeździe lub za osłoną i użyj lornetki." },
        { id: "rz5", label: "Ostrzeż inne jednostki przez radio i podaj 'Dojazd bezpieczny'", type: "end", detail: "Wskaż konkretną ulicę i kierunek wjazdu dla Staging." }
      ]
    },
    steps: [
      {
        title: "Oceń kierunek wiatru i rzeźbę terenu jeszcze przed przyjazdem",
        desc: "Patrz na flagi, kominy, dym i drzewa. Kieruj wóz od strony wyżej położonej drogi pod wiatr."
      },
      {
        title: "Zastosuj regułę kciuka (Rule of Thumb) do wstępnego postoju",
        desc: "Wyciągnij rękę — jeżeli zdarzenie jest większe niż Twój kciuk, wycofaj wóz dalej. Wstępne zatrzymanie dla nieznanego zagrożenia może wynosić od kilkuset stóp do ponad 1000 stóp."
      },
      {
        title: "Sprawdź obecność poszkodowanych bez wjazdu w strefę",
        desc: "Wielu nieprzytomnych ludzi leżących obok siebie bez śladu krwi lub przemocy to silny znak toksycznego gazu lub braku tlenu — nie wbiegaj do środka jako kolejny poszkodowany!"
      },
      {
        title: "Wyłącz źródła zapłonu i ostrzeż inne służby",
        desc: "Jeśli podejrzewasz gaz lub ciecz palną, unikaj przejeżdżania po wycieku, trzymaj pojazdy z dala od iskier i odetnij wjazd cywilom."
      }
    ],
    safety: {
      level: "danger",
      title: "Zasada 'Nie jedź pod wiatr z błędem' i nie wchodź po ofiary",
      items: [
        "W historii ratownictwa wielokrotnie dochodziło do śmierci całych załóg, które wjechały nieświadomie w niewidoczny gaz cięższy od powietrza zbierający się w dołku drogi.",
        "Nieprzeszkolone załogi nie podejmują prób ratowania nieprzytomnych leżących wewnątrz strefy toksycznej (Hot Zone) bez specjalistycznej ochrony HazMat!"
      ]
    },
    rpExample: {
      title: "Zastosowanie 'Upwind, Uphill, Upstream' przy zgłoszeniu w dokach",
      dispatch: "Dispatch: Engine 18, dwóch pracowników portu straciło przytomność przy kontenerze z otwartymi drzwiami. Brak śladów wypadku.",
      radio: [
        "Engine 18: „All incoming units STOP — do NOT enter via Terminal Way (downwind)! Engine 18 holding 400 feet upwind and uphill on Harbor Blvd. Multiple unconscious patients with no trauma — treating as potential toxic atmosphere until HazMat Team confirms.”"
      ],
      narrative: [
        "Dowódca Engine 18 natychmiast wyłapuje klasyczny sygnał atmosfery śmiertelnej: dwie nieprzytomne osoby bez urazów mechanicznych.",
        "Zamiast biec na ratunek bez ochrony, ostrzega nadjeżdżającą karetkę EMS i policję, wyznaczając bezpieczny kierunek dojazdu."
      ],
      rpNote: "Odróżnienie 'zwykłego zasłabnięcia' od 'możliwej atmosfery toksycznej' ratuje życie innym postaciom w RP."
    },
    commonMistakes: [
      "Parkowanie dokładnie pod wiatr od zdarzenia, 'żeby było blisko'.",
      "Przejeżdżanie radiowozem lub wozem przez rozlaną kałużę nieznanej substancji (skażenie opon i ryzyko zapłonu).",
      "Wbieganie do środka po leżących pracowników bez aparatu oddechowego i decyzji HazMat Team."
    ],
    relatedIds: ["cat12-izolacja-strefy", "cat12-nieznana-substancja", "cat12-erg-2024"],
    sourceIds: ["dot_erg", "osha_hazwoper", "safd_rp"]
  },
  {
    id: "cat12-izolacja-strefy",
    categoryId: "cat-12",
    code: "12.8",
    title: "Izolacja miejsca zdarzenia i strefy HazMat (Site Control Zones)",
    shortTitle: "Izolacja i strefy HazMat",
    badge: "Strefowanie • OSHA / NFPA 470",
    standardType: "real",
    tags: ["izolacja", "strefy HazMat", "Hot Zone", "Warm Zone", "Cold Zone", "Site Control", "perymetr", "taśma"],
    summary:
      "Natychmiastowa izolacja i wyznaczenie trzech koncentrycznych stref kontroli — Gorącej (Hot / Exclusion), Ciepłej (Warm / Contamination Reduction) i Zimnej (Cold / Support) — zapobiega rozprzestrzenianiu się skażenia na ratowników, pojazdy i osoby postronne.",
    photoId: "hazmat_decon",
    schematicId: "hazmat_zones",
    basicInfo: [
      "Podstawowy cel strefowania (Control Zones) to utrzymanie niebezpiecznej substancji wewnątrz ściśle kontrolowanego obszaru oraz wymuszenie jednego punktu wejścia i wyjścia (Access Control Point) przez korytarz dekontaminacji.",
      "Strefa Gorąca (Hot Zone / Exclusion Zone): obszar faktycznego lub potencjalnego skażenia. Wstęp mają WYŁĄCZNIE przeszkoleni HazMat Technicians w odpowiednim poziomie PPE (najczęściej Level A/B).",
      "Strefa Ciepła (Warm Zone / Contamination Reduction Zone — CRZ): strefa buforowa między skażeniem a bezpiecznym światem. To tutaj pracuje korytarz dekontaminacji (Decon Corridor) oraz stoi zespół wsparcia w odpowiedniej ochronie.",
      "Strefa Zimna (Cold Zone / Support Zone): obszar w pełni czysty i bezpieczny, zlokalizowany pod wiatr i wyżej. Znajdują się tu: Incident Command Post (ICP), Staging, karetki EMS (po dekontaminacji), punkt Rehab oraz policja utrzymująca perymetr zewnętrzny."
    ],
    purpose:
      "Zabezpieczenie życia cywilów i ratowników oraz całkowite zatrzymanie wtórnego przenoszenia skażenia (secondary contamination).",
    whenToUse: [
      "Po potwierdzeniu lub uzasadnionym podejrzeniu każdego zdarzenia HazMat.",
      "Przed rozpoczęciem jakichkolwiek działań ratowniczych lub wejściem HazMat Team."
    ],
    equipment: [
      { name: "Taśmy ostrzegawcze (Hazard / Fire Line Tape)", note: "Wyraźne fizyczne wyznaczenie granic trzech stref" },
      { name: "Pachołki i bariery policyjne", note: "Zamknięcie dróg w strefie zewnętrznej przy wsparciu LSPD/LSSD/SAHP" },
      { name: "Tablica kontroli wejść (Entry Log)", note: "Rejestr czasu wejścia, ciśnienia powietrza i nazwisk w Hot Zone" }
    ],
    flowchart: {
      title: "Wyznaczanie granic trzech stref HazMat",
      nodes: [
        { id: "iz1", label: "Zdarzenie HazMat — zatrzymanie na bezpiecznym dystansie", type: "start", detail: "Sprawdź wiatr i odległość izolacji z ERG." },
        { id: "iz2", label: "Zewnętrzny perymetr (Cold Zone) — policja", type: "process", detail: "Odetnij ruch pieszych i pojazdów na odległość z ERG / bezpieczną." },
        { id: "iz3", label: "Ustaw korytarz dekontaminacji (Warm Zone)", type: "process", detail: "Pod wiatr i lekko powyżej skażenia; jeden kontrolowany punkt wyjścia." },
        { id: "iz4", label: "Oznacz granicę skażenia (Hot Zone)", type: "warning", detail: "Bez całkowitej pewności zawsze wyznaczaj strefę z zapasem (lepiej za szeroko!)." },
        { id: "iz5", label: "Sprawdź zmiany wiatru — rozszerzaj strefy w razie potrzeby", type: "end", detail: "Strefy są dynamiczne i muszą reagować na pogodę." }
      ]
    },
    steps: [
      {
        title: "Rozpocznij szeroko (Isolation First)",
        desc: "Łatwiej zmniejszyć strefę po przybyciu detektorów HazMat Team, niż ewakuować kolejne skażone karetki i radiowozy, które zaparkowały zbyt blisko."
      },
      {
        title: "Utwórz jeden kontrolowany korytarz wejścia/wyjścia",
        desc: "Każda osoba wychodząca z Hot Zone (nawet ranny lub ocalały kierowca!) musi przejść przez Warm Zone / Decon Corridor — brak 'skrótów' do karetek w Cold Zone."
      },
      {
        title: "Przekaż granice policji i nadjeżdżającym służbom",
        desc: "Policja (LSPD/LSSD/SAHP) pilnuje zewnętrznego pierścienia i nie dopuszcza gapiów, mediów ani przypadkowych patroli za taśmę."
      }
    ],
    safety: {
      level: "danger",
      title: "Zakaz skracania drogi między strefami",
      items: [
        "Przeniesienie skażonego pacjenta bezpośrednio z Hot Zone do karetki EMS w Cold Zone zanieczyści ambulans, ratowników medycznych i cały szpitalny SOR (Hospital Lockdown!).",
        "Gdy wiatr zmienia kierunek, natychmiast zmień położenie ICP, Staging i strefy Decon!"
      ]
    },
    rpExample: {
      title: "Wyznaczenie stref przez SAFD i LSPD po wycieku na parkingu",
      dispatch: "Dispatch: Unit 18, jak wyglądają strefy bezpieczeństwa?",
      radio: [
        "IC: „Zones established. Hot Zone encompasses the overturned tanker plus 150 feet — NO entry except HazMat Team. Warm Zone decon corridor set up on the north asphalt apron upwind. Cold Zone / ICP located across 4th Street with LSPD holding the outer perimeter.”"
      ],
      narrative: [
        "LSPD odcina skrzyżowania wokół całego kwartału, nie pozwalając cywilom ani kamerom zbliżyć się do chmury.",
        "Załogi SAFD i EMS ustawiają się wyłącznie w strefie zimnej (Cold Zone), czekając na otwarcie korytarza Decon."
      ],
      rpNote: "Jasne wyodrębnienie trzech stref (Hot/Warm/Cold) w rozmowie radiowej i ustawieniu aut na mapie wygląda fenomenalnie na każdym serwerze RP."
    },
    commonMistakes: [
      "Brak wyraźnego podziału — karetki, radiowozy i dziennikarze stoją na jednej linii tuż przy wycieku.",
      "Dopuszczanie świadków lub uciekających kierowców prosto do wozu dowodzenia bez dekontaminacji.",
      "Zbyt małe wyznaczenie strefy Hot Zone bez uwzględnienia kierunku wiatru."
    ],
    relatedIds: ["cat12-strefa-goraca", "cat12-strefa-ciepla", "cat12-strefa-zimna", "cat12-dekontaminacja"],
    sourceIds: ["osha_hazwoper", "dot_erg", "fema_nims"]
  },
  {
    id: "cat12-strefa-goraca",
    categoryId: "cat-12",
    code: "12.9",
    title: "Strefa gorąca (Hot Zone — Exclusion Zone)",
    shortTitle: "Strefa gorąca (Hot Zone)",
    badge: "Strefa • OSHA Technician Only",
    standardType: "real",
    trainingRequired: "Wymagane szkolenie HazMat Technician (OSHA 29 CFR 1910.120)",
    tags: ["Hot Zone", "Exclusion Zone", "strefa gorąca", "HazMat Technician", "Entry Team", "Backup Team", "Buddy System"],
    summary:
      "Strefa Gorąca (Hot Zone / Exclusion Zone) to obszar bezpośredniego kontaktu ze skażeniem, oparami toksycznymi lub zagrożeniem wybuchu. Wejście do niej jest bezwzględnie zabronione dla ratowników Awareness i Operations — przysługuje wyłącznie certyfikowanym zespołom HazMat Technician w odpowiednim poziomie PPE!",
    photoId: "hazmat_suits",
    basicInfo: [
      "Wewnątrz Hot Zone znajdują się wszystkie źródła wycieku, rozlane substancje, chmury gazów lub uszkodzone pojemniki. Granicę strefy wyznacza się zawsze z bezpiecznym marginesem za pomocą taśm, pachołków i barier fizycznych (Hotline).",
      "Wejście do Strefy Gorącej (Entry) jest możliwe wyłącznie po spełnieniu rygorystycznych warunków: certyfikowani HazMat Technicians, praca w parach (Buddy System), zatwierdzony przez Safety Officer plan wejścia (Site Safety Plan), gotowy zespół asekuracyjny (Backup Team) na zewnątrz oraz uruchomiony i sprawdzony korytarz dekontaminacji (Decon Ready!).",
      "Zadania w Hot Zone obejmują m.in.: pomiary i pobieranie próbek specjalistycznymi detektorami, zatrzymanie wycieku (plugging/patching/valve shutoff), przenoszenie pojemników do beczek zabezpieczających (overpack drums) oraz ratownictwo osób uwięzionych w skażeniu.",
      "NIGDY nie wolno wchodzić do Hot Zone samotnie ani wysyłać tam nieprzeszkolonego strażaka z podstawowego wozu Engine czy policjanta."
    ],
    purpose:
      "Ścisła kontrola dostępu do obszaru śmiertelnego zagrożenia oraz zapewnienie pełnej asekuracji dla wyspecjalizowanych zespołów HazMat.",
    whenToUse: [
      "Podczas każdej akcji wymagającej bezpośredniego podejścia do źródła wycieku lub wykonania pomiarów chemicznych.",
      "W trakcie odprawy przed wejściem zespołu Entry Team."
    ],
    equipment: [
      { name: "Kombinezony gazoszczelne lub chemoodporne (Level A / B)", note: "Dobór zależny od substancji i ryzyka oparów przez skórę" },
      { name: "Detektory wielogazowe / PID / rurki wskaźnikowe", note: "Stałe monitorowanie atmosfery (O2, LEL, CO, H2S, VOC)" },
      { name: "Zestaw uszczelniający (HazMat Plugging & Patching Kit)", note: "Narzędzia nieiskrzące do tamowania wycieków" }
    ],
    flowchart: {
      title: "Warunki bezpiecznego wejścia do Hot Zone (Go / No-Go)",
      nodes: [
        { id: "hz1", label: "Plan wejścia zespołu Entry Team", type: "start", detail: "Przygotowany przez HazMat Group Supervisor i Safety Officer." },
        { id: "hz2", label: "Czy zespół posiada certyfikat HazMat Technician?", type: "decision", yesTo: "hz3", noTo: "hz6" },
        { id: "hz3", label: "Czy działają: Backup Team i korytarz Decon?", type: "decision", yesTo: "hz4", noTo: "hz6" },
        { id: "hz4", label: "Zapis w Entry Log (czas, powietrze, łączność)", type: "process", detail: "Praca w parze (Buddy System), nieprzekraczalny limit czasu." },
        { id: "hz5", label: "Zezwolenie na wejście do Hot Zone", type: "end", detail: "Wyjście WYŁĄCZNIE przez Warm Zone (Decon)." },
        { id: "hz6", label: "STOP — ZAKAZ WEJŚCIA!", type: "warning", detail: "Niespełniony warunek bezpieczeństwa lub brak uprawnień." }
      ]
    },
    steps: [
      {
        title: "Zweryfikuj uprawnienia i stan zdrowia zespołu (Pre-Entry Medical)",
        desc: "Przed założeniem kombinezonu Level A/B zmierz ratownikom ciśnienie krwi, tętno i temperaturę — praca w hermetycznym stroju powoduje ogromne obciążenie cieplne."
      },
      {
        title: "Uruchom zespół asekuracyjny (Backup Team) i Decon PRZED wejściem",
        desc: "Zespół asekuracyjny musi być ubrany w taki sam poziom PPE i gotowy do natychmiastowej interwencji, zanim Entry Team przekroczy granicę Hotline."
      },
      {
        title: "Prowadź ścisłą kontrolę czasu i powietrza",
        desc: "Rejestruj godzinę wejścia, początkowe ciśnienie w butli SCBA i sprawdzaj samopoczucie przez radio co kilka minut. Odwrót następuje z dużym zapasem powietrza na dekontaminację!"
      }
    ],
    safety: {
      level: "danger",
      title: "Żelazny zakaz wejścia dla załóg Awareness i Operations",
      items: [
        "Nieprzeszkoleni strażacy (Awareness/Operations) nie wchodzą do Strefy Gorącej pod żadnym pozorem!",
        "Powrót z Hot Zone odbywa się ZAWSZE z dużym zapasem powietrza w butli (zanim zawyje alarm rezerwy!), aby starczyło go na cały proces mycia w korytarzu dekontaminacji."
      ]
    },
    rpExample: {
      title: "Zatwierdzenie wejścia HazMat Entry Team",
      dispatch: "Dispatch: HazMat 18 melduje gotowość pary Entry Team.",
      radio: [
        "HazMat Safety: „Command, Decon Corridor is fully charged and staffed. Backup Team is dressed and standing by on air line. Medical baselines complete. Entry Team cleared to enter Hot Zone for recon and valve shutoff — 15-minute working limit.”"
      ],
      narrative: [
        "Zwykłe załogi Engine stoją w bezpiecznej strefie i nie zbliżają się do beczek.",
        "Dopiero po potwierdzeniu działającego Backup Team i gotowego korytarza Decon dwóch techników HazMat wchodzi w głąb Hot Zone."
      ],
      rpNote: "Nawet jeśli na serwerze RP brakuje dedykowanej frakcji HazMat, można odegrać bezpieczną izolację i oczekiwanie na 'specjalistyczny zespół stanowy' zamiast wysyłać rekruta w zwykłym stroju."
    },
    commonMistakes: [
      "Wysyłanie nieprzeszkolonego strażaka lub policjanta do Hot Zone po poszkodowanego.",
      "Wejście zespołu Entry Team zanim zostanie uruchomiony korytarz dekontaminacji (Decon).",
      "Brak zapasu powietrza na samo przejście przez procedurę zmywania po wyjściu."
    ],
    relatedIds: ["cat12-czym-jest-hazmat", "cat12-strefa-ciepla", "cat12-dekontaminacja", "cat12-ochrona-ratownikow-ppe"],
    sourceIds: ["osha_hazwoper", "fema_nims", "safd_rp"]
  },
  {
    id: "cat12-strefa-ciepla",
    categoryId: "cat-12",
    code: "12.10",
    title: "Strefa ciepła (Warm Zone — Contamination Reduction Zone)",
    shortTitle: "Strefa ciepła (Warm Zone)",
    badge: "Strefa • OSHA / Operations",
    standardType: "real",
    tags: ["Warm Zone", "CRZ", "Contamination Reduction Zone", "strefa ciepła", "korytarz dekontaminacji", "Control Point", "runoff"],
    summary:
      "Strefa Ciepła (Warm Zone / Contamination Reduction Zone — CRZ) to bufor bezpieczeństwa otaczający Strefę Gorącą. Tutaj odbywa się dekontaminacja ludzi, sprzętu i ofiar, a także kontrola dostępu — w wyznaczonym punkcie pod wiatr i na lekkim spadku zatrzymującym ścieki z powrotem w stronę skażenia.",
    photoId: "hazmat_decon",
    basicInfo: [
      "Głównym zadaniem Strefy Ciepłej jest zatrzymanie przenoszenia substancji niebezpiecznych na butach, kombinezonach, narzędziach i ciałach poszkodowanych. Wszystkie osoby i sprzęty opuszczające Hot Zone muszą przejść przez wyznaczony tutaj korytarz dekontaminacji (Decon Corridor).",
      "Wyznacza się tylko jeden kontrolowany punkt przejścia między strefą Gorącą i Ciepłą (Hotline Access Control Point) oraz jeden między Ciepłą i Zimną (Contamination Control Line). Pozwala to dokładnie spisywać wejścia i zapobiega 'zgubieniu' skażonej osoby.",
      "Personel pracujący w Strefie Ciepłej (zazwyczaj strażacy poziomu Operations wspierani przez HazMat Team) również nosi odpowiednie środki ochrony osobistej (zwykle o jeden poziom niżej niż Entry Team, ale wystarczające przeciw rozbryzgom i wdychaniu — np. Level B/C lub strój ochronny z aparatem oddechowym zgodnie z oceną ryzyka).",
      "Bardzo ważna jest ochrona środowiska: woda użyta do spłukiwania (decon runoff) jest skażona i nie może swobodnie spływać do kanalizacji deszczowej ani rzeki — zatrzymuje się ją w basenach wychwytowych (decon pools) i wałach z rękawów (diking)."
    ],
    purpose:
      "Skuteczne usunięcie skażenia z ludzi i sprzętu przed ich wejściem do czystej Strefy Zimnej (Cold Zone).",
    whenToUse: [
      "Zawsze równolegle z wyznaczaniem Hot Zone — żaden zespół nie wchodzi do skażenia bez działającego CRZ.",
      "Podczas ewakuacji skażonych cywilów (mass decon)."
    ],
    equipment: [
      { name: "Baseny dekontaminacyjne (decon pools) i plandeki", note: "Wychwytywanie skażonej wody popłucznej" },
      { name: "Prysznice przenośne, szczotki i detergenty", note: "Mechaniczne usuwanie cząstek i roztworów" },
      { name: "Worki na odpady skażone i odzież zastępcza", note: "Zabezpieczenie brudnych ubrań i zestawów po zdjęciu" }
    ],
    flowchart: {
      title: "Przepływ przez Strefę Ciepłą (CRZ)",
      nodes: [
        { id: "wz1", label: "Wyjście z Hot Zone (Entry Team / ofiara)", type: "start", detail: "Wyłącznie przez punkt Hotline." },
        { id: "wz2", label: "Zatrzymanie na stanowisku odkładania sprzętu (Tool Drop)", type: "process", detail: "Narzędzia zostają po 'brudnej' stronie do oddzielnego czyszczenia." },
        { id: "wz3", label: "Przejście przez stanowiska mycia (Decon)", type: "process", detail: "Zbiór skażonej wody w basenach — brak spływu do studzienek." },
        { id: "wz4", label: "Zdjęcie kombinezonu / odzieży (Doffing) bez kontaktu skóry", type: "warning", detail: "Zapakuj do opisanych worków na odpady." },
        { id: "wz5", label: "Potwierdzenie czystości → przejście do Cold Zone", type: "end", detail: "Ocena medyczna w strefie czystej (Rehab / EMS)." }
      ]
    },
    steps: [
      {
        title: "Ustaw korytarz Decon pod wiatr od skażenia",
        desc: "Wybierz twardą nawierzchnię (asfalt/beton) o lekkim nachyleniu od Cold Zone ku Hot Zone, aby skażona woda nigdy nie płynęła do czystej strefy."
      },
      {
        title: "Chroń obsługę Strefy Ciepłej",
        desc: "Strażacy myjący skażone osoby muszą sami posiadać ochronę dróg oddechowych i skóry przeciw rozbryzgom (splash protection)."
      },
      {
        title: "Zabezpiecz studzienki burzowe",
        desc: "Przed uruchomieniem wody użyj mat uszczelniających lub worków z piaskiem na pobliskich kratkach kanalizacyjnych."
      }
    ],
    safety: {
      level: "warning",
      title: "Kontrola ścieków i wtórnego skażenia",
      items: [
        "Woda z mycia chemikaliów traktowana jest jako odpad niebezpieczny — poinformuj odpowiednią służbę środowiskową o jej zabezpieczeniu w basenach.",
        "Nie pozwól ratownikowi w skażonym stroju iść w głąb Cold Zone 'tylko po łyk wody'."
      ]
    },
    rpExample: {
      title: "Rozłożenie Warm Zone podczas wycieku pestycydu",
      dispatch: "Dispatch: Engine 18, jaki jest status korytarza dekontaminacji?",
      radio: [
        "Decon Group: „Command, Warm Zone established on asphalt driveway upwind of spill. Storm drain covered with plastic and sandbags. Two decon pools set up with warm water supply and soap solution — ready to receive Entry Team or exposed workers.”"
      ],
      narrative: [
        "Załoga poziomu Operations sprawnie zakrywa studzienkę kanalizacyjną, ustawia plandekę i baseny wychwytowe.",
        "Strefa Ciepła działa jako szczelna 'śluza' przed wejściem ratowników i cywilów do czystej Strefy Zimnej."
      ],
      rpNote: "Nawet samo położenie worków na studzienkę i rozłożenie strefy zmywania świetnie wzbogaca operacje HazMat w RP."
    },
    commonMistakes: [
      "Brak wychwytywania wody popłucznej — toksyczne mydliny spływają prosto do kanału burzowego.",
      "Ustawienie strefy Decon po stronie zawietrznej (dym i gazy lecą w twarz obsłudze).",
      "Pozwalanie pracownikom Decon na pracę w samych rękawicach lateksowych bez ochrony oczu i dróg oddechowych."
    ],
    relatedIds: ["cat12-izolacja-strefy", "cat12-strefa-goraca", "cat12-dekontaminacja"],
    sourceIds: ["osha_hazwoper", "dot_erg"]
  },
  {
    id: "cat12-strefa-zimna",
    categoryId: "cat-12",
    code: "12.11",
    title: "Strefa zimna (Cold Zone — Support Zone)",
    shortTitle: "Strefa zimna (Cold Zone)",
    badge: "Strefa • ICS / Wsparcie",
    standardType: "real",
    tags: ["Cold Zone", "Support Zone", "strefa zimna", "ICP", "Staging", "Rehab", "EMS", "PIO"],
    summary:
      "Strefa Zimna (Cold Zone / Support Zone) to obszar uznany za wolny od skażenia i bezpieczny dla normalnego ubioru służbowego oraz personelu pomocniczego. Tutaj znajduje się stanowisko dowodzenia (ICP), strefa koncentracji pojazdów (Staging), zespoły EMS dla oczyszczonych pacjentów oraz punkt regeneracji (Rehab).",
    photoId: "command_post",
    basicInfo: [
      "Strefa Zimna jest zlokalizowana zawsze pod wiatr (upwind) i wyżej (uphill) względem zdarzenia, poza zasięgiem przewidywanego rozprzestrzeniania chmury lub wycieku.",
      "W obrębie Cold Zone działają wszystkie elementy zaplecza ICS: Incident Command Post (ICP), Staging Area dla nadjeżdżających jednostek, punkt rehabilitacji medycznej dla zespołów po wyjściu z kombinezonów (Rehab), karetki EMS gotowe do transportu zdekontaminowanych ofiar oraz strefa prasowa (PIO / Media Area) poza ścisłą pracą służb.",
      "Ruch do i z Cold Zone jest pilnowany przez policję (LSPD/LSSD/SAHP), która utrzymuje zewnętrzny pierścień (outer perimeter), blokuje dostęp cywilom i dba o drożność tras ewakuacyjnych do szpitali.",
      "Jeżeli wiatr gwałtownie zmieni kierunek lub chmura zacznie się rozszerzać, granica Cold Zone musi natychmiast zostać przeniesiona jeszcze dalej — bezpieczeństwo dowództwa i EMS wymaga stałego nadzoru pogodowego."
    ],
    purpose:
      "Utrzymanie czystego, bezpiecznego i dobrze zorganizowanego zaplecza dowodzenia, medycyny i logistyki na zdarzeniu HazMat.",
    whenToUse: [
      "Podczas każdego zdarzenia wymagającego strefowania HazMat.",
      "Przy planowaniu miejsc postoju dla karetek EMS, pojazdów policji oraz pojazdów wsparcia."
    ],
    equipment: [
      { name: "Namiot / pojazd dowódczy (ICP)", note: "Centrum łączności i dokumentacji zdarzenia" },
      { name: "Strefa Rehab (woda, elektrolity, cień, ciśnieniomierz)", note: "Regeneracja i badanie medyczne ratowników po wyjściu z PPE" },
      { name: "Karetki EMS gotowe do transportu", note: "Przyjmują wyłącznie pacjentów po zakończeniu dekontaminacji!" }
    ],
    flowchart: {
      title: "Funkcjonowanie Strefy Zimnej (Support Zone)",
      nodes: [
        { id: "cz1", label: "Wybór miejsca pod wiatr i wyżej poza perymetrem", type: "start", detail: "Potwierdź bezpieczeństwo względem kierunku chmury." },
        { id: "cz2", label: "Rozmieść: ICP, Staging, EMS, Rehab", type: "process", detail: "Zachowaj czysty korytarz dojazdu i odjazdu." },
        { id: "cz3", label: "Czy przybywa nieoczyszczony świadek lub ranny?", type: "decision", yesTo: "cz4", noTo: "cz5" },
        { id: "cz4", label: "Zatrzymaj i przekieruj natychmiast do Warm Zone / Decon!", type: "warning", detail: "Nie wpuszczaj do karetek ani ICP przed zmyciem!" },
        { id: "cz5", label: "Monitoruj wiatr — gotowość do relokacji ICP", type: "end", detail: "Stała koordynacja z Safety Officer i policją." }
      ]
    },
    steps: [
      {
        title: "Oddziel logistykę od zagrożenia",
        desc: "Ustaw wszystkie niepracujące bezpośrednio pojazdy (w tym media i dowództwo) wyłącznie w strefie zimnej."
      },
      {
        title: "Przygotuj Rehab dla techników HazMat",
        desc: "Praca w hermetycznym kombinezonie Level A/B błyskawicznie odwadnia i podnosi tętno. Każdy wychodzący ratownik przechodzi badanie parametrów życiowych i otrzymuje napoje w Cold Zone."
      },
      {
        title: "Zabezpiecz ciągłą komunikację ze szpitalem",
        desc: "Powiadom wcześniej SOR (hospital notification) o rodzaju substancji oraz potwierdź, czy pacjenci przeszli pełną dekontaminację w terenie."
      }
    ],
    safety: {
      level: "info",
      title: "Cold Zone nie jest niezmienna",
      items: [
        "W przypadku zmiany kierunku wiatru lub gwałtownego rozszczelnienia zbiornika obecna strefa zimna może w kilka sekund stać się strefą skażoną — miej zawsze gotowy plan przeniesienia ICP i Staging.",
        "Utrzymuj dyscyplinę — żaden 'gość' ani policjant nie powinien przekraczać linii kontroli z powrotem do Warm/Hot Zone bez zezwolenia Safety Officer."
      ]
    },
    rpExample: {
      title: "Koordynacja EMS i ICP w strefie zimnej",
      dispatch: "Dispatch: Medic 18 zgłasza przybycie do zdarzenia chemicznego.",
      radio: [
        "IC: „Medic 18, proceed to Cold Zone Staging on the north side of Maple Avenue — stay upwind. Do NOT take any self-evacuated patients into the ambulance until Decon Group clears them.”"
      ],
      narrative: [
        "Karetka parkuje daleko od miejsca wycieku, chroniąc swój sprzęt i obsadę przed wtórnym skażeniem.",
        "Po przejściu poszkodowanego przez korytarz Decon ratownicy EMS bezpiecznie przejmują go w czystej strefie zimnej."
      ],
      rpNote: "Uważne niedopuszczanie skażonego cywila do karetki w strefie zimnej to świetny, autentyczny szczegół rozgrywki EMS + HazMat."
    },
    commonMistakes: [
      "Parkowanie wszystkich karetek i aut dowodzenia na jednym ciasnym placu zbyt blisko skażenia.",
      "Przejmowanie poszkodowanych wprost z ulicy bez wcześniejszego potwierdzenia dekontaminacji.",
      "Zapominanie o poinformowaniu szpitala docelowego o substancji biorącej udział w zdarzeniu."
    ],
    relatedIds: ["cat12-izolacja-strefy", "cat12-strefa-ciepla", "cat12-dekontaminacja"],
    sourceIds: ["osha_hazwoper", "fema_nims"]
  },
  {
    id: "cat12-dekontaminacja",
    categoryId: "cat-12",
    code: "12.12",
    title: "Dekontaminacja (Gross vs Technical Decon)",
    shortTitle: "Dekontaminacja",
    badge: "Decon • Operations / Tech",
    standardType: "real",
    tags: ["dekontaminacja", "Decon", "Gross Decon", "Technical Decon", "Emergency Decon", "mass decon", "ladder pipe", "water reactive"],
    summary:
      "Dekontaminacja (Decon) to proces usuwania lub neutralizacji substancji niebezpiecznych z ciała, odzieży i sprzętu. Wyróżniamy szybkie spłukiwanie wstępne (Emergency / Gross Decon — często wykonywane przez załogi Operations) oraz wieloetapową dekontaminację techniczną (Technical Decon) stosowaną dla zespołów HazMat Team.",
    photoId: "hazmat_decon",
    basicInfo: [
      "Emergency / Gross Decon (dekontaminacja wstępna / masowa): szybkie zmycie największej ilości substancji za pomocą dużej ilości wody pod niskim ciśnieniem (np. mgła wodna z dwóch wozów lub kurtyna z linii wężowych) oraz zdjęcie wierzchniej odzieży. Sama czynność zdjęcia ubrania (strip) usuwa znaczną większość skażenia powierzchniowego!",
      "Technical Decon (dekontaminacja techniczna / dokładna): kontrolowany, wielostanowiskowy korytarz (często 6–9 stacji) przeznaczony dla zespołów HazMat wychodzących z Hot Zone. Obejmuje odłożenie narzędzi, zmywanie detergentem i miękkimi szczotkami, płukanie, kontrolowane zdejmowanie kombinezonu (doffing) bez dotykania zewnętrznej strony oraz ocenę medyczną.",
      "Uwaga krytyczna na substancje reaktywne z wodą (Water-Reactive — klasa 4.3, NFPA 'W'): spłukiwanie ich wodą może wywołać gwałtowną reakcję i poparzenia! Przed użyciem wody należy zawsze zweryfikować, czy substancja nie jest reaktywna z wodą (wtedy stosuje się najpierw usuwanie suche — dry decon / szczotkowanie).",
      "Dekontaminacja nigdy nie kończy się na rzuceniu 'trochę wody' — w przypadku cywilów należy zapewnić prywatność (parawany), odzież zastępczą, ochronę przed wychłodzeniem (hipotermią w zimny dzień!) oraz nadzór medyczny."
    ],
    purpose:
      "Bezpieczne i szybkie usunięcie substancji niebezpiecznych z ludzi i sprzętu bez powodowania wtórnych obrażeń chemicznych lub termicznych.",
    whenToUse: [
      "Emergency / Gross Decon: natychmiast przy skażeniu nieprzytomnego/cierpiącego cywila lub uszkodzeniu kombinezonu ratownika.",
      "Technical Decon: po każdym planowanym wyjściu zespołu Entry Team z Hot Zone."
    ],
    equipment: [
      { name: "Linie mgłowe / prysznic polowy / kurtyny wodne", note: "Duża objętość wody, NISKIE ciśnienie (nie wciskaj trucizny w skórę!)" },
      { name: "Baseny wychwytowe i szczotki miękkie z detergentem", note: "Do Technical Decon oraz ochrony środowiska" },
      { name: "Parawany prywatności i koce / odzież zastępcza", note: "Poszanowanie godności i profilaktyka hipotermii" }
    ],
    flowchart: {
      title: "Wybór metody dekontaminacji",
      nodes: [
        { id: "dc1", label: "Skażony człowiek lub sprzęt wychodzi z Hot Zone", type: "start", detail: "Zatrzymaj na wejściu do Warm Zone." },
        { id: "dc2", label: "Czy substancja jest reaktywna z wodą (Klasa 4.3 / 'W')?", type: "decision", yesTo: "dc3", noTo: "dc4" },
        { id: "dc3", label: "DRY DECON (usuwanie na sucho / odkurzacz / szczotka)", type: "warning", detail: "Nie polewaj wodą przed potwierdzeniem przez HazMat Team!" },
        { id: "dc4", label: "Czy to nagłe zagrożenie życia lub skażenie wielu osób?", type: "decision", yesTo: "dc5", noTo: "dc6" },
        { id: "dc5", label: "Gross / Emergency Decon (zdjęcie odzieży + spłukanie)", type: "process", detail: "Szybko, niskie ciśnienie wody, zapewnij parawany." },
        { id: "dc6", label: "Technical Decon (wieloetapowy korytarz)", type: "end", detail: "Szczotkowanie, płukanie, bezpieczne zdjęcie PPE, kontrola medyczna." }
      ]
    },
    steps: [
      {
        title: "Usuń wierzchnią odzież (Strip & Bag)",
        desc: "Zachowując maksymalną prywatność, pomóż zdjąć skażoną odzież tak, aby nie przeciągać jej przez twarz (rozcinaj od góry/boków w razie potrzeby). Spakuj rzeczy do oznakowanych worków."
      },
      {
        title: "Stosuj niskie ciśnienie i dużo wody (High Volume, Low Pressure)",
        desc: "Obfite, łagodne spłukiwanie przez min. kilkanaście minut (zależnie od substancji wg ERG/SDS) rozcieńcza i usuwa substancję. Wysokie ciśnienie wciska chemikalia w pory skóry i rozpryskuje aerozol."
      },
      {
        title: "Zabezpiecz godność i temperaturę ciała",
        desc: "Użyj parawanów oraz ciepłej wody, jeśli jest dostępna. Po zakończeniu osusz i okryj poszkodowanego suchym kocem lub kombinezonem zastępczym przed przekazaniem EMS."
      }
    ],
    safety: {
      level: "danger",
      title: "Kiedy woda może zaszkodzić!",
      items: [
        "Woda na nieusunięty suchy proszek metali alkalicznych (sód, potas) lub stężone substancje klasy 4.3 powoduje gwałtowną reakcję chemiczną!",
        "Ratownicy wykonujący spłukiwanie muszą unikać rozbryzgów do własnych oczu i ust — obowiązkowa ochrona PPE w Strefie Ciepłej."
      ]
    },
    rpExample: {
      title: "Szybki Gross Decon dla dwóch pracowników magazynu",
      dispatch: "Dispatch: Unit 18, dwóch pracowników wybiegło ze strefy wycieku żrącej zasady z mokrymi kombinezonami.",
      radio: [
        "Engine 18: „Command, confirmed Class 8 corrosive — not water reactive. Initiating Emergency Gross Decon between Engine 18 and Engine 12 using low-pressure fog lines and privacy tarps. EMS ready at clean side once stripped and flushed.”"
      ],
      narrative: [
        "Załoga w ciągu kilku minut tworzy korytarz między dwoma wozami z rozciągniętą plandeką, usuwa skażone ubrania robocze i obficie płucze skórę niskim ciśnieniem.",
        "Dopiero po pełnym spłukaniu pracownicy w kocach termicznych trafiają do karetek w Strefie Zimnej."
      ],
      rpNote: "Dodanie detalu 'low-pressure fog, privacy tarps, strip outer clothing' nadaje scenie dekontaminacji ogromny realizm bez zbędnej komplikacji."
    },
    commonMistakes: [
      "Spłukiwanie ludzi silnym prądem zwartym z prądownicy (ryzyko obrażeń i rozpryśnięcia chemikaliów!).",
      "Brak osłonięcia poszkodowanych i narażenie na upokorzenie lub wychłodzenie.",
      "Polewanie wodą substancji reaktywnej z wodą (brak sprawdzenia klasy 4.3 / 'W')."
    ],
    relatedIds: ["cat12-strefa-ciepla", "cat12-strefa-goraca", "cat12-ochrona-ratownikow-ppe"],
    sourceIds: ["osha_hazwoper", "dot_erg", "safd_rp"]
  },
  {
    id: "cat12-ochrona-ratownikow-ppe",
    categoryId: "cat-12",
    code: "12.13",
    title: "Ochrona ratowników (Levels A / B / C / D PPE)",
    shortTitle: "Poziomy ochrony A/B/C/D",
    badge: "PPE HazMat • OSHA / EPA",
    standardType: "real",
    trainingRequired: "Poziomy A i B: wyłącznie przeszkolony personel HazMat / zgodny z 29 CFR 1910.120",
    tags: ["Level A", "Level B", "Level C", "Level D", "PPE HazMat", "gazoszczelny", "SCBA", "APR", "kombinezon chemiczny"],
    summary:
      "EPA i OSHA dzielą środki ochrony osobistej do działań HazMat na cztery poziomy: od najwyższego gazoszczelnego Level A (ochrona dróg oddechowych i skóry przed oparami) po podstawowy Level D (zwykły mundur roboczy bez zagrożenia skażeniem). Wyższy poziom nie zawsze jest 'lepszy' — dobiera się go do znanego zagrożenia ze względu na ogromne obciążenie cieplne.",
    photoId: "hazmat_suits",
    basicInfo: [
      "Level A (najwyższy poziom ochrony): całkowicie hermetyczny, gazoszczelny kombinezon (vapor-protective encapsulating suit) noszony nad aparatem SCBA, z podwójnymi rękawicami chemoodpornymi i butami. Stosowany przy nieznanych substancjach, wysokim stężeniu toksycznych oparów wnikających przez skórę lub w zamkniętych przestrzeniach o wysokim ryzyku.",
      "Level B (wysoka ochrona dróg oddechowych, niższa skóry przed oparami): aparat SCBA (na zewnątrz lub pod płaszczem) oraz odzież chroniąca przed rozbryzgami cieczy (liquid splash-protective suit — NIE jest gazoszczelna!). Stosowany, gdy substancja jest groźna przy wdychaniu lub w braku tlenu, ale nie zagraża skórze w formie gazu.",
      "Level C: kombinezon chroniący przed rozbryzgami oraz maska filtrująca z pochłaniaczem (APR / PAPR — bez własnego zapasu powietrza!). Możliwy WYŁĄCZNIE wtedy, gdy znany jest rodzaj i stężenie substancji, w powietrzu jest odpowiedni poziom tlenu (min. 19.5%) i filtr realnie zatrzymuje ten konkretny związek.",
      "Level D: zwykły mundur roboczy, buty ochronne, okulary, kask — zapewnia zerową ochronę przed chemikaliami i oparami. Dopuszczalny wyłącznie w czystej Strefie Zimnej (Cold Zone)."
    ],
    purpose:
      "Właściwy dobór poziomu ochrony chemicznej w zależności od toksyczności, drogi wchłaniania oraz znajomości substancji.",
    whenToUse: [
      "Podczas odprawy przed wejściem zespołu HazMat Team do Hot Zone (dobór Level A vs B).",
      "Podczas organizowania Strefy Ciepłej (Decon) i Strefy Zimnej (Level D)."
    ],
    equipment: [
      { name: "Kombinezon gazoszczelny Level A", note: "Tylko certyfikowany HazMat Technician — bardzo krótki czas pracy" },
      { name: "Kombinezon rozbryzgowy Level B + SCBA", note: "Częsty wybór do rozpoznania i pracy w strefie Decon" },
      { name: "Maska APR/PAPR (Level C)", note: "Nigdy nie stosuj przy nieznanym gazie ani braku tlenu!" }
    ],
    flowchart: {
      title: "Dobór poziomu ochrony (OSHA / EPA)",
      nodes: [
        { id: "pp1", label: "Czy substancja jest nieznana lub wchłaniana przez skórę jako gaz?", type: "decision", yesTo: "pp2", noTo: "pp3" },
        { id: "pp2", label: "LEVEL A (gazoszczelny + SCBA)", type: "warning", detail: "Wyłącznie HazMat Technician, stały nadzór medyczny i Backup Team." },
        { id: "pp3", label: "Czy zagrożone są drogi oddechowe / brak tlenu (<19.5%)?", type: "decision", yesTo: "pp4", noTo: "pp5" },
        { id: "pp4", label: "LEVEL B (ochrona przed rozbryzgami + SCBA)", type: "process", detail: "Standard dla znanych gazów/cieczy wymagających powietrza z butli." },
        { id: "pp5", label: "Czy stężenie jest znane i filtr APR zapewnia pełną ochronę?", type: "decision", yesTo: "pp6", noTo: "pp7" },
        { id: "pp6", label: "LEVEL C (maska filtrująca + kombinezon)", type: "process", detail: "Sprawdź typ pochłaniacza — nigdy do IDLH!" },
        { id: "pp7", label: "LEVEL D (wyłącznie Cold Zone!)", type: "end", detail: "Zwykłe umundurowanie bez ochrony chemicznej." }
      ]
    },
    steps: [
      {
        title: "Pamiętaj o ograniczeniu stroju strukturalnego (Turnout Gear)",
        desc: "Zwykły mundur bojowy strażaka (NFPA 1971) NIE jest odpowiednikiem Level A ani Level B do długotrwałego kontaktu z chemikaliami! Chroni głównie przed ogniem i krótkotrwałym ciepłem, nie przed przenikaniem kwasów i oparów."
      },
      {
        title: "Sprawdź szczelność i czas przydatności rękawic/kombinezonu",
        desc: "Nie każdy kombinezon 'żółty' lub 'niebieski' jest odporny na wszystkie substancje — zawsze sprawdzaj tabelę odporności chemicznej (permeation chart) przed wejściem!"
      },
      {
        title: "Uwzględnij stres cieplny w Level A",
        desc: "Temperatura wewnątrz gazoszczelnego kombinezonu rośnie błyskawicznie. Planuj krótkie zmiany (często 15–20 minut) i obowiązkowy odpoczynek w Rehab."
      }
    ],
    table: {
      caption: "Poziomy ochrony osobistej HazMat (EPA / OSHA)",
      headers: ["Poziom", "Ochrona oddechowa", "Ochrona skóry / ciała", "Typowe zastosowanie"],
      rows: [
        ["Level A", "SCBA (lub linia powietrzna)", "Pełny gazoszczelny kombinezon (vapor-tight)", "Nieznana substancja, toksyczne opary przez skórę (np. chlor wysokie stężenie)"],
        ["Level B", "SCBA (lub linia powietrzna)", "Odzież przeciw rozbryzgom (liquid splash)", "Wysokie ryzyko wdychania / mało tlenu, brak gazowego wchłaniania skórą"],
        ["Level C", "Filtrująca (APR / PAPR)", "Odzież przeciw rozbryzgom", "Znana substancja, znane niskie stężenie, O2 ≥ 19.5% (często wsparcie Decon)"],
        ["Level D", "Brak", "Mundur roboczy, buty, kask, okulary", "Wyłącznie czysta Strefa Zimna (Cold Zone)"]
      ]
    },
    safety: {
      level: "danger",
      title: "Kiedy NIE wolno używać masek filtrujących (Level C)",
      items: [
        "Nigdy nie zakładaj maski z pochłaniaczem (APR) przy nieznanej substancji, braku pomiaru tlenu (<19.5%) ani w strefie bezpośredniego zagrożenia życia i zdrowia (IDLH)!",
        "Kolor kombinezonu (np. żółty, zielony, biały) NIE oznacza poziomu ochrony — zawsze sprawdzaj etykietę certyfikacyjną producenta."
      ]
    },
    rpExample: {
      title: "Dobór Level A przez HazMat Team przy nieznanej beczce",
      dispatch: "Dispatch: HazMat 18, raport z rozpoznania potwierdza nieczytelną etykietę na rozszczelnionym zbiorniku i mgłę oparów.",
      radio: [
        "HazMat Team Lead: „Unknown vapor-producing material — per OSHA guidelines we are dressing Entry and Backup Teams in Level A fully encapsulating suits with SCBA. Decon team assigned Level B splash protection in Warm Zone.”"
      ],
      narrative: [
        "Zespół techników nie zgaduje — w obliczu nieznanych oparów od razu wybiera najwyższy gazoszczelny poziom A.",
        "Załoga wsparcia w Strefie Ciepłej zabezpiecza dekontaminację w ochronie Level B."
      ],
      rpNote: "Jasne wyjaśnienie w /me lub na radiu różnicy między Level A (gazoszczelny) i Level B (rozbryzgowy + SCBA) świetnie buduje autentyzm akcji HazMat."
    },
    commonMistakes: [
      "Wchodzenie do chmury chloru lub nieznanego gazu w zwykłym mundurze bojowym (Turnout Gear).",
      "Zakładanie maski filtrującej (Level C) na nieznaną substancję.",
      "Przekonanie, że kolor kombinezonu jednoznacznie gwarantuje klasę ochrony chemicznej."
    ],
    relatedIds: ["cat12-strefa-goraca", "cat12-dekontaminacja", "cat12-nieznana-substancja"],
    sourceIds: ["osha_hazwoper", "nfpa_1971", "dot_erg"]
  },
  {
    id: "cat12-wspolpraca-hazmat-team",
    categoryId: "cat-12",
    code: "12.14",
    title: "Współpraca z HazMat Team (Special Operations Integration)",
    shortTitle: "Współpraca z HazMat Team",
    badge: "Unified Ops • FEMA / NFPA",
    standardType: "hybrid",
    tags: ["HazMat Team", "HazMat Group Supervisor", "współpraca", "transfer of information", "przekazanie informacji", "Operations", "Technician"],
    summary:
      "Załoga pierwszorzutowa Engine/Truck nie rywalizuje z HazMat Team — przygotowuje dla niego bezpieczne pole działania. Przekazanie kompletnych informacji zebranych z bezpiecznej odległości, wyznaczony Staging i gotowa woda do Decon oszczędzają technikom cenne minuty.",
    photoId: "veh_hazmat_unit",
    basicInfo: [
      "Zanim specjalistyczny zespół HazMat Unit (np. HazMat 18 lub jednostka regionalna/stanowa) dojedzie na miejsce, pierwsze jednostki SAFD (Operations level) wykonują ogromną pracę: rozpoznanie z daleka, odcięcie ruchu, ewakuacja ludności pod wiatr, zatrzymanie wycieku na zewnątrz (np. zakrycie studzienek) oraz wstępne przygotowanie źródła wody do dekontaminacji.",
      "Po przybyciu HazMat Team jego dowódca obejmuje zwykle funkcję HazMat Group Supervisor podlegającego pod IC (albo włącza się do Unified Command w dużym zdarzeniu przemysłowym). IC nadal odpowiada za całą sytuację, ewakuację cywilów, logistykę i współpracę z policją.",
      "Błyskawiczny briefing przekazany zespołowi HazMat powinien zawierać: kierunek wiatru, lokalizację Hot/Warm/Cold Zone, wszelkie odczytane numery UN/NFPA 704, kontakt do kierowcy lub świadków z SDS, liczbę poszkodowanych oraz potwierdzenie, czy ktokolwiek wszedł już w strefę.",
      "W FiveM RP, jeśli serwer nie posiada aktywnego oddzielnego HazMat Team, rolę tę można realistycznie zrealizować poprzez certyfikowanych członków SAFD lub wspólną akcję z wyznaczonym oficerem ds. operacji specjalnych zgodnie z regulaminem serwera."
    ],
    purpose:
      "Sprawna integracja załóg podstawowych SAFD z wyspecjalizowanym zespołem HazMat Team bez chaosu decyzyjnego i straty czasu.",
    whenToUse: [
      "Przy każdym zdarzeniu przekraczającym poziom Awareness/Operations.",
      "Gdy na miejsce dojeżdża specjalistyczny pojazd HazMat Unit lub wsparcie regionalne."
    ],
    equipment: [
      { name: "Notatka / formularz ICS 201", note: "Uporządkowany briefing dla HazMat Group Supervisor" },
      { name: "Wóz Engine zabezpieczający hydrant / wodę", note: "Zasilanie korytarza dekontaminacji w Warm Zone" },
      { name: "Kanał taktyczny wyznaczony dla grupy HazMat", note: "Wyraźna łączność podczas pracy zespołów w aparatach SCBA" }
    ],
    flowchart: {
      title: "Przekazanie zadania zespołowi HazMat Team",
      nodes: [
        { id: "wh1", label: "Działania wstępne załogi Engine (Operations)", type: "start", detail: "Izolacja, ewakuacja, odczyt tablic z daleka, osłona studzienek." },
        { id: "wh2", label: "Przyjazd HazMat Team → zamelduj w Cold Zone Staging", type: "process", detail: "Nigdy nie wpuszczaj ciężarówki HazMat wprost w dym!" },
        { id: "wh3", label: "Briefing (IC → HazMat Group Supervisor)", type: "process", detail: "UN/NFPA, wiatr, SDS, liczba ofiar, status stref i Decon." },
        { id: "wh4", label: "Podział zadań (ICS)", type: "decision", yesTo: "wh5", noTo: "wh6" },
        { id: "wh5", label: "HazMat Team: Hot Zone / pomiary / tamowanie", type: "warning", detail: "Wyłączna odpowiedzialność techników z Backup Team." },
        { id: "wh6", label: "Engine / Policja: Decon, woda, perymetr, ewakuacja, Rehab", type: "end", detail: "Wsparcie logistyczne aż do zakończenia akcji." }
      ]
    },
    steps: [
      {
        title: "Przygotuj przejrzystą listę danych przed przyjazdem wsparcia",
        desc: "Zapisz dokładny czas zdarzenia, kierunek wiatru, lokalizację świadków, numery UN/NFPA oraz czy wystąpiło jakiekolwiek skażenie ludzi lub wody."
      },
      {
        title: "Zadbaj o miejsce do parkowania dużego pojazdu HazMat",
        desc: "Wóz HazMat Squad/Unit jest długi i wymaga równego miejsca w czystej Strefie Zimnej blisko wejścia do korytarza Decon."
      },
      {
        title: "Pozostań na przydzielonym odcinku wsparcia",
        desc: "Po przejęciu Hot Zone przez HazMat Team nie stój bezczynnie przy linii — zasilaj Decon, prowadź Rehab, kontroluj obecność i pomagaj policji w ochronie cywilów."
      }
    ],
    safety: {
      level: "info",
      title: "Bezpieczeństwo komunikacji w kombinezonie",
      items: [
        "W kombinezonach Level A i maskach SCBA mowa przez radio jest mocno stłumiona — utrzymuj absolutną ciszę radiową na kanale grupy HazMat podczas wejścia zespołu!",
        "Powtarzaj kluczowe dane (np. czas wejścia, ciśnienie w butli) metodą potwierdzenia (read-back)."
      ]
    },
    rpExample: {
      title: "Briefing dla HazMat 18 po dojeździe do wykolejonego wagonu",
      dispatch: "Dispatch: HazMat 18 melduje dojazd do punktu Staging.",
      radio: [
        "IC: „HazMat 18, link up at ICP — north side of the rail yard. Summary ready: UN 1005 Anhydrous Ammonia suspected, wind out of west at 10 mph, two workers evacuated and awaiting EMS after decon. Engine 18 supplying water for Warm Zone decon corridor.”"
      ],
      narrative: [
        "HazMat Team dostaje kompletny, czysty obraz sytuacji w 20 sekund — może od razu dobrać poziom ochrony i rozpocząć przygotowanie Entry Team.",
        "Engine 18 płynnie przechodzi do roli wsparcia wodnego i obsługi Decon."
      ],
      rpNote: "Tak sprawny briefing (transfer of information) pozwala uniknąć powtarzania tych samych pytań przez kolejnych 10 minut w RP."
    },
    commonMistakes: [
      "Brak zapisanych danych (numery UN, czas, świadkowie) — HazMat Team musi robić wszystko od zera.",
      "Zablokowanie drogi dojazdowej tak, że ciężki wóz HazMat Unit nie może podjechać pod strefę.",
      "Zagłuszanie kanału radiowego podczas kluczowych komunikatów Entry Team."
    ],
    relatedIds: ["cat12-czym-jest-hazmat", "cat12-strefa-goraca", "cat12-dokumentacja-hazmat"],
    sourceIds: ["fema_nims", "osha_hazwoper", "safd_rp"]
  },
  {
    id: "cat12-nieznana-substancja",
    categoryId: "cat-12",
    code: "12.15",
    title: "Postępowanie przy nieznanej substancji (Unknown Substance Protocol)",
    shortTitle: "Nieznana substancja",
    badge: "Krytyczne • ERG Guide 111",
    standardType: "real",
    trainingRequired: "Rozpoznanie z bliska / pomiary: wyłącznie HazMat Technician",
    tags: ["nieznana substancja", "unknown", "Guide 111", "biały proszek", "beczka", "worst-case", "no touch", "izolacja"],
    summary:
      "Gdy nie wiesz, z jaką substancją masz do czynienia (porzucone beczki, nieczytelna tablica, biały proszek w kopercie lub nieznana plama na jezdni), obowiązują dwie zasady: przyjmij najgorszy scenariusz (assume worst case) i zastosuj ERG Guide 111 (Mixed Load / Unidentified Cargo).",
    photoId: "gas_detector",
    basicInfo: [
      "Nieznana substancja to sytuacja najwyższej ostrożności — brak widocznego dymu lub zapachu nie oznacza braku zagrożenia (wiele substancji biologicznych, radiologicznych i chemicznych jest niewidocznych i bezwonnych).",
      "Dla załóg podstawowych SAFD (Awareness / Operations) obowiązuje bezwzględna zasada 'Don't touch, don't sniff, don't taste, don't step in it'. Zatrzymaj się pod wiatr, odizoluj obiekt w promieniu sugerowanym przez Guide 111 i wezwij HazMat Team.",
      "Guide 111 w ERG 2024 nakazuje wstępne założenie dużego ryzyka pożaru, wybuchu lub ostrej toksyczności — wycofanie osób postronnych, brak źródeł zapłonu oraz rezygnację ze spłukiwania wodą do momentu ustalenia reaktywności.",
      "Przy podejrzanych przesyłkach (np. biały proszek w budynku rządowym) natychmiast wyłącz wentylację/klimatyzację (HVAC) w porozumieniu z administratorem, zamknij drzwi pomieszczenia, nie przesypuj i nie zamiataj substancji, a obecnych w środku świadków zatrzymaj w jednym bezpiecznym pomieszczeniu do oceny przez HazMat Team i policję."
    ],
    purpose:
      "Uniknięcie przypadkowego zatrucia, wybuchu lub rozproszenia nieznanej substancji dzięki procedurze 'Worst-Case First'.",
    whenToUse: [
      "Porzucone, nieopisane beczki i kanistry na dzikim wysypisku lub przy autostradzie.",
      "Podejrzane przesyłki z proszkiem/cieczą lub wyciek ze zniszczonego pojazdu bez żadnych tablic.",
      "Każdy przypadek nieprzytomnych osób w pobliżu otwartych pojemników bez oczywistego urazu."
    ],
    equipment: [
      { name: "ERG 2024 — Guide 111", note: "Oficjalny przewodnik postępowania przy ładunku nieznanym" },
      { name: "Lornetka i aparat fotograficzny z zoomem", note: "Dokumentacja wizualna bez podchodzenia" },
      { name: "Taśma izolacyjna i bariery", note: "Fizyczne zabezpieczenie strefy wykluczenia" }
    ],
    flowchart: {
      title: "Procedura przy nieznanej substancji",
      nodes: [
        { id: "ns1", label: "Wykryta nieznana substancja / beczka / proszek", type: "start", detail: "STOP — nie dotykaj, nie wąchaj, nie zamiataj!" },
        { id: "ns2", label: "Zastosuj ERG Guide 111 — przyjmij najgorszy scenariusz", type: "warning", detail: "Izoluj szeroko pod wiatr i pod górę." },
        { id: "ns3", label: "Czy jest to wewnątrz budynku (np. proszek)?", type: "decision", yesTo: "ns4", noTo: "ns5" },
        { id: "ns4", label: "Zamknij pomieszczenie, wyłącz HVAC, zatrzymaj świadków", type: "process", detail: "Izoluj osoby, które miały kontakt — nie pozwalaj im rozchodzić się po mieście!" },
        { id: "ns5", label: "Zablokuj teren zewnętrzny i zakaz źródeł zapłonu", type: "process", detail: "Nie podawaj wody i nie przesuwaj pojemników." },
        { id: "ns6", label: "Przekaż do HazMat Team (Level A + detektory)", type: "end", detail: "Czekaj na oficjalną identyfikację laboratoryjną/polową." }
      ]
    },
    steps: [
      {
        title: "Oddal się i zabezpiecz świadków",
        desc: "Każdy, kto stał obok podejrzanej substancji lub miał ją na rękach, powinien pozostać w wyznaczonym bezpiecznym miejscu (bez kontaktu z innymi cywilami!) do przybycia HazMat Team i EMS."
      },
      {
        title: "Nie używaj wody, gaśnic ani mioteł",
        desc: "Woda może wywołać reakcję z metalami alkalicznymi, a zamiatanie suchego proszku uniesie go prosto w drogi oddechowe wszystkich obecnych."
      },
      {
        title: "Wyłącz wentylację (w przypadku wnętrz)",
        desc: "Zatrzymanie klimatyzacji i nawiewów (HVAC) ogranicza rozprzestrzenienie oparów i pyłów na inne piętra budynku."
      },
      {
        title: "Przekaż dokładny opis wizualny bez domysłów",
        desc: "Opisz kolor, stan skupienia (ciecz/proszek/gaz), kształt pojemnika, oznaki korozji lub wybrzuszenia (puchnąca beczka = ryzyko pęknięcia!)."
      }
    ],
    safety: {
      level: "danger",
      title: "Wybrzuszone beczki i domowe laboratoria (Clandestine Labs)",
      items: [
        "W San Andreas (np. przyczepy kempingowe na pustyni Grand Senora) nieznane beczki i butle mogą być nielegalnym laboratorium narkotykowym — ekstremalne ryzyko wybuchu, fosgenu i toksycznych kwasów!",
        "Wybrzuszona lub sycząca beczka grozi natychmiastowym rozerwaniem — trzymaj załogę bardzo daleko i poinformuj policję."
      ]
    },
    rpExample: {
      title: "Nieznane beczki w opuszczonej przyczepie w Sandy Shores",
      dispatch: "Dispatch: Engine 18, patrol LSSD zgłasza silny chemiczny zapach i trzy puchnące metalowe beczki za przyczepą w Sandy Shores.",
      radio: [
        "Engine 18: „Command, treating as unknown substance per ERG Guide 111 — possible clandestine lab hazard. No water applied, holding 300 feet upwind. Requesting HazMat Team Level A assessment and keeping LSSD perimeter wide.”"
      ],
      narrative: [
        "Strażacy nie zaglądają do środka przyczepy ani nie próbują otwierać beczek.",
        "Utrzymują szeroki kordon bezpieczeństwa i przekazują temat wyspecjalizowanym służbom HazMat i śledczym."
      ],
      rpNote: "Motyw opuszczonego laboratorium w Sandy Shores to klasyk klimatu San Andreas — rozegranie go rygorystycznie przez Guide 111 jest super realistyczne."
    },
    commonMistakes: [
      "Otwieranie pokrywy pojemnika lub podchodzenie, żeby 'powąchać, czy to ropa czy rozpuszczalnik'.",
      "Pozwalanie osobom, które dotknęły podejrzanego proszku, na wyjście do domu bez kontroli.",
      "Zamiatanie rozsypanego proszku miotłą (tworzenie chmury wziewnej)."
    ],
    relatedIds: ["cat12-erg-2024", "cat12-ochrona-ratownikow-ppe", "cat12-rozpoznanie-zagrozenia"],
    sourceIds: ["dot_erg", "osha_hazwoper", "safd_rp"]
  },
  {
    id: "cat12-dokumentacja-hazmat",
    categoryId: "cat-12",
    code: "12.16",
    title: "Dokumentacja zdarzenia HazMat (Exposure, Chain of Custody & Reports)",
    shortTitle: "Dokumentacja HazMat",
    badge: "Dokumentacja • OSHA / ICS",
    standardType: "real",
    tags: ["dokumentacja", "raport HazMat", "exposure log", "Entry Log", "ICS 214", "NFIRS", "EPA", "Chain of Custody"],
    summary:
      "Każde zdarzenie HazMat wymaga skrupulatnego udokumentowania przebiegu akcji, czasu przebywania ratowników w strefach skażonych (exposure tracking), sposobu zabezpieczenia odpadów i wody popłucznej oraz przekazania terenu uprawnionym służbom środowiskowym (np. EPA / lokalnemu zarządcy).",
    photoId: "command_post",
    basicInfo: [
      "Po zakończeniu działań doraźnych dokumentacja chroni przede wszystkim zdrowie strażaków (długoterminowy rejestr ekspozycji chemicznej — exposure log — w razie opóźnionych objawów zdrowotnych) oraz dostarcza danych do postępowań sądowych, ubezpieczeniowych i środowiskowych.",
      "Kluczowe zapisy w trakcie akcji to: Entry Log (kto, kiedy, w jakim PPE wszedł i wyszedł z Hot Zone, ciśnienie powietrza, pomiary medyczne przed/po), dane pogodowe (kierunek wiatru), wykryte substancje (UN, CAS, SDS) oraz lista wszystkich osób potencjalnie narażonych.",
      "Po opanowaniu wycieku SAFD nie sprząta komercyjnie terenu — odpowiedzialność za rekultywację i wywóz odpadów niebezpiecznych przejmuje wyspecjalizowana firma utylizacyjna lub organ środowiskowy (np. California DTSC / U.S. EPA w realiach USA). W dokumentacji należy wyraźnie wpisać, kto i o której godzinie przejął nadzór nad miejscem.",
      "Pamiętaj również o dokumentacji dekontaminacji sprzętu oraz ewentualnym wycofaniu uszkodzonych kombinezonów, węży czy detektorów z podziału bojowego do specjalistycznej inspekcji."
    ],
    purpose:
      "Zapewnienie pełnej ścieżki dowodowej, ochrony medycznej ratowników oraz sprawnego przekazania terenu po zakończeniu interwencji HazMat.",
    whenToUse: [
      "W trakcie całej akcji (bieżący dziennik Entry Log i ICS 214).",
      "Bezpośrednio przed zwinięciem ICP i przekazaniem miejsca firmie sprzątającej lub policji."
    ],
    equipment: [
      { name: "Formularze ICS 214 (Activity Log) i Entry Log", note: "Ciągła chronologia działań i ekspozycji" },
      { name: "Rejestr medyczny ekspozycji (Exposure Report)", note: "Dane każdego ratownika i cywila narażonego na chemikalia" },
      { name: "Oznaczone worki / etykiety na odpady i próbki", note: "Ciągłość dowodowa (Chain of Custody) dla śledczych" }
    ],
    flowchart: {
      title: "Cykl dokumentacji i zamknięcia zdarzenia HazMat",
      nodes: [
        { id: "dh1", label: "Rozpoczęcie zdarzenia — załóż dziennik czasów (ICS 214)", type: "start", detail: "Zapisuj pogodę, wiatr, numery UN i przyjazdy służb." },
        { id: "dh2", label: "Podczas pracy w Hot/Warm Zone prowadź Entry Log", type: "process", detail: "Imiona, poziom PPE, ciśnienie SCBA, pomiary medyczne." },
        { id: "dh3", label: "Zabezpiecz próbki, worki z Decon i dowody", type: "process", detail: "Etykieta, data, podpis — Chain of Custody." },
        { id: "dh4", label: "Przekaż teren właścicielowi / agencji środowiskowej", type: "warning", detail: "Zapisz nazwisko, firmę/agencję i godzinę przekazania!" },
        { id: "dh5", label: "Sporządź raport końcowy + Exposure Logs dla załogi", type: "end", detail: "Zgłoś zużyty/skażony sprzęt do serwisu lub utylizacji." }
      ]
    },
    steps: [
      {
        title: "Prowadź chronologię od pierwszej minuty",
        desc: "Zapisuj kluczowe momenty: czas zgłoszenia, wyznaczenia stref, ewakuacji, wejścia i wyjścia każdej pary HazMat, moment zakończenia Decon oraz czas przekazania terenu."
      },
      {
        title: "Zidentyfikuj wszystkie narażone osoby",
        desc: "Zbierz dane nie tylko poszkodowanych cywilów, ale też policjantów i strażaków z Warm/Hot Zone — nawet jeśli czują się świetnie, objawy części chemikaliów pojawiają się po godzinach!"
      },
      {
        title: "Sformalizuj przekazanie terenu (Turnover)",
        desc: "Nie odjeżdżaj z miejsca, zostawiając otwarte baseny ze skażoną wodą popłuczną. Przekaż je za podpisem przedstawicielowi firmy utylizacyjnej, właścicielowi obiektu lub odpowiedniemu organowi (zgodnie z procedurą)."
      }
    ],
    safety: {
      level: "info",
      title: "Późne objawy ekspozycji chemicznej",
      items: [
        "Wiele toksycznych gazów (np. chlor, tlenki azotu, fosgen) może wywołać ciężki obrzęk płuc dopiero po kilku lub kilkunastu godzinach od ekspozycji.",
        "Rzetelny wpis w Exposure Log pozwala lekarzowi szybko wdrożyć właściwe leczenie, gdy ratownik źle się poczuje już po powrocie do domu."
      ]
    },
    rpExample: {
      title: "Zamknięcie akcji i przekazanie terenu firmie utylizacyjnej",
      dispatch: "Dispatch: Command, firma sprzątająca San Andreas Environmental dotarła do strefy zimnej.",
      radio: [
        "HazMat Command: „Copy Dispatch. HazMat 18 turning scene over to Environmental cleanup crew — signed turnover log attached to ICS 214. All decon runoff contained in two sealed pools. Exposure logs completed for Entry, Backup and Decon crews. Station 18 units clearing to quarters for gear inspection.”"
      ],
      narrative: [
        "Dowódca spisuje dane kierownika ekipy sprzątającej, przekazuje listę zidentyfikowanych substancji (UN 1824) oraz zabezpieczone baseny z wodą popłuczną.",
        "Po powrocie do remizy cały brudny sprzęt przechodzi kontrolę techniczną przed ponownym wprowadzeniem do służby."
      ],
      rpNote: "Nawet krótka notatka /me i wpis w raporcie po akcji zamykają incydent HazMat w stylu prawdziwego amerykańskiego departamentu straży."
    },
    commonMistakes: [
      "Odjechanie z miejsca zdarzenia bez udokumentowania, kto przejął skażoną wodę z basenów Decon.",
      "Brak wpisu strażaków pracujących w strefie Decon do rejestru ekspozycji (Exposure Log).",
      "Ponowne użycie uszkodzonego lub zanieczyszczonego sprzętu bez przeglądu i czyszczenia."
    ],
    relatedIds: ["cat12-wspolpraca-hazmat-team", "cat12-strefa-ciepla", "cat12-dekontaminacja"],
    sourceIds: ["fema_ics_forms", "osha_hazwoper", "safd_rp"]
  }
];
