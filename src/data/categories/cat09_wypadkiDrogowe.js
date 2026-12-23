/**
 * Kategoria 09: Wypadki drogowe (Motor Vehicle Collisions / MVC)
 * Standard: NFPA 1500, NFPA 1670/2500, NFPA 1001, FEMA NIMS/ICS, USFA
 * SAFD Station 18 — Dokumentacja SOP (FiveM RP / realia USA)
 */

export const CAT09_ARTICLES = [
  {
    id: "cat09-zgloszenie-wypadku",
    categoryId: "cat-09",
    code: "9.1",
    title: "Zgłoszenie wypadku drogowego (MVC Dispatch & Size-Up Prep)",
    shortTitle: "Zgłoszenie wypadku",
    badge: "Dysponowanie • NFPA 1710 / NIMS",
    standardType: "hybrid",
    tags: ["mvc", "zgłoszenie", "dispatch", "911", "wyjazd", "size-up", "wypadek", "autostrada", "uwięzieni"],
    summary:
      "Procedura przyjęcia alarmu o wypadku drogowym (Motor Vehicle Collision, MVC), wstępnej analizy informacji z Dispatch i doboru sił oraz środków przed wyjazdem ze Station 18. Rzetelna ocena zgłoszenia skraca czas dotarcia do poszkodowanych i eliminuje niedobór sprzętu ratownictwa technicznego.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "W amerykańskiej straży pożarnej kolizje i wypadki drogowe określa się skrótem MVC (Motor Vehicle Collision) lub TC (Traffic Collision — termin powszechny m.in. w Kalifornii i w realiach San Andreas). Zgłoszenie z centrum alarmowego (911 Dispatch / PSAP) często zawiera niepełne lub sprzeczne informacje przekazywane przez zestresowanych świadków.",
      "Kluczowym zadaniem dowódcy pierwszego wyjazdu (Company Officer / Captain lub Lieutenant) jeszcze przed opuszczeniem remizy jest rozróżnienie między drobną kolizją (Property Damage Only / Minor TC) a wypadkiem z osobami uwięzionymi (Extrication / Pin-In), pożarem pojazdu, wyciekiem paliwa lub udziałem pojazdu ciężkiego (Heavy Rescue, Semi-Truck, Bus, EV).",
      "Na terenie jurysdykcji SAFD Station 18 (autostrady międzystanowe, drogi górskie Blaine County oraz gęste skrzyżowania Los Santos) każdy wyjazd na MVC klasyfikowany jest jako zdarzenie podwyższonego ryzyka ze względu na wtórne potrącenia przez ruch uliczny.",
    ],
    purpose:
      "Ujednolicenie zasad odbioru zgłoszenia MVC, potwierdzenia kluczowych danych operacyjnych w Dispatch i prawidłowego doboru obsady oraz wyposażenia wyjazdowego.",
    whenToUse: [
      "Każde zgłoszenie 911 o kolizji lub wypadku drogowym (pojazdy osobowe, motocykle, ciężarówki, autobusy, pojazdy EV).",
      "Zgłoszenia automatycznych systemów powiadamiania o wypadku (ACN / eCall / OnStar) bez odpowiedzi kierowcy.",
      "Przekierowanie zgłoszenia od LSPD, LSSD lub SAHP z prośbą o wsparcie techniczne lub medyczne (EMS Assist / Extrication).",
      "Zdarzenia na drogach szybkiego ruchu z niewiadomą liczbą poszkodowanych lub potencjalnym wyciekiem substancji niebezpiecznych (HazMat).",
    ],
    equipment: [
      { name: "Terminal mobilny MDT / CAD w kabinie wozu", note: "Podgląd lokalizacji, notatek 911 i statusu innych służb" },
      { name: "Radiostacja pokładowa i przenośne (TAC Channel)", note: "Przejście z kanału alarmowego na taktyczny po wyjeździe" },
      { name: "Pełne środki ochrony osobistej (PPE) + kamizelka ANSI/ISEA 107/207", note: "Kamizelki odblaskowe obowiązkowe na każdej drodze" },
      { name: "Mapnik / nawigacja GPS + lista węzłów autostradowych", note: "Weryfikacja kierunku ruchu (NB/SB/EB/WB) i najbliższych zjazdów" },
      { name: "Plan alarmowania (Run Card / Response Matrix)", note: "Dobór Engine, Truck/Rescue, Medic i Battalion Chief" },
    ],
    flowchart: {
      title: "Schemat 9.1: Wstępna kwalifikacja zgłoszenia MVC w Station 18",
      nodes: [
        { id: "n1", label: "Odbiór alarmu 911 z Dispatch (MVC / TC)", type: "start", detail: "Sprawdź dokładny adres, kierunek drogi i notatki CAD" },
        { id: "n2", label: "Czy zgłoszono osoby uwięzione, pożar, EV, ciężarówkę lub wielu rannych?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Uruchom pełną odpowiedź: Rescue/Extrication + Engine + Medic + BC", type: "warning", detail: "Rozważ wcześniejsze wezwanie Heavy Rescue, HazMat lub Air Ambulance" },
        { id: "n4", label: "Odpowiedź standardowa: Engine + Ambulance (BLS/ALS)", type: "process", detail: "Potwierdź z Dispatch czy SAHP/LSPD jest już w drodze" },
        { id: "n5", label: "Zapisz kluczowe dane: typ pojazdów, wycieki, kierunek pasa ruchu", type: "process", detail: "Przygotuj plan blokowania ruchu (Blocking Position) w drodze" },
        { id: "n6", label: "Potwierdź wyjazd (En Route) i przejdź na kanał taktyczny", type: "end", detail: "Wymagane PPE założone przed wyjazdem lub bezpieczne dopięcie zgodnie z NFPA 1500" },
      ],
    },
    steps: [
      {
        title: "Odbiór i weryfikacja zgłoszenia",
        desc: "Przeczytaj kartę wyjazdu w CAD/MDT i zwróć uwagę na kierunek ruchu na autostradzie (np. Route 68 Eastbound, Great Ocean Hwy Northbound), numer słupka kilometrowego (mile marker) lub najbliższy węzeł.",
        checklist: ["Dokładna lokalizacja i kierunek jezdni", "Liczba i rodzaj pojazdów (osobowe, moto, semi, bus, EV)", "Liczba poszkodowanych i informacja o uwięzieniu (pin-in)", "Informacje o ogniu, dymie, wyciekach lub zerwanych kablach"],
      },
      {
        title: "Dobór zastępów i wyposażenia (Response Tier)",
        desc: "Upewnij się, że do zdarzenia wysłano odpowiednie jednostki. W przypadku podejrzenia uwięzienia lub ciężkiego pojazdu natychmiast poproś Dispatch o doposażenie w Rescue/Truck z narzędziami hydraulicznymi i dodatkową karetkę.",
      },
      {
        title: "Bezpieczne wsiadanie i wyjazd ze Station 18",
        desc: "Zgodnie z NFPA 1500 wszyscy strażacy muszą siedzieć i mieć zapięte pasy bezpieczeństwa zanim pojazd ruszy z garażu. Nie zakładaj hełmu ani kamizelki w trakcie jazdy bez zapiętych pasów.",
      },
      {
        title: "Doprecyzowanie danych w drodze (En Route)",
        desc: "Jeśli notatki 911 są niejasne, poproś Dispatch o aktualizację: czy policja zabezpiecza pas, czy występują inne agencje (SAHP/LSSD) oraz na którym kanale taktycznym (TAC) prowadzone będzie zdarzenie.",
      },
    ],
    table: {
      caption: "Klasyfikacja zgłoszeń MVC i typowy dobór sił w SAFD Station 18",
      headers: ["Poziom zgłoszenia", "Przykładowe informacje z 911", "Typowe siły SAFD (USA / RP)", "Kluczowy priorytet"],
      rows: [
        ["Minor TC / Kolizja", "Stłuczka, 1–2 auta, wszyscy wyszli, brak dymu", "1x Engine + 1x Rescue Ambulance (BLS)", "Zabezpieczenie pasa, ocena medyczna"],
        ["TC z obrażeniami", "Uderzenie boczne, poduszki wystrzelone, ranni w autach", "1x Engine + 1x Medic (ALS) + LSPD/SAHP", "Blocking, szybki dostęp i EMS"],
        ["TC Extrication / Pin-In", "Osoba zakleszczona, dachowanie, auto w rowie", "1x Engine + 1x Heavy Rescue/Truck + 1–2x Medic + BC", "Stabilizacja, cięcie, kontrola zagrożeń"],
        ["Major / MCI / Heavy", "Autobus, ciężarówka, karambol, pożar EV, HazMat", "2+ Engine, Heavy Rescue, Ladder, 3+ Medic, BC, HazMat", "ICS, segregacja START, Unified Command"],
      ],
    },
    safety: {
      level: "warning",
      title: "Pułapka niepełnych zgłoszeń (Under-Dispatch)",
      items: [
        "Świadkowie dzwoniący na 911 często nie zauważają wycieków paliwa, poszkodowanych wyrzuconych z pojazdu (ejected patients) ani uszkodzonych aut ukrytych za barierą energochłonną.",
        "Na drogach szybkiego ruchu zawsze zakładaj wyższy poziom ryzyka, dopóki pierwszy zastęp nie wykona pełnego rozpoznania (Size-Up).",
        "Przy zgłoszeniach automatycznych (eCall) brak odpowiedzi kierowcy traktuj jak możliwe ciężkie obrażenia lub utratę przytomności.",
      ],
    },
    rpExample: {
      title: "Zgłoszenie nocnego dachowania na Route 68",
      dispatch: "SAFD Station 18, alarm: Traffic Collision with possible entrapment, Route 68 EB przy zjeździe Harmony. Zgłaszający widzi odwrócony SUV, brak ognia, co najmniej dwie osoby w środku. SAHP w drodze. TAC 2.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 copying TC Extrication, Route 68 Eastbound at Harmony. En route with crew of 4. Confirming Rescue 18 and Medic 18 are attached.”",
        "Dispatch: „Engine 18, affirmative. Rescue 18, Medic 18, and Battalion 18 responding. SAHP unit 4-Adam-12 ETA 3 minutes. Advising caller reports smell of gasoline.”",
      ],
      narrative: [
        "Kapitan Engine 18 jeszcze w trakcie wyjazdu weryfikuje w MDT kierunek jezdni (Eastbound), aby nie wjechać na autostradę pod prąd lub z błędnej strony bariery.",
        "W związku z dodatkową informacją o zapachu paliwa załoga przygotowuje linię gaśniczą (bumper line / crosslay) oraz zestaw do neutralizacji wycieków zaraz po dotarciu na miejsce.",
      ],
      rpNote: "W FiveM RP nie czekaj z prośbą o dodatkowe jednostki aż do dojazdu, jeśli zgłoszenie wprost wskazuje na dachowanie, karambol lub uwięzienie. Wczesny upgrade alarmu (Upgrade Response) zwiększa realizm i tempo gry.",
    },
    commonMistakes: [
      "Wyjazd na MVC bez sprawdzenia kierunku pasa ruchu na autostradzie (strata kilku minut na zawracanie na węźle).",
      "Brak zabrania lub założenia kamizelek odblaskowych przez załogę jadącą na miejsce.",
      "Niedoszacowanie sił przy zgłoszeniu „samochód w rowie” lub „bus z pasażerami”.",
      "Ruszanie pojazdem alarmowym zanim wszyscy strażacy zapną pasy bezpieczeństwa.",
    ],
    relatedIds: ["cat09-dojazd-na-miejsce", "cat09-zabezpieczenie-drogi", "cat09-ocena-bezpieczenstwa"],
    sourceIds: ["nfpa_1710", "nfpa_1500", "fema_nims", "safd_rp"],
  },

  {
    id: "cat09-dojazd-na-miejsce",
    categoryId: "cat-09",
    code: "9.2",
    title: "Dojazd na miejsce wypadku (Safe Approach & Staging)",
    shortTitle: "Dojazd na miejsce",
    badge: "Taktyka dojazdu • NFPA 1500 / TIM",
    standardType: "real",
    tags: ["dojazd", "approach", "blocking", "emergency driving", "wąż", "korki", "widoczność", "noc", "autostrada"],
    summary:
      "Zasady bezpiecznego dojazdu jednostek SAFD do miejsca wypadku drogowego, wyboru kierunku natarcia, unikania pułapek terenowych i ustawienia wozu w sposób chroniący ratowników oraz ułatwiający pracę kolejnych zastępów.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Statystyki U.S. Fire Administration oraz NIOSH wskazują, że dojazd na zdarzenie i potrącenia na drogach należą do najczęstszych przyczyn śmierci strażaków na służbie w USA. Sama jazda alarmowa (Lights & Sirens — Code 3) wymaga pełnego poszanowania zasady „Due Regard” — należy ustępować pierwszeństwa na skrzyżowaniach i upewniać się, że inni kierowcy nas widzą.",
      "Podczas zbliżania się do MVC zmniejsz prędkość wcześniej niż zwykle: na jezdni mogą znajdować się odłamki szkła, wycieki oleju, nieoświetleni świadkowie, osoby w szoku spacerujące po pasach ruchu lub poszkodowani wyrzuceni z kabiny.",
      "Pierwszy przybyły wóz (najczęściej Engine) powinien ustawić się pod kątem ochronnym przed miejscem wypadku (tzw. Fend-Off / Blocking Position), podczas gdy ambulans (Medic) parkuje za miejscem zdarzenia (downstream), aby mieć wolną drogę odjazdu do szpitala.",
    ],
    purpose:
      "Zapewnienie bezpiecznego dotarcia pojazdów ratowniczych na miejsce MVC bez powodowania wypadków wtórnych i zablokowania drogi dojazdu/odjazdu karetek.",
    whenToUse: [
      "Każdy dojazd alarmowy (Code 3) lub niealarmowy (Code 1) do wypadku na drodze miejskiej, wiejskiej lub autostradzie.",
      "Zdarzenia w trudnych warunkach: deszcz, mgła, noc, zakręty o ograniczonej widoczności, wzniesienia (blind hills).",
      "Dojazd kolejnych zastępów (Rescue, Ladder, Medic, BC), które nie powinny blokować głównego pasa ewakuacji.",
    ],
    equipment: [
      { name: "Światła ostrzegawcze i tablica kierunkowa (Arrow Stick)", note: "Wyłącz białe reflektory skierowane pod prąd w nocy, by nie oślepiać kierowców" },
      { name: "Sygnalizacja dźwiękowa i hamulec pneumatyczny / kliny", note: "Po zatrzymaniu zawsze zaciągnij hamulec postojowy" },
      { name: "Kamizelki odblaskowe ANSI klasy II/III", note: "Zakładane przed otwarciem drzwi od strony ruchu" },
      { name: "Pachołki drogowe i flary LED", note: "Gotowe do natychmiastowego wystawienia po zatrzymaniu" },
    ],
    flowchart: {
      title: "Schemat 9.2: Bezpieczne podejście i parkowanie na miejscu MVC",
      nodes: [
        { id: "n1", label: "Zbliżanie się do strefy wypadku (ostatnie 500 m)", type: "start", detail: "Redukuj prędkość, obserwuj korek, odłamki i pieszych na jezdni" },
        { id: "n2", label: "Czy na miejscu jest już pierwszy wóz blokujący (Engine/Truck)?", type: "decision", yesTo: "n4", noTo: "n3" },
        { id: "n3", label: "Zajmij pozycję Blocking (Fend-Off pod kątem 20°–30°)", type: "warning", detail: "Minimum 15–30 m przed wrakami (upstream); koła skręcone od strefy pracy" },
        { id: "n4", label: "Czy jesteś ambulansem (Medic/RA)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Zaparkuj za zdarzeniem (Downstream) z wolną drogą wyjazdu", type: "process", detail: "Ułatwia załadunek noszy i szybki transport bez zawracania" },
        { id: "n6", label: "Zaparkuj poza pasem ewakuacji / strefa Staging", type: "process", detail: "Oczekuj na dyspozycję IC, zachowaj przejezdny pas ratunkowy" },
        { id: "n7", label: "Zaciągnij hamulec, wyłącz zbędne białe światła, wyjdź stroną bezpieczną", type: "end", detail: "Drzwi od strony ruchu otwieraj dopiero po kontroli lusterek" },
      ],
    },
    steps: [
      {
        title: "Jazda z zasadą Due Regard i podejście z wiatrem / pod górę",
        desc: "Na każdym czerwonym świetle i skrzyżowaniu niemal się zatrzymuj (stop-and-proceed). Jeśli zgłoszono dym lub zapach chemikaliów, zbliżaj się od strony nawietrznej (upwind) i wyżej położonej (uphill).",
      },
      {
        title: "Skanowanie strefy dojazdu (Windshield Size-Up)",
        desc: "Z odległości ok. 150–300 m obserwuj: gdzie dokładnie leżą pojazdy, czy nie ma słupów/przewodów na asfalcie, czy nie krążą piesi w szoku oraz jak kierowcy reagują na korek.",
      },
      {
        title: "Ustawienie wozu blokującego (First-Due Blocking)",
        desc: "Ustaw ciężki pojazd gaśniczy (Engine/Truck) skośnie pod kątem 20–30° w stronę sąsiedniego pasa, w odległości ok. 15–30 m (50–100 stóp) przed wypadkiem (większy dystans na autostradzie). Przednie koła skręć W PRZECIWNYM kierunku niż strefa pracy ratowników.",
      },
      {
        title: "Oświetlenie i bezpieczne opuszczenie kabiny",
        desc: "Włącz strzałkę kierunkową (Arrow Stick), ale w nocy wyłącz oślepiające przednie światła drogowe/stroboskopy skierowane w nadjeżdżające auta (tzw. Moth Effect — efekt ćmy przyciągający pijanych lub zmęczonych kierowców). W miarę możliwości wysiadaj drzwiami od strony pobocza (non-traffic side).",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasada kół i efekt ćmy (Nighttime Safety)",
      items: [
        "W przypadku uderzenia w stojący wóz od tyłu skręcone koła skierują go poza strefę pracy ratowników, a nie prosto na nich.",
        "Nadmierne białe światła robocze i nieprzyciemnione stroboskopy w nocy oślepiają nadjeżdżających kierowców i drastycznie zwiększają ryzyko wtórnej kolizji.",
        "Nigdy nie parkuj karetki ani wozu dowódcy (BC) bezpośrednio przed wrakiem jako jedynej osłony — tę rolę pełni wyłącznie ciężki wóz gaśniczy lub ratowniczy.",
      ],
    },
    rpExample: {
      title: "Dojazd dwóch jednostek na autostradę Great Ocean Hwy",
      dispatch: "Aktualizacja Dispatch: wypadek dwóch aut na Great Ocean Hwy SB, pas lewy i środkowy zablokowane, widoczne zatorowanie.",
      radio: [
        "Engine 18: „Engine 18 on scene, Great Ocean southbound. Taking blocking position across lanes one and two, 100 feet upstream. Establishing Highway Command.”",
        "Medic 18: „Medic 18 on scene, positioning downstream in front of the vehicles with clear exit lane.”",
      ],
      narrative: [
        "Kierowca (Engineer) Engine 18 ustawia pojazd skośnie, skręca koła w stronę barierki z dala od strażaków i uruchamia pomarańczową tablicę kierunkową w prawo.",
        "Kierowca Medic 18 nie staje przed Engine, lecz mija miejsce wypadku powolnym tempem i ustawia ambulans za wrakami, skierowany przodem do kierunku dalszego transportu do szpitala.",
      ],
      rpNote: "W grze FiveM RP poprawne ustawienie wozu pod kątem (z włączonymi światłami awaryjnymi i bez blokowania wyjazdu dla EMS) od razu wyróżnia zorganizowany oddział SAFD.",
    },
    commonMistakes: [
      "Parkowanie tuż za wrakiem (brak strefy buforowej — w razie uderzenia w wóz, ten wpada na ratowników).",
      "Zablokowanie drogi ucieczki karetki (EMS nie może opuścić miejsca wypadku do szpitala).",
      "Wysiadanie z kabiny wprost na czynny pas ruchu bez spojrzenia w lusterko i bez kamizelki odblaskowej.",
      "Parkowanie wszystkich wozów w jednej linii na tym samym pasie co wypadek bez zabezpieczenia pasa sąsiedniego.",
    ],
    relatedIds: ["cat09-zabezpieczenie-drogi", "cat09-ocena-bezpieczenstwa", "cat09-wspolpraca-z-policja"],
    sourceIds: ["nfpa_1500", "usfa", "niosh_fire", "safd_rp"],
  },

  {
    id: "cat09-ocena-bezpieczenstwa",
    categoryId: "cat-09",
    code: "9.3",
    title: "Ocena bezpieczeństwa miejsca zdarzenia (Scene Safety & 360° Size-Up)",
    shortTitle: "Ocena bezpieczeństwa",
    badge: "Bezpieczeństwo • NFPA 1500 / OSHA",
    standardType: "real",
    tags: ["bezpieczeństwo", "360", "size-up", "zagrożenia", "ppe", "ruch drogowy", "odcinki", "priorytety"],
    summary:
      "Systematyczna ocena bezpieczeństwa i obejście 360 stopni (Circle Check / Walk-Around) wykonywane przez dowódcę natychmiast po przybyciu na miejsce wypadku. Celem jest wykrycie wszystkich zagrożeń zanim ratownicy wejdą w bezpośrednią strefę wraków.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Każde miejsce wypadku drogowego jest środowiskiem dynamicznym i nieprzewidywalnym. Nawet jeśli na pierwszy rzut oka widać jedno uszkodzone auto, w trakcie obejścia 360° można wykryć przerwane linie wysokiego napięcia, wyciek benzyny pod sąsiednim pojazdem, drugą ofiarę w zaroślach lub niestabilny ładunek.",
      "W standardzie amerykańskim pierwszy etap oceny nazywa się Scene Safety & Scene Size-Up. Żaden ratownik — ani strażak, ani EMT/Paramedic — nie podchodzi do poszkodowanego, dopóki miejsce zdarzenia nie zostanie uznane za bezpieczne do wejścia (Scene is Safe).",
      "Ocena bezpieczeństwa nie jest jednorazowa — powtarza się ją przy każdej zmianie warunków (pogoda, zapadający zmrok, przyjazd nowych jednostek, wycięcie elementu konstrukcyjnego, nagły zapach gazu lub dymu).",
    ],
    purpose:
      "Zidentyfikowanie wszystkich zagrożeń bezpośrednich i wtórnych (ruch, pożar, elektryczność, niestabilność, chemia, agresja/broń) przed rozpoczęciem kontaktu z poszkodowanymi i ratownictwa technicznego.",
    whenToUse: [
      "Natychmiast po zatrzymaniu pierwszego zastępu na każdym MVC — bez wyjątku.",
      "Po każdej nagłej zmianie sytuacji (np. nowy dym z maski, przemieszczenie pojazdu, deszcz zmywający paliwo).",
      "Po przejęciu dowodzenia przez wyższego rangą oficera (Battalion Chief Transfer of Command).",
    ],
    equipment: [
      { name: "Kompletne PPE (Turnout Gear / Rescue Gear) + rękawice i okulary ochronne", note: "Podstawa ochrony przed odłamkami szkła, ostrymi krawędziami i ogniem" },
      { name: "Kamizelka odblaskowa ANSI/ISEA 107/207 (klasa II/III)", note: "Nie używaj przy bezpośrednim gaszeniu ognia — topnieje w wysokiej temperaturze" },
      { name: "Kamera termowizyjna (TIC)", note: "Do szybkiego sprawdzenia przegrzewającej się baterii EV, silnika i poszukiwania wyrzuconych osób w nocy" },
      { name: "Detektor wielogazowy (4-gas monitor)", note: "W razie wycieku gazu LPG/CNG lub niezidentyfikowanych oparów" },
    ],
    flowchart: {
      title: "Schemat 9.3: Szybka pętla bezpieczeństwa 360° (Scene Safety Loop)",
      nodes: [
        { id: "n1", label: "Zatrzymanie pojazdu, założenie kamizelki i pełnego PPE", type: "start", detail: "Potwierdź bezpieczne wyjście z kabiny (non-traffic side)" },
        { id: "n2", label: "Czy występuje zagrożenie śmiertelne (zerwana linia WN, niekontrolowany pożar, chmura HazMat)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "STOP! Wycofaj ratowników, wyznacz strefę izolacji, wezwij specjalistów", type: "warning", detail: "Utility Co. dla linii WN, HazMat dla chemikaliów; nie podchodź do wraków!" },
        { id: "n4", label: "Wykonaj obejście 360° (Circle Check) wokół wszystkich pojazdów", type: "process", detail: "Szukaj wycieków, niestabilności, poduszek powietrznych, ofiar poza autami" },
        { id: "n5", label: "Sprawdź ruch drogowy i czy wyznaczono obserwatora (Spotter)", type: "process", detail: "W razie potrzeby poproś LSPD/SAHP o całkowite zamknięcie pasa" },
        { id: "n6", label: "Ogłoś warunki przez radio i zezwól na wejście zespołów", type: "end", detail: "Kontynuuj bieżący monitoring bezpieczeństwa (Safety Officer)" },
      ],
    },
    steps: [
      {
        title: "Kontrola środowiska zewnętrznego (Traffic & Utilities)",
        desc: "Rozejrzyj się w górę, w dół i wokół: sprawdź, czy nie wiszą uszkodzone przewody elektryczne, czy auto nie stoi przy skrzynce gazowej/hydrancie oraz czy nadjeżdżające pojazdy zwalniają przed zaporą.",
      },
      {
        title: "Obejście 360° (Walk-Around)",
        desc: "Obejdź całe zdarzenie dookoła (o ile pozwala teren i ruch). Sprawdź podwozie pojazdów pod kątem wycieków paliwa/płynu chłodniczego/oleju, przechyłu na skarpie oraz nieodpalonych poduszek powietrznych (AIRBAG / SRS).",
      },
      {
        title: "Weryfikacja ukrytych poszkodowanych",
        desc: "Zawsze przeszukaj rów, pobocze, krzaki i przestrzeń pod samochodami (szczególnie w nocy z użyciem latarki i TIC). Foteliki dziecięce mogą wskazywać na dziecko, którego nikt jeszcze nie zauważył.",
      },
      {
        title: "Przekazanie wyników i wyznaczenie Safety Officer",
        desc: "Przekaż krótkie sprawozdanie przez radio: co widać, jakie są zagrożenia, ilu poszkodowanych wstępnie naliczono i jaki przyjmujesz tryb działania. Na dużym zdarzeniu wyznacz osobnego Safety Officer.",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasada absolutna: Najpierw bezpieczeństwo ratownika",
      items: [
        "Przewody energetyczne leżące na samochodzie lub ziemi oznaczają bezwzględny zakaz podejścia i dotykania pojazdu aż do potwierdzenia odcięcia zasilania przez operatora sieci.",
        "Nie stój nigdy między pojazdem ratowniczym a pasem czynnego ruchu (Zero-Tolerance Zone) oraz nie odwracaj się plecami do nadjeżdżających aut.",
        "Kamizelki odblaskowe zdejmujemy tylko wtedy, gdy wchodzimy w bezpośredni kontakt z ogniem (ryzyko stopienia materiału na ciele).",
      ],
    },
    rpExample: {
      title: "Obejście 360° po zderzeniu na skrzyżowaniu w Rockford Hills",
      dispatch: "Engine 18 na miejscu kolizji sedana z dostawczakiem. Wstępne zgłoszenie mówi o jednej osobie lekko rannej.",
      radio: [
        "Engine 18 Captain: „Engine 18 completing 360. We have a two-vehicle T-bone, moderate intrusion on passenger side. Active radiator leak, no fire. Negative downed power lines. Second patient located on sidewalk near planter — requesting a second ambulance.”",
      ],
      narrative: [
        "Dowódca Engine 18 nie pozwala ratownikom od razu podbiec do drzwi kierowcy, lecz w 30 sekund obchodzi oba pojazdy i sprawdza teren za żywopłotem.",
        "Odnajduje drugiego poszkodowanego (pasażera wyrzuconego lub w szoku) i sprawdza, że z chłodnicy cieknie jedynie płyn chłodzący, a nie benzyna.",
      ],
      rpNote: "Obejście 360° (użycie narracji `/me obchodzi oba pojazdy, sprawdza podwozie, słupy i pobocze`) to świetna praktyka w RP, która pokazuje profesjonalizm i pozwala Game Masterowi / graczom ujawnić ukryte zagrożenia.",
    },
    commonMistakes: [
      "„Widzenie tunelowe” (Tunnel Vision) — rzucenie się do pierwszego widocznego pacjenta bez sprawdzenia prądu, wycieków czy ruchu.",
      "Brak sprawdzenia fotelików dziecięcych i otoczenia w promieniu kilkunastu metrów od wraku.",
      "Stanie plecami do aktywnego ruchu drogowego podczas oceny szkód.",
      "Praca w niepełnym PPE (np. brak gogli ochronnych i rękawic ratowniczych przy odłamkach szkła).",
    ],
    relatedIds: ["cat09-ocena-zagrozen", "cat09-zabezpieczenie-drogi", "cat09-rozpoznanie-poszkodowanych"],
    sourceIds: ["nfpa_1500", "osha_fire", "niosh_fire", "safd_rp"],
  },

  {
    id: "cat09-zabezpieczenie-drogi",
    categoryId: "cat-09",
    code: "9.4",
    title: "Zabezpieczenie drogi i strefa buforowa (TIM & Temporary Traffic Control)",
    shortTitle: "Zabezpieczenie drogi",
    badge: "TIM / MUTCD • Strefa Buforowa",
    standardType: "real",
    schematicId: "mvc_scene",
    tags: ["zabezpieczenie drogi", "blocking", "pachołki", "cones", "tim", "mutcd", "strefa buforowa", "flary", "arrow stick"],
    summary:
      "Prawidłowa organizacja tymczasowej organizacji ruchu (Temporary Traffic Control, TTC) według zasad Traffic Incident Management (TIM) i podręcznika MUTCD. Stworzenie strefy buforowej, skosu naprowadzającego (Taper) i fizycznej osłony wozem ciężkim chroni życie wszystkich służb.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Zasady Traffic Incident Management (TIM) opracowane przez FHWA i przyjmowane przez departamenty straży pożarnej oraz policję w USA dzielą miejsce wypadku na cztery logiczne obszary: strefę ostrzegania (Advance Warning Area), strefę przejściową/skos (Transition Area / Taper), strefę buforową i roboczą (Buffer & Incident Space) oraz strefę wyjazdu/powrotu do ruchu (Termination Area).",
      "Najważniejszą fizyczną barierą dla strażaków jest wóz blokujący (Blocking Apparatus — Engine lub Heavy Rescue), ustawiony przed strefą pracy (upstream) o jedną szerokość pasa więcej niż zajmują uszkodzone pojazdy (Lane+1), pod kątem 20–30° i z kołami skręconymi od strefy działań.",
      "Na drogach szybkiego ruchu i autostradach San Andreas samo postawienie kilku pachołków 5 metrów przed wrakiem jest nieskuteczne — przy prędkości 65–70 mph (ok. 105–112 km/h) samochód pokonuje 30 metrów w jedną sekundę!",
    ],
    purpose:
      "Odgrodzenie ratowników i poszkodowanych od czynnego ruchu drogowego, płynne skierowanie kierowców na otwarte pasy i zapobieganie wypadkom wtórnym (Secondary Crashes).",
    whenToUse: [
      "Każdy wypadek na drodze publicznej — niezależnie od pory dnia i natężenia ruchu.",
      "Zdarzenia na autostradach, mostach, w tunelach oraz za zakrętami (wymagane wydłużone ostrzeganie przed łukiem).",
      "Wspólne operacje SAFD z SAHP / LSSD / LSPD oraz służbą drogową (DOT / Caltrans).",
    ],
    equipment: [
      { name: "Ciężki wóz blokujący (Engine / Rescue) z tablicą Arrow Stick", note: "Podstawowa tarcza fizyczna w strefie buforowej" },
      { name: "Pachołki odblaskowe min. 28–36 cali (Traffic Cones)", note: "Standard MUTCD dla autostrad wymaga wysokich pachołków z podwójnym paskiem" },
      { name: "Dyski LED (Sequential LED Flares) / znaki ostrzegawcze", note: "Bezpieczna alternatywa dla flar pirotechnicznych przy wyciekach paliwa" },
      { name: "Kamizelki odblaskowe ANSI/ISEA 107/207 + latarki z nakładką", note: "Obowiązkowe dla każdego strażaka wystawiającego pachołki" },
    ],
    flowchart: {
      title: "Schemat 9.4: Budowa strefy zabezpieczenia drogi (TIM / MUTCD)",
      nodes: [
        { id: "n1", label: "Zajmij Blocking Position (Lane + 1, kąt 20°–30°)", type: "start", detail: "Wyłącz białe reflektory, włącz Arrow Stick kierujący w otwarty pas" },
        { id: "n2", label: "Czy na miejscu jest wyciek paliwa, gaz lub sucha trawa?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Stosuj WYŁĄCZNIE dyski LED i pachołki (ZAKAZ flar ogniowych!)", type: "warning", detail: "Flara pirotechniczna może zapalić opary paliwa lub zarośla" },
        { id: "n4", label: "Wystaw skos (Taper) z pachołków i/lub flar", type: "process", detail: "Rozstawiaj idąc TWARZĄ do nadjeżdżającego ruchu (lub za osłoną wozu)" },
        { id: "n5", label: "Wyznacz strefę pracy (Incident Space) i miejsce dla EMS", type: "process", detail: "Ambulans parkuje przed wrakiem od strony ucieczki (downstream)" },
        { id: "n6", label: "Przekaż kierowanie ruchem do LSPD / SAHP / DOT", type: "end", detail: "Monitoruj bufor i modyfikuj blokadę po zakończeniu extrication" },
      ],
    },
    steps: [
      {
        title: "Ustawienie wozu blokującego (Zero-Buffer Rule? Nie — Shadow/Buffer!)",
        desc: "Ustaw Engine przed wypadkiem w odległości ok. 15–30 m na drodze miejskiej oraz 30–45 m na autostradzie (w miarę możliwości i geometrii drogi). Jeśli wóz ma tylko 1 pas do obrony, zajmij dodatkowo kawałek pasa sąsiedniego („Lane + 1”), by zapewnić bezpieczną strefę drzwiową.",
      },
      {
        title: "Wyznaczenie skosu naprowadzającego (Taper)",
        desc: "Jeden strażak (często przy asekuracji wzrokowej drugiego — Spottera) idzie za osłoną pasa lub patrząc cały czas na nadjeżdżające auta i rozstawia pachołki ukośnie od krawędzi pasa zablokowanego ku pasowi otwartemu.",
      },
      {
        title: "Oznakowanie nocne i zakaz flar przy paliwie",
        desc: "W nocy używaj sekwencyjnych dysków LED. Tradycyjnych flar pirotechnicznych (incendiary flares) nie wolno nigdy kłaść w pobliżu wyciekającego paliwa, uszkodzonych zbiorników, zarośli w sezonie pożarowym ani materiałów HazMat.",
      },
      {
        title: "Rezygnacja z blokady dopiero na komendę IC",
        desc: "Wóz blokujący nie opuszcza swojej pozycji, dopóki wszyscy strażacy, poszkodowani i wraki nie znajdą się poza czynnym pasem ruchu lub policja/służba drogowa (DOT) nie przejmie zabezpieczenia.",
      },
    ],
    table: {
      caption: "Strefy zabezpieczenia drogi według standardu TIM / MUTCD",
      headers: ["Strefa", "Położenie względem wraków", "Główne zadanie", "Kto obsługuje"],
      rows: [
        ["Advance Warning", "Najdalej przed wypadkiem (upstream)", "Wczesne ostrzeżenie kierowców (znaki, radiowozy)", "SAHP / LSPD / DOT"],
        ["Transition (Taper)", "Skos pachołków przed wozem", "Płynne przeniesienie ruchu na wolny pas", "SAFD + policja"],
        ["Buffer Space", "Pusta przestrzeń między wozem a wrakiem", "Wchłonięcie ewentualnego wtórnego uderzenia", "Brak personelu! (No Entry)"],
        ["Incident / Work Space", "Bezpośrednio przy uszkodzonych autach", "Stabilizacja, cięcie, pomoc medyczna", "SAFD + EMS"],
        ["Termination", "Za miejscem zdarzenia (downstream)", "Parkowanie EMS i bezpieczny powrót ruchu", "EMS / Policja"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasady przetrwania na autostradzie (TIM Safety)",
      items: [
        "W strefie buforowej (Buffer Space) między wozem blokującym a wrakiem nie przebywa żaden strażak ani sprzęt — to strefa zgniotu.",
        "Podczas ustawiania i zbierania pachołków zawsze idź twarzą do nadjeżdżającego ruchu (never turn your back to traffic).",
        "Przy bardzo dużym natężeniu ruchu lub ograniczonej widoczności poproś policję o całkowite zatrzymanie ruchu (Full Freeway Closure / Rolling Roadblock).",
      ],
    },
    rpExample: {
      title: "Zabezpieczenie prawego pasa na Del Perro Freeway",
      dispatch: "Wypadek trzech pojazdów na Del Perro Freeway WB przed zjazdem Morningwood. Ruch bardzo gęsty.",
      radio: [
        "Engine 18: „Highway Command to SAHP on scene — we are keeping lanes 3 and 4 shut down with Engine 18 blocking upstream. Requesting your patrol unit 200 yards behind us for Advance Warning.”",
        "SAHP: „Copy Highway Command, 4-Adam-12 relocating upstream with rear amber lights and flares away from spill zone.”",
      ],
      narrative: [
        "Strażak z Engine 18 sprawdza, że pod jednym z aut rozlała się benzyna, więc rezygnuje z flar pirotechnicznych i wystawia w skosie 8 wysokich pachołków oraz pulsujące dyski LED.",
        "Drugi strażak obserwuje nadjeżdżające samochody (Traffic Spotter) i ostrzega gwizdkiem, gdy ciężarówka za późno zmienia pas.",
      ],
      rpNote: "Na schemacie `mvc_scene` w tym artykule przećwicz poprawną kolejność: advance warning → taper → wóz blokujący → strefa buforowa → wrak → karetka. Ten układ zawsze robi świetne wrażenie w trakcie interwencji RP.",
    },
    commonMistakes: [
      "Brak wolnej przestrzeni między wozem blokującym a strefą pracy (zbyt krótkie parkowanie).",
      "Rozpalanie flar ogniowych przy wycieku paliwa lub w suchej trawie.",
      "Zbieranie pachołków tyłem do nadjeżdżającego ruchu.",
      "Zbyt wczesne odblokowanie pasa, zanim ostatni ratownik i sprzęt opuszczą jezdnię.",
    ],
    relatedIds: ["cat09-dojazd-na-miejsce", "cat09-organizacja-miejsca", "cat09-wspolpraca-z-policja"],
    sourceIds: ["nfpa_1500", "fema_nims", "usfa", "safd_rp"],
  },

  {
    id: "cat09-organizacja-miejsca",
    categoryId: "cat-09",
    code: "9.5",
    title: "Organizacja miejsca zdarzenia (ICS / Sectors & Hot/Warm/Cold Zones)",
    shortTitle: "Organizacja miejsca",
    badge: "Dowodzenie • FEMA NIMS / ICS",
    standardType: "real",
    tags: ["ics", "strefy", "dowodzenie", "ic", "action circle", "staging", "accountability", "sektor"],
    summary:
      "Podział miejsca wypadku drogowego na strefy operacyjne (Action Circle / Inner & Outer Circle), ustanowienie dowódcy zdarzenia (IC) oraz przydzielenie jasnych ról: zabezpieczenie, stabilizacja, narzędzia hydrauliczne, opieka medyczna i bezpieczeństwo.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Nawet przy stosunkowo prostym wypadku dwóch samochodów brak jasnej struktury dowodzenia prowadzi do chaosu: pięciu ratowników jednocześnie próbuje rozmawiać z kierowcą, nikt nie pilnuje węża gaśniczego, a sprzęt leży pod kołami karetki.",
      "W systemie ICS (Incident Command System) pierwszy oficer na miejscu (zwykle kapitan pierwszego Engine) zakłada dowodzenie (establishes Command) i nadaje zdarzeniu czytelną nazwę (np. „Route 68 Command”). Przy większym zdarzeniu z wieloma pojazdami dowodzenie przejmuje Battalion Chief.",
      "W ratownictwie technicznym powszechnie stosuje się koncepcję koncentrycznych kręgów (Concentric Circles): krąg wewnętrzny (Inner Circle / Action Circle — ok. 3–5 m od wraku) przeznaczony jest wyłącznie dla zespołu tnącego i ratowników bezpośrednio przy pacjencie; krąg zewnętrzny (Outer Circle / Staging Area) służy do składowania sprzętu (Tool Staging) i grupowania zasobów.",
    ],
    purpose:
      "Utrzymanie porządku taktycznego, wykluczenie tłoku przy wraku (congestion) i zapewnienie jednoznacznej odpowiedzialności (Accountability) za każdego strażaka i każdy etap operacji.",
    whenToUse: [
      "Każde zdarzenie MVC wymagające pracy więcej niż jednego zastępu lub udziału innych służb (EMS, policja, holownik).",
      "Operacje ratownictwa technicznego (Extrication) z użyciem sprzętu hydraulicznego i wieloma poszkodowanymi.",
      "Wypadki z udziałem pojazdów ciężkich, autobusów lub materiałów niebezpiecznych.",
    ],
    equipment: [
      { name: "Tablica dowodzenia (Command Board) / notatnik ICS", note: "Ewidencja jednostek, czasów i stref" },
      { name: "Plandeka sprzętowa (Salvage Tarp / Tool Staging Mat)", note: "Wyznaczone miejsce na narzędzia w kręgu zewnętrznym" },
      { name: "Identyfikatory / kamizelki funkcyjne (IC, Safety, Extrication, Medical)", note: "Widoczne rozróżnienie ról na dużym zdarzeniu" },
      { name: "System ewidencji załogi (Accountability Tags / Passport)", note: "Śledzenie, kto pracuje w strefie wewnętrznej" },
    ],
    flowchart: {
      title: "Schemat 9.5: Podział ról i stref na miejscu MVC",
      nodes: [
        { id: "n1", label: "Pierwszy oficer ustanawia Command (nazwa od ulicy/drogi)", type: "start", detail: "Wyznacza wstępny plan działania (IAP) i przydziela kanał TAC" },
        { id: "n2", label: "Czy zdarzenie przekracza możliwości jednego zastępu?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Uruchom grupy: Extrication Group, Medical Group, Safety, Traffic", type: "warning", detail: "Rozważ Unified Command z SAHP/LSPD i przekazanie IC do Battalion Chief" },
        { id: "n4", label: "Prosty podział w załodze Engine: Officer=IC, Eng=Pump/Block, FF=Stabil/Med", type: "process", detail: "Każdy strażak zna dokładnie jedno przypisane zadanie" },
        { id: "n5", label: "Rozłóż Tool Staging (plandeka) i Trash/Debris Pile poza kręgiem pracy", type: "process", detail: "Wycięte drzwi i szyby odkładaj w jedno wyznaczone miejsce" },
        { id: "n6", label: "Prowadź stały nadzór (PAR / Accountability) do zakończenia akcji", type: "end", detail: "Przekaż polecenia zakończenia dopiero po weryfikacji obecności załogi" },
      ],
    },
    steps: [
      {
        title: "Ustanowienie IC i czytelnej nazwy zdarzenia",
        desc: "Przekaż krótki meldunek radiowy (Initial Size-Up & Command Transfer). Przykład: „Engine 18 assuming Route 68 Command”. Ustal jedną osobę odpowiedzialną za komunikację z Dispatch.",
      },
      {
        title: "Wyznaczenie Action Circle (Inner Zone) i Tool Staging",
        desc: "W odległości ok. 5 m od wraku wyznacz strefę wewnętrzną wyłącznie dla osób pracujących przy pojeździe. Rozłóż plandekę (Tool Staging) między wozem ratowniczym a wrakiem — tam wracają nieużywane nożyce, rozpory i kliny.",
      },
      {
        title: "Strefa odpadów i zdemontowanych elementów (Debris Dump / Salvage Pile)",
        desc: "Wyznacz jedno miejsce (najlepiej na poboczu poza drogą ewakuacji noszy), gdzie będą odkładane zdjęte drzwi, fragmenty dachu i zderzaki — nikt się o nie nie potknie.",
      },
      {
        title: "Wydzielenie grup funkcjonalnych przy dużym zdarzeniu",
        desc: "Na większym MVC wyznacz Extrication Group Supervisor (odpowiada za cięcie), Medical Group Supervisor (triage, leczenie, transport) oraz Traffic/Blocking Lead (koordynacja z policją).",
      },
    ],
    safety: {
      level: "warning",
      title: "Zasada jednego dowódcy w strefie cięcia",
      items: [
        "W jednym czasie tylko jeden dowódca (Extrication Officer) wydaje polecenia operatorom narzędzi hydraulicznych — podwójne komendy prowadzą do błędnego cięcia przy pacjencie.",
        "Narzędzia rzucone luzem na asfalt stwarzają ryzyko potknięcia i uszkodzenia węży hydraulicznych lub przewodów elektrycznych.",
        "Wszyscy obserwatorzy, policjanci niebiorący udziału w akcji i świadkowie muszą pozostać poza kręgiem zewnętrznym.",
      ],
    },
    rpExample: {
      title: "Uporządkowanie pracy Engine 18 i Rescue 18 przy zakleszczonym aucie",
      dispatch: "Engine 18 i Rescue 18 na miejscu czołowego zderzenia na Senora Freeway.",
      radio: [
        "Battalion 18: „Battalion 18 on scene, assuming Senora Command. Engine 18 Captain, you have Extrication Group. Medic 18, you have Medical Group.”",
        "Engine 18 Captain: „Copy, assuming Extrication Group. Rescue 18 setting up Tool Staging on passenger side tarp.”",
      ],
      narrative: [
        "Ratownicy nie tłoczą się wokół wraku — jeden rozkłada plandekę sprzętową w kręgu zewnętrznym, drugi zabezpiecza linię wodną/gaśnicę, a dwóch strażaków stabilizuje auto.",
        "Po odcięciu drzwi strażacy przenoszą je natychmiast na wydzielone miejsce składowania na poboczu, utrzymując czyste przejście dla noszy Medic 18.",
      ],
      rpNote: "Nawet na małym serwerze FiveM wprowadzenie pojęć `Action Circle`, `Tool Staging` i `Salvage Pile` porządkuje scenę i daje każdej osobie konkretną rolę do odegrania.",
    },
    commonMistakes: [
      "Tłok przy rozbitym samochodzie („wszyscy stoją i patrzą”, zamiast utrzymywać wolną strefę).",
      "Odkładanie ciężkich wyciętych drzwi lub nożyc na drodze odjazdu noszy.",
      "Jednoczesne wydawanie poleceń przez dwóch oficerów bez formalnego przekazania Command.",
      "Brak wydzielonego punktu dowodzenia widocznego dla przyjeżdżających później służb.",
    ],
    relatedIds: ["cat09-wspolpraca-z-ems", "cat09-wspolpraca-z-policja", "cat09-ratownictwo-techniczne"],
    sourceIds: ["fema_nims", "fema_ics_forms", "nfpa_1500", "safd_rp"],
  },

  {
    id: "cat09-rozpoznanie-poszkodowanych",
    categoryId: "cat-09",
    code: "9.6",
    title: "Rozpoznanie liczby poszkodowanych (Patient Count & Mechanism Search)",
    shortTitle: "Liczba poszkodowanych",
    badge: "Rozpoznanie • Ejected / Hidden",
    standardType: "real",
    tags: ["poszkodowani", "patient count", "ejected", "fotelik", "dziecko", "wyrzucenie", "poszukiwanie", "mci", "tic"],
    summary:
      "Procedura dokładnego ustalenia liczby poszkodowanych na miejscu wypadku drogowego — zarówno wewnątrz pojazdów, jak i poza nimi (osoby wyrzucone z pojazdu, piesi, pasażerowie w szoku oddalający się z miejsca zdarzenia).",
    photoId: "ems_triage_drill",
    basicInfo: [
      "Jednym z najgroźniejszych błędów na miejscu MVC jest przyjęcie liczby podanej w zgłoszeniu 911 za ostateczną. W silnych zderzeniach bocznych, czołowych i dachowaniach niezapięci pasażerowie (zwłaszcza dzieci) mogą zostać wyrzuceni z kabiny na kilkanaście–kilkadziesiąt metrów lub wpaść w zarośla, kanał odpływowy czy pod inne auto.",
      "Nawet jeśli świadkowie twierdzą, że „w aucie był tylko kierowca”, należy przeprowadzić celowane poszukiwanie wtórne wokół miejsca zdarzenia — szczególnie po zmroku, w deszczu, na terenach zalesionych (Blaine County, Paleto Forest) oraz wtedy, gdy w kabinie widoczne są ślady obecności innych osób (plecaki, torebki, buty dziecięce, foteliki, wiele telefonów, zgnieciony pas).",
      "Jeśli liczba poszkodowanych przekracza możliwości przybyłych karetek lub są ciężko ranni, dowódca niezwłocznie ogłasza wypadek masowy (MCI — Mass Casualty Incident) i uruchamia segregację START.",
    ],
    purpose:
      "Wykrycie wszystkich poszkodowanych w najkrótszym możliwym czasie i precyzyjne zamówienie wystarczającej liczby karetek BLS/ALS oraz ewentualnego śmigłowca (Air Ambulance).",
    whenToUse: [
      "Natychmiast podczas pierwszego obejścia 360° na każdym wypadku drogowym.",
      "Po każdym dachowaniu, uderzeniu o drzewo/słup lub kolizji z udziałem pojazdów wieloosobowych (van, bus, SUV).",
      "Gdy kierowca jest w ciężkim szoku, nieprzytomny lub odmawia/nie potrafi powiedzieć, czy jechał sam.",
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Niezastąpiona do wykrycia ciepła ciała w rowach i zaroślach w nocy" },
      { name: "Silne latarki taktyczne i reflektory masztowe wozu", note: "Dokładne przeszukanie pobocza i wnętrza kabiny" },
      { name: "Taśmy / tagi segregacyjne (Triage Tags)", note: "Przy liczbie poszkodowanych przekraczającej zasoby pierwszego EMS" },
    ],
    flowchart: {
      title: "Schemat 9.6: Weryfikacja liczby poszkodowanych na miejscu MVC",
      nodes: [
        { id: "n1", label: "Zlicz widocznych poszkodowanych wewnątrz pojazdów", type: "start", detail: "Sprawdź wszystkie rzędy siedzeń, bagażnik (SUV/hatchback) i przestrzeń na nogi" },
        { id: "n2", label: "Czy występują przesłanki dodatkowych osób (foteliki, bagaże, wybite szyby)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Przeszukaj teren w promieniu min. 15–30 m (krzaki, rowy, pod wrakami)", type: "warning", detail: "Użyj kamery termowizyjnej (TIC) i latarek; uwzględnij kierunek wyrzutu" },
        { id: "n4", label: "Przepytaj świadków i chodzących poszkodowanych (Walking Wounded)", type: "process", detail: "Zweryfikuj, czy nikt nie odszedł z miejsca w szoku" },
        { id: "n5", label: "Czy liczba rannych przekracza możliwości przybyłych karetek?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Ogłoś MCI i rozpocznij segregację START + zamów dodatkowe Medic/Air", type: "warning", detail: "Kieruj się do procedury 10.21" },
        { id: "n7", label: "Zamelduj ostateczną liczbę (Patient Count) do Dispatch i EMS", type: "end", detail: "Określ liczbę uwięzionych i ich przybliżony stan" },
      ],
    },
    steps: [
      {
        title: "Kontrola kabiny i bagażnika",
        desc: "Zajrzyj nie tylko na przednie i tylne fotele, ale też pod siedzenia, w miejsce na nogi (szczególnie u małych dzieci) oraz do otwartego/odkształconego bagażnika w pojazdach typu kombi, SUV i van.",
      },
      {
        title: "Poszukiwanie wskazówek (Clue Search)",
        desc: "Szukaj: fotelików dziecięcych, wózków, dodatkowych kurtek, telefonów, otwartych schowków, pęknięć na przedniej szybie (pajęczynka przed miejscem pasażera — Spidering) i zapiętych/rozerwanych pasów.",
      },
      {
        title: "Przeszukanie obszaru wokół wraku (Ejection Radius)",
        desc: "Przy dachowaniu lub wybitych szybach przeszukaj rów, krzaki, teren za barierą energochłonną i przestrzeń pod pojazdem w promieniu minimum 15–30 m. W nocy bezwzględnie użyj kamery termowizyjnej.",
      },
      {
        title: "Meldunek i korekta zasobów",
        desc: "Przekaż do Dispatch dokładny raport: ile osób ogółem, ilu chodzących, ilu wymagających extrication, ilu w stanie krytycznym (np. „Total 4 patients: 1 red trapped, 2 yellow, 1 green”).",
      },
    ],
    safety: {
      level: "warning",
      title: "Pamiętaj o osobach w szoku (Altered Mental Status)",
      items: [
        "Poszkodowani z urazem głowy lub w silnym stresie mogą odejść dziesiątki metrów od wraku, położyć się w rowie i stracić przytomność.",
        "Pusty fotelik dziecięcy wymaga weryfikacji: czy dziecko zostało odebrane wcześniej, czy wypadło z pojazdu — nigdy nie zakładaj tego bez potwierdzenia!",
        "Sprawdzając teren wzdłuż drogi, zawsze pozostawaj za osłoną lub pod nadzorem obserwatora ruchu.",
      ],
    },
    rpExample: {
      title: "Pusty fotelik dziecięcy po dachowaniu SUV-a w Blaine County",
      dispatch: "Engine 18 na miejscu dachowania SUV-a w rowie przy Cassidy Creek. Kierowca twierdzi, że jest sam, ale jest splątany.",
      radio: [
        "Engine 18: „Command to Dispatch — upgrading to 2 patients! Found an empty infant car seat in the rear and open side window. Crew sweeping drainage ditch with thermal camera. Medic 18 stand by, requesting Rescue 18 and second ambulance.”",
      ],
      narrative: [
        "Strażak zaglądający przez wybitą tylną szybę zauważa odpięty fotelik dziecięcy oraz dziecięcą zabawkę na błocie obok pojazdu.",
        "Ratownik z TIC przeczesuje zarośla 20 metrów w kierunku lotu pojazdu i odnajduje poszkodowane dziecko, podczas gdy inny sprawdza, czy nie doszło do wyrzucenia w drugą stronę.",
      ],
      rpNote: "Tego typu wątek jest doskonałym testem czujności w FiveM RP — sprawdzenie wnętrza i otoczenia daje pełny realizm i pozwala uniknąć przeoczenia ukrytej ofiary.",
    },
    commonMistakes: [
      "Uwierzenie w pierwszym momencie osobie w szoku, która mówi „jechałem sam”.",
      "Brak sprawdzenia przestrzeni pod przewróconym samochodem i w zaroślach.",
      "Niesprawdzenie pęknięcia szyby po stronie pasażera (często wskazuje na niezapiętego pasażera).",
      "Brak wczesnego ogłoszenia MCI i zbyt późne zamówienie kolejnych karetek.",
    ],
    relatedIds: ["cat09-ocena-bezpieczenstwa", "cat09-wypadki-wielopojazdowe", "cat09-wypadki-autobusow"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1670", "safd_rp"],
  },

  {
    id: "cat09-ocena-zagrozen",
    categoryId: "cat-09",
    code: "9.7",
    title: "Ocena zagrożeń na miejscu wypadku (Hazards: Fuel, SRS, Electricity, HazMat)",
    shortTitle: "Ocena zagrożeń",
    badge: "Zagrożenia • Paliwo / SRS / WN",
    standardType: "real",
    tags: ["zagrożenia", "paliwo", "airbag", "srs", "poduszki", "linie energetyczne", "gaz", "lpg", "akumulator", "hazmat"],
    summary:
      "Szczegółowa identyfikacja i neutralizacja typowych zagrożeń wtórnych w wypadkach drogowych: wycieków paliwa i płynów, nieodpalonych poduszek powietrznych i napinaczy (SRS), instalacji 12 V / LPG / CNG, zerwanych linii energetycznych oraz ładunków HazMat.",
    photoId: "ev_fire_hazard",
    basicInfo: [
      "Nowoczesny samochód nie jest już prostą metalową skorupą — to skomplikowany zespół zbiorników paliwa, instalacji 12 V (oraz wysokiego napięcia w EV/HEV), gazowych siłowników maski/bagażnika, pirotechnicznych ładunków poduszek powietrznych (SRS — Supplemental Restraint System) oraz materiałów kompozytowych.",
      "Każde z tych źródeł energii stanowi śmiertelne zagrożenie dla ratownika i poszkodowanego podczas cięcia karoserii lub podnoszenia pojazdu. Wystarczy przecięcie ukrytego generatora poduszki kurtynowej lub iskra przy wyciekającej benzynie.",
      "W USA podstawową zasadą przygotowania wraku jest „Peel and Peek” — przed cięciem każdego słupka (A, B, C, D) zdejmujemy plastikowe osłony wnętrza, aby sprawdzić, gdzie znajdują się ukryte ładunki pirotechniczne, kable wysokiego napięcia oraz wzmocnienia ze stali borowej.",
    ],
    purpose:
      "Rozpoznanie i wyeliminowanie (lub odizolowanie) źródeł ognia, eksplozji, porażenia prądem oraz niekontrolowanego wystrzału poduszek zanim rozpoczną się działania hydrauliczne.",
    whenToUse: [
      "Każde zdarzenie MVC z uszkodzeniem mechanicznym, przeciekiem płynów lub planowanym użyciem narzędzi ratowniczych.",
      "Wypadki z udziałem słupów energetycznych, skrzynek gazowych, pojazdów LPG/CNG, hybryd i elektryków.",
      "Kolizje pojazdów dostawczych i ciężarówek przewożących nieoznaczone lub oznaczone ładunki niebezpieczne.",
    ],
    equipment: [
      { name: "Rozwinięta linia gaśnicza (1.75\" Charged Line) lub gaśnica proszkowa/pianowa", note: "Zawsze gotowa w trybie „Standby Protection” podczas cięcia" },
      { name: "Klucze izolowane / szczypce do akumulatora 12 V", note: "Odłącz najpierw biegun ujemny (minus / czarny)" },
      { name: "Sorbenty / poduszki uszczelniające (Spill Kit)", note: "Ograniczenie rozlewu paliwa i płynów do kanalizacji burzowej" },
      { name: "Detektor wielogazowy + lornetka (dla tablic DOT/ERG)", note: "Identyfikacja wycieków LPG/CNG i ładunków HazMat z bezpiecznej odległości" },
      { name: "Narzędzie do zdejmowania tapicerki (Trim Tool) + osłony na poduszki", note: "Technika Peel and Peek przed cięciem słupków" },
    ],
    flowchart: {
      title: "Schemat 9.7: Neutralizacja zagrożeń przed ratownictwem technicznym",
      nodes: [
        { id: "n1", label: "Zidentyfikuj główne zagrożenia (360°)", type: "start", detail: "Paliwo, linie WN, gaz/LPG, SRS, akumulator, HazMat" },
        { id: "n2", label: "Czy na wraku leżą przewody energetyczne lub trwa wyciek HazMat?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "ZAKAZ PODEJŚCIA! Ustaw strefę izolacji i wezwij Utility Co. / HazMat", type: "warning", detail: "Sprawdź tabliczki DOT/ERG z lornetki, stań z wiatrem (upwind)" },
        { id: "n4", label: "Czy wycieka paliwo lub wydobywa się dym?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Zabezpiecz naładowaną linię wodną/pianową + sorbent (bez flar!)", type: "process", detail: "Priorytet: ochrona pacjenta i zapobieganie zapłonowi" },
        { id: "n6", label: "Odłącz zasilanie 12 V (minus pierwszy) i sprawdź SRS (Peel & Peek)", type: "process", detail: "Pamiętaj o kondensatorze SRS (może podtrzymywać napięcie do kilkunastu minut)" },
        { id: "n7", label: "Zagrożenia zabezpieczone — dopuść do cięcia i dostępu", type: "end", detail: "Utrzymuj stałą gotowość gaśniczą (Fire Standby)" },
      ],
    },
    steps: [
      {
        title: "Gotowość gaśnicza (Protective Hose Line)",
        desc: "Przy wycieku paliwa, zapachu gazu lub przed cięciem metalu rozwiń linię 1.75\" (naładowaną wodą lub pianą) i wyznacz strażaka z gotową prądownicą. Dla drobnych sytuacji miej przynajmniej gaśnicę proszkową ABC pod ręką.",
      },
      {
        title: "Odłączenie akumulatora 12 V (z uwzględnieniem komfortu pacjenta!)",
        desc: "Najpierw wyłącz zapłon i otwórz elektryczne szyby/drzwi, jeśli jeszcze działają (może to ułatwić dostęp!). Następnie przetnij lub odkręć najpierw biegun ujemny (–), potem dodatni (+), zabezpieczając końcówki przed stykiem z masą.",
      },
      {
        title: "Neutralizacja ryzyka poduszek powietrznych (SRS / Rule of 5-10-20)",
        desc: "Zasada bezpieczeństwa przed nieodpalonymi poduszkami (orientacyjnie dla dystansu od poduszki): zachowuj dystans ok. 5 cali (~13 cm) od kurtyny bocznej, 10 cali (~25 cm) od poduszki kierowcy i 20 cali (~50 cm) od dużej poduszki pasażera. Nie kładź narzędzi ani głowy w strefie jej rozwinięcia; przed cięciem słupków zastosuj „Peel & Peek”.",
      },
      {
        title: "Kontrola LPG/CNG, siłowników maski i tablic HazMat",
        desc: "Sprawdzaj korek wlewu, spód auta i bagażnik pod kątem naklejek LPG/CNG/EV. Nie przecinaj siłowników gazowych maski i bagażnika ani kolumny kierownicy. W przypadku ciężarówki zawsze najpierw sprawdź z daleka tablice DOT/ERG (np. pomarańczowe romby).",
      },
    ],
    table: {
      caption: "Najczęstsze zagrożenia w MVC i wymagana reakcja SAFD",
      headers: ["Zagrożenie", "Jak rozpoznać", "Czego NIE robić", "Prawidłowe działanie"],
      rows: [
        ["Zerwana linia WN", "Kabel na aucie, iskry, łuk, palący się asfalt", "Nie dotykać auta ani ziemi w pobliżu; nie polewać wodą", "Izolacja, Utility Co., jeśli pacjent musi wyjść — skok obunóż"],
        ["Wyciek benzyny / oleju", "Zapach, kałuża pod zbiornikiem, tęczowa plama", "Brak flar ogniowych i narzędzi iskrzących", "Naładowana linia pianowa/wodna, sorbent, odcięcie 12 V"],
        ["Nieodpalona poduszka SRS", "Napis AIRBAG/SRS na kierownicy, desce, słupkach", "Nie cięcie w strefie generatora gazu, nie wkładanie głowy przed nią", "Odłącz 12 V, Peel & Peek, zasada 5-10-20"],
        ["LPG / CNG / EV", "Naklejki na szybie/wlewie, pomarańczowe przewody (EV)", "Nie ciąć pomarańczowych kabli ani zbiornika gazu", "Monitor gazowy / procedura EV (9.18)"],
        ["Ładunek HazMat", "Tablice DOT, nieznany dym/zapach, beczki", "Nie wchodzić bez rozpoznania ERG i ochrony", "Z wiatrem (upwind), lornetka, wezwanie HazMat"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasada Peel & Peek i opóźnione zadziałanie SRS",
      items: [
        "Odłączenie akumulatora 12 V nie rozładowuje natychmiast kondensatora systemu poduszek powietrznych — w zależności od marki może on podtrzymywać energię od kilku sekund do nawet 15–30 minut.",
        "Nie przecinaj nigdy pojemników pod ciśnieniem (siłowniki maski, klapy bagażnika, amortyzatory zderzaka, cylindry napinaczy pasów) — mogą wystrzelić jak pocisk.",
      ],
    },
    rpExample: {
      title: "Zabezpieczenie wraku z nieodpaloną poduszką kurtynową przed cięciem słupka B",
      dispatch: "Uderzenie boczne, pacjent uwięziony. Poduszka czołowa nie wystrzeliła.",
      radio: [
        "Rescue 18 FF: „Extrication Lead, battery negative is cut and secured. Caution — driver front airbag and side curtain are still live. Performing Peel and Peek on B-pillar.”",
        "Engine 18 FF: „Copy, charged 1.75 line standing by on passenger side for fire protection.”",
      ],
      narrative: [
        "Przed przyłożeniem nożyc hydraulicznych strażak odrywa plastikową listwę słupka B i odsłania metalowy cylinder generatora gazu poduszki kurtynowej.",
        "Przesuwa miejsce cięcia o 15 cm niżej poza strefę cylindra, a drugi strażak w tym czasie asekuruje strefę prądownicą gaśniczą.",
      ],
      rpNote: "Pokazanie zasady `Peel and Peek` i odłączania najpierw bieguna ujemnego akumulatora to jeden z najbardziej autentycznych elementów amerykańskiego ratownictwa technicznego w RP.",
    },
    commonMistakes: [
      "Natychmiastowe cięcie słupka B bez zdjęcia tapicerki (ryzyko przecięcia generatora kurtyny powietrznej!).",
      "Odłączenie najpierw klemy dodatniej (+) metalowym kluczem — ryzyko zwarcia do karoserii.",
      "Brak strażaka z gotową linią wodną / gaśnicą przy wycieku paliwa.",
      "Stawianie flar ogniowych w pobliżu rozlanego paliwa.",
    ],
    relatedIds: ["cat09-wypadki-ev", "cat09-sprzet-hydrauliczny", "cat09-ratownictwo-techniczne"],
    sourceIds: ["nfpa_1500", "nfpa_1670", "dot_erg", "safd_rp"],
  },

  {
    id: "cat09-wspolpraca-z-ems",
    categoryId: "cat-09",
    code: "9.8",
    title: "Współpraca z EMS (Fire–EMS Coordination at MVC)",
    shortTitle: "Współpraca z EMS",
    badge: "Koordynacja • Unified Patient Care",
    standardType: "hybrid",
    tags: ["ems", "medic", "karetka", "ambulans", "współpraca", "extrication", "load and go", "stay and play", "patient care"],
    summary:
      "Zasady ścisłej współpracy między zespołami ratownictwa technicznego SAFD (Suppression/Extrication) a personelem medycznym (EMT/Paramedic). Płynny przepływ informacji o mechanizmie urazu i stanie pacjenta decyduje o wyborze między pilnym wydobyciem (Rapid Extrication) a spokojnym cięciem (Controlled Extrication).",
    photoId: "veh_ambulance",
    basicInfo: [
      "W systemach straży pożarnej w USA (takich jak LAFD czy LACoFD) zdecydowana większość strażaków posiada jednocześnie uprawnienia EMT, a część jest paramedykami (Firefighter/Paramedic). Mimo to na miejscu wypadku role muszą być rozdzielone: zespół techniczny skupia się na stabilizacji i cięciu stali, podczas gdy zespół medyczny skupia się na ocenie i stabilizacji pacjenta.",
      "Najważniejszym pytaniem, jakie dowódca extrication zadaje ratownikowi medycznemu zaraz po uzyskaniu pierwszego kontaktu z poszkodowanym (First Contact / Patient Access), jest: „Czy to pacjent stabilny (Controlled Extrication — ok. 15–25 min), czy niestabilny/krytyczny (Rapid/Crash Extrication — natychmiastowe wyciągnięcie)?”.",
      "Bezpieczeństwo zawsze jest wspólne: żaden ratownik EMS nie wchodzi do niestabilnego auta bez zgody zespołu technicznego, a żaden strażak nie tnie blachy bez założenia ochrony na pacjenta (Hard/Soft Protection) i potwierdzenia od ratownika w środku.",
    ],
    purpose:
      "Zapewnienie maksymalnej jakości opieki medycznej podczas uwalniania poszkodowanego i skrócenie czasu od zdarzenia do przekazania pacjenta w centrum urazowym (Trauma Center — koncepcja „Golden Period”).",
    whenToUse: [
      "Każdy wypadek drogowy, w którym występują osoby ranne lub uwięzione i zaangażowany jest ambulans (BLS/ALS).",
      "Sytuacje wymagające podjęcia decyzji o szybkim wydobyciu (np. masywne krwawienie, NZK, pogarszający się oddech lub nadciągający pożar).",
      "Transport krytycznych pacjentów wymagający eskorty lub lądowiska dla śmigłowca (Air Ambulance / LZ).",
    ],
    equipment: [
      { name: "Zestaw ochrony pacjenta (Hard Shield / Soft Blanket / Rescue Mask)", note: "Osłona przed szkłem, odłamkami i hałasem podczas cięcia" },
      { name: "Kołnierz ortopedyczny (C-Collar) i deska/nosze podbierakowe (Scoop)", note: "Przygotowane przez EMS jeszcze w trakcie cięcia" },
      { name: "Zestaw urazowy BLS (opatrunki, staza CAT, tlen) / ALS (dla Paramedic)", note: "Natychmiastowy dostęp po otwarciu drzwi" },
      { name: "Płynna komunikacja na jednym kanale TAC", note: "Komendy „Cutting! / Quiet!” między EMS i operatorami narzędzi" },
    ],
    flowchart: {
      title: "Schemat 9.8: Współpraca zespołu Extrication z EMS na MVC",
      nodes: [
        { id: "n1", label: "Stabilizacja pojazdu i pierwsze otwarcie drogi dostępu", type: "start", detail: "Wyznaczenie jednego ratownika (Internal Medic) do wejścia przy pacjencie" },
        { id: "n2", label: "Szybka ocena XABCDE / stanu pacjenta przez EMS", type: "process", detail: "Zatrzymaj masywne krwawienie, uspokajaj pacjenta, chroń drogi oddechowe" },
        { id: "n3", label: "Czy pacjent jest krytyczny (niestabilny) lub rośnie zagrożenie pożarem?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "RAPID EXTRICATION — minimalna ilość cięć, natychmiastowe wydobycie", type: "warning", detail: "Priorytet to życie, nie perfekcyjne zachowanie kręgosłupa podczas pożaru/NZK" },
        { id: "n5", label: "CONTROLLED EXTRICATION — planowane zdjęcie drzwi/dachu", type: "process", detail: "Komfortowa przestrzeń do ewakuacji ze Spinal Motion Restriction (SMR)" },
        { id: "n6", label: "Załóż osłonę pacjenta (Hard/Soft) przed każdym cięciem i zbiciem szyby", type: "process", detail: "Zapowiedz głośno: „Glass breaking!” / „Spreading!”" },
        { id: "n7", label: "Wspólna ewakuacja na nosze i przekazanie MIST do zespołu transportowego", type: "end", detail: "Poinformuj o mechanizmie urazu i deformacji kabiny (intrusion)" },
      ],
    },
    steps: [
      {
        title: "Bezpieczne wprowadzenie pierwszego ratownika medycznego (Patient Care FF/EMT)",
        desc: "Po ustabilizowaniu pojazdu i otwarciu choćby małego dostępu (np. tylnych drzwi) wchodzi jeden ratownik w kasku i rękawicach (z ochroną oczu). Zaczyna ocenę XABCDE, tamuje krwawienie i trzyma pacjenta za głowę lub zakłada kontakt słowny.",
      },
      {
        title: "Ustalenie planu wydobycia (Rapid vs Controlled)",
        desc: "EMS przekazuje oficerowi technicznemu: stan pacjenta, urazy i czas dostępny na działanie. Na tej podstawie wybiera się albo pełne zdjęcie dachu/boku (Controlled), albo natychmiastowe wyciągnięcie (Rapid).",
      },
      {
        title: "Synchronizacja hałasu, cięcia i ochrony pacjenta",
        desc: "Przed każdym zbiciem szyby lub cięciem słupka operator mówi głośno komendę (np. „Szkło!” / „Tniemy słupek A!”), a ratownik w środku zakłada pacjentowi twardą tarczę (Hard Shield) lub koc i zasłania jego oczy i drogi oddechowe.",
      },
      {
        title: "Informacja o mechanizmie urazu (Mechanism of Injury — MOI)",
        desc: "Ratownik techniczny przekazuje do ambulansu szczegóły ważne dla szpitala: czy kierownica była zgięta, jaka była głębokość wgniecenia (intrusion), czy pasy były zapięte i czy szybę zbiła głowa pacjenta.",
      },
    ],
    safety: {
      level: "warning",
      title: "Granica kompetencji i ochrona ratownika w kabinie",
      items: [
        "Wchodząc do wraku, ratownik EMS/EMT musi mieć pełne PPE strażackie lub odpowiednie zabezpieczenie przed szkłem i ostrym metalem (kask, okulary, rękawice ochronne na medycznych).",
        "W razie nagłego zatrzymania krążenia lub pożaru pojazdu NIE czekaj na idealne usunięcie dachu — przejdź do Rapid Extrication.",
        "Tylko Paramedic (ALS) wykonuje procedury inwazyjne (wkłucia IV/IO, zaawansowane drogi oddechowe, leki ACLS). Firefighter/EMT realizuje wyłącznie czynności BLS.",
      ],
    },
    rpExample: {
      title: "Wspólne ustalenie Rapid Extrication z Medic 18",
      dispatch: "Uderzenie w drzewo na Baytree Canyon Rd. Kierowca uwięziony za nogi, dym wydobywa się spod maski.",
      radio: [
        "Medic 18 (Paramedic): „Extrication Lead, patient is altered with heavy bleeding from left thigh and agonal breathing. Requesting Rapid Extrication now — we can’t wait for full roof removal!”",
        "Engine 18 Captain: „Copy, switching to Rapid. Rescue 18 dash roll on driver side only — Engine 18 keep hose ready on hood!”",
      ],
      narrative: [
        "Zespół techniczny rezygnuje z estetycznego zdjęcia całego dachu i wykonuje jedno szybkie otwarcie drzwi oraz odciągnięcie deski (Dash Roll), aby Medic 18 mogło wyciągnąć pacjenta.",
        "W międzyczasie EMT zakłada opaskę uciskową (tourniquet) przez okno i chroni pacjenta twardą osłoną na czas otwierania drzwi.",
      ],
      rpNote: "W FiveM RP jasna decyzja między `Controlled` a `Rapid Extrication` świetnie oddaje realia medycyny ratunkowej i współdziałania straży z EMS.",
    },
    commonMistakes: [
      "Wchodzenie ratowników medycznych bez kasku i okularów ochronnych do wraku w trakcie cięcia.",
      "Cięcie słupków i wybijanie szyb bez ostrzeżenia pacjenta i założenia twardej/miękkiej osłony.",
      "Spędzanie 25 minut na „idealnym” zdjęciu dachu u pacjenta, który ma zatrzymanie krążenia lub narastający wstrząs.",
      "Brak przekazania informacji o wgnieceniu kabiny (intrusion) lub niezapiętych pasach do zespołu szpitalnego.",
    ],
    relatedIds: ["cat09-dostep-do-poszkodowanego", "cat09-ewakuacja-poszkodowanych", "cat10-wypadki-komunikacyjne"],
    sourceIds: ["nhtsa_ems", "nfpa_1670", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat09-wspolpraca-z-policja",
    categoryId: "cat-09",
    code: "9.9",
    title: "Współpraca z policją (LE / SAHP / LSPD / LSSD Coordination)",
    shortTitle: "Współpraca z policją",
    badge: "Unified Command • Bezpieczeństwo i Ruch",
    standardType: "hybrid",
    tags: ["policja", "sahp", "lspd", "lssd", "ruch", "unified command", "dowody", "śledztwo", "agresja"],
    summary:
      "Podział kompetencji oraz zasady współpracy straży pożarnej z organami ścigania (SAHP na autostradach, LSPD w mieście, LSSD w hrabstwie). Policja odpowiada za ruch drogowy, porządek publiczny i dochodzenie; SAFD odpowiada za ratowanie życia, gaszenie i ratownictwo techniczne.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Na większości poważnych wypadków drogowych SAFD współpracuje ramię w ramię z policją (Law Enforcement — w San Andreas: SAHP, LSPD, LSSD). Na drogach szybkiego ruchu i autostradach za zarządzanie ruchem i śledztwo po wypadku odpowiada zazwyczaj patrol autostradowy (odpowiednik kalifornijskiego CHP — SAHP).",
      "Podział ról opiera się na modelu Unified Command (Zjednoczone Dowodzenie): dowódca straży kieruje działaniami ratowniczo-gaśniczymi i bezpieczeństwem technicznym (Life Safety & Incident Stabilization), natomiast dowódca policji odpowiada za kierowanie ruchem, zamykanie pasów, zabezpieczenie świadków, ochronę dowodów oraz bezpieczeństwo w przypadku osób agresywnych lub pod wpływem środków odurzających.",
      "Ważnym elementem profesjonalnej współpracy jest poszanowanie śladów kryminalistycznych (wypadek śmiertelny, ucieczka z miejsca zdarzenia — Hit & Run, pościg). Oczywiście ratowanie życia ma zawsze bezwzględne pierwszeństwo nad zabezpieczeniem dowodów.",
    ],
    purpose:
      "Usprawnienie koordynacji na scenie, zapobieganie konfliktom kompetencyjnym, bezpieczne zamykanie pasów ruchu oraz ochrona strażaków przed agresywnymi uczestnikami zdarzenia.",
    whenToUse: [
      "Każdy wypadek na drodze publicznej z udziałem policji.",
      "Wypadki po pościgu policyjnym, z podejrzeniem DUI (jazda pod wpływem) lub z osobami agresywnymi.",
      "Wypadki śmiertelne (Fatality Investigation), w których policja będzie dokumentować dokładną pozycję pojazdów i ślady.",
    ],
    equipment: [
      { name: "Wspólna łączność lub łącznik (Liaison / Face-to-Face UC)", note: "Ustalenie jednego punktu Unified Command przy aucie dowódcy" },
      { name: "Flary LED / pachołki do przekazania policji", note: "SAHP/LSPD często utrzymuje blokadę po odjeździe SAFD" },
      { name: "Radiostacja na kanale taktycznym (TAC)", note: "Przekazywanie próśb o zamknięcie zjazdu lub zatrzymanie ruchu" },
    ],
    flowchart: {
      title: "Schemat 9.9: Podział zadań SAFD i Policji (Unified Command)",
      nodes: [
        { id: "n1", label: "Przybycie obu służb — szybki kontakt Face-to-Face oficerów", type: "start", detail: "Przedstawienie się i ustalenie osoby dowodzącej (Unified Command)" },
        { id: "n2", label: "Czy na miejscu występuje agresor, broń lub aktywne zagrożenie kryminalne?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Stage Away! SAFD czeka w bezpiecznej odległości do „Scene Secure” od policji", type: "warning", detail: "Nigdy nie wchodź na miejsce niezabezpieczone taktycznie!" },
        { id: "n4", label: "Podziel zadania: SAFD=Ratowanie/Pożar; LE=Ruch/Świadkowie/Dowody", type: "process", detail: "Policja zamyka pasy za wozem blokującym SAFD (Advance Warning)" },
        { id: "n5", label: "Czy to wypadek śmiertelny / śledztwo? (Major Collision Investigation)", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "W miarę możliwości nie niszcz niepotrzebnie śladów (lecz życie jest #1)", type: "process", detail: "Informuj policję, co zostało przesunięte lub przecięte podczas ratowania" },
        { id: "n7", label: "Przekaż zabezpieczenie drogi policji i zakończ działania SAFD", type: "end", detail: "Potwierdź przez radio przed zdjęciem blokady Engine" },
      ],
    },
    steps: [
      {
        title: "Kontakt bezpośredni (Unified Command Check-In)",
        desc: "Dowódca SAFD podchodzi do sierżanta lub pierwszego funkcjonariusza policji, ustala wspólne stanowisko i przekazuje potrzeby: „Potrzebujemy zamknięcia obu pasów północnych i odsuniecie gapiów poza krąg zewnętrzny”.",
      },
      {
        title: "Kontrola ruchu i gapiów przez Policję",
        desc: "Policja przejmuje rolę wczesnego ostrzegania (Advance Warning), blokuje wjazdy/zjazdy z autostrady i utrzymuje ciekawskich świadków z dala od sprzętu hydraulicznego i strefy medycznej.",
      },
      {
        title: "Współpraca w sytuacjach śledczych i DUI",
        desc: "Jeśli kierowca jest pod wpływem alkoholu, narkotyków lub po pościgu, poproś policjanta o asystę przy drzwiach ambulansu (security). Wypadki śmiertelne dokumentuj: przed usunięciem zwłok lub wycięciem elementu skonsultuj się z oficerem dochodzeniowym, chyba że trwa ratowanie innej żywej osoby.",
      },
      {
        title: "Bezpieczne przekazanie miejsca (Handover to LE)",
        desc: "Po zakończeniu ratownictwa i neutralizacji zagrożeń poinformuj policję o rozlanym płynie, odłączonych akumulatorach i stanie wraku. Zdejmuj wóz blokujący dopiero wtedy, gdy policja wyraźnie potwierdzi gotowość przejęcia blokady.",
      },
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo przy zdarzeniach kryminalnych i pościgach",
      items: [
        "Wypadek po pościgu policyjnym lub zgłoszenie z użyciem broni wymaga wyczekiwania w bezpiecznym punkcie (Staging) aż policja potwierdzi przez radio: „Scene is secure for Fire/EMS”.",
        "Jeśli w trakcie ratowania poszkodowanego znajdziesz przy nim broń palną lub podejrzany przedmiot — nie dotykaj go! Spokojnie poinformuj najbliższego policjanta.",
        "Nie przesuwaj pojazdu po wypadku śmiertelnym ani nie zacieraj śladów opon, jeśli nie jest to konieczne do uratowania życia.",
      ],
    },
    rpExample: {
      title: "Współpraca SAFD z SAHP po karambolu na autostradzie",
      dispatch: "Wypadek po krótkim pościgu na Route 68. Policja prosi o wsparcie Fire/EMS po potwierdzeniu zabezpieczenia podejrzanego.",
      radio: [
        "SAHP: „SAHP 4-Adam-12 to Fire — suspect is in custody, weapon secured. Scene is safe for SAFD entry. Two lanes blocked westbound.”",
        "Engine 18: „Copy, Engine 18 moving in from Staging. Requesting your patrol unit hold traffic on the Harmony on-ramp until extrication clears.”",
      ],
      narrative: [
        "Engine 18 czekało 200 metrów wcześniej na znak od policji, zanim podjechało do rozbitego auta z podejrzanym.",
        "Po wejściu na miejsce kapitan ustala z sierżantem SAHP, że policja zamknie wjazd z boku, a strażacy podczas wycinania drzwi nie ruszają leżącej na ziemi łuski ani torby poza strefą cięcia.",
      ],
      rpNote: "Dobre `Unified Command` między SAFD a LSPD/SAHP podnosi jakość gry obu frakcji i zapobiega irytującym sporom „kto tu rządzi”.",
    },
    commonMistakes: [
      "Wjazd straży wprost na miejsce wypadku po pościgu lub strzelaninie przed komunikatem „Scene Secure”.",
      "Brak rozmowy dowódców — policja otwiera pas ruchu zanim strażacy schowają narzędzia.",
      "Bezmyślne deptanie lub wrzucanie przedmiotów do strefy dowodowej w wypadku śmiertelnym.",
      "Wdawanie się w kłótnie z agresywnym kierowcą zamiast wycofania się i wezwania wsparcia LE.",
    ],
    relatedIds: ["cat09-zabezpieczenie-drogi", "cat09-organizacja-miejsca", "cat09-zakonczenie-interwencji"],
    sourceIds: ["fema_nims", "nfpa_1500", "safd_rp"],
  },

  {
    id: "cat09-stabilizacja-pojazdow",
    categoryId: "cat-09",
    code: "9.10",
    title: "Stabilizacja pojazdów (Vehicle Stabilization: 4-Point, Side, Roof)",
    shortTitle: "Stabilizacja pojazdów",
    badge: "Ratownictwo • NFPA 1670 / 2500",
    standardType: "real",
    tags: ["stabilizacja", "kliny", "cribbing", "struts", "step chocks", "dachowanie", "bok", "koła", "zawieszenie"],
    summary:
      "Techniki unieruchomienia uszkodzonych pojazdów przed wejściem ratowników i rozpoczęciem cięcia: na kołach (Four-Point Cribbing), na boku (Side-Resting z podporami/struts) oraz na dachu (Roof-Resting). Stabilizacja chroni pacjenta przed wtórnym urazem i ratowników przed zmiażdżeniem.",
    photoId: "vehicle_stabilization",
    basicInfo: [
      "Każdy pojazd stojący na kołach jest w rzeczywistości niestabilny — jego zawieszenie ugina się przy każdym ruchu ratownika w środku i może gwałtownie osiąść po przebiciu opony lub obciążeniu. Pojazd leżący na boku może przewrócić się na ratowników jednym silnym szarpnięciem drzwi.",
      "Zasada w ratownictwie technicznym brzmi: „Stabilize Before You Enter”. Najpierw blokujemy koła i podpieramy progi/konstrukcję (tzw. 4-point stabilization lub box/step cribbing), tworząc sztywną więź z podłożem. Nawet przy małej kolizji pamiętaj o przestawieniu biegu w pozycję PARK (P), zaciągnięciu hamulca ręcznego i wyłączeniu zapłonu.",
      "Do stabilizacji aut na boku i na dachu stosuje się rozpieracze/podpory ratownicze (Stabilization Struts, np. Res-Q-Jack / Paratech) spięte pasami napinającymi (ratchet straps) oraz schodkowe kliny (Step Chocks). Nigdy nie wchodzimy pod nieustabilizowany samochód!",
    ],
    purpose:
      "Całkowite wyeliminowanie niekontrolowanego ruchu pojazdu w pionie, poziomie i na boki przed wejściem EMS oraz pracą ciężkimi narzędziami hydraulicznymi.",
    whenToUse: [
      "Zawsze przed rozpoczęciem ratownictwa technicznego (Extrication) lub wejściem ratownika do kabiny.",
      "Pojazd na kołach (z uszkodzonym zawieszeniem, na skarpie, po uderzeniu w krawężnik).",
      "Pojazd na boku (Side-Resting) oraz pojazd na dachu (Roof-Resting).",
      "Pojazd zawieszony na barierze, innym samochodzie lub na krawędzi skarpy (dodatkowe kotwiczenie linowe/wyciągarką).",
    ],
    equipment: [
      { name: "Kliny schodkowe (Step Chocks) i klocki drewniane/kompozytowe (Cribbing)", note: "Standardowo po 2–4 szt. pod każdy samochód osobowy" },
      { name: "Kliny pod koła (Wheel Chocks)", note: "Blokują toczenie się pojazdu do przodu i do tyłu" },
      { name: "Podpory stabilizacyjne (Stabilization Struts / Paratech)", note: "System trójkąta stabilizacyjnego dla aut na boku i dachu" },
      { name: "Pasy z napinaczem (Ratchet Straps) i łańcuchy/haki", note: "Kotwiczenie podstaw podpór oraz zabezpieczenie na skarpie" },
    ],
    flowchart: {
      title: "Schemat 9.10: Dobór metody stabilizacji w zależności od pozycji pojazdu",
      nodes: [
        { id: "n1", label: "Oceń pozycję pojazdu i nachylenie podłoża", type: "start", detail: "Sprawdź: na kołach, na boku, na dachu, na skarpie lub na innym aucie?" },
        { id: "n2", label: "Czy pojazd stoi stabilnie na wszystkich 4 kołach na płaskim?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "PARK + hamulec ręczny + kliny pod koła + Step Chocks (4 punkty)", type: "process", detail: "Wyłącz zapłon; opcjonalnie spuść powietrze z opon dopiero po podparciu" },
        { id: "n4", label: "Czy pojazd leży na boku (Side-Resting)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Podeprzyj stroną dachu i podwozia (Struts + pasy napinające + kliny)", type: "warning", detail: "Twórz trójkąt podparcia po obu stronach; nie stój w strefie przewrotu!" },
        { id: "n6", label: "Pojazd na dachu / skarpie: kliny w szczelinę maska-słupki + Struts + lina kotwicząca", type: "warning", detail: "Przy skarpie najpierw zakotwicz liną lub wyciągarką do stałego punktu" },
        { id: "n7", label: "Wykonaj „Shake Test” i monitoruj stabilizację przy każdym cięciu", type: "end", detail: "Dociągaj kliny na bieżąco po zmianie ciężaru i zdjęciu drzwi" },
      ],
    },
    steps: [
      {
        title: "Stabilizacja pojazdu na kołach (Four-Point Cribbing)",
        desc: "Zablokuj koła klinami od przodu i tyłu (Wheel Chocks), włącz bieg „P” i hamulec postojowy. Podłóż kliny schodkowe (Step Chocks) w czterech punktach pod progami (blisko słupków A i B/C), by przenieść ciężar z zawieszenia na podłoże. Nie podkładaj klinów pod plastikowe nakładki ani akumulator EV!",
      },
      {
        title: "Stabilizacja pojazdu na boku (Side-Resting)",
        desc: "Pracuj od strony dachu i podwozia, NIGDY nie stój pod zwisającą stroną przed jej podparciem. Wbij kliny pod krawędź dachu i słupek, a następnie ustaw podpory (Struts) po obu stronach (w kształt litery V/trójkąta) i zepnij ich podstawy pasem z podwoziem pojazdu.",
      },
      {
        title: "Stabilizacja pojazdu na dachu (Roof-Resting)",
        desc: "Zwróć uwagę na pustą przestrzeń między maską/klapą bagażnika a słupkami — tam wsuń kliny schodkowe i drewniane klocki (cribbing), aby pojazd nie kołysał się na owalnym dachu. Jeśli słupki są zgniecione, dodaj skośne podpory (Struts) zapobiegające zapadnięciu.",
      },
      {
        title: "Zasada „Shake Test” i korygowanie klinów (Chock Monitoring)",
        desc: "Po założeniu stabilizacji wykonaj lekkie sprawdzenie stabilności (Shake Test). Podczas wycinania drzwi, dachu czy wyjścia pacjenta ciężar auta się zmienia — wyznacz strażaka odpowiedzialnego za bieżące dobijanie klinów (Capture the Progress).",
      },
    ],
    table: {
      caption: "Porównanie metod stabilizacji pojazdów",
      headers: ["Pozycja pojazdu", "Główne ryzyko", "Zalecana metoda", "Kluczowe elementy"],
      rows: [
        ["Na kołach (Upright)", "Toczenie się, uginanie zawieszenia", "Wheel Chocks + 4-punktowe Step Chocks", "P + ręczny + kliny pod progi"],
        ["Na boku (Side-Resting)", "Nagłe przewrócenie na ratownika", "Dual-side Struts + pasy napinające + kliny", "Strefa bez wejścia przed zakotwiczeniem"],
        ["Na dachu (Roof-Resting)", "Zgniecenie słupków, bujanie na dachu", "Kliny przy słupkach A/C + podpory skośne", "Dodatkowa ochrona przestrzeni życiowej"],
        ["Na skarpie / zawieszony", "Zsunięcie lub upadek w przepaść", "Kotwiczenie linowe/wyciągarka (2 punkty) + Struts", "Punkt stały: drzewo/ciężki wóz"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasady bezpieczeństwa przy stabilizacji",
      items: [
        "W pojazdach elektrycznych (EV) i hybrydowych kategorycznie nie wkładaj klinów ani podnośników pod obudowę akumulatora wysokiego napięcia w podłodze — opieraj je wyłącznie o wzmocnione progi (lift points).",
        "Przebijanie opon (deflating tires) wykonuj tylko po podparciu auta klinami i wyłącznie z boku, z dala od zaworu — nigdy jako jedyną metodę stabilizacji.",
        "Podczas stabilizacji pojazdu na skarpie zawsze używaj dwóch niezależnych linii zabezpieczających (lina robocza + lina asekuracyjna).",
      ],
    },
    rpExample: {
      title: "Stabilizacja sedana leżącego na boku na zakręcie Tongva Hills",
      dispatch: "Pojazd po wypadnięciu z łuku leży na boku kierowcy przy skarpie. W środku słychać krzyk kierowcy.",
      radio: [
        "Rescue 18 FF: „Extrication Lead, vehicle resting on driver side, slope leaning downhill. Deploying two Paratech struts on roof side and two on undercarriage, tied back with ratchet straps.”",
        "Engine 18 Captain: „Copy, nobody enters the cabin until Rescue calls vehicle stabilized!”",
      ],
      narrative: [
        "Strażacy ustawiają się po bezpiecznych końcach auta (od strony maski i bagażnika), klinują dół konstrukcji i rozkładają po dwie podpory teleskopowe spięte pasami.",
        "Po wykonaniu krótkiego testu drgań (`Shake Test`) oficer ogłasza „Stabilizacja zakończona — dostęp dozwolony” i ratownik EMS wchodzi przez tylną klapę lub wycięty dach.",
      ],
      rpNote: "Opisywanie w RP rozkładania podpór `Struts`, spinania ich pasami (`ratchet straps`) i blokowania kół przed podejściem pacjenta bardzo podnosi autentyzm akcji.",
    },
    commonMistakes: [
      "Wejście do leżącego na boku pojazdu zanim zostanie podparty podporami.",
      "Podkładanie klinów pod miękkie plastikowe nakładki zderzaków lub baterię EV.",
      "Zapomnienie o zaciągnięciu hamulca ręcznego i wrzuceniu biegu „P” w aucie na kołach.",
      "Brak dobijania klinów w trakcie cięcia i wyjmowania ciężkich elementów karoserii.",
    ],
    relatedIds: ["cat09-ratownictwo-techniczne", "cat09-sprzet-hydrauliczny", "cat09-dostep-do-poszkodowanego"],
    sourceIds: ["nfpa_1670", "nfpa_1001", "usfa", "safd_rp"],
  },

  {
    id: "cat09-ratownictwo-techniczne",
    categoryId: "cat-09",
    code: "9.11",
    title: "Ratownictwo techniczne — przegląd procesu (Extrication Overview)",
    shortTitle: "Ratownictwo techniczne",
    badge: "Extrication • NFPA 1670 / 2500",
    standardType: "real",
    tags: ["extrication", "ratownictwo techniczne", "uwięzieni", "pin-in", "golden hour", "etapy", "kolejność"],
    summary:
      "Kompletna filozofia i kolejność operacyjna ratownictwa technicznego w wypadkach drogowych (Vehicle Extrication) według amerykańskiego modelu 6 etapów. Kluczowa zasada: „Uwalniamy samochód od pacjenta, a nie wyciągamy pacjenta z samochodu na siłę”.",
    photoId: "traffic_accident_extrication",
    basicInfo: [
      "Ratownictwo techniczne (Auto Extrication / Vehicle Rescue) to zespół skoordynowanych czynności mających na celu bezpieczne otwarcie i powiększenie przestrzeni wokół uwięzionego poszkodowanego bez pogarszania jego obrażeń. Nowoczesna myśl taktyczna opiera się na zasadzie: „Take the car away from the patient, not the patient out of the car”.",
      "Standardowy przebieg operacji extrication dzieli się w USA na 6 logicznych kroków (często w praktyce wykonywanych równolegle przez doświadczony zespół): 1) Zabezpieczenie i Size-Up, 2) Stabilizacja, 3) Neutralizacja zagrożeń, 4) Zarządzanie szkłem (Glass Management), 5) Właściwy dostęp i tworzenie przestrzeni (Disentanglement / Space Creation), 6) Ewakuacja i zakończenie.",
      "W odróżnieniu od filmów akcji prawdziwe extrication nie polega na bezcelowym niszczeniu każdej blachy. Najpierw zawsze sprawdzamy najprostsze rozwiązanie („Try Before You Pry”): czy drzwi można otworzyć klamką od wewnątrz lub odblokować zamek.",
    ],
    purpose:
      "Uporządkowanie sekwencji działań ratowniczych tak, by uwolnienie uwięzionej osoby odbyło się bezpiecznie, szybko i z maksymalną ochroną jej kręgosłupa oraz funkcji życiowych.",
    whenToUse: [
      "Osoba zakleszczona w zdeformowanym pojeździe (Pin-In / Entrapment).",
      "Brak możliwości bezpiecznego wydobycia pacjenta zwykłymi drzwiami ze względu na ciężkie urazy (potrzeba szerokiego dostępu do SMR).",
      "Sytuacje, w których stan medyczny lub zagrożenie pożarem wymaga użycia narzędzi technicznych.",
    ],
    equipment: [
      { name: "Zestaw narzędzi hydraulicznych (Nożyce, Rozpieracz, Cylinder)", note: "Podstawa Disentanglement (patrz art. 9.12)" },
      { name: "Zestaw do stabilizacji (Step Chocks, Struts, pasy)", note: "Etap obowiązkowy przed cięciem" },
      { name: "Punktak / zbijak do szyb + piła do szyb klejonych (Glass Master)", note: "Glass Management" },
      { name: "Osłona twarda/miękka dla pacjenta (Hard/Soft Protection)", note: "Zawsze między ostrzem/szkłem a ciałem poszkodowanego" },
    ],
    flowchart: {
      title: "Schemat 9.11: 6 etapów operacji Extrication (SAFD)",
      nodes: [
        { id: "n1", label: "1. Scene Safety & 360° Size-Up", type: "start", detail: "Ruch, prąd, paliwo, liczba rannych, decyzja IC" },
        { id: "n2", label: "2. Stabilizacja + 3. Kontrola zagrożeń (12V, SRS, Fire Standby)", type: "process", detail: "Pamiętaj: „Stabilize before you enter”" },
        { id: "n3", label: "4. Try Before You Pry — czy zwykłe drzwi otwierają się bez narzędzi?", type: "decision", yesTo: "n6", noTo: "n4" },
        { id: "n4", label: "5. Glass Management + Peel & Peek + Cięcie/Rozpieranie", type: "warning", detail: "Usunięcie drzwi, słupka B, dachu lub Dash Roll (wg stanu EMS)" },
        { id: "n5", label: "Ochrona pacjenta podczas każdego cięcia i kontrola stabilizacji", type: "process", detail: "Komunikacja z EMS na pokładzie" },
        { id: "n6", label: "6. Ewakuacja z udziałem EMS i przekazanie na nosze", type: "end", detail: "Następnie zbiórka sprzętu i kontrola miejsca" },
      ],
    },
    steps: [
      {
        title: "Plan A i Plan B (Always Have a Backup)",
        desc: "Oficer extrication formułuje od razu dwa plany: np. Plan A — zdjęcie drzwi kierowcy i pełne odsunięcie boku (Sidewall Removal), Plan B — zdjęcie dachu (Roof Removal) w przypadku zablokowanych obu boków. Jeśli stan pacjenta nagle się pogorszy, przechodzisz natychmiast do szybkiego wyciągnięcia (Rapid).",
      },
      {
        title: "Try Before You Pry i Glass Management",
        desc: "Zawsze najpierw pociągnij za klamkę drzwi (również z drugiej strony!). Dopiero jeśli to zawiedzie, usuwaj przeszkadzające szyby — hartowane (boczne) zabezpiecz taśmą lub zbić punktakiem na zewnątrz, a klejoną przednią (laminated) wytnij piłą ręczną (Glass Master) z ochroną oczu i dróg oddechowych pacjenta.",
      },
      {
        title: "Tworzenie przestrzeni (Space Creation / Disentanglement)",
        desc: "Wybieraj minimalną liczbę cięć potrzebnych do wygodnego i bezpiecznego wyjścia pacjenta: usunięcie drzwi (Door Removal), pełnego boku (B-Pillar / Side Removal), podniesienie deski rozdzielczej (Dash Lift / Dash Roll) lub całkowite zdjęcie dachu (Total Roof Removal).",
      },
      {
        title: "Oczyszczenie ostrych krawędzi (Sharp Edge Protection)",
        desc: "Na każde przecięte zakończenie słupka lub karoserii załóż gruby ochraniacz (Edge Guard / koc/kawałek starego węża), zanim przełożysz obok niego pacjenta lub ratownika medycznego.",
      },
    ],
    safety: {
      level: "warning",
      title: "Dlaczego chronimy pył szklany i ostre krawędzie?",
      items: [
        "Cięcie klejonej szyby przedniej (laminated windshield) uwalnia drobny pył szklany — wszyscy w strefie muszą mieć okulary ochronne, a pacjent powinien mieć zakryte usta/oczy.",
        "Nie przecinaj wzmocnionych słupków ze stali borowej/UHSS byle czym — oceniaj grubość i wykorzystuj odpowiednie miejsca cięcia zgodnie z kartami ratowniczymi (Rescue Sheet).",
        "Stale utrzymuj ochronę krawędzi cięcia (Edge Guards) — świeżo przecięty słupek potrafi rozciąć skafander, rękawicę i skórę pacjenta.",
      ],
    },
    rpExample: {
      title: "Plan A i Plan B przy zgniecionym boku po zderzeniu na autostradzie",
      dispatch: "Uwięziony kierowca po uderzeniu w bok pojazdu. Drzwi kierowcy całkowicie wgniecione.",
      radio: [
        "Engine 18 Captain: „Extrication Plan A is driver-side wall removal — doors and B-pillar off. Plan B is total roof flap if dash intrusion stops patient movement. Crew executing Try Before You Pry on passenger side first.”",
      ],
      narrative: [
        "Strażak z Rescue 18 sprawdza klamkę od strony pasażera — drzwi otwierają się bez problemu! Dzięki temu ratownik EMS natychmiast wchodzi środkiem do pacjenta (Immediate Access), podczas gdy zespół techniczny tnie zgniecione drzwi kierowcy.",
        "Po cięciu słupków na wszystkie ostre krawędzie zakładane są żółte osłony (Edge Guards).",
      ],
      rpNote: "Zasada `Try Before You Pry` oraz zabezpieczanie ostrych krawędzi to detale, które natychmiast odróżniają przemyślany opis akcji od przypadkowego „tniemy wszystko naraz”.",
    },
    commonMistakes: [
      "Rozpoczynanie cięcia hydraulicznego zanim ktokolwiek sprawdził zwykłą klamkę.",
      "Brak usunięcia szkła i pozostawienie nieosłoniętych ostrych krawędzi przeciętych słupków.",
      "Brak wypracowania Planu B na wypadek pogorszenia się stanu medycznego pacjenta.",
      "Wciąganie ciężkiego sprzętu do kabiny tuż przy twarzy niezabezpieczonego poszkodowanego.",
    ],
    relatedIds: ["cat09-stabilizacja-pojazdow", "cat09-sprzet-hydrauliczny", "cat09-dostep-do-poszkodowanego"],
    sourceIds: ["nfpa_1670", "nfpa_1001", "usfa", "safd_rp"],
  },

  {
    id: "cat09-sprzet-hydrauliczny",
    categoryId: "cat-09",
    code: "9.12",
    title: "Sprzęt hydrauliczny (Hydraulic Rescue Tools — „Jaws of Life”)",
    shortTitle: "Sprzęt hydrauliczny",
    badge: "Narzędzia • NFPA 1936",
    standardType: "real",
    tags: ["hydraulika", "jaws of life", "nożyce", "cutter", "rozpieracz", "spreader", "ram", "cylinder", "combi", "holmatro", "hurst"],
    summary:
      "Budowa, zastosowanie i zasady bezpiecznej obsługi ciężkiego sprzętu hydraulicznego (nożyce, rozpieracze, cylindry/ramy, narzędzia Combi — systemy przewodowe i akumulatorowe eDRAULIC). Prawidłowa technika cięcia pod kątem 90° zapobiega uszkodzeniu ostrzy i zagrożeniu dla ratownika.",
    photoId: "hydraulic_rescue_tool",
    basicInfo: [
      "W amerykańskiej straży pożarnej potoczną nazwą zestawu hydraulicznego jest „Jaws of Life” (szczęki życia), choć technicznie obejmuje on cztery odrębne narzędzia zgodne ze standardem NFPA 1936: nożyce (Cutters), rozpieracz (Spreaders), rozpieracz kolumnowy/cylinder (Telescoping Ram) oraz narzędzie kombinowane (Combi Tool).",
      "Coraz więcej nowoczesnych jednostek (również w Kalifornii i w realiach Station 18) wykorzystuje narzędzia akumulatorowe (eDRAULIC / Cordless Battery Rescue Tools), które nie wymagają ciągnięcia węży od agregatu i pozwalają szybko pracować na skarpie lub z dala od wozu. W starszych lub najcięższych zestawach wciąż stosuje się pompy hydrauliczne z przewodami wysokiego ciśnienia.",
      "Nowoczesne samochody mają wzmocnienia z ultrawytrzymałej stali borowej (UHSS / Boron Steel) w słupkach A/B i progach — dlatego kluczowy jest prawidłowy kąt cięcia (90° do materiału) oraz obserwacja, czy ostrza nie zaczynają się skręcać (twisting).",
    ],
    purpose:
      "Bezpieczne i skuteczne wykorzystanie narzędzi hydraulicznych do otwierania drzwi, usuwania dachu oraz odpychania deski rozdzielczej bez ryzyka poślizgu, uszkodzenia sprzętu lub zranienia pacjenta.",
    whenToUse: [
      "Zdeformowane drzwi, zablokowane zamki, wgniecione słupki i progi.",
      "Konieczność zdjęcia dachu lub przeprowadzenia Dash Lift / Dash Roll.",
      "Uwalnianie osób przygniecionych przez ciężkie elementy pojazdu (wspólnie z poduszkami pneumatycznymi i klinami).",
    ],
    equipment: [
      { name: "Nożyce hydrauliczne (Cutter)", note: "Tną słupki, zawiasy i rurki — wyłącznie pod kątem 90°" },
      { name: "Rozpieracz (Spreader)", note: "Do otwierania szczelin, wyrywania zamków (popping locks) i podnoszenia" },
      { name: "Cylinder rozpierający (Hydraulic Ram)", note: "Do odpychania deski rozdzielczej (Dash Roll) — wymaga stabilnego podparcia!" },
      { name: "Narzędzie Combi + piła szablasta (Reciprocating Saw)", note: "Wszechstronne narzędzie do ciasnych miejsc i stali" },
      { name: "Agregat / baterie zapasowe + pełne PPE (kask z przyłbicą)", note: "Zawsze miej co najmniej jedną zapasową baterię na plandece" },
    ],
    flowchart: {
      title: "Schemat 9.12: Bezpieczna praca narzędziem hydraulicznym",
      nodes: [
        { id: "n1", label: "Wybierz narzędzie (Cutter / Spreader / Ram / Combi)", type: "start", detail: "Sprawdź sprawność, ciśnienie/baterię i pełne PPE operatora" },
        { id: "n2", label: "Wykonaj „Peel & Peek” + sprawdź osłonę pacjenta (Hard Shield)", type: "warning", detail: "Upewnij się, że nie tniesz generatora SRS, baterii ani kabla HV" },
        { id: "n3", label: "Ustaw ostrza pod kątem 90° do ciętego elementu (głęboko w gardle nożyc)", type: "process", detail: "Stań z boku narzędzia — nigdy między narzędziem a wrakiem!" },
        { id: "n4", label: "Czy narzędzie zaczyna się skręcać (twisting) lub zsuwać?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "NATYCHMIAST PRZERWIJ, cofnij szczęki, przestaw kąt lub zmień miejsce", type: "warning", detail: "Skręcone ostrza mogą pęknąć i wyrzucić odłamki jak szrapnel!" },
        { id: "n6", label: "Kontroluj ruch odciętej blachy (nie pozwól jej opaść na pacjenta)", type: "process", detail: "Drugi strażak stabilizuje drzwi lub dach" },
        { id: "n7", label: "Zabezpiecz krawędź (Edge Guard) i odłóż narzędzie na Tool Staging", type: "end", detail: "Szczęki zawsze zamknięte (Closed Tips) po odłożeniu" },
      ],
    },
    steps: [
      {
        title: "Obsługa nożyc (Cutter) — zasada 90 stopni",
        desc: "Wprowadzaj metal jak najgłębiej w gardło ostrzy (nie tnij samymi końcówkami — tip cutting osłabia narzędzie). Ustaw narzędzie idealnie prostopadle (90°). Kiedy słupek zaczyna pękać, nie siłuj się z narzędziem — jeśli ostrza się przekrzywiają, natychmiast rozewrzyj i ustaw od nowa.",
      },
      {
        title: "Obsługa rozpieracza (Spreader) — Purchase Point",
        desc: "Aby otworzyć zakleszczone drzwi, najpierw utwórz punkt zaczepienia (Purchase Point), np. zaginając krawędź błotnika lub wsuwając końcówki w szczelinę przy zamku/zawiasach. Nie chwytaj palcami między szczękami a blachą (zawsze trzymaj za uchwyt i pałąk).",
      },
      {
        title: "Obsługa cylindra (Ram) — mocne oparcie podstawy",
        desc: "Podczas odpychania deski (Dash Roll) podstawa cylindra musi być solidnie oparta o wzmocniony próg (Rocker Panel / B-Pillar Base) — używaj wsporników (Ram Support). Zawsze sprawdzaj na bieżąco, czy podstawa nie wgniata się w miękką podłogę i czy głowica nie zsuwa się w stronę pacjenta.",
      },
      {
        title: "Odkładanie narzędzi i higiena pracy",
        desc: "Po użyciu końcówki nożyc/rozpieracza pozostawiaj przymknięte (nie zostawiaj ich szeroko rozwartych na ziemi). Nigdy nie nieś włączonego narzędzia trzymając palec na spuście. Odkładaj je wyłącznie na plandekę sprzętową (Tool Staging).",
      },
    ],
    table: {
      caption: "Główne narzędzia hydrauliczne NFPA 1936 i ich zadania",
      headers: ["Narzędzie", "Nazwa USA", "Główne zastosowanie", "Zasada bezpieczeństwa"],
      rows: [
        ["Nożyce", "Cutter", "Cięcie słupków A/B/C, zawiasów, kierownicy", "Kąt 90°, głębokie osadzenie, Peel & Peek"],
        ["Rozpieracz", "Spreader", "Otwieranie drzwi, wyrywanie zamków, podnoszenie", "Nie chwytaj za szczęki; stań poza strefą odbicia"],
        ["Cylinder", "Hydraulic Ram", "Odpychanie deski (Dash Roll), podpieranie", "Wzmocniona podstawa (Ram Support), pełna asekuracja"],
        ["Kombi", "Combi Tool", "Cięcie i rozpieranie jednym narzędziem (mały ciężar)", "Dobry do pierwszego wejścia; słabszy na UHSS"],
      ],
    },
    safety: {
      level: "danger",
      title: "Niebezpieczeństwo wysokiego ciśnienia i pękających ostrzy",
      items: [
        "Przewodowe narzędzia hydrauliczne pracują pod ogromnym ciśnieniem (często ok. 700 bar / 10 000 psi). Przeciek węża może wstrzyknąć płyn pod skórę (ciężki uraz!) — nigdy nie sprawdzaj wycieku gołą ręką!",
        "Stal borowa w nowoczesnych autach potrafi gwałtownie strzelić (snap) — noś opuszczoną przyłbicę lub gogle ochronne.",
        "Nie stawaj między narzędziem a blachą (Crush Zone) — w razie uślizgu narzędzie gwałtownie odbija w stronę operatora.",
      ],
    },
    rpExample: {
      title: "Bezpieczne odcięcie drzwi kierowcy nożycami eDRAULIC",
      dispatch: "Drzwi zakleszczone po uderzeniu w bok. Zespół Rescue 18 pracuje narzędziami akumulatorowymi.",
      radio: [
        "Rescue 18 FF: „Tools hot on driver side. Cutting lower hinge — hard shield on patient!”",
        "Rescue 18 FF2: „Holding door weight, clear to cut.”",
      ],
      narrative: [
        "Operator ustawia akumulatorowe nożyce prostopadle do dolnego zawiasu, głęboko w szczękach. Kiedy zauważa lekkie skręcenie ostrza, natychmiast zwalnia spust i poprawia kąt.",
        "Drugi strażak podtrzymuje ciężkie drzwi, by po przecięciu nie opadły na nogi operatora, po czym odnosi je do strefy Salvage Pile.",
      ],
      rpNote: "Nawet drobny realizm — np. nazwanie nożyc `Cutter`, wspomnienie baterii zapasowej czy komendy `Tools hot!` — sprawia, że scena w FiveM RP brzmi jak prawdziwa relacja z LAFD.",
    },
    commonMistakes: [
      "Cięcie „na siłę” gdy nożyce zaczynają się skręcać i zsuwać po słupku.",
      "Cięcie samymi końcówkami ostrzy (tip cutting).",
      "Opieranie cylindra (Ram) o cienką blachę podłogi zamiast wzmocnionego progu.",
      "Stawanie bezpośrednio za narzędziem lub między narzędziem a kabiną pacjenta.",
    ],
    relatedIds: ["cat09-ratownictwo-techniczne", "cat09-dostep-do-poszkodowanego", "cat09-ocena-zagrozen"],
    sourceIds: ["nfpa_1670", "nfpa_1001", "safd_rp"],
  },

  {
    id: "cat09-dostep-do-poszkodowanego",
    categoryId: "cat-09",
    code: "9.13",
    title: "Dostęp do poszkodowanego (Patient Access Techniques)",
    shortTitle: "Dostęp do poszkodowanego",
    badge: "Taktyka • Access & Space Creation",
    standardType: "real",
    tags: ["dostęp", "patient access", "drzwi", "dach", "dash roll", "szyba", "b-pillar", "sidewall", "third door"],
    summary:
      "Przegląd najczęstszych technik uzyskiwania szybkiego i bezpiecznego dostępu do poszkodowanego: od prostego otwarcia drzwi i wybicia tylnej szyby po usunięcie boku (Sidewall Removal), konwersję „trzecich drzwi”, zdjęcie dachu (Roof Removal) oraz odciągnięcie deski rozdzielczej (Dash Roll).",
    photoId: "traffic_accident_extrication",
    basicInfo: [
      "Dostęp do poszkodowanego dzieli się na dwa etapy: szybki dostęp medyczny (Rapid Access — często wystarczą nieuszkodzone drzwi przeciwne lub tylne okno, by ratownik EMT wszedł i ocenił XABCDE) oraz dostęp ewakuacyjny (Space Creation — wystarczająco duże okno robocze, by bezpiecznie wyciągnąć pacjenta bez wyginania jego kręgosłupa).",
      "Wybór techniki zależy od rodzaju deformacji, typu pojazdu (2-drzwiowe coupe, sedan, SUV, van) oraz decyzji EMS (Controlled vs Rapid Extrication). Nowoczesne słupki B i dachy wymagają zaplanowania kolejności cięć jeszcze przed przyłożeniem narzędzi.",
      "W samochodach 2-drzwiowych bez tylnych drzwi często stosuje się tzw. Third Door Conversion — wycięcie tylnego boku zaraz za słupkiem B, aby ratownik EMS miał wygodne miejsce za fotelem pacjenta do utrzymania osi głowy (C-spine) i wyjęcia go po desce.",
    ],
    purpose:
      "Stworzenie możliwie szerokiego i bezpiecznego otworu do zaopatrzenia oraz wydobycia pacjenta przy minimalnej liczbie ryzykownych cięć.",
    whenToUse: [
      "W każdym wypadku, w którym drzwi przy pacjencie nie otwierają się ręcznie.",
      "Gdy zakleszczone nogi lub kierownica uniemożliwiają wyjęcie pacjenta (konieczny Dash Lift/Roll).",
      "W wypadkach dachowań i zderzeń bocznych z głębokim wgnieceniem drzwi (side intrusion).",
    ],
    equipment: [
      { name: "Zbijak do szyb / piła Glass Master + taśma ochronna", note: "Szybkie wejście przez nieuszkodzone okno po drugiej stronie" },
      { name: "Nożyce, rozpieracz i cylinder (Ram)", note: "Dobór zależny od techniki: drzwi, bok, dach, deska" },
      { name: "Hard Shield / miękka osłona pacjenta", note: "Obowiązkowa przed wybiciem szyby lub cięciem" },
      { name: "Ochraniacze ostrych krawędzi (Edge Guards)", note: "Zakładane na każdy odcięty słupek przed wejściem EMS" },
    ],
    flowchart: {
      title: "Schemat 9.13: Dobór techniki dostępu do poszkodowanego",
      nodes: [
        { id: "n1", label: "Spróbuj „Try Before You Pry” (wszystkie drzwi + bagażnik)", type: "start", detail: "Wyślij pierwszego EMT przez najłatwiejszy otwór po stabilizacji" },
        { id: "n2", label: "Czy nogi/miednica są uwięzione pod deską rozdzielczą?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Usuń drzwi + wykonaj Relief Cuts + Dash Roll/Lift (cylinder Ram)", type: "warning", detail: "Uwaga na podstawę cylindra (Ram Support) i pedały przy nogach!" },
        { id: "n4", label: "Czy wymaga szerokiego wyjęcia osiowego (SMR) i oba boki są ciasne?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Zdejmij dach (Total Roof Removal lub Roof Flap)", type: "process", detail: "Kluczowe w zgniecionych autach i przy dachowaniach" },
        { id: "n6", label: "Zdejmij drzwi lub cały bok (B-Pillar / Sidewall Removal / Third Door)", type: "process", detail: "Najczęstsza technika w autach osobowych" },
        { id: "n7", label: "Załóż Edge Guards i przekaż czyste przejście zespołowi EMS", type: "end", detail: "Weryfikuj brak ostrych odłamków pod fotelem" },
      ],
    },
    steps: [
      {
        title: "Door Removal (zdjęcie drzwi)",
        desc: "Po otwarciu punktu zaczepienia rozpieraczem (Purchase Point) lub cięciu od strony zawiasów, odchyl drzwi w stronę przodu lub wyłam zamek i wytnij oba zawiasy. Jedna osoba zawsze podtrzymuje drzwi, aby nie spadły.",
      },
      {
        title: "Sidewall Removal (usunięcie całego boku ze słupkiem B)",
        desc: "W autach 4-drzwiowych usuń obie pary drzwi lub połącz je łańcuchem/taśmą, przetnij słupek B przy dachu i przy progu (po Peel & Peek!). Uzyskujesz ogromny bok roboczy dla wyjęcia na nosze lub deskę.",
      },
      {
        title: "Roof Removal / Roof Flap (zdjęcie lub odchylenie dachu)",
        desc: "Wykonaj Glass Management (szyba przednia i tylna), przetnij pasy bezpieczeństwa, sprawdź SRS w słupkach i odetnij słupki A, B, C (i D w SUV). Przy Roof Flap nie tniesz tylnych słupków — robisz nacięcie w dachu i odchylasz go do tyłu, zabezpieczając pasem.",
      },
      {
        title: "Dash Lift / Dash Roll (odpychanie deski rozdzielczej)",
        desc: "Usuń drzwi przednie, wykonaj cięcie uwalniające (Relief Cut) u podstawy słupka A przy progu i oprzyj cylinder (Ram) o wzmocnioną podstawę słupka B/progu. Rozpieraj powoli w górę i do przodu, cały czas obserwując nogi i stopy poszkodowanego.",
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapki przy dostępie",
      items: [
        "W przypadku pasażera uwięzionego za nogi (Dash Entrapment) sprawdź wcześniej, czy naciśnięcie pedału lub ruch kolumny nie przygniecie stopy podczas odpychania deski.",
        "Nie przecinaj nigdy zapiętego pasa bezpieczeństwa nad wiszącym do góry nogami pacjentem (dachowanie) — najpierw podeprzyj pacjenta od spodu (2 ratowników lub deska)!",
        "Uważaj na elementy dachowe w samochodach z szyberdachem i kurtynami powietrznymi — zawsze Peel & Peek.",
      ],
    },
    rpExample: {
      title: "Dash Roll po czołowym zderzeniu na Great Ocean Highway",
      dispatch: "Kierowca ma uwięzione obie nogi pod cofniętą deską rozdzielczą. Pozostała część ciała jest stabilna, brak pożaru.",
      radio: [
        "Engine 18 Captain: „Plan A: driver door removal, lower A-pillar relief cut, then Ram for dash roll. Patient protected with hard shield and oxygen applied by Medic 18.”",
      ],
      narrative: [
        "Ratownicy najpierw zdejmują drzwi kierowcy i wykonują cięcie uwalniające u dołu słupka A. Następnie zakładają Ram Support na próg i powoli wypychają deskę o kilkanaście centymetrów do przodu.",
        "Medic 18 informuje, że nogi pacjenta są już całkowicie wolne — zespół zatrzymuje cylinder, zakłada Edge Guards i rozpoczyna ewakuację.",
      ],
      rpNote: "Opis `Relief Cut` + `Dash Roll` za pomocą `Hydraulic Ram` to złoty standard RP dla wypadków czołowych.",
    },
    commonMistakes: [
      "Odcięcie pasa bezpieczeństwa w aucie na dachu zanim ktokolwiek podtrzymał pacjenta (pacjent spada głową na dach!).",
      "Próba wykonania Dash Roll bez wykonania cięcia uwalniającego (Relief Cut) u podstawy słupka A.",
      "Brak osłony pacjenta przy usuwaniu szyby przedniej (pył szklany w oczach i drogach oddechowych).",
      "Pozostawienie ostrych kikutów słupków B lub A bez Edge Guards.",
    ],
    relatedIds: ["cat09-ratownictwo-techniczne", "cat09-sprzet-hydrauliczny", "cat09-ewakuacja-poszkodowanych"],
    sourceIds: ["nfpa_1670", "nfpa_1001", "safd_rp"],
  },

  {
    id: "cat09-ewakuacja-poszkodowanych",
    categoryId: "cat-09",
    code: "9.14",
    title: "Ewakuacja poszkodowanych (Extrication & Patient Packaging)",
    shortTitle: "Ewakuacja poszkodowanych",
    badge: "Ewakuacja • SMR & Rapid Carry",
    standardType: "real",
    tags: ["ewakuacja", "patient removal", "smr", "deska", "backboard", "scoop", "nosze", "rapid extrication", "koc"],
    summary:
      "Techniki bezpiecznego wyjęcia poszkodowanego z otwartego pojazdu na nosze: w osi podłużnej (Inline Extraction) ze stabilizacją odcinka szyjnego (SMR), awaryjne wyciągnięcie szybkie (Rapid Extrication) oraz zabezpieczenie przed wychłodzeniem (Hypothermia Wrap).",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "Moment wyjęcia poszkodowanego z wraku jest chwilą podwyższonego ryzyka: ratownicy są zmęczeni cięciem, emocje rosną, a pacjent często odczuwa silny ból lub zawroty głowy. Nieskoordynowane szarpnięcie potrafi pogłębić uraz kręgosłupa, miednicy lub odnowić masywne krwawienie.",
      "Współczesne wytyczne EMS w USA odchodzą od rutynowego unieruchamiania każdego uczestnika kolizji na twardej desce ortopedycznej na rzecz SMR (Spinal Motion Restriction — ograniczenie ruchu kręgosłupa za pomocą kołnierza, delikatnego przeniesienia i miękkiego materaca noszy). Twarda deska (Long Backboard / LSB) lub nosze podbierakowe (Scoop Stretcher) służą przede wszystkim jako narzędzie do samego wydobycia (Extrication Device).",
      "Każde przeniesienie wymaga jednego dowodzącego (zwykle ratownika trzymającego głowę pacjenta — Head Person), który wydaje jasne komendy w ustalonym rytmie (np. „Na trzy: raz, dwa, trzy — ruch!”).",
    ],
    purpose:
      "Przeniesienie poszkodowanego ze zdeformowanego pojazdu na nosze transportowe w sposób płynny, skoordynowany i chroniący jego głowę, kręgosłup oraz drożność dróg oddechowych.",
    whenToUse: [
      "Po zakończeniu etapu tworzenia przestrzeni (Controlled Extrication) dla każdego rannego wymagającego asysty.",
      "Natychmiastowe wyjęcie w sytuacji bezpośredniego zagrożenia życia (pożar, NZK, gwałtownie pogarszający się wstrząs — Rapid Extrication).",
      "Pacjenci z podejrzeniem urazu kręgosłupa, miednicy, kości udowych lub zaburzeniami świadomości.",
    ],
    equipment: [
      { name: "Kołnierz ortopedyczny (C-Collar) dopasowany do rozmiaru", note: "Stabilizacja odcinka szyjnego zgodnie z protokołem SMR" },
      { name: "Deska ortopedyczna (LSB) lub nosze podbierakowe (Scoop Stretcher)", note: "Ułatwia wysunięcie pacjenta z fotela; patrz art. 10.19" },
      { name: "Koc termiczny (Space Blanket) / koc bawełniany", note: "Ochrona przed hipotermią — nawet w ciepłym klimacie Los Santos!" },
      { name: "Nosze transportowe ambulansu (Power-Load Stretcher)", note: "Ustawione jak najbliżej otworu po usunięciu odłamków" },
    ],
    flowchart: {
      title: "Schemat 9.14: Bezpieczne wyjęcie pacjenta z wraku",
      nodes: [
        { id: "n1", label: "Potwierdź gotowość drogi ewakuacji (Edge Guards, czyste podłoże)", type: "start", detail: "Nosze ambulansu ustawione stabilnie tuż przy otworze" },
        { id: "n2", label: "Czy wymagana jest natychmiastowa ewakuacja (ogień/NZK/krytyczny stan)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "RAPID EXTRICATION — chwyć za korpus/ramiona, ostrożnie na deskę i odwrót", type: "warning", detail: "Przenieś jak najszybciej do strefy bezpiecznej (Dead/Safe Zone)" },
        { id: "n4", label: "Załóż kołnierz, pochyl oparcie fotela (jeśli działa) i wsuń deskę/Scoop", type: "process", detail: "Wykonaj „Inline slide” wzdłuż osi ciała — zero skręcania kręgosłupa" },
        { id: "n5", label: "Head Person wydaje komendę ruchu (np. „Move on three: 1, 2, 3!”)", type: "process", detail: "3–4 ratowników równomiernie przenosi ciężar na nosze" },
        { id: "n6", label: "Zabezpiecz pasami, okryj kocem i przekaż do ambulansu", type: "end", detail: "Pamiętaj o ocenie wtórnej (Secondary Assessment) i MIST" },
      ],
    },
    steps: [
      {
        title: "Przygotowanie trasy i zespołu (Zero Clutter)",
        desc: "Usuń z drogi odłamki szkła, węże hydrauliczne i narzędzia. Ustaw ambulansowe nosze stabilnie tuż przy wraku. Przydziel role: jedna osoba przy głowie (dowódca ruchu), po jednej po bokach tułowia i nóg.",
      },
      {
        title: "Ustawienie w osi (Inline Extraction / Seat Recline)",
        desc: "Jeśli oparcie fotela jest regulowane, ostrożnie opuść je do pozycji półleżącej (pamiętając o osobie siedzącej z tyłu). Wsuń deskę ortopedyczną lub nosze Scoop pod pośladki i płynnym ruchem („Sliding”) przesuń pacjenta na zewnątrz, utrzymując głowę, szyję i tułów w jednej linii.",
      },
      {
        title: "Ochrona przed wstrząsem i wychłodzeniem (Hypothermia)",
        desc: "Każdego pacjenta po urazie natychmiast przykryj kocem termicznym lub wełnianym — nawet w słoneczny dzień w San Andreas ranny szybko traci ciepło, co pogarsza krzepnięcie krwi („śmiertelna triada” urazu).",
      },
      {
        title: "Gdy pacjent wychodzi o własnych siłach (Self-Extrication)",
        desc: "Jeśli pacjent jest w pełni przytomny (GCS 15), nie ma bólu szyi/pleców ani ciężkich urazów i potrafi sam się wydostać po konsultacji z EMS — pozwól mu wyjść powoli pod kontrolą ratowników na nosze (często generuje to mniejsze siły na kręgosłup niż siłowe wyciąganie!).",
      },
    ],
    safety: {
      level: "warning",
      title: "Jeden głos, jedna komenda",
      items: [
        "Podczas podnoszenia lub przesuwania pacjenta mówi wyłącznie osoba przy głowie (Head Person) — chaos komunikacyjny grozi upuszczeniem deski.",
        "Nie ciągnij poszkodowanego za ręce ani pod pachy przy podejrzeniu urazu klatki piersiowej, miednicy lub kręgosłupa (chyba że ratujesz go z płonącego wraku).",
        "Stosuj ergonomiczną technikę podnoszenia (proste plecy, praca nogami, 4 ratowników do cięższego pacjenta).",
      ],
    },
    rpExample: {
      title: "Ewakuacja w osi (Inline Slide) po zdjęciu lewego boku sedana",
      dispatch: "Lewy bok auta całkowicie usunięty, założone Edge Guards. Pacjent zgłasza silny ból odcinka szyjnego.",
      radio: [
        "Medic 18: „EMS ready for patient transfer to cot. Engine 18, please take legs and feet.”",
      ],
      narrative: [
        "Ratownik medyczny trzymający głowę pacjenta sprawdza gotowość wszystkich czterech osób i wydaje komendę: „Na trzy przesuwamy w osi na deskę — raz, dwa, trzy!”.",
        "Pacjent płynnie ląduje na noszach, zostaje okryty kocem ratunkowym i natychmiast przeniesiony do wnętrza Medic 18 w celu dalszej diagnostyki.",
      ],
      rpNote: "Odstąpienie od siłowego szarpania i wyraźne wyznaczenie `Head Person` odliczającego ruch to bardzo czytelny i profesjonalny element sceny RP.",
    },
    commonMistakes: [
      "Wyciąganie pacjenta bez wcześniejszego upewnienia się, że pas bezpieczeństwa jest odpięty, a nogi nie zahaczają o pedały.",
      "Przenoszenie bez wyraźnego dowódcy ruchu (dwóch ciągnie, trzeci stoi).",
      "Brak przykrycia pacjenta kocem (niedocenianie ryzyka hipotermii w urazach).",
      "Zostawianie pacjenta przez długi czas na twardej desce w ambulansie bez medycznego uzasadnienia.",
    ],
    relatedIds: ["cat09-dostep-do-poszkodowanego", "cat10-urazy-kregoslupa", "cat10-przekazanie-pacjenta"],
    sourceIds: ["nhtsa_ems", "nfpa_1670", "redcross", "safd_rp"],
  },

  {
    id: "cat09-wypadki-wielopojazdowe",
    categoryId: "cat-09",
    code: "9.15",
    title: "Wypadki wielopojazdowe (Multi-Vehicle Pileup / MCI)",
    shortTitle: "Wypadki wielopojazdowe",
    badge: "Karambol • ICS / MCI",
    standardType: "real",
    tags: ["karambol", "wielopojazdowy", "pileup", "mci", "triage", "start", "numeracja", "sektory", "staging"],
    summary:
      "Zarządzanie karambolami i wypadkami z udziałem wielu pojazdów (4+ aut, ograniczona widoczność, mgła, deszcz na autostradzie). Kluczowe znaczenie ma system numeracji pojazdów, podział na sektory/grupy (Branch/Division), wczesne ogłoszenie MCI oraz szybka segregacja START.",
    photoId: "highway_crash_blocking",
    basicInfo: [
      "Wypadki wielopojazdowe (Multi-Vehicle Collisions / Freeway Pileups) często mają miejsce w gęstej mgle, deszczu lub na stromych odcinkach autostrad. Największym ryzykiem jest wtórne wjeżdżanie kolejnych rozpędzonych samochodów w korek (Active Collision Zone) oraz paraliż komunikacyjny wynikający z próby zrobienia wszystkiego jednocześnie.",
      "Pierwszy przybyły zastęp NIE rzuca się do pierwszego auta przy wlocie karambolu z narzędziami! Jego priorytetem jest zablokowanie ruchu, szybkie rozpoznanie skali (ile pojazdów, ile ognia/HazMat, przybliżona liczba rannych), ogłoszenie MCI oraz natychmiastowe zamówienie znacznych posiłków (Multiple Alarms / Mass Casualty Task Force).",
      "Aby zapobiec wielokrotnemu sprawdzaniu tych samych wraków i przeoczeniu pacjenta w środku karambolu, stosuje się wyraźne numerowanie pojazdów (np. kredą woskową/farbą lub taśmą: V1, V2, V3… + litera lub symbol po sprawdzeniu: „OK” / „TRAP” / „CLR”).",
    ],
    purpose:
      "Opanowanie chaosu w karambolu, odcięcie napływającego ruchu, systematyczne sprawdzenie każdego pojazdu bez pominięcia żadnego rannego oraz skoordynowana segregacja i transport.",
    whenToUse: [
      "Kolizje łańcuchowe i karambole obejmujące 4 i więcej pojazdów.",
      "Wypadki na autostradzie przy gęstej mgle, śliskiej nawierzchni lub w tunelu.",
      "Dowolne zdarzenie drogowe przekraczające możliwości pierwszego rzutu (więcej rannych niż miejsc w ambulansach).",
    ],
    equipment: [
      { name: "Markery / kreda tłuszczowa / taśma znakująca", note: "Szybkie numerowanie pojazdów i statusu sprawdzenia" },
      { name: "Zestawy do segregacji START (Triage Tags / wstążki R/Y/G/B)", note: "Użycie przez zespół Medical Group" },
      { name: "Tablica dowodzenia ICS (Command Board) + kamizelki funkcyjne", note: "Niezastąpione przy dużej liczbie załóg" },
      { name: "Dodatkowe pojazdy blokujące + zasoby DOT/SAHP", note: "Pełne zamknięcie autostrady (Full Freeway Closure)" },
    ],
    flowchart: {
      title: "Schemat 9.15: Organizacja karambolu wielopojazdowego (MCI)",
      nodes: [
        { id: "n1", label: "Zatrzymaj ruch (Full Closure Request) + Blocking upstream", type: "start", detail: "Chroń strefę przed wtórnym wjechaniem kolejnych aut" },
        { id: "n2", label: "Zamelduj skalę i ogłoś MCI (np. „Level 2 MCI — approx 8 vehicles”)", type: "warning", detail: "Natychmiast zamów posiłki (Task Force, Medic, BC, Air)" },
        { id: "n3", label: "Utwórz sektory (np. Sector North/South) i wyznacz Staging Area", type: "process", detail: "Kieruj kolejne wozy na punkt koncentracji — nie na ślepo w korek!" },
        { id: "n4", label: "Przejdź systematycznie i oznacz każde auto (V1, V2… / Clear / Trapped)", type: "process", detail: "Pasażerów chodzących skieruj w jedno bezpieczne miejsce (Green Area)" },
        { id: "n5", label: "Prowadź segregację START (Red / Yellow / Green / Black) — art. 10.21", type: "process", detail: "Nie rozpoczynaj długiego extrication jednego auta zanim sprawdzisz wszystkie!" },
        { id: "n6", label: "Transportuj według priorytetu (Red → Yellow) i prowadź ewidencję szpitali", type: "end", detail: "Stała współpraca z Medical Transportation Officer" },
      ],
    },
    steps: [
      {
        title: "Pełne zamknięcie drogi i wyznaczenie Staging",
        desc: "Natychmiast poproś SAHP/LSPD o zamknięcie obu pasów lub całej jezdni za najbliższym węzłem (Full Closure). Wyznacz punkt koncentracji (Staging Area) z dala od zatoru (np. zjazd lub bezpieczny parking), aby kolejne jednostki nie zakorkowały wyjazdu karetek.",
      },
      {
        title: "Systematyczne skanowanie i numeracja wraków",
        desc: "Dwa zespoły przechodzą wzdłuż obu krawędzi karambolu i oznaczają każde auto (np. `V1`, `V2`, `V3`…). Przy sprawdzonych pustych autach stawiają czytelny znak (`CLR` / `X`), przy uwięzionych `PIN`, przy wycieku lub pożarze natychmiast alarmują IC.",
      },
      {
        title: "Separacja „Walking Wounded” i szybki START Triage",
        desc: "Osoby mogące chodzić (Green) wyprowadź w jedno bezpieczne miejsce za barierą poza autostradą — zmniejsza to chaos i pozwala skupić się na uwięzionych i nieprzytomnych. Zawsze najpierw wykonaj szybki przegląd wszystkich rannych (Rapid Triage) zanim zaangażujesz 10 osób w jedno trudne cięcie.",
      },
      {
        title: "Koordynacja transportu (Transportation Group)",
        desc: "Wyznacz jedną osobę (Transportation Unit Leader), która rejestruje: jaki pacjent (tag nr), w jakim stanie (Red/Yellow), którą karetką (Medic X) i do którego szpitala (Hospital) odjechał.",
      },
    ],
    safety: {
      level: "danger",
      title: "Pułapka tunelowania na pierwszym pojeździe",
      items: [
        "W karambolu największym grzechem jest utknięcie całej pierwszej załogi przy pierwszym uszkodzonym aucie, podczas gdy 100 metrów dalej w busie płonie silnik albo leży nieprzytomne dziecko.",
        "Upewnij się, że za końcem karambolu nie nadjeżdżają nadal pojazdy we mgle — w takich warunkach wymagana jest natychmiastowa blokada autostrady przez policję daleko przed sceną.",
      ],
    },
    rpExample: {
      title: "Poranny karambol 6 pojazdów we mgle na Senora Freeway",
      dispatch: "Zgłoszenie o serii zderzeń we mgle na Senora Freeway NB. Wielu poszkodowanych, możliwy pożar.",
      radio: [
        "Engine 18: „Engine 18 on scene, establishing Senora MCI Command. Six to eight vehicles involved in heavy fog. Requesting Full Freeway Closure from SAHP, 2 additional Engines, Heavy Rescue, 4 ambulances, and Battalion Chief. Establishing Staging at the Harmony exit ramp.”",
      ],
      narrative: [
        "Zamiast biec z nożycami do najbliższego auta, dwóch strażaków przechodzi wzdłuż wszystkich wraków i kredą oznacza je V1–V7 oraz wpisuje raport do notatnika IC.",
        "Chodzący kierowcy zostają przeprowadzeni za barierę energochłonną (Green Collection Point), dzięki czemu jezdnia staje się przejrzysta dla zespołów START i noszy.",
      ],
      rpNote: "Numeracja pojazdów (`V1–V7`) i rozdział na `Green Collection Point` to kluczowe techniki prawdziwych ćwiczeń MCI — świetne do wykorzystania w dużych eventach serwerowych FiveM.",
    },
    commonMistakes: [
      "Brak ogłoszenia MCI i proszenie o pojedyncze posiłki co 3 minuty zamiast jednej pełnej fali.",
      "Dojeżdżanie wszystkich karetek w sam środek korka bez wyznaczonego Staging Area.",
      "Pozwalanie lekko rannym (Walking Wounded) spacerować między rozbitymi autami i po czynnym pasie.",
      "Brak oznaczenia sprawdzonych wraków (dwie załogi marnują czas na to samo puste auto).",
    ],
    relatedIds: ["cat09-rozpoznanie-poszkodowanych", "cat10-segregacja-start", "cat09-organizacja-miejsca"],
    sourceIds: ["fema_nims", "fema_ics_forms", "usfa", "safd_rp"],
  },

  {
    id: "cat09-wypadki-ciezarowek",
    categoryId: "cat-09",
    code: "9.16",
    title: "Wypadki ciężarówek (Heavy Commercial Vehicles & Semi-Trucks)",
    shortTitle: "Wypadki ciężarówek",
    badge: "Heavy Rescue • DOT / ERG",
    standardType: "real",
    tags: ["ciężarówka", "semi-truck", "tir", "cysterna", "diesel", "ładunek", "air brakes", "siodło", "heavy rescue", "erg"],
    summary:
      "Specyfika wypadków ciężarówek (Semi-Truck / Tractor-Trailer / Box Truck): gigantyczna masa, podwójne zbiorniki oleju napędowego, zawieszenie pneumatyczne, hamulce powietrzne (Air Brakes), ryzyko ładunków HazMat oraz konieczność użycia specjalistycznego sprzętu Heavy Rescue i ciężkich poduszek podnoszących.",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Wypadek ciężarówki (Semi-Truck / Big Rig) jest jakościowo innym zdarzeniem niż kolizja auta osobowego. Masa zestawu sięga 36 ton (80 000 lbs w USA), kabina kierowcy znajduje się wysoko nad ziemią, a pod nią znajdują się potężne ramy stalowe, podwójne zbiorniki paliwa (Saddle Tanks — po 100–150 galonów oleju napędowego każdy), akumulatory 12/24 V oraz układy wysokiego ciśnienia powietrza.",
      "Zawsze jako pierwsze sprawdź z bezpiecznej odległości (lornetką!) oznakowanie naczepy i dokumenty przewozowe (Shipping Papers / Bill of Lading), czy nie jest to ładunek HazMat. W USA podstawową pomocą identyfikacyjną jest poradnik Emergency Response Guidebook (ERG).",
      "W przypadku przewrócenia się ciągnika lub naczepy nie podchodź nigdy pod zawieszenie pneumatyczne — pęknięcie miecha potrafi gwałtownie opuścić wielotonową masę o kilkanaście–kilkadziesiąt centymetrów! Używaj ciężkiego sprzętu (Heavy Rescue), klocków (cribbing) o dużej nośności i dźwigów/holowników ciężkich (Rotator Wrecker).",
    ],
    purpose:
      "Zapewnienie bezpieczeństwa przed ładunkami niebezpiecznymi, potężną masą i dużymi wyciekami paliwa podczas ratownictwa kierowcy lub osób przygniecionych przez ciężarówkę.",
    whenToUse: [
      "Wypadki ciągników siodłowych (Semi-Trucks), wywrotek, ciężarówek dostawczych i cystern.",
      "Zgniecenie samochodu osobowego pod naczepą (Underride Crash).",
      "Wycieki dużych ilości paliwa napędowego ze zbiorników bocznych (Saddle Tanks).",
    ],
    equipment: [
      { name: "Poradnik DOT ERG + lornetka", note: "Sprawdzenie tablic UN / HazMat przed podejściem" },
      { name: "Zestaw do tamowania wycieków paliwa (Spill Containment / Berms)", note: "Paliwo do 300 galonów — chroń kanalizację burzową" },
      { name: "Heavy Rescue / Rotator + ciężkie kliny (Box Cribbing) i poduszki (Airbags)", note: "Standardowe narzędzia osobowe często są za słabe" },
      { name: "Drabina hakowa / składana lub platforma robocza", note: "Bezpieczny dostęp do wysoko położonej kabiny ciągnika" },
    ],
    flowchart: {
      title: "Schemat 9.16: Postępowanie przy wypadku ciężarówki",
      nodes: [
        { id: "n1", label: "Zatrzymaj się w bezpiecznej odległości od strony nawietrznej (Upwind)", type: "start", detail: "Sprawdź lornetką tablice HazMat / numery UN na naczepie" },
        { id: "n2", label: "Czy na naczepie są tablice HazMat lub nieznany wyciek/dym?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Wdrożenie procedury HazMat (ERG, strefa izolacji, wezwanie zespołu HazMat)", type: "warning", detail: "Nie wchodź do strefy gorącej bez pełnej identyfikacji substancji" },
        { id: "n4", label: "Zabezpiecz Saddle Tanks (paliwo) + wyłącz zapłon + odłącz akumulatory", type: "process", detail: "Przygotuj linię pianową/wodną i wały chłonne przed odpływami" },
        { id: "n5", label: "Ciężka stabilizacja (kliny pod ramę, nie pod poduszki powietrzne!)", type: "process", detail: "Rozważ wezwanie Heavy Wrecker / Rotator przy Underride lub przewróceniu" },
        { id: "n6", label: "Dostęp do kabiny z drabiny/platformy i ewakuacja kierowcy", type: "end", detail: "Upewnij się, że załoga ma asekurację przed upadkiem z wysokości" },
      ],
    },
    steps: [
      {
        title: "Rozpoznanie ładunku (Placard & Shipping Paper Check)",
        desc: "Zanim podejdziesz do kabiny, wypatruj z daleka kolorowych rombów (Placards) na bokach, przodzie i tyle naczepy. Jeśli kierowca jest przytomny, zapytaj o list przewozowy (Bill of Lading). Jeśli coś cieknie bez jasnego oznaczenia — traktuj jak nieznane HazMat.",
      },
      {
        title: "Wyciek paliwa i ochrona środowiska",
        desc: "Uszkodzone zbiorniki boczne (Saddle Tanks) często wylewają setki litrów oleju napędowego. Natychmiast zablokuj kratki ściekowe (storm drains) sorbentami i wałami, poproś o wsparcie Environmental/HazMat oraz utrzymuj linię pianową/gaśniczą.",
      },
      {
        title: "Uwaga na układ hamulcowy i kabinę przechylną",
        desc: "Zaciągnij żółty/czerwony zawór hamulca postojowego w kabinie (jeśli dostępny) i zaklinuj wszystkie koła naczepy oraz ciągnika. W kabinach typu Cab-Over nie uruchamiaj przypadkowo mechanizmu podnoszenia — sprawdź blokadę.",
      },
      {
        title: "Praca z wysokości i heavy extrication",
        desc: "Dostęp do kierowcy w wysokiej kabinie wymaga stabilnego podestu lub drabiny. Przy zgnieceniu osobówki pod naczepą (Underride) najpierw ustabilizuj naczepę ciężkim Box Cribbingiem i w razie potrzeby użyj poduszek wysokociśnieniowych (Airbags) lub ciężkiego holownika (Rotator).",
      },
    ],
    safety: {
      level: "danger",
      title: "Pułapki ciężkiego transportu",
      items: [
        "Nie przecinaj przewodów ciśnieniowych powietrza (Air Brake Lines) — nagła utrata powietrza potrafi zmienić zachowanie blokad lub uruchomić hamulce w trakcie podnoszenia.",
        "Nie wchodź między ciągnik a naczepę w trakcie stabilizacji (niebezpieczeństwo tzw. Jackknife — złamania zestawu).",
        "Wysoka temperatura silnika diesla i tarcz hamulcowych w połączeniu z rozlanym olejem napędowym może wywołać pożar wtórny.",
      ],
    },
    rpExample: {
      title: "Przewrócony ciągnik siodłowy z naczepą na Route 1 w Paleto",
      dispatch: "Semi-truck na boku, blokuje oba pasy południowe. Możliwy wyciek z bocznego zbiornika.",
      radio: [
        "Engine 18: „Engine 18 stopping 200 feet upwind. Scanning trailer with binoculars — no DOT placards visible, looks like dry cargo. Diesel leaking from right saddle tank. Requesting Heavy Rescue, HazMat Engine for spill control, and DOT/Wrecker.”",
      ],
      narrative: [
        "Przed podejściem kapitan skanuje wszystkie strony naczepy lornetką i upewnia się, że nie jest to przewóz chemikaliów.",
        "Zespół rozkłada wały sorpcyjne przy kratce kanalizacyjnej, ustawia Heavy Box Cribbing oraz drabinę, aby bezpiecznie sięgnąć wysoko położonego okna kierowcy.",
      ],
      rpNote: "Nawet samo użycie lornetki do sprawdzenia tabliczek przed podejściem i wskazanie `Saddle Tanks` sprawia, że akcja z ciężarówką wygląda bardzo profesjonalnie.",
    },
    commonMistakes: [
      "Podbiegnięcie do kabiny ciężarówki bez wcześniejszego sprawdzenia tablic DOT/ERG na naczepie.",
      "Stabilizowanie ciężarówki małymi plastikowymi klinami od aut osobowych zamiast ciężkiego Box Cribbing.",
      "Brak zabezpieczenia odpływów burzowych przy wycieku kilkuset litrów diesla.",
      "Zlekceważenie ryzyka upadku ratowników podczas pracy przy oknie wysokiej kabiny.",
    ],
    relatedIds: ["cat09-ocena-zagrozen", "cat09-stabilizacja-pojazdow", "cat12-tablice-dot"],
    sourceIds: ["dot_erg", "nfpa_1670", "osha_hazwoper", "safd_rp"],
  },

  {
    id: "cat09-wypadki-autobusow",
    categoryId: "cat-09",
    code: "9.17",
    title: "Wypadki autobusów (Transit / School / Coach Bus MVC)",
    shortTitle: "Wypadki autobusów",
    badge: "MCI • Transport Zbiorowy",
    standardType: "real",
    tags: ["autobus", "bus", "szkolny", "school bus", "transit", "mci", "triage", "cng", "ev", "pasażerowie"],
    summary:
      "Postępowanie podczas wypadków autobusów miejskich, dalekobieżnych i szkolnych: natychmiastowe uruchomienie procedury MCI, kontrola zagrożeń (CNG/EV/diesel), ewakuacja przez wyjścia awaryjne, wsparcie emocjonalne dla dzieci (w przypadku School Bus) oraz rygorystyczna segregacja START.",
    photoId: "truck_bus_fire",
    basicInfo: [
      "Każdy poważniejszy wypadek autobusu z pasażerami automatycznie kwalifikuje się jako potencjalny wypadek masowy (MCI — Mass Casualty Incident), nawet jeśli z zewnątrz autobus wygląda na lekko uszkodzony. We wnętrzu mogło znajdować się 20–60 niezapiętych pasażerów, którzy doznali urazów od uderzenia o twarde poręcze i fotele.",
      "Nowoczesne autobusy miejskie w aglomeracjach takich jak Los Angeles (Los Santos Transit) bardzo często mają napęd CNG (sprężony gaz ziemny w butlach na dachu!) lub elektryczny (baterie dachowe/podłogowe). Przy uszkodzeniu dachu sprawdź oznaczenia CNG/EV i użyj detektora wielogazowego.",
      "W przypadku autobusu szkolnego (School Bus) dochodzi silny czynnik emocjonalny oraz prawny: dzieci mogą być w panice, rozbiegać się po jezdni lub nie potrafić precyzyjnie opisać bólu. Konieczne jest wydzielenie bezpiecznego miejsca zbiórki (Safe Collection Area) z nadzorem policji/nauczyciela oraz nieoddawanie dzieci przypadkowym osobom bez weryfikacji szkoły/policji.",
    ],
    purpose:
      "Opanowanie zdarzenia o dużej liczbie pasażerów, bezpieczna ewakuacja z ograniczonej przestrzeni (wąskie przejście między fotelami) i sprawne wdrożenie segregacji medycznej oraz transportu.",
    whenToUse: [
      "Każda kolizja, dachowanie lub zjechanie z drogi autobusu miejskiego, turystycznego lub szkolnego.",
      "Zdarzenie wymagające ewakuacji dużej liczby pasażerów (w tym osób niepełnosprawnych/na wózkach).",
    ],
    equipment: [
      { name: "Pełny zestaw MCI / Triage Tags (START + JumpSTART dla dzieci)", note: "Ustalenie priorytetów w wąskim wnętrzu" },
      { name: "Kliny wielkogabarytowe + podpory Heavy Struts", note: "Stabilizacja wysokiej konstrukcji, zwłaszcza przy przewróceniu na bok" },
      { name: "Drabiny / podesty robocze + młotki/piły do szyb", note: "Wyjścia awaryjne: dachowe (roof hatches) i boczne okna" },
      { name: "Detektor wielogazowy (CNG) / kamera termowizyjna (EV)", note: "Skanowanie dachu autobusu w poszukiwaniu wycieku lub grzania baterii" },
    ],
    flowchart: {
      title: "Schemat 9.17: Reakcja na wypadek autobusu z pasażerami",
      nodes: [
        { id: "n1", label: "Zatrzymaj ruch + automatyczne ogłoszenie MCI + duży dispatch EMS", type: "start", detail: "Wezwij BC, Heavy Rescue, 4+ Medic, policję i ewentualny autobus zastępczy" },
        { id: "n2", label: "Sprawdź napęd autobusu (Diesel / CNG / EV) i stabilizację", type: "warning", detail: "Przy CNG/EV zbadaj zbiorniki na dachu; wyłącz główny wyłącznik akumulatora" },
        { id: "n3", label: "Otwórz bezpieczne wyjścia awaryjne (drzwi, luki dachowe, okna)", type: "process", detail: "Uruchom instrukcję głosową — wyprowadź chodzących (Green)" },
        { id: "n4", label: "Wydziel strefę zbiórki (Green Area) z dala od jezdni", type: "process", detail: "W School Bus zapewnij opiekę policji/opiekuna i spis nazwisk" },
        { id: "n5", label: "Dwóch ratowników wykonuje szybki START/JumpSTART wewnątrz autobusu", type: "process", detail: "Oznaczaj kolejno od przodu do tyłu (Red / Yellow / Black)" },
        { id: "n6", label: "Ewakuuj najpierw Red, potem Yellow; dokumentuj każdy transport", type: "end", detail: "Użyj transportu zbiorowego / busa EMS dla pacjentów Green bez urazów" },
      ],
    },
    steps: [
      {
        title: "Stabilizacja i kontrola napędu (CNG / EV / Diesel)",
        desc: "Jeśli autobus leży na boku, traktuj go jak niestabilną ścianę — przed wejściem wykonaj Heavy Stabilization z obu stron. Sprawdź naklejki napędu (niebieski romb CNG lub symbole EV) i poproś kierowcę o wskazanie głównego wyłącznika prądu/zaworu gazu.",
      },
      {
        title: "Zarządzanie wyjściem i redukcja tłoku w przejściu",
        desc: "Jeśli to bezpieczne, najpierw wywołaj wszystkich zdolnych chodzić (Green) przez sprawne drzwi lub tylne wyjście awaryjne. Odblokowanie wąskiego przejścia między fotelami radykalnie ułatwia dostęp do osób nieprzytomnych i z urazami.",
      },
      {
        title: "Segregacja wewnątrz (START / JumpSTART)",
        desc: "Ratownicy przechodzą od przodu do tyłu i tagują każdego pozostałego pasażera. Na zewnątrz działa Medical Group (Triage / Treatment / Transport). Jeśli są dzieci, zastosuj kryteria JumpSTART (w przypadku bezdechu po udrożnieniu dróg oddechowych).",
      },
      {
        title: "Logistyka po wypadku (School/Transit Liaison)",
        desc: "Wezwij przedstawiciela przewoźnika lub dyrektora szkoły (Liaison), aby przejął listę pasażerów, zorganizował autobus zastępczy (również do schronienia przed zimnem/upałem) i powiadamianie rodzin.",
      },
    ],
    safety: {
      level: "warning",
      title: "Ryzyko CNG, szyb i paniki pasażerów",
      items: [
        "W autobusach CNG zbiorniki wysokociśnieniowe znajdują się często na dachu — w razie pożaru lub syczenia gazu wyznacz ogromną strefę bezpieczeństwa.",
        "Nie wybijaj okien, kiedy pasażerowie wciąż siedzą bezpośrednio przy nich bez osłony — lepiej najpierw uruchomić fabryczną klamkę wyjścia awaryjnego.",
        "Dzieci z wypadku School Bus często nie mają obrażeń fizycznych, ale muszą być dokładnie spisane i przekazane upoważnionym opiekunom we współpracy z policją.",
      ],
    },
    rpExample: {
      title: "Zderzenie autobusu miejskiego z samochodem osobowym w centrum Los Santos",
      dispatch: "Autobus linii miejskiej (napęd CNG) po zderzeniu z SUV-em. Na pokładzie ok. 25 pasażerów, kilka osób rannych.",
      radio: [
        "Engine 18: „Establishing Downtown MCI Command — Transit bus vs SUV, approx 25 occupants, CNG placard noted on roof. Upgrading to Level 2 MCI. Requesting Heavy Rescue, Battalion Chief, 4 ambulances, and HazMat monitor check.”",
      ],
      narrative: [
        "Strażak szybko sprawdza detektorem wielogazowym okolicę dachu (brak wycieku CNG), podczas gdy inny otwiera przednie i tylne drzwi awaryjne.",
        "Policja kieruje 18 chodzących pasażerów (Green) na bezpieczny chodnik przed zamkniętym sklepem, dzięki czemu zespół EMS bez problemu wchodzi z noszami po 3 rannych w stanie Yellow i 1 Red.",
      ],
      rpNote: "Dodanie szczegółu o napędzie CNG i szybkim „odkorkowaniu” wąskiego przejścia przez wyprowadzenie `Green` pokazuje głęboką znajomość taktyki amerykańskiej straży.",
    },
    commonMistakes: [
      "Nierozpoznanie napędu CNG lub EV na dachu autobusu.",
      "Przepychanie się z noszami do środka zanim wyprowadzono chodzących pasażerów (paraliż przejścia).",
      "Traktowanie wypadku autobusu szkolnego jak zwykłej stłuczki bez listy dzieci i nadzoru.",
      "Brak ogłoszenia MCI i niedoszacowanie liczby potrzebnych karetek.",
    ],
    relatedIds: ["cat09-wypadki-wielopojazdowe", "cat10-segregacja-start", "cat09-rozpoznanie-poszkodowanych"],
    sourceIds: ["fema_nims", "dot_erg", "nfpa_1670", "safd_rp"],
  },

  {
    id: "cat09-wypadki-ev",
    categoryId: "cat-09",
    code: "9.18",
    title: "Wypadki pojazdów elektrycznych (EV / Hybrid High-Voltage Safety)",
    shortTitle: "Pojazdy elektryczne (EV)",
    badge: "Wysokie napięcie • 400–800 V DC",
    standardType: "real",
    tags: ["ev", "elektryczny", "hybryda", "pomarańczowe kable", "high voltage", "bateria", "thermal runaway", "tesla", "izolacja"],
    summary:
      "Bezwzględne zasady bezpieczeństwa przy wypadkach pojazdów elektrycznych (BEV) i hybrydowych (HEV/PHEV): identyfikacja napędu, unieruchomienie napędu (auto może ruszyć bezgłośnie!), izolacja wysokiego napięcia (400–800 V DC), ZAKAZ cięcia pomarańczowych kabli oraz monitoring termiczny baterii.",
    photoId: "ev_fire_hazard",
    basicInfo: [
      "Pojazdy elektryczne (Battery Electric Vehicles, BEV) oraz hybrydowe (HEV/PHEV) posiadają obok standardowej instalacji 12 V układ wysokiego napięcia (HV — zwykle 400 V do 800 V DC), który potrafi zabić natychmiast po uszkodzeniu izolacji. Wszystkie przewody wysokiego napięcia są oznaczane na świecie jednolitym JASKRAWOPOMARAŃCZOWYM kolorem (czasami spotyka się też niebieskie/żółte w starszych hybrydach — zawsze sprawdź kartę ratowniczą!).",
      "Najczęstszymi pułapkami EV na miejscu wypadku są: 1) brak dźwięku silnika — pojazd w trybie „READY” jest wciąż aktywny i po naciśnięciu gazu może bezgłośnie ruszyć!, 2) brak możliwości bezpiecznego przebicia podłogi — bateria trakcyjna znajduje się pod niemal całą powierzchnią podwozia, 3) zjawisko ucieczki termicznej (Thermal Runaway) mogące wybuchnąć ogniem lub toksycznymi gazami nawet wiele godzin po wypadku!",
      "Uwaga: odcięcie akumulatora 12 V lub pętli ratowniczej (Emergency Cut Loop) wyłącza styczniki (Contactors) i odcina energię idącą do przodu pojazdu, ale SAMA bateria trakcyjna wewnątrz obudowy nadal pozostaje w pełni naładowana!",
    ],
    purpose:
      "Zapobieganie porażeniu śmiertelnym prądem stałym, przypadkowemu ruszeniu bezgłośnego pojazdu oraz wczesne wykrywanie i opanowanie przegrzewającej się baterii litowo-jonowej.",
    whenToUse: [
      "Każdy wypadek samochodu elektrycznego, hybrydy lub plug-in (również gdy nie widać dymu ani uszkodzenia baterii!).",
      "Zdarzenia z podejrzeniem uderzenia od spodu (podwozie) o krawężnik, słupek lub skałę.",
      "Sytuacje, gdy z okolic podłogi wydobywa się biały dym, syczenie, dziwny słodko-chemiczny zapach lub trzaski.",
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Obowiązkowy pomiar temperatury obudowy baterii pod autem" },
      { name: "Karta ratownicza pojazdu / aplikacja ERG / Rescue Sheet (np. Euro Rescue / NFPA)", note: "Dokładna lokalizacja pętli Cut Loop i kabli HV" },
      { name: "Kliny pod koła (Wheel Chocks) + worek Faradaya (jeśli użyto kluczyka)", note: "Zapobieganie bezgłośnemu ruszeniu pojazdu (KEY FOB 5 m away!)" },
      { name: "Naładowana linia wodna (1.75\"/2.5\") + izolowane rękawice (Class 0, 1000 V)", note: "Chłodzenie baterii w razie Thermal Runaway" },
    ],
    flowchart: {
      title: "Schemat 9.18: Bezpieczne postępowanie z pojazdem EV / HEV",
      nodes: [
        { id: "n1", label: "Zidentyfikuj EV/HEV (brak rury wydechowej, znaczki, port ładowania, cichy)", type: "start", detail: "Wykonaj pomiar temperatury baterii kamerą TIC" },
        { id: "n2", label: "Zablokuj koła (Chocks) + PARK + wyłącz zasilanie + wynieś kluczyk (>5 m)", type: "process", detail: "Auto w trybie „READY” może ruszyć bez żadnego dźwięku!" },
        { id: "n3", label: "Czy bateria syczy, dymi (biały dym), pachnie chemią lub grzeje się na TIC?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "ALARM THERMAL RUNAWAY! Wycofaj ludzi, pełny SCBA, duża ilość wody", type: "warning", detail: "Gazy z baterii (HF, CO) są śmiertelnie toksyczne; monitoruj przez wiele godzin!" },
        { id: "n5", label: "Zlokalizuj pętlę HV (Cut Loop) / rozłącznik (First Responder Loop)", type: "process", detail: "Stosuj TYLKO fabryczne punkty odłączania według karty ratowniczej!" },
        { id: "n6", label: "ZAKAZ CIĘCIA POMARAŃCZOWYCH KABLI I OBUDOWY BATERII!", type: "warning", detail: "Stosuj Peel & Peek; nie kładź klinów ani podnośników pod obudowę baterii" },
        { id: "n7", label: "Zakończ extrication i przekaż holownikowi info o stanie baterii (TIC)", type: "end", detail: "Wrak EV musi być odstawiony z dala od budynków (strefa izolacji)" },
      ],
    },
    steps: [
      {
        title: "Unieruchomienie pojazdu (Assume It’s On!)",
        desc: "Natychmiast zaklinuj koła z przodu i tyłu (Wheel Chocks), ponieważ brak dźwięku nie oznacza wyłączenia silnika. Naciśnij przycisk PARK, wyłącz zapłon, wyjmij kabel ładowania (jeśli zdarzenie jest przy ładowarce) i odłóż kluczyk (Key Fob) minimum 5 m (16 stóp) od auta, by system nie uruchomił się ponownie.",
      },
      {
        title: "Identyfikacja i wyłączenie systemu HV (wg karty ratowniczej)",
        desc: "Skorzystaj z karty ratowniczej danego modelu. Wykonaj wyłącznie zalecane wyłączenie (wyciągnięcie First Responder Loop lub podwójne przecięcie pętli w wyznaczonym punkcie — nigdy nie tnij losowych przewodów!). Pamiętaj, że po odłączeniu zasilania układ HV w falowniku rozładowuje się dopiero po ok. 5–10 minutach.",
      },
      {
        title: "Zasada bezwzględna: ZAKAZ cięcia pomarańczowych kabli!",
        desc: "Nigdy nie przecinaj, nie przekłuwaj ani nie zgniataj grubych pomarańczowych przewodów wysokiego napięcia ani obudowy baterii w podłodze. Przed cięciem słupków i progów dokładnie stosuj Peel & Peek — niektóre EV prowadzą kable HV właśnie w pobliżu progów lub dachu.",
      },
      {
        title: "Monitoring Thermal Runaway i przekazanie wraku",
        desc: "Sprawdzaj temperaturę baterii kamerą termowizyjną (TIC) przez całą akcję. Biały dym lub syczenie oznaczają ucieczkę termiczną — wyprowadź wszystkich, załóż pełne SCBA i użyj ogromnej ilości wody do chłodzenia. Po wypadku poinformuj firmę holowniczą i parking (wrecker yard), że pojazd jest EV z uszkodzonym podwoziem i wymaga izolacji (ponowny zapłon możliwy nawet po 24–72 h!).",
      },
    ],
    table: {
      caption: "Porównanie zagrożeń: Pojazd spalinowy (ICE) vs Elektryczny (EV/HEV)",
      headers: ["Aspekt", "Pojazd spalinowy (ICE)", "Pojazd elektryczny (EV/HEV)"],
      rows: [
        ["Oznaka działania", "Dźwięk silnika, wibracje, spaliny", "Całkowita cisza — sprawdź ekran „READY”!"],
        ["Główna instalacja", "12 V DC (niskie napięcie)", "12 V + 400–800 V DC (pomarańczowe kable!)"],
        ["Punkt stabilizacji", "Progi / rama pojazdu", "Tylko wzmocnione progi — NIE pod obudowę baterii!"],
        ["Pożar / energia", "Paliwo ciekłe; gaśnie po odcięciu tlenu", "Thermal Runaway; wymaga chłodzenia tysiącami litrów wody"],
        ["Po zakończeniu akcji", "Zwykły transport na lawetę", "Ryzyko wtórnego zapłonu (24–72 h) — izolacja na placu!"],
      ],
    },
    safety: {
      level: "danger",
      title: "Żelazna reguła EV: NIE TNIJ POMARAŃCZOWYCH KABLI",
      items: [
        "Przewody wysokiego napięcia w kolorze pomarańczowym niosą 400–800 V DC — kontakt lub przecięcie może spowodować natychmiastową śmierć lub potężny łuk elektryczny.",
        "Opary uwalniane podczas ucieczki termicznej (Thermal Runaway) zawierają m.in. fluorowodór (HF) i tlenek węgla (CO) — wymagają pełnej ochrony dróg oddechowych (SCBA).",
        "Pojazd EV na lawecie należy stawiać z dala od innych samochodów, garaży i budynków (tzw. Quarantine Zone — zalecenia dot. odstępu ok. 15 m / 50 stóp od innych obiektów).",
      ],
    },
    rpExample: {
      title: "Wypadek sedana elektrycznego z uszkodzonym podwoziem na Del Perro",
      dispatch: "Czołowe uderzenie w betonowy krawężnik. Brak widocznego ognia, z podwozia słychać ciche syczenie.",
      radio: [
        "Engine 18: „Command — confirmed Battery Electric Vehicle, orange HV conduit visible under hood. Chocks placed, key fob removed 20 feet away. Thermal camera shows rising heat under rear passenger floorboard (140°C and climbing). Treating as incipient Thermal Runaway — clearing bystanders, crews going on air (SCBA), pulling 1.75 line.”",
      ],
      narrative: [
        "Ratownicy natychmiast przestają myśleć o cięciu progów i koncentrują się na bezpiecznym wyjęciu kierowcy zanim bateria się zapali, mając w pełnej gotowości linię wodną.",
        "Zespół kategorycznie unika pomarańczowych przewodów pod maską i podnosi alarm o wysokim napięciu dla firmy holowniczej.",
      ],
      rpNote: "Kluczowe elementy realistycznego RP przy EV: ciche „auto może być nadal włączone”, wyrzucenie kluczyka na >5 m, `TIC` pod podłogą, `SCBA` przy białym dymie i twardy zakaz cięcia pomarańczowych przewodów.",
    },
    commonMistakes: [
      "Założenie, że ciche auto elektryczne jest wyłączone (potrącenie strażaka po naciśnięciu pedału gazu!).",
      "Przecinanie pomarańczowego kabla nożycami hydraulicznymi lub wyważanie obudowy baterii.",
      "Podkładanie podnośnika lub klinów bezpośrednio pod pakiet akumulatorów w podłodze.",
      "Oddanie uszkodzonego EV na zwykły ciasny parking podziemny lub między inne wraki.",
    ],
    relatedIds: ["cat09-ocena-zagrozen", "cat09-stabilizacja-pojazdow", "cat09-zakonczenie-interwencji"],
    sourceIds: ["usfa", "nfpa_1670", "nfpa_1500", "safd_rp"],
  },

  {
    id: "cat09-zakonczenie-interwencji",
    categoryId: "cat-09",
    code: "9.19",
    title: "Zakończenie interwencji i powrót do gotowości (Scene Release, Rehab & Decon)",
    shortTitle: "Zakończenie interwencji",
    badge: "Domknięcie • NFPA 1500 / Decon",
    standardType: "real",
    tags: ["zakończenie", "decon", "rehab", "sprzęt", "par", "handover", "olej", "sorbent", "in service", "odprawa"],
    summary:
      "Procedura bezpiecznego zakończenia akcji na miejscu wypadku drogowego: zbiórka sprzętu i weryfikacja załogi (PAR), sprzątnięcie płynów i odłamków (we współpracy z DOT/holownikiem), przekazanie sceny policji, kontrola narażenia na płyny ustrojowe/substancje toksyczne (Decon) oraz odtworzenie gotowości bojowej (In Service).",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Statystyki pokazują, że wiele wypadków wtórnych oraz zgubienia drogiego sprzętu (nożyce, kliny, pachołki, radia) następuje właśnie w fazie pakowania i zwijania sceny, gdy czujność strażaków spada. Zmęczeni po ciężkim extrication ratownicy często zapominają o ruchu drogowym!",
      "W standardzie SAFD żadna jednostka nie opuszcza miejsca wypadku bez formalnego przekazania sceny policji (SAHP/LSPD) lub służbie drogowej (DOT), a każdy wyjazd wymaga pełnego przeliczenia sprzętu oraz stanu załogi (PAR — Personnel Accountability Report).",
      "Po zakończeniu akcji na drodze załoga przeprowadza wstępne oczyszczenie (Gross Decon) z krwi, płynów ustrojowych (Bloodborne Pathogens) i płynów samochodowych, a po powrocie do Station 18 uzupełnia baterie narzędzi, rękawice, opatrunki i sorbenty oraz sporządza raport NFIRS/ePCR.",
    ],
    purpose:
      "Bezpieczne zakończenie działań bez utraty sprzętu, wypadków wtórnych, skażenia załogi oraz zapewnienie natychmiastowej gotowości bojowej Station 18 na kolejne wezwanie.",
    whenToUse: [
      "Po ewakuacji i odjeździe wszystkich poszkodowanych oraz neutralizacji zagrożeń na każdym MVC.",
      "Po przejęciu zabezpieczenia wraku przez policję / pomoc drogową (Tow / Wrecker) i służbę drogową (DOT).",
    ],
    equipment: [
      { name: "Miotełki, łopaty, sorbent i worki na odpady", note: "Usunięcie szkła, płynów i drobnych odłamków z drogi (lub przekazanie DOT/Tow)" },
      { name: "Zestaw do dezynfekcji (Wipes / Decon Bag / chusteczki BBP)", note: "Oczyszczenie rąk, hełmów i sprzętu ze śladów krwi i oleju" },
      { name: "Lista inwentaryzacyjna skrytek wozu (Inventory Checklist)", note: "Szybkie potwierdzenie kompletności narzędzi, pachołków i klinów" },
      { name: "Ładowarki baterii (eDRAULIC, radia, TIC)", note: "Natychmiast po powrocie do remizy!" },
    ],
    flowchart: {
      title: "Schemat 9.19: Bezpieczne zwinięcie i zakończenie akcji MVC",
      nodes: [
        { id: "n1", label: "Potwierdź odjazd wszystkich karetek i brak innych zagrożeń", type: "start", detail: "Przy EV przekaż holownikowi info o stanie baterii (TIC)" },
        { id: "n2", label: "Przeprowadź weryfikację sprzętu i załogi (Tool Count & PAR)", type: "process", detail: "Sprawdź: nożyce, kliny, pachołki, Edge Guards, latarki, radia" },
        { id: "n3", label: "Czy na jezdni są odłamki, płyny lub zablokowane pasy?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Zabezpiecz/usuń płyny sorbentem lub przekaż obowiązek DOT / holownikowi", type: "process", detail: "Nie zostawiaj śliskiej plamy paliwa ani szkła na otwieranym pasie" },
        { id: "n5", label: "Przekaż dowodzenie i blokadę drogi policji (Scene Turnover to LE)", type: "warning", detail: "Zwijaj pachołki twarzą do ruchu dopiero za osłoną policyjną!" },
        { id: "n6", label: "Gross Decon (płyny ustrojowe / olej) + bezpieczny wjazd do ruchu", type: "process", detail: "Wymień rękawice, wyczyść sprzęt z krwi przed włożeniem do skrytek" },
        { id: "n7", label: "Melduj „Available / In Service”, uzupełnij zapasy i napisz raport", type: "end", detail: "Krótki debriefing po ciężkim lub śmiertelnym wypadku (CISD)" },
      ],
    },
    steps: [
      {
        title: "Inwentaryzacja i kontrola ostrych elementów (Tool Count)",
        desc: "Zbierz wszystkie narzędzia z plandeki Tool Staging, zlicz pachołki, dyski LED, kliny (Step Chocks), osłony Edge Guards i nożyce. Sprawdź, czy żadne szkło lub metal nie utkwiły w kołach wozu.",
      },
      {
        title: "Przekazanie wraku i drogi (Scene Turnover)",
        desc: "Poinformuj policjanta i kierowcę lawety o wszystkich przeprowadzonych operacjach: odłączonym akumulatorze, zablokowanych kołach, rodzaju paliwa (CNG/EV!) i pozostałych wyciekach. W przypadku dużych rozlewów wezwij służbę drogową (DOT) / HazMat cleanup.",
      },
      {
        title: "Oczyszczenie wstępne (Gross Decon) i odtworzenie gotowości",
        desc: "Opróżnij śmieci medyczne do worków Biohazard (nie zostawiaj zakrwawionych rękawic na asfalcie!). Zdejmij i spakuj zabrudzone ubranie specjalne do osobnego worka (nie do kabiny!), umyj ręce chusteczkami dezynfekcyjnymi i uzupełnij puste miejsca w wozie po powrocie.",
      },
      {
        title: "Krótki debriefing załogi i wsparcie psychiczne (AAR / CISM)",
        desc: "Po ciężkim wypadku, szczególnie z udziałem dzieci lub ofiar śmiertelnych, zrób w remizie krótkie podsumowanie (After-Action Review / Hotwash): co poszło dobrze, co poprawić — oraz udostępnij wsparcie psychologiczne (Peer Support / CISM).",
      },
    ],
    safety: {
      level: "warning",
      title: "Czujność do ostatniej sekundy",
      items: [
        "Wracając po pachołki nigdy nie odwracaj się plecami do ruchu i nie zdejmuj kamizelki odblaskowej zanim wsiądziesz do wozu.",
        "Nie zostawiaj zakrwawionych gazików, igieł ani rękawic nitrylowych na jezdni (zagrożenie biologiczne).",
        "Po wypadku śmiertelnym lub drastycznym zawsze pamiętaj o zdrowiu psychicznym ratowników (CISM / Peer Support).",
      ],
    },
    rpExample: {
      title: "Zakończenie akcji po wycięciu kierowcy na Route 68",
      dispatch: "Wszystkie karetki odjechały do szpitala. Na miejscu pozostają Engine 18, Rescue 18 i SAHP.",
      radio: [
        "Engine 18: „Route 68 Command to Dispatch — all patients transported, extrication complete. Scene turned over to SAHP 4-Adam-12 and tow operator. Engine 18 and Rescue 18 clearing, returning to Station 18 for decon and restock. Command terminated.”",
      ],
      narrative: [
        "Załoga zbiera z jezdni wszystkie 8 pachołków (idąc przodem do ruchu), zlicza kliny schodkowe i wkłada zużyte gaziki do worka biohazard na Rescue 18.",
        "Kapitan przekazuje kierowcy lawety krótką informację o odciętym minusie akumulatora i resztce płynu chłodniczego posypanej sorbentem.",
      ],
      rpNote: "Dobre zakończenie akcji w RP (`Command terminated`, `Scene turned over to SAHP`, `in service after restock`) zamyka scenariusz profesjonalną klamrą.",
    },
    commonMistakes: [
      "Odjechanie z miejsca bez formalnego przekazania sceny policji (pusta nieoświetlona droga z wrakiem!).",
      "Zostawienie drogich klinów, Edge Guards lub pachołków na asfalcie.",
      "Rozrzucenie zużytych rękawic medycznych i opatrunków po jezdni.",
      "Pomijanie ładowania baterii narzędzi po powrocie do remizy (niesprawność na kolejnym wyjeździe!).",
    ],
    relatedIds: ["cat09-wspolpraca-z-policja", "cat09-zabezpieczenie-drogi", "cat10-dokumentacja-epcr"],
    sourceIds: ["nfpa_1500", "fema_nims", "usfa", "safd_rp"],
  },
];
