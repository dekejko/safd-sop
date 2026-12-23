export const CAT08_ARTICLES = [
  {
    id: "cat08-samochod-osobowy",
    categoryId: "cat-08",
    code: "8.1",
    title: "Pożar samochodu osobowego (Passenger Vehicle Fire)",
    shortTitle: "Samochód osobowy",
    badge: "Pożary pojazdów • USFA",
    standardType: "real",
    tags: ["samochód", "auto", "osobowy", "car fire", "komora silnika", "opony", "zderzaki", "45 stopni"],
    summary:
      "Standardowa procedura gaszenia samochodu osobowego z napędem spalinowym (benzyna/diesel). Pomimo pozornej prostoty pożar auta wiąże się z ryzykiem wybuchu opon, wystrzału siłowników gazowych (maska, klapa bagażnika), płonącego paliwa oraz toksycznego dymu z tworzyw sztucznych.",
    photoId: "car_fire",
    basicInfo: [
      "Pożary aut osobowych to jedne z najczęstszych interwencji strażackich w USA. Najczęściej zaczynają się w komorze silnika (wyciek oleju/paliwa, zwarcie) lub w kabinie pasażerskiej. Przed podejściem sprawdź typ napędu — emblematy hybrydowe lub elektryczne całkowicie zmieniają taktykę!",
      "Najbezpieczniejszy kierunek natarcia to podejście z wiatrem (Upwind), pod kątem 45° od narożnika pojazdu (nigdy prosto od przodu ani prosto od tyłu — zderzaki z amortyzatorami hydrauliczno-gazowymi oraz wystrzelające siłowniki maski potrafią polecieć na kilkanaście metrów).",
      "Wszystkie pożary pojazdów gasimy wyłącznie w pełnym PPE i z założonym aparatem SCBA, ponieważ spalające się fotele, opony, plastikowe zderzaki i przewody wydzielają silnie rakotwórczy dym (cyjanowodór, CO, tlenki azotu)."
    ],
    purpose:
      "Szybkie i bezpieczne ugaszenie pożaru auta osobowego przy minimalnym ryzyku obrażeń od wystrzelających elementów i płynącego paliwa oraz ochronie pobliskich pojazdów lub budynków.",
    whenToUse: [
      "Pożar komory silnika, kabiny pasażerskiej, bagażnika lub podwozia samochodu osobowego (spalinowego) na drodze, parkingu albo podjeździe.",
      "Pożar pojazdu po kolizji drogowej (po zabezpieczeniu miejsca zgodnie z procedurą 8.8)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA (obowiązkowo!)", note: "Toksyczny dym nawet przy „małym” pożarze pod maską." },
      { name: "Linia natarcia 1¾\" (Attack Line) z prądownicą", note: "Stałe chłodzenie i możliwość użycia wody lub piany (Class B Foam) przy wycieku paliwa." },
      { name: "Narzędzie Halligan / łom do otwarcia maski", note: "Otwieranie wyłącznie z boku po uprzednim schłodzeniu komory silnika." },
      { name: "Kamera termowizyjna (TIC) i kliny pod koła", note: "Unieruchomienie pojazdu (Chock Wheels) i kontrola temperatury po ugaszeniu." }
    ],
    flowchart: {
      title: "Schemat gaszenia samochodu osobowego",
      nodes: [
        { id: "n1", label: "Zabezpiecz pas ruchu (Blocking) i ustaw wóz pod wiatr", type: "start", detail: "Zachowaj dystans min. 15–30 m od płonącego auta (SOP 8.8)." },
        { id: "n2", label: "Rozpoznaj napęd (Spalinowy / EV / Hybryda / LPG)", type: "decision", yesTo: "Spalinowy — kontynuuj procedurę 8.1", noTo: "Przejdź do procedury 8.5 (EV) lub 8.6 (Hybryda)!", detail: "Obejrzyj tylne i boczne emblematy, gniazdo ładowania i dźwięki z podwozia." },
        { id: "n3", label: "Zablokuj koła (Chocking), podejdź pod kątem 45° z wodą", type: "process", detail: "Uważaj na spływające płonące paliwo — nie stawaj poniżej spadku terenu (Downhill)." },
        { id: "n4", label: "Zbij ogień, ostudź opony/nadkola, otwórz maskę z boku", type: "process", detail: "Strzel najpierw przez szczelinę/grill, zanim dźwigniesz maskę." },
        { id: "n5", label: "Przelej wnętrze, bagażnik i sprawdź kamerą TIC", type: "end", detail: "Upewnij się, że zbiornik paliwa nie przecieka." }
      ]
    },
    steps: [
      {
        title: "Bezpieczne podejście (45-Degree Rule)",
        desc: "Podejdź od strony nawietrznej pod kątem 45° od narożnika pojazdu. Sprawdź, czy auto nie stacza się (uszkodzony hamulec postojowy przez ogień) — w razie potrzeby podłóż klin pod koło od bezpiecznej strony."
      },
      {
        title: "Gaszenie komory silnika i kabiny",
        desc: "Rozpocznij od chłodzenia ogólnego (Sweep Under Vehicle) w celu opanowania płonącego paliwa pod autem. Następnie kieruj wodę przez grill i nadkola do komory silnika. Maskę otwieraj wyłącznie z boku narzędziem Halligan."
      },
      {
        title: "Kontrola zbiornika paliwa i opon",
        desc: "Chłodź strefę zbiornika paliwa oraz opony. Jeśli paliwo wylało się na asfalt, użyj piany gaśniczej (Class B Foam) lub oddziel spływ sorbento-tamą, nie rozmywając benzyny pod inne samochody!"
      }
    ],
    safety: {
      level: "warning",
      title: "Zagrożenia przy „zwykłym” pożarze osobówki",
      items: [
        "Siłowniki gazowe maski, tylnej klapy i amortyzatory zderzaków potrafią eksplodować jak pociski.",
        "Nienapompowane lub płonące opony wybuchają z ogromną siłą i odrzutem gorącej gumy.",
        "W starszych lub przerobionych autach mogą być ukryte butle LPG/CNG w bagażniku — sprawdź wlew i oznaczenia!",
        "Spływające po jezdni płonące paliwo (Running Fuel Fire) szybko wchodzi pod buty ratowników."
      ]
    },
    rpExample: {
      title: "Pożar komory silnika na poboczu autostrady",
      dispatch: "Dispatch: „Engine 18, respond to Great Ocean Highway southbound at Mile Marker 14 for a vehicle fire.”",
      radio: [
        "Engine 18: „Engine 18 on scene, single passenger sedan fully involved in the engine compartment on right shoulder. Blocking right lane. Gasoline vehicle confirmed, no occupants inside, all out on embankment. Pulling 1¾-inch attack line now.”",
        "Engine 18 (po 4 min): „Fire knocked down, hood forced and cooled. Checking fuel tank with TIC, no leaks. Requesting tow truck and highway sweep.”"
      ],
      narrative: [
        "Wóz Engine 18 ustawia się ukośnie za płonącym sedanem, chroniąc ratowników przed ruchem. Dwaj strażacy w aparatach SCBA podchodzą pod kątem 45° od lewego narożnika, schładzają grill, po czym od boku podważają maskę i dokładnie zalewają komorę silnika."
      ],
      rpNote: "Nawet przy prostym pożarze auta unikanie stania prosto przed zderzakiem i wkładanie maski SCBA świetnie odróżnia profesjonalnego gracza SAFD."
    },
    commonMistakes: [
      "Gaszenie auta bez założonego aparatu SCBA („to tylko dym z maski”).",
      "Stanie prosto przed przednim lub tylnym zderzakiem podczas podawania wody.",
      "Brak sprawdzenia, czy pojazd nie ma napędu hybrydowego, EV albo instalacji LPG.",
      "Rozmywanie płonącej benzyny wodą w dół ulicy prosto pod zaparkowane samochody lub do kanalizacji."
    ],
    relatedIds: ["cat08-zabezpieczenie-drogi", "cat08-pojazd-elektryczny", "cat08-pojazd-hybrydowy"],
    sourceIds: ["usfa_stats", "nfpa_1971", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat08-ciezarowka",
    categoryId: "cat-08",
    code: "8.2",
    title: "Pożar ciężarówki i naczepy (Commercial Truck / Cargo Fire)",
    shortTitle: "Pożar ciężarówki",
    badge: "Pojazdy ciężkie • Cargo / HazMat",
    standardType: "real",
    tags: ["ciężarówka", "tir", "truck", "naczepa", "diesel", "cargo", "tablice", "dot", "piana"],
    summary:
      "Pożary samochodów ciężarowych i zestawów ciągnik–naczepa (Tractor-Trailer) wiążą się ze znacznie większym obciążeniem ogniowym: dużymi zbiornikami oleju napędowego, przegrzanymi hamulcami/oponami oraz nieznanym ładunkiem wewnątrz naczepy.",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Typowa amerykańska ciężarówka przewozi 150–300 galonów (ok. 570–1130 l) oleju napędowego w aluminiowych zbiornikach po obu stronach ramy. Dodatkowo w pojeździe znajdują się duże akumulatory rozruchowe, przewody hydrauliczne i ogromne koła ciężarowe o wysokim ciśnieniu.",
      "Kluczowym krokiem jest jak najszybsze ustalenie, co znajduje się w ładowni (Bill of Lading / Manifest przewozowy od kierowcy) oraz sprawdzenie wszystkich czterech stron naczepy pod kątem tablic ostrzegawczych DOT (HazMat Placards) — ładunek może zawierać baterie, aerozole, paliwa, chemikalia albo żywność.",
      "W pożarze samych hamulców lub opon naczepy (Brake/Wheel Fire) unikaj podchodzenia z boku koła — rozgrzana opona ciężarówki potrafi wybuchnąć z siłą małego ładunku wybuchowego!"
    ],
    purpose:
      "Zabezpieczenie drogi i ustalenie rodzaju ładunku przed zbliżeniem, ograniczenie ognia między ciągnikiem a naczepą oraz opanowanie wycieków oleju napędowego.",
    whenToUse: [
      "Pożar kabiny, komory silnika, opon/hamulców lub zamkniętej naczepy pojazdu ciężarowego, wywrotki albo ciężkiego samochodu dostawczego.",
      "Zadymienie naczepy wykryte przez kierowcę na trasie lub na parkingu (Truck Stop)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA + detektor wielogazowy", note: "Toksyczny dym z ładunku i opon." },
      { name: "2 linie natarcia 1¾\" lub linia 2½\" (Class B Foam)", note: "Większy wydatek wody niż dla auta osobowego + wsparcie cysterny na autostradzie." },
      { name: "Lornetka i DOT Emergency Response Guidebook (ERG)", note: "Odczyt tablic HazMat z bezpiecznej odległości przed podejściem." },
      { name: "Sorbent, rękawy sorpcyjne i tamy", note: "Zabezpieczenie wycieków paliwa z pękniętych zbiorników bocznych." }
    ],
    flowchart: {
      title: "Schemat postępowania przy pożarze ciężarówki",
      nodes: [
        { id: "n1", label: "Zabezpiecz ruch, stań pod wiatr i odczytaj tablice z lornetki", type: "start", detail: "Jeśli widzisz tablice HazMat / UN — przejdź do procedury 8.7 / Kat. 12!" },
        { id: "n2", label: "Przesłuchaj kierowcę (Manifest / Bill of Lading)", type: "process", detail: "Czy w naczepie są aerozole, butle, baterie Li-Ion, opony lub chemikalia?" },
        { id: "n3", label: "Czy ogień dotyczy tylko opon/hamulców czy też całej naczepy?", type: "decision", yesTo: "Chłodź z bezpiecznego kąta (nie od boku opony!)", noTo: "Rozbuduj siły (2nd Engine / Tanker) i zablokuj drogę", detail: "Jeśli ładunek jest nieznany — zachowaj ostrożność przy otwieraniu drzwi naczepy." },
        { id: "n4", label: "Zbij ogień pianą/wodą, chroń zbiorniki paliwa i odłącz naczepę (jeśli bezpieczne)", type: "process", detail: "Odseparowanie ognia od pełnej naczepy ogranicza straty." },
        { id: "n5", label: "Sprawdź ładunek kamerą TIC i zabezpiecz wyciek diesla", type: "end", detail: "Wyładunek i przeładunek (Overhaul) często trwa długo." }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie z dystansu i manifest ładunku",
        desc: "Zatrzymaj wóz w bezpiecznej odległości po stronie nawietrznej. Zanim ktokolwiek podejdzie, sprawdź przez lornetkę tablice DOT na bokach i tyle naczepy oraz wypytaj kierowcę o zawartość ładowni (Shipping Papers)."
      },
      {
        title: "Walka z ogniem i ochrona zbiorników",
        desc: "Przy pożarze kabiny staraj się zatrzymać płomienie, zanim przejdą na naczepę (przerwa powietrzna). Podawaj wodę z pianą na rozlane paliwo i chłodź zbiorniki boczne."
      },
      {
        title: "Ostrożność przy otwieraniu drzwi naczepy",
        desc: "Zamknięta naczepa z pożarem w środku to mały niedotleniony pokój — nagłe otwarcie obu skrzydeł może wywołać backdraft! Najpierw schładzaj dach i boki, a drzwi otwieraj z boku przy gotowej linii wody."
      }
    ],
    safety: {
      level: "danger",
      title: "Wyjątkowe zagrożenia ciężarówek",
      items: [
        "Wybuch opony ciężarowej (ciśnienie ~7–8 bar) wyrzuca metalowe pierścienie i strzępy gumy z zabójczą siłą na boki — NIE stój naprzeciw osi!",
        "Zbiorniki paliwa mogą być ukryte za owiewkami — ogień pali się długo i intensywnie (Running Fuel Fire).",
        "Przy pożarze na autostradzie brak hydrantów szybko wyczerpuje zbiornik pojedynczego wozu — wcześnie wezwij Water Tender!"
      ]
    },
    rpExample: {
      title: "Pożar zestawu z nieznanym ładunkiem na Route 68",
      dispatch: "Dispatch: „Engine 18 and Tanker 18, respond to Route 68 eastbound for a semi-truck fire.”",
      radio: [
        "Route 68 Command (E18): „On scene, tractor fully involved, smoke starting from front corner of box trailer. Stopping 100 feet upwind to check placards with binoculars. Driver states cargo is palletized electronics — no HazMat placards visible. Requesting CHP/SAHP full eastbound closure and second Engine.”",
        "Tanker 18: „Tanker 18 en route, 2 minutes out with 2000 gallons.”"
      ],
      narrative: [
        "Zamiast biec od razu pod płonącą kabinę, oficer sprawdza przez lornetkę, czy nie ma tablic wybuchowych lub chemicznych, a kierowcę wypytuje o manifest ładunku. Dopiero z pełną wiedzą dwie roty rozpoczynają natarcie z pianą."
      ],
      rpNote: "Zapytanie kierowcy NPC/gracza „Co pan przewozi?” dodaje świetną dawkę realizmu i ryzyka fabularnego (np. odkrycie palet baterii czy aerozoli)."
    },
    commonMistakes: [
      "Brak sprawdzenia tablic DOT i manifestu ładunku przed podejściem.",
      "Stanie bezpośrednio naprzeciwko płonących opon bliźniaczych.",
      "Otwarcie na oścież tylnych drzwi zadymionej naczepy bez przygotowanej wody.",
      "Brak wezwania cysterny (Water Tender) na pożar poza miastem."
    ],
    relatedIds: ["cat08-pojazd-paliwo-cysterna", "cat08-zabezpieczenie-drogi", "cat08-rozpoznanie-zagrozen"],
    sourceIds: ["dot_erg", "usfa_stats", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat08-autobus",
    categoryId: "cat-08",
    code: "8.3",
    title: "Pożar autobusu (Bus / Transit Vehicle Fire)",
    shortTitle: "Pożar autobusu",
    badge: "Transport zbiorowy • Ewakuacja",
    standardType: "real",
    tags: ["autobus", "bus", "cng", "elektryczny", "pasażerowie", "ewakuacja", "mci", "transit"],
    summary:
      "Pożar autobusu miejskiego lub szkolnego łączy zagrożenia pożaru dużego pojazdu (opony, olej, tworzywa) z ryzykiem zdarzenia masowego (MCI) oraz nowoczesnych paliw alternatywnych (zbiorniki CNG na dachu lub wielkie baterie trakcyjne w autobusach elektrycznych).",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Absolutnym priorytetem jest ewakuacja i przeliczenie pasażerów (z kierowcą na czele), szczególnie w przypadku autobusów szkolnych (dzieci) oraz osób starszych lub z ograniczoną mobilnością. Wszystkie osoby wyprowadza się daleko od jezdni i pod wiatr.",
      "Nowoczesne autobusy miejskie w Kalifornii / San Andreas często napędzane są sprężonym gazem ziemnym (CNG — charakterystyczne duże obudowy na dachu!) lub prądem (Electric Transit Bus — potężne zestawy baterii Li-Ion na dachu i podłodze). Przy pożarze autobusu CNG istnieje ryzyko gwałtownego wyrzutu płomienia z zaworu bezpieczeństwa (PRD) na kilkanaście metrów!",
      "W przypadku liczby poszkodowanych przekraczającej możliwości jednej karetki (zatrucia dymem, urazy podczas panicznej ewakuacji) dowódca natychmiast aktywuje procedurę MCI (Mass Casualty Incident)."
    ],
    purpose:
      "Błyskawiczna ewakuacja i segregacja medyczna pasażerów, identyfikacja rodzaju napędu (Diesel / CNG / EV) oraz bezpieczne ugaszenie pojazdu bez narażania ratowników.",
    whenToUse: [
      "Pożar lub gęste zadymienie autobusu miejskiego, szkolnego, turystycznego (Coach) albo minibusa."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA", note: "Ogromna ilość toksycznego dymu z tapicerki i okładzin wnętrza." },
      { name: "Co najmniej 2 linie natarcia 1¾\" / 2½\"", note: "Skuteczne chłodzenie dużej kabiny i tylnej komory silnika." },
      { name: "Zestaw segregacji START i wsparcie EMS", note: "Szybka ocena dużej liczby ewakuowanych pasażerów." },
      { name: "Kamera termowizyjna (TIC)", note: "Monitorowanie dachu (butle CNG / baterie EV) oraz przestrzeni podpodłogowej." }
    ],
    flowchart: {
      title: "Postępowanie podczas pożaru autobusu",
      nodes: [
        { id: "n1", label: "Zabezpiecz pas ruchu i rozpocznij zbiórkę pasażerów pod wiatr", type: "start", detail: "Wypytaj kierowcę: czy wszyscy wysiedli? Ilu było pasażerów?" },
        { id: "n2", label: "Sprawdź napęd autobusu (Diesel / CNG / EV)", type: "decision", yesTo: "Diesel — standardowe natarcie z chłodzeniem", noTo: "CNG/EV — zwiększ dystans, nie stawaj w linii zaworów PRD/dachu!", detail: "W autobusie CNG zbiorniki na dachu mogą wypuszczać długi strumień płonącego gazu." },
        { id: "n3", label: "Przeszukaj wnętrze (jeśli bezpieczne) pod kątem pozostałych osób", type: "process", detail: "Dzieci lub nieprzytomni pasażerowie mogą leżeć między fotelami." },
        { id: "n4", label: "Czy są poszkodowani wymagający transportu (dym / panika)?", type: "decision", yesTo: "Uruchom triage EMS / ogłoś MCI", noTo: "Zorganizuj transport zastępczy z policją", detail: "Nawet drobne objawy inhalacyjne wymagają oceny EMT." },
        { id: "n5", label: "Dogaś pożar i kontroluj kamerą TIC", type: "end", detail: "W przypadku EV wdróż długotrwałe chłodzenie i nadzór." }
      ]
    },
    steps: [
      {
        title: "Ewakuacja i rozliczenie pasażerów",
        desc: "Upewnij się z kierowcą, że nikt nie został zablokowany z tyłu autobusu. W razie zakleszczonych drzwi użyj wyjść awaryjnych dachowych lub okien ewakuacyjnych (Emergency Windows). Odsuń ludzi min. 50 m od pojazdu."
      },
      {
        title: "Rozpoznanie paliwa (CNG / EV / Diesel)",
        desc: "Szukaj niebieskiego napisu CNG na tyle i boku autobusu oraz masywnej nadbudówki dachowej. W przypadku CNG: nie gasimy wypływającego z zaworu bezpieczeństwa strumienia płonącego gazu — chłodzimy sąsiednie butle z bezpiecznej odległości, pozwalając gazowi bezpiecznie się wypalić!"
      },
      {
        title: "Gaszenie i weryfikacja wnętrza",
        desc: "Po potwierdzeniu pustego wnętrza zbij płomienie w komorze silnika (zwykle z tyłu) i przeskanuj wnętrze kamerą TIC pod kątem przegrzanych foteli i bagażników podłogowych."
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenie wybuchem i płomieniem kierunkowym (CNG / Opony)",
      items: [
        "Zawór PRD na butli CNG przy przegrzaniu uwalnia pionowy lub poziomy jęzor ognia o długości 10–15 m — ustaw ludzi i wozy z dala od potencjalnego kierunku wyrzutu!",
        "W pełni rozwinięty pożar autobusu osiąga flashover we wnętrzu w zaledwie 2–3 minuty.",
        "Uważaj na ewakuowanych pasażerów wychodzących z szoku prosto na sąsiednie pasy czynnej autostrady."
      ]
    },
    rpExample: {
      title: "Ewakuacja autobusu miejskiego z napisem CNG",
      dispatch: "Dispatch: „Engine 18, Rescue 18, Truck 18, respond to Olympic Freeway for a Metro Transit bus on fire with passengers evacuating.”",
      radio: [
        "Command (E18): „On scene Metro Bus — engine fire at rear, heavy smoke. Confirming CNG powered! Holding perimeter 150 feet upwind. Requesting LSPD to block all lanes and move ~25 passengers off the shoulder onto embankment. Rescue 18, begin screening passengers for smoke inhalation.”",
        "Rescue 18: „Copy, triaging passengers now, 2 minor smoke inhalation.”"
      ],
      narrative: [
        "Kierowca autobusu podaje listę zliczoną po opuszczeniu pojazdu — brakuje nikogo. Z uwagi na niebieski napis CNG załoga nie wchodzi na dach ani przed dysze zaworu, lecz skutecznie chłodzi tylny przedział z bezpiecznego kąta."
      ],
      rpNote: "Pożar autobusu to kapitalny scenariusz łączący straż, EMS (triage pasażerów) oraz policję (kontrola tłumu i objazdu)."
    },
    commonMistakes: [
      "Brak przeliczenia pasażerów i założenie, że „wszyscy chyba wyszli”.",
      "Stawanie obok nadbudówki dachowej płonącego autobusu CNG.",
      "Brak zabezpieczenia pasażerów przed ruchem ulicznym na sąsiednich pasach.",
      "Lekceważenie dużego zapotrzebowania na wodę przy pożarze całej kabiny."
    ],
    relatedIds: ["cat08-ewakuacja-osob", "cat08-pojazd-elektryczny", "cat08-zabezpieczenie-drogi"],
    sourceIds: ["usfa_stats", "dot_erg", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat08-motocykl",
    categoryId: "cat-08",
    code: "8.4",
    title: "Pożar motocykla (Motorcycle / E-Bike Fire)",
    shortTitle: "Pożar motocykla",
    badge: "Małe pojazdy • Paliwo / EV",
    standardType: "real",
    tags: ["motocykl", "motor", "skuter", "e-bike", "paliwo", "magnez", "bateria", "li-ion"],
    summary:
      "Choć pożar motocykla wydaje się błahy, potrafi zaskoczyć nagłym rozlaniem benzyny z pękniętego zbiornika, wybuchającym akumulatorem, palącymi się elementami stopów magnezu (w sportowych maszynach) oraz coraz częstszym napędem elektrycznym (E-Motorcycle / E-Bike).",
    photoId: "car_fire",
    basicInfo: [
      "Motocykl spalinowy ma mały zbiornik paliwa (10–25 l), jednak jest on nieosłonięty i umieszczony tuż nad gorącym silnikiem. W razie przewrócenia paliwo błyskawicznie wylewa się po asfalcie, tworząc intensywny pożar powierzchniowy.",
      "W niektórych motocyklach sportowych i wyścigowych stosuje się elementy ze stopów magnezu (obudowy, felgi). Płonący magnez daje oślepiający biały blask i gwałtownie reaguje z małą ilością wody (odpryski i mikroeksplozje) — należy stosować dużą ilość wody z dystansu lub środki klasy D.",
      "Motocykle i hulajnogi elektryczne (E-Bike / E-Scooter) wyposażone są w baterie litowo-jonowe, które po uszkodzeniu przechodzą w gwałtowną ucieczkę termiczną (Thermal Runaway) z emisją silnie toksycznego dymu!"
    ],
    purpose:
      "Szybkie ugaszenie niewielkiego pojazdu przy zachowaniu pełnej ochrony osobistej oraz zabezpieczeniu motocyklisty i wyciekającego paliwa.",
    whenToUse: [
      "Pożar motocykla, quada (ATV), skutera lub roweru/hulajnogi elektrycznej na drodze, w garażu albo po wypadku."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA", note: "Szczególnie ważne przy dymie z opon i ogniw Li-Ion." },
      { name: "Linia natarcia 1¾\" (lub gaśnica proszkowa/pianowa na wstępie)", note: "Zawsze preferuj linię wodną przy ryzyku paliwa lub baterii." },
      { name: "Sorbent do oleju i benzyny", note: "Zabezpieczenie śliskiej plamy paliwowej dla innych uczestników ruchu." },
      { name: "Kamera termowizyjna (TIC)", note: "Sprawdzenie temperatury baterii w E-Bike / E-Motorcycle." }
    ],
    flowchart: {
      title: "Postępowanie przy pożarze motocykla",
      nodes: [
        { id: "n1", label: "Zabezpiecz miejsce i upewnij się, że kierowca jest bezpieczny", type: "start", detail: "Po wypadku sprawdź stan poszkodowanego i nie zdejmuj kasku bez podstaw EMS!" },
        { id: "n2", label: "Czy to motocykl/skuter elektryczny (bateria Li-Ion)?", type: "decision", yesTo: "Duża ilość wody chłodzącej + nadzór przeciw ponownemu zapłonowi", noTo: "Spalinowy — uważaj na rozlaną benzynę i stopy magnezu", detail: "Pakiety baterii mogą ponownie zapalić się nawet po ugaszeniu." },
        { id: "n3", label: "Opanuj ogień z nawietrznej (nie dawaj zbyt małego prądu na magnez)", type: "process", detail: "Chroń sąsiednie samochody i trawę/krzaki przed zapaleniem." },
        { id: "n4", label: "Zabezpiecz wyciek paliwa sorbentem i sprawdź TIC", type: "end", detail: "Szczególnie istotne w garażach i na zakrętach dróg." }
      ]
    },
    steps: [
      {
        title: "Ocena poszkodowanego i otoczenia",
        desc: "Jeśli pożar nastąpił po wypadku, odciągnij przytomnego lub zagrożonego motocyklistę poza strefę ognia i przekaż EMS. Sprawdź, czy ogień z rozlanej benzyny nie wchodzi w suchą trawę lub pod inne auta."
      },
      {
        title: "Dobór środka gaśniczego",
        desc: "Przy rozlanej benzynie najlepiej sprawdza się woda z pianą gaśniczą (Class B Foam) lub gaśnica proszkowa jako pierwsze stłumienie. W razie jasnobiałych płomieni (podejrzenie magnezu) utrzymuj dystans i podawaj ciągły, obfity strumień wody lub środek klasy D."
      },
      {
        title: "Oczyszczenie jezdni i kontrola",
        desc: "Po ugaszeniu zneutralizuj śliską plamę paliwa i oleju sorbentem oraz poinformuj policję/służbę drogową o konieczności dokładnego uprzątnięcia asfaltu."
      }
    ],
    safety: {
      level: "warning",
      title: "Dlaczego nie lekceważyć pożaru motocykla",
      items: [
        "W garażu podziemnym lub w pobliżu suchej roślinności w Kalifornii (WUI) mały pożar motocykla potrafi w kilka minut wywołać pożar całego budynku lub lasu!",
        "Unikaj podchodzenia bez SCBA do płonącego skutera lub roweru elektrycznego — emisja HF i wybuchające ogniwa cylindryczne działają jak małe race."
      ]
    },
    rpExample: {
      title: "Pożar motocykla po szlifie na kanionowej drodze",
      dispatch: "Dispatch: „Engine 18, Patrol 12, respond to Route 68 curves for a motorcycle crash with active fire.”",
      radio: [
        "Engine 18: „Engine 18 on scene, downed sport motorcycle leaking fuel and burning on shoulder. Rider self-extricated, seated 30 feet away — EMS evaluating. Applying foam to fuel spill and cooling bike. Watching dry brush exposure.”"
      ],
      narrative: [
        "Strażacy szybko tłumią rozlaną benzynę pianą, chroniąc suchą trawę przy poboczu przed rozprzestrzenieniem w pożar zarośli, a następnie sypią sorbent na asfalt."
      ],
      rpNote: "Nawet szybka interwencja na motocyklu wygląda świetnie, jeśli załoga pamięta o suchej trawie i nie wjeżdża w śliską plamę paliwa."
    },
    commonMistakes: [
      "Próba zgaszenia płonącej benzyny i opon samą małą butelką wody albo zdeptaniem butem.",
      "Przeoczenie, że płonący rower/skuter elektryczny wymaga długotrwałego chłodzenia baterii.",
      "Zostawienie tłustej plamy paliwa i oleju na zakręcie drogi bez posypania sorbentem."
    ],
    relatedIds: ["cat08-samochod-osobowy", "cat08-pojazd-elektryczny", "cat08-zagrozenia-akumulatorowe"],
    sourceIds: ["usfa_stats", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat08-pojazd-elektryczny",
    categoryId: "cat-08",
    code: "8.5",
    title: "Pożar pojazdu elektrycznego (Electric Vehicle / EV Fire)",
    shortTitle: "Pojazd elektryczny (EV)",
    badge: "Wysokie napięcie • Thermal Runaway",
    standardType: "real",
    tags: ["ev", "elektryczny", "tesla", "thermal runaway", "akumulator", "li-ion", "woda", "reignition", "ponowny zapłon", "hf"],
    summary:
      "Pożar pojazdu elektrycznego (EV) stanowi zupełnie inne wyzwanie taktyczne niż pożar auta spalinowego: ucieczka termiczna (Thermal Runaway) baterii Li-Ion nie może być szybko zduszona brakiem tlenu, wymaga ogromnych ilości wody chłodzącej i wiąże się z realnym ryzykiem ponownego zapłonu (Reignition) nawet po wielu godzinach!",
    photoId: "ev_fire_hazard",
    basicInfo: [
      "Akumulator trakcyjny w EV znajduje się zazwyczaj pod całą podłogą kabiny w wytrzymałej, wodoszczelnej obudowie — standardowe prądy wody rzucane z góry często nie docierają do płonących ogniw w środku. Ogniwa Li-Ion wytwarzają własny tlen w reakcji egzotermicznej (Thermal Runaway), dlatego samo odcięcie powietrza (np. kocem gaśniczym bez chłodzenia) nie przerywa procesu.",
      "Aby schłodzić ogniwa i zatrzymać reakcję łańcuchową, potrzebne są ogromne ilości wody — w realnych działaniach USA i Europy często 3000–10 000+ galonów wody (ok. 11 000–38 000 litrów!), podawanych bezpośrednio od spodu przez dłuższy czas, z zasilaniem z hydrantu lub cystern (Water Tender).",
      "Nawet gdy znikną płomienie, uszkodzona bateria potrafi ponownie gwałtownie zapalić się po godzinach, w drodze na lawecie albo na parkingu policyjnym (Reignition Risk). Z tego powodu wrak EV wymaga stałego monitoringu kamerą TIC, wyznaczenia strefy buforowej (min. 15 m / 50 ft od innych pojazdów i budynków!) oraz niezwłocznego powiadomienia pomocy drogowej."
    ],
    purpose:
      "Bezpieczne opanowanie pożaru EV z ochroną przed porażeniem wysokim napięciem, gazami toksycznymi (w tym fluorowodorem HF) oraz wyeliminowaniem ryzyka ponownego zapłonu.",
    whenToUse: [
      "Każdy pożar lub dymienie/syczenie spod podwozia samochodu całkowicie elektrycznego (BEV) — również po wypadku lub podczas ładowania.",
      "Sytuacje w garażach podziemnych i przydomowych (natychmiastowa ochrona konstrukcji budynku i ewakuacja mieszkańców!)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA (bezwzględnie aż do zakończenia działań!)", note: "Gazy z Thermal Runaway zawierają toksyczny i żrący fluorowodór (HF)." },
      { name: "Ciągłe zasilanie wodne (Hydrant / Tanker) + linie 1¾\"/2½\"", note: "Ogromne zapotrzebowanie na wodę — nie polegaj wyłącznie na zbiorniku wozu!" },
      { name: "Kamera termowizyjna (TIC)", note: "Obowiązkowe śledzenie temperatury baterii przed, w trakcie i po ugaszeniu." },
      { name: "Lanca podpodłogowa / koc gaśniczy (opcjonalne wsparcie)", note: "Koc ogranicza rozprzestrzenianie dymu/płomieni, ale wymaga ciągłego chłodzenia lub nadzoru." },
      { name: "Kliny pod koła (Chocks) i pachołki strefy buforowej", note: "Bezpieczeństwo przed nagłym ruszeniem („Silent Drive”) oraz dystans 15 m po zdarzeniu." }
    ],
    flowchart: {
      title: "Procedura taktyczna przy pożarze EV (Thermal Runaway)",
      nodes: [
        { id: "n1", label: "Zidentyfikuj EV (emblematy, gniazdo ładowania, brak wydechu)", type: "start", detail: "Jeśli auto jest podpięte do ładowarki — odłącz zasilanie stacji/wyłącznik awaryjny (E-Stop)!" },
        { id: "n2", label: "Zabezpiecz strefę z wiatrem (min. 15–30 m), załóż SCBA", type: "warning", detail: "Unikaj chmury białego/szarego dymu (może być wybuchowa — para elektrolitu + H2 + CO)!" },
        { id: "n3", label: "Zbuduj ciągłe zaopatrzenie wodne (hydrant / Water Tender)", type: "process", detail: "Pożar baterii wymaga tysięcy galonów wody chłodzącej." },
        { id: "n4", label: "Chłodź bezpośrednio baterię pod podłogą i obserwuj temperaturę TIC", type: "process", detail: "Alternatywa przy braku wody / w garażu: kontrolowane wypalenie przy ochronie obiektów (Exposures)." },
        { id: "n5", label: "Czy temperatura baterii ustabilizowała się i ustało syczenie/dymienie?", type: "decision", yesTo: "Przekaż instrukcję lawecie (strefa 15 m na parkingu!)", noTo: "Kontynuuj chłodzenie — ryzyko Thermal Runaway!", detail: "Nigdy nie uznawaj EV za zimny po samym zniknięciu płomieni!" },
        { id: "n6", label: "Wstępna dekontaminacja załogi (Gross Decon) z osadów HF/sadzy", type: "end", detail: "Spłucz PPE i sprzęt z potencjalnie żrących pozostałości." }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie EV, ładowarki i unieruchomienie",
        desc: "Sprawdź oznaczenia na klapie i nadkolach, brak rury wydechowej oraz obecność pomarańczowych przewodów wysokiego napięcia. Jeśli EV stoi przy ładowarce (Wallbox / Supercharger), naciśnij wyłącznik awaryjny ładowarki (E-Stop). Zaklinuj koła, bo system napędu może być cicho włączony."
      },
      {
        title: "Intensywne i długotrwałe chłodzenie baterii",
        desc: "Po zgaszeniu płomieni w kabinie skup cały wysiłek na ciągłym podawaniu wody bezpośrednio na obudowę akumulatora pod podłogą. Nasłuchuj charakterystycznego syczenia, trzasków i strzelania ogniw (Off-Gassing / Jet Flames)."
      },
      {
        title: "Ograniczenie zagrożeń wtórnych i spływu wody",
        desc: "Biorąc pod uwagę ogromną ilość wody gaśniczej, kontroluj spływ skażonej wody (metale ciężkie, fluorowodór) w miarę możliwości poza cieki wodne. Jeśli EV pali się w garażu, chroń konstrukcję nośną i pobliskie auta."
      },
      {
        title: "Przekazanie wraku po zdarzeniu (Post-Fire Protocol)",
        desc: "Powiedz wprost kierowcy lawety, że EV grozi ponownym zapłonem (Reignition) — nie wolno wstawiać go do zamkniętej hali ani blisko innych samochodów! Wymagane jest składowanie pod chmurką w odległości min. 15 m (50 ft) od obiektów i innych pojazdów."
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne niebezpieczeństwa pojazdów elektrycznych (EV)",
      items: [
        "Biała/szara gęsta chmura wydobywająca się spod auta przed zapłonem to skrajnie toksyczne i łatwopalne opary elektrolitu (ryzyko nagłego wybuchu — Vapor Cloud Ignition!).",
        "NIE przecinaj ani nie przekłuwaj pomarańczowych przewodów wysokiego napięcia ani obudowy baterii (śmiertelne napięcie 400–800 V DC!).",
        "Zagrożenie ponownym zapłonem (Reignition) utrzymuje się nawet 24–72 godziny po akcji — strażacy często eskortują lawetę do otwartej strefy składowania.",
        "Gdy nie ma wystarczającej wody (np. na autostradzie poza miastem), czasem bezpieczniejszym wyborem jest ochrona sąsiedztwa i kontrolowane wypalenie pod nadzorem."
      ]
    },
    rpExample: {
      title: "Ucieczka termiczna (Thermal Runaway) EV po uderzeniu w krawężnik",
      dispatch: "Dispatch: „Engine 18 and Tanker 18, respond to Del Perro Pier parking lot for a reported smoking electric sedan.”",
      radio: [
        "Command (E18): „On scene electric sedan, heavy white pressurized vapor venting from underside — possible thermal runaway! Clearing parking lot 150 feet upwind. Engine 18 picking up hydrant on Bay City Avenue for sustained cooling water supply. Requesting HazMat awareness advisory and tow company trained in EV transport.”",
        "Engine 18 Nozzle: „Command, vapor ignited into jet flames from passenger-side battery pack. Applying heavy cooling stream underneath vehicle. Monitoring with TIC — pack reading over 900 degrees.”",
        "Command (po 40 min): „Flames extinguished, pack cooled below 150 degrees with continuous monitoring. Preparing escort for flatbed tow to open storage yard — 50-foot clearance advised.”"
      ],
      narrative: [
        "Kiedy załoga widzi gęstą białą mgłę syczącą spod podłogi, nie podchodzi z gaśnicą — od razu wycofuje gapiów z parkingu i ciągnie zasilanie z hydrantu. Długotrwałe chłodzenie baterii przez niemal godzinę skutecznie przerywa reakcję łańcuchową, a laweta zabiera wrak na otwarty plac."
      ],
      rpNote: "W FiveM RP ten artykuł jest złotem: pokazuje różnicę między zwykłą osobówką (5 minut i po sprawie) a EV (ogrom wody, TIC, biała para, ryzyko ponownego zapłonu i eskorta lawety)."
    },
    commonMistakes: [
      "Odjazd po 5 minutach od zniknięcia widocznych płomieni bez sprawdzenia temperatury baterii kamerą TIC.",
      "Wpychanie dymiącego EV do zwykłego garażu lub na ciasny parking policyjny.",
      "Praca w gęstej białej chmurze oparów elektrolitu bez aparatu SCBA.",
      "Brak podpięcia hydrantu lub wezwania cysterny przy rozwiniętym Thermal Runaway."
    ],
    relatedIds: ["cat08-zagrozenia-akumulatorowe", "cat08-pojazd-hybrydowy", "cat08-kontrola-po-zakonczeniu"],
    sourceIds: ["usfa", "nfpa_1500", "dot_erg", "safd_rp"]
  },
  {
    id: "cat08-pojazd-hybrydowy",
    categoryId: "cat-08",
    code: "8.6",
    title: "Pożar pojazdu hybrydowego (Hybrid & Plug-In Hybrid)",
    shortTitle: "Pojazd hybrydowy",
    badge: "Podwójne zagrożenie • Paliwo + HV",
    standardType: "real",
    tags: ["hybryda", "hybrid", "phev", "plug-in", "benzyna", "wysokie napięcie", "pomarańczowe kable"],
    summary:
      "Pojazd hybrydowy (HEV/PHEV) łączy oba rodzaje zagrożeń: tradycyjny zbiornik łatwopalnego paliwa (benzyna/diesel) oraz instalację wysokiego napięcia i akumulator trakcyjny. Kluczowe jest jednoczesne gaszenie pożaru paliwa i kontrola termiczna baterii.",
    photoId: "ev_fire_hazard",
    basicInfo: [
      "W porównaniu do pełnego EV hybryda klasyczna (HEV) ma mniejszą baterię trakcyjną (często umieszczoną pod tylną kanapą lub w bagażniku), lecz nadal wykorzystuje wysokie napięcie (pomarańczowe przewody pod podwoziem i maską). Hybryda typu Plug-In (PHEV) ma już znacznie większy akumulator — bliższy wyzwaniom pełnego elektryka.",
      "Częstą pułapką przy pożarze hybrydy jest tzw. Silent Mode: nawet nieuszkodzony lub powypadkowy pojazd może wydawać się całkowicie wyłączony, podczas gdy system HV jest aktywny i gotowy do nagłego ruszenia.",
      "Po ugaszeniu pożaru komory silnika (benzyna/olej) zawsze należy przeskanować kamerą TIC tył pojazdu i podwozie, aby upewnić się, że ciepło nie zapoczątkowało ucieczki termicznej w akumulatorze."
    ],
    purpose:
      "Bezpieczne opanowanie jednoczesnych zagrożeń paliwowych i elektrycznych (HV) bez pominięcia któregokolwiek z nich.",
    whenToUse: [
      "Pożar samochodu o napędzie hybrydowym (HEV) lub ładowanego z gniazdka (PHEV)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA", note: "Mieszany dym z paliwa, wnętrza i możliwie ogniw baterii." },
      { name: "Linia natarcia 1¾\" (z opcją piany przy wycieku paliwa)", note: "Zasilanie ciągłe przy większych bateriach PHEV." },
      { name: "Kamera termowizyjna (TIC)", note: "Weryfikacja temperatury zarówno zbiornika paliwa, jak i modułu akumulatora." },
      { name: "Kliny pod koła (Chocks)", note: "Obowiązkowe zabezpieczenie przed nagłym ruszeniem." }
    ],
    flowchart: {
      title: "Schemat działania dla hybrydy (HEV / PHEV)",
      nodes: [
        { id: "n1", label: "Rozpoznaj hybrydę (emblematy Hybrid / Plug-In, 2 klapki)", type: "start", detail: "Dwie klapki na nadwoziu (wlew paliwa + port ładowania) = pewne PHEV!" },
        { id: "n2", label: "Zabezpiecz ruch, zaklinuj koła, odłącz ładowarkę (jeśli podpięta)", type: "process" },
        { id: "n3", label: "Zgaś pożar paliwa/silnika (z pianą jeśli wycieka benzyna)", type: "process", detail: "Stosuj klasyczne podejście 45° i SCBA." },
        { id: "n4", label: "Czy bateria (tylna kanapa / bagażnik / podwozie) jest gorąca lub dymi?", type: "decision", yesTo: "Przejdź do procedury chłodzenia baterii jak dla EV (SOP 8.5)", noTo: "Monitoruj jeszcze TIC i zabezpiecz rozlane paliwo", detail: "Jeśli to tylko mała awaria z przodu, bateria może być nienaruszona — ale zawsze to potwierdź!" },
        { id: "n5", label: "Zabezpiecz wrak i uprzedź lawetę o układzie HV", type: "end", detail: "Wskaż obecność baterii i ryzyko ponownego zapłonu." }
      ]
    },
    steps: [
      {
        title: "Identyfikacja podwójnego napędu",
        desc: "Obejrzyj tylną klapę, błotniki oraz deskę rozdzielczą (emblemat Hybrid, e-Power, PHEV). Pamiętaj, że brak napisu (odpadł w wypadku lub został zdjęty) nie wyklucza napędu hybrydowego — wypatruj pomarańczowych przewodów pod maską i podwójnych wlewów."
      },
      {
        title: "Stabilizacja i gaszenie",
        desc: "Zaklinuj koła, podejdź pod kątem 45° od nawietrznej. Przy wycieku benzyny zastosuj pianę gaśniczą. Po opanowaniu ognia z przodu otwórz z boku bagażnik lub sprawdź strefę pod tylnymi siedzeniami kamerą TIC."
      },
      {
        title: "Postępowanie z wyłącznikiem serwisowym (Service Disconnect)",
        desc: "Wyłącznie wykwalifikowani ratownicy i tylko jeśli jest to bezpieczne oraz dostępne wyłączają system HV zgodnie z kartą ratowniczą pojazdu (Emergency Response Guide producenta). Nigdy nie przecinaj losowo pomarańczowych kabli!"
      }
    ],
    safety: {
      level: "warning",
      title: "Pułapki hybryd",
      items: [
        "W jednym pojeździe masz naraz łatwopalną benzynę i 300–600 V napięcia stałego.",
        "Pożar PHEV z rozładowaną lub uszkodzoną baterią pod podłogą może wymagać tyle samo wody co mały EV.",
        "Cisza nie oznacza, że silnik hybrydy jest wyłączony (Silent Operation Mode)."
      ]
    },
    rpExample: {
      title: "Dwie klapki na błotnikach — niespodzianka w garażu",
      dispatch: "Dispatch: „Engine 18, reported smoking car in residential driveway.”",
      radio: [
        "Engine 18: „On scene, smoke from under the hood and rear seats of a sedan. Confirming plug-in hybrid — charge port on front fender, fuel cap on rear. Unplugging wall charger via breaker, pulling line for combined fuel and HV hazard.”"
      ],
      narrative: [
        "Dzięki uważnemu obejściu samochodu strażak zauważa gniazdo ładowania oraz emblemat PHEV. Załoga gasi tlącą się wiązkę z przodu, a następnie dokładnie kontroluje kamerą termowizyjną akumulator w bagażniku i uprzedza lawetę."
      ],
      rpNote: "Ten typ zdarzeń świetnie sprawdza czujność graczy — trzeba pomyśleć zarówno o paliwie, jak i o baterii wysokonapięciowej."
    },
    commonMistakes: [
      "Uznanie hybrydy za zwykłą benzynę i przecięcie pomarańczowych kabli podczas odłączania akumulatora.",
      "Pominięcie sprawdzenia tylnej kanapy / bagażnika kamerą TIC po ugaszeniu silnika.",
      "Brak poinformowania pomocy drogowej o wysokim napięciu po zdarzeniu."
    ],
    relatedIds: ["cat08-pojazd-elektryczny", "cat08-samochod-osobowy", "cat08-zagrozenia-akumulatorowe"],
    sourceIds: ["usfa", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat08-pojazd-paliwo-cysterna",
    categoryId: "cat-08",
    code: "8.7",
    title: "Pożar pojazdu przewożącego paliwo (Tanker / DOT ERG)",
    shortTitle: "Cysterna paliwowa",
    badge: "HazMat • DOT ERG • BLEVE",
    standardType: "real",
    tags: ["cysterna", "tanker", "paliwo", "benzyna", "erg", "dot", "1203", "1202", "bleve", "wybuch", "hazmat"],
    summary:
      "Pożar cysterny paliwowej (np. benzyna UN 1203, diesel UN 1202) to jedno z najgroźniejszych zdarzeń drogowych — zdarzenie o charakterze HazMat. Najważniejsze jest utrzymanie bardzo dużego dystansu początkowego zgodnie z przewodnikiem DOT ERG, natychmiastowa ewakuacja strefy oraz użycie piany gaśniczej (Class B Foam) przez wyszkolone siły.",
    photoId: "hazmat_tanker_placard",
    basicInfo: [
      "Cysterna drogowa (MC-306 / DOT-406) może przewozić nawet 8000–11 000 galonów (ok. 30 000–41 000 litrów!) łatwopalnej cieczy. Każde uderzenie lub nagrzewanie zbiornika grozi gwałtownym rozlaniem (Pool Fire / Running Fire) albo wybuchem par.",
      "Zgodnie z U.S. DOT Emergency Response Guidebook (ERG 2024, Guide 128 dla łatwopalnych cieczy): przy dużym pożarze cysterny wstępna strefa izolacji i ewakuacji wynosi aż ½ mili (800 m) we wszystkich kierunkach! Pojazdy ratownicze ustawia się daleko pod wiatr (Upwind) i powyżej spadku terenu (Uphill).",
      "Podstawowa jednostka gaśnicza NIE zbliża się do w pełni płonącego zbiornika z jedną linią wody — zwykła woda nie gasi rozlanej benzyny, tylko ją rozprzestrzenia! Niezbędne są specjalistyczne siły HazMat, wozy pianowe (Foam Tender / ARFF) oraz chłodzenie z bezzałogowych działek wodnych."
    ],
    purpose:
      "Natychmiastowa ochrona życia ratowników i cywilów przed katastrofalnym wybuchem lub pożarem rozlewiskowym oraz bezpieczne uruchomienie reakcji HazMat / DOT ERG.",
    whenToUse: [
      "Pożar, wypadek z rozszczelnieniem lub dymienie cysterny paliwowej, paliwa lotniczego, LPG/propanu (UN 1075 — Guide 115, izolacja nawet 1 mila / 1600 m!) lub niezidentyfikowanego zbiornika z tablicą DOT."
    ],
    equipment: [
      { name: "Lornetka + DOT Emergency Response Guidebook (ERG 2024)", note: "Odczyt numeru UN (np. 1203 = benzyna) bez wchodzenia w strefę!" },
      { name: "Środek pianotwórczy klasy B (Class B Foam) / Foam Tender", note: "Jedyny skuteczny środek do tłumienia dużych rozlewisk paliwowych." },
      { name: "Działka bezzałogowe / Master Streams", note: "Chłodzenie zbiornika z bezpiecznego dystansu." },
      { name: "Detektor wielogazowy i pełna odzież ochronna + SCBA", note: "Stały monitoring par wybuchowych (LEL)." }
    ],
    flowchart: {
      title: "Reakcja na pożar cysterny paliwowej (DOT ERG)",
      nodes: [
        { id: "n1", label: "Zatrzymaj się daleko pod wiatr i pod górę (Upwind & Uphill)", type: "start", detail: "Zasada kciuka (Rule of Thumb): jeśli wyciągnięty kciuk nie zasłania całej cysterny — jesteś za blisko!" },
        { id: "n2", label: "Odczytaj tablicę DOT / numer UN przez lornetkę", type: "process", detail: "Np. UN 1203 (Benzyna), UN 1202 (Diesel), UN 1075 (LPG — jeszcze większa strefa!)." },
        { id: "n3", label: "Otwórz DOT ERG (Guide 128 lub 115) i ogłoś strefę ewakuacji", type: "warning", detail: "Guide 128 dla dużego pożaru paliw = ewakuacja 800 m (½ mili)!" },
        { id: "n4", label: "Wezwij HazMat Unit, Foam Tender, PD (zamknięcie autostrady)", type: "process", detail: "Wstrzymaj ruch na obu nitkach i nie dopuszczaj do iskier lub wjazdu aut w pary." },
        { id: "n5", label: "Czy można bezpiecznie chłodzić zbiornik z dystansu / pianą?", type: "decision", yesTo: "Działania zza osłony działkami + piana B (bez podchodzenia!)", noTo: "Wycofaj personel — kontrolowane wypalenie w strefie izolacji", detail: "Nie wylewaj wody do płonącej benzyny bez piany!" },
        { id: "n6", label: "Przekaż stabilizację i przeładunek (Offloading) do HazMat / EPA", type: "end", detail: "Kontrola kanalizacji i cieków wodnych." }
      ]
    },
    steps: [
      {
        title: "Bezpieczne zatrzymanie i zasada Upwind / Uphill",
        desc: "Zawsze ustawiaj pojazdy na wyższym terenie niż cysterna — ciecz i cięższe od powietrza pary paliwa spływają w dół jezdni i do rowów, mogąc zapalić się prosto pod kołami wozu."
      },
      {
        title: "Identyfikacja tablicy DOT i ewakuacja",
        desc: "Użyj lornetki, aby spisać czterocyfrowy numer UN (pomarańczowa tablica lub romb z numerem). Przekaż go do Dispatch i razem z LSPD/SAHP natychmiast ewakuuj domy, stacje benzynowe i samochody w zasięgu strefy ERG."
      },
      {
        title: "Ograniczenie strat i wycofanie przy oznakach BLEVE",
        desc: "Jeśli słyszysz narastający pisk/gwizd z zaworu bezpieczeństwa cysterny lub widzisz odbarwienie zbiornika pod wpływem ognia — NATYCHMIAST wycofaj wszystkich na pełną odległość ewakuacji (ryzyko nagłego pęknięcia i kuli ognia BLEVE!)."
      }
    ],
    safety: {
      level: "danger",
      title: "Żelazna reguła DOT ERG przy cysternach",
      items: [
        "W przypadku cysterny LPG/propanu (Guide 115) strefa izolacji dla dużego pożaru wynosi 1 milę (1600 m) — NIE wolno podchodzić!",
        "NIGDY nie używaj flar drogowych (Flares) w pobliżu wycieku lub pożaru cysterny — otwarty ogień podpali opary!",
        "Nie jedź po rozlanym paliwie ani nie przejeżdżaj przez chmurę oparów — rozgrzany wydech wozu natychmiast ją zapali."
      ]
    },
    rpExample: {
      title: "Pożar cysterny UN 1203 (benzyna) na autostradzie Senora",
      dispatch: "Dispatch: „All units, multiple calls for a tanker truck crash and explosion on Senora Freeway near Harmony.”",
      radio: [
        "Harmony Command (E18): „Engine 18 stopping 1000 feet upwind and uphill. Confirming overturned tanker, placard reads 1203 — Gasoline, Guide 128! Heavy fire and running fuel flowing down west ditch. Initiating 800-meter evacuation zone — NO units drive closer! Requesting HazMat Unit, Foam Tender, Battalion 2, and SAHP full freeway shutdown in both directions.”",
        "SAHP: „Copy Command, shutting down Senora Freeway north and south, evacuating nearby motel.”"
      ],
      narrative: [
        "Załoga Engine 18 nie urządza bohaterskiego wjazdu prosto pod płonącą cysternę — zatrzymuje się wysoko z wiatrem, czyta numer UN 1203 przez lornetkę, wstrzymuje obie nitki autostrady i czeka na przyjazd wozu pianowego oraz specjalistów HazMat."
      ],
      rpNote: "Takie sceny na autostradach Blaine County są absolutnym hitem FiveM RP — kluczowa jest dyscyplina dystansu, wezwanie wszystkich służb i wyraźne odwołanie się do tablicy DOT."
    },
    commonMistakes: [
      "Podjechanie wozem gaśniczym na 10 metrów pod płonącą cysternę.",
      "Używanie flar drogowych lub stawanie poniżej wyciekającego paliwa (Downhill).",
      "Próba gaszenia dużego rozlewiska benzyny samą wodą bez piany klasy B.",
      "Zbagatelizowanie narastającego gwizdu zaworu bezpieczeństwa (sygnał katastrofy)."
    ],
    relatedIds: ["cat08-ciezarowka", "cat08-zabezpieczenie-drogi", "cat08-rozpoznanie-zagrozen"],
    sourceIds: ["dot_erg", "osha_hazwoper", "nfpa_704", "safd_rp"]
  },
  {
    id: "cat08-zabezpieczenie-drogi",
    categoryId: "cat-08",
    code: "8.8",
    title: "Zabezpieczenie drogi przy pożarze pojazdu (Roadway Blocking)",
    shortTitle: "Zabezpieczenie drogi",
    badge: "TIM • Blocking • Bezpieczeństwo ruchu",
    standardType: "real",
    tags: ["blocking", "zabezpieczenie drogi", "autostrada", "pachołki", "tim", "strefa", "upwind", "ruch"],
    summary:
      "Więcej strażaków ginie w USA od potrącenia przez przejeżdżający samochód niż podczas gaszenia pożaru auta. Procedura bezpiecznego ustawienia wozu (Apparatus Blocking), oznakowania pasa oraz współpracy z policją chroni ratowników na drogach szybkiego ruchu i ulicach miejskich.",
    photoId: "highway_crash_blocking",
    schematicId: "mvc_scene",
    basicInfo: [
      "Zgodnie z krajową inicjatywą Traffic Incident Management (TIM / FHWA) pierwszy duży wóz (Engine lub Truck) ustawia się przed miejscem zdarzenia od strony nadjeżdżającego ruchu (Upstream) pod kątem ok. 20–30°, tworząc fizyczną tarczę (Blocking Position) i kierując wzrok kierowców poza strefę pracy.",
      "Odległość buforowa między wozem blokującym a płonącym autem zależy od typu drogi: na spokojnej ulicy 15–20 m, na autostradzie min. 30 m (100 ft — lub znacznie więcej przy cysternie!). Koła przednie wozu blokującego skręca się w stronę przeciwną do strefy pracy ratowników, aby po uderzeniu z tyłu wóz nie wjechał w ludzi.",
      "W miarę możliwości używa się pasów z wiatrem (Upwind), a strażacy zawsze noszą kamizelki odblaskowe ANSI podczas pracy na drodze poza strefą bezpośredniego ognia (w strefie płomieni priorytetem jest pełne ognioodporne PPE — bez kamizelki z tworzywa łatwopalnego!)."
    ],
    purpose:
      "Fizyczna ochrona ratowników, poszkodowanych i sprzętu przed nadjeżdżającym ruchem drogowym (Secondary Crashes) oraz szybkie zorganizowanie korytarza dojazdowego.",
    whenToUse: [
      "Każdy pożar pojazdu na ulicy miejskiej, drodze krajowej lub autostradzie — nawet gdy auto „stoi na poboczu”."
    ],
    equipment: [
      { name: "Wóz blokujący (Blocking Apparatus — Engine/Truck)", note: "Ustawienie ukośne, skręcone koła przednie, zaciągnięty hamulec." },
      { name: "Pachołki drogowe i lampy LED (NIE flary przy paliwie!)", note: "Stopniowe zwężenie pasa (Taper) z daleka." },
      { name: "Kamizelki odblaskowe ANSI (poza strefą ognia)", note: "Widoczność dla kierujących w nocy i mgle." },
      { name: "Wsparcie patrolu LSPD / LSSD / SAHP", note: "Trwałe zamykanie pasów i kierowanie ruchem." }
    ],
    flowchart: {
      title: "Schemat bezpiecznego zablokowania drogi (Blocking)",
      nodes: [
        { id: "n1", label: "Zwolnij przed zdarzeniem i oceń prędkość ruchu + wiatr", type: "start" },
        { id: "n2", label: "Ustaw wóz pod kątem 20–30° przed pożarem (Upstream +1 pas)", type: "process", detail: "Wyłącz nadmiar oślepiających białych świateł z przodu w nocy (Nighttime Visibility)." },
        { id: "n3", label: "Skręć przednie koła OD strefy pracy ratowników", type: "warning", detail: "W razie uderzenia z tyłu wóz ucieknie w pobocze, nie w załogę!" },
        { id: "n4", label: "Czy to droga szybkiego ruchu / pożar dużego pojazdu lub cysterny?", type: "decision", yesTo: "Wezwij SAHP/LSPD do pełnego zamknięcia nitki (Full Closure)", noTo: "Utrzymuj 1 zablokowany pas buforowy (Blocking + Buffer)", detail: "Pobocze autostrady nigdy nie wystarcza przy akcji gaśniczej!" },
        { id: "n5", label: "Rozstaw pachołki (Taper) i wysiadaj od strony bezpiecznej", type: "end", detail: "Zawsze obserwuj nadjeżdżające pojazdy (Never Turn Your Back on Traffic)." }
      ]
    },
    steps: [
      {
        title: "Ustawienie tarczy (Block Right, Block Tight / +1 Lane)",
        desc: "Zablokuj nie tylko pas, na którym płonie pojazd, ale również sąsiedni pas buforowy (Plus-One Lane), aby ratownicy rozwijający węże i sprawdzający auto nie pracowali kilka centymetrów od pędzących ciężarówek."
      },
      {
        title: "Wysiadanie i poruszanie się wokół wozu",
        desc: "Wysiadaj z kabiny od strony przeciwnej do ruchu (Curbside / Safe Side). Wyznacz jedną osobę do obserwacji ruchu, jeśli nie ma jeszcze patrolu policji."
      },
      {
        title: "Zarządzanie światłami i przekazywanie ruchu",
        desc: "Po przyjeździe policji przekaż jej zamykanie nitki i odsuń cywilów z pobocza. W nocy zredukuj oślepiające światła robocze w stronę nadjeżdżających kierowców (tzw. Moth Effect)."
      }
    ],
    safety: {
      level: "danger",
      title: "Zasady przetrwania na jezdni",
      items: [
        "NIGDY nie odwracaj się plecami do czynnego ruchu bez obserwatora.",
        "NIGDY nie używaj płonących flar drogowych w rejonie wyciekającego paliwa, cystern lub suchej trawy!",
        "W bezpośredniej strefie ognia pracuj w certyfikowanym PPE bojowym (z elementami odblaskowymi), nie zakładaj zwykłej plastikowej kamizelki nad płomienie."
      ]
    },
    rpExample: {
      title: "Blocking +1 Lane na Great Ocean Highway",
      dispatch: "Dispatch: „Engine 18 arriving Great Ocean Highway northbound.”",
      radio: [
        "Engine 18: „Engine 18 blocking lanes 2 and 3 northbound, angled upstream 100 feet back from burning SUV. Requesting SAHP unit to shut down northbound traffic completely due to heavy smoke obscuring visibility.”",
        "SAHP: „Copy Engine 18, closing all northbound lanes at the off-ramp now.”"
      ],
      narrative: [
        "Kierowca Engine 18 nie parkuje równo wzdłuż prawego krawężnika za autem — stawia potężny wóz po skosie przez dwa pasy i skręca koła w prawo, tworząc solidną ochronę dla pracujących kolegów i ratowników EMS."
      ],
      rpNote: "Nawet w FiveM RP gracze-kierowcy pędzą bez zahamowań — ukośne ustawienie wozu i szybka prośba o patrol SAHP realnie chronią scenę."
    },
    commonMistakes: [
      "Ustawienie wozu za blisko płonącego auta (podmuch ciepła lub ogień uszkodzi wóz).",
      "Parkowanie po stronie zawietrznej (dym prosto na ekipę i blokada widoczności).",
      "Używanie flar pirotechnicznych przy wycieku benzyny.",
      "Brak skręcenia przednich kół i wysiadanie prosto pod przejeżdżające samochody."
    ],
    relatedIds: ["cat08-samochod-osobowy", "cat08-organizacja-dzialan", "cat08-pojazd-paliwo-cysterna"],
    sourceIds: ["fema_nims", "nfpa_1500", "usfa", "safd_rp"]
  },
  {
    id: "cat08-rozpoznanie-zagrozen",
    categoryId: "cat-08",
    code: "8.9",
    title: "Rozpoznanie zagrożeń w pojazdach (Hazards Matrix)",
    shortTitle: "Rozpoznanie zagrożeń",
    badge: "Diagnostyka • Identyfikacja napędu",
    standardType: "real",
    tags: ["rozpoznanie", "zagrożenia", "lpg", "cng", "ev", "hybryda", "airbag", "siłowniki", "paliwo"],
    summary:
      "Zanim strażacy podejdą do płonącego pojazdu, muszą w kilkanaście sekund rozpoznać ukryte zagrożenia: rodzaj paliwa i napędu (benzyna, diesel, LPG, CNG, hybryda, EV), ładunek (tablice DOT), obecność poduszek powietrznych i siłowników gazowych oraz sąsiednie obiekty.",
    photoId: "car_fire",
    basicInfo: [
      "Nowoczesny park samochodowy w Kalifornii / San Andreas zawiera równocześnie auta klasyczne, instalacje LPG/CNG, hybrydy, pojazdy elektryczne (EV), a nawet rzadkie pojazdy wodorowe (FCEV — np. w pobliżu stacji wodorowych!).",
      "Szybkie wskazówki wizualne (360° Walk-Around z bezpiecznego dystansu): kształt i kolor emblematów, obecność rury wydechowej (brak = prawdopodobnie EV!), dwie klapki wlewu/ładowania (PHEV), duże butle lub nadbudówki dachowe (CNG), mały okrągły korek gazu w zderzaku (LPG) oraz pomarańczowe przewody.",
      "Nie zapominaj o zagrożeniach zewnętrznych (Exposures): czy samochód stoi w garażu podziemnym, przy dystrybutorze stacji benzynowej, pod linią energetyczną czy tuż przy suchej roślinności (ryzyko Wildfire w Blaine County!)."
    ],
    purpose:
      "Zapobieżenie zaskoczeniu załogi nieznanym typem napędu, ładunkiem niebezpiecznym lub wtórnym pożarem otoczenia.",
    whenToUse: [
      "Każdy pożar pojazdu — już podczas dojazdu i w pierwszych 30 sekundach po zatrzymaniu."
    ],
    equipment: [
      { name: "Lornetka (ocena tablic i napisów z bezpiecznej odległości)", note: "Pierwszy krok przy ciężarówkach i autobusach." },
      { name: "Kamera termowizyjna (TIC)", note: "Lokalizacja przegrzanego zbiornika lub baterii pod podłogą." },
      { name: "Aplikacja / karta ratownicza pojazdu (Rescue Sheet / ERG)", note: "Szybkie sprawdzenie układu HV i wzmocnień." },
      { name: "Detektor wielogazowy (4-gas)", note: "Obowiązkowy w garażach podziemnych i przy podejrzeniu gazu." }
    ],
    flowchart: {
      title: "Szybki przegląd zagrożeń pojazdu (Fuel & Exposure Check)",
      nodes: [
        { id: "n1", label: "Zidentyfikuj rodzaj pojazdu i otoczenie (droga / garaż / stacja / las)", type: "start" },
        { id: "n2", label: "Sprawdź napęd: benzyna/diesel vs LPG/CNG vs Hybryda vs EV", type: "process", detail: "Wypytaj kierowcę lub sprawdź wizualnie przez lornetkę." },
        { id: "n3", label: "Czy występują tablice HazMat / ładunek specjalny?", type: "decision", yesTo: "Przejdź do DOT ERG i zwiększ strefę (SOP 8.7)", noTo: "Sprawdź zagrożenia mechaniczne (opony, siłowniki, zderzaki)", detail: "Także w autach dostawczych (np. butle spawalnicze hydraulika!)." },
        { id: "n4", label: "Oceń spadek terenu (dokąd spłynie płonące paliwo / woda?)", type: "process", detail: "Chroń niżej położone auta, rowy i kratki ściekowe." },
        { id: "n5", label: "Przekaż komunikat radiowy z rodzajem paliwa i zagrożeń", type: "end", detail: "Np. „Gasoline confirmed” lub „Hazard: EV battery / CNG tank”." }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie paliwa i układu zasilania",
        desc: "Zawsze na głos potwierdzaj rodzaj paliwa w meldunku radiowym — każdy w zespole musi wiedzieć, z czym walczy."
      },
      {
        title: "Porównanie zagrożeń w różnych pojazdach",
        desc: "Skorzystaj z poniższej tabeli, aby natychmiast dobrać bezpieczny kąt, środek gaśniczy i dystans."
      },
      {
        title: "Ocena otoczenia (Exposures)",
        desc: "Jeśli auto stoi w garażu, pod stacją benzynową lub przy suchej trawie, pierwsza linia wody musi w pierwszej kolejności odciąć ogień od obiektu zagrożonego (Exposure Protection)."
      }
    ],
    table: {
      caption: "Porównanie zagrożeń i taktyki według typu pojazdu",
      headers: ["Typ pojazdu / napędu", "Główne zagrożenia", "Kierunek i minimalny dystans", "Środek gaśniczy i kluczowa uwaga"],
      rows: [
        ["Osobowy (benzyna / diesel)", "Zbiornik paliwa, siłowniki gazowe, zderzaki, opony, toksyczny dym.", "Pod wiatr, kąt 45°, ~15 m wstępnie.", "Woda / piana klasy B; uważaj na spływające paliwo."],
        ["Ciężarówka (diesel + ładunek)", "Ogromne zbiorniki paliwa, wybuchowe opony bliźniacze, nieznany ładunek.", "Z dystansu, lornetka, nie stój naprzeciw osi.", "Woda + piana B; sprawdź manifest i tablice DOT."],
        ["Autobus (Diesel / CNG / EV)", "Duża liczba pasażerów, flashover w 2–3 min, wyrzut ognia z PRD (CNG).", "Min. 50 m przy ewakuacji, poza linią dachu CNG.", "Priorytet ewakuacji/triage + kontrola paliwa CNG/EV."],
        ["Motocykl / E-Bike", "Łatwo rozlana benzyna, stopy magnezu, baterie Li-Ion w E-Bike.", "Pod wiatr, chroń suchą trawę obok.", "Piana/woda; obfite chłodzenie przy ogniwach Li-Ion."],
        ["Elektryczny (EV / BEV)", "Thermal Runaway, toksyczne gazy (HF), 400–800 V, ponowny zapłon!", "Min. 15–30 m poza białą chmurą oparów.", "Ogrom wody chłodzącej (3000–10000+ gal), TIC, strefa 15 m po akcji."],
        ["Hybrydowy (HEV / PHEV)", "Podwójne ryzyko: benzyna + instalacja HV / akumulator.", "Kąt 45° + kontrola tylnej części kamerą TIC.", "Gaszenie paliwa + weryfikacja temperatury baterii."],
        ["Cysterna paliwowa (Tanker)", "Pożar rozlewiskowy, wybuch oparów, ryzyko BLEVE.", "Upwind & Uphill, izolacja ½ mili (800 m) dla dużego pożaru!", "Tylko HazMat / piana B z dystansu (Guide 128)."]
      ]
    },
    safety: {
      level: "warning",
      title: "Pułapka nieoznakowanych furgonetek (Work Vans)",
      items: [
        "Zwykła biała furgonetka bez tablic DOT może przewozić butle z tlenem, acetylenem, propanem do kosiarek albo rozpuszczalniki malarskie!",
        "W przypadku wątpliwości traktuj zamknięty przedział ładunkowy jako potencjalne zagrożenie wybuchowe do czasu rozmowy z kierowcą."
      ]
    },
    rpExample: {
      title: "Ukryte butle spawalnicze w furgonetce roboczej",
      dispatch: "Dispatch: „Engine 18, reported utility van fire behind Strip Mall.”",
      radio: [
        "Engine 18: „On scene, contractor van with smoke from cargo doors. Contacted driver — confirms 2 acetylene cylinders and paint thinner inside! Backing crew out 150 feet and establishing protective perimeter. Evacuating adjacent shops.”"
      ],
      narrative: [
        "Jedno krótkie pytanie do zdenerwowanego kierowcy furgonetki ujawnia niebezpieczny ładunek bez żadnych tablic zewnętrznych. Zamiast otwierać tylne drzwi, załoga ewakuuje pobliskie lokale i chłodzi boki auta zza rogu budynku."
      ],
      rpNote: "Nawyk pytania świadków o zawartość bagażnika lub furgonetki to świetny element gry RP."
    },
    commonMistakes: [
      "Zakładanie, że brak tablicy DOT gwarantuje brak materiałów niebezpiecznych.",
      "Przeoczenie różnicy między autem na benzynę a pojazdem EV/CNG.",
      "Stawanie poniżej spadku terenu, po którym płynie gorące paliwo.",
      "Brak oceny zagrożonych obiektów (sucha trawa, budynek, inne auta)."
    ],
    relatedIds: ["cat08-samochod-osobowy", "cat08-pojazd-elektryczny", "cat08-pojazd-paliwo-cysterna"],
    sourceIds: ["dot_erg", "usfa_stats", "nfpa_704", "safd_rp"]
  },
  {
    id: "cat08-ewakuacja-osob",
    categoryId: "cat-08",
    code: "8.10",
    title: "Ewakuacja osób z płonącego pojazdu",
    shortTitle: "Ewakuacja osób",
    badge: "Ratowanie życia • Emergency Extrication",
    standardType: "real",
    tags: ["ewakuacja", "wyciąganie", "rapid extrication", "pasy", "szyba", "kierowca", "poszkodowany"],
    summary:
      "Gdy w płonącym lub szybko zadymiającym się pojeździe uwięziony jest człowiek, priorytetem jest błyskawiczna ewakuacja awaryjna (Emergency / Rapid Extrication). Przy bezpośrednim zagrożeniu ogniem ratowanie życia przewyższa standardową ostrożność kręgosłupową — liczą się sekundy!",
    photoId: "car_fire",
    basicInfo: [
      "Zawsze w pierwszej kolejności spróbuj otworzyć drzwi lub poprosić poszkodowanego o samodzielne wyjście. Jeśli drzwi są zablokowane, użyj zbijaka do szyb (Window Punch) i noża do pasów (Seatbelt Cutter), rozbijając szybę najdalej od głowy ofiary.",
      "W przypadku aktywnego pożaru wchodzącego do kabiny stosuje się osłonę wodną: jeden strażak kieruje strumień wody pomiędzy ogień a poszkodowanego (Protecting the Victim), podczas gdy drugi (lub dwaj) wyciąga osobę z pojazdu i natychmiast oddala ją poza strefę dymu.",
      "Zasada EMS w sytuacji bezpośredniego zagrożenia życia: „Life over Limb / Life over Spine”. Nie czekaj na deskę ortopedyczną i pełny zestaw hydrauliczny, jeśli za 10 sekund kabinę ogarną płomienie — bezpieczne natychmiastowe wyciągnięcie (Emergency Drag / Rautek) ratuje życie."
    ],
    purpose:
      "Natychmiastowe wydobycie zagrożonej ogniem lub dymem osoby z wnętrza pojazdu przy zapewnieniu maksymalnej możliwej osłony strażaków.",
    whenToUse: [
      "Pożar pojazdu po kolizji z nieprzytomnym lub zakleszczonym kierowcą/pasażerem.",
      "Ewakuacja dzieci z fotelików, osób starszych lub pasażerów autobusu niezdolnych do samodzielnego opuszczenia wraku."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA", note: "Wejście w strefę ognia i dymu przy aucie." },
      { name: "Linia natarcia 1¾\" (osłona wodna poszkodowanego)", note: "Utrzymuje płomienie i żar z dala od ofiary podczas ewakuacji." },
      { name: "Nóż do pasów i zbijak do szyb (Seatbelt Cutter & Punch)", note: "Szybkie otwarcie drogi ucieczki bez ciężkich narzędzi." },
      { name: "Chwyt ewakuacyjny / taśma (Webbing) + wsparcie EMS", note: "Szybkie przeniesienie w strefę bezpieczną pod wiatr." }
    ],
    flowchart: {
      title: "Schemat ewakuacji z płonącego pojazdu",
      nodes: [
        { id: "n1", label: "Potwierdź obecność osób w pojeździe", type: "start", detail: "Sprawdź również tylną kanapę i foteliki dziecięce!" },
        { id: "n2", label: "Czy poszkodowany może wyjść samodzielnie?", type: "decision", yesTo: "Pokieruj go z dala od ognia i drogi do EMS", noTo: "Uruchom Emergency Extrication pod osłoną wody", detail: "Pamiętaj o stresie i szoku — kierowca może stać na środku autostrady." },
        { id: "n3", label: "Wprowadź strumień wody jako tarczę między ogniem a ofiarą", type: "process", detail: "Jednocześnie drugi ratownik otwiera drzwi lub wybija szybę i przecina pas." },
        { id: "n4", label: "Wydobądź ofiarę i przenieś min. 15–30 m pod wiatr", type: "process", detail: "Zastosuj Rautek / Emergency Drag, minimalizując szarpanie głowy." },
        { id: "n5", label: "Przekaż do EMS + sprawdź, czy nie ma innych osób w środku", type: "end", detail: "Kontynuuj gaszenie wraku." }
      ]
    },
    steps: [
      {
        title: "Rozdział ról: osłona + wydobycie",
        desc: "Jeden strażak z prądownicą blokuje płomienie przed kabiną, drugi otwiera drzwi / wybija szybę (od strony bezpiecznej), przecina pas i sprawdza, czy nogi ofiary nie są zablokowane pod pedałami."
      },
      {
        title: "Sprawdzenie tylnej kanapy (szczególnie dzieci)",
        desc: "Zawsze otwórz i sprawdź tylne drzwi oraz przestrzeń na podłodze za fotelami — w dymie i chaosie zszokowany rodzic nie zawsze zdąży wyraźnie powiedzieć, że dziecko śpi z tyłu."
      },
      {
        title: "Bezpieczne przekazanie do EMS",
        desc: "Po oddaleniu się z drogi (za barierki lub wóz blokujący) natychmiast rozpocznij ocenę ABCDE (drogi oddechowe, oddech, krążenie, oparzenia dróg oddechowych i sadza wokół ust/nosa)."
      }
    ],
    safety: {
      level: "danger",
      title: "Pułapki ewakuacyjne z pojazdu",
      items: [
        "Aktywne poduszki powietrzne (niewystrzelone) i napinacze pasów w uszkodzonym aucie mogą odpalić w czasie szamotaniny lub od ciepła — unikaj wkładania głowy między ofiarę a kierownicę.",
        "Upewnij się, że pojazd nie stacza się podczas wyciągania osoby (zablokuj koło lub przytrzymaj).",
        "Przy pożarze EV z intensywnymi płomieniami spod podłogi wyciągaj ofiarę wyłącznie z jak najszybszym odejściem od auta."
      ]
    },
    rpExample: {
      title: "Ewakuacja nieprzytomnego kierowcy pod osłoną wody",
      dispatch: "Dispatch: „Engine 18, witnesses state the driver is still slumped over the wheel as smoke fills the cabin.”",
      radio: [
        "Engine 18: „Priority rescue in progress! Fire encroaching dashboard from engine bay. Deploying water shield on firewall while Rescue team breaks rear passenger window and pulls driver. Rescue 18 stand by with oxygen and burn kit.”",
        "Engine 18 (po 1 min): „Driver extracted safely, clear of vehicle, transferring to Rescue 18. Rear seat confirmed empty.”"
      ],
      narrative: [
        "Prądownik kładzie stały wachlarz wody przy podszybiu, blokując języki ognia przed kabiną. Partner w rękawicach zbija szybę, przecina pas nożem i płynnie wyciąga kierowcę na pobocze za barierki prosto na nosze."
      ],
      rpNote: "Świetna, dynamiczna scena FiveM RP — pokazuje priorytet ratowania życia nad powolnym sprzętem hydraulicznym w obliczu ognia."
    },
    commonMistakes: [
      "Próba długiego zakładania kołnierza i deski, gdy płomienie już wchodzą do kabiny.",
      "Zapomnienie o sprawdzeniu tylnej kanapy i bagażnika.",
      "Praca bez osłony wodnej od strony pożaru.",
      "Ułożenie wyciągniętego poszkodowanego na czynnym pasie ruchu."
    ],
    relatedIds: ["cat08-samochod-osobowy", "cat08-autobus", "cat08-zabezpieczenie-drogi"],
    sourceIds: ["nhtsa_ems", "usfa", "nfpa_1670", "safd_rp"]
  },
  {
    id: "cat08-organizacja-dzialan",
    categoryId: "cat-08",
    code: "8.11",
    title: "Organizacja działań przy pożarze pojazdu (Command & Tasking)",
    shortTitle: "Organizacja działań",
    badge: "Taktyka • Podział ról • ICS",
    standardType: "hybrid",
    tags: ["organizacja", "podział ról", "engine", "ems", "pd", "blocking", "accountability", "współpraca"],
    summary:
      "Sprawna akcja przy pożarze pojazdu wymaga wyraźnego podziału ról już przy przyjeździe: kto blokuje drogę, kto gasi, kto zabezpiecza wodę, kto zajmuje się ewakuowanymi i kto współpracuje z policją oraz lawetą.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Przy prostym pożarze auta osobowego dowodzenie obejmuje oficer pierwszej jednostki (np. Engine 18) i trwa do przekazania terenu. Przy pożarze autobusu (MCI), cysterny (HazMat) lub karambolu na autostradzie dowodzenie szybko przejmuje Battalion Chief i tworzy Unified Command z policją (SAHP/LSPD).",
      "Podstawowy podział załogi pojedynczego Engine (4 osoby w standardzie NFPA 1710): Driver/Engineer (ustawienie Blocking, pompa, woda, obserwacja ruchu), Officer (Size-Up, wywiad z kierowcą, radio, kontrola bezpieczeństwa), Nozzle FF (gaszenie), Backup FF (prowadzenie węża, narzędzie do maski, asekuracja).",
      "W rozgrywce FiveM RP nawet przy mniejszej obsadzie (2–3 strażaków) jedna osoba zawsze odpowiada za dowodzenie/rozpoznanie i ruch, a druga/trzecia za linię gaśniczą i zabezpieczenie miejsca."
    ],
    purpose:
      "Eliminacja chaosu, dublowania czynności oraz wypadków drogowych i oparzeniowych na ograniczonej przestrzeni jezdni.",
    whenToUse: [
      "Każdy pożar pojazdu obsługiwany przez jedną lub wiele jednostek."
    ],
    equipment: [
      { name: "Radiostacja taktyczna (Tac Channel)", note: "Jasna komunikacja Plain Text między Engine, EMS, PD i Tanker." },
      { name: "Sprzęt gaśniczy i Blocking Vehicle", note: "Szybkie wdrożenie ochrony i linii wody." },
      { name: "Sorbent, taśma, pachołki", note: "Przekazanie bezpiecznego pasa po ugaszeniu." }
    ],
    flowchart: {
      title: "Przepływ organizacji działań przy pożarze pojazdu",
      nodes: [
        { id: "n1", label: "Zabezpieczenie drogi (Blocking) i Size-Up z dystansu", type: "start" },
        { id: "n2", label: "Podział ról: woda / natarcie / ewakuacja / ruch", type: "process" },
        { id: "n3", label: "Czy to duży incydent (EV w garażu, autobus, cysterna)?", type: "decision", yesTo: "Rozbuduj ICS + wezwij BC, Tanker, HazMat i PD", noTo: "Utrzymaj dowodzenie u oficera pierwszego Engine", detail: "Kieruj dodatkowe jednostki przez Staging." },
        { id: "n4", label: "Opanowanie ognia + kontrola TIC + neutralizacja wycieków", type: "process" },
        { id: "n5", label: "Współpraca z policją i lawetą + otwarcie drogi", type: "end", detail: "Meldunek „Roadway Clear / Returning”." }
      ]
    },
    steps: [
      {
        title: "Podział ról w pierwszej minucie",
        desc: "Zanim załoga wyjdzie z kabiny, oficer potwierdza: kto ciągnie wąż, kto zabiera Halligana, kto rozmawia ze świadkiem i czy wzywany jest patrol policji."
      },
      {
        title: "Koordynacja zaopatrzenia wodnego",
        desc: "Na autostradzie bez hydrantów każdy litr się liczy — dla ciężarówki, autobusu i EV natychmiast dołącz drugi Engine lub Water Tender jako rezerwę wody."
      },
      {
        title: "Współpraca z lawetą i służbami drogowymi",
        desc: "Po ugaszeniu przekaż kierowcy lawety kluczowe dane: rodzaj paliwa (szczególnie EV/hybryda!), czy był wyciek oleju oraz czy droga wymaga posypania sorbentem lub uprzątnięcia."
      }
    ],
    safety: {
      level: "info",
      title: "Unikanie przeładowania sceny (Too Many Vehicles)",
      items: [
        "Nie ustawiaj pięciu wozów na jednym pasie autostrady bez potrzeby — każde dodatkowe auto to kolejna przeszkoda w strefie ruchu.",
        "Upewnij się, że karetka EMS ma otwartą drogę wyjazdu (Easy Out), gdyby poszkodowany wymagał pilnego transportu do szpitala."
      ]
    },
    rpExample: {
      title: "Sprawna koordynacja przy pożarze dostawczaka na parkingu",
      dispatch: "Dispatch: „Engine 18, Truck 18, Rescue 18, respond to Vespucci Blvd for a box van fire next to parked cars.”",
      radio: [
        "Command (E18): „Engine 18 taking primary attack on van. Truck 18, check exposures and parked cars on Bravo side, secure utilities if near building. Rescue 18, evaluate driver on sidewalk. LSPD, keep pedestrians off the east lane.”"
      ],
      narrative: [
        "Każda jednostka od razu otrzymuje jedno jasne zadanie zamiast zgadywać, co robić. Po 10 minutach ogień jest ugaszony, sąsiednie samochody nienaruszone, a kierowca dostawczaka zabezpieczony przez medyków."
      ],
      rpNote: "Krótkie rozdysponowanie zadań przez radio sprawia, że cała ekipa SAFD wygląda spójnie i profesjonalnie."
    },
    commonMistakes: [
      "Wszyscy strażacy zbierają się przy jednej prądownicy i nikt nie pilnuje ruchu ani sąsiednich aut.",
      "Brak wezwania dodatkowej wody na pożar poza siecią hydrantów.",
      "Zablokowanie wyjazdu karetce EMS.",
      "Brak przekazania informacji o ryzyku (np. EV) kierowcy lawety."
    ],
    relatedIds: ["cat08-zabezpieczenie-drogi", "cat08-samochod-osobowy", "cat08-kontrola-po-zakonczeniu"],
    sourceIds: ["fema_nims", "nfpa_1710", "safd_rp"]
  },
  {
    id: "cat08-zagrozenia-akumulatorowe",
    categoryId: "cat-08",
    code: "8.12",
    title: "Zagrożenia akumulatorowe (Li-Ion, Thermal Runaway & HF Gas)",
    shortTitle: "Zagrożenia akumulatorowe",
    badge: "Chemia baterii • Toksyczność HF",
    standardType: "real",
    tags: ["bateria", "li-ion", "akumulator", "thermal runaway", "hf", "fluorowodór", "off-gassing", "elektryk", "reignition"],
    summary:
      "Szczegółowy przewodnik po fizykochemii pożaru akumulatorów litowo-jonowych (Li-Ion) stosowanych w autach EV, hybrydach, e-bike’ach i magazynach energii: mechanizm ucieczki termicznej, ryzyko wybuchu oparów (Vapor Cloud), toksyczny fluorowodór (HF) oraz zasady ochrony strażaków.",
    photoId: "ev_fire_hazard",
    basicInfo: [
      "Thermal Runaway (ucieczka termiczna) to samopodtrzymująca się reakcja egzotermiczna w ogniwie Li-Ion wywołana uszkodzeniem mechanicznym (wypadek), przeładowaniem, zwarciem wewnętrznym lub ciepłem zewnętrznym. Jedno uszkodzone ogniwo ogrzewa sąsiednie — proces przypomina efekt domina i generuje temperatury przekraczające 800–1000°C.",
      "Przed otwartym zapłonem bateria emituje gęsty biały lub jasnoszary dym (Off-Gassing). Ta mieszanina zawiera wodór (H2), tlenek węgla (CO), metan, opary elektrolitu organicznego oraz silnie toksyczny i żrący fluorowodór (HF — Hydrogen Fluoride). W zamkniętym garażu potrafi błyskawicznie wybuchnąć (Deflagration)!",
      "Woda pozostaje obecnie głównym i najpraktyczniejszym środkiem do chłodzenia ogniw (odbiera ciepło przez ściany obudowy i przerywa propagację na kolejne moduły). Należy jednak pamiętać o kontakcie skóry z wodą spływającą po płonącej baterii oraz sadzą, które mogą zawierać kwaśne związki fluoru i metale ciężkie."
    ],
    purpose:
      "Zrozumienie mechanizmu awarii ogniw Li-Ion przez całą załogę, aby świadomie chronić drogi oddechowe, skórę i otoczenie przed eksplozją oparów, porażeniem i zatruciem HF.",
    whenToUse: [
      "Wszystkie pożary oraz uszkodzenia mechaniczne pojazdów EV, hybryd, rowerów/hulajnóg elektrycznych oraz domowych magazynów energii (np. Powerwall w garażu!)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA (z całkowitym uszczelnieniem skóry)", note: "Ochrona przed wdychaniem i kontaktem z gazami HF oraz aerozolem elektrolitu." },
      { name: "Kamera termowizyjna (TIC)", note: "Jedyny wiarygodny sposób oceny postępu lub wyhamowania Thermal Runaway." },
      { name: "Detektor wielogazowy (CO, H2S, LEL, O2 + ew. HF/HCN dla HazMat)", note: "Pomiar atmosfery wybuchowej w garażu." },
      { name: "Zestaw do spłukiwania / Gross Decon", note: "Dokładne płukanie PPE i skóry po kontakcie z dymem lub wodą gaśniczą z EV." }
    ],
    flowchart: {
      title: "Etapy rozwoju ucieczki termicznej (Thermal Runaway)",
      nodes: [
        { id: "n1", label: "Uszkodzenie ogniwa (wypadek / zwarcie / ciepło / przeładowanie)", type: "start" },
        { id: "n2", label: "Syczy, pachnie słodko-chemicznie, wydziela gęsty biały dym (Off-Gassing)", type: "warning", detail: "SKRAJNE RYZYKO WYBUCHU CHMURY GAZÓW w garażu lub pod autem — nie zbliżaj się bez SCBA!" },
        { id: "n3", label: "Zapłon strumieniowy (Jet Flames) i przenoszenie na kolejne ogniwa", type: "process", detail: "Płomienie o dużej prędkości i temperaturze >800°C z odpowietrzników pakietu." },
        { id: "n4", label: "Czy jest dostęp do dużego, ciągłego strumienia wody?", type: "decision", yesTo: "Prowadź ciągłe chłodzenie pakietu baterii (monitoruj TIC)", noTo: "Wycofaj się i chroń wyłącznie sąsiednie obiekty (Exposures)", detail: "Samo krótkie polanie małą ilością wody nie zatrzyma reakcji." },
        { id: "n5", label: "Wyciszenie termiczne — ale UWAGA na ponowny zapłon (Stranded Energy)", type: "process", detail: "Zmagazynowana energia elektryczna w nieuszkodzonych ogniwach może wywołać zapłon po godzinach!" },
        { id: "n6", label: "Kwarantanna wraku (min. 15 m na zewnątrz) + Gross Decon załogi", type: "end", detail: "Powiadom lekarza/EMS w razie podrażnienia oczu, gardła lub skóry!" }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie sygnałów ostrzegawczych baterii",
        desc: "Natychmiast alarmuj zespół, jeśli usłyszysz syczenie/trzaski spod auta, zauważysz biały, gęsty, szybko rosnący obłok dymu albo wskaźnik TIC szybko skacze powyżej 100–200°C mimo braku płomieni."
      },
      {
        title: "Zachowanie w zamkniętym garażu",
        desc: "W garażu podziemnym lub przydomowym NIE wchodź w gęstą białą chmurę oparów bez asekuracji i przygotowanej wody — zapłon tej chmury powoduje gwałtowną deflagrację wyrywającą bramy garażowe! Natychmiast przewietrz przestrzeń dopiero po ocenie dowódcy i zabezpiecz kondygnacje mieszkalne powyżej."
      },
      {
        title: "Ochrona przed fluorowodorem (HF) i dekontaminacja",
        desc: "Unikaj klękania w kałuży wody spływającej prosto z płonącego akumulatora. Po zakończeniu akcji opłucz odzież bojową i narzędzia dużą ilością wody na miejscu (Gross Decon). Każdy ratownik z objawami pieczenia skóry, kaszlu lub bólu głowy wymaga pilnej oceny medycznej!"
      }
    ],
    safety: {
      level: "danger",
      title: "Dlaczego HF (fluorowodór) jest tak groźny",
      items: [
        "Fluorowodór przenika przez skórę i wiąże się z wapniem w organizmie — objawy zatrucia lub głębokich oparzeń chemicznych mogą pojawić się z opóźnieniem (kilka godzin po ekspozycji!).",
        "NIGDY nie wierz, że „mały” akumulator z hulajnogi lub roweru elektrycznego jest niegroźny — w zamkniętym pokoju potrafi zabić w mniej niż 60 sekund.",
        "Nie zakłócaj pracy zespołów HazMat przy dużych magazynach energii lub wielostanowiskowych pożarach stacji ładowania."
      ]
    },
    rpExample: {
      title: "Biała chmura z akumulatora w garażu podziemnym",
      dispatch: "Dispatch: „Engine 18, Truck 18, HazMat 1 — smoke reported from level B1 parking garage under apartment complex.”",
      radio: [
        "Command (E18): „Crew halted at garage ramp — heavy white vapor cloud pushing out near charging bay, popping noises heard. Suspect Li-Ion thermal runaway. DO NOT enter without full SCBA and backup line. Evacuating apartments above B1 and requesting ventilation and HazMat monitoring.”",
        "HazMat 1: „Copy Command, HazMat 1 en route with gas detectors including HF monitoring.”"
      ],
      narrative: [
        "Zamiast biec w białą mgłę bez zrozumienia zagrożenia, załoga natychmiast rozpoznaje objawy Off-Gassing i chroni całe piętra mieszkalne nad garażem przed zatruciem i wybuchem."
      ],
      rpNote: "To jeden z najbardziej aktualnych tematów we współczesnej straży pożarnej w USA — znajomość terminów Off-Gassing, Thermal Runaway i HF od razu podnosi poziom merytoryczny akcji."
    },
    commonMistakes: [
      "Wchodzenie do garażu wypełnionego białymi oparami z baterii bez SCBA.",
      "Przekonanie, że koc gaśniczy „gasi” ucieczkę termiczną w ciągu 5 minut.",
      "Klękanie i dotykanie gołymi rękami wody oraz sadzy spod spalonej baterii.",
      "Składowanie uszkodzonych akumulatorów lub e-bike’ów w zamkniętym magazynie."
    ],
    relatedIds: ["cat08-pojazd-elektryczny", "cat08-pojazd-hybrydowy", "cat08-kontrola-po-zakonczeniu"],
    sourceIds: ["usfa", "osha_hazwoper", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat08-kontrola-po-zakonczeniu",
    categoryId: "cat-08",
    code: "8.13",
    title: "Kontrola po zakończeniu zdarzenia (Post-Fire Inspection & Tow Handover)",
    shortTitle: "Kontrola po zdarzeniu",
    badge: "Weryfikacja TIC • Przekazanie wraku",
    standardType: "real",
    tags: ["kontrola", "overhaul", "tic", "ponowny zapłon", "laweta", "tow", "sorbent", "dekontaminacja", "raport"],
    summary:
      "Pożar pojazdu jest oficjalnie zakończony dopiero po dokładnej kontroli kamerą TIC (brak gorących punktów w komorze, wnętrzu, bagażniku i baterii), zabezpieczeniu płynów na jezdni, bezpiecznym przekazaniu wraku lawecie oraz dekontaminacji sprzętu i raportowaniu.",
    photoId: "fire_overhaul",
    basicInfo: [
      "Najczęstsze przyczyny ponownego wyjazdu do tego samego wraku (Rekindle) to niedogaszone gąbki foteli, wygłuszenie ściany grodziowej, ukryty żar w bagażniku oraz przede wszystkim — niecałkowicie schłodzona bateria EV/hybrydowa.",
      "Przed odjazdem załoga ma obowiązek poinformować kierowcę pomocy drogowej (Tow Truck Operator) o rodzaju napędu i ukrytych zagrożeniach (np. uszkodzone zawieszenie pneumatyczne, zbiornik LPG/CNG, wysokie napięcie w EV i wymóg 15-metrowej strefy buforowej na otwartym placu!).",
      "Po pożarze pojazdu elektrycznego lub ciężarówki z ładunkiem chemicznym należy pamiętać o wstępnej dekontaminacji (Gross Decon) odzieży bojowej oraz wymianie zanieczyszczonych węży i butli po powrocie do remizy."
    ],
    purpose:
      "Całkowita eliminacja ryzyka ponownego zapłonu, bezpieczne przywrócenie przejezdności drogi i profesjonalne przekazanie pojazdu służbom drogowym i policji.",
    whenToUse: [
      "Po każdym ugaszonym pożarze pojazdu — przed zwinięciem linii Blocking i otwarciem pasów ruchu."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Ostatnie sprawdzenie silnika, wnętrza, bagażnika i podwozia/baterii." },
      { name: "Sorbent, szczotki i łopata (Spill Kit)", note: "Neutralizacja wycieków paliwa, oleju i płynu chłodniczego." },
      { name: "Taśma / formularz ostrzegawczy dla lawety (EV/Hazard Advisory)", note: "Czytelne przekazanie informacji o napędzie HV lub ryzyku Reignition." },
      { name: "Sprzęt Gross Decon", note: "Spłukanie sadzy z PPE przed powrotem do kabiny." }
    ],
    flowchart: {
      title: "Checklista zamknięcia pożaru pojazdu",
      nodes: [
        { id: "n1", label: "Zakończ dogaszanie pianek, tapicerki i komory silnika/bagażnika", type: "start" },
        { id: "n2", label: "Wykonaj pełne skanowanie kamerą TIC (w tym podwozie)", type: "process", detail: "Potwierdź brak ukrytych punktów o wysokiej lub rosnącej temperaturze." },
        { id: "n3", label: "Czy to pojazd EV lub hybryda (PHEV)?", type: "decision", yesTo: "Przekaż ostrzeżenie o Reignition + strefa 15 m na placu!", noTo: "Standardowe przekazanie policji i lawecie", detail: "W przypadku dużych uszkodzeń EV rozważ eskortę wozu gaśniczego aż na plac." },
        { id: "n4", label: "Zneutralizuj wycieki płynów i posprzątaj odłamki z jezdni", type: "process", detail: "Zgłoś potrzebę zmycia/sprzątania drogi służbie Caltrans / DOT, jeśli rozlano dużo płynów." },
        { id: "n5", label: "Wykonaj Gross Decon PPE, sprawdź sprzęt i zamelduj „Clear”", type: "end", detail: "Upewnij się, że żaden klin ani pachołek nie został na drodze." }
      ]
    },
    steps: [
      {
        title: "Kontrola termiczna i ukryte ogniska",
        desc: "Sprawdź kamerą TIC komorę silnika, podszybie, przestrzeń pod deską rozdzielczą, siedziska foteli, nadkola oraz zbiornik paliwa lub pakiet baterii pod podłogą. Dla EV odczekaj i powtórz pomiar po kilku minutach — jeśli temperatura znowu rośnie, wznów chłodzenie!"
      },
      {
        title: "Przekazanie kierowcy lawety i policji",
        desc: "Poinformuj policjanta prowadzącego sprawę oraz kierowcę lawety, czy doszło do wycieku paliwa, czy trzeba usunąć akumulator 12 V (o ile bezpieczne) oraz jakie są zagrożenia związane z ładowaniem na lawetę (dla EV nie ciągnąć po asfalcie bez rolek — używać platformy flatbed!)."
      },
      {
        title: "Higiena załogi i odtworzenie gotowości",
        desc: "Spłucz sadzę z hełmów, butów i rękawic (Clean Cab Concept). Po powrocie do Station 18 uzupełnij wodę, środek pianotwórczy, sorbent i butle SCBA oraz wpisz raport ze zdarzenia (rodzaj pojazdu, napęd, przyczyna wstępna, zużycie wody)."
      }
    ],
    safety: {
      level: "warning",
      title: "Dlaczego ostatnie minuty bywają zdradliwe",
      items: [
        "Wracający po 20 minutach „niegroźny” ruch drogowy bywa groźniejszy od samego pożaru — nie zdejmuj zabezpieczenia Blocking, dopóki wszyscy strażacy nie skończą sprzątać sprzętu!",
        "W przypadku EV ponowny wzrost temperatury po wyłączeniu wody oznacza, że proces Thermal Runaway nie ustał — natychmiast wznów nadzór i ostrzeż lawetę."
      ]
    },
    rpExample: {
      title: "Przekazanie wraku EV kierowcy lawety po kontroli TIC",
      dispatch: "Dispatch: „Engine 18, flatbed tow arriving on scene.”",
      radio: [
        "Engine 18: „Copy Dispatch. Final TIC check shows battery pack stable at 95°F, no off-gassing or odor. Instructed tow operator on flatbed loading and mandatory 50-foot open-air isolation at storage lot. Highway swept with absorbent, clearing scene to SAHP. Engine 18 returning to quarters to restock.”"
      ],
      narrative: [
        "Kapitan przekazuje operatorowi lawety jasną instrukcję pisemną i ustną, aby nie parkował spalonego elektryka pod wiatą ani przy innych autach. Dopiero po zapięciu ostatnich pachołków Engine 18 opuszcza pas autostrady."
      ],
      rpNote: "Takie zakończenie daje pełen realizm i zamyka całą historię akcji od pierwszego zgłoszenia aż po powrót do Station 18."
    },
    commonMistakes: [
      "Brak końcowego pomiaru kamerą TIC przed odjazdem.",
      "Włożenie zużytych pachołków i zmytego paliwa bez zgłoszenia stanu drogi policji/DOT.",
      "Zostawienie kierowcy lawety bez informacji, że auto ma baterię EV lub butlę LPG.",
      "Pozostawienie brudnych, zadymionych ubrań bojowych wewnątrz kabiny wozu."
    ],
    relatedIds: ["cat08-pojazd-elektryczny", "cat08-organizacja-dzialan", "cat08-zagrozenia-akumulatorowe"],
    sourceIds: ["usfa_stats", "nfpa_1500", "safd_rp"]
  }
];
