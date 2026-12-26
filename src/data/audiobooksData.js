// 23 długich, bardzo treściwych odcinków audiobooków SAFD Station 18 (ElevenLabs - Pawel Pro - Polish)
// Naturalny język mówiony, liczby słownie, 100% IC, zero długich myślników

export const AUDIOBOOKS_DATA = [
  // ===================== 15 ODCINKÓW OGÓLNEGO SOP =====================
  {
    id: "sop-100",
    file: "sop-100.mp3",
    category: "sop",
    badge: "SOP 100",
    title: "Organizacja SAFD, Mundury i Aparat SCBA",
    shortDesc: "Struktura Station 18 i Stacji 69, Chain of Command, dobór stroju, Stage Away oraz praktyczna praca w aparacie SCBA i PASS.",
    durationHint: "~2 min",
    photoId: "fire_station",
    sopChapterId: "ch-101",
    script:
      "Witaj w rozbudowanym podręczniku audio San Andreas Fire Department. W tym odcinku poznasz fundamenty służby w jednostce, która operuje ze stacji osiemnaście oraz stacji sześćdziesiąt dziewięć. Zawsze trzymaj się łańcucha dowodzenia: strażak na okresie próbnym i pełny strażak zgłaszają sprawy najpierw do porucznika lub kapitana, a kapitan do szefa batalionu. Pomijanie przełożonego i pisanie od razu do szefa departamentu jest dopuszczalne wyłącznie przy nadużyciu lub w nagłym zagrożeniu życia. Na początku zmiany sprawdzasz przydział do wozu, ciśnienie w butli powietrznej na poziomie co najmniej dziewięćdziesięciu procent, sprawność alarmu bezruchu, naładowane radio i latarkę oraz podstawowe wyposażenie w skrytkach. Do uroczystości służy mundur galowy klasy A. Na zwykły dyżur w remizie i wyjazdy medyczne zakładasz wygodny mundur stacyjny klasy B lub C. Na wypadek drogowy bez dymu ubierasz bojówkę bez aparatu, natomiast do każdego ognia, zadymienia i nieznanego gazu wyłącznie pełną bojówkę z aparatem oddechowym. Pamiętaj też o zasadzie wyczekiwania poza strefą zagrożenia: jeśli zgłoszenie dotyczy strzałów, noża lub bójki, stajesz jedną lub dwie przecznice dalej i wjeżdżasz dopiero po jasnym potwierdzeniu zabezpieczenia miejsca przez policję. W ciężkim wysiłku butla wystarcza realnie na dwadzieścia do trzydziestu minut, a gdy włączy się alarm rezerwy przy jednej trzeciej ciśnienia, wychodzisz natychmiast bez kończenia zadania. Po akcji spłukujesz sadzę i zawsze wpisujesz raport ze zdjęciami w zakładce raportów.",
  },
  {
    id: "sop-104-flota",
    file: "sop-104-flota.mp3",
    category: "sop",
    badge: "SOP 104",
    title: "Flota Pojazdów i Kontrola Skrytek",
    shortDesc: "Przeznaczenie dziesięciu pojazdów SAFD, konkretne wyposażenie w skrytkach oraz obowiązkowa checklista przed zmianą.",
    durationHint: "~2 min",
    photoId: "veh_fire_engine",
    sopChapterId: "ch-104",
    script:
      "W tym odcinku dokładnie omówimy dziesięć pojazdów naszej floty i to, co musisz sprawdzić w ich skrytkach przed każdym wyjazdem. Podstawowym wozem gaśniczym jest Engine czterdzieści sześć z własnym zbiornikiem wody, pompą, wężami o średnicy jeden i siedemdziesiąt pięć, dwa i pół oraz pięć cali, prądownicami, rozdzielaczem, aparatami powietrznymi, zestawem do wyważania drzwi, kamerą termowizyjną, detektorem gazów i torbą medyczną z defibrylatorem. Przed wyjazdem sprawdzasz poziom wody, manometry, ciśnienie butli i baterie urządzeń. Ladder siedem to wóz z drabiną mechaniczną, podporami, piłą tarczową, wentylatorem oddymiającym, zestawem siłowym i linami asekuracyjnymi - tu zawsze kontrolujesz podpory, podkłady oraz paliwo w pile i wentylatorze. Tanker osiemdziesiąt osiem dowozi duże ilości wody poza miastem, wożąc zbiornik przenośny, motopompę spalinową oraz narzędzia leśne. Rescue jeden to ciężki wóz ratownictwa technicznego z rozpierakiem i nożycami hydraulicznymi, podporami stabilizacyjnymi, klinami, trójnogiem i linami, gdzie zawsze sprawdzasz brak wycieków w hydraulice i stan każdej liny. Squad osiem odpowiada za ratownictwo chemiczne i wozi kombinezony poziomu A i B, poradnik ratowniczy, lornetkę, taśmy strefowe i prysznic dekontaminacyjny. Command Post, wóz szefa departamentu i Battalion piętnaście wożą tablice dowodzenia, kamizelki funkcyjne, lornetki i dodatkowe radia. Śmigłowiec Guardian wspiera poszukiwania i rozpoznanie z powietrza, a ambulanse zabezpieczają medycznie chorych z noszami, tlenem i sprzętem zaawansowanym wyłącznie dla paramedyków.",
  },
  {
    id: "sop-200",
    file: "sop-200.mp3",
    category: "sop",
    badge: "SOP 200",
    title: "Łączność Radiowa, Kody 1-7 i Dowodzenie ICS",
    shortDesc: "Zasada Clear Speech, kody statusu 1-4 oraz 6 i 7, Size-Up 360, raport CAN oraz alarm ratunkowy MAYDAY LUNAR.",
    durationHint: "~2 min",
    photoId: "fire_dispatch",
    sopChapterId: "ch-201",
    script:
      "Łączność radiowa decyduje o porządku i bezpieczeństwie na każdej akcji. W naszym departamencie mówimy w czystej, zrozumiałej mowie bez przestarzałych kodów dziesiętnych. Do szybkiego określenia statusu służą wyłącznie kody od jeden do cztery oraz sześć i siedem. Kod jeden oznacza spokojny dojazd przepisowo bez sygnałów. Kod dwa to pilny przejazd bez syreny. Kod trzy oznacza alarmowy wyjazd na światłach i syrenie przy pożarze, wypadku lub zagrożeniu życia. Kod cztery meldujesz, gdy sytuacja jest w pełni opanowana i nie potrzeba dodatkowych wozów. Kod sześć oznacza pracę na miejscu, a kod siedem krótką przerwę na posiłek. Każda transmisja składa się z trzech części: kogo wołasz, kto mówi oraz krótka treść. Zawsze czekaj chwilę po wciśnięciu przycisku nadawania, żeby nie obciąć pierwszego słowa. Pierwszy wóz po dojeździe obchodzi miejsce ze wszystkich czterech stron i nadaje zwięzły meldunek początkowy: co płonie, jak wygląda dym, czy są zagrożeni ludzie, jakie ma potrzeby i kto przejmuje dowodzenie. Podczas pracy w środku dowódca sektora używa krótkiego raportu o warunkach, aktualnych działaniach oraz potrzebach. W chwili bezpośredniego zagrożenia życia strażaka na kanale pada trzy razy słowo mayday i schemat lokalizacji, jednostki, nazwiska, zapasu powietrza oraz potrzebnej pomocy. Wtedy wszyscy inni na kanale natychmiast milkną, wchodzi czekająca na zewnątrz rota ratunkowa, a dowódca zarządza pełne sprawdzenie stanu osobowego.",
  },
  {
    id: "sop-202-ics-sluzby",
    file: "sop-202-ics-sluzby.mp3",
    category: "sop",
    badge: "SOP 202",
    title: "System Dowodzenia ICS i Współpraca Służb",
    shortDesc: "Jednoosobowe dowodzenie, przekazanie IC, strefy bezpieczeństwa oraz dokładna współpraca z LSPD, LSSD, SAHP, SASPR i EMT.",
    durationHint: "~2 min",
    photoId: "command_post",
    sopChapterId: "ch-202",
    script:
      "Na każdej interwencji może być tylko jeden dowódca, aż wyższy stopniem oficjalnie przejmie dowodzenie przez radio po odebraniu krótkiego meldunku o sytuacji, liniach wody i ludziach w środku. Pamiętaj też o bezpiecznej rozpiętości kierowania: jeden człowiek ogarnia od trzech do siedmiu zespołów, a przy większej akcji dzieli teren na odcinki lub wyznacza osobnego oficera bezpieczeństwa. Wozy dojeżdżające w drugiej fali czekają na wyznaczonym parkingu pomocniczym, żeby nie zakorkować podjazdu pod sam budynek i zostawić wolny przejazd karetkom. Gdy na miejscu działa wiele służb jednocześnie, tworzymy wspólne dowodzenie i dzielimy przestrzeń na trzy jasne strefy. Wewnętrzną strefę zagrożenia prowadzi wyłącznie straż pożarna: gasimy ogień, tniemy blachę, stabilizujemy wraki i zabezpieczamy wycieki chemiczne. Korytarz medyczny i punkt zbiórki rannych prowadzi zespół medyczny z wolną drogą wyjazdu do szpitala. Zewnętrzny kordon, blokadę ulic i autostrady oraz odsunięcie gapiów prowadzą policja miejska, biuro szeryfa, patrol autostradowy lub strażnicy parków stanowych w górach i lasach. Przy podejrzeniu podpalenia nasi śledczy współpracują ramię w ramię z detektywami policji, pilnując łańcucha dowodowego. Przy zgłoszeniach przemocy i broni palnej załoga straży zawsze zatrzymuje się poza zasięgiem wzroku i wchodzi dopiero po wyraźnym kodzie cztery od policji. Po zakończeniu akcji przekazujesz obiekt i odnotowujesz nazwisko w raporcie.",
  },
  {
    id: "sop-300",
    file: "sop-300.mp3",
    category: "sop",
    badge: "SOP 301",
    title: "Podstawy Pożarnictwa, Zachowanie w Ogniu i Woda",
    shortDesc: "Czytanie dymu, 6 nawyków strażaka na pożarze, średnice węży USA, ciśnienie w barach, hydrantu i Flashover vs Backdraft.",
    durationHint: "~2 min",
    photoId: "fire_hose",
    sopChapterId: "ch-301",
    script:
      "Ten odcinek uczy fizyki ognia, pracy z wodą oraz żelaznych nawyków zachowania na każdym pożarze. Pamiętaj o prostym podziale amerykańskich węży: jeden cal służy do lasów, jeden i siedemdziesiąt pięć cala to podstawowa linia natarcia do mieszkań i samochodów, dwa i pół cala do dużych hal, a pięć cali zasila pompę z hydrantu. Bezpieczne ciśnienie robocze dla linii natarcia to siedem do dziesięciu barów, a przekroczenie piętnastu czy szesnastu barów grozi rozerwaniem węża i awarią uszczelnień pompy. Zawory otwieraj i zamykaj powoli, by nie wywołać uderzenia wodnego. Przed wejściem do budynku przez pięć sekund czytaj dym: czarny, szybki i gęsty dym ostrzega przed nagłym zapłonem całego pomieszczenia, a żółtobrązowy pulsujący ze szczelin przed wybuchem po gwałtownym otwarciu drzwi. W każdym pożarze trzymasz się sześciu żelaznych zasad. Po pierwsze zawsze idziesz z partnerem. Po drugie trzymasz się nisko przy podłodze, bo tam jest chłodniej i widać dalej. Po trzecie przed otwarciem zamkniętych drzwi sprawdzasz temperaturę rękawicą lub kamerą, stajesz z boku za ścianą i uchylasz je ostrożnie z gotową wodą. Po czwarte zamykasz drzwi za sobą, ograniczając dopływ tlenu. Po piąte w dymie wracasz po własnym wężu do wyjścia. Po szóste stale pilnujesz zapasu powietrza i na pierwszy dźwięk alarmu rezerwy natychmiast wycofujesz się z partnerem.",
  },
  {
    id: "sop-302-budynki",
    file: "sop-302-budynki.mp3",
    category: "sop",
    badge: "SOP 302",
    title: "Pożary Budynków, Przeszukanie, Media i Zawalenie",
    shortDesc: "Obejście 360, 2-In/2-Out, Primary i Secondary Search, wyłączenie prądu i gazu, oznaki zawalenia konstrukcji oraz Rehab.",
    durationHint: "~2 min",
    photoId: "structure_fire_flames",
    sopChapterId: "ch-302",
    script:
      "Pożar budynku wymaga zgranej pracy załogi wozu gaśniczego i drabiny. Pierwsza para na miejscu robi obejście wszystkich czterech stron oznaczonych literami A, B, C i D zgodnie z ruchem wskazówek zegara, szukając ludzi w oknach i oceniając dach. W środku zawsze wchodzą co najmniej dwie osoby w pełnych aparatach oddechowych, podczas gdy dwie kolejne czekają na zewnątrz z linią i zapasowym sprzętem jako gotowa ekipa ratunkowa. Nigdy nie wybijasz okien ani nie włączasz wentylatora, dopóki rota w środku nie ma pełnego ciśnienia wody w wężu. Przeszukanie wstępne prowadzisz szybko z jedną ręką przy ścianie i kamerą termowizyjną, sprawdzając dokładnie pod łóżkami, w szafach i łazienkach. Po wyjściu z pokoju zamykasz drzwi i meldujesz czysty sektor dowódcy. Przed intensywnym dogaszaniem wyłączasz główny wyłącznik prądu w rozdzielni oraz zakręcasz główny zawór gazu przy liczniku. Stale nasłuchuj oznak zawalenia budynku: trzasków belek, uginającej się miękkiej podłogi, pękających ścian lub wody lejącej się nagle z sufitu. Wtedy bez zwłoki zarządzasz odwrót, a trzy długie trąbnięcia klaksonem oznaczają natychmiastową ewakuację wszystkich ze środka i meldunek obecności. Po wycofaniu lub zgaszeniu robimy dokładne drugie przeszukanie, sprawdzamy ściany kamerą termowizyjną, myjemy bojówkę z sadzy i kierujemy zmęczoną rotę do strefy odpoczynku i nawodnienia.",
  },
  {
    id: "sop-303-pojazdy-ev",
    file: "sop-303-pojazdy-ev.mp3",
    category: "sop",
    badge: "SOP 303",
    title: "Pożary Pojazdów, Aut EV, LPG i Cystern",
    shortDesc: "Ustawienie wozu pod wiatr i z góry, kliny pod koła, natarcie 45 stopni, zablokowana maska, Thermal Runaway EV oraz zawór PRD.",
    durationHint: "~2 min",
    photoId: "car_fire",
    sopChapterId: "ch-303",
    script:
      "Pożar pojazdu wydaje się szybki, ale skrywa wiele groźnych pułapek. Gdy dojeżdżasz na miejsce, zatrzymaj wóz gaśniczy piętnaście do trzydziestu metrów wcześniej, zawsze pod wiatr i wyżej na spadku drogi, żeby dym i płonące paliwo nie spłynęły pod opony naszej jednostki. Zablokuj pas ruchu pod kątem dwudziestu do trzydziestu stopni i skręć koła na zewnątrz od ratowników. Zanim zaczniesz lać wodę, w dziesięć sekund sprawdź pięć rzeczy: czy ktoś jest w środku, jaki to napęd, czy wycieka paliwo, czy ciężarówka ma tablice niebezpieczne oraz czy nad dymem wiszą przewody. Jak najszybciej podłóż kliny pod koła płonącego auta, bo po przepaleniu hamulca pojazd potrafi stoczyć się na załogę. Dym z plastików i tapicerki jest silnie trujący, więc pracujesz wyłącznie w pełnej bojówce i masce oddechowej. Do pojazdu podchodzisz z rogu pod kątem czterdziestu pięciu stopni, bo rozgrzane siłowniki maski i zderzaków strzelają jak pociski prosto do przodu i do tyłu. Najpierw chłodzisz opony i spód auta. Gdy linka maski stopiła się w ogniu, podważasz róg maski narzędziem i podajesz krótkie strzały wody w szczelinę zanim podniesiesz pokrywę. W samochodzie elektrycznym lub hybrydowym uszkodzona bateria może ponownie zapalić się po kilkudziesięciu minutach, więc lejesz dużo wody z hydrantu lub cysterny pod podwozie, obserwujesz kamerą termowizyjną i nie dotykasz pomarańczowych kabli. W aucie gazowym chłodzisz zbiornik i nigdy nie gasisz płomienia z zaworu bezpieczeństwa bez odcięcia gazu.",
  },
  {
    id: "sop-304-lasy",
    file: "sop-304-lasy.mp3",
    category: "sop",
    badge: "SOP 304",
    title: "Pożary Lasów, WUI, Atak Direct/Indirect i LCES",
    shortDesc: "Zasady poruszania w terenie San Andreas, LCES, Anchor Point, ochrona domów WUI, zagrożenia ze stoku oraz Mop-Up.",
    durationHint: "~2 min",
    photoId: "wildfire_california",
    sopChapterId: "ch-304",
    script:
      "Pożary lasów i zarośli w górzystym terenie San Andreas zmieniają kierunek w kilka sekund, szczególnie przy silnym wietrze oraz na stromych stokach, gdzie ogień biegnie pod górę w efekcie kominowym. Zanim załoga wejdzie z linią leśną jednego cala albo z narzędziami do kopania pasa mineralnego, dowódca musi mieć ustawione cztery elementy bezpieczeństwa: obserwatora stojącego wyżej z dobrym widokiem, pewną łączność radiową między ziemią i śmigłowcem, co najmniej dwie znane drogi odwrotu oraz dużą, wypaloną lub niepalną strefę bezpieczeństwa. Każdą linię gaśniczą zaczynasz od pewnego punktu zakotwiczenia, na przykład asfaltowej drogi lub spalonej ziemi, żeby ogień nie zaszedł cię od pleców. Przy płomieniach poniżej około metra dwudziestu i słabym wietrze stosujemy atak bezpośredni w samą krawędź ognia. Gdy płomienie strzelają wysoko albo wchodzą w korony drzew, wycofujemy ludzi na bezpieczną drogę i budujemy szerszą barierę atakiem pośrednim. Pamiętaj o bezpieczeństwie osobistym: pilnuj nadpalonych drzew mogących runąć bez dźwięku, uważaj na kamienie i kłody staczające się ze zbocza oraz regularnie pij wodę przeciw udarowi cieplnemu. Broniąc domów na granicy lasu, zawsze zostaw wozowi wolny wyjazd, odsuń drewno spod okien i wycofaj ludzi ze strefy zrzutu przed przelotem śmigłowca Guardian. Na koniec wykonaj dokładne przelewanie i przekopywanie popiołu przy krawędzi pogorzeliska.",
  },
  {
    id: "sop-400",
    file: "sop-400.mp3",
    category: "sop",
    badge: "SOP 401",
    title: "Ratownictwo Medyczne BLS: 3S, XABCDE, RKO i Stany Nagłe",
    shortDesc: "Krwotoki ze stazą, RKO 100-120/min, wywiad SAMPLE/OPQRST, pozycja boczna, zadławienie, hipotermia oraz udar cieplny.",
    durationHint: "~2 min",
    photoId: "cpr_aed_training",
    sopChapterId: "ch-401",
    script:
      "Ten odcinek omawia pełne postępowanie pierwszej pomocy medycznej na poziomie strażaka. Zawsze zaczynasz od oceny otoczenia pod kątem ruchu, gazu, prądu lub agresji, zakładasz rękawiczki jednorazowe i meldujesz sytuację przez radio. Jeśli pacjent ma masywny krwotok tętniczy, natychmiast tamujesz krew mocnym uciskiem, a na kończynie zakładasz stazę taktyczną pięć do siedmiu centymetrów nad raną i bezwzględnie zapisujesz dokładną godzinę. Następnie sprawdzasz reakcję, udrażniasz drogi oddechowe i przez maksymalnie dziesięć sekund oceniasz oddech. Brak prawidłowego oddechu lub pojedyncze charczenie oznaczają natychmiastowe uciski klatki piersiowej w tempie sto do sto dwudziestu na minutę na głębokość pięciu do sześciu centymetrów oraz jak najszybsze naklejenie elektrod defibrylatora. Zmieniaj ratownika uciskającego co dwie minuty, nie przekraczając dziesięciu sekund przerwy. Jeśli nieprzytomny pacjent oddycha samodzielnie i nie ma podejrzenia urazu kręgosłupa, ułóż go w pozycji bocznej bezpiecznej. Przy zadławieniu przytomnej osoby wykonaj pięć energicznych uderzeń między łopatki naprzemiennie z pięcioma uciśnięciami nadbrzusza. Zimą i po akcji wodnej delikatnie zdejmij mokre ubranie i okryj pacjenta przed wychłodzeniem, a w upale przenieś go w cień i chłodź kark, pachy oraz pachwiny przeciw udarowi cieplnemu. U przytomnego zbierz wywiad o objawach, alergiach, lekach, chorobach, posiłku oraz okolicznościach zdarzenia.",
  },
  {
    id: "sop-402-als-start",
    file: "sop-402-als-start.mp3",
    category: "sop",
    badge: "SOP 402",
    title: "ALS, Segregacja Masowa START i Raport MIST",
    shortDesc: "Granice uprawnień EMT i Paramedic, szybka segregacja 30-2-Can Do oraz profesjonalne przekazanie pacjenta w szpitalu.",
    durationHint: "~2 min",
    photoId: "ems_triage_drill",
    sopChapterId: "ch-402",
    script:
      "W dużych akcjach medycznych kluczowe są dwie rzeczy: przestrzeganie granicy uprawnień oraz błyskawiczna segregacja wielu poszkodowanych. Strażak z uprawnieniami podstawowymi zabezpiecza krwotoki, drożność dróg oddechowych rurką lub odsysaniem, tlen przez maskę, worek samorozprężalny, stabilizację szyi oraz defibrylator półautomatyczny. Natomiast zapis EKG z dwunastu odprowadzeń, zakładanie wkłuć dożylnych i doszpikowych, podawanie zaawansowanych leków kardiologicznych oraz intubacja należą wyłącznie do certyfikowanego paramedyka i paramedyka dowodzącego. Gdy mamy autobus lub karambol z wieloma rannymi naraz, nie leczysz pierwszego pacjenta przez dziesięć minut. Najpierw głośno odwołujesz wszystkich chodzących w bezpieczne miejsce jako grupę zieloną. Następnie każdego leżącego oceniasz w trzydzieści sekund według reguły trzydzieści oddechów na minutę, dwie sekundy nawrotu włośniczkowego oraz spełniania prostych poleceń. Jeśli oddech przekracza trzydzieści, brak tętna na nadgarstku lub pacjent nie spełnia poleceń, oznaczasz go kolorem czerwonym do natychmiastowego wywozu. Osoba z prawidłowymi parametrami, która nie chodzi, otrzymuje kolor żółty. Brak oddechu mimo ręcznego udrożnienia oznacza kolor czarny. Przekazując pacjenta paramedykom lub w szpitalu, podajesz krótki meldunek o mechanizmie urazu, wykrytych obrażeniach, parametrach życiowych oraz zastosowanej terapii i uzupełniasz dokumentację w systemie raportów.",
  },
  {
    id: "sop-500",
    file: "sop-500.mp3",
    category: "sop",
    badge: "SOP 501",
    title: "Wypadki Drogowe, Szyby, Poduszki 5-10-20 i Cięcie",
    shortDesc: "Blocking, stabilizacja, odłączanie minusa, słupki A-B-C-D, zasada Peel & Peek, hartowane vs laminowane szyby oraz kable EV.",
    durationHint: "~2 min",
    photoId: "traffic_accident_extrication",
    sopChapterId: "ch-501",
    script:
      "Na wypadku drogowym liczy się spokój i właściwa kolejność, ponieważ jeden błąd nożycami lub brak stabilizacji potrafi pogłębić uraz pacjenta. Pierwszy wóz zatrzymuje się pod kątem dwudziestu do trzydziestu stopni przed miejscem akcji ze skręconymi kołami na zewnątrz, a załoga zakłada kamizelki odblaskowe. Zanim wejdziesz do kabiny, zawsze najpierw podkładasz kliny i podpory stabilizacyjne, żeby unieruchomić kołyszący się wrak albo auto leżące na boku. Potem sprawdzasz wszystkie klamki, bo często jedne drzwi otwierają się bez sprzętu. Kolejny krok to odcięcie prądu: szukasz akumulatora dwunastowoltowego pod maską, w bagażniku lub pod fotelem i zawsze najpierw odpinasz czarny minus, żeby klucz nie zrobił zwarcia na blasze, a dopiero potem plus. Przed wybiciem hartowanej szyby bocznej zaklej ją lub osłoń pacjenta kocem i uderz punktakiem w dolny narożnik. Pamiętaj, że przednia szyba laminowana jest wklejona i trzyma sztywność dachu, więc nie bije się jej młotkiem, tylko ostrożnie nacina piłą podczas zdejmowania dachu. Zanim przetniesz słupki A, B, C lub D, zawsze ściągasz plastikowe osłony i zaglądasz, czy nie leży tam nabój kurtyny powietrznej. Przy nieodpalonych poduszkach pamiętaj o bezpiecznym dystansie pięć cali od poduszki bocznej, dziesięć od kierownicy i dwadzieścia cali od poduszki pasażera. Nigdy nie tnij pomarańczowych przewodów wysokiego napięcia w autach elektrycznych.",
  },
  {
    id: "sop-502-hazmat-erg",
    file: "sop-502-hazmat-erg.mp3",
    category: "sop",
    badge: "SOP 502",
    title: "HAZMAT, Diament NFPA 704, Klasy DOT i ERG",
    shortDesc: "Zasada kciuka, podejście pod wiatr i z góry, cztery kolory stron przewodnika ERG, dziewięć klas oraz granice dla pierwszego wozu.",
    durationHint: "~2 min",
    photoId: "hazmat_suits",
    sopChapterId: "ch-502",
    script:
      "Zdarzenia z materiałami niebezpiecznymi wymagają dyscypliny od pierwszej sekundy, bo opary zabijają po cichu. Zawsze zatrzymujesz wóz pod wiatr i wyżej od plamy czy chmury. Używaj prostej zasady kciuka: wyciągnij rękę przed siebie i spójrz jednym okiem; jeśli twój kciuk nie zasłania całego wycieku lub cysterny, stoisz zdecydowanie za blisko i musisz natychmiast odjechać dalej. Tablice ostrzegawcze na ciężarówkach oraz romb zagrożeń na ścianach magazynów odczytujesz lornetką z bezpiecznego dystansu. Na rombie kolor niebieski oznacza zagrożenie dla zdrowia, czerwony palność, żółty niestabilność lub wybuchowość w skali od zera do czterech, natomiast przekreślona litera W na białym polu zabrania użycia wody. Po odczytaniu czterocyfrowego numeru z tablicy otwierasz poradnik ratowniczy: żółte strony wskazują po numerze, niebieskie po nazwie substancji, pomarańczowe dają gotową instrukcję dystansu izolacji, gaszenia i pierwszej pomocy, a zielone pokazują oddzielną strefę ewakuacji dla toksycznych gazów w dzień i w nocy. Z pamięcią dziewięciu klas rozpoznasz od razu materiały wybuchowe, gazy, ciecze palne, utleniacze, trucizny, promieniowanie oraz kwasy żrące. Zwykły wóz gaśniczy nigdy nie wchodzi do strefy gorącej w zwykłej bojówce: zatrzymuje wyciek przed kratką z bezpiecznej strony, zamyka drogę z policją i przekazuje teren specjalistom z wozu Squad osiem.",
  },
  {
    id: "sop-503-specjalne",
    file: "sop-503-specjalne.mp3",
    category: "sop",
    badge: "SOP 503",
    title: "Ratownictwo Specjalistyczne dla Pierwszego Wozu",
    shortDesc: "Pięć dziedzin technicznych dla załogi Engine 46: winda i LOTO, wysokości, rzeka, studzienka oraz gruzowisko przed Rescue 1.",
    durationHint: "~2 min",
    photoId: "rope_rescue",
    sopChapterId: "ch-503",
    script:
      "Zanim na miejsce zdarzenia dojedzie wóz Rescue jeden lub śmigłowiec, kluczowe pierwsze minuty należą do zwykłej załogi wozu gaśniczego. Pamiętaj najważniejszą zasadę: ten podręcznik nie zastępuje certyfikowanego kursu, dlatego wykonujesz wyłącznie bezpieczne działania wstępne bez zbędnego ryzyka. Gdy ludzie utkną w windzie, utrzymuj z nimi spokojny kontakt głosowy przez drzwi, sprawdź czy kabina stoi równo czy grozi upadek do szybu i obowiązkowo wyłącz oraz zablokuj główne zasilanie w maszynowni przed próbą awaryjnego otwarcia. Przy osobie stojącej na wysokości zabezpiecz teren na dole pod krawędzią, rozmawiaj z nią spokojnie, usuń gapie i poczekaj na zespół linowy. Nad rzeką albo kanałem burzowym bezwzględnie zabrania się wchodzenia do wody w ciężkiej bojówce i butach, bo mokre ubranie błyskawicznie ciągnie w dół: działasz z brzegu w kamizelce wypornościowej za pomocą rzutki i obserwatora ustawionego w dół nurtu. Przy studzience, silosie lub piwnicy technicznej nigdy nie schodzisz do środka bez uprzedniego pomiaru gazów na trzech poziomach i założonego aparatu powietrznego, nawet żeby natychmiast wyciągnąć nieprzytomnego kolegę, bo inaczej staną się dwie ofiary. Na zawalonym budynku ewakuujesz osoby z zewnątrz, wyznaczasz strefę zawalenia i na sygnał zarządzasz pełną ciszę z wyłączeniem silników do nasłuchu zasypanych pod betonem.",
  },
  {
    id: "sop-601-wezwania",
    file: "sop-601-wezwania.mp3",
    category: "sop",
    badge: "SOP 601",
    title: "Sytuacyjne Wezwania Alarmowe i Priorytety",
    shortDesc: "Szybkie decyzje przy szesnastu najczęstszych alarmach: pożary, wypadki, czad i gaz, duszność, zatrzymanie krążenia i winda.",
    durationHint: "~2 min",
    photoId: "alarm_turnout",
    sopChapterId: "ch-601",
    script:
      "W tym odcinku powtórzymy błyskawiczne podejmowanie decyzji na najczęstszych wezwaniach alarmowych w Station osiemnaście. Zawsze zaczynasz w głowie od czterech kroków: jaki strój zakładam, jaki wóz zabieram, kto musi pomóc i jak bezpiecznie parkuję. Na pożar mieszkania, domu lub garażu bierzesz pełną bojówkę z aparatem powietrznym, stajesz tak by nie blokować hydrantu, robisz obejście i pamiętasz o zasadzie dwóch w środku i dwóch gotowych na zewnątrz. Na wypadek drogowy ubierasz bojówkę bez aparatu oraz kamizelkę odblaskową, blokujesz pas pod kątem, stabilizujesz wrak i odpinasz czarny minus akumulatora zanim użyjesz hydrauliki. Na zgłoszenie zapachu gazu lub wyjącego czujnika czadu nigdy nie używasz dzwonka przy drzwiach i nie pstrykasz włączników światła, wchodzisz w pełnym aparacie oddechowym z detektorem wielogazowym, ewakuujesz mieszkańców i zakręcasz główny zawór na zewnątrz. Na utratę przytomności, silną duszność lub zatrzymanie krążenia wystarcza mundur stacyjny, rękawiczki, torba medyczna i defibrylator, ale jeśli dyspozytor wspomina o strzałach, nożu lub bójce, bezwzględnie zatrzymujesz wóz jedną do dwóch przecznic wcześniej i czekasz na potwierdzenie bezpieczeństwa od policji. Przy wycieku chemicznym stajesz daleko pod wiatr i wzywasz Squad osiem, a po każdej akcji pożarniczej dopilnujesz wpisania raportu wraz ze zdjęciami w zakładce raportów.",
  },
  {
    id: "sop-600",
    file: "sop-600.mp3",
    category: "sop",
    badge: "SOP 602",
    title: "Akademia SAFD i Droga do Pełnego Strażaka",
    shortDesc: "Przebieg okresu próbnego Probie Firefighter, egzamin teoretyczny 80 procent, pięć arkuszy praktycznych i wybór dywizji.",
    durationHint: "~2 min",
    photoId: "div_instructors_academy",
    sopChapterId: "ch-602",
    script:
      "Ten odcinek to praktyczny przewodnik dla każdego nowego członka departamentu zaczynającego okres próbny. Przez pierwsze dyżury poznajesz rozkład remizy, dokładny łańcuch dowodzenia, dobór strojów z szatni oraz wyposażenie skrytek naszych dziesięciu pojazdów. Na początku zawsze obserwujesz starszego stopniem, uczysz się poprawnej wymiany butli w aparacie oddechowym oraz czystego nadawania krótkich meldunków na radiu bez kodów dziesiętnych. W wolnym czasie między wyjazdami ćwiczysz na placu z instruktorem cztery najważniejsze manewry: sprawne założenie bojówki z maską, rozwijanie węża gaśniczego jeden i siedemdziesiąt pięć cala oraz podpinanie hydrantu, podstawowe zabezpieczenie samochodu na wypadku drogowym i prowadzenie resuscytacji krążeniowo-oddechowej z podłączeniem defibrylatora. Aby ukończyć akademię i awansować na pełnoprawnego strażaka, musisz zaliczyć egzamin pisemny w zakładce szkoleń z wynikiem co najmniej osiemdziesiąt procent poprawnych odpowiedzi oraz przejść pięć praktycznych checklist pod okiem instruktora. Jeśli podczas egzaminu popełnisz błąd i dostaniesz powtórkę, potraktuj to spokojnie jako część nauki: instruktor wskaże dokładnie, co poprawić, przećwiczysz element na spokojnie i zaliczysz przy drugim podejściu. Po promocji otwiera się przed tobą ścieżka dalszego rozwoju w jednej z ośmiu specjalistycznych dywizji i certyfikatów jednostki.",
  },

  // ===================== 8 ODCINKÓW DLA DYWIZJI (01 - 08) =====================
  {
    id: "div-01-apparatus",
    file: "div-01-apparatus.mp3",
    category: "division",
    divisionId: "apparatus-aerial",
    badge: "Dywizja 01",
    title: "Apparatus & Aerial Operations",
    shortDesc: "Autopompa w barach, dowóz wody Tanker 88, podpory i kąt drabiny Ladder 7, Master Stream oraz bezpieczny Spotter.",
    durationHint: "~2 min",
    photoId: "div_aerial_ladder_ops",
    sopChapterId: "ch-301",
    script:
      "Dywizja pierwsza: obsługa pojazdów, autopompy oraz drabiny mechanicznej. To certyfikat dla operatorów, od których zależy woda dla całej roty w środku i stabilność drabiny na wysokości. Za kierownicą wozu alarmowego na każdym czerwonym świetle zwalniasz i upewniasz się, że ruch się zatrzymał, a cofając dużym wozem zawsze korzystasz z drugiego strażaka stojącego w zasięgu lusterka. Gdy stracisz go z oczu, natychmiast stajesz. Po podpięciu linii zasilającej pięciu cali z hydrantu płynnie przełączasz pompę ze zbiornika na sieć miejską, utrzymując na podstawowej linii ataku stabilne sześć do ośmiu barów i nie przekraczając bez potrzeby dwunastu do czternastu barów. Zawory otwieraj i zamykaj powoli, by nie dopuścić do niszczącego uderzenia wodnego. Kiedy wszystkie prądownice są zamknięte na własnym zbiorniku, włączasz zawór chłodzenia pompy, aby nie przegrzać wody w korpusie. Poza miastem budujesz wahadłowy dowóz wody: cysterna osiemdziesiąt osiem zrzuca wodę do zbiornika przenośnego i wraca do najbliższego hydrantu bez blokowania drogi innym wozom. Na drabinie siedem najpierw oglądasz niebo pod kątem przewodów energetycznych, rozstawiasz wszystkie podpory na podkładach, ustawiasz kąt siedemdziesiąt do siedemdziesięciu pięciu stopni i wypuszczasz trzy do pięciu szczebli ponad krawędź dachu. Działko z góry włączasz wyłącznie po ewakuacji wszystkich rot z wnętrza budynku.",
  },
  {
    id: "div-02-sar",
    file: "div-02-sar.mp3",
    category: "division",
    divisionId: "sar-usar",
    badge: "Dywizja 02",
    title: "Search & Rescue (SAR / US&R)",
    shortDesc: "Podział ról Rescue 1, system dwulinowy, ALL QUIET, znak FEMA X, pomiar gazów na 3 poziomach oraz uraz wiszenia.",
    durationHint: "~2 min",
    photoId: "div_sar_rubble_search",
    sopChapterId: "ch-701",
    script:
      "Dywizja druga: poszukiwania i ratownictwo techniczne na ciężkim wozie ratowniczym numer jeden pod nadzorem porucznika SAR. W każdej akcji tego wydziału dzielimy role na lidera zespołu, ratownika głównego wchodzącego do strefy, asekuranta pilnującego niezależnej liny zapasowej oraz osobę od stabilizacji i sprzętu hydraulicznego. Na wysokości zawsze budujemy system dwulinowy z dwóch niezależnych punktów kotwiczenia: na jednej linie pracujesz, druga asekuruje, pod każdą ostrą krawędzią leży mata ochronna, a przed zjazdem partner obowiązkowo sprawdza wszystkie węzły i zakręcone karabinki. Osobę wiszącą w uprzęży musisz opuścić jak najszybciej ze względu na groźny uraz krążenia w nogach. Na gruzowisku po zawaleniu budynku wyznaczamy strefę bezpieczeństwa, zarządzamy minutę absolutnej ciszy z wyłączeniem wszystkich silników do nasłuchu głosów spod betonu i nigdy nie wyciągamy belek nośnych bez wcześniejszego podparcia. Każdy przeszukany budynek oznaczamy czytelnym znakiem X: lewa strona kto i o której godzinie wszedł, góra data, prawa znalezione zagrożenia jak gaz lub prąd, a dół liczba odnalezionych osób. W studzienkach i zbiornikach zawsze mierzymy tlen, gazy wybuchowe oraz toksyczne u góry, w środku i przy samym dnie, a do środka schodzimy wyłącznie w aparacie powietrznym z asekuracją na trójnogu, żeby uniknąć dramatu drugiej ofiary.",
  },
  {
    id: "div-03-hazmat",
    file: "div-03-hazmat.mp3",
    category: "division",
    divisionId: "hazmat",
    badge: "Dywizja 03",
    title: "HAZMAT Division (Squad 8)",
    shortDesc: "Podział ról Squad 8, podejście pod wiatr i z góry, poziomy Level A/B/C/D, korytarz decon, tamowanie Diking oraz Rehab.",
    durationHint: "~2 min",
    photoId: "div_hazmat_levels_decon",
    sopChapterId: "ch-702",
    script:
      "Dywizja trzecia: ratownictwo chemiczne i środowiskowe na wozie Squad osiem pod dowództwem porucznika HAZMAT. Najważniejsza prawda w tej dywizji jest prosta: zwykłe ubranie bojowe do ognia nie zatrzymuje oparów toksycznych ani żrących kwasów. Zawsze zatrzymujesz się daleko pod wiatr oraz wyżej na wzniesieniu, odczytujesz tablice ostrzegawcze lornetką i sprawdzasz dokładny dystans izolacji w poradniku ratowniczym. W zespole dzielimy role na lidera bezpieczeństwa, dwójkę techników wchodzących do strefy skażonej, drugą dwójkę czekającą w pełnej gotowości ratunkowej w strefie ciepłej oraz oficera dekontaminacji. Do strefy gorącej wchodzi się wyłącznie parami w dobranym sprzęcie: kombinezon poziomu A jest całkowicie gazoszczelny z aparatem powietrznym w środku na nieznane i trujące gazy, poziom B chroni przed rozpryskami znanych cieczy żrących, poziom C to lekki kombinezon z filtrem w strefie mycia, a poziom D to zwykły strój wsparcia w bezpiecznej strefie zimnej ze sztabem i karetkami. Korytarz dekontaminacji ze stanowiskami płukania i workami na odpady musi być w pełni uruchomiony zanim pierwszy ratownik dotknie beczki. W pierwszej kolejności wałami z piasku lub rękawami sorpcyjnymi blokujemy kratki kanalizacyjne przed spłynięciem chemii. Po dwudziestu do trzydziestu minutach pracy w kombinezonie zespół przechodzi pełne mycie i trafia na obowiązkowy odpoczynek.",
  },
  {
    id: "div-04-ems",
    file: "div-04-ems.mp3",
    category: "division",
    divisionId: "ems-bureau",
    badge: "Dywizja 04",
    title: "EMT Bureau (Emergency Medical Technician)",
    shortDesc: "4 role w zespole medycznym, XABCDE, stany nagłe jak zawał i udar FAST, SMR kręgosłupa, segregacja START i raport MIST.",
    durationHint: "~2 min",
    photoId: "div_ems_als_monitor",
    sopChapterId: "ch-703",
    script:
      "Dywizja czwarta: biuro ratownictwa medycznego działające w ścisłym podziale na poziom podstawowy i zaawansowany pod nadzorem paramedyka dowodzącego. Przy ciężkim pacjencie najlepiej podzielić czteroosobową załogę na lidera oceny, osobę od dróg oddechowych i tlenoterapii, osobę od uciśnięć klatki piersiowej i defibrylatora oraz ratownika notującego godziny leków, stazy i wypełniającego raport medyczny. Każdy strażak tamuje masywne krwotoki stazą taktyczną, udrażnia drogi oddechowe, prowadzi resuscytację z defibrylatorem, podaje tlen przez maskę z rezerwuarem dziesięć do piętnastu litrów na minutę przy niskiej saturacji i stabilizuje szyję kołnierzem. Natomiast zapis EKG, zakładanie wkłuć i podawanie leków wykonuje wyłącznie certyfikowany paramedyk lub strażak z pełnymi uprawnieniami zaawansowanymi. W stanach nagłych reagujesz schematem: przy podejrzeniu zawału sadzasz pacjenta wygodnie w spokoju i pilnie wzywasz zespół zaawansowany, przy udarze sprawdzasz opadający kącik ust, słabą rękę i mowę oraz bezwzględnie notujesz dokładną godzinę pierwszych objawów, a we wstrząsie zatrzymujesz krwawienie i okrywasz kocem termicznym. Przy wypadku z wieloma rannymi odwołujesz chodzących jako zielonych i segregujesz leżących w trzydzieści sekund na żółtych, czerwonych i czarnych. Przekazując pacjenta, meldujesz mechanizm, urazy, parametry i wykonane zabiegi.",
  },
  {
    id: "div-05-airops",
    file: "div-05-airops.mp3",
    category: "division",
    divisionId: "air-ops",
    badge: "Dywizja 05",
    title: "Air Operations (Śmigłowiec Guardian)",
    shortDesc: "Zasady wyboru lądowiska LZ, LZ Brief przez radio, sektor podejścia 10-2, pułapka zbocza Uphill, wciągarka i zrzut Bambi Bucket.",
    durationHint: "~2 min",
    photoId: "div_air_ops_lz",
    sopChapterId: "ch-704",
    script:
      "Dywizja piąta: operacje lotnicze ze śmigłowcem ratowniczym Guardian, który prowadzi rozpoznanie pożarów lasów z kamerą termowizyjną, zrzuca wodę przed frontem ognia, szuka zaginionych i szybko transportuje krytycznych rannych z gór. Aby bezpiecznie przyjąć śmigłowiec, dowódca lądowiska na ziemi wybiera równy, twardy plac o wymiarach co najmniej trzydzieści na trzydzieści metrów w dzień lub czterdzieści pięć na czterdzieści pięć w nocy o maksymalnym nachyleniu do ośmiu stopni. Zanim maszyna nadleci, zbierasz wszystkie kaski, koce, taśmy i luźne kartony, bo potężny podmuch wirnika zamienia je w groźne pociski, i odsuwasz gapiów co najmniej pięćdziesiąt metrów od krawędzi. W nocy oznaczasz cztery rogi światłem skierowanym w ziemię i bezwzględnie nigdy nie świecisz reflektorem w kabinę pilota. Przez radio przekazujesz krótki meldunek: rodzaj nawierzchni, rozmiar placu, kierunek wiatru oraz wszystkie kable energetyczne, lampy i drzewa dookoła, bo przewody są z powietrza prawie niewidoczne. Gdy maszyna ląduje na pochyłym terenie, podchodzisz lekko pochylony wyłącznie z przodu w polu widzenia pilota na jego wyraźny znak i zawsze od niższej strony zbocza, nigdy od wyższego zbocza ani od wirnika ogonowego. Przy wciągarce najpierw pozwól hakowi dotknąć ziemi, by rozładować napięcie, a przed zrzutem wody zawsze ewakuuj strażaków ze strefy.",
  },
  {
    id: "div-06-marine",
    file: "div-06-marine.mp3",
    category: "division",
    divisionId: "marine-swiftwater",
    badge: "Dywizja 06",
    title: "Marine / Swiftwater Unit (Ratownictwo Wodne)",
    shortDesc: "Zakaz bojówki przy wodzie, kolejność Reach-Throw-Row-Go, rzuty rzutką, Downstream Spotter, pozycja spławna oraz hipotermia.",
    durationHint: "~2 min",
    photoId: "div_marine_swiftwater",
    sopChapterId: "ch-705",
    script:
      "Dywizja szósta: ratownictwo wodne, przeciwpowodziowe i portowe. Pierwsza i niepodważalna zasada brzmi: absolutnie nigdy nie podchodzisz nad brzeg głębokiej lub płynącej wody w zwykłej ciężkiej bojówce i wysokich butach, ponieważ w kilka sekund nasiąkają wodą i ciągną strażaka na dno. Przy wodzie ubierasz wyłącznie kamizelkę wypornościową, kask wodny oraz skafander i ustawiasz dodatkowego obserwatora z rzutką kawałek niżej z nurtem. Zawsze zachowujesz kolejność ratowania od najbezpieczniejszej: najpierw podaj kij, drążek lub pas z twardego brzegu, w drugim kroku rzuć worek z liną krzycząc głośno lina, w trzecim użyj wsparcia łodzią, a wejście przeszkolonego technika na linie asekuracyjnej zostaw wyłącznie jako ostateczność. Rzucając rzutkę, trzymaj wolny koniec w dłoni bez owijania go wokół nadgarstka, rzuć nieco za poszkodowanego w dół prądu i ściągaj go spokojnie wahadłem do brzegu. W silnym nurcie nigdy nie wstawaj na dnie głębszym niż do kolan, żeby prąd nie zakleszczył stopy pod kamieniem; jeśli wpadniesz, płyń na plecach z uniesionymi stopami przed sobą i omijaj zatory gałęzi oraz wiry pod progami wodnymi. Po wydobyciu zdejmij mokre ubranie i okryj osobę przed groźną hipotermią. Dedykowane łodzie znajdują się obecnie w planowanej rozbudowie naszej floty.",
  },
  {
    id: "div-07-fmo",
    file: "div-07-fmo.mp3",
    category: "division",
    divisionId: "fire-marshals",
    badge: "Dywizja 07",
    title: "Fire Marshals Office (Dochodzenia i Inspekcje)",
    shortDesc: "Metodyka Origin & Cause, czytanie V-pattern i łuku elektrycznego, czerwone flagi podpalenia, Chain of Custody i inspekcje lokali.",
    durationHint: "~2 min",
    photoId: "div_fmo_arson_vpattern",
    sopChapterId: "ch-706",
    script:
      "Dywizja siódma: biuro dochodzeń popożarowych i prewencji przeciwpożarowej. Pierwszym zadaniem śledczego po ugaszeniu budynku jest spokojne ustalenie miejsca powstania pożaru oraz jego rzeczywistej przyczyny. Pracę zaczynasz zawsze od dokumentacji fotograficznej wszystkich czterech stron budynku z zewnątrz. W środku przechodzisz od pomieszczeń najmniej spalonych do najbardziej zniszczonych, aby prześledzić drogę dymu i ciepła aż do samego początku. Czytasz ślady na ścianach, gdzie dolny czubek kształtu litery V często wskazuje punkt wyjścia, mierzysz głębokość zwęglenia drewna oraz oglądasz przewody w poszukiwaniu śladów zwarcia po wyłączeniu zasilania. Najpierw wykluczasz przyczyny przypadkowe i awarie urządzeń, a jeśli zauważysz kilka osobnych niezależnych ognisk, nieregularne wypalenia na podłodze, wyłamane zamki albo wyczujesz zapach benzyny, natychmiast wstrzymujesz agresywne rozbieranie ścian przez załogę, ogradzasz scenę taśmą, wzywasz detektywów policji i prowadzisz ścisły łańcuch dowodowy ze zdjęciami na miejscu przed dotknięciem jakiegokolwiek kanistra. Drugim filarem biura są inspekcje firm i restauracji: sprawdzasz niezakluczone i podświetlone wyjścia ewakuacyjne, ważne gaśnice oraz gaśnicę klasy K w kuchniach do tłuszczu, czyste okapy kuchenne, wolny metr przed rozdzielnicą i niezastawiony hydrant przed budynkiem.",
  },
  {
    id: "div-08-instructors",
    file: "div-08-instructors.mp3",
    category: "division",
    divisionId: "training-instructors",
    badge: "Dywizja 08",
    title: "Training & Instructors Bureau (Metodyka i Poligon)",
    shortDesc: "4 etapy nauczania NFPA 1041, rola Safety na poligonie, zasady arkuszy praktycznych oraz bezobwiniająca odprawa po akcji.",
    durationHint: "~2 min",
    photoId: "div_instructors_academy",
    sopChapterId: "ch-602",
    script:
      "Dywizja ósma: biuro szkoleń i instruktorów, które odpowiada za jakość wyszkolenia nowych strażaków oraz bezpieczeństwo na placu ćwiczeń. Dobry instruktor kształtuje nawyki decydujące później o życiu w prawdziwym dymie, dlatego zawsze sam zakłada kompletne wyposażenie ochronne i mówi spokojnym, jasnym językiem. Każdego nowego zagadnienia uczymy w czterech prostych etapach według amerykańskiego standardu instruktażu: najpierw krótkie przygotowanie i wyjaśnienie dlaczego manewr jest potrzebny, potem czysty i wolny pokaz bez pośpiechu, następnie samodzielne ćwiczenie kandydata pod ścisłym nadzorem i korygowaniem na bieżąco, a na koniec obiektywny test praktyczny. Na ciężkich ćwiczeniach z wozami, drabiną lub aparatem powietrznym zawsze wyznaczamy niezależnego oficera bezpieczeństwa, dbamy o wodę do picia i apteczkę pod ręką, a każdy obecny ma pełne prawo przerwać niebezpieczny manewr głośnym słowem stop. Na pięciu arkuszach egzaminu praktycznego oceniasz sprawiedliwie według checklisty, nie myląc nauki z poniżaniem kandydata, przy czym błąd bezpieczeństwa zawsze wymaga powtórki. Po każdym ćwiczeniu i większej akcji prowadzisz krótką, pięciominutową odprawę bez szukania winnego: co planowaliśmy, co poszło dobrze i co poprawimy następnym razem.",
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
