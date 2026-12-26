// 23 mówionych odcinków audiobooków SAFD Station 18 (ElevenLabs - Pawel Pro - Polish)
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
  {
    id: "sop-104-flota",
    file: "sop-104-flota.mp3",
    category: "sop",
    badge: "SOP 104",
    title: "Flota Pojazdów i Kontrola Skrytek",
    shortDesc: "Przeznaczenie dziesięciu pojazdów SAFD oraz obowiązkowa checklista bagażnika i skrytek przed zmianą.",
    durationHint: "~1 min",
    photoId: "veh_fire_engine",
    sopChapterId: "ch-104",
    script:
      "W tym odcinku poznasz flotę San Andreas Fire Department oraz obowiązkowy przegląd skrytek przed zmianą. Podstawowym wozem gaśniczym jest Engine czterdzieści sześć z wodą, pompą, wężami, aparatami powietrznymi i torbą medyczną. Ladder siedem ma drabinę mechaniczną, piłę tarczową, wentylator i zestaw do wyważania drzwi. Tanker osiemdziesiąt osiem dowozi wodę poza miastem wraz z motopompą i zbiornikiem przenośnym. Rescue jeden przewozi sprzęt hydrauliczny, podpory, trójnóg i liny. Squad osiem to wóz chemiczny z kombinezonami, detektorami i zestawem dekontaminacyjnym. Command Post, wóz szefa departamentu i Battalion piętnaście służą do dowodzenia i łączności. Guardian wspiera poszukiwania z powietrza, a ambulanse zabezpieczają medycznie i transportują chorych. Przed każdym wyjazdem sprawdź w skrytkach poziom wody, ciśnienie w butlach, baterie w kamerze i radiu, stan lin, klinów oraz pełny zapas opatrunków i tlenu.",
  },
  {
    id: "sop-202-ics-sluzby",
    file: "sop-202-ics-sluzby.mp3",
    category: "sop",
    badge: "SOP 202",
    title: "System Dowodzenia ICS i Współpraca Służb",
    shortDesc: "Unified Command, trzy strefy na jednym miejscu zdarzenia, Stage Away, Kod 4 i wspólne akcje z policją.",
    durationHint: "~1 min",
    photoId: "command_post",
    sopChapterId: "ch-202",
    script:
      "Na dużych akcjach działa kilka służb naraz, dlatego musimy jasno dzielić teren i odpowiedzialność. Całą scenę dzielimy na trzy kręgi: strefę wewnętrzną zagrożenia prowadzi straż pożarna, korytarz medyczny i punkt zbiórki poszkodowanych prowadzi zespół medyczny, a kordon zewnętrzny, objazdy i ochronę gapiów utrzymuje policja lub straż parkowa. Dowódca naszego batalionu stoi razem z dowódcą policji w wspólnym stanowisku dowodzenia, dzięki czemu decyzje zapadają szybko i bez nieporozumień. Przy agresji, broni palnej lub bójce obowiązuje bezwzględna zasada oczekiwania poza strefą: zatrzymujesz wóz jedną do dwóch przecznic wcześniej, meldujesz do dyspozytorni i wjeżdżasz dopiero po jasnym potwierdzeniu, że miejsce jest bezpieczne. Po zakończeniu akcji oficjalnie przekazujesz teren policji, śledczemu pożarowemu lub właścicielowi i wpisujesz to do raportu.",
  },
  {
    id: "sop-302-budynki",
    file: "sop-302-budynki.mp3",
    category: "sop",
    badge: "SOP 302",
    title: "Pożary Budynków, Przeszukanie i Media",
    shortDesc: "Obejście 360 stopni, Primary i Secondary Search, wyłączenie prądu i gazu, wentylacja oraz 3x Air Horn.",
    durationHint: "~1 min",
    photoId: "structure_fire_flames",
    sopChapterId: "ch-302",
    script:
      "Gdy dojeżdżasz do pożaru budynku, najpierw robisz spokojne obejście wszystkich czterech stron i sprawdzasz dym oraz ludzi w oknach. W środku zawsze pracują minimum dwie osoby w aparatach powietrznych, a dwie kolejne czekają na zewnątrz jako gotowy zespół ratunkowy. Przeszukanie wstępne wykonujesz jedną ręką przy ścianie, sprawdzając podłogę, pod łóżkami i w szafach. Każdy sprawdzony pokój zamykasz i meldujesz przez radio, aby druga rota nie traciła czasu. Nigdy nie wybijaj okien ani nie włączaj wentylatora, dopóki rota w środku nie ma gotowej wody. Przed dogaszaniem wyłącz główny prąd w rozdzielni i zakręć zawór gazu przy liczniku. Trzy długie trąbnięcia klaksonem oznaczają natychmiastową ewakuację wszystkich ze środka. Na końcu wykonujesz dokładne drugie przeszukanie i kontrolujesz ściany kamerą termowizyjną.",
  },
  {
    id: "sop-303-pojazdy-ev",
    file: "sop-303-pojazdy-ev.mp3",
    category: "sop",
    badge: "SOP 303",
    title: "Pożary Pojazdów, Aut EV i Cystern",
    shortDesc: "Natarcie pod kątem 45 stopni, otwieranie zablokowanej maski, chłodzenie baterii EV i zagrożenie BLEVE.",
    durationHint: "~1 min",
    photoId: "car_fire",
    sopChapterId: "ch-303",
    script:
      "Pożar pojazdu wygląda prosto, ale kryje groźne pułapki. Zawsze stawiasz wóz blokujący pod kątem i podchodzisz do płonącego auta pod kątem czterdziestu pięciu stopni, bo rozgrzane siłowniki maski i zderzaków strzelają prosto do przodu lub do tyłu. Najpierw chłodzisz opony i spód pojazdu. Gdy linka maski stopiła się w ogniu, podważasz róg maski lub atrapę narzędziem i podajesz krótkie strzały wody przez szczelinę, zanim uniesiesz pokrywę. W samochodzie elektrycznym lub hybrydowym uszkodzona bateria może sama się nagrzewać i zapalić ponownie po godzinie, dlatego lejesz dużo wody pod podwozie, kontrolujesz temperaturę kamerą i nigdy nie dotykasz pomarańczowych przewodów. Przy ciężarówkach zawsze sprawdzaj dokumenty ładunku i tablice ostrzegawcze, a przy płonącej cysternie trzymaj duży dystans pod wiatr ze względu na ryzyko wybuchu zbiornika.",
  },
  {
    id: "sop-304-lasy",
    file: "sop-304-lasy.mp3",
    category: "sop",
    badge: "SOP 304",
    title: "Pożary Lasów, WUI i System LCES",
    shortDesc: "Wpływ wiatru i stoku w San Andreas, punkt zakotwiczenia, obrona domów WUI oraz dokładny Mop-Up.",
    durationHint: "~1 min",
    photoId: "wildfire_california",
    sopChapterId: "ch-304",
    script:
      "W suchym i górzystym terenie San Andreas pożary traw i lasów rozprzestrzeniają się błyskawicznie, zwłaszcza pod górę i przy silnym wietrze. Zanim wejdziesz na linię, zawsze musisz mieć ustawiony system bezpieczeństwa: obserwatora z dobrym widokiem, sprawdzoną łączność radiową, co najmniej dwie drogi ucieczki oraz strefę bezpieczeństwa bez roślinności. Pracę zaczynasz od bezpiecznego punktu zakotwiczenia, na przykład drogi lub spalonego terenu, żeby ogień nie odciął ci drogi odwrotu. Broniąc zagrożonych domów, najpierw upewnij się, że wóz ma wolny wyjazd, potem usuń suche drewno spod okien i zamknij garaż. Po opanowaniu frontu zawsze wykonaj dokładne dogaszanie: przekopuj i przelewaj wodą tlące się pnie oraz korzenie, bo pojedyncza iskra w wietrze potrafi w minutę wznowić cały pożar.",
  },
  {
    id: "sop-402-als-start",
    file: "sop-402-als-start.mp3",
    category: "sop",
    badge: "SOP 402",
    title: "ALS, Segregacja START i Raport MIST",
    shortDesc: "Granica uprawnień EMT i Paramedic, stany nagłe w terenie, reguła START oraz przekazanie pacjenta MIST.",
    durationHint: "~1 min",
    photoId: "ems_triage_drill",
    sopChapterId: "ch-402",
    script:
      "W tym odcinku przypomnimy podział uprawnień medycznych, segregację masową oraz raport przekazania pacjenta. Strażak z uprawnieniami podstawowymi tamuje krwotoki, układa pacjenta w pozycji bocznej bezpiecznej gdy oddycha, pomaga przy zadławieniu pięcioma uderzeniami między łopatki, chroni przed wychłodzeniem i udarem cieplnym, prowadzi resuscytację i podłącza defibrylator. Wkłucia dożylne, monitorowanie rytmu serca i leki należą wyłącznie do certyfikowanego paramedyka. Przy zdarzeniu z wieloma rannymi odwołujesz chodzących jako zielonych, a resztę oceniasz w pół minuty. Szybki oddech powyżej trzydziestu na minutę, słaby nawrót krwi lub brak kontaktu oznaczają kolor czerwony i pierwszeństwo transportu. Przekazując chorego, mówisz krótko: mechanizm urazu, obrażenia, parametry życiowe oraz wykonane zabiegi i wpisujesz wszystko w raporcie.",
  },
  {
    id: "sop-502-hazmat-erg",
    file: "sop-502-hazmat-erg.mp3",
    category: "sop",
    badge: "SOP 502",
    title: "HazMat, Diament NFPA 704 i Przewodnik ERG",
    shortDesc: "Zasada kciuka, podejście pod wiatr i z góry, cztery kolory stron ERG, dziewięć klas DOT oraz rola Squad 8.",
    durationHint: "~1 min",
    photoId: "hazmat_suits",
    sopChapterId: "ch-502",
    script:
      "Przy wycieku nieznanej substancji najważniejszy jest zdrowy rozsądek i dystans. Pamiętaj o prostej zasadzie kciuka: wyciągnij rękę przed siebie; jeśli kciuk nie zasłania całego wycieku lub chmury, stoisz za blisko i musisz się cofnąć pod wiatr oraz pod górę. Tablice ostrzegawcze na ciężarówkach i romb zagrożeń na magazynach zawsze odczytujesz lornetką. W poradniku ratowniczym żółte strony szukają po czterocyfrowym numerze, niebieskie po nazwie substancji, pomarańczowe dają gotowy dystans izolacji i sposób gaszenia, a zielone pokazują strefę ochronną dla toksycznych gazów. Na rombie niebieski oznacza zdrowie, czerwony palność, żółty reaktywność, a białe przekreślone W zakazuje lania wody. Pierwszy wóz zabezpiecza kordon z policją i nigdy nie wchodzi do strefy gorącej, oddając ją specjalistom z wozu Squad osiem.",
  },
  {
    id: "sop-503-specjalne",
    file: "sop-503-specjalne.mp3",
    category: "sop",
    badge: "SOP 503",
    title: "Ratownictwo Specjalistyczne dla Pierwszego Wozu",
    shortDesc: "Jak bezpiecznie działać przed przyjazdem specjalistów przy linach, wodzie, górach, studzience i zawaleniu.",
    durationHint: "~1 min",
    photoId: "rope_rescue",
    sopChapterId: "ch-503",
    script:
      "Zanim na miejsce dotrą zespoły specjalistyczne, najważniejsze minuty należą do pierwszego wozu na miejscu. Pamiętaj, że podręcznik nie zastępuje specjalistycznego kursu, dlatego zwykły zastęp wykonuje wyłącznie bezpieczne zabezpieczenie. Przy osobie na wysokości zabezpiecz teren pod krawędzią, rozmawiaj z nią i poczekaj na zespół linowy z Rescue jeden. Przy wypadku w rzece nie wchodź do nurtu w ciężkiej bojówce, bo błyskawicznie wciągnie cię pod wodę: działaj z brzegu w kamizelce wypornościowej i ustaw obserwatora w dół prądu. Przy studzience lub zbiorniku nigdy nie schodź bez pomiaru gazów i aparatu powietrznego, nawet żeby wyciągnąć kolegę. Przy zawalonym budynku ewakuuj osoby z zewnątrz, wyznacz strefę zawalenia i wyłącz silniki do nasłuchu zasypanych na komendę ciszy.",
  },
  {
    id: "sop-601-wezwania",
    file: "sop-601-wezwania.mp3",
    category: "sop",
    badge: "SOP 601",
    title: "Sytuacyjne Wezwania Alarmowe - Podsumowanie",
    shortDesc: "Jak błyskawicznie dobrać strój, wóz, priorytety i pierwszy meldunek radiowy przy najczęstszych zgłoszeniach.",
    durationHint: "~1 min",
    photoId: "alarm_turnout",
    sopChapterId: "ch-601",
    script:
      "Każde wezwanie alarmowe zaczyna się od tych samych czterech pytań w głowie strażaka: co się dzieje, jaki strój zabieram, kto jeszcze jest potrzebny i jak ustawiam wóz. Na pożar domu lub garażu bierzesz pełną bojówkę z aparatem powietrznym, stajesz przy hydrancie i robisz szybkie obejście budynku. Na wypadek drogowy ubierasz bojówkę bez aparatu oraz kamizelkę odblaskową, blokujesz pas pod kątem, stabilizujesz auto i odłączasz najpierw czarny minus. Na duszność lub utratę przytomności wystarcza mundur stacyjny, rękawiczki i torba medyczna, ale jeśli zgłoszenie wspomina o broni lub agresji, zawsze zatrzymujesz się poza strefą i czekasz na sygnał policji. Na zapach gazu lub alarm czadu nie dzwonisz dzwonkiem i wchodzisz z detektorem oraz aparatem powietrznym. Krótkie, spokojne działanie i dobry meldunek radiowy rozwiązują połowę problemu jeszcze przed podłączeniem sprzętu.",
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

export const AUDIOBOOKS_BY_ID = Object.fromEntries(
  AUDIOBOOKS_DATA.map((a) => [a.id, a])
);

export const AUDIOBOOKS_BY_CHAPTER = {
  "ch-101": "sop-100",
  "ch-102": "sop-100",
  "ch-103": "sop-100",
  "ch-104": "sop-104-flota",
  "ch-201": "sop-200",
  "ch-202": "sop-202-ics-sluzby",
  "ch-301": "sop-300",
  "ch-302": "sop-302-budynki",
  "ch-303": "sop-303-pojazdy-ev",
  "ch-304": "sop-304-lasy",
  "ch-401": "sop-400",
  "ch-402": "sop-402-als-start",
  "ch-501": "sop-500",
  "ch-502": "sop-502-hazmat-erg",
  "ch-503": "sop-503-specjalne",
  "ch-601": "sop-601-wezwania",
  "ch-602": "sop-600",
  "ch-701": "div-02-sar",
  "ch-702": "div-03-hazmat",
  "ch-703": "div-04-ems",
  "ch-704": "div-05-airops",
  "ch-705": "div-06-marine",
  "ch-706": "div-07-fmo",
};

export function getAudiobookById(id) {
  return AUDIOBOOKS_BY_ID[id] || null;
}

export function getAudiobookForChapter(chapterId) {
  const epId = AUDIOBOOKS_BY_CHAPTER[chapterId];
  return epId ? AUDIOBOOKS_BY_ID[epId] || null : null;
}
