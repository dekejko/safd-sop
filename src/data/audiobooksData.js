// 14 mówionych odcinków audiobooków SAFD Station 18 (ElevenLabs - Pawel Pro - Polish)
// Naturalny język mówiony, bez robotycznych skrótów, 100% IC, zero długich myślników

export const AUDIOBOOKS_DATA = [
  // ===================== 6 ODCINKÓW OGÓLNEGO SOP =====================
  {
    id: "sop-100",
    file: "sop-100.mp3",
    category: "sop",
    badge: "SOP 100",
    title: "Organizacja SAFD, Mundury i Aparat SCBA",
    shortDesc: "Struktura Station 18 i Stacji 69, zwykły dyżur, dobór stroju oraz praktyczne działanie butli i alarmu PASS.",
    durationHint: "~1 min",
    photoId: "fire_station",
    sopChapterId: "ch-101",
    script:
      "Witaj w podręczniku audio San Andreas Fire Department. W tym odcinku poznasz podstawy organizacji, mundurów i sprzętu. Działamy ze stacji osiemnaście oraz stacji sześćdziesiąt dziewięć. Zawsze trzymaj się łańcucha dowodzenia: sprawy służbowe zgłaszaj do bezpośredniego przełożonego, czyli porucznika lub kapitana, a nie od razu do szefa departamentu. Na początku zmiany sprawdzasz wóz, wodę, radio, latarkę i aparat powietrzny. Do uroczystości służy mundur galowy klasy A. Na zwykły dyżur i wyjazdy medyczne wybierasz mundur stacyjny klasy B lub C. Do wypadków bez dymu ubierasz bojówkę bez aparatu, a do każdego pożaru i dymu wyłącznie pełną bojówkę z aparatem oddechowym. Pamiętaj: w ciężkim wysiłku butla wystarcza na dwadzieścia do trzydziestu minut. Gdy włącza się alarm rezerwy przy jednej trzeciej ciśnienia, natychmiast wychodzisz. Alarm bezruchu włącza się po trzydziestu sekundach, żeby koledzy odnaleźli cię w dymie. Po pożarze zawsze spłucz sadzę i sporządź raport ze zdjęciami.",
  },
  {
    id: "sop-200",
    file: "sop-200.mp3",
    category: "sop",
    badge: "SOP 200",
    title: "Łączność Radiowa, Kody 1-7 i Dowodzenie ICS",
    shortDesc: "Zasada Clear Speech, sześć kodów statusu, meldunek Size-Up, CAN, MAYDAY LUNAR i dowódca IC.",
    durationHint: "~1 min",
    photoId: "fire_dispatch",
    sopChapterId: "ch-201",
    script:
      "W tym odcinku omówimy radio i dowodzenie. Na kanale używamy czystej, zrozumiałej mowy bez kodów dziesiętnych. Do określenia statusu służą wyłącznie kody od jeden do cztery oraz sześć i siedem. Kod jeden to spokojny dojazd, kod dwa pilny bez syreny, kod trzy alarmowy na światłach i syrenie. Kod cztery oznacza, że sytuacja jest opanowana, kod sześć to praca na miejscu, a kod siedem przerwa na posiłek. Zawsze mów krótko: najpierw kogo wołasz, potem kto mówi, a na końcu jasna treść. Po przyjeździe na pożar robisz obejście budynku i meldujesz co widzisz. W trakcie akcji używasz schematu warunki, działania i potrzeby. W razie zagrożenia życia strażaka krzyczysz trzy razy mayday i podajesz lokalizację, jednostkę, nazwisko, zapas powietrza oraz potrzebne wsparcie. Wszyscy inni natychmiast milkną. Na każdej akcji dowodzi jeden dowódca, aż wyższy stopniem oficjalnie przejmie dowodzenie przez radio.",
  },
  {
    id: "sop-300",
    file: "sop-300.mp3",
    category: "sop",
    badge: "SOP 300",
    title: "Pożary, Węże, Hydranty, Auta EV i Lasy",
    shortDesc: "Średnice węży USA, ciśnienie w barach, Flashover vs Backdraft, pożary aut elektrycznych i system LCES.",
    durationHint: "~1 min",
    photoId: "fire_hose",
    sopChapterId: "ch-301",
    script:
      "Czas na podstawy gaszenia pożarów. Pamiętaj o prostym podziale amerykańskich węży: jeden cal służy do lasów, jeden i siedemdziesiąt pięć cala to główna linia do domów i samochodów, dwa i pół cala do dużych hal, a pięć cali zasila pompę z hydrantu. Bezpieczne ciśnienie natarcia to sześć do ośmiu barów. Zawory otwieraj i zamykaj powoli, żeby nie wywołać uderzenia wodnego. W pożarze budynku najpierw ratujesz ludzi, potem chronisz sąsiednie obiekty i gasisz źródło. Nigdy nie wybijaj okna, dopóki rota w środku nie ma gotowej wody w wężu, bo świeży tlen rozdmucha ogień. Trzy długie sygnały klaksonu wozu oznaczają natychmiastową ewakuację. Do płonącego samochodu podchodzisz pod kątem czterdziestu pięciu stopni, bo rozgrzane siłowniki strzelają prosto w przód i tył. W autach elektrycznych lejesz dużo wody pod baterię i pilnujesz kamery termowizyjnej. W lasach zawsze najpierw ustalasz obserwatorów, łączność, drogi ucieczki i strefy bezpieczeństwa.",
  },
  {
    id: "sop-400",
    file: "sop-400.mp3",
    category: "sop",
    badge: "SOP 400",
    title: "Ratownictwo Medyczne: BLS, ALS i START",
    shortDesc: "Ocena pacjenta 3S i ABCDE, krwotoki, RKO 100-120 na minutę, wywiad SAMPLE oraz segregacja START.",
    durationHint: "~1 min",
    photoId: "cpr_aed_training",
    sopChapterId: "ch-401",
    script:
      "Ten odcinek dotyczy pierwszej pomocy i ratownictwa medycznego. Zawsze zaczynasz od oceny bezpieczeństwa i założenia rękawiczek. Jeśli widzisz masywny krwotok, tamujesz go w pierwszej kolejności. Na kończynie zakładasz stazę pięć do siedmiu centymetrów nad raną i zapisujesz godzinę. Następnie udrażniasz drogi oddechowe i przez dziesięć sekund oceniasz oddech. Brak oddechu lub pojedyncze charczenie oznacza natychmiastowe uciski klatki piersiowej w tempie sto do sto dwudziestu na minutę na głębokość pięciu do sześciu centymetrów i szybkie podłączenie defibrylatora. Zmieniaj ratownika co dwie minuty. W wywiadzie pytaj o objawy, alergie, leki, choroby, ostatni posiłek i okoliczności zdarzenia. Pamiętaj, że wkłucia dożylne i leki należą wyłącznie do paramedyków. Przy wielu rannych najpierw odwołujesz chodzących jako zielonych, potem oceniasz pozostałych w pół minuty i oznaczasz jako żółtych, czerwonych lub czarnych.",
  },
  {
    id: "sop-500",
    file: "sop-500.mp3",
    category: "sop",
    badge: "SOP 500",
    title: "Wypadki Drogowe, HazMat i Ratownictwo",
    shortDesc: "Stabilizacja auta, odpinanie minusa, słupki A-B-C, podejście pod wiatr i przewodnik ERG.",
    durationHint: "~1 min",
    photoId: "traffic_accident_extrication",
    sopChapterId: "ch-501",
    script:
      "W tym odcinku omawiamy wypadki drogowe i zagrożenia chemiczne. Na drodze najpierw stawiasz wóz blokujący pod kątem dwudziestu do trzydziestu stopni i skręcasz koła poza strefę pracy załogi. Zanim użyjesz nożyc, sprawdź klamki, ustabilizuj pojazd klinami i podporami, żeby nie ruszył się podczas cięcia, oraz odłącz akumulator. Zawsze najpierw odpinasz czarny minus, dzięki czemu klucz dotykający blachy nie zrobi zwarcia. Przed cięciem słupków zdejmij plastikowe osłony i sprawdź, gdzie leżą naboje poduszek powietrznych. Nigdy nie tnij pomarańczowych kabli wysokiego napięcia w autach elektrycznych. Przy nieznanym wycieku chemicznym stajesz pod wiatr i wyżej od plamy. Odczytujesz tablicę lornetką i sprawdzasz numer w poradniku ratowniczym: żółte strony po numerze, niebieskie po nazwie, pomarańczowe gotowe zalecenia. Zwykły wóz zabezpiecza teren i wzywa zespół specjalistyczny.",
  },
  {
    id: "sop-600",
    file: "sop-600.mp3",
    category: "sop",
    badge: "SOP 600",
    title: "Akademia SAFD i Droga do Strażaka",
    shortDesc: "Jak przejść okres próbny, zdać egzamin teoretyczny i 5 arkuszy praktycznych oraz wybrać dywizję.",
    durationHint: "~1 min",
    photoId: "div_instructors_academy",
    sopChapterId: "ch-602",
    script:
      "Jeśli dopiero zaczynasz służbę, ten odcinek jest dla ciebie. Jako strażak na okresie próbnym zaczynasz od poznania remizy, łańcucha dowodzenia, strojów i podstawowych skrytek wozów. Potem ćwiczysz z instruktorem cztery główne rzeczy: zakładanie bojówki i aparatu powietrznego, proste meldunki radiowe, rozwijanie linii gaśniczej oraz pierwszą pomoc. Nie bój się pytać w czasie wolnym od alarmów. Żeby zdać Akademię, zaliczasz próbny egzamin teoretyczny z wynikiem co najmniej osiemdziesiąt procent oraz pięć praktycznych arkuszy u instruktora. Jeśli dostaniesz poprawkę, to nie porażka: instruktor pokaże dokładnie, co poprawić, przećwiczysz element i zdasz za drugim razem. Po awansie na pełnego strażaka możesz rozwijać się dalej w jednej z ośmiu dywizji i certyfikatów: od operatora drabiny i pomp, przez poszukiwania, chemię, medycynę, lotnictwo, ratownictwo wodne, aż po dochodzenia pożarowe.",
  },

  // ===================== 8 ODCINKÓW DLA DYWIZJI (01 - 08) =====================
  {
    id: "div-01-apparatus",
    file: "div-01-apparatus.mp3",
    category: "division",
    divisionId: "apparatus-aerial",
    badge: "Dywizja 01",
    title: "Apparatus & Aerial Operations",
    shortDesc: "Autopompa w barach, dowóz wody Tanker 88, podpory drabiny Ladder 7, Master Stream i bezpieczne cofanie.",
    durationHint: "~1 min",
    photoId: "div_aerial_ladder_ops",
    sopChapterId: "ch-301",
    script:
      "Dywizja pierwsza: obsługa pojazdów i drabiny mechanicznej. Operator pilnuje, by na linii jednego i siedemdziesięciu pięciu cala było stale sześć do ośmiu barów i nie przekracza dwunastu do czternastu barów bez potrzeby. Gdy prądownice są zamknięte, włącza obieg chłodzenia pompy, żeby nie przegrzać wody. Poza miastem budujemy wahadłowy dowóz wody: cysterna osiemdziesiąt osiem zrzuca wodę do zbiornika przenośnego i wraca do hydrantu. Przed wysunięciem drabiny siedem zawsze rozstawiasz w pełni podpory na podkładach i patrzysz w górę, czy nie ma linii energetycznych. Bezpieczny kąt drabiny to siedemdziesiąt do siedemdziesięciu pięciu stopni i trzy do pięciu szczebli powyżej dachu. Działko z góry włączasz dopiero wtedy, gdy wszyscy strażacy opuszczą wnętrze budynku. Przy cofaniu ciężkim wozem zawsze pomaga druga osoba z tyłu widoczna w lusterku.",
  },
  {
    id: "div-02-sar",
    file: "div-02-sar.mp3",
    category: "division",
    divisionId: "sar-usar",
    badge: "Dywizja 02",
    title: "Search & Rescue (SAR / US&R)",
    shortDesc: "Rescue 1, system dwulinowy, ALL QUIET, znak FEMA X, pomiar gazów na 3 poziomach i uraz wiszenia.",
    durationHint: "~1 min",
    photoId: "div_sar_rubble_search",
    sopChapterId: "ch-701",
    script:
      "Dywizja druga: poszukiwania i ratownictwo techniczne na wozie ratowniczym numer jeden. W pracy na wysokości zawsze budujemy system dwulinowy: jedna lina robocza, druga niezależna asekuracyjna, pod nimi ochrona krawędzi i podwójne sprawdzenie węzłów przez partnera. Na gruzowisku na komendę ciszy wyłączamy wszystkie silniki i przez minutę nasłuchujemy głosów lub stukania spod betonu. Każdy sprawdzony budynek oznaczamy dużym znakiem X: lewa strona kto i kiedy, góra data, prawa zagrożenia jak gaz lub prąd, dół liczba poszkodowanych. W studzienkach i zbiornikach mierzymy gazy na trzech poziomach: u góry, w środku i przy samym dnie, gdzie zbiera się ciężki siarkowodór. Nigdy nie wchodzisz po nieprzytomnego kolegę bez aparatu i liny asekuracyjnej. Osobę wiszącą w uprzęży opuszczasz szybko, bo grozi jej groźny uraz krążenia.",
  },
  {
    id: "div-03-hazmat",
    file: "div-03-hazmat.mp3",
    category: "division",
    divisionId: "hazmat",
    badge: "Dywizja 03",
    title: "HAZMAT Division (Squad 8)",
    shortDesc: "Podejście pod wiatr, NFPA 704, kombinezony Level A/B/C, strefy Hot/Warm/Cold, Decon i limit czasu.",
    durationHint: "~1 min",
    photoId: "div_hazmat_levels_decon",
    sopChapterId: "ch-702",
    script:
      "Dywizja trzecia: ratownictwo chemiczne na wozie osiem. Złota zasada jest prosta: zwykła bojówka nie chroni przed chemią. Zawsze stajesz pod wiatr i wyżej od wycieku, odczytujesz tablice lornetką i sprawdzasz numer w poradniku ratowniczym. Na rombie zagrożeń niebieski oznacza zdrowie, czerwony palność, żółty reaktywność, a białe przekreślone W to bezwzględny zakaz używania wody. Technicy wchodzą do strefy gorącej w parach: kombinezon poziomu A jest w pełni gazoszczelny z aparatem w środku, poziom B chroni przed rozpryskami cieczy żrących, a poziom C ma filtr. Korytarz mycia w strefie ciepłej musi być gotowy zanim ktokolwiek wejdzie w skażenie. Sztab dowodzenia i karetki zawsze stoją w czystej strefie zimnej. Praca w kombinezonie trwa dwadzieścia do trzydziestu minut, po czym obowiązkowo idziesz na odpoczynek i wodę. Pamiętaj też o zabezpieczeniu kratek kanalizacyjnych przed wyciekiem.",
  },
  {
    id: "div-04-ems",
    file: "div-04-ems.mp3",
    category: "division",
    divisionId: "ems-bureau",
    badge: "Dywizja 04",
    title: "EMS Bureau",
    shortDesc: "Podział BLS vs ALS, XABCDE, tlen NRB, udar FAST, stabilizacja SMR, segregacja START i raport MIST.",
    durationHint: "~1 min",
    photoId: "div_ems_als_monitor",
    sopChapterId: "ch-703",
    script:
      "Dywizja czwarta: biuro ratownictwa medycznego. Podstawą naszej pracy jest jasny podział ról: strażak z uprawnieniami podstawowymi tamuje krwotoki, prowadzi resuscytację, podłącza defibrylator, podaje tlen i stabilizuje szyję. Certyfikowany paramedyk dodaje monitorowanie serca, wkłucia dożylne i zaawansowane leki. W ciężkich urazach zawsze najpierw zatrzymujesz masywny krwotok, potem udrażniasz drogi oddechowe i oceniasz oddech. Przy niskiej saturacji dajesz tlen przez maskę z rezerwuarem dziesięć do piętnastu litrów na minutę. Przy podejrzeniu udaru sprawdzasz twarz, ręce i mowę oraz zawsze zapisujesz godzinę wystąpienia objawów. Przy urazie kręgosłupa ograniczasz ruch głowy kołnierzem i przenosisz pacjenta na nosze z zapiętymi pasami. Przekazując pacjenta do szpitala, mówisz krótko: mechanizm urazu, obrażenia, parametry oraz wykonane czynności i zapisujesz raport.",
  },
  {
    id: "div-05-airops",
    file: "div-05-airops.mp3",
    category: "division",
    divisionId: "air-ops",
    badge: "Dywizja 05",
    title: "Air Operations (Guardian)",
    shortDesc: "Wyznaczanie lądowiska LZ, briefing dla pilota, strefa 10-2, pułapka zbocza, wciągarka i zrzuty wody.",
    durationHint: "~1 min",
    photoId: "div_air_ops_lz",
    sopChapterId: "ch-704",
    script:
      "Dywizja piąta: operacje lotnicze ze śmigłowcem Guardian. Nasza maszyna rozpoznaje pożary lasów, zrzuca wodę ze zbiornika, szuka zaginionych i ewakuuje rannych z gór. Aby przygotować bezpieczne lądowisko, wybierasz płaski, twardy teren: minimum trzydzieści na trzydzieści metrów w dzień i czterdzieści pięć na czterdzieści pięć w nocy. Usuwasz wszystkie luźne przedmioty, bo podmuch wirnika zmienia je w pociski. W nocy światła kierujesz nisko w ziemię, nigdy w stronę kabiny pilota. Przez radio podajesz podłoże, wymiar, kierunek wiatru i wszystkie przeszkody, zwłaszcza kable energetyczne. Do śmigłowca podchodzisz wyłącznie z przodu na znak pilota i zawsze z niższej strony zbocza. Nigdy nie idź od tyłu pod wirnik ogonowy. Przy wciągarce najpierw pozwól hakowi dotknąć ziemi, żeby rozładować ładunek statyczny. Przed zrzutem wody zawsze wycofaj wszystkich ludzi ze strefy.",
  },
  {
    id: "div-06-marine",
    file: "div-06-marine.mp3",
    category: "division",
    divisionId: "marine-swiftwater",
    badge: "Dywizja 06",
    title: "Marine / Swiftwater Unit",
    shortDesc: "Zakaz bojówki w wodzie, Reach-Throw-Row-Go, rzutka, zagrożenia nurtu, pozycja obronna i hipotermia.",
    durationHint: "~1 min",
    photoId: "div_marine_swiftwater",
    sopChapterId: "ch-705",
    script:
      "Dywizja szósta: ratownictwo wodne i portowe. Najważniejsza zasada brzmi: absolutnie nigdy nie wchodź do wody w zwykłej bojówce ani ciężkich butach. Mokre ubranie błyskawicznie ściąga człowieka na dno. Przy wodzie zakładasz wyłącznie kamizelkę wypornościową, kask wodny i skafander. Kolejność ratowania zawsze idzie od najbezpieczniejszej: najpierw podaj kij lub pas z brzegu, potem rzuć rzutkę, następnie wsparcie łodzią, a wejście ratownika zostaw jako ostateczność z asekuracją. Rzucając rzutkę, trzymaj wolny koniec liny w dłoni, ale nigdy nie owijaj jej wokół nadgarstka. Rzuć lekko przed poszkodowanego z nurtem i ściągnij go wahadłem do brzegu. W szybkim prądzie nie wstawaj na dnie, bo możesz zakleszczyć stopę. Płyń na plecach z uniesionymi stopami z nurtem, a do brzegu pod kątem czterdziestu pięciu stopni. Pamiętaj, że dedykowane łodzie są w planowanej rozbudowie naszej floty.",
  },
  {
    id: "div-07-fmo",
    file: "div-07-fmo.mp3",
    category: "division",
    divisionId: "fire-marshals",
    badge: "Dywizja 07",
    title: "Fire Marshals Office (FMO)",
    shortDesc: "Origin & Cause, wzór V, sygnały podpalenia, łańcuch dowodowy oraz inspekcje lokali i kuchni klasy K.",
    durationHint: "~1 min",
    photoId: "div_fmo_arson_vpattern",
    sopChapterId: "ch-706",
    script:
      "Dywizja siódma: biuro do spraw dochodzeń popożarowych i prewencji. Śledczy zawsze zaczyna oględziny od zewnątrz, fotografując wszystkie cztery strony budynku. W środku idzie od miejsc najmniej zniszczonych do najbardziej spalonych, aby dotrzeć do źródła ognia. Dolny czubek śladu w kształcie litery V na ścianie zwykle wskazuje punkt startu pożaru. Kilka osobnych ognisk, dziwny zapach paliwa albo wyłamane zamki to czerwone flagi podpalenia. Wtedy przerywasz rozbiórkę, ogradzasz teren taśmą, nie przestawiasz kanistrów bez zdjęć i wzywasz policję, dbając o czysty łańcuch dowodowy. Druga rola to inspekcje lokali i firm. Sprawdzasz drożne i odblokowane wyjścia ewakuacyjne, ważne gaśnice oraz gaśnice klasy K w kuchniach restauracyjnych, gdzie nie wolno używać wody na olej. Pilnujesz też czystych okapów, metra wolnego miejsca przy rozdzielnicy i wolnego dojazdu do hydrantu.",
  },
  {
    id: "div-08-instructors",
    file: "div-08-instructors.mp3",
    category: "division",
    divisionId: "training-instructors",
    badge: "Dywizja 08",
    title: "Training & Instructors Bureau",
    shortDesc: "4 kroki nauczania NFPA 1041, bezpieczeństwo poligonu, obiektywna ocena FTD i bezobwiniająca odprawa AAR.",
    durationHint: "~1 min",
    photoId: "div_instructors_academy",
    sopChapterId: "ch-602",
    script:
      "Dywizja ósma: biuro szkoleń i instruktorów. Instruktor kształtuje nawyki, które później ratują życie w dymie, dlatego zawsze sam świeci przykładem pełnego ubrania ochronnego i spokojnej komunikacji. Każdego manewru uczymy w czterech krokach: najpierw przygotowanie i cel lekcji, potem wyraźny pokaz, następnie ćwiczenie kandydata pod nadzorem i na końcu uczciwa ocena. Na poligonie wyznaczamy osobę od bezpieczeństwa, a każdy uczestnik ma prawo przerwać ćwiczenie hasłem stop, jeśli zobaczy realne zagrożenie. Na arkuszach oceny wpisujemy zaliczony lub do poprawy wyłącznie na podstawie jasnych kryteriów: błąd bezpieczeństwa zawsze wymaga powtórki. Po trudnym ćwiczeniu lub akcji robimy krótką, pięciominutową odprawę bez szukania winnego. Odpowiadamy na cztery pytania: co planowaliśmy, co się stało, co wyszło dobrze i co poprawimy następnym razem.",
  },
];

export const AUDIOBOOKS_BY_DIVISION = Object.fromEntries(
  AUDIOBOOKS_DATA.filter((a) => a.divisionId).map((a) => [a.divisionId, a])
);
