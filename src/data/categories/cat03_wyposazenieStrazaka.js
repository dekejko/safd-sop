/**
 * Kategoria 03 — Wyposażenie strażaka (20 artykułów, kody 3.1–3.20)
 * Jednolity kontrakt danych zgodny z src/data/articleSchema.js
 */

export const CAT03_ARTICLES = [
  {
    id: "cat03-turnout-gear",
    categoryId: "cat-03",
    code: "3.1",
    title: "Ubranie ochronne (Turnout / Bunker Gear)",
    shortTitle: "Ubranie ochronne (PPE)",
    badge: "Ochrona Osobista • NFPA 1971",
    standardType: "hybrid",
    tags: ["PPE", "turnout gear", "bunker gear", "ubranie specjalne", "ochrona termiczna", "NFPA 1971", "NFPA 1970", "komplet bojowy", "warstwy"],
    summary:
      "Podstawowy trzywarstwowy kombinezon ochronny (kurtka i spodnie bojowe) chroniący strażaka przed promieniowaniem cieplnym, krótkotrwałym działaniem płomienia, wodą, parą wodną oraz uszkodzeniami mechanicznymi. W amerykańskiej straży pożarnej określany jako Turnout Gear lub Bunker Gear i projektowany zgodnie z NFPA 1971 (konsolidowanym w NFPA 1970).",
    photoId: "ppe_turnout_gear",
    schematicId: "ppe_diagram",
    basicInfo: [
      "Ubranie specjalne typu Turnout Gear (nazywane też Bunker Gear — nazwa pochodzi historycznie od układania spodni na butach przy łóżku w remizie, aby skrócić czas wyjazdu) składa się z ciężkiej kurtki (Turnout Coat) i spodni na szelkach (Bunker Pants). Stanowi ono pierwszą barierę ochronną podczas pożarów budynków, pożarów pojazdów oraz działań ratowniczo-gaśniczych.",
      "Zgodnie z wymaganiami normy NFPA 1971 (włączonej w pakiet NFPA 1970) każda część ubrania składa się z trzech współpracujących warstw: powłoki zewnętrznej (Outer Shell), membrany paroprzepuszczalnej i przeciwwilgociowej (Moisture Barrier) oraz podszewki termoizolacyjnej (Thermal Liner). Żadna z warstw nie działa skutecznie w pojedynkę — brak jednej z nich lub rozpięcie zapięć drastycznie obniża ochronę.",
      "Kluczowym ograniczeniem ubrania bojowego jest brak właściwości hermetycznych i gazoszczelnych. Nie chroni ono przed toksycznym dymem, parami chemicznymi ani długotrwałym zanurzeniem w płomieniu. Podczas pracy w środowisku IDLH (Immediately Dangerous to Life or Health) musi być zawsze łączone z aparatem SCBA, kominiarką, hełmem, rękawicami i butami."
    ],
    purpose:
      "Zapewnienie minimalnego wymaganego poziomu ochrony termicznej, przeciwwilgociowej i mechanicznej podczas działań gaśniczych i ratowniczych w strefie zagrożenia, bez ograniczania mobilności i komunikacji strażaka.",
    whenToUse: [
      "Każdy wyjazd do pożaru budynku (Structure Fire), pożaru pojazdu lub zagrożenia pożarowego w strefie miejskiej.",
      "Działania w strefie gorącej i ciepłej podczas wypadków drogowych (możliwość zamiany na lżejszy komplet techniczny tylko jeśli pozwala na to polityka jednostki).",
      "Wejście do strefy zadymionej lub atmosfery nieznanej (zawsze razem z pełnym zestawem PPE i SCBA).",
      "Zabezpieczenie ratownicze podczas ćwiczeń na poligonie ogniowym (Live Fire Training) oraz rozbiórki pogorzeliska (Overhaul)."
    ],
    equipment: [
      { name: "Kurtka bojowa (Turnout Coat) z pasami odblaskowymi i pętlą ewakuacyjną (DRD)", note: "Drag Rescue Device umożliwia wyciągnięcie nieprzytomnego strażaka za kark." },
      { name: "Spodnie bojowe na szelkach (Bunker Pants) ze wzmocnieniami na kolanach", note: "Szelki muszą być założone i dopasowane, aby zapobiec zsuwaniu się spodni." },
      { name: "Hełm strażacki (Fire Helmet)", linkId: "cat03-fire-helmet" },
      { name: "Rękawice bojowe (Structural Firefighting Gloves)", linkId: "cat03-fire-gloves" },
      { name: "Buty strażackie (Structural Boots)", linkId: "cat03-structural-boots" },
      { name: "Kominiarka ochronna (Protective Hood)", linkId: "cat03-protective-hood" },
      { name: "Aparat oddechowy SCBA", linkId: "cat03-scba", note: "Wymagany w każdym zadymieniu i środowisku IDLH." }
    ],
    flowchart: {
      title: "Dobór i weryfikacja kompletu Turnout Gear przed działaniami",
      nodes: [
        { id: "n1", label: "Alarm / dyspozycja na interwencję", type: "start", detail: "Odczytanie rodzaju zdarzenia z terminala MDT lub głośnika remizy." },
        { id: "n2", label: "Założenie butów, spodni, szelek, kominiarki i kurtki", type: "process", detail: "Sprawdź zapięcie rzepów, zamka głównego oraz kołnierza (throat latch)." },
        { id: "n3", label: "Czy zdarzenie wymaga ochrony przed ogniem lub IDLH?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Pełny zestaw Structural PPE + SCBA + PASS", type: "process", detail: "Zastosuj zasadę zero odsłoniętej skóry (Zero Skin Exposure)." },
        { id: "n5", label: "Ocena minimalnego PPE dla typu akcji (np. Wildland / EMS)", type: "process", detail: "Dobierz odzież odpowiednią do zagrożenia, aby uniknąć udaru cieplnego." },
        { id: "n6", label: "Partner Check (wzajemna kontrola pary)", type: "warning", detail: "Drugi strażak sprawdza kołnierz, mankiety, zapięcie pasa biodrowego i brak szczelin." },
        { id: "n7", label: "Gotowość do wejścia / podjęcia działań", type: "end" }
      ]
    },
    steps: [
      {
        title: "Dobór rozmiaru i przygotowanie przed dyżurem",
        desc: "Ubranie nie może być ani za ciasne (zmniejsza poduszkę powietrzną izolacji), ani za luźne (utrudnia ruch i grozi zaczepieniem). Przed zmianą sprawdź kompletność warstw wewnętrznych.",
        checklist: [
          "Wszystkie trzy warstwy poprawnie wpięte i bez rozdarć.",
          "Paski odblaskowe (trim) czyste, nieprzypalone i widoczne z każdej strony.",
          "Pętla ratunkowa DRD prawidłowo schowana i niezaplątana."
        ]
      },
      {
        title: "Prawidłowe zakładanie (Donning)",
        desc: "Wsuń stopy w buty wsunięte w nogawki spodni, podciągnij spodnie i załóż szelki. Kominiarkę wsuń na szyję przed założeniem kurtki, następnie zapnij zamek błyskawiczny i listwę rzepową.",
        checklist: [
          "Kołnierz postawiony i zapięty na rzep pod brodą.",
          "Ściągacze nadgarstkowe (wristlets) dobrze przylegają do dłoni.",
          "Nogawki spodni zachodzą na cholewki butów bez podwijania."
        ]
      },
      {
        title: "Kontrola wzajemna (Buddy Check / Partner Check)",
        desc: "Przed przekroczeniem strefy gorącej para strażaków wzajemnie weryfikuje szczelność połączeń między kurtką, rękawicami, kominiarką i maską SCBA.",
        checklist: [
          "Brak odsłoniętej skóry na szyi, karku i nadgarstkach.",
          "Pasek podbródkowy hełmu zapięty.",
          "Brak wystających, niezabezpieczonych przewodów lub narzędzi."
        ]
      },
      {
        title: "Zdjęcie i wstępne oczyszczenie po akcji",
        desc: "Po opuszczeniu strefy gorącej zdejmij zabrudzone elementy metodą ograniczającą kontakt skóry z sadzą. Zanieczyszczone ubranie nie trafia do kabiny mieszkalnej remizy.",
        checklist: [
          "Wykonaj wstępne spłukanie i szczotkowanie (Gross Decon) na miejscu akcji.",
          "Spakuj brudny komplet do szczelnego worka na sprzęt skażony.",
          "Przebierz się w czyste ubranie zapasowe (Clean Cab concept)."
        ]
      }
    ],
    table: {
      caption: "Budowa trzywarstwowego ubrania bojowego według założeń NFPA 1971",
      headers: ["Warstwa", "Rola ochronna", "Typowe uszkodzenia do wykrycia"],
      rows: [
        ["Outer Shell (powłoka zewnętrzna)", "Odporność na płomień, przetarcia, rozdarcia i czynniki mechaniczne", "Przepalenia, rozcięcia, sztywność od przegrzania, ubytki pasów odblaskowych"],
        ["Moisture Barrier (membrana)", "Bariera dla wody, gorącej pary i płynów biologicznych przy odprowadzaniu potu", "Rozwarstwienie, pęknięcia na szwach, zacieki chemiczne lub ropopochodne"],
        ["Thermal Liner (warstwa termoizolacyjna)", "Główna bariera ograniczająca przenikanie ciepła do ciała strażaka", "Ślady przypalenia, zbicie włókniny, brak ciągłości po praniu lub naprawie"]
      ]
    },
    safety: {
      level: "danger",
      title: "Kluczowe ograniczenia i ryzyko termiczne / rakotwórcze",
      items: [
        "Turnout Gear nie jest odporne na substancje chemiczne klasy HazMat ani na długotrwały kontakt z otwartym ogniem.",
        "Mokre ubranie gwałtownie traci izolacyjność termiczną i może wywołać oparzenia parowe (steam burns) przy nagłym wzroście temperatury.",
        "Zanieczyszczenie sadzą zawiera wielopierścieniowe węglowodory aromatyczne (WWA) i metale ciężkie — nie jedz, nie pij i nie dotykaj twarzy w brudnym ubraniu.",
        "Ubranie wycofuje się ze służby lub wysyła do naprawy autoryzowanej, jeśli którakolwiek warstwa jest przerwana lub zsztywniała od przegrzania."
      ]
    },
    rpExample: {
      title: "Wyjazd roty Engine 18 na pożar budynku mieszkalnego",
      dispatch: "Dispatch: Engine 18, Truck 18, Battalion 1 — respond to a reported structure fire at Strawberry Avenue. Smoke visible from the second floor.",
      radio: [
        "Engine 18: Engine 18 responding, full structural turnout gear.",
        "Engine 18 (po dojeździe): Engine 18 on scene, two-story residential, working fire. Crews donning SCBA and checking PPE seals."
      ],
      narrative: [
        "Załoga przed wyjazdem z remizy zakłada Bunker Pants na butach, poprawia szelki i sprawdza, czy pętla DRD nie jest zaplątana.",
        "Po przybyciu na miejsce strażacy zapinają kurtki pod samą szyję, zakładają kominiarki i wykonują szybki Buddy Check przed rozwinięciem linii gaśniczej.",
        "Po zakończeniu akcji rota nie wsiada w brudnym ubraniu do czystej części wozu — sprzęt przechodzi wstępne oczyszczenie z sadzy."
      ],
      rpNote: "W FiveM RP użyj krótkiego opisu /me potwierdzającego kompletny strój bojowy i kontrolę zapięć zamiast niepotrzebnego odgrywania każdej pojedynczej klamry podczas dynamicznego wyjazdu."
    },
    commonMistakes: [
      "Wchodzenie do pożaru z rozpiętym kołnierzem lub bez założonej kominiarki.",
      "Praca w ubraniu bojowym bez aparatu SCBA w strefie zadymienia lub rozbiórki (Overhaul).",
      "Przechowywanie brudnego, pachnącego dymem ubrania w szafce z ubraniami cywilnymi lub w kabinie pojazdu.",
      "Suszenie mokrego kompletu na bezpośrednim słońcu lub grzejniku, co degraduje materiały ochronne.",
      "Długotrwałe noszenie ciężkiego Turnout Gear w upale podczas zwykłych zdarzeń medycznych bez realnego zagrożenia ogniem."
    ],
    relatedIds: ["cat03-fire-helmet", "cat03-fire-gloves", "cat03-structural-boots", "cat03-protective-hood", "cat03-scba", "cat03-maintenance-decon"],
    sourceIds: ["nfpa_1971", "nfpa_1500", "osha_fire", "niosh_fire", "safd_rp"]
  },
  {
    id: "cat03-fire-helmet",
    categoryId: "cat-03",
    code: "3.2",
    title: "Hełm strażacki (Fire Helmet)",
    shortTitle: "Hełm strażacki",
    badge: "Ochrona Głowy • NFPA 1971",
    standardType: "real",
    tags: ["helmet", "hełm", "ochrona głowy", "NFPA 1971", "Bourkes", "przyłbica", "pasek podbródkowy", "tradycyjny", "modern"],
    summary:
      "Hełm bojowy chroni głowę i kark strażaka przed spadającymi odłamkami, uderzeniami o elementy konstrukcji, gorącą wodą, odpryskami i promieniowaniem cieplnym. W USA spotyka się zarówno klasyczne hełmy skórzane/tradycyjne z długim rondem (Traditional), jak i nowoczesne modele kompozytowe (Modern).",
    photoId: "fire_helmet",
    basicInfo: [
      "Zgodnie z normą NFPA 1971 hełm strukturalny musi posiadać skorupę odporną na uderzenie i przebicie, zawieszenie wewnętrzne (suspension system) absorbujące energię, osłonę karku i uszu (ear flaps), ochronę oczu (przyłbica lub gogle) oraz dwupunktowy pasek podbródkowy (chin strap).",
      "Charakterystyczne długie tylne rondo (brim) hełmów amerykańskich kieruje gorącą wodę i odłamki z dala od szyi i kołnierza kurtki. W wielu jednostkach kolor hełmu oraz przednia tarcza identyfikacyjna (helmet shield / frontispiece) informują o stopniu lub roli na akcji — np. czarny dla strażaków, czerwony dla Company Officer/Captain, biały dla Chief Officers (zależnie od lokalnej polityki departamentu).",
      "Prawidłowo wyregulowana więźba i zapięty pasek podbródkowy są kluczowe: hełm, który spadnie podczas przeciskania się przez okno lub uderzenia spadającym stropem, przestaje pełnić jakąkolwiek funkcję ochronną."
    ],
    purpose:
      "Ochrona głowy, twarzy, oczu i karku przed zagrożeniami mechanicznymi, termicznymi oraz porażeniem prądem podczas działań ratowniczo-gaśniczych.",
    whenToUse: [
      "Wszystkie pożary wewnętrzne i zewnętrzne w obiektach budowlanych.",
      "Wypadki drogowe, działania z użyciem narzędzi hydraulicznych i stabilizacyjnych.",
      "Prace na dachu (wentylacja pionowa) oraz działania rozbiórkowe (Overhaul).",
      "Zabezpieczenie strefy podczas silnego wiatru, gruzowisk i ryzyka spadających przedmiotów."
    ],
    equipment: [
      { name: "Hełm strukturalny z tarczą identyfikacyjną (Helmet Shield)", note: "Kolor tarczy/hełmu określa funkcję zgodnie z zasadami departamentu." },
      { name: "Gogle lub opuszczana przyłbica (Face Shield / Bourkes)", note: "Sama przyłbica nie zastępuje maski SCBA w dymie." },
      { name: "Ochraniacze uszu i karku (Ear Flaps)", note: "Muszą być opuszczone podczas działań w środowisku pożaru." },
      { name: "Latarka nahełmowa", linkId: "cat03-flashlight", note: "Montaż wyłącznie na zatwierdzonym uchwycie producenta." }
    ],
    flowchart: {
      title: "Sprawdzenie i przygotowanie hełmu przed działaniami",
      nodes: [
        { id: "h1", label: "Pobranie hełmu z wozu lub wieszaka", type: "start" },
        { id: "h2", label: "Oględziny skorupy, zawieszenia, osłony karku i gogli", type: "process" },
        { id: "h3", label: "Czy wykryto pęknięcia, głębokie wgniecenia lub stopienie?", type: "decision", yesTo: "h4", noTo: "h5" },
        { id: "h4", label: "Wycofaj hełm z użycia i zgłoś oficerowi", type: "warning", detail: "Uszkodzony hełm nie absorbuje energii uderzenia." },
        { id: "h5", label: "Załóż hełm na kominiarkę / maskę SCBA i zapnij pasek", type: "process", detail: "Upewnij się, że osłony uszu zasłaniają wrażliwe miejsca." },
        { id: "h6", label: "Hełm gotowy do bezpiecznej pracy", type: "end" }
      ]
    },
    steps: [
      {
        title: "Dopasowanie rozmiaru i więźby",
        desc: "Wyreguluj pokrętło z tyłu hełmu tak, aby pewnie trzymał się głowy nawet przy pochyleniu do przodu bez ściskania skroni.",
        checklist: [
          "Więźba wewnętrzna czysta i prawidłowo wpięta w uchwyty.",
          "Odległość między skorupą a głową zapewnia strefę zgniotu.",
          "Brak nadmiernych naklejek zakrywających uszkodzenia skorupy."
        ]
      },
      {
        title: "Ochrona uszu i oczu",
        desc: "Przed wejściem do budynku lub rozpoczęciem cięcia blachy opuść ear flaps i gogle ochronne (jeśli nie masz założonej maski SCBA).",
        checklist: [
          "Ear flaps opuszczone i niepodwinięte do środka.",
          "Gogle/przyłbica czyste i bez głębokich rys ograniczających widoczność."
        ]
      },
      {
        title: "Zabezpieczenie paska podbródkowego",
        desc: "Zapnij pasek pod brodą zawsze przy pracy w ruchu, na drabinie lub w środowisku zadymionym. Pasek nie może wisieć luźno.",
        checklist: [
          "Klamra pewnie zatrzaśnięta.",
          "Pasek nie koliduje z uszczelnieniem maski SCBA."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo użytkowania hełmu",
      items: [
        "Przyłbica i okulary typu Bourkes nie zastępują pełnej maski oddechowej ani certyfikowanych gogli podczas cięcia szkła lub metalu.",
        "Po silnym uderzeniu lub działaniu ekstremalnej temperatury hełm musi przejść przegląd niezależnie od tego, czy wygląda na cały.",
        "Nie wierć otworów w skorupie ani nie maluj jej farbami niezatwierdzonymi przez producenta — osłabia to strukturę i odporność dielektryczną."
      ]
    },
    rpExample: {
      title: "Identyfikacja dowódcy na miejscu akcji",
      dispatch: "Dispatch: Structure fire — Battalion 1 assuming command.",
      radio: [
        "Engine 18 Captain: Engine 18 to Battalion 1, we're at the Alpha side.",
        "Battalion 1: Copy, look for the white helmet at the command buggy."
      ],
      narrative: [
        "Przybywający na miejsce strażacy od razu odróżniają funkcje dzięki kolorom hełmów i tarcz identyfikacyjnych.",
        "Przed wejściem w dym operatorzy opuszczają ear flaps i kontrolują, czy pasek podbródkowy nie nachodzi na kołnierz uszczelniający maski."
      ],
      rpNote: "W FiveM RP kolor hełmu ułatwia szybkie rozpoznanie ról IC, Captaina i strażaków liniowych bez konieczności ciągłego sprawdzania nicków."
    },
    commonMistakes: [
      "Wchodzenie do strefy zagrożenia bez zapiętego paska podbródkowego.",
      "Zostawianie podwiniętych osłon uszu (ear flaps) w gorącym środowisku.",
      "Trzymanie gogli na hełmie zamiast na oczach podczas cięcia pojazdu lub rozbiórki sufitu.",
      "Doklejanie niezatwierdzonych akcesoriów lub używanie hełmu z pękniętą skorupą."
    ],
    relatedIds: ["cat03-turnout-gear", "cat03-protective-hood", "cat03-scba-facepiece", "cat03-flashlight"],
    sourceIds: ["nfpa_1971", "nfpa_1500", "nfpa_1001"]
  },
  {
    id: "cat03-fire-gloves",
    categoryId: "cat-03",
    code: "3.3",
    title: "Rękawice strażackie (Firefighting Gloves)",
    shortTitle: "Rękawice",
    badge: "Ochrona Dłoni • NFPA 1971",
    standardType: "real",
    tags: ["gloves", "rękawice", "ochrona dłoni", "NFPA 1971", "zręczność", "nadgarstki", "oparzenia"],
    summary:
      "Specjalistyczne rękawice bojowe chronią dłonie i nadgarstki przed oparzeniami termicznymi, kontaktem z gorącymi powierzchniami, szkłem, metalem oraz przesiąkaniem wody. Wymagają kompromisu między maksymalną ochroną a sprawnością chwytu.",
    photoId: "fire_gloves_boots",
    basicInfo: [
      "Dłonie strażaka należą do części ciała najczęściej narażonych na oparzenia i skaleczenia podczas działań. Rękawice strukturalne zgodne z NFPA 1971 mają trzy warstwy analogiczne do kurtki bojowej i występują z krótkim ściągaczem (wristlet) lub wydłużonym mankietem (gauntlet).",
      "Do działań przy wypadkach drogowych lub ratownictwie technicznym (bez ognia) często stosuje się lżejsze rękawice techniczne (Extrication Gloves), zapewniające lepszą precyzję przy obsłudze paneli, narzędzi hydraulicznych i małych elementów, natomiast do działań medycznych wyłącznie jednorazowe rękawice nitrylowe.",
      "Źle dobrane — za małe lub za duże — rękawice znacznie zwiększają ryzyko oparzeń uciskowych (przy ciasnym chwycie warstwa izolacyjna się spłaszcza) albo uniemożliwiają bezpieczne operowanie prądownicą i radiostacją."
    ],
    purpose:
      "Ochrona dłoni i nadgarstków przed urazami termicznymi, mechanicznymi i kontaktem z wilgocią przy zachowaniu zdolności operowania sprzętem gaśniczym i ratowniczym.",
    whenToUse: [
      "W każdym pożarze budynku, pojazdu lub śmietnika przy kontakcie z ciepłem, dymem i prądownicami.",
      "Podczas pracy z narzędziami ręcznymi (Halligan, topór, bosak) i drabinami.",
      "W trakcie przeszukiwania pomieszczeń (Primary/Secondary Search) i rozbiórki pogorzeliska.",
      "Podczas zabezpieczenia przewodów ciśnieniowych i linii wężowych."
    ],
    equipment: [
      { name: "Rękawice strukturalne (Structural Gloves)", note: "Do pożarów i środowiska wysokiej temperatury." },
      { name: "Rękawice techniczne (Extrication Gloves)", note: "Do cięcia metalu, rozbijania szkła i pracy z hydrauliką (bez otwartego ognia)." },
      { name: "Jednorazowe rękawice nitrylowe (EMS)", note: "Stosowane pod rękawice robocze lub samodzielnie przy udzielaniu pomocy medycznej." }
    ],
    flowchart: {
      title: "Dobór odpowiedniego rodzaju rękawic do zadania",
      nodes: [
        { id: "g1", label: "Określ rodzaj zadania na akcji", type: "start" },
        { id: "g2", label: "Czy występuje ogień, żar lub wysoka temperatura?", type: "decision", yesTo: "g3", noTo: "g4" },
        { id: "g3", label: "Załóż rękawice strukturalne (NFPA 1971)", type: "process", detail: "Sprawdź zakładkę ze ściągaczem kurtki (zero szczelin)." },
        { id: "g4", label: "Czy to kontakt z pacjentem / płynami biologicznymi?", type: "decision", yesTo: "g5", noTo: "g6" },
        { id: "g5", label: "Załóż rękawice nitrylowe EMS", type: "process", detail: "Wymieniaj po każdym pacjencie lub rozdarciu." },
        { id: "g6", label: "Użyj rękawic technicznych (Extrication)", type: "process", detail: "Chronią przed szkłem i ostrymi krawędziami." },
        { id: "g7", label: "Bezpieczna praca dłońmi", type: "end" }
      ]
    },
    steps: [
      {
        title: "Dopasowanie i kontrola przed założeniem",
        desc: "Sprawdź, czy palce rękawic nie są zgniecione, dziurawe lub nasiąknięte paliwem czy olejem.",
        checklist: [
          "Szwy na końcach palców są całe.",
          "Wkładka wewnętrzna nie wysuwa się podczas zdejmowania rękawicy.",
          "Brak sztywnych, skurczonych od temperatury miejsc na skórze dłoni."
        ]
      },
      {
        title: "Szczelne połączenie z mankietem kurtki",
        desc: "Wsuń rękawicę tak, aby nie było żadnego paska gołej skóry między ściągaczem kurtki a mankietem rękawicy — szczególnie podczas unoszenia rąk.",
        checklist: [
          "Podnieś ręce nad głowę i sprawdź, czy nie pojawia się szczelina.",
          "Wsuń pętlę na kciuk kurtki (thumb loop), jeśli model ją posiada."
        ]
      },
      {
        title: "Ochrona przed wilgocią i szybka wymiana",
        desc: "Przemoczone rękawice wymień na zapasową parę natychmiast po wyjściu z roty — woda przewodzi ciepło wielokrotnie szybciej niż powietrze.",
        checklist: [
          "Zapasowa para suchych rękawic w kieszeni lub wozie.",
          "Brudne rękawice oddzielone do prania / dekontaminacji."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa dla dłoni",
      items: [
        "Rękawice techniczne (Extrication) nie posiadają ochrony termicznej do pracy w pożarach budynków — nie wchodź w nich do strefy ogniowej.",
        "Mokre rękawice bojowe mogą błyskawicznie spowodować oparzenia parowe podczas chwytania gorącej klamki lub prądownicy.",
        "Unikaj zaciskania dłoni bezpośrednio na rozgrzanych metalowych elementach — nawet dobra rękawica przeniesie ciepło pod wpływem silnego ścisku."
      ]
    },
    rpExample: {
      title: "Wybór rękawic przy wypadku z pożarem komory silnika",
      dispatch: "Dispatch: Engine 18, respond to a vehicle collision with smoke from the hood on Olympic Freeway.",
      radio: [
        "Engine 18: Engine 18 on scene, two vehicles, light smoke from engine bay. Crew switching to structural gloves for suppression."
      ],
      narrative: [
        "Pierwszy strażak podchodzi z linią gaśniczą i Halliganem w pełnych rękawicach strukturalnych.",
        "Drugi członek załogi po ugaszeniu i sprawdzeniu stabilności zakłada rękawice nitrylowe pod techniczne, aby pomóc kierowcy i zabezpieczyć rany."
      ],
      rpNote: "Pokazanie świadomej zmiany rękawic (strukturalne do ognia, techniczne do blachy, nitrylowe do pacjenta) buduje wysoki realizm RP."
    },
    commonMistakes: [
      "Gaszenie pożaru w lekkich rękawicach technicznych lub bez rękawic.",
      "Badanie pacjenta w brudnych od sadzy i oleju rękawicach bojowych.",
      "Dalsze noszenie rękawic z wywiniętą lub dziurawą podszewką.",
      "Praca bez nałożenia rękawicy na ściągacz kurtki (odsłonięty nadgarstek)."
    ],
    relatedIds: ["cat03-turnout-gear", "cat03-structural-boots", "cat03-hand-tools", "cat03-medical-kit-ems"],
    sourceIds: ["nfpa_1971", "nfpa_1500", "osha_fire"]
  },
  {
    id: "cat03-structural-boots",
    categoryId: "cat-03",
    code: "3.4",
    title: "Buty strażackie (Structural Boots)",
    shortTitle: "Buty strażackie",
    badge: "Ochrona Stóp • NFPA 1971",
    standardType: "real",
    tags: ["boots", "buty", "bunker boots", "stalowy nosek", "podeszwa antyprzebiciowa", "NFPA 1971", "ochrona stóp"],
    summary:
      "Ciężkie buty ochronne typu Bunker Boots (skórzane lub gumowe/kompozytowe) wyposażone w wzmocniony nosek, wkładkę antyprzebiciową, odporną na wysoką temperaturę podeszwę i izolację termiczną. Chronią stopę i staw skokowy podczas pracy na gruzie, szkle i gorących powierzchniach.",
    photoId: "fire_gloves_boots",
    basicInfo: [
      "W amerykańskiej straży pożarnej buty bojowe dzielą się głównie na skórzane (Leather Pull-On) — lżejsze i lepiej stabilizujące kostkę podczas długiego noszenia — oraz gumowe (Rubber Pull-On), które są łatwiejsze do spłukania podczas dekontaminacji, lecz cięższe i mniej wygodne na długich podejściach.",
      "Każda para zgodna z NFPA 1971 musi posiadać ochronę palców (stalowy lub kompozytowy podnosek), odporność podeszwy na przebicie (np. gwoździe na pogorzelisku), ochronę śródstopia i podbicia oraz właściwości antypoślizgowe i odporność na ograniczony kontakt z gorącymi powierzchniami i prądem.",
      "Nogawki spodni bojowych zawsze muszą zachodzić na wierzch cholewek buta. Wkładanie spodni do środka butów powoduje wlewanie się wrzącej wody, żaru i odłamków prosto do stopy."
    ],
    purpose:
      "Zapewnienie ochrony stóp i stawów skokowych przed przebiciem, zmiażdżeniem, oparzeniami, poślizgnięciem oraz porażeniem prądem podczas działań gaśniczych i technicznych.",
    whenToUse: [
      "Każdy pożar budynku i pojazdu wymagający użycia kompletu Turnout Gear.",
      "Praca na pogorzelisku pełnym gwoździ, szkła, rozgrzanego asfaltu i zgliszczy.",
      "Wypadki drogowe z obecnością wycieków, szkła i ostrych fragmentów karoserii.",
      "Działania w wodzie stojącej podczas gaszenia lub zalanych piwnic (bez wchodzenia w głębokie wody płynące!)."
    ],
    equipment: [
      { name: "Buty strukturalne Pull-On (skórzane lub gumowe)", note: "Utrzymywane ze spodniami naciągniętymi na cholewki." },
      { name: "Skarpety odprowadzające wilgoć (wełna/syntetyk)", note: "Unikaj bawełny, która długo utrzymuje pot i zwiększa ryzyko otarć." },
      { name: "Spodnie bojowe (Bunker Pants)", linkId: "cat03-turnout-gear" }
    ],
    flowchart: {
      title: "Weryfikacja obuwia przed wejściem na strefę",
      nodes: [
        { id: "b1", label: "Założenie butów wraz ze spodniami Bunker Pants", type: "start" },
        { id: "b2", label: "Sprawdź bieżnik, czubki, pętle i brak uszkodzeń", type: "process" },
        { id: "b3", label: "Czy nogawki spodni swobodnie zakrywają górę cholewek?", type: "decision", yesTo: "b4", noTo: "b5" },
        { id: "b4", label: "Przejdź do dalszej kontroli PPE i SCBA", type: "process" },
        { id: "b5", label: "Popraw długość szelek / nogawek — nie wkładaj spodni w buty", type: "warning" },
        { id: "b6", label: "Obuwie gotowe do działań", type: "end" }
      ]
    },
    steps: [
      {
        title: "Codzienny przegląd podeszwy i szwów",
        desc: "Usuń z bieżnika wbite gwoździe, kawałki szkła oraz błoto. Sprawdź, czy cholewka nie rozkleja się od podeszwy.",
        checklist: [
          "Głębokość bieżnika zapewnia dobrą przyczepność.",
          "Brak pęknięć gumy lub głębokich rozcięć skóry.",
          "Uchwyty do wciągania buta (pull loops) całe i nieurwane."
        ]
      },
      {
        title: "Prawidłowe ułożenie względem spodni",
        desc: "W trakcie zakładania spodni zadbaj, by dolny brzeg nogawek leżał zewnętrznie na bucie, zasłaniając jego górną krawędź.",
        checklist: [
          "Woda spływająca po spodniach nie trafia do wnętrza buta.",
          "Wiązania lub suwaki (jeśli model je ma) całkowicie schowane."
        ]
      },
      {
        title: "Ograniczenie pracy w głębokiej wodzie",
        desc: "Buty strażackie nie są obuwiem ratownictwa wodnego — w silnym nurcie szybko nabierają wody i ciągną strażaka w dół.",
        checklist: [
          "Przy ratownictwie wodnym przebierz się w odpowiedni zestaw PFD/suchy skafander.",
          "Po powrocie z wody wysusz wnętrze butów w temperaturze pokojowej."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Niebezpieczeństwa przy nieprawidłowym użyciu obuwia",
      items: [
        "Włożenie nogawek do wnętrza butów grozi ciężkimi oparzeniami stóp przez gorącą wodę i żar.",
        "Buty bojowe nie nadają się do gaszenia pożarów lasów (Wildland wymaga specjalistycznych sznurowanych butów z wysoką stabilizacją kostki).",
        "Stanie w głębokiej lub płynącej wodzie w ciężkim Bunker Gear i butach stwarza śmiertelne ryzyko utonięcia."
      ]
    },
    rpExample: {
      title: "Rozbiórka pogorzeliska po pożarze garażu",
      dispatch: "Dispatch: Engine 18, continue overhaul operations, watch for sharp debris and nails.",
      radio: [
        "Engine 18: Copy, crews in full boots and gloves, checking floor stability."
      ],
      narrative: [
        "W garażu leżą przepalone belki z wystającymi gwoździami i potłuczone szyby.",
        "Strażak ostrożnie stawia stopy na stabilnych fragmentach podłogi, wiedząc, że stalowy nosek i podeszwa antyprzebiciowa dają ochronę, ale nie zwalniają z patrzenia pod nogi."
      ],
      rpNote: "W RP warto pamiętać o zmianie obuwia podczas akcji wodnych i leśnych — to prosty detal świadczący o wysokim poziomie wiedzy strażackiej."
    },
    commonMistakes: [
      "Wpychanie nogawek Bunker Pants do środka butów.",
      "Wchodzenie do rzeki lub zalanego tunelu w butach strukturalnych.",
      "Gaszenie pożaru trawy/lasu (Brush Fire) na stromym terenie w luźnych butach Pull-On.",
      "Ignorowanie drobnych gwoździ wbitych w bieżnik po akcji."
    ],
    relatedIds: ["cat03-turnout-gear", "cat03-fire-gloves", "cat03-maintenance-decon"],
    sourceIds: ["nfpa_1971", "nfpa_1500", "osha_fire"]
  },
  {
    id: "cat03-protective-hood",
    categoryId: "cat-03",
    code: "3.5",
    title: "Kominiarka ochronna (Protective Hood)",
    shortTitle: "Kominiarka ochronna",
    badge: "Ochrona Szyi i Głowy • NFPA 1971",
    standardType: "real",
    tags: ["hood", "kominiarka", "nomex", "particulate blocking", "szyja", "uszy", "rakotwórcze", "NFPA 1971"],
    summary:
      "Ognioodporna kominiarka (Nomex/PBI/aramid) zakrywa wrażliwe obszary skóry niezabezpieczone przez hełm i maskę SCBA: szyję, kark, uszy oraz część głowy. Nowoczesne modele posiadają także warstwę blokującą cząstki stałe (Particulate-Blocking Hood) ograniczającą ekspozycję na rakotwórczą sadzę.",
    photoId: "fire_hood_nomex",
    basicInfo: [
      "Uszy i szyja są jednymi z najsłabiej chronionych i jednocześnie najbardziej wrażliwych na oparzenia stref ciała strażaka. Kominiarka ochronna zamyka lukę pomiędzy krawędzią maski SCBA, kołnierzem kurtki i hełmem.",
      "Poza ochroną przed ogniem współczesne standardy bezpieczeństwa i profilaktyki nowotworowej (np. zalecenia NIOSH/USFA) mocno akcentują rolę kominiarek barierowych (Particulate-Blocking), które zatrzymują mikrocząstki dymu i toksyn przenikające przez zwykłe dzianiny.",
      "Ważna zasada praktyczna to zasada 'Swap Your Hood': każda jednostka powinna zapewniać czystą, zapasową kominiarkę na wozie, aby po każdym pożarze natychmiast zdjąć brudną i nie wchłaniać toksyn przez spoconą skórę szyi."
    ],
    purpose:
      "Eliminacja odsłoniętej skóry w rejonie głowy, szyi i uszu oraz ograniczenie wnikania rakotwórczych cząstek dymu do organizmu.",
    whenToUse: [
      "Każde wejście do strefy zadymionej, pożaru budynku lub pożaru pojazdu.",
      "Wszystkie działania z założoną maską SCBA w atmosferze niebezpiecznej.",
      "Rozbiórka pogorzeliska (Overhaul) w otoczeniu pyłów i gorącego żaru.",
      "Szkolenia z ogniem rzeczywistym (Live Fire Training)."
    ],
    equipment: [
      { name: "Kominiarka ognioodporna (najlepiej barierowa / Particulate-Blocking)", note: "Pierz po każdym pożarze zgodnie z instrukcją producenta." },
      { name: "Zapasowa czysta kominiarka w torbie osobistej", note: "Szybka wymiana po zakończeniu działań." },
      { name: "Maska oddechowa SCBA", linkId: "cat03-scba-facepiece" }
    ],
    flowchart: {
      title: "Prawidłowa kolejność zakładania kominiarki z maską SCBA",
      nodes: [
        { id: "c1", label: "Zsuń czystą kominiarkę na szyję przed założeniem maski", type: "start" },
        { id: "c2", label: "Załóż maskę SCBA bezpośrednio na skórę twarzy", type: "process", detail: "Krawędź maski musi przylegać do skóry, NIE do materiału kominiarki!" },
        { id: "c3", label: "Czy uszczelnienie maski jest szczelne (bez podwiniętego materiału)?", type: "decision", yesTo: "c4", noTo: "c5" },
        { id: "c4", label: "Naciągnij kominiarkę na głowę i nachodząco na rant maski", type: "process", detail: "Kołnierz kurtki nałóż na dolny fartuch kominiarki." },
        { id: "c5", label: "Popraw ułożenie maski — usuń tkaninę spod uszczelki", type: "warning" },
        { id: "c6", label: "Wykonaj kontrolę wzrokową partnera i załóż hełm", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola stanu przed dyżurem",
        desc: "Upewnij się, że kominiarka jest czysta, sucha, nie jest rozciągnięta w otworze na twarz i nie posiada dziur ani przepaleń.",
        checklist: [
          "Szwy wokół otworu twarzowego całe i elastyczne.",
          "Brak widocznych zabrudzeń sadzą z poprzedniej zmiany.",
          "Długi fartuch (bib) niezwinięty pod spodem."
        ]
      },
      {
        title: "Założenie bez naruszania szczelności maski",
        desc: "Najpierw załóż kominiarkę na szyję, potem dociśnij maskę SCBA i dociągnij paski. Dopiero na końcu naciągnij kaptur kominiarki na tył głowy i brzegi maski.",
        checklist: [
          "Zero materiału między gumą uszczelniającą maski a skórą twarzy.",
          "Całe uszy, policzki poza maską oraz kark są zakryte."
        ]
      },
      {
        title: "Natychmiastowa wymiana po pożarze",
        desc: "Po wyjściu z akcji zdejmij zabrudzoną kominiarkę, przetrzyj szyję i twarz chusteczkami dekontaminacyjnymi, a brudny egzemplarz odłóż do prania.",
        checklist: [
          "Włóż czystą zapasową kominiarkę na następne wejście.",
          "Brudny egzemplarz umieść w worku na skażone PPE."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Ostrzeżenia dotyczące maski i higieny",
      items: [
        "Wciągnięcie krawędzi kominiarki pod uszczelkę maski SCBA powoduje ucieczkę powietrza i przenikanie toksycznego dymu do płuc.",
        "Nie noś mokrej lub przepoconej kominiarki ponownie w strefie wysokiej temperatury — szybko prowadzi do oparzeń uszu.",
        "Przez spoconą skórę szyi toksyny wchłaniają się wielokrotnie szybciej niż przez suchą — regularne pranie kominiarek to podstawa profilaktyki zdrowotnej."
      ]
    },
    rpExample: {
      title: "Partner Check przed wejściem na linię natarcia",
      dispatch: "Dispatch: Engine 18, interior attack authorized at residential fire.",
      radio: [
        "Engine 18 Nozzleman: Mask sealed, air on, hood over ears. Ready to push in."
      ],
      narrative: [
        "Strażak najpierw ściąga kominiarkę na kark, zakłada maskę SCBA i testuje szczelność.",
        "Dopiero gdy uszczelka przylega idealnie do skóry, naciąga kominiarkę na rant maski i pozwala partnerowi poprawić dolny fartuch pod kołnierzem kurtki."
      ],
      rpNote: "Nawet jedno zdanie o 'poprawnym ułożeniu kominiarki na krawędzi maski' pokazuje profesjonalne podejście do ochrony dróg oddechowych."
    },
    commonMistakes: [
      "Zakładanie maski SCBA na kominiarkę zamiast bezpośrednio na twarz.",
      "Praca w tej samej brudnej, przesiąkniętej sadzą kominiarce przez wiele kolejnych wyjazdów.",
      "Zostawianie odsłoniętego kawałka uszu lub szyi podczas zakładania hełmu.",
      "Wybieganie na pożar bez kominiarki z przekonaniem, że 'kołnierz wystarczy'."
    ],
    relatedIds: ["cat03-turnout-gear", "cat03-fire-helmet", "cat03-scba-facepiece", "cat03-maintenance-decon"],
    sourceIds: ["nfpa_1971", "niosh_fire", "nfpa_1500", "usfa"]
  },
  {
    id: "cat03-scba",
    categoryId: "cat-03",
    code: "3.6",
    title: "Aparat SCBA (Self-Contained Breathing Apparatus)",
    shortTitle: "Aparat SCBA",
    badge: "Ochrona Dróg Oddechowych • OSHA 1910.134",
    standardType: "hybrid",
    tags: ["SCBA", "aparat oddechowy", "IDLH", "butla", "ciśnienie", "powietrze", "nadciśnienie", "NFPA 1981", "2-in 2-out", "air management"],
    summary:
      "Niezależny aparat oddechowy zasilany sprężonym powietrzem (nie czystym tlenem!) w układzie nadciśnieniowym (positive pressure). Jest absolutnie niezbędny do przeżycia w zadymieniu, pożarach budynków i każdej atmosferze IDLH zgodnie z OSHA 29 CFR 1910.134.",
    photoId: "scba_pack",
    schematicId: "scba_diagram",
    basicInfo: [
      "SCBA (Self-Contained Breathing Apparatus) dostarcza strażakowi czyste, oddychalne powietrze z butli kompozytowej mocowanej na stelażu plecowym (backplate/harness). Wewnątrz maski utrzymywane jest lekkie nadciśnienie — w razie drobnej nieszczelności powietrze ucieka na zewnątrz, zamiast wpuszczać trujący dym do środka.",
      "Najważniejsze elementy zestawu to: butla z zaworem głównym, reduktor ciśnienia (pierwszego stopnia), stelaż z pasami biodrowym i naramiennymi, wąż wysokiego/średniego ciśnienia, manometr / HUD w masce, automat płucny (regulator drugiego stopnia / MMR), zintegrowany alarm PASS oraz uniwersalne złącze ratownicze (EBSS / UAC) do podania powietrza poszkodowanemu koledze.",
      "Czas pracy butli jest zawsze krótszy od jej nazwy handlowej (np. butle określane jako '30-minutowe' lub '45-minutowe' przy dużym wysiłku w pożarze i ciężkim oddechu strażaka opróżniają się znacznie szybciej!). Dlatego stosuje się zasadę Air Management (Rule of Air Management — ROAM): planuj wyjście ze strefy niebezpiecznej zanim zabrzmi alarm rezerwy."
    ],
    purpose:
      "Całkowita ochrona dróg oddechowych strażaka przed dymem, tlenkiem węgla (CO), cyjanowodorem (HCN), niedoborem tlenu i toksycznymi gazami pożarowymi.",
    whenToUse: [
      "Wszystkie pożary wewnętrzne (Structure Fire) oraz atmosfera IDLH (Immediately Dangerous to Life or Health).",
      "Pożary pojazdów, kontenerów i śmietników (dym z tworzyw sztucznych jest wysoce toksyczny!).",
      "Rozbiórka pogorzeliska (Overhaul) dopóki pomiary detektorem gazów nie potwierdzą bezpiecznej atmosfery.",
      "Nieznane wycieki chemiczne, zapach gazu lub przestrzenie zamknięte (Confined Space)."
    ],
    equipment: [
      { name: "Stelaż SCBA z pasami i zintegrowanym alarmem PASS", linkId: "cat03-pass-system" },
      { name: "Butla sprężonego powietrza (sprawdzona ciśnieniem i ważnością próby)", note: "Zawiera filtrowane powietrze oddechowe, nie czysty tlen." },
      { name: "Maska oddechowa SCBA", linkId: "cat03-scba-facepiece" },
      { name: "Zapasowe butle na wozie / Air and Light Unit", linkId: "cat04-air-light-unit" }
    ],
    flowchart: {
      title: "Zarządzanie powietrzem i wejście do strefy IDLH (Air Management)",
      nodes: [
        { id: "s1", label: "Załóż SCBA i odkręć zawór butli do pełna", type: "start", detail: "Sprawdź manometr, HUD w masce oraz test alarmu PASS." },
        { id: "s2", label: "Czy ciśnienie mieści się w zakresie operacyjnym i test PASS OK?", type: "decision", yesTo: "s3", noTo: "s4" },
        { id: "s3", label: "Wejście w składzie minimum 2-In / 2-Out (OSHA)", type: "process", detail: "Monitoruj zużycie powietrza i poziom zmęczenia co kilka minut." },
        { id: "s4", label: "Wymień butlę / aparat — zakaz wejścia z niesprawnym SCBA", type: "warning" },
        { id: "s5", label: "Czy osiągnięto poziom powrotu / włączył się alarm niskiego ciśnienia (Vibralert)?", type: "decision", yesTo: "s6", noTo: "s3" },
        { id: "s6", label: "Natychmiastowe wyjście całej roty ze strefy gorącej!", type: "warning", detail: "Jeśli utkniesz lub zabraknie powietrza — natychmiast ogłoś MAYDAY." },
        { id: "s7", label: "Strefa czysta — wymiana butli, Rehab i kontrola", type: "end" }
      ]
    },
    steps: [
      {
        title: "Codzienna kontrola przed zmianą (Morning Check)",
        desc: "Sprawdź ciśnienie w butli, szczelność układu po zakręceniu zaworu (test spadku ciśnienia), działanie zaworu obejściowego (bypass), alarmu niskiego ciśnienia oraz modułu PASS.",
        checklist: [
          "Butla naładowana do wymaganego poziomu gotowości.",
          "Pasy naramienne, klamra piersiowa i pas biodrowy poluzowane i gotowe do szybkiego założenia.",
          "Brak świstu uciekającego powietrza po pełnym otwarciu zaworu."
        ]
      },
      {
        title: "Zakładanie (Over-the-Head lub Coat Method)",
        desc: "Przenoś ciężar butli na biodrach poprzez dociśnięty pas biodrowy (Hip Belt), nie na samych ramionach. Zapnij pas piersiowy.",
        checklist: [
          "Stelaż leży stabilnie i nie obija się o hełm podczas pochylania.",
          "Wąż automatu płucnego nie jest przygnieciony przez pasy."
        ]
      },
      {
        title: "Przejście na powietrze (Go On Air)",
        desc: "Zawsze odkręcaj zawór butli do końca. Wepnij regulator (MMR) w maskę przed wejściem w dym i upewnij się, że słyszysz i czujesz normalny przepływ powietrza.",
        checklist: [
          "Maska sprawdzona szczelnością na skórze.",
          "Zasada 2-In / 2-Out spełniona (chyba że trwa bezpośrednie ratowanie życia)."
        ]
      },
      {
        title: "Kontrola powietrza i bezpieczny odwrót",
        desc: "W grupie zawsze kierujemy się poziomem powietrza strażaka z najniższym wskazaniem. Alarm niskiego ciśnienia (ok. 33% w nowszych standardach NFPA; ok. 25% w starszych) oznacza, że rezerwa miała wystarczyć na WYJŚCIE, a nie na 'jeszcze chwilę gaszenia'.",
        checklist: [
          "Regularny raport poziomu powietrza do lidera roty lub IC.",
          "Wymiana butli i krótka regeneracja (Rehab) po opróżnieniu zestawu."
        ]
      }
    ],
    table: {
      caption: "Znaczenie poziomów ciśnienia i reakcja zespołu",
      headers: ["Poziom (orientacyjnie)", "Wskazanie", "Wymagane działanie roty"],
      rows: [
        ["Pełna butla (~90–100%)", "Zielony HUD", "Pełna gotowość operacyjna do przydzielonego zadania."],
        ["Ok. połowa (~50%)", "Żółty / informacyjny", "Oceń drogę powrotu, czas do końca zadania i głębokość wejścia."],
        ["Rezerwa (~33% wg nowszych norm NFPA; starsze ~25%)", "Alarm akustyczny / wibracyjny (Vibralert) / czerwony HUD", "Natychmiastowe wyjście całej roty ze strefy IDLH — zakaz kontynuowania ataku!"],
        ["Brak powietrza / uwięzienie", "Ryzyko utraty świadomości", "Natychmiastowe wywołanie MAYDAY na kanale taktycznym, użycie zaworu bypass lub podpięcie EBSS/buddy breathing."]
      ]
    },
    safety: {
      level: "danger",
      title: "Zasady życia i śmierci przy pracy z SCBA",
      items: [
        "W butli SCBA znajduje się zwykłe filtrowane powietrze, NIE czysty tlen (czysty tlen w pożarze wywołałby katastrofalne zagrożenie wybuchem/przyspieszeniem spalania).",
        "Nigdy nie zdejmuj maski podczas Overhaul tylko dlatego, że 'nie widać już płomieni' — niewidoczny CO i HCN zabijają po cichu.",
        "Gdy zawór butli jest tylko częściowo otwarty, przy dużym wysiłku może zabraknąć przepływu — zawsze odkręcaj do oporu (full open).",
        "Alarm niskiego ciśnienia to czas wyjścia, a nie sygnał, że 'zostało jeszcze sporo pracy'."
      ]
    },
    rpExample: {
      title: "Alarm rezerwy powietrza w trakcie przeszukiwania 2. piętra",
      dispatch: "Dispatch: Engine 18, working structure fire, interior crews operating on floor 2.",
      radio: [
        "Engine 18 Interior: Command, Engine 18 interior. We're at half air, moving down the hallway toward bedroom 2.",
        "Engine 18 Interior (po kilku minutach): Command, Engine 18 low-air alarm active on one pack. Entire team backing out to Alpha side now.",
        "Command (Battalion 1): Copy, backing out. Engine 19 is staged to rotate in."
      ],
      narrative: [
        "Zamiast ignorować alarm Vibralert i kończyć przeszukiwanie, cała dwójka utrzymuje kontakt fizyczny i wraca po linii gaśniczej na zewnątrz.",
        "Na zewnątrz oficer kieruje rotę na wymianę butli przy pojeździe i odpoczynek w punkcie Rehab."
      ],
      rpNote: "W FiveM RP nie trzeba liczyć co do sekundy każdego PSI — ważne, by odgrywać realne zużycie powietrza, nie być 'nieśmiertelnym' i reagować na alarm rezerwy odwrotem całej roty."
    },
    commonMistakes: [
      "Nazywanie butli SCBA 'butlą z tlenem' (oxygen tank) — to poważny błąd terminologiczny.",
      "Kontynuowanie akcji po włączeniu się alarmu niskiego ciśnienia (Vibralert).",
      "Zdejmowanie maski podczas rozbiórki lub przy pożarze samochodu z uwagi na 'lekki dym'.",
      "Niedokręcenie pasa biodrowego, przez co cały ciężar ciągnie ramiona i męczy strażaka.",
      "Wchodzenie samemu bez partnera (złamanie zasady Two-In / Two-Out)."
    ],
    relatedIds: ["cat03-scba-facepiece", "cat03-pass-system", "cat03-protective-hood", "cat03-turnout-gear", "cat04-air-light-unit"],
    sourceIds: ["osha_fire", "nfpa_1500", "nfpa_1971", "niosh_fire", "safd_rp"]
  },
  {
    id: "cat03-scba-facepiece",
    categoryId: "cat-03",
    code: "3.7",
    title: "Maska oddechowa (SCBA Facepiece)",
    shortTitle: "Maska SCBA",
    badge: "Ochrona Dróg Oddechowych • OSHA 1910.134",
    standardType: "real",
    tags: ["facepiece", "maska", "SCBA", "szczelność", "Fit Test", "zarost", "HUD", "komunikacja", "wizjer"],
    summary:
      "Osobista część twarzowa aparatu SCBA wyposażona w szeroki wizjer panoramiczny, wewnętrzną półmaskę (nose cup), membranę głosową, wskaźnik HUD oraz gniazdo automatu płucnego (MMR). Każdy strażak musi posiadać własny, dopasowany rozmiarowo egzemplarz potwierdzony testem Fit Test.",
    photoId: "scba_mask",
    basicInfo: [
      "Maska SCBA tworzy barierę między twarzą strażaka a toksycznym środowiskiem. Jej uszczelnienie (face seal) musi ściśle przylegać do czystej skóry twarzy. Z tego powodu zgodnie z OSHA 29 CFR 1910.134 zabroniony jest zarost (broda, długie baki) w strefie przylegania kołnierza uszczelniającego maski.",
      "Wewnątrz maski znajduje się mniejsza półmaska nosowo-ustna (nose cup), która ogranicza parowanie wizjera i zmniejsza ilość wydychanego dwutlenku węgla pozostającego w masce. Przycisk lub dźwignia w okolicy gniazda regulatora ułatwia wypinanie oraz przełączanie między powietrzem z atmosfery (przed wejściem) a powietrzem z butli.",
      "Współczesne maski mają również wbudowane diody HUD (Heads-Up Display) pokazujące przybliżony stan ciśnienia w butli bez konieczności odrywania wzroku i szukania manometru w całkowitej ciemności oraz wzmacniacze głosu (voice amplifier) ułatwiające meldunki radiowe."
    ],
    purpose:
      "Zapewnienie szczelnego, indywidualnie dopasowanego doprowadzenia powietrza oddechowego oraz wyraźnego pola widzenia i możliwości mówienia w dymie.",
    whenToUse: [
      "Zawsze wraz z aparatem SCBA w każdej atmosferze pożarowej i IDLH.",
      "Podczas treningów zadymienia i testów orientacji (Confidence Maze).",
      "W strefach o nieznanym stężeniu gazów toksycznych lub dymu z pożarów aut."
    ],
    equipment: [
      { name: "Osobista maska SCBA w rozmiarze S/M/L (z ważnym Fit Test)", note: "Przechowywana w pokrowcu ochronnym." },
      { name: "Wkładka na okulary korekcyjne (Spectacle Kit)", note: "Zwykłe oprawki rozszczelniają maskę!" },
      { name: "Aparat SCBA", linkId: "cat03-scba" },
      { name: "Kominiarka ochronna", linkId: "cat03-protective-hood" }
    ],
    flowchart: {
      title: "Zakładanie maski SCBA i szybki test szczelności",
      nodes: [
        { id: "m1", label: "Wyjmij czystą maskę i poluzuj paski nagłowia", type: "start" },
        { id: "m2", label: "Włóż podbródek w maskę i naciągnij siatkę na głowę", type: "process" },
        { id: "m3", label: "Dociągnij najpierw dolne, potem środkowe i górne paski", type: "process", detail: "Równomiernie z obu stron!" },
        { id: "m4", label: "Czy po zasłonięciu gniazda i wdechu maska zasysa się do twarzy?", type: "decision", yesTo: "m5", noTo: "m6" },
        { id: "m5", label: "Naciągnij kominiarkę na krawędź maski i wepnij regulator", type: "process" },
        { id: "m6", label: "Usuń przeszkodę (włosy, pasek, kominiarkę) i popraw paski", type: "warning" },
        { id: "m7", label: "Oddychanie z butli gotowe", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola wizjera i membran",
        desc: "Obejrzyj wizjer pod światło w poszukiwaniu głębokich rys, pęknięć lub przypaleń. Sprawdź elastyczność gumy i czystość zaworu wydechowego.",
        checklist: [
          "Brak pęknięć na wizjerze i obudowie gniazda.",
          "Wszystkie paski nagłowia elastyczne i nieuszkodzone.",
          "Worek na maskę chroni ją przed słońcem i zarysowaniem."
        ]
      },
      {
        title: "Kontrola szczelności (Seal Check)",
        desc: "Po założeniu maski przyłóż dłoń do wlotu automatu i weź delikatny wdech — maska powinna lekko przylgnąć do twarzy bez słyszalnego syczenia.",
        checklist: [
          "Okulary korekcyjne wyłącznie w specjalnej ramce wewnętrznej.",
          "Gładko ogolona linia przylegania uszczelki.",
          "Diody HUD wyraźnie widoczne w polu peryferyjnym."
        ]
      },
      {
        title: "Mówienie przez maskę do radia",
        desc: "Przykładaj mikrofon (lapel mic) bezpośrednio do membrany głosowej maski, mów wolno, głośno i wyraźnie bez krzyczenia.",
        checklist: [
          "Krótkie i konkretne meldunki.",
          "Sprawdzenie, czy wąż regulatora nie ociera się o przycisk PTT."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zasady szczelności maski",
      items: [
        "Zwykłe okulary noszone pod maską niszczą uszczelnienie — używaj wyłącznie dedykowanego zestawu korekcyjnego.",
        "Zarost wzdłuż linii styku maski ze skórą łamie wymogi OSHA 1910.134 i pozwala na zasysanie toksycznego dymu.",
        "W przypadku rozbicia lub stopienia wizjera podczas akcji zasłoń wlot ręką/elementem ochronnym, natychmiast ogłoś MAYDAY i rozpocznij ewakuację."
      ]
    },
    rpExample: {
      title: "Meldunek w zadymionym korytarzu",
      dispatch: "Dispatch: Engine 18, provide status update on interior conditions.",
      radio: [
        "Engine 18 Interior: (lekko przytłumiony głos przez membranę) Engine 18 on floor two, heavy black smoke to the floor, zero visibility."
      ],
      narrative: [
        "Strażak przykłada gruszkę mikrofonu dokładnie do membrany głosowej na froncie maski, bierze spokojny oddech i przekazuje krótki komunikat CAN.",
        "Dzięki czystej, dopasowanej masce i sprawnemu HUD nie musi świecić latarką na klatkę piersiową, by wiedzieć, że wciąż ma ponad połowę powietrza."
      ],
      rpNote: "Krótkie, spokojne meldunki przez radio z wyraźnym podaniem lokalizacji oddają realizm mówienia przez maskę lepiej niż długie monologi."
    },
    commonMistakes: [
      "Zakładanie maski na nieogoloną brodę lub na kominiarkę.",
      "Nierówne dociąganie pasków, powodujące ucisk na czole i nieszczelność przy żuchwie.",
      "Przechowywanie maski luzem w kieszeni ze śrubokrętem lub kluczami (porysowanie wizjera).",
      "Mówienie w ramię lub do boku zamiast bezpośrednio do membrany głosowej."
    ],
    relatedIds: ["cat03-scba", "cat03-protective-hood", "cat03-portable-radio", "cat03-daily-inspection"],
    sourceIds: ["osha_fire", "nfpa_1500", "nfpa_1971"]
  },
  {
    id: "cat03-pass-system",
    categoryId: "cat-03",
    code: "3.8",
    title: "System PASS (Personal Alert Safety System)",
    shortTitle: "System PASS",
    badge: "Alarm Bezpieczeństwa • NFPA 1982 / 1500",
    standardType: "real",
    tags: ["PASS", "alarm bezruchu", "bezpieczeństwo", "MAYDAY", "RIT", "sygnalizator", "lokalizacja", "SCBA"],
    summary:
      "Sygnalizator osobistego zagrożenia emitujący bardzo głośny, pulsujący sygnał dźwiękowy i błyski LED, gdy strażak przestaje się poruszać lub ręcznie wciśnie przycisk alarmu. Zintegrowany z aparatem SCBA jest kluczowym narzędziem do odnalezienia poszkodowanego ratownika przez zespół RIT.",
    photoId: "pass_alarm",
    basicInfo: [
      "PASS (Personal Alert Safety System) ma jedno zadanie: zwrócić natychmiastową uwagę kolegów i ułatwić zlokalizowanie strażaka, który upadł, stracił przytomność, został przysypany lub wpadł w pułapkę w całkowitym dymie.",
      "Współczesne urządzenia są zintegrowane z aparatem SCBA i włączają się automatycznie w momencie odkręcenia zaworu butli. Urządzenie przechodzi w stan ostrzegawczy (pre-alarm) po ok. 20 sekundach bezruchu, a w pełny, przenikliwy alarm (full alarm) po ok. 30 sekundach braku ruchu.",
      "Oprócz trybu automatycznego każdy PASS posiada wyraźny czerwony przycisk alarmu ręcznego (manual activation) — należy go użyć natychmiast przy ogłoszeniu MAYDAY, nawet jeśli nadal się poruszasz lub oddychasz."
    ],
    purpose:
      "Skrócenie czasu wykrycia i zlokalizowania strażaka w stanie zagrożenia życia w zadymionym, głośnym lub zawalonym obiekcie.",
    whenToUse: [
      "Zawsze, gdy używany jest aparat SCBA w strefie zagrożenia (aktywacja automatyczna).",
      "Ręczne włączenie przycisku natychmiast po utknięciu, zawaleniu, urazie lub ogłoszeniu MAYDAY.",
      "Podczas każdego ćwiczenia pożarowego oraz treningów RIT (Rapid Intervention Team)."
    ],
    equipment: [
      { name: "Zintegrowany moduł PASS na stelażu SCBA", linkId: "cat03-scba" },
      { name: "Zespół RIT / RIC gotowy na zewnątrz", note: "Słucha sygnałów PASS i wchodzi w razie alarmu lub MAYDAY." },
      { name: "Radiostacja z przyciskiem alarmowym", linkId: "cat03-portable-radio" }
    ],
    flowchart: {
      title: "Reakcja na uruchomienie sygnału PASS podczas akcji",
      nodes: [
        { id: "p1", label: "Słyszalny dźwięk Pre-Alarm lub Full Alarm PASS", type: "start" },
        { id: "p2", label: "Czy to Twój własny moduł (bezruch podczas czekania)?", type: "decision", yesTo: "p3", noTo: "p4" },
        { id: "p3", label: "Natychmiast potrząśnij / porusz tułowiem, aby wyciszyć Pre-Alarm", type: "process" },
        { id: "p4", label: "Natychmiast sprawdź partnera i poproś o ciszę na radiu (czy ktoś ma problem?)", type: "warning" },
        { id: "p5", label: "Czy źródłem jest unieruchomiony / zaginiony strażak?", type: "decision", yesTo: "p6", noTo: "p7" },
        { id: "p6", label: "Zgłoś sytuację do IC — aktywacja MAYDAY i wejście zespołu RIT!", type: "warning", detail: "Kieruj się w stronę źródła dźwięku i świateł LED." },
        { id: "p7", label: "Zweryfikuj reset u użytkownika i zanotuj fałszywy alarm", type: "process" },
        { id: "p8", label: "Udzielenie pomocy lub wznowienie kontroli", type: "end" }
      ]
    },
    steps: [
      {
        title: "Test przed wejściem do strefy",
        desc: "Podczas rannej kontroli SCBA sprawdź, czy PASS aktywuje się po otwarciu zaworu powietrza, przechodzi przez pre-alarm i wyzwala głośny alarm główny po unieruchomieniu.",
        checklist: [
          "Brak słabej baterii (niski poziom zasilania = wymiana przed zmianą).",
          "Dioda stanu zielona / pulsująca w gotowości.",
          "Przycisk ręczny łatwo wyczuwalny w grubych rękawicach."
        ]
      },
      {
        title: "Zapobieganie fałszywym alarmom (Pre-Alarm Discipline)",
        desc: "Jeśli klęczysz nieruchomo podczas czekania przy drzwiach, poruszaj lekko tułowiem (np. 'PASS wiggle'), gdy usłyszysz ostrzegawcze pikanie. Fałszywe pełne alarmy osłabiają czujność całej drużyny.",
        checklist: [
          "Nie ignoruj narastającego pikania w pobliżu.",
          "Zawsze wyłączaj lub resetuj PASS po zakręceniu zaworu poza strefą."
        ]
      },
      {
        title: "Ręczna aktywacja w razie kryzysu",
        desc: "W sytuacji utraty drogi, uwięzienia lub zawalenia wciśnij przycisk ręczny PASS i nadaj komunikat MAYDAY — po uspokojeniu akcji możesz go czasowo wyciszyć wyłącznie wtedy, gdy dowódca potwierdzi, że musisz słyszeć radio.",
        checklist: [
          "Aktywowany PASS działa jak latarnia akustyczna dla ratowników RIT.",
          "Kieruj głowę i radiostację w stronę drogi wejścia."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zasada bezwzględnej reakcji na alarm",
      items: [
        "Każdy nieznany pełny alarm PASS w budynku traktuje się jako prawdziwy wypadek, dopóki nie zostanie potwierdzony kontakt wzrokowy lub głosowy ze strażakiem.",
        "Nie wyłączaj systemu PASS, aby 'było ciszej' podczas postoju w strefie zadymienia — jest to śmiertelnie niebezpieczne naruszenie bezpieczeństwa.",
        "Głośny dźwięk narzędzi tnących i pomp może zagłuszać PASS — po zgłoszeniu MAYDAY dowódca może nakazać chwilowe wyciszenie niepotrzebnego hałasu na odcinku."
      ]
    },
    rpExample: {
      title: "Zaginięcie strażaka po zawaleniu sufitu",
      dispatch: "Dispatch: Emergency traffic — priority incident.",
      radio: [
        "MAYDAY, MAYDAY, MAYDAY! Firefighter Kowalski, Engine 18, floor 2 rear bedroom, ceiling collapsed, pinned, PASS activated!",
        "Command: All units hold non-emergency traffic. RIT team deploy via Alpha side to locate PASS alarm."
      ],
      narrative: [
        "Po zasypaniu deskami uwięziony strażak w grubych rękawicach natychmiast wciska czerwony przycisk PASS.",
        "Przenikliwy dźwięk i błyski stroboskopowe prowadzą zespół RIT w całkowitej ciemności prosto pod zawalony strop."
      ],
      rpNote: "Użycie alarmu PASS w scenariuszu MAYDAY dodaje dramatycznego napięcia i pozwala realistycznie naprowadzić ratowników RIT zamiast 'magicznego' teleportowania się do rannego."
    },
    commonMistakes: [
      "Ignorowanie sygnału PASS w budynku z założeniem, że 'ktoś się po prostu nie rusza'.",
      "Ręczne wyłączanie PASS podczas krótkiego postoju wewnątrz pożaru.",
      "Zapominanie o codziennym teście baterii i głośności alarmu.",
      "Nieumiejętność szybkiego znalezienia przycisku manualnego w rękawicach bez patrzenia."
    ],
    relatedIds: ["cat03-scba", "cat03-portable-radio", "cat03-daily-inspection"],
    sourceIds: ["nfpa_1500", "osha_fire", "niosh_fire"]
  },
  {
    id: "cat03-portable-radio",
    categoryId: "cat-03",
    code: "3.9",
    title: "Radiostacja przenośna (Portable Radio)",
    shortTitle: "Radiostacja",
    badge: "Łączność Taktyczna • NIMS / NFPA 1500",
    standardType: "hybrid",
    tags: ["radio", "radiostacja", "PTT", "mikrofon", "lapel mic", "Emergency Button", "Plain Text", "kanał taktyczny", "NIMS"],
    summary:
      "Osobista radiostacja przenośna zapewnia dwukierunkową łączność z partnerem, dowódcą odcinka (IC) oraz Dispatch. W nowoczesnym strażactwie USA stanowi podstawę bezpieczeństwa pracy, raportowania CAN oraz natychmiastowego uruchomienia procedury MAYDAY.",
    photoId: "fire_radio",
    basicInfo: [
      "Zgodnie z zaleceniami NFPA 1500 i NIMS każda rota lub każdy strażak pracujący w strefie niebezpiecznej powinien dysponować własną sprawną radiostacją pracującą w odpowiedniej strefie kanałów (np. Dispatch / Command / Tactical / Fireground).",
      "Standardowe noszenie radia pod kurtką w dedykowanym pasku (radio strap) chroni korpus i baterię przed temperaturą oraz uszkodzeniami, a na zewnątrz na klatce piersiowej lub ramieniu znajduje się jedynie wodoodporna i żaroodporna gruszka mikrofonu (Remote Speaker Mic / Lapel Mic).",
      "Na górze radia i mikrofonu często znajduje się pomarańczowy przycisk alarmowy (Emergency Button / EAB). Jego wciśnięcie wysyła priorytetowy sygnał alarmowy do dyspozytora wraz z identyfikatorem radia, informując o krytycznym zagrożeniu życia."
    ],
    purpose:
      "Utrzymanie niezawodnej, zrozumiałej łączności taktycznej oraz zapewnienie natychmiastowej możliwości wezwania pomocy w warunkach wysokiej temperatury, hałasu i ciemności.",
    whenToUse: [
      "Na każdym wyjeździe i ćwiczeniu od chwili wyjazdu z remizy aż do zakończenia akcji.",
      "Do przekazywania meldunków przybycia (On Scene), rozmiarów zagrożenia (Size-Up) i meldunków CAN.",
      "Do koordynacji linii gaśniczych, wentylacji, odłączenia mediów i zespołów medycznych.",
      "W sytuacji alarmowej do nadania komunikatu MAYDAY."
    ],
    equipment: [
      { name: "Radiostacja przenośna (odporna na wilgoć i krótkotrwałe ciepło)", note: "Z naładowaną baterią oraz zapasową baterią w wozie." },
      { name: "Pasek skórzany / radiowy (Radio Strap) pod kurtką", note: "Zapobiega dyndaniu radia i zmniejsza ekspozycję na płomień." },
      { name: "Mikrofon zewnętrzny (Lapel / Speaker Mic)", note: "Mocowany blisko barku/klatki piersiowej dla szybkiego dostępu w rękawicach." }
    ],
    flowchart: {
      title: "Prawidłowe nadawanie komunikatu taktycznego",
      nodes: [
        { id: "r1", label: "Potrzeba przekazania informacji lub wezwania pomocy", type: "start" },
        { id: "r2", label: "Sprawdź właściwy kanał (Dispatch vs Tactical) i nasłuchuj 1–2 s", type: "process" },
        { id: "r3", label: "Czy to sytuacja zagrażająca życiu (MAYDAY / Urgent)?", type: "decision", yesTo: "r4", noTo: "r5" },
        { id: "r4", label: "Naciśnij przycisk alarmowy / nadaj 'Emergency Traffic / MAYDAY!'", type: "warning", detail: "Wywołaj natychmiast, nawet przerywając inne rozmowy." },
        { id: "r5", label: "Wciśnij PTT, odczekaj sekundę i nadaj krótki Plain Text", type: "process", detail: "Kto do kogo + treść (np. model CAN)." },
        { id: "r6", label: "Oczekuj na potwierdzenie odbioru (Copy / Readback)", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola przed służbą (Radio Check)",
        desc: "Sprawdź stan baterii, antenę, mikrofon zewnętrzny oraz właściwy kanał/strefę pracy. Wykonaj próbę łączności z centralą lub kolegą.",
        checklist: [
          "Bateria naładowana w 100%, zapasowa na ładowarce w wozie.",
          "Przewód mikrofonu bez pęknięć i naderwań.",
          "Pokrętło głośności ustawione wystarczająco wysoko na pracę przy pompach."
        ]
      },
      {
        title: "Prawidłowe umieszczenie na ubraniu",
        desc: "Przewieś pasek tak, aby korpus radia był zasłonięty połą kurtki (mniejsze ryzyko stopienia i zahaczenia), a głośnik mikrofonu znajdował się z przodu po stronie niezasłanianej przez prądownicę lub wąż SCBA.",
        checklist: [
          "Łatwy dostęp do PTT w grubych rękawicach.",
          "Antena nie koliduje z kaskiem ani pasami SCBA."
        ]
      },
      {
        title: "Dyscyplina i zasada PTT (Press, Pause, Talk)",
        desc: "Po wciśnięciu przycisku odczekaj ułamek sekundy, zanim zaczniesz mówić, aby system cyfrowy zdążył otworzyć łącze i nie uciął pierwszego słowa.",
        checklist: [
          "Używaj jasnego języka (Plain Text), unikaj nieczytelnych kodów.",
          "Mów spokojnie, nawet w stresie i hałasie."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo łączności na miejscu pożaru",
      items: [
        "W przypadku braku potwierdzenia komunikatu przez dowódcę (Readback) powtórz go — milczenie nie oznacza zrozumienia.",
        "Nie zakrywaj głośnika mokrym rękawem ani nie wciskaj PTT przypadkowo (zablokowanie kanału 'open mic' może odciąć wezwanie MAYDAY!).",
        "W budynkach betonowych, piwnicach i tunelach łączność bywa osłabiona — wyjdź bliżej okna/wejścia lub skorzystaj z przekaźnika wozowego."
      ]
    },
    rpExample: {
      title: "Meldunek CAN na kanale taktycznym",
      dispatch: "Dispatch: Structure fire assigned to Tac 2.",
      radio: [
        "Engine 18: Command, Engine 18 interior on Tac 2.",
        "Battalion 1: Go ahead, Engine 18.",
        "Engine 18: Conditions — heavy heat and zero visibility on floor 1 kitchen. Actions — advancing handline to seat of fire. Needs — vertical ventilation and backup crew."
      ],
      narrative: [
        "Strażak wyjmuje ramię na ułamek sekundy, wciska PTT na lapel mic i przekazuje zwięzły meldunek CAN bez zbędnego żargonu.",
        "Po zakończeniu komunikatu puszcza przycisk i natychmiast słyszy potwierdzenie dowódcy."
      ],
      rpNote: "W FiveM RP pilnuj rozdzielenia kanału Dispatch od Tactical podczas większych akcji i unikaj przekrzykiwania się na jednym kanale."
    },
    commonMistakes: [
      "Mówienie od razu przed otwarciem transmisji (ucięte pierwsze wyrazy meldunku).",
      "Długie, chaotyczne opowiadanie zamiast krótkiego CAN.",
      "Praca na niewłaściwym kanale (np. próba wezwania pomocy na kanale gospodarczym).",
      "Przypadkowe zablokowanie przycisku PTT podczas czołgania się (open mic)."
    ],
    relatedIds: ["cat03-scba-facepiece", "cat03-pass-system", "cat03-daily-inspection", "cat04-command-vehicle"],
    sourceIds: ["fema_nims", "nfpa_1500", "safd_rp"]
  },
  {
    id: "cat03-flashlight",
    categoryId: "cat-03",
    code: "3.10",
    title: "Latarka strażacka (Flashlight / Box Light)",
    shortTitle: "Latarka strażacka",
    badge: "Oświetlenie Taktyczne • NFPA 1901 / Bezpieczeństwo",
    standardType: "real",
    tags: ["flashlight", "latarka", "box light", "oświetlenie", "iskrobezpieczna", "kątowa", "smoke cutter", "zadymienie"],
    summary:
      "Wysokowydajna, odporna na uderzenia i wodę latarka taktyczna (najczęściej kątowa przypinana do kurtki, nahełmowa lub ręczna typu Box Light). Przeznaczona do oświetlania drogi ewakuacji, szukania poszkodowanych oraz kontroli stropu w słabej widoczności i dymie.",
    photoId: "fire_flashlight",
    basicInfo: [
      "W pożarach budynków widoczność często spada do zera już po kilku metrach od wejścia. Standardowa latarka strażacka posiada wąski, skoncentrowany strumień światła (beam) zaprojektowany tak, by ograniczać efekt 'odbicia od białej ściany dymu'.",
      "Najpopularniejsze konfiguracje w USA to: latarka kątowa (Right-Angle Light) przypinana na pasku lub przy kurtce do pracy z wolnymi rękami, mała latarka nahełmowa (Helmet Light) świecąca tam, gdzie patrzy strażak, oraz większy reflektor przenośny (Box Light) o długim czasie pracy, używany podczas poszukiwań, wypadków i pracy w nocy.",
      "Latarki zabierane w pobliże wycieków gazu, paliwa i stref HazMat powinny posiadać odpowiedni certyfikat iskrobezpieczeństwa (Intrinsically Safe / Class I Div 1 lub Div 2)."
    ],
    purpose:
      "Poprawa orientacji w ciemności i zadymieniu, ułatwienie odnalezienia wyjścia, rozpoznawanie zagrożeń konstrukcyjnych oraz oświetlenie poszkodowanego lub miejsca wypadku.",
    whenToUse: [
      "Każde wejście do ciemnego lub zadymionego budynku (niezależnie od pory dnia).",
      "Poszukiwanie osób (Primary/Secondary Search) i oznaczanie drzwi/przeszkód.",
      "Działania na nieoświetlonych drogach, polach i w terenie górskim po zmroku.",
      "Przeglądy techniczne i kontrola podwozia lub komory silnika przy wypadkach."
    ],
    equipment: [
      { name: "Latarka kątowa przypinana do kurtki lub pasa", note: "Zapewnia wolne ręce do pracy z wężem i narzędziami." },
      { name: "Latarka nahełmowa (opcjonalnie)", linkId: "cat03-fire-helmet" },
      { name: "Reflektor przenośny Box Light (wyposażenie wozu)", note: "Ustawiany przy wejściu jako punkt orientacyjny." }
    ],
    flowchart: {
      title: "Użycie i kontrola latarki podczas akcji",
      nodes: [
        { id: "l1", label: "Wejście w ciemność / akcja nocna / zadymienie", type: "start" },
        { id: "l2", label: "Sprawdź włączenie, poziom baterii i mocowanie do PPE", type: "process" },
        { id: "l3", label: "Czy w środowisku może występować gaz lub opary łatwopalne?", type: "decision", yesTo: "l4", noTo: "l5" },
        { id: "l4", label: "Używaj wyłącznie latarki z certyfikatem iskrobezpiecznym", type: "warning", detail: "Włączaj ją najlepiej przed wejściem do strefy zagrożonej." },
        { id: "l5", label: "Skieruj snop światła nisko pod dym / na podłogę i przeszkody", type: "process", detail: "Nie oślepiaj partnera ani kierowców na drodze!" },
        { id: "l6", label: "Oszczędzaj baterię lub wymień akumulator po powrocie", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola stanu przed służbą",
        desc: "Włącz latarkę i sprawdź czystość soczewki, mocowanie klipsa oraz poziom naładowania baterii lub akumulatora.",
        checklist: [
          "Czysta soczewka bez warstwy sadzy z poprzedniej akcji.",
          "Klips pewnie trzyma się na kurtce/pasku bez ryzyka zgubienia.",
          "Zapasowe baterie lub stacja ładująca w kabinie wozu działają."
        ]
      },
      {
        title: "Efektywna praca światłem w dymie",
        desc: "W gęstym dymie nie świeć prosto w górę w 'ścianę' — kieruj snop nisko wzdłuż podłogi lub po ścianie, by dostrzec schody, dziury i leżące osoby.",
        checklist: [
          "Wykorzystuj reflektor Box Light przy drzwiach wyjściowych jako wizualny znak ewakuacyjny.",
          "Ograniczaj oślepianie kolegów i kierowców podczas zdarzeń drogowych."
        ]
      },
      {
        title: "Obsługa po akcji",
        desc: "Po zakończeniu działań oczyść soczewkę wilgotną ściereczką i odłóż latarki akumulatorowe do bazy ładującej w pojeździe.",
        checklist: [
          "Brak pęknięć na obudowie i uszczelkach.",
          "Dioda ładowania wskazuje poprawny stan."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo świetlne i zagrożenie wybuchem",
      items: [
        "W strefach z podejrzeniem ulatniania gazu lub par benzyny nie używaj prywatnych, niecertyfikowanych latarek — iskra ze styku może wywołać zapłon.",
        "Latarka nie zastępuje kamery termowizyjnej (TIC) w gęstym, gorącym dymie, ani nie wykrywa zagrożeń gazowych.",
        "Zawsze miej przy sobie co najmniej jedno pewne źródło światła — wejście w pożar bez latarki grozi utratą orientacji."
      ]
    },
    rpExample: {
      title: "Punkt orientacyjny przy przeszukiwaniu ciemnej piwnicy",
      dispatch: "Dispatch: Engine 18, check basement for possible occupant.",
      radio: [
        "Engine 18: Dropping a box light at the stairwell landing for egress, searching basement now."
      ],
      narrative: [
        "Dwójka strażaków zostawia mocną latarkę Box Light na progu schodów, kierując jej strumień w dół klatki, aby łatwiej było wrócić.",
        "Z latarkami kątowymi przypiętymi do kurtek mają obie ręce wolne do pracy z Halliganem i sprawdzania pomieszczeń."
      ],
      rpNote: "Takie drobne elementy taktyczne — jak postawienie Box Light przy wyjściu — budują realistyczny klimat działań amerykańskich strażaków."
    },
    commonMistakes: [
      "Brak sprawdzenia baterii przed wyjazdem i utrata światła w trakcie akcji.",
      "Świecenie silnym snopem prosto w oczy partnera lub nadjeżdżających kierowców.",
      "Wchodzenie do strefy wycieku gazu ze zwykłą cywilną latarką bez certyfikatu.",
      "Trzymanie dużej latarki ręcznej w jednej ręce zamiast użycia latarki kątowej (strata ręki do węża lub narzędzia)."
    ],
    relatedIds: ["cat03-fire-helmet", "cat03-thermal-camera", "cat03-gas-detector", "cat03-daily-inspection"],
    sourceIds: ["nfpa_1500", "osha_fire", "nfpa_1901"]
  },
  {
    id: "cat03-hand-tools",
    categoryId: "cat-03",
    code: "3.11",
    title: "Narzędzia ręczne (Hand Tools)",
    shortTitle: "Narzędzia ręczne",
    badge: "Taktyka i Dostęp • Truck / Engine Co.",
    standardType: "real",
    tags: ["hand tools", "narzędzia ręczne", "pike pole", "bosak", "sledgehammer", "ny hook", "szpadel", "narzędzia"],
    summary:
      "Podstawowe narzędzia bez napędu spalinowego ani hydraulicznego, które towarzyszą strażakom przy niemal każdej akcji: od wyważania drzwi i otwierania sufitów, przez rozbiórkę pogorzeliska, po działania leśne. Niezawodne, lekkie i niezależne od paliwa czy baterii.",
    photoId: "fire_axe",
    basicInfo: [
      "W amerykańskiej straży pożarnej mówi się, że każdy strażak wchodzący do budynku powinien mieć przy sobie co najmniej jedno narzędzie ręczne dopasowane do swojej roli. Narzędzia dzieli się zwykle na: uderzające (Striking Tools — topór płaski, młot kowalski), podważające (Prying Tools — Halligan, łom), ciągnące/otwierające (Pulling/Pushing — Pike Pole, NY Hook), tnące (Cutting — przecinak do kabli, nożyce do śrub) oraz leśne (Pulaski, McLeod, łopata).",
      "Klasycznym zestawem 'The Irons' jest połączenie topora płaskiego (Flat-Head Axe) oraz narzędzia Halligan — razem tworzą uniwersalny duet do wyważania drzwi, poszukiwań i autoratowania.",
      "Dla bezpieczeństwa strażaka narzędzia ręczne przenosi się zawsze w sposób kontrolowany (głowicą/ostrzem w dół lub osłoniętym), bez biegania z podniesionym ostrym końcem."
    ],
    purpose:
      "Zapewnienie szybkiego, niezawodnego dostępu, otwierania przestrzeni ukrytych (ściany, sufity), badania stabilności podłogi i wsparcia podczas ewakuacji.",
    whenToUse: [
      "Wyważanie drzwi i okien (Forcible Entry) przy podejściu do pożaru lub pacjenta.",
      "Sprawdzanie nośności podłogi przed postawieniem na niej ciężaru w gęstym dymie (Sounding the Floor).",
      "Otwieranie sufitów podwieszanych i ścian (Overhaul) w celu wykrycia ukrytego ognia.",
      "Kierowanie akcji leśnych i zabezpieczanie linii mineralnej (narzędzia Wildland)."
    ],
    equipment: [
      { name: "Zestaw 'The Irons' (Halligan + Flat-Head Axe)", linkId: "cat03-halligan-tool" },
      { name: "Bosak / Pike Pole lub New York Hook", note: "Do ściągania sufitów i otwierania ścian z bezpiecznej odległości." },
      { name: "Topór strażacki", linkId: "cat03-fire-axe" },
      { name: "Nożyce do prętów (Bolt Cutters) i przecinak do kłódek", note: "Do bram, łańcuchów i ogrodzeń." },
      { name: "Łopata / Pulaski / McLeod (na wozach Brush/Wildland)", linkId: "cat04-brush-truck" }
    ],
    flowchart: {
      title: "Bezpieczny dobór narzędzia ręcznego do zadania",
      nodes: [
        { id: "ht1", label: "Określ przeszkodę lub zadanie taktyczne", type: "start" },
        { id: "ht2", label: "Czy zadanie wymaga siły podważenia i uderzenia?", type: "decision", yesTo: "ht3", noTo: "ht4" },
        { id: "ht3", label: "Zabierz zestaw 'The Irons' (Halligan + Flat-Head Axe)", type: "process" },
        { id: "ht4", label: "Czy pracujesz z sufitem, ścianą lub pogorzeliskiem?", type: "decision", yesTo: "ht5", noTo: "ht6" },
        { id: "ht5", label: "Użyj Pike Pole / NY Hook (stój z boku spadającego gruzu)", type: "process" },
        { id: "ht6", label: "Dobierz specjalistyczne narzędzie (nożyce, łopata, Pulaski)", type: "process" },
        { id: "ht7", label: "Wykonaj kontrolę wzrokową stanu trzonka i ostrza przed użyciem", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczne przenoszenie",
        desc: "Trzymaj ostre lub ciężkie głowice nisko, z boku ciała i ostrzem od siebie. Przez drzwi i po drabinie przekazuj narzędzie słownie i uważaj na innych.",
        checklist: [
          "Brak biegania z narzędziami w rękach.",
          "Osłona ostrza założona podczas transportu w kabinie."
        ]
      },
      {
        title: "Strefa robocza podczas pracy (Tool Swing Zone)",
        desc: "Przed zamachem młotem lub ściąganiem sufitu upewnij się, że w zasięgu Twoich ruchów i spadającego tynku nie stoi partner.",
        checklist: [
          "Krzyknij krótko 'Clear!' lub 'Coming down!' przed uderzeniem/zerwaniem płyty.",
          "Zawsze patrz na przewody elektryczne przed wbiciem bosaka w sufit!"
        ]
      },
      {
        title: "Czyszczenie i ostrzenie po akcji",
        desc: "Usuń błoto, sadzę i żywicę z głowicy, przetrzyj metal lekką warstwą ochronną i zgłoś pęknięte trzonki z włókna szklanego lub drewna.",
        checklist: [
          "Pęknięty lub luźny trzonek natychmiast wycofuje narzędzie ze służby.",
          "Narzędzia przypięte w uchwytach wozu nie przemieszczają się w czasie jazdy."
        ]
      }
    ],
    table: {
      caption: "Przegląd najczęściej używanych narzędzi ręcznych w USA",
      headers: ["Narzędzie", "Główne zastosowanie", "Na co uważać"],
      rows: [
        ["Flat-Head Axe", "Uderzanie (np. w Halligana), cięcie drewna, badanie podłogi", "Ostre ostrze, nie stosować do cięcia przewodów pod napięciem"],
        ["Halligan Bar", "Podważanie, rozrywanie, robienie szczelin (Forcible Entry)", "Stalowy klin może odbić przy niepewnym oparciu"],
        ["Pike Pole / NY Hook", "Ściąganie sufitów, sprawdzanie poddaszy (Overhaul)", "Spadający gruz i ukryte przewody elektryczne pod napięciem"],
        ["Bolt Cutters", "Przecinanie kłódek, łańcuchów, siatek ogrodzeniowych", "Nie używać do hartowanych szekli i kabli elektrycznych"],
        ["Pulaski / McLeod", "Kopanie linii ognia, usuwanie poszycia w Wildland", "Ostrza muszą być zabezpieczone osłonami w transporcie"]
      ]
    },
    safety: {
      level: "warning",
      title: "Bezpieczeństwo pracy narzędziami ręcznymi",
      items: [
        "Wbijanie metalowego bosaka (Pike Pole) w sufit bez sprawdzenia instalacji elektrycznej grozi porażeniem prądem.",
        "Nie naprawiaj pękniętych trzonków taśmą klejącą — oderwana głowica rani obsługującego lub kolegę.",
        "Zawsze noś okulary/gogle lub maskę SCBA oraz rękawice przy pracy z rozbijanym tynkiem i drewnem."
      ]
    },
    rpExample: {
      title: "Badanie podłogi i otwieranie sufitu na pogorzelisku",
      dispatch: "Dispatch: Truck 18, check void spaces above the kitchen ceiling.",
      radio: [
        "Truck 18: Copy, pulling ceiling in the kitchen with NY hooks — checking for extension."
      ],
      narrative: [
        "Jeden strażak stoi z boku strefy opadania płyt gipsowych, ostrzega partnera okrzykiem 'Pulling ceiling!' i ściąga kawałek sufitu.",
        "Drugi świeci latarką i kamerą TIC w odsłoniętą przestrzeń, aby upewnić się, że nie tli się ukryte ognisko."
      ],
      rpNote: "Nawet krótkie zaznaczenie, że strażak 'nie stoi bezpośrednio pod zrywanym sufitem', dobrze odzwierciedla amerykańską szkołę taktyczną."
    },
    commonMistakes: [
      "Wchodzenie do strefy pożaru bez żadnego narzędzia ręcznego.",
      "Stanie dokładnie pod zrywanym sufitem lub za plecami kolegi biorącego zamach.",
      "Używanie nożyc do śrub na przewodach elektrycznych pod napięciem.",
      "Pozostawianie narzędzi luzem na klatce schodowej (ryzyko potknięcia w dymie)."
    ],
    relatedIds: ["cat03-fire-axe", "cat03-halligan-tool", "cat03-forcible-entry", "cat03-fire-gloves"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "usfa"]
  },
  {
    id: "cat03-fire-axe",
    categoryId: "cat-03",
    code: "3.12",
    title: "Topór strażacki (Fire Axe)",
    shortTitle: "Topór strażacki",
    badge: "Narzędzie Uderzająco-Tnące • The Irons",
    standardType: "real",
    tags: ["axe", "topór", "flat-head axe", "pick-head axe", "The Irons", "cięcie", "uderzanie", "wentylacja"],
    summary:
      "Klasyczny symbol straży pożarnej i podstawowe narzędzie do cięcia, uderzania oraz badania nośności podłogi. W jednostkach USA rozróżnia się dwa główne typy: Flat-Head Axe (z płaskim obuchem do współpracy z Halliganem) oraz Pick-Head Axe (z kolcem do przebijania).",
    photoId: "fire_axe",
    basicInfo: [
      "Flat-Head Axe (topór z płaskim obuchem) jest niezbędnym partnerem narzędzia Halligan w zestawie 'The Irons'. Płaski tył głowicy służy jako ciężki młot do wbijania klina lub widelca Halligana w futrynę drzwi.",
      "Pick-Head Axe (topór z kolcem) lepiej sprawdza się przy przebijaniu poszycia dachowego, rozrywaniu zamków oraz zakotwiczeniu na miękkim podłożu — NIE wolno jednak używać go jako młota do uderzania innego stalowego narzędzia ze względu na brak płaskiej powierzchni i ryzyko odprysków.",
      "Trzonki wykonuje się współcześnie najczęściej z wytrzymałego włókna szklanego (fiberglass) lub tradycyjnego drewna hikory. Trzonek z włókna szklanego jest mniej podatny na wilgoć i złamanie przy uderzeniach poza punktem ciężkości, lecz nie jest niezniszczalny."
    ],
    purpose:
      "Przecinanie elementów drewnianych, wbijanie narzędzi podważających (w przypadku Flat-Head), sprawdzanie stabilności stropów oraz pomoc przy ewakuacji.",
    whenToUse: [
      "Jako element zestawu 'The Irons' podczas siłowego otwierania drzwi (Flat-Head Axe).",
      "Badanie wytrzymałości podłogi w ciemnym budynku (Sounding the Floor).",
      "Wykonywanie otworów wentylacyjnych w drewnianych dachach i ścianach szkieletowych.",
      "Usuwanie nadpalonych listew i framug podczas prac rozbiórkowych."
    ],
    equipment: [
      { name: "Flat-Head Axe (do pary z Halliganem)", linkId: "cat03-halligan-tool" },
      { name: "Pick-Head Axe (do przebijania i rozbiórki)", note: "Nie stosować do pobijania Halligana!" },
      { name: "Skórzana lub kompozytowa osłona ostrza", note: "Podczas transportu w kabinie i na schodach." }
    ],
    flowchart: {
      title: "Dobór i bezpieczne użycie topora strażackiego",
      nodes: [
        { id: "a1", label: "Potrzeba użycia topora podczas akcji", type: "start" },
        { id: "a2", label: "Czy będziesz uderzać w inne stalowe narzędzie (np. Halligan)?", type: "decision", yesTo: "a3", noTo: "a4" },
        { id: "a3", label: "Użyj wyłącznie Flat-Head Axe (płaski obuch)", type: "process" },
        { id: "a4", label: "Dobierz Flat-Head lub Pick-Head odpowiednio do materiału", type: "process" },
        { id: "a5", label: "Sprawdź strefę wokół — brak przewodów pod napięciem i kolegów?", type: "decision", yesTo: "a6", noTo: "a7" },
        { id: "a6", label: "Wykonuj kontrolowane uderzenia w stabilnej pozycji", type: "process" },
        { id: "a7", label: "Wstrzymaj ruch, oczyść strefę i oceń zagrożenie elektryczne", type: "warning" },
        { id: "a8", label: "Zabezpiecz ostrze i odłóż narzędzie w bezpieczne miejsce", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola przed użyciem",
        desc: "Sprawdź, czy głowica nie ma luzu na trzonku, czy ostrze nie ma głębokich wyszczerbień i czy na obuchu nie pojawiły się odpryskujące 'grzyby' stalowe (mushrooming).",
        checklist: [
          "Głowica pewnie osadzona, bez szczelin.",
          "Trzonek bez pęknięć i głębokich nacięć.",
          "Uchwyt antypoślizgowy czysty i bez oleju."
        ]
      },
      {
        title: "Technika pracy w parze z Halliganem",
        desc: "Słuchaj poleceń partnera trzymającego Halligan: 'Strike!' oznacza mocne, celne uderzenie płaskim obuchem; 'Hold!' — natychmiastowe zatrzymanie.",
        checklist: [
          "Uderzaj zawsze płaską powierzchnią obucha, nie bokiem głowicy.",
          "Trzymaj bezpieczny balans i nie wymachuj toporem w tłumie."
        ]
      },
      {
        title: "Przenoszenie w dymie i po drabinie",
        desc: "Ostrze kieruj na zewnątrz lub w dół wzdłuż nogi; na drabinie noś zestaw bezpiecznie w uchwycie lub za pomocą dedykowanej pętli, zachowując kontrolę punktów podparcia.",
        checklist: [
          "Nie kładź topora ostrzem do góry na ziemi.",
          "Oczyść i wysusz narzędzie po powrocie do remizy."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa przy pracy z toporem",
      items: [
        "Przecięcie ściany 'na ślepo' grozi przecięciem kabli energetycznych lub rur z gazem — zawsze oceń trasę instalacji.",
        "Nie używaj Pick-Head Axe jako młota — kolec może się ułamać lub odbić w stronę twarzy.",
        "Nie maluj drewnianego trzonka grubą farbą kryjącą — ukrywa ona pęknięcia strukturalne drewna."
      ]
    },
    rpExample: {
      title: "Koordynacja uderzeń przy otwieraniu drzwi",
      dispatch: "Dispatch: Engine 18, occupant possibly inside behind locked apartment door.",
      radio: [
        "Engine 18: Making forced entry on Apartment 2B with irons."
      ],
      narrative: [
        "Jeden strażak przykłada widelec Halligana na wysokości zamka i wydaje krótką komendę: 'Hit it!'.",
        "Partner z Flat-Head Axe wykonuje dwa precyzyjne uderzenia płaskim obuchem, po czym słyszy 'Hold!' i opuszcza topór, dając miejsce na wyważenie."
      ],
      rpNote: "Komendy 'Hit it / Stop / Hold' są autentycznym elementem pracy w parze (Two-Person Forcible Entry) i świetnie wyglądają w scenach FiveM RP."
    },
    commonMistakes: [
      "Używanie topora do cięcia drzwi stalowych zamiast odpowiedniego podważenia Halliganem lub piłą.",
      "Praca z toporem bez sprawdzenia, czy za ścianą nie biegnie instalacja elektryczna.",
      "Stawianie ostrza do góry na ziemi obok pracujących węży (ryzyko przecięcia linii!).",
      "Uderzanie w bok głowy topora lub używanie Pick-Head do pobijania stali."
    ],
    relatedIds: ["cat03-hand-tools", "cat03-halligan-tool", "cat03-forcible-entry"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "usfa"]
  },
  {
    id: "cat03-halligan-tool",
    categoryId: "cat-03",
    code: "3.13",
    title: "Halligan Tool (Halligan Bar)",
    shortTitle: "Halligan Tool",
    badge: "Forcible Entry • Standard USA",
    standardType: "real",
    tags: ["Halligan", "halligan bar", "pry", "fork", "adze", "pike", "The Irons", "wyważanie", "forcible entry"],
    summary:
      "Jednoczęściowy, kuty stalowy łom wielofunkcyjny wynaleziony przez Hugh Halligana w Nowym Jorku — najważniejsze narzędzie do wyważania drzwi i tworzenia dostępu w amerykańskiej straży pożarnej. Tworzy kultowy duet 'The Irons' wraz z toporem Flat-Head.",
    photoId: "halligan_tool",
    basicInfo: [
      "Siła Halligana wynika z trzech wyspecjalizowanych końcówek umieszczonych na jednym pręcie: płaskiej łopatki podważającej (Adze), ostrego kolca (Pike / Pick) do przebijania i rozbijania oraz rozdwojonego widelca (Fork) przeznaczonego do obejmowania rygla, drzwi lub zrywania kłódek.",
      "W profesjonalnych jednostkach USA preferuje się Halligany kute z jednego kawałka stali (one-piece drop-forged), bez nitów i spawów na końcówkach, które mogłyby pęknąć pod dużym obciążeniem dźwigni.",
      "Choć kojarzy się głównie z drzwiami, Halligan służy także do otwierania bagażników i masek podczas pożarów aut, wybijania okien podczas wentylacji poziomej, rozrywania dachów, podważania kratek czy badania nośności podłogi w zadymieniu."
    ],
    purpose:
      "Szybkie, kontrolowane i siłowe otwieranie zamkniętych przejść, tworzenie otworów wentylacyjnych oraz wszechstronne wsparcie podczas ratownictwa pożarowego i technicznego.",
    whenToUse: [
      "Każde wejście siłowe do mieszkania, sklepu lub magazynu (razem z toporem Flat-Head).",
      "Otwieranie masek samochodowych w pożarach komory silnika.",
      "Rozbijanie okien lub usuwanie przeszkód utrudniających dostęp i ewakuację.",
      "Jako punkt podparcia lub narzędzie do badania podłogi (Sounding) w dymie."
    ],
    equipment: [
      { name: "Halligan Bar (standardowy ok. 30 cali lub dłuższy na wozach Truck)", note: "Jednoczęściowa kuta stal." },
      { name: "Flat-Head Axe (tworzą razem 'The Irons')", linkId: "cat03-fire-axe" },
      { name: "Pasek/pętla do łączenia zestawu The Irons", note: "Ułatwia noszenie obu narzędzi w jednej ręce." }
    ],
    flowchart: {
      title: "Standardowe podejście z Halliganem ('Try Before You Pry')",
      nodes: [
        { id: "hl1", label: "Podejście do zamkniętych drzwi lub przegrody", type: "start" },
        { id: "hl2", label: "Sprawdź klamkę — czy drzwi są rzeczywiście zamknięte?", type: "decision", yesTo: "hl3", noTo: "hl4" },
        { id: "hl3", label: "Otwórz normalnie i nie niszcz mienia — kontroluj przepływ powietrza!", type: "end" },
        { id: "hl4", label: "Ustaw widelec/łopatkę między skrzydłem a futryną na wysokości zamka", type: "process" },
        { id: "hl5", label: "Czy potrzebujesz wbicia narzędzia przez partnera?", type: "decision", yesTo: "hl6", noTo: "hl7" },
        { id: "hl6", label: "Partner uderza Flat-Head Axe na komendę ('Hit it!')", type: "process" },
        { id: "hl7", label: "Zastosuj dźwignię (przekręć / dociśnij) i kontroluj otwarcie drzwi", type: "warning", detail: "Trzymaj kontrolę drzwi, by nie 'nakarmić' pożaru świeżym powietrzem!" },
        { id: "hl8", label: "Przejście otwarte — gotowość dla linii gaśniczej", type: "end" }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie kierunku otwierania i zamków",
        desc: "Zwróć uwagę na zawiasy, framugę i rodzaj drzwi (drewno/stal, otwierane do wewnątrz lub na zewnątrz). Uderzanie na oślep marnuje czas i energię.",
        checklist: [
          "Zawsze wykonaj 'Try Before You Pry' (najpierw sprawdź klamkę!).",
          "Zidentyfikuj liczbę rygli i ewentualne sztaby zabezpieczające."
        ]
      },
      {
        title: "Wykonanie szczeliny i osadzenie narzędzia (Gap–Set–Force)",
        desc: "Użyj łopatki (Adze) do stworzenia małej szczeliny, następnie osadź głębiej widelec (Fork), a na końcu wykorzystaj pełną dźwignię ramienia do wyważenia rygla.",
        checklist: [
          "Chroń twarz i stopy przed nagłym puszczeniem futryny.",
          "Koordynuj ruchy z linią gaśniczą stojącą gotową obok."
        ]
      },
      {
        title: "Kontrola drzwi po otwarciu (Door Control)",
        desc: "Natychmiast po otwarciu zamka przymknij drzwi, dopóki rota gaśnicza nie jest gotowa z pełnym strumieniem wody — niekontrolowany napływ tlenu może przyspieszyć flashover.",
        checklist: [
          "Przekaż wyraźnie: 'Door is forced — holding control'.",
          "Zostaw drzwi domknięte, jeśli brak jeszcze linii wodnej."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo przy użyciu dźwigni Halligana",
      items: [
        "Wyeliminowanie kontroli nad drzwiami zaraz po wyważeniu może gwałtownie zasilić pożar tlenem i zagrozić całemu zespołowi.",
        "Nie zostawiaj ostrego kolca (Pike) skierowanego w stronę twarzy kolegów lub na środku przejścia.",
        "Podczas wyważania okna lub szyby stań z boku, aby odłamki szkła nie posypały się na ręce i maskę."
      ]
    },
    rpExample: {
      title: "Try Before You Pry przy pożarze mieszkania",
      dispatch: "Dispatch: Engine 18, Truck 18, smoke coming from apartment 304.",
      radio: [
        "Truck 18: Truck 18 on floor 3, checking apartment 304 — door is locked. Forcing entry now, Engine 18 standing by with the line."
      ],
      narrative: [
        "Strażak z Truck Company najpierw chwyta klamkę (weryfikując, czy drzwi nie są otwarte), po czym ogląda zawiasy i zakłada płaską łopatkę Halligana przy zamku.",
        "Po otwarciu natychmiast przymyka skrzydło, czekając, aż operator prądownicy potwierdzi gotowość do wejścia."
      ],
      rpNote: "Nawiązanie do zasady 'Try Before You Pry' oraz 'Door Control' to jedne z najbardziej autentycznych szczegółów amerykańskiego strażactwa w FiveM RP."
    },
    commonMistakes: [
      "Wyważanie drzwi bez wcześniejszego sprawdzenia, czy klamka jest otwarta.",
      "Kopanie w drzwi lub uderzanie w środek skrzydła zamiast pracy dźwignią przy zamku.",
      "Otwarcie drzwi na oścież przed przygotowaniem wody (brak Door Control).",
      "Kładzenie Halligana na mokrym dachu lub schodach tam, gdzie można się o niego potknąć."
    ],
    relatedIds: ["cat03-fire-axe", "cat03-hand-tools", "cat03-forcible-entry"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "lafd", "usfa"]
  },
  {
    id: "cat03-forcible-entry",
    categoryId: "cat-03",
    code: "3.14",
    title: "Sprzęt do wyważania drzwi (Forcible Entry)",
    shortTitle: "Forcible Entry",
    badge: "Dostęp i Wyważanie • Taktyka Budowlana",
    standardType: "real",
    tags: ["forcible entry", "wyważanie drzwi", "K-tool", "shove knife", "battering ram", "piła tarczowa", "rotary saw", "dostęp"],
    summary:
      "Zbiór narzędzi i technik umożliwiających szybkie oraz maksymalnie kontrolowane sforsowanie zamkniętych drzwi, rolet, bram, kłódek i zabezpieczeń okiennych. Obejmuje zarówno metody nieinwazyjne (Through-the-Lock), jak i siłowe (Conventional & Heavy Forcible Entry).",
    photoId: "forcible_entry",
    basicInfo: [
      "W taktyce amerykańskiej zasada 'Try Before You Pry' zawsze idzie w parze z zasadą proporcjonalności: nie używaj piły spalinowej do otwarcia zwykłych drzwi wejściowych, jeśli wystarczy prosty nóż Shove Knife, K-Tool lub duet 'The Irons'.",
      "Metody otwierania dzielimy na: nieinwazyjne / przez zamek (Through-the-Lock — np. K-Tool, A-Tool, Shove Knife — idealne przy alarmach automatycznych lub interwencjach medycznych bez ognia), klasyczne siłowe (Conventional — Halligan + Flat-Head Axe) oraz ciężkie mechaniczne (piły tarczowe Rotary Saw / K-12 do rolet, krat i drzwi stalowych).",
      "Niezależnie od użytego sprzętu kluczowe jest myślenie o ochronie mienia, stabilności ścieżki przepływu powietrza (Flow Path) oraz stałym nadzorze nad otworem przed pojawieniem się linii gaśniczej."
    ],
    purpose:
      "Skuteczne i szybkie uzyskanie dostępu do obiektu lub pomieszczenia przy minimalizacji zbędnych zniszczeń i maksymalnej kontroli bezpieczeństwa załogi.",
    whenToUse: [
      "Pożary budynków i mieszkań, gdy drzwi wejściowe są zamknięte lub zablokowane.",
      "Interwencje medyczne i poszukiwania (np. brak kontaktu z osobą starszą za zamkniętymi drzwiami).",
      "Dostęp do zapleczy sklepów, garaży z roletami stalowymi i obiektów przemysłowych.",
      "Tworzenie dróg ewakuacji lub awaryjnego wyjścia (Secondary Means of Egress)."
    ],
    equipment: [
      { name: "Zestaw 'The Irons' (Halligan + Flat-Head Axe)", linkId: "cat03-halligan-tool" },
      { name: "Zestaw Through-the-Lock (K-Tool, klucz zamykający, szczypce)", note: "Wyciąga sam cylinder zamka przy minimalnych zniszczeniach." },
      { name: "Nóż do zapadek (Shove Knife) / zestaw klinów", note: "Do prostych zatrzasków bez rygli." },
      { name: "Piła tarczowa do metalu i betonu (Rotary Saw)", note: "Do rolet garażowych, kłódek ciężkich i krat okiennych (wymaga pełnego PPE i ochrony oczu!)." },
      { name: "Rozpieracz drzwiowy / Rabbit Tool (hydrauliczny)", note: "Do wzmocnionych drzwi stalowych." }
    ],
    flowchart: {
      title: "Drzewo decyzyjne wyboru metody Forcible Entry",
      nodes: [
        { id: "fe1", label: "Zamknięte wejście na miejscu interwencji", type: "start" },
        { id: "fe2", label: "Czy to pilny pożar z zagrożeniem życia?", type: "decision", yesTo: "fe3", noTo: "fe4" },
        { id: "fe3", label: "Priorytet: szybkość (The Irons / Rotary Saw + Door Control)", type: "process" },
        { id: "fe4", label: "Szukaj okna, klamki lub zastosuj Through-the-Lock (K-Tool / Shove Knife)", type: "process", detail: "Minimalizuj straty materialne przy interwencjach medycznych." },
        { id: "fe5", label: "Czy napotkano wzmocnioną stal, roletę lub kraty?", type: "decision", yesTo: "fe6", noTo: "fe7" },
        { id: "fe6", label: "Użyj ciężkiego sprzętu (Rotary Saw / nożyce / hydraulika)", type: "warning", detail: "Sprawdź obecność osób za roletą i chroń oczy przed iskrami!" },
        { id: "fe7", label: "Wykonaj dostęp, zabezpiecz krawędzie i kontroluj przepływ powietrza", type: "end" }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie konstrukcji (Size-Up drzwi)",
        desc: "Sprawdź materiał drzwi, stronę zawiasów, liczbę zamków i czy wewnątrz może znajdować się dym lub ogień (dotknięcie grzbietem rękawicy w górnej części skrzydła).",
        checklist: [
          "Wykonano próbę otwarcia klamką.",
          "Potwierdzono obecność gotowej linii gaśniczej (przy podejrzeniu pożaru)."
        ]
      },
      {
        title: "Wybór najmniej niszczącej skutecznej metody",
        desc: "Przy braku bezpośredniego pożaru priorytetem jest metoda Through-the-Lock lub poproszenie zarządcy o klucz (Knox Box). Przy aktywnym ogniu — szybki dostęp bez wahania.",
        checklist: [
          "Wyeliminowano niepotrzebne niszczenie okien przy łatwym dostępie przez zamek.",
          "Dla rolet stalowych użyto zabezpieczenia przed nagłym opadnięciem."
        ]
      },
      {
        title: "Przekazanie bezpiecznego wejścia",
        desc: "Po otwarciu drzwi zabezpiecz klinem (door chock), aby nie zatrzasnęły się na wężu, lub przymknij skrzydło, jeśli ogień wymaga kontroli tlenu.",
        checklist: [
          "Klin drzwiowy włożony w odpowiedni sposób.",
          "Poinformowano IC o uzyskaniu dostępu (Access Made)."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia przy siłowym otwieraniu obiektów",
      items: [
        "Praca piłą tarczową generuje gorące iskry — w obecności gazu lub wycieków paliwa stanowi natychmiastowe źródło zapłonu!",
        "Przecinanie rolety stalowej bez podparcia grozi jej nagłym opadnięciem lub odskoczeniem sprężyny naciągowej.",
        "Po wyważeniu drzwi do mocno nagrzanego pomieszczenia może dojść do gwałtownego rozwoju ognia lub zjawiska backdraft — miej zawsze gotową linię wodną!"
      ]
    },
    rpExample: {
      title: "Wybór metody bez niszczenia drzwi przy wezwaniu medycznym",
      dispatch: "Dispatch: Engine 18, welfare check — elderly resident not answering at Vinewood Boulevard.",
      radio: [
        "Engine 18: Door is locked, no smoke visible. Attempting through-the-lock entry to minimize damage."
      ],
      narrative: [
        "Zamiast od razu rozbijać drzwi toporem i Halliganem, strażak sięga po mały Shove Knife oraz zestaw K-Tool.",
        "Po cichym i szybkim otwarciu zamka załoga wchodzi bezpiecznie z zestawem medycznym BLS, a właściciel nie zostaje ze zniszczoną framugą."
      ],
      rpNote: "Odróżnienie 'szybkiego wyważania na pożar' od 'ostrożnego dostępu na wezwanie medyczne' bardzo dobrze buduje realizm i profesjonalizm jednostki w RP."
    },
    commonMistakes: [
      "Używanie piły spalinowej do otwierania drzwi drewnianych, które ustąpiłyby po jednym pchnięciu Halligana.",
      "Zapominanie o sprawdzeniu Knox Box (skrzynki z kluczami obiektowymi w budynkach komercyjnych).",
      "Brak podparcia przecinanej bramy/rolety oraz brak ochrony oczu przy iskrach.",
      "Wyważenie drzwi do palącego się mieszkania bez linii gaśniczej w gotowości."
    ],
    relatedIds: ["cat03-halligan-tool", "cat03-fire-axe", "cat03-hand-tools", "cat03-hydraulic-rescue-tools"],
    sourceIds: ["nfpa_1001", "nfpa_1500", "lafd", "usfa"]
  },
  {
    id: "cat03-thermal-camera",
    categoryId: "cat-03",
    code: "3.15",
    title: "Kamera termowizyjna (Thermal Imaging Camera — TIC)",
    shortTitle: "Kamera termowizyjna",
    badge: "Rozpoznanie i Szukanie • TIC",
    standardType: "real",
    tags: ["TIC", "kamera termowizyjna", "thermal imaging", "gorące punkty", "hot spots", "poszukiwanie", "Overhaul", "emisyjność"],
    summary:
      "Urządzenie wykrywające promieniowanie podczerwone (różnice temperatur powierzchni) i przekształcające je w obraz widzialny w całkowitym zadymieniu. Pomaga lokalizować źródło pożaru, nieprzytomnych poszkodowanych, układ pomieszczeń oraz ukryte zarzewia ognia podczas rozbiórki.",
    photoId: "thermal_camera",
    basicInfo: [
      "Kamera termowizyjna (TIC) nie 'widzi przez ściany' ani nie pokazuje dokładnej temperatury powietrza — mierzy promieniowanie cieplne powierzchni obiektów! Szkło, lustra, woda oraz wypolerowane powierzchnie metalowe odbijają ciepło jak lustro (zjawisko emisyjności), potrafiąc pokazać odbicie samego strażaka zamiast tego, co znajduje się za szybą.",
      "W taktyce pożarowej TIC przyspiesza cztery kluczowe zadania: rozpoznanie zewnętrzne (Size-Up 360°), nawigację i odnalezienie zarzewia pożaru w zerowej widoczności, poszukiwanie poszkodowanych (często szybciej niż samo przeszukiwanie po omacku) oraz kontrolę pogorzeliska (Overhaul) w poszukiwaniu ukrytych hot spots w ścianach i stropach.",
      "Kamera jest potężnym narzędziem wspomagającym, ale nigdy nie zastępuje fizycznego sprawdzenia pomieszczeń i nie zwalnia z zasad bezpieczeństwa — awaria baterii lub przegrzanie ekranu nie może zatrzymać roty."
    ],
    purpose:
      "Przyspieszenie lokalizacji ogniska pożaru, poszkodowanych i ukrytych źródeł ciepła oraz wsparcie decyzji taktycznych dowódcy i lidera roty w warunkach ograniczonej widoczności.",
    whenToUse: [
      "Podczas obchodu 360° wokół budynku (ocena poziomu nagrzania ścian i okien).",
      "Podczas natarcia wewnętrznego i poszukiwania osób (Search & Rescue) w gęstym dymie.",
      "W trakcie rozbiórki pogorzeliska (Overhaul) i sprawdzania pustek konstrukcyjnych.",
      "Po wypadkach samochodowych (ocena nagrzania pakietów baterii EV lub szukanie wyrzuconych pasażerów w krzakach w nocy)."
    ],
    equipment: [
      { name: "Ręczna kamera termowizyjna (TIC) z paskiem/uchwytem zwijanym", note: "Przypięta do PPE, by nie zgubić jej w dymie." },
      { name: "Zapasowa bateria i stacja ładująca w kabinie wozu", note: "Kontrola stanu przy każdej zmianie." },
      { name: "Latarka taktyczna", linkId: "cat03-flashlight", note: "TIC nie daje pełnego obrazu szczegółów takich jak potłuczone szkło czy zwisające kable." }
    ],
    flowchart: {
      title: "Wykorzystanie kamery TIC podczas działań wewnętrznych",
      nodes: [
        { id: "t1", label: "Wejście na strefę zadymioną lub kontrola pogorzeliska", type: "start" },
        { id: "t2", label: "Skanowanie od góry do dołu i od lewej do prawej (Slow Scan)", type: "process", detail: "Sprawdź sufit (gorąca warstwa), ściany, a potem podłogę (dziury, ofiary)." },
        { id: "t3", label: "Czy na obrazie widać nienaturalną anomalię cieplną / odbicie?", type: "decision", yesTo: "t4", noTo: "t5" },
        { id: "t4", label: "Zweryfikuj źródło fizycznie (szkło i woda odbijają obraz!)", type: "warning" },
        { id: "t5", label: "Kontynuuj kontrolowane przeszukanie i sprawdzaj orientację", type: "process" },
        { id: "t6", label: "Przekaż obserwacje (np. 'Seat of fire' lub 'Clear') przez radio", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola obrazu i zasilania przed akcją",
        desc: "Uruchom kamerę, sprawdź ikonę baterii, czystość obiektywu oraz poprawność palety kolorów (np. White Hot / Black Hot / skala pożarowa).",
        checklist: [
          "Obiektyw germanowy czysty (bez smaru i grubej sadzy).",
          "Uchwyt retrakcyjny (lanyard) przymocowany do kurtki.",
          "Ekran czytelny i bez uszkodzeń mechanicznych."
        ]
      },
      {
        title: "Prawidłowa technika skanowania (360° / Top–Down)",
        desc: "Skanuj pomieszczenie powoli i systematycznie: najpierw drzwi i sufit (szukanie ekstremalnego ciepła / oznak flashover), potem meble i podłogę (poszkodowani, dziury, schody).",
        checklist: [
          "Zatrzymuj się na chwilę po otwarciu drzwi, by obraz ustabilizował się.",
          "Pamiętaj, że temperatura wyświetlana na ekranie jest wartością orientacyjną, nie termometrem laboratoryjnym."
        ]
      },
      {
        title: "Rozpoznanie ograniczeń w praktyce",
        desc: "Nie patrz w ekran przez okno w oczekiwaniu, że zobaczysz wnętrze pokoju — szyba zadziała jak lustro. W ciemnych miejscach pamiętaj o drobnych kablach i otwartych studzienkach, których TIC może nie wyodrębnić.",
        checklist: [
          "Równolegle badaj nośność podłogi narzędziem ręcznym (Sounding).",
          "Utrzymuj ciągły kontakt głosowy i wzrokowy z partnerem."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Pułapki interpretacji obrazu termowizyjnego",
      items: [
        "TIC NIE widzi przez szyby, wodę ani grube ściany betonowe (widzi tylko temperaturę ich powierzchni zewnętrznej).",
        "Odczyt temperatury nie oznacza temperatury powietrza dookoła Ciebie ani nie chroni przed nagłym zjawiskiem flashover.",
        "Nie chodź bez patrzenia po omacku z nosem przyklejonym do małego ekranu — wciąż grożą Ci dziury w podłodze i spadający strop."
      ]
    },
    rpExample: {
      title: "Wykrycie ukrytego ogniska i poszkodowanego w nocy",
      dispatch: "Dispatch: Engine 18, single-family residential fire, possible occupant missing.",
      radio: [
        "Engine 18: TIC scan shows high heat concentration behind kitchen wall — opening up for overhaul.",
        "Engine 18 (wcześniej): Using TIC during primary search — victim located near the far sofa."
      ],
      narrative: [
        "Po wejściu do zadymionego salonu strażak skanuje podłogę i dostrzega jasną sylwetkę człowieka za przewróconym stolikiem.",
        "Po opanowaniu płomieni ta sama kamera wykrywa ukrytą gorącą smugę wzdłuż kanału wentylacyjnego nad kuchenką, pozwalając uniknąć nawrotu pożaru (rekindle)."
      ],
      rpNote: "W FiveM RP unikaj traktowania kamery TIC jako 'rentgena widzącego ludzi przez grube mury' — jej realistyczne ograniczenia zwiększają jakość rozgrywki."
    },
    commonMistakes: [
      "Przekonanie, że kamera termowizyjna widzi przez szyby okienne lub grube ściany.",
      "Ślepa wiara w wyświetlaną liczbę stopni bez uwzględnienia emisyjności i odbić.",
      "Rezygnacja z fizycznego sprawdzania szaf i łóżek podczas poszukiwań (przykrycie kocem maskuje sygnaturę cieplną!).",
      "Chodzenie z głową w ekranie bez badania podłogi pod nogami."
    ],
    relatedIds: ["cat03-flashlight", "cat03-hand-tools", "cat03-gas-detector", "cat03-daily-inspection"],
    sourceIds: ["nfpa_1500", "usfa", "lafd"]
  },
  {
    id: "cat03-gas-detector",
    categoryId: "cat-03",
    code: "3.16",
    title: "Detektory gazów (Multi-Gas Detector)",
    shortTitle: "Detektor gazów",
    badge: "Monitorowanie Atmosfery • OSHA / HazMat",
    standardType: "real",
    tags: ["gas detector", "detektor gazów", "4-gas", "CO", "HCN", "O2", "LEL", "H2S", "atmosfera", "Overhaul"],
    summary:
      "Przenośny czterogazowy miernik powietrza (zazwyczaj O₂, CO, LEL — dolna granica wybuchowości — oraz H₂S; w jednostkach pożarowych coraz częściej także HCN). Służy do bezpiecznej oceny atmosfery przy podejrzeniu wycieku gazu, w przestrzeniach zamkniętych i podczas końcowej fazy rozbiórki (Overhaul).",
    photoId: "gas_detector",
    basicInfo: [
      "Zagrożenia gazowe są niewidoczne, a często również bezwonne (jak tlenek węgla CO). Detektor czterogazowy (Multi-Gas Monitor) nieustannie mierzy: poziom tlenu (O₂ — wartość prawidłowa ok. 20,9%), gazy wybuchowe wyrażone w % LEL, tlenek węgla (CO) oraz siarkowodór (H₂S). Wiele straży doposaża mierniki w czujnik cyjanowodoru (HCN) z uwagi na spalanie tworzyw sztucznych.",
      "Każdy miernik wymaga regularnego testu poprawności reakcji (Bump Test — zazwyczaj codziennie przed służbą lub przed ważnym pomiarem) oraz okresowej kalibracji gazem wzorcowym zgodnie z zaleceniami producenta.",
      "Pamiętaj: zwykły detektor czterogazowy nie wykrywa WSZYSTKICH toksycznych substancji chemicznych (np. amoniaku, chloru czy oparów kwasów) — do nieznanych zdarzeń chemicznych wzywa się jednostkę HazMat."
    ],
    purpose:
      "Wykrywanie niedoboru tlenu, atmosfer wybuchowych i najczęstszych gazów toksycznych przed zdjęciem ochrony dróg oddechowych lub podjęciem decyzji o ewakuacji.",
    whenToUse: [
      "Zgłoszenia zapachu gazu ziemnego lub propan-butanu w budynku lub na zewnątrz.",
      "Alarmy domowych czujników tlenku węgla (CO Alarm).",
      "Przed zakończeniem rozbiórki (Overhaul), aby stwierdzić, czy można zdjąć SCBA.",
      "Wstępne monitorowanie powietrza przy przestrzeniach zamkniętych (Confined Space) oraz kolizjach z drobnym wyciekiem."
    ],
    equipment: [
      { name: "Detektor wielogazowy (np. 4-gas O₂/CO/LEL/H₂S + ew. HCN)", note: "Przypinany w strefie oddychania (breathing zone)." },
      { name: "Sonda z pompką próbkującą (opcjonalnie)", note: "Pozwala zmierzyć atmosferę przez szczelinę bez wchodzenia do środka." },
      { name: "Aparat SCBA", linkId: "cat03-scba", note: "Obowiązkowy do czasu potwierdzenia bezpiecznych odczytów!" }
    ],
    flowchart: {
      title: "Postępowanie przy alarmie detektora gazów",
      nodes: [
        { id: "gd1", label: "Wejście na interwencję gazową / pomiar po pożarze", type: "start" },
        { id: "gd2", label: "Włącz miernik w czystym powietrzu (Fresh Air Zero / Bump Test)", type: "process" },
        { id: "gd3", label: "Czy odczyty mieszczą się w bezpiecznych progach?", type: "decision", yesTo: "gd4", noTo: "gd5" },
        { id: "gd4", label: "Kontynuuj monitoring — przy pracy po pożarze możesz raportować bezpieczeństwo", type: "end" },
        { id: "gd5", label: "Natychmiastowy alarm! Wycofaj niechronione osoby", type: "warning", detail: "Przy wzroście LEL zakaz iskrzenia i przełączników elektrycznych!" },
        { id: "gd6", label: "Użyj SCBA / ewakuuj / wezwij HazMat i służbę gazową", type: "process" },
        { id: "gd7", label: "Utrzymuj strefę wykluczenia do spadku stężenia", type: "end" }
      ]
    },
    steps: [
      {
        title: "Uruchomienie w czystym powietrzu",
        desc: "Zawsze włączaj detektor z dala od spalin wozu, garażu lub dymu (Fresh Air Setup), aby prawidłowo wyzerował czujniki i wskazał ok. 20,9% tlenu.",
        checklist: [
          "Data ostatniego Bump Test i kalibracji jest aktualna.",
          "Filtr wlotowy czysty, suchy i niezapchany sadzą.",
          "Wiadomy jest status baterii oraz głośność alarmu."
        ]
      },
      {
        title: "Pomiar w strefie oddychania i na różnych wysokościach",
        desc: "Różne gazy mają różną gęstość — niektóre gromadzą się przy podłodze (np. propan), inne unoszą pod sufit (np. metan/gaz ziemny). Poruszaj miernikiem powoli, dając czujnikom czas na reakcję.",
        checklist: [
          "Sprawdź przy wejściu przed przekroczeniem progu.",
          "Przy wysokim LEL natychmiast zatrzymaj załogę i wyłącz źródła zapłonu."
        ]
      },
      {
        title: "Reakcja na przekroczenie progów alarmowych",
        desc: "Jeśli miernik zapiszczy lub zawibruje, nie zgaduj przyczyny — wyjdź z zespołem do czystego powietrza, załóż SCBA, powiadom IC i zabezpiecz strefę.",
        checklist: [
          "Podaj dokładny odczyt i nazwę gazu na radiu (np. 'CO 140 ppm', 'LEL 12%').",
          "Nie wietrz pomieszczeń za pomocą zwykłych elektrycznych wentylatorów w atmosferze wybuchowej!"
        ]
      }
    ],
    table: {
      caption: "Znaczenie czterech podstawowych czujników w detektorze strażackim",
      headers: ["Czujnik", "Co mierzy", "Dlaczego jest kluczowy"],
      rows: [
        ["O₂ (Tlen)", "Zawartość tlenu w powietrzu (norma ~20,9%)", "Spadek oznacza ryzyko uduszenia; wzrost ponad normę zwiększa gwałtowność pożaru."],
        ["LEL (Lower Explosive Limit)", "Procent dolnej granicy wybuchowości gazów palnych", "Już 10% LEL stanowi poważne ostrzeżenie przed atmosferą wybuchową (OSHA)."],
        ["CO (Tlenek węgla)", "Stężenie w ppm (parts per million)", "Niewidoczny i bezwonny gaz z niepełnego spalania, główny zabójca po pożarach."],
        ["H₂S (Siarkowodór)", "Stężenie w ppm", "Silnie toksyczny gaz z kanalizacji i rozkładu materii organicznej (często paraliżuje węch)."]
      ]
    },
    safety: {
      level: "danger",
      title: "Ostrzeżenia dotyczące pomiarów atmosfery",
      items: [
        "W atmosferze z wysokim odczytem LEL nie naciskaj włączników światła, nie uruchamiaj zwykłych wentylatorów i nie używaj nieiskrobezpiecznych narzędzi.",
        "Nie ignoruj wyzerowanego lub 'dziwnie skaczącego' odczytu — uszkodzony czujnik wymaga wycofania urządzenia.",
        "Zero na detektorze czterogazowym NIE oznacza automatycznie braku nieznanych oparów chemicznych (np. w wypadku cysterny HazMat)!"
      ]
    },
    rpExample: {
      title: "Alarm tlenku węgla w domu jednorodzinnym",
      dispatch: "Dispatch: Engine 18, respond to a residential CO detector activation. No reported illness.",
      radio: [
        "Engine 18: Command, Engine 18 on scene. Making entry in SCBA with 4-gas monitor.",
        "Engine 18: Reading 85 ppm CO near the garage water heater. Evacuating occupants and ventilating."
      ],
      narrative: [
        "Mimo że mieszkańcy 'nic nie czują', załoga wchodzi w aparatach oddechowych z detektorem uruchomionym na zewnątrz.",
        "Szybkie wykrycie podwyższonego CO pozwala odłączyć niesprawny piec, przewietrzyć dom i wezwać serwis gazowy bez narażania ratowników."
      ],
      rpNote: "Podanie konkretnego typu gazu (CO, LEL, O₂) zamiast ogólnika 'czujnik coś wykrył' podnosi poziom wiedzy i realizmu w FiveM RP."
    },
    commonMistakes: [
      "Zerowanie detektora w zadymionym garażu lub obok pracującego silnika diesla.",
      "Wchodzenie na zgłoszenie zapachu gazu lub alarmu CO bez założonego SCBA.",
      "Zapominanie o Bump Test i używanie miernika z przeterminowaną kalibracją.",
      "Zdejmowanie maski podczas Overhaul 'na wyczucie' zamiast po pomiarze CO/HCN."
    ],
    relatedIds: ["cat03-scba", "cat03-flashlight", "cat04-hazmat-unit", "cat03-daily-inspection"],
    sourceIds: ["osha_fire", "osha_hazwoper", "dot_erg", "nfpa_1500"]
  },
  {
    id: "cat03-hydraulic-rescue-tools",
    categoryId: "cat-03",
    code: "3.17",
    title: "Sprzęt ratownictwa technicznego (Hydraulic Rescue Tools)",
    shortTitle: "Narzędzia hydrauliczne",
    badge: "Extrication • NFPA 1670 / 2500",
    standardType: "real",
    tags: ["Jaws of Life", "narzędzia hydrauliczne", "nożyce", "rozpieracz", "spreader", "cutter", "ram", "extrication", "wypadek"],
    summary:
      "Ciężkie narzędzia ratownicze — potocznie nazywane 'Jaws of Life' — obejmujące nożyce (Cutter), rozpieracz ramieniowy (Spreader), rozpieracz kolumnowy (Ram) oraz narzędzie kombinowane (Combi-Tool). Stosowane głównie do uwalniania osób zakleszczonych w pojazdach po wypadkach drogowych.",
    photoId: "hydraulic_rescue_tool",
    basicInfo: [
      "W nowoczesnym ratownictwie technicznym wykorzystuje się dwie główne architektury zasilania: klasyczne narzędzia przewodowe (z agregatem hydraulicznym i wężami wysokociśnieniowymi) oraz coraz powszechniejsze narzędzia akumulatorowe (eDRAULIC / Battery-Powered), które eliminują potykanie się o węże i skracają czas rozstawienia.",
      "Rozpieracz (Spreader) służy do wyważania drzwi, podnoszenia lub tworzenia szczelin i wstępnej przestrzeni. Nożyce (Cutter) tną słupki, zawiasy i elementy nadwozia. Rozpieracz kolumnowy (Telescopic Ram) odpycha deskę rozdzielczą (Dash Roll / Dash Lift), odblokowując nogi uwięzionego kierowcy.",
      "Przed użyciem narzędzi hydraulicznych obowiązuje bezwzględna zasada: najpierw stabilizacja pojazdu, ocena poduszek powietrznych i instalacji wysokiego napięcia (EV/Hybrid) oraz ochrona pacjenta (tzw. Hard/Soft Protection)."
    ],
    purpose:
      "Stworzenie bezpiecznej przestrzeni do udzielenia pomocy medycznej i ewakuacji osoby zakleszczonej w uszkodzonym pojeździe lub konstrukcji.",
    whenToUse: [
      "Wypadki drogowe z osobami zakleszczonymi w pojazdach (MVC with Entrapment).",
      "Brak możliwości otwarcia drzwi klasycznymi metodami po zniekształceniu karoserii.",
      "Wypadki ciężarowe, autobusowe lub industrialne wymagające odsunięcia ciężkich elementów metalowych.",
      "Działania USAR i katastrofy budowlane (z zachowaniem pełnej stabilizacji)."
    ],
    equipment: [
      { name: "Rozpieracz (Spreader)", note: "Tworzenie szczelin, wyważanie drzwi, ściskanie lub odginanie blachy." },
      { name: "Nożyce (Cutter)", note: "Cięcie słupków A/B/C, zawiasów i dachu — sprawdzaj lokalizację nabojów airbag!" },
      { name: "Rozpieracz kolumnowy (Ram)", note: "Wypychanie deski rozdzielczej (Dash Push/Roll)." },
      { name: "Kliniki i podpory stabilizacyjne (Cribbing / Struts)", note: "Obowiązkowe przed rozpoczęciem cięcia!" },
      { name: "Ochrona pacjenta (koc ochronny / tarcza twarda) oraz gaśnica/linia gaśnicza", note: "Ochrona przed szkłem i odłamkami." }
    ],
    flowchart: {
      title: "Bezpieczna kolejność działań z narzędziami hydraulicznymi",
      nodes: [
        { id: "hr1", label: "Zabezpieczone miejsce wypadku i zgłoszone uwięzienie", type: "start" },
        { id: "hr2", label: "Czy pojazd jest ustabilizowany (koła, podpory, ręczny)?", type: "decision", yesTo: "hr3", noTo: "hr4" },
        { id: "hr3", label: "Zlokalizuj zagrożenia: poduszki, pasy, zbiornik paliwa, kable EV", type: "process" },
        { id: "hr4", label: "Najpierw ustabilizuj pojazd! (Cribbing / Struts)", type: "warning" },
        { id: "hr5", label: "Załóż ochronę pacjenta (koc/tarcza) i uzgodnij plan cięcia z EMS", type: "process" },
        { id: "hr6", label: "Wykonaj dostęp i przestrzeń (Space Creation / 'Cut on command')", type: "process", detail: "Wykonuj cięcia pod kątem prostym i unikaj przewodów airbag." },
        { id: "hr7", label: "Kontrolowana ewakuacja poszkodowanego i przekazanie EMS", type: "end" }
      ]
    },
    steps: [
      {
        title: "Stabilizacja i przygotowanie strefy (Tool Staging)",
        desc: "Zanim uruchomisz hydraulikę, ustabilizuj pojazd i ułóż narzędzia na plandece (Tool Staging Area) w zasięgu ratowników, aby nie leżały w błocie i na szkle.",
        checklist: [
          "Wyłożone kliny/podpory, pojazd nie kołysze się.",
          "Odłączony akumulator 12V (po wyłączeniu zapłonu i ewentualnym rozłączeniu systemu EV)."
        ]
      },
      {
        title: "Odsłonięcie tapicerki (Peel and Peek)",
        desc: "Zanim przetniesz słupek A, B lub C, zawsze zdejmij plastikową osłonę i sprawdź, czy nie przebiega tam generator gazu (inflator) kurtyny powietrznej lub gruby przewód wysokiego napięcia!",
        checklist: [
          "Peel and Peek wykonane na każdym słupku przed cięciem.",
          "Pacjent i ratownik medyczny w środku osłonięci grubym kocem/tarczą."
        ]
      },
      {
        title: "Cięcie i rozpieranie pod kontrolą",
        desc: "Ustawiaj ostrza prostopadle do ciętego elementu. Przy dużych naprężeniach ostrzegaj otoczenie hasłem 'Cutting!' lub 'Spreading!'.",
        checklist: [
          "Nie wkładaj dłoni między pracujące narzędzie a ramę pojazdu.",
          "Regularnie kontroluj, czy węże (jeśli są) nie leżą na ostrych blachach."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne zagrożenia przy pracy z hydrauliką",
      items: [
        "Przecięcie naboju pirotechnicznego poduszki powietrznej lub przewodu wysokiego napięcia EV może spowodować eksplozję odłamków lub śmiertelne porażenie!",
        "Węże wysokociśnieniowe przy uszkodzeniu mogą przebić skórę strumieniem oleju — nie łap wycieku gołą ręką.",
        "Nie tnij i nie podpieraj nieustabilizowanego pojazdu — nagłe przesunięcie auta grozi zmiażdżeniem ratownika i pacjenta."
      ]
    },
    rpExample: {
      title: "Uwolnienie kierowcy po zderzeniu czołowym",
      dispatch: "Dispatch: Engine 18, Rescue 18, respond to a major collision with entrapment on Route 68.",
      radio: [
        "Rescue 18: Vehicle stabilized, power isolated, performing peel-and-peek before roof removal."
      ],
      narrative: [
        "Zespół Rescue 18 stabilizuje auto klinami i zakrywa pacjenta twardą tarczą ochronną przed odpryskami szkła.",
        "Po odsłonięciu plastików na słupkach ('Peel and Peek') ratownik ogłasza 'Cutting!' i precyzyjnie zdejmuje dach, umożliwiając bezpieczne wyjęcie poszkodowanego na nosze."
      ],
      rpNote: "Nawet samo wspomnienie 'Peel and Peek' przed cięciem słupka pokazuje świetne przygotowanie merytoryczne do scenariuszy wypadkowych FiveM RP."
    },
    commonMistakes: [
      "Rozpoczęcie cięcia auta przed jego ustabilizowaniem i rozłożeniem ochrony pacjenta.",
      "Cięcie słupków bez wcześniejszego sprawdzenia pod tapicerką (ryzyko trafienia w inflator).",
      "Rozrzucanie nożyc i rozpieraczy luzem po jezdni zamiast w strefie Tool Staging.",
      "Ignorowanie pomarańczowych kabli wysokiego napięcia w autach hybrydowych i elektrycznych."
    ],
    relatedIds: ["cat03-fire-gloves", "cat03-fire-helmet", "cat04-rescue-truck", "cat04-heavy-rescue"],
    sourceIds: ["nfpa_1670", "nfpa_1500", "usfa", "lafd"]
  },
  {
    id: "cat03-medical-kit-ems",
    categoryId: "cat-03",
    code: "3.18",
    title: "Sprzęt medyczny (EMS Trauma / BLS Kit)",
    shortTitle: "Sprzęt medyczny (EMS)",
    badge: "Pomoc Medyczna • AHA / NHTSA BLS",
    standardType: "hybrid",
    emsScope: "Mixed",
    tags: ["EMS", "BLS", "trauma bag", "AED", "tourniquet", "opaska uciskowa", "tlen", "apteczka", "medyczny", "EMT"],
    summary:
      "Podstawowy zestaw ratownictwa medycznego (Jump Bag / Trauma Kit) przewożony na każdym wozie Engine, Truck i Rescue. Umożliwia rozpoczęcie działań ratujących życie na poziomie EMR/EMT (BLS) — tamowanie krwotoków, tlenoterapię, udrożnienie dróg oddechowych i resuscytację z AED — jeszcze przed przyjazdem karetki Paramedic.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "W amerykańskim systemie ratownictwa ponad większość wyjazdów jednostek straży pożarnej stanowią zdarzenia medyczne (EMS). Z tego powodu każdy wóz gaśniczy przewozi torbę urazową / BLS oraz defibrylator AED, a strażacy-EMT rozpoczynają stabilizację pacjenta zanim dojedzie jednostka ALS/Paramedic.",
      "Wyraźny podział kompetencji (zgodny z NHTSA National EMS Scope of Practice) ma kluczowe znaczenie: sprzęt BLS (opatrunki, stazy taktyczne, resuscytator BVM, rurki ustno-gardłowe/nosowo-gardłowe, tlen, AED) może być używany przez strażaka z przeszkoleniem EMR/EMT. Natomiast leki zaawansowane, defibrylacja manualna i procedury inwazyjne (ALS) pozostają w zakresie Paramedic!",
      "Najwyższy priorytet na miejscu mają stany bezpośrednio zagrażające życiu: masywne krwotoki zewnętrzne (np. opaska uciskowa CAT / opatrunek uciskowy), niedrożność dróg oddechowych, brak oddechu/krążenia (RKO + AED) oraz wstrząs."
    ],
    purpose:
      "Natychmiastowe podtrzymanie funkcji życiowych i zabezpieczenie urazów zgodnie z zakresem uprawnień BLS/EMT do czasu przekazania pacjenta zespołowi transportowemu lub ALS.",
    whenToUse: [
      "Nagłe zatrzymanie krążenia (Cardiac Arrest) — włączenie wysokiej jakości RKO i AED.",
      "Wypadki drogowe, upadki, rany cięte i postrzałowe z silnym krwawieniem (po zabezpieczeniu sceny przez policję!).",
      "Zaburzenia oddychania, omdlenia, drgawki oraz podejrzenie udaru lub zawału.",
      "Zabezpieczenie ratowników i cywili podczas długotrwałych pożarów (punkt Rehab)."
    ],
    equipment: [
      { name: "Defibrylator półautomatyczny AED", note: "Podłączany natychmiast po potwierdzeniu braku oddechu i tętna." },
      { name: "Zestaw krwotoczny (opaska uciskowa CAT, gazy hemostatyczne, bandaże izraelskie)", note: "Zawsze zapisz godzinę założenia stazy!" },
      { name: "Sprzęt dróg oddechowych BLS (maska BVM/Ambu, rurki OPA/NPA, ssak ręczny)", note: "Działa wyłącznie w ramach wyszkolenia EMT." },
      { name: "Zestaw tlenowy (butla O₂ + maska z rezerwuarem NRB / kaniula nosowa)", note: "Unikaj otwartego ognia i tłuszczu przy zaworze tlenu!" },
      { name: "Rękawice nitrylowe i ochrona oczu (BSI/PPE)", note: "Obowiązkowe przed każdym kontaktem z krwią i płynami ustrojowymi." }
    ],
    flowchart: {
      title: "Pierwsze minuty z zestawem BLS / Trauma Kit",
      nodes: [
        { id: "mk1", label: "Zdarzenie medyczne / urazowe (Scena bezpieczna + BSI!)", type: "start" },
        { id: "mk2", label: "Czy występuje masywne krwawienie zewnętrzne?", type: "decision", yesTo: "mk3", noTo: "mk4" },
        { id: "mk3", label: "Natychmiastowy ucisk bezpośredni / opaska uciskowa (Tourniquet)", type: "warning", detail: "Zapisz dokładny czas założenia na opasce i karcie!" },
        { id: "mk4", label: "Czy pacjent jest przytomny i oddycha prawidłowo?", type: "decision", yesTo: "mk5", noTo: "mk6" },
        { id: "mk5", label: "Wywiad, ocena ABCDE, tlen (jeśli wskazany), komfort termiczny", type: "process" },
        { id: "mk6", label: "Brak oddechu / krążenia — rozpocznij RKO i podłącz AED (AHA)", type: "warning" },
        { id: "mk7", label: "Kontynuuj opiekę do przekazania zespołowi Ambulance / Paramedic", type: "end" }
      ]
    },
    steps: [
      {
        title: "Bezpieczeństwo i higiena (Scene Safe & BSI)",
        desc: "Załóż rękawice nitrylowe i upewnij się, że scena nie zagraża załodze (np. przy bójce lub strzelaninie czekasz na potwierdzenie 'Scene Secure' przez policję).",
        checklist: [
          "Rękawice nitrylowe założone przed dotknięciem pacjenta.",
          "Potwierdzone bezpieczeństwo ruchu drogowego lub sceny."
        ]
      },
      {
        title: "Codzienna kontrola torby i ważności materiałów",
        desc: "Sprawdź ciśnienie w butli tlenowej, ważność elektrod AED, naładowanie baterii i kompletność opasek uciskowych oraz jałowych opatrunków.",
        checklist: [
          "Plomba na torbie (jeśli stosowana) nienaruszona.",
          "Elektrody AED nieprzeterminowane, zestaw testowy pokazuje 'OK'.",
          "Wszystkie zużyte materiały uzupełniane natychmiast po powrocie z akcji."
        ]
      },
      {
        title: "Przekazanie pacjenta (Handoff Report)",
        desc: "Po przyjeździe karetki przekaż krótki i rzeczowy raport: wiek/płeć, główny problem, parametry (jeśli zmierzone), wykonane interwencje (np. godzina założenia stazy, liczba defibrylacji AED).",
        checklist: [
          "Przekazano dokładną godzinę użycia stazy taktycznej.",
          "Zadbano o brak pozostawionych zużytych igieł lub odpadów medycznych."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Ograniczenia kompetencji i bezpieczeństwo medyczne",
      items: [
        "Zwykły strażak / EMT (BLS) nie podaje leków dożylnych ani nie przeprowadza zaawansowanych procedur ALS należących do Paramedic!",
        "Butla tlenowa w pobliżu otwartego ognia, papierosa lub smaru stwarza skrajne ryzyko gwałtownego zapłonu.",
        "Nie zdejmuj założonej wcześniej opaski uciskowej (tourniquet) na miejscu zdarzenia bez decyzji lekarza/wyższego personelu medycznego."
      ]
    },
    rpExample: {
      title: "Pierwsza pomoc z Engine 18 przed dojazdem karetki",
      dispatch: "Dispatch: Engine 18, Rescue Ambulance 18, respond to a workplace laceration with heavy bleeding.",
      radio: [
        "Engine 18: On scene, single patient with severe arterial bleeding to right forearm. Tourniquet applied at 14:22, bleeding controlled. Updating RA 18."
      ],
      narrative: [
        "Strażacy zakładają rękawice nitrylowe, wyciągają stazę CAT z Trauma Kit i skutecznie tamują krwotok.",
        "Zapisują markerem czas założenia na opasce i monitorują świadomość poszkodowanego aż do przybycia Paramedic."
      ],
      rpNote: "W FiveM RP zachowuj realistyczny podział kompetencji: Engine 18 robi solidne BLS (tamowanie, AED, tlen), a leki i zaawansowane czynności zostawia zespołowi Paramedic!"
    },
    commonMistakes: [
      "Odgrywanie skomplikowanych procedur szpitalnych lub podawanie leków ALS przez zwykłego strażaka BLS.",
      "Zapominanie o założeniu rękawic nitrylowych przed kontaktem z pacjentem.",
      "Brak zapisania godziny założenia opaski uciskowej.",
      "Nieuzupełnienie zużytych opatrunków lub wyładowanego AED po poprzedniej interwencji."
    ],
    relatedIds: ["cat03-fire-gloves", "cat04-ambulance", "cat04-paramedic-unit", "cat03-daily-inspection"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"]
  },
  {
    id: "cat03-daily-inspection",
    categoryId: "cat-03",
    code: "3.19",
    title: "Kontrola wyposażenia (Daily Inspection)",
    shortTitle: "Kontrola wyposażenia",
    badge: "Gotowość Bojowa • NFPA 1500 / 1910",
    standardType: "real",
    tags: ["inspection", "kontrola", "morning check", "truck check", "przegląd", "gotowość", "SCBA check", "checklista"],
    summary:
      "Codzienna, usystematyzowana inspekcja pojazdów, środków ochrony osobistej, aparatów SCBA, łączności oraz sprzętu ratowniczego wykonywana na początku każdej zmiany. Zapobiega wykrywaniu awarii dopiero na miejscu pożaru.",
    photoId: "equipment_inspection",
    basicInfo: [
      "W profesjonalnych departamentach USA każda zmiana (np. Shift A/B/C) zaczyna się od 'Morning Check' / 'Truck Check'. Jest to nie tylko formalność do wpisania w zeszyt, lecz fizyczne sprawdzenie, uruchomienie i przetestowanie kluczowego sprzętu ratującego życie.",
      "Podczas inspekcji priorytetem są systemy 'Life Safety': aparaty SCBA i alarmy PASS, maski oddechowe, radiostacje i zapasowe baterie, detektory gazów (Bump Test), defibrylatory AED i tlen medyczny oraz gotowość pomp, zbiorników i świateł ostrzegawczych.",
      "Każdą usterkę należy natychmiast zgłosić do przełożonego (Company Officer / Engineer) i oznaczyć niesprawny sprzęt etykietą 'Out of Service' (OOS), aby żaden kolega nie zabrał go przez pomyłkę na wyjazd."
    ],
    purpose:
      "Utrzymanie 100% niezawodności sprzętu, wczesne wykrycie zużycia lub braków oraz dokumentowanie gotowości operacyjnej jednostki zgodnie ze standardami bezpieczeństwa.",
    whenToUse: [
      "Na początku każdej zmiany / dyżuru w remizie (Morning Rig & Gear Check).",
      "Bezpośrednio po powrocie z dużej interwencji lub ćwiczeń (Post-Incident Check).",
      "Po naprawie, praniu, ładowaniu butli lub wydaniu nowego egzemplarza wyposażenia."
    ],
    equipment: [
      { name: "Checklista pojazdu i sprzętu (papierowa lub cyfrowa)", note: "Podpisana przez odpowiedzialnego strażaka i przełożonego." },
      { name: "Czerwone zawieszki / taśmy 'OUT OF SERVICE (OOS)'", note: "Do oznaczania każdego niesprawnego sprzętu." },
      { name: "Aparat SCBA i detektor gazów", linkId: "cat03-scba" },
      { name: "Radiostacja i latarka", linkId: "cat03-portable-radio" }
    ],
    flowchart: {
      title: "Poranna procedura kontroli gotowości (Morning Check)",
      nodes: [
        { id: "di1", label: "Rozpoczęcie zmiany — przejęcie odpowiedzialności za sprzęt", type: "start" },
        { id: "di2", label: "Kontrola wizualna PPE, SCBA/PASS, radia, latarki i detektorów", type: "process" },
        { id: "di3", label: "Kontrola wozu: paliwo, woda, pompa, narzędzia, AED i apteczki", type: "process" },
        { id: "di4", label: "Czy wykryto brak, uszkodzenie lub wyczerpaną baterię?", type: "decision", yesTo: "di5", noTo: "di6" },
        { id: "di5", label: "Napraw / wymień od razu lub oznacz 'OUT OF SERVICE' i zgłoś oficerowi", type: "warning" },
        { id: "di6", label: "Zapisz wynik w dzienniku kontroli — jednostka 'In Service'", type: "end" }
      ]
    },
    steps: [
      {
        title: "Kontrola osobistego zestawu (Personal Gear & SCBA)",
        desc: "Sprawdź kompletność Turnout Gear, czystość kominiarki, działanie paska hełmu, szczelność i ciśnienie SCBA, głośność PASS oraz poziom baterii w radiu i latarce.",
        checklist: [
          "Wszystkie zapięcia i rzepy sprawne.",
          "Brak świstu powietrza po otwarciu i zamknięciu zaworu SCBA.",
          "Naładowane radio z poprawnym kanałem Dispatch."
        ]
      },
      {
        title: "Kontrola narzędzi i sprzętu medycznego na wozie",
        desc: "Przejdź wokół pojazdu i otwórz wszystkie skrytki (compartments). Sprawdź, czy narzędzia ręczne, piły, narzędzia hydrauliczne, kamera TIC i torba BLS są na swoim miejscu i sprawne.",
        checklist: [
          "Paliwo w piłach i stan łańcucha/tarczy sprawdzone.",
          "Baterie eDRAULIC i TIC naładowane (lub świeże zapasowe).",
          "AED wyświetla zielony wskaźnik gotowości; elektrody aktualne."
        ]
      },
      {
        title: "Wpis i zgłoszenie usterek",
        desc: "Zawsze dokumentuj kontrole oraz każdą usterkę. Nigdy nie zostawiaj 'na gębę' informacji, że latarka albo piła nie działa.",
        checklist: [
          "Niesprawny element fizycznie oznaczony 'Out of Service'.",
          "Poinformowany Captain / Engineer na zmianie."
        ]
      }
    ],
    safety: {
      level: "warning",
      title: "Zasady bezpieczeństwa podczas kontroli",
      items: [
        "Uruchamiając silnik pojazdu lub piłę spalinową wewnątrz remizy, włącz system odciągu spalin lub otwórz bramę!",
        "Sprawdzając narzędzia hydrauliczne lub piły, zawsze zakładaj ochronę oczu i rękawice robocze.",
        "Podpisywanie checklisty bez faktycznego sprawdzenia sprzętu (pencil-whipping) jest poważnym naruszeniem etyki i bezpieczeństwa."
      ]
    },
    rpExample: {
      title: "Wykrycie nieszczelnego aparatu przed wyjazdem",
      dispatch: "Dispatch: Station 18 morning briefing completed.",
      radio: [
        "Engine 18: Morning check complete. SCBA #3 tagged out of service for low-pressure leak; spare pack mounted and ready."
      ],
      narrative: [
        "Podczas porannego sprawdzania wozu strażak otwiera zawór butli i słyszy ciche syczenie przy manometrze.",
        "Nie macha ręką na drobny wyciek — wiesza etykietę 'Out of Service', montuje zapasowy aparat i melduje sprawę kapitanowi przed przyjściem pierwszego alarmu."
      ],
      rpNote: "Krótkie odegranie porannego 'Rig Check' na początku służby to świetny początek zmiany w RP, nadający realizm codziennemu życiu remizy Station 18."
    },
    commonMistakes: [
      "Wpisywanie 'wszystko OK' bez fizycznego otwarcia skrytek i testu urządzeń ('pencil-whipping').",
      "Pozostawianie rozładowanych baterii w radiu, TIC lub narzędziach akumulatorowych.",
      "Ukrywanie drobnych uszkodzeń zamiast zgłoszenia i oznaczenia 'Out of Service'.",
      "Odpalanie pił spalinowych w zamkniętym garażu bez wentylacji."
    ],
    relatedIds: ["cat03-scba", "cat03-gas-detector", "cat03-medical-kit-ems", "cat03-maintenance-decon"],
    sourceIds: ["nfpa_1500", "osha_fire", "nfpa_1901", "safd_rp"]
  },
  {
    id: "cat03-maintenance-decon",
    categoryId: "cat-03",
    code: "3.20",
    title: "Konserwacja sprzętu (Maintenance & Gross Decon)",
    shortTitle: "Konserwacja i Decon",
    badge: "Higiena i Serwis • NFPA 1500 / NIOSH",
    standardType: "real",
    tags: ["maintenance", "konserwacja", "decon", "Gross Decon", "czyszczenie", "pranie PPE", "rakotwórcze", "Clean Cab"],
    summary:
      "Zasady bieżącej konserwacji, czyszczenia, suszenia oraz wstępnej dekontaminacji (Gross Decon) po każdej akcji. Ogranicza ekspozycję strażaków na rakotwórcze substancje z dymu i znacząco wydłuża żywotność drogiego sprzętu ochronnego.",
    photoId: "equipment_inspection",
    basicInfo: [
      "Współczesne pożary budynków i samochodów zawierają ogromne ilości tworzyw sztucznych, pianek i klejów. W efekcie na ubraniu bojowym, hełmie, rękawicach, butach, paskach SCBA i narzędziach osiadają toksyczne i rakotwórcze związki (tzw. 'dirty gear is NOT a badge of honor').",
      "Podstawowy cykl higieny po pożarze obejmuje: wstępne spłukanie i delikatne szczotkowanie wodą z łagodnym detergentem jeszcze na miejscu akcji (Gross Decon), zapakowanie brudnego sprzętu do worków z dala od czystej kabiny (Clean Cab), prysznic w remizie (Shower Within the Hour) oraz dokładne pranie specjalistyczne w ekstrakcyjnej pralce do PPE.",
      "Niewłaściwa konserwacja potrafi zniszczyć certyfikowany sprzęt: używanie wybielaczy chlorowych osłabia włókna aramidowe, a suszenie w pełnym słońcu lub na kaloryferze niszczy membrany i elementy gumowe masek."
    ],
    purpose:
      "Ochrona zdrowia i życia strażaków przed skażeniem wtórnym oraz utrzymanie sprawności technicznej, czystości i pełnej trwałości użytkowej całego wyposażenia.",
    whenToUse: [
      "Natychmiast po zakończeniu każdego pożaru budynku, pojazdu lub akcji zadymionej (Gross Decon).",
      "Po kontakcie sprzętu z błotem, płynami ustrojowymi, paliwem lub olejami.",
      "Regularnie jako konserwacja okresowa zgodnie z harmonogramem remizy i zaleceniami producenta."
    ],
    equipment: [
      { name: "Zestaw do Gross Decon (szczotki z miękkim włosiem, łagodne mydło, wąż z niskim ciśnieniem)", note: "Trzymany w wozie lub pojeździe wsparcia." },
      { name: "Szczelne worki na zabrudzone PPE", note: "Separacja brudnego sprzętu od kabiny załogi." },
      { name: "Chusteczki dekontaminacyjne do szyi, twarzy i rąk", note: "Używane jeszcze na miejscu akcji przed jedzeniem i piciem." },
      { name: "Pralka przemysłowa (Extractor) i szafa susząca", note: "Wyłącznie do PPE — nigdy domowa pralka!" }
    ],
    flowchart: {
      title: "Procedura dekontaminacji i konserwacji sprzętu po pożarze",
      nodes: [
        { id: "md1", label: "Zakończenie pracy w strefie gorącej / wyjście z dymu", type: "start" },
        { id: "md2", label: "Gross Decon na miejscu (spłukanie, szczotka, chusteczki na skórę)", type: "process", detail: "Wykonaj przed zdjęciem maski lub z jej szybkim bezpiecznym zdjęciem." },
        { id: "md3", label: "Czy sprzęt miał kontakt z groźnymi chemikaliami / HazMat?", type: "decision", yesTo: "md4", noTo: "md5" },
        { id: "md4", label: "Pełna dekontaminacja HazMat lub bezpieczna utylizacja wg oceny", type: "warning" },
        { id: "md5", label: "Zapakuj brudne PPE do worka (nie do czystej kabiny!)", type: "process" },
        { id: "md6", label: "W remizie: mycie narzędzi, pranie PPE w Extractorze, suszenie w cieniu", type: "process" },
        { id: "md7", label: "Kontrola po praniu i odłożenie gotowego sprzętu na stanowisko", type: "end" }
      ]
    },
    steps: [
      {
        title: "Wstępna dekontaminacja na miejscu zdarzenia (Gross Decon)",
        desc: "Z pomocą kolegi delikatnie spłucz zewnętrzną sadzę i brud z kurtki, spodni, butów i butli SCBA za pomocą łagodnego środka myjącego i wody pod niskim ciśnieniem. Przetrzyj ręce, twarz i szyję chusteczkami.",
        checklist: [
          "Nie używaj myjki wysokociśnieniowej na ubraniu bojowym (niszczy powłokę i membranę!).",
          "Brudną kominiarkę zamień od razu na czystą zapasową."
        ]
      },
      {
        title: "Koncepcja czystej kabiny (Clean Cab)",
        desc: "Nie wrzucaj przesiąkniętych dymem kurtek, rękawic i masek bezpośrednio na siedzenia w kabinie pojazdu — przewoź je w szczelnych workach w oddzielnym schowku lub aucie wsparcia.",
        checklist: [
          "Brak jedzenia i picia w brudnym sprzęcie.",
          "Strażacy wracają w suchych i czystych rzeczach lub po przetarciu skóry."
        ]
      },
      {
        title: "Mycie, konserwacja i suszenie w remizie",
        desc: "Po powrocie weź prysznic ('Shower Within the Hour'). PPE wypierz w pralce Extractor zgodnie z metką producenta, a narzędzia metalowe oczyść i zabezpiecz przed korozją.",
        checklist: [
          "Zakaz stosowania wybielaczy i płynów zmiękczających do PPE!",
          "Suszenie wyłącznie w dobrze wentylowanym miejscu bez bezpośredniego słońca.",
          "Maski SCBA myte osobno delikatnym środkiem dezynfekującym i dokładnie spłukiwane."
        ]
      }
    ],
    safety: {
      level: "danger",
      title: "Profilaktyka zdrowotna i błędy niszczące sprzęt",
      items: [
        "Pranie ubrania strażackiego w domowej pralce przenosi toksyczną sadzę na odzież rodziny i dzieci — jest to surowo zabronione!",
        "Myjki ciśnieniowe, chlor/wybielacz oraz wysoka temperatura suszarki bębnowej trwale degradują ognioodporne właściwości Turnout Gear.",
        "Uznawanie brudnego, osmolonego hełmu lub kurtki za 'oznakę doświadczenia' to przestarzały i śmiertelnie szkodliwy mit w strażactwie."
      ]
    },
    rpExample: {
      title: "Sprzątanie i dekontaminacja po pożarze warsztatu",
      dispatch: "Dispatch: Engine 18, fire under control, transition to decon and overhaul cleanup.",
      radio: [
        "Engine 18: Initiating gross decon at the apparatus side before returning to quarters. Spare hoods distributed."
      ],
      narrative: [
        "Przed wejściem do kabiny strażacy spłukują sadzę ze sprzętu przy tylnym narożniku wozu, wycierają karki chusteczkami i pakują brudne kurtki do worków.",
        "Po powrocie do remizy Station 18 załoga najpierw oddaje sprzęt do prania w Extractorze i idzie pod prysznic, a potem wpisuje koniec akcji do dziennika."
      ],
      rpNote: "Nawet krótka scena 'Gross Decon i Clean Cab' na zakończenie pożaru wygląda bardzo profesjonalnie i odróżnia doświadczone jednostki RP od zwykłego 'odjeżdżamy i gotowe'."
    },
    commonMistakes: [
      "Brak mycia rąk i twarzy przed posiłkiem lub piciem wody po pożarze.",
      "Pranie zabrudzonego PPE w zwykłej pralce lub z użyciem wybielacza.",
      "Pakowanie brudnego, dymiącego sprzętu prosto na siedzenia czystej kabiny wozu.",
      "Używanie myjki wysokociśnieniowej na ubraniu bojowym, maskach SCBA lub pasach."
    ],
    relatedIds: ["cat03-turnout-gear", "cat03-protective-hood", "cat03-structural-boots", "cat03-daily-inspection"],
    sourceIds: ["nfpa_1500", "nfpa_1971", "niosh_fire", "usfa"]
  }
];
