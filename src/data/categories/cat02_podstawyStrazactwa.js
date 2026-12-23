/**
 * Kategoria 02: Podstawy strażactwa
 * SAFD Station 18 (Beavers) - Standard Operating Procedures (SOP)
 * 18 artykułów (2.1-2.18) zgodnych z articleSchema.js.
 */

export const CAT02_ARTICLES = [
  {
    id: "cat02-czym-jest-pozar",
    categoryId: "cat-02",
    code: "2.1",
    title: "Czym jest pożar? (Fire Basics)",
    shortTitle: "Czym jest pożar?",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["pożar", "spalanie", "ogień", "ciepło", "fazy pożaru", "Incipient", "Growth", "Decay"],
    summary:
      "Pożar to niekontrolowana reakcja chemiczna spalania (utleniania), w wyniku której wydzielają się ciepło, światło i produkty spalania (dym i gazy). Zrozumienie jego czterech faz rozwoju to podstawa bezpiecznej taktyki.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "Spalanie to gwałtowna reakcja egzotermiczna (wydzielająca ciepło) pomiędzy paliwem a utleniaczem - najczęściej tlenem zawartym w powietrzu (około 21%). Aby nazwać spalanie pożarem, musi ono przebiegać poza kontrolą człowieka i stwarzać zagrożenie dla życia, mienia lub środowiska.",
      "W amerykańskiej nauce o pożarze (NFPA 1001 / USFA) wyróżnia się cztery klasyczne fazy rozwoju pożaru w pomieszczeniu: Incipient (faza początkowa / zarodkowa), Growth (faza wzrostu), Fully Developed (faza pełnego rozwinięcia) oraz Decay (faza wygasania). Pożar może być przy tym ograniczony paliwem (fuel-limited) albo dostępem powietrza (ventilation-limited).",
      "Współczesne mieszkania pełne są tworzyw sztucznych i pianek poliuretanowych, które palą się znacznie szybciej i wytwarzają więcej ciepła oraz toksycznego dymu niż dawne wyposażenie z litego drewna. Z tego powodu czas na bezpieczną reakcję jest dziś znacznie krótszy."
    ],
    purpose:
      "Zbudowanie solidnych podstaw teoretycznych o naturze pożaru i etapach jego rozwoju, aby każdy strażak rozumiał, dlaczego na miejscu liczą się czas, wentylacja i dobór metody gaszenia.",
    whenToUse: [
      "Podczas wstępnej oceny każdego zgłoszenia pożarowego (Size-Up).",
      "Przy odróżnianiu pożaru ograniczonego paliwem od ograniczonego dopływem tlenu.",
      "W trakcie szkolenia podstawowego w Akademii SAFD.",
      "Gdy dobierasz moment otwarcia drzwi lub wykonania wentylacji."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Ocena temperatury i ukrytych ognisk pożaru" },
      { name: "Aparat ochrony dróg oddechowych (SCBA)", note: "Ochrona przed toksycznymi produktami spalania" },
      { name: "Zestaw linii gaśniczej (Attack Line)", note: "Schłodzenie strefy spalania i przerwanie rozwoju" }
    ],
    flowchart: {
      title: "Cztery fazy rozwoju pożaru w budynku",
      nodes: [
        { id: "n1", type: "start", label: "Faza Incipient (początkowa)", detail: "Małe ognisko, dużo tlenu, łatwe do opanowania gaśnicą lub małą linią." },
        { id: "n2", type: "process", label: "Faza Growth (wzrostu)", detail: "Rośnie temperatura i warstwa dymu; możliwe przejście w flashover." },
        { id: "n3", type: "decision", label: "Czy w pomieszczeniu jest dość tlenu dla rozwoju?", yesTo: "n4", noTo: "n5" },
        { id: "n4", type: "warning", label: "Faza Fully Developed (pełne rozwinięcie)", detail: "Wszystkie palne powierzchnie objęte ogniem, skrajna temperatura." },
        { id: "n5", type: "warning", label: "Pożar ventilation-limited (ryzyko backdraftu)", detail: "Niedobór tlenu dławi płomień, ale gazy pozostają bardzo gorące!" },
        { id: "n6", type: "end", label: "Faza Decay (wygasania)", detail: "Wypalenie paliwa lub brak tlenu; wciąż grozi żarem i ponownym zapłonem." }
      ]
    },
    steps: [
      {
        title: "Rozpoznaj fazę po przyjeździe (Size-Up)",
        desc: "Obserwuj dym (kolor, gęstość, prędkość), obecność widocznych płomieni oraz temperaturę okien i drzwi. Ciemny, gęsty, pulsujący dym przy zamkniętych oknach sugeruje zaawansowany pożar pozbawiony tlenu."
      },
      {
        title: "Zidentyfikuj rodzaj paliwa",
        desc: "Drewno i papier palą się inaczej niż benzyna, gazy czy tworzywa sztuczne w nowoczesnych meblach. Materiały syntetyczne potrafią błyskawicznie przyspieszyć przejście do fazy Fully Developed."
      },
      {
        title: "Kontroluj dopływ powietrza",
        desc: "Pozostawienie drzwi zamkniętych spowalnia pożar (zasada: Close Before You Doze). Niekontrolowane otwarcie drzwi bez gotowej linii wody może gwałtownie zasilić ogień tlenem."
      },
      {
        title: "Pamiętaj o produktach spalania",
        desc: "Pożar to nie tylko płomienie - równie groźne są toksyczne gazy (m.in. CO, HCN), brak tlenu i niewidzialna temperatura gromadząca się pod sufitem."
      }
    ],
    safety: {
      level: "warning",
      title: "Współczesne pożary rozwijają się wielokrotnie szybciej",
      items: [
        "Zgodnie z badaniami USFA/UL nowoczesne materiały syntetyczne mogą doprowadzić do rozgorzenia (flashover) w ciągu zaledwie 3-5 minut od zapłonu.",
        "Faza Decay nie oznacza, że budynek jest bezpieczny - osłabiona konstrukcja i gorące gazy nadal stwarzają śmiertelne ryzyko."
      ]
    },
    rpExample: {
      title: "Rozpoznanie fazy pożaru w domu w Davis",
      dispatch: "Engine 18 - reported house fire, black smoke from window, Carson Ave.",
      radio: [
        "Engine 18: \"Engine 18 on scene, single-story house, thick brown-black smoke pushing from side Bravo window. Appears ventilation-limited. Holding front door closed until attack line is charged.\""
      ],
      narrative: [
        "Załoga widzi, że z okna nie bucha jeszcze jasny płomień, ale gęsty dym „oddycha” pod ciśnieniem.",
        "Zamiast od razu wyważać drzwi wejściowe, strażacy najpierw napełniają linię 1¾″ wodą, aby nie dostarczyć tlenu do nagrzanych gazów bez gotowej ochrony."
      ],
      rpNote: "Krótkie użycie pojęć z fizyki pożaru (Incipient, Growth, ventilation-limited) brzmi w RP bardzo autentycznie, jeśli wynika z realnej sytuacji."
    },
    commonMistakes: [
      "Otwieranie drzwi na oścież przed przygotowaniem i napełnieniem linii gaśniczej.",
      "Ocena siły pożaru wyłącznie po tym, czy widać płomienie z ulicy.",
      "Wchodzenie do pozornie wygaszonego budynku (Decay) bez aparatu SCBA.",
      "Zapominanie, że nowoczesne wyposażenie pali się szybciej i bardziej toksycznie niż samo drewno."
    ],
    relatedIds: ["cat02-trojkat-czworoscian-spalania", "cat02-flashover", "cat02-backdraft"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-trojkat-czworoscian-spalania",
    categoryId: "cat-02",
    code: "2.2",
    title: "Trójkąt i czworościan spalania (Fire Triangle & Tetrahedron)",
    shortTitle: "Trójkąt i czworościan spalania",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["trójkąt spalania", "czworościan spalania", "paliwo", "ciepło", "tlen", "reakcja łańcuchowa", "Fire Tetrahedron"],
    summary:
      "Klasyczny trójkąt spalania obejmuje trzy elementy: paliwo, utleniacz (tlen) i ciepło. Współczesny czworościan spalania (Fire Tetrahedron) dodaje czwarty element: niezakłóconą chemiczną reakcję łańcuchową.",
    photoId: "structure_fire_flames",
    schematicId: "fire_tetrahedron",
    basicInfo: [
      "Trójkąt spalania (Fire Triangle) pomaga zrozumieć, czego potrzeba do zapłonu i podtrzymania zwykłego żarzenia: paliwa (Fuel), tlenu/utleniacza (Oxygen) oraz ciepła (Heat). Usunięcie dowolnego z tych trzech elementów gasi pożar.",
      "W przypadku spalania płomieniowego nowoczesna teoria pożarnicza (NFPA/USFA) używa modelu czworościanu spalania (Fire Tetrahedron), który dodaje czwarty bok: samopodtrzymującą się chemiczną reakcję łańcuchową (Uninhibited Chemical Chain Reaction). To właśnie na niej działają np. proszki gaśnicze i środki chemiczne.",
      "Praktyczna korzyść z tego modelu jest prosta: każda metoda gaśnicza w straży pożarnej polega na usunięciu jednego z czterech elementów czworościanu."
    ],
    purpose:
      "Zrozumienie mechanizmu powstawania i gaszenia pożaru tak, aby umieć świadomie dobrać taktykę oraz środek gaśniczy do konkretnego zdarzenia.",
    whenToUse: [
      "Podczas doboru odpowiedniego środka gaśniczego lub metody taktycznej.",
      "Gdy zastanawiasz się, dlaczego woda działa inaczej niż CO₂ czy proszek gaśniczy.",
      "Podczas szkoleń z podstaw pożarnictwa i obsługi gaśnic."
    ],
    equipment: [
      { name: "Woda / prądownica", linkId: "cat02-pradownice", note: "Usuwa głównie ciepło (chłodzenie)" },
      { name: "Piana gaśnicza / koc / CO₂", note: "Odcina utleniacz / tlen (izolacja/tłumienie)" },
      { name: "Proszek gaśniczy (ABC / BC)", note: "Przerywa chemiczną reakcję łańcuchową" }
    ],
    flowchart: {
      title: "Wykorzystanie czworościanu spalania do ugaszenia pożaru",
      nodes: [
        { id: "n1", type: "start", label: "Aktywne spalanie płomieniowe", detail: "Paliwo + Tlen + Ciepło + Reakcja łańcuchowa." },
        { id: "n2", type: "decision", label: "Który element najłatwiej i najbezpieczniej usunąć?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Chłodzenie (woda) lub odcięcie paliwa (zawór/pas przeciwpożarowy)", detail: "Najczęstsza metoda w pożarach budynków i lasów." },
        { id: "n4", type: "process", label: "Tłumienie (piana/CO₂) lub inhibicja (proszek)", detail: "Stosowane przy paliwach płynnych, kuchni i instalacjach." },
        { id: "n5", type: "process", label: "Przerwanie co najmniej jednego boku czworościanu", detail: "Monitorowanie pod kątem ponownego zapłonu (re-ignition)." },
        { id: "n6", type: "end", label: "Pożar opanowany i ugaszony", detail: "Kontrola temperatury podczas dogaszania." }
      ]
    },
    steps: [
      {
        title: "Usuwanie ciepła (Cooling)",
        desc: "Najbardziej uniwersalna metoda: woda pochłania ogromne ilości ciepła przy parowaniu, obniżając temperaturę paliwa poniżej temperatury zapłonu."
      },
      {
        title: "Ograniczanie tlenu (Smothering / Oxygen Exclusion)",
        desc: "Piana na paliwie płynnym, pokrywka na płonącej patelni albo CO₂ wypierający powietrze ograniczają dostęp utleniacza."
      },
      {
        title: "Usuwanie paliwa (Fuel Removal)",
        desc: "Zakręcenie zaworu gazu, odsunięcie łatwopalnych przedmiotów albo stworzenie pasa bez roślinności (Fireline) w pożarze lasu."
      },
      {
        title: "Przerwanie reakcji łańcuchowej (Chemical Inhibition)",
        desc: "Proszek gaśniczy i specjalistyczne gazy gaśnicze wiążą wolne rodniki w płomieniu, błyskawicznie przerywając spalanie."
      }
    ],
    table: {
      caption: "Cztery elementy czworościanu i odpowiadające im metody gaszenia",
      headers: ["Element", "Rola w pożarze", "Metoda usunięcia", "Typowy przykład"],
      rows: [
        ["Ciepło (Heat)", "Podnosi temperaturę do punktu zapłonu / pirolizy", "Chłodzenie (Cooling)", "Woda z linii 1¾″ w pożarze pokoju"],
        ["Tlen (Oxygen)", "Utleniacz podtrzymujący spalanie (~21% w powietrzu)", "Tłumienie / izolacja", "Piana na benzynie lub zamknięcie drzwi"],
        ["Paliwo (Fuel)", "Materiał palny (ciało stałe, ciecz lub gaz)", "Usuwanie paliwa", "Zakręcenie głównego zaworu gazu / pas leśny"],
        ["Reakcja łańcuchowa", "Samopodtrzymujące się płomienie (wolne rodniki)", "Inhibicja chemiczna", "Gaśnica proszkowa ABC na silniku auta"]
      ]
    },
    safety: {
      level: "info",
      title: "Pamiętaj o ponownym zapłonie",
      items: [
        "Samo chwilowe zdławienie płomienia (np. przez CO₂) nie usuwa ciepła - jeśli temperatura paliwa pozostaje wysoka, a wróci tlen, pożar natychmiast się wznowi.",
        "Dlatego po użyciu środka tłumiącego zawsze upewnij się, że źródło ciepła zostało schłodzone lub zabezpieczone."
      ]
    },
    rpExample: {
      title: "Zakręcenie zaworu gazu zamiast samego lania wody",
      dispatch: "Engine 18 - gas grill fire next to wooden patio, Vinewood Hills.",
      narrative: [
        "Płomień z nieszczelnego wężyka butli gazowej liże drewnianą ścianę.",
        "Strażak najpierw chłodzi elewację strumieniem wody (usuwa ciepło), a jego partner w rękawicach zakręca zawór butli (usuwa paliwo), zamiast próbować „zdmuchnąć” sam płomień gazowy.",
        "Po odcięciu gazu zagrożenie znika bez ryzyka późniejszego wybuchu zgromadzonej mieszaniny."
      ],
      rpNote: "Pokazanie świadomego użycia dwóch metod (chłodzenie + odcięcie paliwa) świetnie odwzorowuje realną fizykę pożaru."
    },
    commonMistakes: [
      "Gaszenie płonącego gazu bez zakręcenia zaworu (ryzyko nagromadzenia gazu i wybuchu).",
      "Mylenie trójkąta spalania (brak reakcji łańcuchowej) z pełnym modelem czworościanu.",
      "Przekonanie, że mała dawka CO₂ na zawsze ugasi rozgrzany tłuszcz lub głęboki żar."
    ],
    relatedIds: ["cat02-czym-jest-pozar", "cat02-podstawowe-srodki-gasnicze", "cat02-rodzaje-gasnic"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-klasy-pozarow",
    categoryId: "cat-02",
    code: "2.3",
    title: "Klasy pożarów (A, B, C, D, K - standard USA NFPA)",
    shortTitle: "Klasy pożarów (USA)",
    badge: "Klasyfikacja • NFPA 10 (USA)",
    standardType: "real",
    tags: ["klasy pożarów", "Klasa A", "Klasa B", "Klasa C", "Klasa D", "Klasa K", "NFPA 10", "USA"],
    summary:
      "W Stanach Zjednoczonych (NFPA 10) wyróżnia się pięć klas pożarów: A (ciała stałe), B (ciecze i gazy palne), C (urządzenia pod napięciem elektrycznym!), D (metale palne) oraz K (oleje i tłuszcze kuchenne).",
    photoId: "fire_extinguisher",
    basicInfo: [
      "Amerykańska klasyfikacja pożarów (NFPA 10) różni się istotnie od europejskiej (EN 2), dlatego w SAFD bezwzględnie stosujemy system USA. Najważniejsza pułapka dla osób mówiących po polsku dotyczy klasy C: w Polsce to gazy, natomiast w USA Klasa C oznacza pożary z udziałem urządzeń pod napięciem elektrycznym!",
      "Kolejną różnicą jest oznaczenie tłuszczów kuchennych: w Europie to klasa F, a w USA Klasa K (Kitchen). W USA gazy palne (np. propan, gaz ziemny) zalicza się razem z cieczami palnymi do Klasy B.",
      "Prawidłowa identyfikacja klasy pożaru pozwala błyskawicznie dobrać środek gaśniczy i uniknąć tragicznego błędu, takiego jak polanie wodą płonącej patelni z olejem albo niezabezpieczonej rozdzielni pod napięciem."
    ],
    purpose:
      "Jednoznaczne rozróżnienie pięciu klas pożarów w standardzie amerykańskim NFPA oraz zapamiętanie kluczowych różnic względem klasyfikacji europejskiej.",
    whenToUse: [
      "Przed użyciem jakiejkolwiek gaśnicy przenośnej lub środka gaśniczego.",
      "Podczas odprawy i szkolenia podstawowego nowych strażaków SAFD.",
      "Przy pożarach w kuchniach restauracyjnych, warsztatach, rozdzielniach i zakładach przemysłowych.",
      "W meldunkach i raportach z interwencji."
    ],
    equipment: [
      { name: "Gaśnica wodna / pianowa (Klasa A / A-B)", note: "Tylko do materiałów bez napięcia elektrycznego" },
      { name: "Gaśnica proszkowa ABC / CO₂", note: "Ciecze, gazy i urządzenia elektryczne (Klasa B, C)" },
      { name: "Gaśnica Class D / Class K", note: "Specjalistyczne środki do metali lub kuchni gastronomicznych" }
    ],
    flowchart: {
      title: "Szybki dobór klasy pożaru wg NFPA (USA)",
      nodes: [
        { id: "n1", type: "start", label: "Zidentyfikuj rodzaj paliwa i obecność prądu", detail: "Sprawdź otoczenie przed podaniem środka." },
        { id: "n2", type: "decision", label: "Czy w grę wchodzi urządzenie pod napięciem elektrycznym?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Klasa C (USA) - odłącz zasilanie lub użyj CO₂ / proszku!", detail: "Po odłączeniu prądu klasyfikuj jak zwykłe paliwo (zwykle A lub B)." },
        { id: "n4", type: "decision", label: "Czy to olej/tłuszcz kuchenny lub metal palny?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "process", label: "Klasa K (tłuszcze) lub Klasa D (metale)", detail: "Bezwzględnie użyj specjalistycznego środka - nie lej zwykłej wody!" },
        { id: "n6", type: "end", label: "Klasa A (ciała stałe) lub Klasa B (ciecze/gazy palne)", detail: "Woda/piana dla A; piana/CO₂/proszek dla B." }
      ]
    },
    steps: [
      {
        title: "Klasa A - Zwykłe materiały palne (Ordinary Combustibles)",
        desc: "Drewno, papier, karton, tkaniny, śmieci, większość tworzyw sztucznych. Najlepiej gasi się wodą lub środkiem chłodzącym (zielony trójkąt z literą A na gaśnicach w USA)."
      },
      {
        title: "Klasa B - Ciecze i gazy palne (Flammable Liquids & Gases)",
        desc: "Benzyna, olej napędowy, rozpuszczalniki, farby, propan, metan. Gaszenie pianą, CO₂ lub proszkiem; zwykły zwarty strumień wody może rozchlapać paliwo (czerwony kwadrat z literą B)."
      },
      {
        title: "Klasa C - Urządzenia pod napięciem elektrycznym (Energized Electrical)",
        desc: "Rozdzielnice, transformatory, komputery, okablowanie pod prądem. Użyj środków nieprzewodzących prądu (CO₂, proszek) i w miarę możliwości odłącz zasilanie (niebieskie koło z literą C)."
      },
      {
        title: "Klasa D - Metale palne (Combustible Metals) i Klasa K - Tłuszcze kuchenne",
        desc: "Klasa D to magnez, tytan, sód, potas (wymaga specjalnego suchego proszku - żółta gwiazda D). Klasa K to gorące oleje i tłuszcze roślinne/zwierzęce w kuchniach gastronomicznych (gaśnice mokre chemiczne - Wet Chemical, czarna sześciokątna ikona K)."
      }
    ],
    table: {
      caption: "Porównanie klas pożarów USA (NFPA 10) vs Europa (EN 2)",
      headers: ["Klasa USA (NFPA 10)", "Paliwo w USA", "Odpowiednik w Europie (EN 2)", "Typowy środek gaśniczy USA"],
      rows: [
        ["Class A (zielony trójkąt)", "Drewno, papier, tekstylia, zwykłe tworzywa", "Klasa A", "Woda, piana, proszek ABC"],
        ["Class B (czerwony kwadrat)", "Ciecze palne ORAZ gazy palne (propan, gaz ziemny)", "Klasa B (ciecze) i Klasa C (gazy)", "Piana, CO₂, proszek BC/ABC"],
        ["Class C (niebieskie koło)", "Urządzenia elektryczne POD NAPIĘCIEM", "Dawna klasa E (brak w EN 2 - dodatkowy zakaz/limit napięcia)", "CO₂, proszek, czyste gazy (po wyłączeniu prądu → A/B)"],
        ["Class D (żółta gwiazda)", "Metale palne (magnez, tytan, sód, lit metaliczny)", "Klasa D", "Specjalistyczne proszki suche (Class D)"],
        ["Class K (czarny sześciokąt)", "Oleje i tłuszcze kuchenne w gastronomii", "Klasa F", "Wet Chemical (środek mokry chemiczny / zmydlający)"]
      ]
    },
    safety: {
      level: "danger",
      title: "Zakaz lania wody na płonący olej (Class K) i urządzenia pod napięciem (Class C)",
      items: [
        "Woda wlana do rozgrzanego oleju kuchennego natychmiast wrze i zamienia się w parę, wyrzucając w górę kulę ognia (boilover / grease fire explosion).",
        "Przy pożarach metali palnych (Class D, np. magnez) woda może gwałtownie reagować i rozrzucać palący się metal."
      ]
    },
    rpExample: {
      title: "Pożar frytkownicy w restauracji w Little Seoul",
      dispatch: "Engine 18 - commercial kitchen fire, reported grease flare-up, Ginger Street.",
      radio: [
        "Engine 18: \"Engine 18 on scene, small Class K grease fire contained to deep fryer, kitchen hood system partially activated. Requesting gas and power shutoff.\""
      ],
      narrative: [
        "Przestraszony kucharz łapie za wiadro z wodą, ale strażak natychmiast go zatrzymuje.",
        "Załoga używa gaśnicy Class K (Wet Chemical), odcina gaz i sprawdza okap wyciągowy kamerą termowizyjną, żeby ogień nie przeniósł się do przewodów wentylacyjnych."
      ],
      rpNote: "Poprawne nazwanie pożaru kuchni jako Class K (a nie europejskiego F) i rozdzielni jako Class C pokazuje prawdziwą znajomość amerykańskich realiów."
    },
    commonMistakes: [
      "Mówienie na pożar gazu „Klasa C” (w USA to błąd - gazy są w Class B, a Class C to prąd!).",
      "Używanie europejskiej klasy „F” zamiast amerykańskiej Class K.",
      "Polewanie wodą płonącej frytkownicy lub działającej rozdzielnicy elektrycznej.",
      "Stosowanie zwykłego proszku ABC na pożar metali palnych (np. blok silnika z magnezu)."
    ],
    relatedIds: ["cat02-podstawowe-srodki-gasnicze", "cat02-rodzaje-gasnic", "cat02-trojkat-czworoscian-spalania"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-rozprzestrzenianie-ognia",
    categoryId: "cat-02",
    code: "2.4",
    title: "Rozprzestrzenianie się ognia (Fire Spread)",
    shortTitle: "Rozprzestrzenianie ognia",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["rozprzestrzenianie", "transfer ciepła", "konwekcja", "promieniowanie", "przewodzenie", "firebrands", "spotting"],
    summary:
      "Pożar przenosi się z jednego miejsca na drugie na cztery główne sposoby: konwekcję, promieniowanie cieplne, przewodzenie ciepła oraz bezpośredni kontakt płomieni i przenoszenie żaru (firebrands / spotting).",
    photoId: "residential_house_fire",
    basicInfo: [
      "Ogień niemal nigdy nie pozostaje w jednym miejscu, dopóki wokół znajduje się kolejne paliwo i dopływ tlenu. Zrozumienie dróg rozprzestrzeniania pozwala strażakowi przewidzieć, gdzie pożar znajdzie się za 2, 5 lub 10 minut - i z wyprzedzeniem go tam zatrzymać.",
      "W pożarach budynków i terenów leśnych działają trzy klasyczne mechanizmy wymiany ciepła: przewodzenie (Conduction), konwekcja (Convection) oraz promieniowanie (Radiation). Do tego dochodzi kontakt bezpośredni płomienia (Direct Flame Contact) oraz przerzut iskier i żaru na znaczne odległości (Spotting / Flying Brands), szczególnie groźny przy silnym wietrze w Kalifornii / San Andreas.",
      "Zagrożone sąsiednie obiekty i kondygnacje określa się w USA mianem Exposures (obiekty zagrożone). Ochrona sąsiednich domów (Exposure Protection) bywa priorytetem równym gaszeniu samego ogniska."
    ],
    purpose:
      "Nauczenie strażaków przewidywania kierunku rozwoju pożaru oraz wyprzedzającej ochrony zagrożonych pomieszczeń i budynków (Exposures).",
    whenToUse: [
      "Podczas obchodu 360° (Size-Up) wokół płonącego budynku.",
      "W trakcie oceny zagrożenia sąsiednich domów, aut lub linii drzew.",
      "Przy pożarach w konstrukcjach z otwartymi przestrzeniami (strychy, kanały wentylacyjne, ściany szkieletowe)."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Wykrywanie ukrytego ciepła w ścianach i sufitach" },
      { name: "Linia gaśnicza ochrony (Exposure Line)", note: "Schładzanie sąsiedniej ściany lub dachu" },
      { name: "Bosak / hak (Pike Pole / New York Hook)", note: "Otwieranie sufitów i sprawdzanie pustek (Check for Extension)" }
    ],
    flowchart: {
      title: "Mechanizmy rozprzestrzeniania pożaru i odpowiedź taktyczna",
      nodes: [
        { id: "n1", type: "start", label: "Ognisko pożaru", detail: "Ciepło, płomień, gazy pożarowe i żar." },
        { id: "n2", type: "process", label: "Konwekcja (gazy ku górze) i przewodzenie (przez materiały)", detail: "Szybki rozwój wewnątrz budynku i w pustkach konstrukcyjnych." },
        { id: "n3", type: "process", label: "Promieniowanie cieplne i kontakt bezpośredni", detail: "Zapłon sąsiednich ścian, aut i elewacji." },
        { id: "n4", type: "decision", label: "Czy występuje silny wiatr i latający żar (Spotting)?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "warning", label: "Rozszerz strefę obserwacji i chroń odległe Exposures", detail: "Iskry potrafią zapalić suche zarośla i dachy daleko od głównego ognia." },
        { id: "n6", type: "end", label: "Odcięcie drogi ognia (Cut off extension)", detail: "Pożar zatrzymany przed zajęciem kolejnych stref." }
      ]
    },
    steps: [
      {
        title: "Sprawdź kierunek wiatru i otwory",
        desc: "Wiatr może błyskawicznie pchać płomień w stronę okien, klatek schodowych lub sąsiednich budynków (tzw. wind-driven fire)."
      },
      {
        title: "Szukaj pionowych dróg rozwoju (Vertical Extension)",
        desc: "Gorące gazy zawsze idą w górę - klatkami schodowymi, szybami wind, szachtami instalacyjnymi i przez puste przestrzenie w ścianach (balloon-frame construction)."
      },
      {
        title: "Chroń sąsiednie obiekty (Exposures)",
        desc: "Jeśli płonie jeden dom szeregowy albo garaż, druga linia powinna zabezpieczyć ścianę sąsiedniego budynku po stronie najbardziej nagrzanej."
      },
      {
        title: "Zawsze sprawdzaj ukryte zarzewia (Check for Extension)",
        desc: "Po zdławieniu widocznych płomieni otwórz podejrzane fragmenty sufitu lub ścian i sprawdź temperaturę kamerą termowizyjną."
      }
    ],
    safety: {
      level: "warning",
      title: "Ogień rozwija się szybciej nad głową niż pod stopami",
      items: [
        "Wchodząc do płonącego budynku, pamiętaj, że pożar na parterze może już po cichu rozprzestrzeniać się na strychu (Attic Fire) ponad Twoją głową.",
        "Obserwuj sąsiednie dachy i tarasy przy silnym wietrze - pojedyncza iskra w suchych igłach sosnowych może wywołać nowy pożar."
      ]
    },
    rpExample: {
      title: "Ochrona sąsiedniego domu w Mirror Park",
      dispatch: "Engine 18, Engine 12 - house fire spreading to neighboring residence.",
      radio: [
        "Engine 18: \"Engine 18 on scene, heavy fire from side Charlie garage, radiating to Bravo exposure. Engine 12, deploy exposure line between main house and Bravo residence.\""
      ],
      narrative: [
        "Strażacy zauważają, że z dala od płomieni plastikowa rynna i krzewy przy domu obok zaczynają się topić i dymić od samego promieniowania cieplnego.",
        "Zamiast lać całą wodę tylko w już spaloną szopę, druga załoga natychmiast chłodzi ścianę sąsiedniego domu, zatrzymując pożar w jednym miejscu."
      ],
      rpNote: "Oznaczenie stron budynku po amerykańsku (Alpha = front, Bravo = lewa, Charlie = tył, Delta = prawa) natychmiast porządkuje orientację wszystkich załóg."
    },
    commonMistakes: [
      "Skupienie wszystkich sił na środku pożaru i zignorowanie dymiącej ściany sąsiedniego budynku (Exposure).",
      "Brak sprawdzenia przestrzeni nad sufitem podwieszanym po ugaszeniu pokoju.",
      "Niedocenianie wiatru i lotnego żaru (Spotting) przy pożarach w pobliżu zarośli.",
      "Używanie nieprecyzyjnych kierunków („po lewej obok tego drzewa”) zamiast stron Alpha/Bravo/Charlie/Delta."
    ],
    relatedIds: ["cat02-promieniowanie-cieplne", "cat02-konwekcja", "cat02-przewodzenie-ciepla"],
    sourceIds: ["nfpa_1001", "usfa", "calfire"]
  },
  {
    id: "cat02-promieniowanie-cieplne",
    categoryId: "cat-02",
    code: "2.5",
    title: "Promieniowanie cieplne (Radiation)",
    shortTitle: "Promieniowanie cieplne",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["promieniowanie", "radiation", "podczerwień", "flashover", "exposures", "ciepło", "odległość"],
    summary:
      "Promieniowanie cieplne (Radiation) to przekazywanie energii cieplnej w postaci fal elektromagnetycznych (podczerwieni) bez potrzeby kontaktu bezpośredniego ani przepływu powietrza - główny motor zjawiska flashover i zapłonu sąsiednich budynków.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "W odróżnieniu od konwekcji i przewodzenia, promieniowanie cieplne nie wymaga żadnego nośnika materialnego (powietrza ani metalu) i rozchodzi się w linii prostej we wszystkich kierunkach - dokładnie tak, jak ciepło słoneczne dociera do Ziemi.",
      "W pożarach budynków promieniowanie od rozgrzanej warstwy dymu pod sufitem nagrzewa meble, dywany i ściany na dole. Gdy osiągną one temperaturę zapłonu, dochodzi do gwałtownego rozgorzenia (flashover).",
      "Na zewnątrz promieniowanie jest najczęstszą przyczyną zapalania się sąsiednich samochodów, elewacji (Exposure Fires), a także poparzeń twarzy i dłoni strażaków stojących zbyt blisko płonącego obiektu."
    ],
    purpose:
      "Zrozumienie roli niewidzialnego promieniowania cieplnego w rozwoju pożaru oraz zasad ochrony siebie i otoczenia (dystans, osłona, kurtyna wodna).",
    whenToUse: [
      "Przy pożarach dużych obiektów (magazyny, stodoły, pojazdy ciężarowe) zagrażających sąsiedniej zabudowie.",
      "Gdy wyczuwasz nagły wzrost żaru na kasku i kurtce PPE mimo braku bezpośredniego płomienia.",
      "Podczas doboru miejsca postoju wozów strażackich (Apparatus Placement) - plastikowe lampy i lusterka potrafią się stopić z dużej odległości."
    ],
    equipment: [
      { name: "Pełny zestaw PPE / Turnout Gear", note: "Ochrona ciała przed promieniowaniem cieplnym" },
      { name: "Prądownica mgłowa / Water Curtain", note: "Chłodzenie powierzchni zagrożonych (Exposure Cooling)" },
      { name: "Kamera termowizyjna (TIC)", note: "Pomiar nagrzania sąsiednich obiektów i elewacji" }
    ],
    flowchart: {
      title: "Ochrona przed promieniowaniem cieplnym",
      nodes: [
        { id: "n1", type: "start", label: "Silne źródło promieniowania (płomienie / gorący dym)", detail: "Ciepło rozchodzi się liniowo we wszystkich kierunkach." },
        { id: "n2", type: "decision", label: "Czy sąsiedni obiekt lub wóz zaczyna się nagrzewać / dymić?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Natychmiast zwiększ dystans i schładzaj powierzchnię wodą", detail: "Wykonaj chłodzenie ściany/dachu lub przestaw wóz." },
        { id: "n4", type: "process", label: "Utrzymuj stały nadzór kamerą i wzrokiem", detail: "Wzrost natężenia ognia szybko zwiększa zasięg promieniowania." },
        { id: "n5", type: "end", label: "Zapobiegnięcie zapłonowi Exposures i poparzeniom", detail: "Bezpieczna strefa pracy." }
      ]
    },
    steps: [
      {
        title: "Stosuj zasadę dystansu",
        desc: "Natężenie promieniowania gwałtownie spada wraz ze wzrostem odległości od ognia. Parkuj pojazdy i wyznaczaj strefę roboczą z zapasem bezpiecznego dystansu."
      },
      {
        title: "Stosuj osłonę fizyczną lub chłodzenie wodą",
        desc: "Promieniowanie biegnie w linii prostej - schłodzenie powierzchni zagrożonej (np. ściany sąsiedniego domu lub zbiornika) jest skuteczniejsze niż samo lanie wody w pustą przestrzeń między budynkami."
      },
      {
        title: "Rozpoznaj zagrożenie od sufitu (Pre-flashover)",
        desc: "Gdy czujesz silny żar przyciskający Cię do podłogi, mimo że ogień jest wyżej nad głową, to właśnie promieniowanie z warstwy dymu ostrzega przed bliskim flashover."
      },
      {
        title: "Dbaj o kompletne zapięcie PPE",
        desc: "Odsłonięta szyja, uszy lub szczelina przy nadgarstku błyskawicznie ulegają poparzeniom od samego promieniowania cieplnego."
      }
    ],
    safety: {
      level: "warning",
      title: "Stopione elementy wozu to kosztowny sygnał ostrzegawczy",
      items: [
        "W raportach USFA częstym uszkodzeniem jest stopienie belek świetlnych i zderzaków wozu zaparkowanego zbyt blisko płonącego domu lub auta - nawet gdy nie było wiatru.",
        "Jeśli czujesz, że temperatura „parzy przez ubranie bojowe”, natychmiast wycofaj się w głąb bezpiecznej strefy lub schłodź przestrzeń nad głową."
      ]
    },
    rpExample: {
      title: "Topienie się bocznego okna sąsiedniego budynku",
      dispatch: "Engine 18 - commercial dumpster and wood shed fire behind market.",
      narrative: [
        "Główny pożar szopy znajduje się 4 metry od zaplecza sklepu, ale od żaru zaczyna pękać szyba i wydziela się dym z ramy okiennej sklepu.",
        "Kierowca przestawia Engine 18 dalej od ognia, a para strażaków podaje wachlarz wody na elewację sklepu, zanim płomienie przeskoczą na cały dach."
      ],
      rpNote: "Świadome parkowanie wozów w bezpiecznej odległości od źródła promieniowania to jeden z najlepszych nawyków w RP kierowcy (Engineer)."
    },
    commonMistakes: [
      "Parkowanie Engine lub Rescue bezpośrednio obok płonącego samochodu lub fasady.",
      "Przekonanie, że skoro wiatr wieje w drugą stronę, to promieniowanie nie zapali sąsiedniej ściany.",
      "Stanie zbyt blisko ognia z odsłoniętą szyją lub bez rękawic (poparzenia od podczerwieni)."
    ],
    relatedIds: ["cat02-rozprzestrzenianie-ognia", "cat02-flashover", "cat02-konwekcja"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-konwekcja",
    categoryId: "cat-02",
    code: "2.6",
    title: "Konwekcja (Convection)",
    shortTitle: "Konwekcja",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["konwekcja", "convection", "gorące gazy", "strefa neutralna", "thermal layering", "klatka schodowa"],
    summary:
      "Konwekcja (Convection) to przenoszenie ciepła przez ruch gorących gazów i dymu. Ponieważ gorące gazy są lżejsze od zimnego powietrza, unoszą się ku górze - to główny sposób rozprzestrzeniania się pożaru wewnątrz wielokondygnacyjnych budynków.",
    photoId: "fire_smoke_column",
    basicInfo: [
      "Gorące produkty spalania rozszerzają się, stają się mniej gęste i unoszą w górę jak balon. W pomieszczeniu tworzy to zjawisko rozwarstwienia termicznego (Thermal Layering): najgorętszy dym i gazy gromadzą się pod sufitem, a najchłodniejsze i najczystsze powietrze pozostaje bliżej podłogi.",
      "W budynku wielopiętrowym konwekcja potrafi błyskawicznie przenieść śmiertelną temperaturę i dym przez otwartą klatkę schodową, szyb windowy lub otwór w stropie na wyższe kondygnacje - nawet jeśli sam ogień wciąż płonie na parterze.",
      "Ten sam mechanizm działa na zewnątrz: w pożarach lasów i zboczy górskich gorące powietrze unosi się w górę stoku, wstępnie podsuszając drzewa i przyspieszając bieg ognia (efekt kominowy)."
    ],
    purpose:
      "Zrozumienie ruchu gorących gazów wewnątrz budynków oraz na zboczach, aby strażacy właściwie poruszali się w dymie i skutecznie prowadzili wentylację.",
    whenToUse: [
      "Podczas działań wewnętrznych w zadymionych korytarzach i klatkach schodowych.",
      "W trakcie planowania oddymiania i wentylacji pionowej/poziomej.",
      "Przy ocenie zagrożenia pożarem rozwijającym się pod górę na zboczach (Wildland)."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Obrazowanie gorącej warstwy pod sufitem" },
      { name: "Wentylator oddymiający (PPV Fan)", note: "Kontrolowane sterowanie przepływem gazów (po opanowaniu ogniska)" },
      { name: "Środki ochrony osobistej z SCBA", note: "Obowiązkowe poniżej i w warstwie dymu" }
    ],
    flowchart: {
      title: "Przepływ konwekcyjny w budynku i zasady bezpieczeństwa",
      nodes: [
        { id: "n1", type: "start", label: "Gorące gazy z ogniska unoszą się ku górze", detail: "Tworzą warstwę pod sufitem (Thermal Layering)." },
        { id: "n2", type: "decision", label: "Czy jest droga pionowa (schody, szyb, dziura w dachu)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Gazy błyskawicznie przechodzą na wyższe piętra!", detail: "Sprawdź kondygnacje powyżej ognia (Above the Fire)." },
        { id: "n4", type: "process", label: "Gazy wypełniają pomieszczenie w dół", detail: "Obniża się płaszczyzna neutralna." },
        { id: "n5", type: "process", label: "Utrzymuj niską pozycję i nie niszcz rozwarstwienia bez potrzeby", detail: "Ochrona przed oparzeniem i lepsza widoczność." },
        { id: "n6", type: "end", label: "Kontrolowane oddymianie / chłodzenie gazów", detail: "Poprawa warunków dla ratowników i poszkodowanych." }
      ]
    },
    steps: [
      {
        title: "Poruszaj się nisko (Stay Low)",
        desc: "Wewnątrz zadymionego budynku temperatura przy suficie może przekraczać 500-600°C, podczas gdy przy podłodze jest znacznie chłodniej. Zawsze schodź poniżej warstwy gorącego dymu."
      },
      {
        title: "Unikaj przebywania bezpośrednio nad otwartym pożarem",
        desc: "Klatka schodowa nad płonącym mieszkaniem działa jak komin. Zanim wyślesz załogę na piętro, sprawdź temperaturę i zabezpiecz linię gaśniczą."
      },
      {
        title: "Nie zakłócaj rozwarstwienia termicznego (Thermal Balance)",
        desc: "Niewłaściwe użycie szerokiego strumienia mgłowego do góry przy wysokim pożarze może błyskawicznie zamienić wodę w parę i zepchnąć gorącą warstwę wprost na strażaków."
      },
      {
        title: "Sprawdzaj wyższe kondygnacje podczas kontroli",
        desc: "Po opanowaniu pożaru na parterze zawsze wyślij zespół do sprawdzenia mieszkań i strychu powyżej."
      }
    ],
    safety: {
      level: "warning",
      title: "Efekt kominowy w budynkach i górach",
      items: [
        "W pożarach budynków wielopiętrowych największa liczba ofiar poza mieszkaniem objętym ogniem ginie właśnie od gorących, toksycznych gazów wyniesionych konwekcją przez klatkę schodową.",
        "W terenie leśnym ogień wędrujący w górę stromego kanionu (chute/chimney) potrafi przyspieszyć kilkukrotnie."
      ]
    },
    rpExample: {
      title: "Przejście dymu na 2. piętro w budynku apartamentowym",
      dispatch: "Engine 18, Truck 18 - apartment fire, floor one, residents calling from floor two.",
      radio: [
        "Truck 18: \"Command, Truck 18 going to floor two to check for extension and shelter residents in place until Engine 18 knocks the fire on one.\""
      ],
      narrative: [
        "Ogień płonie na parterze, ale ktoś zostawił otwarte drzwi na klatkę schodową - gorący dym błyskawicznie wypełnia korytarz na piętrze.",
        "Załoga Engine 18 zamyka dopływ tlenu i tłumi ogień na dole, a Truck 18 sprawdza górę w niskiej pozycji, by ewakuować mieszkańców lub osłonić ich za zamkniętymi drzwiami."
      ],
      rpNote: "Ogrzewanie górnych pięter przez konwekcję tłumaczy, dlaczego strażacy tak bardzo pilnują zamykania drzwi na klatkach schodowych."
    },
    commonMistakes: [
      "Chodzenie w pozycji wyprostowanej po gęsto zadymionym korytarzu.",
      "Otwieranie szerokiej mgły prosto w sufit pełen pary i gorących gazów nad głowami zespołu (utrata widoczności i oparzenia parowe).",
      "Zignorowanie sprawdzenia piętra powyżej pożaru."
    ],
    relatedIds: ["cat02-rozprzestrzenianie-ognia", "cat02-promieniowanie-cieplne", "cat02-zagrozenia-dymem"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-przewodzenie-ciepla",
    categoryId: "cat-02",
    code: "2.7",
    title: "Przewodzenie ciepła (Conduction)",
    shortTitle: "Przewodzenie ciepła",
    badge: "Fizyka pożaru • Standard Realny",
    standardType: "real",
    tags: ["przewodzenie", "conduction", "metal", "rury", "strop", "konstrukcja", "ukryty pożar"],
    summary:
      "Przewodzenie ciepła (Conduction) to przenoszenie energii cieplnej przez bezpośredni kontakt wewnątrz ciał stałych - najszybciej zachodzi w metalach (rury, belki stalowe, przewody kominowe), które mogą zapalić materiały w sąsiednim pokoju bez widocznego płomienia.",
    photoId: "fire_overhaul",
    basicInfo: [
      "Ciepło wędruje przez cząsteczki ciała stałego z miejsca cieplejszego do chłodniejszego. Najlepszymi przewodnikami ciepła w budownictwie są metale (stal, miedź, aluminium), natomiast drewno, gips czy wełna mineralna przewodzą ciepło znacznie gorzej (pełnią rolę izolatorów).",
      "W praktyce strażackiej przewodzenie odpowiada za „ciche” rozprzestrzenianie się ognia: rozgrzana rura kominowa, przewód wentylacyjny lub stalowy dwuteownik przechodzący przez ścianę potrafi z czasem nagrzać i zapalić belkę albo kartony w zupełnie innym pomieszczeniu.",
      "Przewodzenie stanowi też zagrożenie dla samego strażaka - dotknięcie gorącej klamki, drzwi lub konstrukcji stalowej może błyskawicznie spowodować oparzenie kontaktowe, a ściśnięcie mokrego PPE dociska ciepło do skóry."
    ],
    purpose:
      "Zrozumienie ukrytych dróg transportu ciepła w elementach stalowych i instalacjach oraz nawyku sprawdzania temperatury powierzchni przed ich dotknięciem.",
    whenToUse: [
      "Przy pożarach w halach stalowych, warsztatach i przy kominach.",
      "Przed otwarciem zamkniętych drzwi w zadymionym korytarzu (sprawdzenie temperatury).",
      "Podczas dogaszania i szukania ukrytych zarzewi (Overhaul)."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Wykrywanie gorących belek, rur i ścian" },
      { name: "Grzbiet dłoni (bez rękawicy tylko z wyczuciem / w PPE)", note: "Ostrożne badanie temperatury drzwi przed wejściem" },
      { name: "Narzędzia do otwierania konstrukcji", note: "Sprawdzenie przestrzeni wokół przejść rur i komina" }
    ],
    flowchart: {
      title: "Wykrywanie i zatrzymywanie przewodzenia ciepła",
      nodes: [
        { id: "n1", type: "start", label: "Pożar przy elementach metalowych / ścianie / kominie", detail: "Stalowe belki, przewody, rury przechodzą przez przegrody." },
        { id: "n2", type: "decision", label: "Czy w sąsiednim pomieszczeniu temperatura elementów rośnie (TIC)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Odsłoń styk, schłódź element i odsuń materiały palne", detail: "Zatrzymaj ukryty zapłon po drugiej stronie ściany." },
        { id: "n4", type: "process", label: "Sprawdź sąsiednie przegrody jeszcze raz po ugaszeniu", detail: "Przewodzenie działa z opóźnieniem czasowym!" },
        { id: "n5", type: "end", label: "Brak ponownego zapłonu (No Rekindle)", detail: "Bezpieczne zakończenie overhaul." }
      ]
    },
    steps: [
      {
        title: "Sprawdzaj temperaturę drzwi przed otwarciem",
        desc: "Zawsze dotknij ostrożnie górnej części drzwi i okolic klamki (oraz użyj kamery termowizyjnej). Pamiętaj, że metalowa klamka przewodzi ciepło szybciej niż drewniane skrzydło."
      },
      {
        title: "Obserwuj przejścia instalacyjne i stal",
        desc: "Zwracaj uwagę na rury CO, kanały wentylacyjne, belki dwuteowe i przewody kominowe przechodzące przez stropy lub ściany z płyt gipsowych."
      },
      {
        title: "Chroń się przed oparzeniem kontaktowym",
        desc: "Unikaj klękania na rozgrzanym betonie lub metalu przez długi czas - ściśnięta warstwa izolacyjna w spodniach PPE przewodzi ciepło szybciej."
      },
      {
        title: "Kontroluj po zakończeniu gaszenia",
        desc: "Ciepło zgromadzone w grubym elemencie stalowym oddaje się powoli - wróć z kamerą po kilku minutach, zanim uznasz akcję za zakończoną."
      }
    ],
    safety: {
      level: "info",
      title: "Przewodzenie a osłabienie stali",
      items: [
        "Stal nie musi się palić, żeby zawalić budynek - pod wpływem ciepła traci wytrzymałość i wydłuża się, wypychając ściany nośne (patrz też: 2.11 Zagrożenia konstrukcyjne).",
        "Mokre rękawice lub kurtka znacznie gorzej izolują przed ciepłem przewodzonym niż suche PPE."
      ]
    },
    rpExample: {
      title: "Przeniesienie pożaru przez stalowy komin na poddasze",
      dispatch: "Engine 18 - chimney fire reported in Paleto Bay cabin.",
      narrative: [
        "Ogień w samym kominku wydaje się już opanowany, ale strażak skanuje kamerą ścianę piętro wyżej i widzi gorącą smugę biegnącą wzdłuż metalowego przewodu.",
        "Po odsłonięciu fragmentu zabudowy okazuje się, że belka stropowa dotykająca rury już się tli - szybkie schłodzenie zapobiega spaleniu całego dachu w nocy."
      ],
      rpNote: "Świetny scenariusz do odegrania spokojnego, dokładnego overhaul z użyciem kamery termowizyjnej."
    },
    commonMistakes: [
      "Zakładanie, że murowana lub metalowa ściana całkowicie blokuje przejście ciepła.",
      "Pomijanie kontroli sąsiedniego pokoju lub poddasza po ugaszeniu lokalnego pożaru.",
      "Chwytanie gorącego metalu uszkodzonymi lub przemoczonymi rękawicami."
    ],
    relatedIds: ["cat02-rozprzestrzenianie-ognia", "cat02-zagrozenia-konstrukcyjne", "cat02-konwekcja"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-zagrozenia-dymem",
    categoryId: "cat-02",
    code: "2.8",
    title: "Zagrożenia związane z dymem (Reading Smoke & Smoke Toxicity)",
    shortTitle: "Zagrożenia z dymem",
    badge: "Bezpieczeństwo • Standard Realny",
    standardType: "real",
    tags: ["dym", "toksyczność", "Reading Smoke", "CO", "HCN", "tlenek węgla", "cyjanowodór", "SCBA"],
    summary:
      "Dym to nie „nieszkodliwa chmura” - to niedopalone paliwo w postaci gorących, wybuchowych i silnie toksycznych gazów (m.in. CO i HCN). Umiejętność czytania dymu (Reading Smoke) ostrzega przed flashoverem i backdraftem.",
    photoId: "fire_smoke_column",
    basicInfo: [
      "W statystykach pożarniczych (USFA/NFPA) to właśnie zatrucie dymem, a nie same oparzenia płomieniem, zabija większość ofiar pożarów budynków. Dym zawiera mieszaninę trujących gazów - przede wszystkim tlenek węgla (CO), cyjanowodór (HCN z tworzyw sztucznych i gąbek), chlorowodór oraz cząstki rakotwórcze (sadza, WWA).",
      "Ponadto dym jest paliwem! Gęsty, ciemny dym pełen niespalonych związków węgla może się zapalić niczym gaz ziemny (Smoke Explosion / Flashover), jeśli dostanie źródło zapłonu i odpowiednią ilość powietrza.",
      "W amerykańskim pożarnictwie stosuje się metodę Reading Smoke (ocena 4 cech dymu - VVDC): Volume (objętość), Velocity (prędkość wypływu), Density (gęstość) oraz Color (kolor). Razem dają one szybki obraz tego, jak duży, gorący i niebezpieczny jest pożar."
    ],
    purpose:
      "Wykształcenie nawyku bezwzględnej ochrony dróg oddechowych w dymie oraz wstępnej oceny zagrożeń na podstawie wyglądu dymu.",
    whenToUse: [
      "Podczas każdego Size-Up po dojeździe na miejsce pożaru.",
      "Przed decyzją o zdjęciu aparatu SCBA (również w fazie overhaul!).",
      "Przy pożarach samochodów, śmietników, magazynów i budynków mieszkalnych."
    ],
    equipment: [
      { name: "Aparat SCBA (Self-Contained Breathing Apparatus)", note: "Jedyna pełna ochrona dróg oddechowych w dymie" },
      { name: "Detektor gazów (CO / HCN / O₂ / LEL)", note: "Weryfikacja atmosfery przed zdjęciem SCBA" },
      { name: "Dekontaminacja wstępna (Gross Decon)", note: "Usunięcie toksycznej sadzy z PPE po akcji" }
    ],
    flowchart: {
      title: "Ocena zagrożenia dymem (metoda VVDC)",
      nodes: [
        { id: "n1", type: "start", label: "Widoczny dym na miejscu zdarzenia", detail: "Obserwuj z bezpiecznej odległości przy dojeździe." },
        { id: "n2", type: "process", label: "Oceń: Volume (ilość), Velocity (szybkość), Density (gęstość), Color (kolor)", detail: "Im więcej, szybciej, gęściej i ciemniej - tym goręcej i groźniej." },
        { id: "n3", type: "decision", label: "Czy dym jest czarny, gęsty i wydostaje się turbulentnie lub pulsuje?", yesTo: "n4", noTo: "n5" },
        { id: "n4", type: "warning", label: "Wysokie ryzyko flashover / backdraft!", detail: "Nie otwieraj niekontrolowanie drzwi; pełne PPE + SCBA obowiązkowe." },
        { id: "n5", type: "process", label: "Lekki szary/biały dym - wciąż może być toksyczny!", detail: "Zawsze traktuj jako strefę wymagającą SCBA, dopóki detektor nie wykaże inaczej." },
        { id: "n6", type: "end", label: "Bezpieczne działanie w SCBA i kontrola powietrza po akcji", detail: "Ochrona życia i długoterminowego zdrowia." }
      ]
    },
    steps: [
      {
        title: "Bezwzględna zasada SCBA w dymie",
        desc: "„If you see smoke, wear your SCBA” - również przy pożarze auta, śmietnika czy dogaszaniu pogorzeliska (Overhaul). Rakotwórcze związki i CO utrzymują się długo po zniknięciu płomieni."
      },
      {
        title: "Analizuj Volume, Velocity, Density, Color",
        desc: "Gęsty, czarny, szybko wypychany dym (Black, Turbulent, Pressurized Smoke) zwiastuje pożar tuż przed rozgorzeniem. Jasnobrązowy, ciężki i pulsujący z małych szpar może sygnalizować backdraft."
      },
      {
        title: "Uważaj na nagłą zmianę dymu",
        desc: "Jeśli spokojny biały dym nagle zamienia się w gęsty, szybki i ciemny, oznacza to gwałtowny wzrost temperatury i zaangażowanie nowych paliw."
      },
      {
        title: "Pamiętaj o higienie po ekspozycji",
        desc: "Po wyjściu z dymu spłucz sadzę z kurtki i kasku na miejscu akcji (Gross Decon) oraz umyj ręce i twarz, zanim sięgniesz po jedzenie lub wodę."
      }
    ],
    table: {
      caption: "Uproszczona interpretacja sygnałów dymu (Reading Smoke)",
      headers: ["Cecha dymu", "Słabe zagrożenie / początkowe", "Wysokie zagrożenie (Alarm!)"],
      rows: [
        ["Volume (Objętość)", "Niewielka smuga w jednym oknie", "Duża ilość dymu wypełniająca budynek"],
        ["Velocity (Prędkość)", "Powoli unoszący się, leniwy", "Szybki, turbulentny, wypychany pod ciśnieniem"],
        ["Density (Gęstość)", "Półprzezroczysty, rozmyty", "Gęsty jak farba, zasłania światło"],
        ["Color (Kolor)", "Jasny/biały (para wodna lub wczesne nagrzewanie)", "Ciemnoszary, czarny lub żółto-brązowy (dużo paliwa/toksyn)"]
      ]
    },
    safety: {
      level: "danger",
      title: "Zasada „No Mask, No Entry” i ryzyko nowotworowe",
      items: [
        "W badaniach NIOSH/USFA nowotwory zawodowe związane z ekspozycją na toksyczny dym są dziś jedną z głównych przyczyn śmierci strażaków w USA.",
        "Nie zdejmuj maski SCBA w trakcie overhaul bez potwierdzenia bezpiecznych odczytów detektora wielogazowego."
      ]
    },
    rpExample: {
      title: "Meldunek Reading Smoke po przyjeździe na pożar magazynu",
      dispatch: "Engine 18, Truck 18 - smoke showing from commercial unit, Popular Street.",
      radio: [
        "Engine 18: \"Engine 18 on scene, large commercial unit, heavy volume of dense, pressurized black smoke pushing from roof vents - high heat indicator. Switching to defensive assessment.\""
      ],
      narrative: [
        "Nie widać jeszcze otwartych płomieni z ulicy, ale z wywietrzników na dachu gęsty czarny dym wypływa pod dużym ciśnieniem.",
        "Kapitan rozpoznaje sygnał skrajnego nagrzania wnętrza i zakazuje szybkiego wejścia bez pełnego SCBA oraz przygotowania asekuracji."
      ],
      rpNote: "Krótkie opisanie dymu (objętość, prędkość, gęstość, kolor) to świetny element radiowy, który daje kolejnym załogom bezcenną informację przed dojazdem."
    },
    commonMistakes: [
      "Gaszenie płonącego auta lub śmietnika bez maski SCBA („przecież to na świeżym powietrzu”).",
      "Przedwczesne zdejmowanie maski podczas overhaul, bo „już się nie pali”.",
      "Wchodzenie do garażu z lekkim białym dymem bez sprzętu - biały dym może oznaczać parowanie/nagrzewanie paliw tuż przed zapłonem."
    ],
    relatedIds: ["cat02-flashover", "cat02-backdraft", "cat02-konwekcja"],
    sourceIds: ["nfpa_1500", "niosh_fire", "usfa"]
  },
  {
    id: "cat02-flashover",
    categoryId: "cat-02",
    code: "2.9",
    title: "Zjawisko flashover (Rozgorzenie)",
    shortTitle: "Flashover (Rozgorzenie)",
    badge: "Ekstremalne zagrożenie • Standard Realny",
    standardType: "real",
    tags: ["flashover", "rozgorzenie", "rollover", "piroliza", "promieniowanie", "pożar wewnętrzny"],
    summary:
      "Flashover (rozgorzenie) to gwałtowne przejście pożaru w fazę pełnego rozwinięcia (Fully Developed), w której niemal wszystkie palne powierzchnie w pomieszczeniu zapłoną jednocześnie wskutek promieniowania cieplnego.",
    photoId: "fire_flashover_training",
    basicInfo: [
      "Flashover zachodzi zazwyczaj w pomieszczeniu z wystarczającym dopływem tlenu, gdy warstwa gorącego dymu pod sufitem osiąga temperaturę rzędu ok. 500-600°C (ponad 900-1100°F). Intensywne promieniowanie cieplne podgrzewa meble, wykładziny i ściany, które wydzielają palne gazy (piroliza) - aż w jednej chwili całe pomieszczenie staje w ogniu.",
      "Nawet strażak w pełnym, certyfikowanym ubraniu bojowym (Turnout Gear) ma zaledwie kilka sekund na przeżycie w warunkach pełnego flashoveru. Dlatego kluczowe jest rozpoznanie sygnałów ostrzegawczych, zanim zjawisko nastąpi!",
      "Najbardziej charakterystycznym sygnałem poprzedzającym jest tzw. Rollover (Flameover) - języki ognia przemieszczające się i „tańczące” w górnej warstwie dymu pod sufitem."
    ],
    purpose:
      "Nauczenie natychmiastowego rozpoznawania objawów zbliżającego się flashoveru oraz właściwej reakcji obronnej (schłodzenie warstwy gazów lub wycofanie).",
    whenToUse: [
      "Podczas każdego natarcia wewnętrznego w fazie wzrostu pożaru.",
      "Gdy odczuwasz gwałtowny wzrost temperatury i obniżanie warstwy dymu.",
      "Podczas ćwiczeń w komorze ogniowej / kontenerze szkoleniowym (Flashover Simulator)."
    ],
    equipment: [
      { name: "Pełne PPE + SCBA (kompletne i zapięte)", note: "Minimalizuje obrażenia, ale nie czyni nieśmiertelnym" },
      { name: "Linia gaśnicza z prądownicą", note: "Szybkie schłodzenie górnej warstwy gazów (Gas Cooling)" },
      { name: "Kamera termowizyjna (TIC)", note: "Ocena temperatury sufitu i warstwy dymu" }
    ],
    flowchart: {
      title: "Rozpoznanie i reakcja na zagrożenie flashover",
      nodes: [
        { id: "n1", type: "start", label: "Działania wewnątrz nagrzanego pomieszczenia", detail: "Stała obserwacja sufitu, dymu i temperatury." },
        { id: "n2", type: "decision", label: "Czy występują sygnały: Rollover, skok ciepła, obniżenie dymu?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "ALARM: Zbliża się flashover!", detail: "Natychmiast powiadom zespół i IC." },
        { id: "n4", type: "process", label: "Kontynuuj kontrolowane natarcie i chłodzenie", detail: "Zachowuj niską pozycję i drogę odwrotu." },
        { id: "n5", type: "decision", label: "Czy masz naładowaną linię i pewny odwrót?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "process", label: "Krótkie impulsy wody w górną warstwę gazów + wycofanie", detail: "Schłodzenie dymu i natychmiastowe zejście z toru ognia." },
        { id: "n7", type: "end", label: "Natychmiastowy odwrót do bezpiecznej strefy / zamknięcie drzwi", detail: "Ochrona życia załogi przede wszystkim." }
      ]
    },
    steps: [
      {
        title: "Obserwuj sygnały ostrzegawcze",
        desc: "Szukaj: 1. Rollover (płomienie przetaczające się w dymie pod sufitem), 2. Bardzo szybki wzrost ciepła zmuszający do przygięcia się do podłogi, 3. Gęsty, ciemny, obniżający się dym, 4. Piroliza („pocenie się” lub dymienie farby i mebli z dala od ognia)."
      },
      {
        title: "Natychmiast ostrzeż partnera i dowódcę",
        desc: "Krótki, zdecydowany komunikat: „Rollover pod sufitem - wycofujemy się!” pozwala całej parze zareagować w ułamku sekundy."
      },
      {
        title: "Schłodź gazy pożarowe (Gas Cooling)",
        desc: "Jeśli masz naładowaną linię, podaj krótkie impulsy wody (np. półotwarty stożek 30-45° / krótkie strzały) w górną warstwę dymu, nie mieszając nadmiernie całego powietrza, żeby zbić temperaturę i zyskać czas na wycofanie."
      },
      {
        title: "Zamknij drzwi przy odwrocie",
        desc: "Wychodząc z pomieszczenia, jeśli to możliwe, przymknij drzwi, aby ograniczyć dopływ świeżego powietrza do reszty budynku."
      }
    ],
    safety: {
      level: "danger",
      title: "Flashover zabija w kilka sekund",
      items: [
        "W temperaturze flashover (ok. 500-600°C i więcej) żaden strój strażacki nie chroni dłużej niż pojedyncze sekundy przed krytycznymi oparzeniami i uszkodzeniem wizjera SCBA.",
        "Nigdy nie przekraczaj progu pokoju z widocznym Rollover bez naładowanej linii gaśniczej pod ręką."
      ]
    },
    rpExample: {
      title: "Rozpoznanie Rollover podczas przeszukania salonu",
      dispatch: "Engine 18 - house fire, bedroom fully involved, living room heavy smoke.",
      radio: [
        "Engine 18 Attack: \"Command, Engine 18 Attack - getting rollover in the hallway! Backing out to cool the overhead and regroup.\""
      ],
      narrative: [
        "Para strażaków posuwa się nisko z linią 1¾″. Nagle zauważają, że nad ich głowami w czarnym dymie zaczynają przeskakiwać pomarańczowe języki ognia, a temperatura błyskawicznie bije w hełmy.",
        "Nie idą ślepo naprzód - natychmiast zgłaszają rollover, podają dwa krótkie impulsy wody w górną warstwę dymu i cofają się za próg drzwi, ratując siebie przed rozgorzeniem."
      ],
      rpNote: "Odegranie kontrolowanego odwrotu przed flashoverem to jedna z najbardziej emocjonujących i realistycznych scen w strażackim RP."
    },
    commonMistakes: [
      "Mylenie flashover (zapłon od gorącego promieniowania przy dostępnym tlenie) z backdraftem (wybuchowy ciąg wsteczny po nagłym wpuszczeniu tlenu).",
      "Ignorowanie sygnału Rollover i parcie dalej do wnętrza pokoju.",
      "Wchodzenie w nagrzany dym bez gotowej linii wodnej do schłodzenia gazów."
    ],
    relatedIds: ["cat02-backdraft", "cat02-promieniowanie-cieplne", "cat02-zagrozenia-dymem"],
    sourceIds: ["nfpa_1001", "usfa", "niosh_fire"]
  },
  {
    id: "cat02-backdraft",
    categoryId: "cat-02",
    code: "2.10",
    title: "Zjawisko backdraft (Wybuchowy ciąg wsteczny)",
    shortTitle: "Backdraft (Ciąg wsteczny)",
    badge: "Ekstremalne zagrożenie • Standard Realny",
    standardType: "real",
    tags: ["backdraft", "wybuchowy ciąg wsteczny", "niedobór tlenu", "smoke explosion", "wentylacja", "drzwi"],
    summary:
      "Backdraft to gwałtowny wybuchowy zapłon nagromadzonych gorących, niedopalonych gazów pożarowych spowodowany nagłym dostarczeniem świeżego powietrza (tlenu) do szczelnie zamkniętego, tlącego się pożaru.",
    photoId: "fire_flashover_training",
    basicInfo: [
      "W szczelnym budynku (np. z nowoczesnymi oknami PVC) pożar może zużyć większość tlenu i wejść w fazę dławienia (ventilation-limited / smoldering). Płomienie niemal gasną, ale wnętrze wciąż wypełnione jest niezwykle gorącymi gazami pożarowymi (m.in. CO), które „czekają” wyłącznie na tlen.",
      "Kiedy nieprzygotowany strażak lub mieszkaniec otworzy drzwi albo wybije okno, do środka gwałtownie zasysane jest świeże powietrze. W ułamku sekundy miesza się ono z gazami, co kończy się potężną falą ognia i ciśnienia wyrzuconą z powrotem przez otwór - często wyrywającą drzwi i odrzucającą ratowników.",
      "Główna różnica między flashover a backdraftem: flashover wynika ze skrajnego wzrostu temperatury i promieniowania (przy dostępnym tlenie), a backdraft jest wyzwalany przez nagły dopływ tlenu do przegrzanego, pozbawionego powietrza pomieszczenia."
    ],
    purpose:
      "Zapewnienie umiejętności rozpoznania oznak potencjalnego backdraftu jeszcze na zewnątrz budynku oraz bezpiecznego postępowania przed otwarciem drzwi.",
    whenToUse: [
      "Przed siłowym otwarciem drzwi (Forcible Entry) lub wybiciem okien w zadymionym, zamkniętym obiekcie.",
      "Podczas Size-Up, gdy zauważasz gęsty dym bez widocznych płomieni.",
      "W trakcie koordynacji wentylacji pionowej z działaniami wewnątrz."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Pomiar nagrzania zamkniętych drzwi i ścian" },
      { name: "Naładowana linia gaśnicza (Charged Attack Line)", note: "Obowiązkowa ochrona przed każdym otwarciem" },
      { name: "Narzędzia wyważeniowe (Irons: Halligan + Axe)", note: "Kontrolowane uchylenie z osłoną drzwi" }
    ],
    flowchart: {
      title: "Rozpoznanie ryzyka backdraftu przed otwarciem drzwi",
      nodes: [
        { id: "n1", type: "start", label: "Zamknięty, zadymiony budynek / pomieszczenie", detail: "Wykonaj obserwację okien, szpar i temperatury." },
        { id: "n2", type: "decision", label: "Czy występują objawy backdraftu (pulsujący dym, okopcone gorące szyby, brak płomienia)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "STÓJ! Nie wybijaj okien i nie otwieraj drzwi na oścież!", detail: "Usuń zespół z osi otworu (fatal funnel)." },
        { id: "n4", type: "process", label: "Utrzymuj kontrolę drzwi i przygotuj linię gaśniczą", detail: "Zastosuj zasadę Door Control." },
        { id: "n5", type: "process", label: "Koordynowana wentylacja (np. pionowa u góry) / schłodzenie przez szparę", detail: "Dopiero po gotowości wszystkich sił i decyzji IC." },
        { id: "n6", type: "end", label: "Bezpieczne odpuszczenie ciśnienia lub natarcie", detail: "Eliminacja nagłego wybuchu." }
      ]
    },
    steps: [
      {
        title: "Szukaj klasycznych objawów backdraftu",
        desc: "Zwróć uwagę na: 1. Brak widocznych płomieni mimo dużego dymu, 2. Gęsty, żółto-brązowy lub szary dym pulsujący ze szpar („budynek oddycha”), 3. Ciemne, mocno okopcone i bardzo gorące szyby (czasem drgające), 4. Świst powietrza zasysanego do środka przez małe szczeliny, 5. Nagle cichą atmosferę bez trzasku ognia."
      },
      {
        title: "Nie stój na wprost drzwi (Fatal Funnel)",
        desc: "Jeśli podejrzewasz backdraft, nikt nie stoi naprzeciwko otworu - załoga ustawia się z boku, za ścianą lub osłoną skrzydła drzwi."
      },
      {
        title: "Zastosuj kontrolę drzwi (Door Control)",
        desc: "Trzymaj drzwi zamknięte, dopóki woda nie będzie w wężu i dopóki dowódca nie zaplanuje bezpiecznego sposobu wentylacji lub natarcia."
      },
      {
        title: "Powiadom wszystkie załogi na radiu",
        desc: "Każdy musi wiedzieć o podejrzeniu backdraftu, żeby nikt po przeciwnej stronie budynku nie wybił okna na własną rękę!"
      }
    ],
    table: {
      caption: "Porównanie Flashover vs Backdraft",
      headers: ["Cecha", "Flashover (Rozgorzenie)", "Backdraft (Wybuchowy ciąg wsteczny)"],
      rows: [
        ["Główny czynnik wyzwalający", "Wysoka temperatura i promieniowanie cieplne", "Nagły dopływ świeżego powietrza (tlenu)"],
        ["Dostępność tlenu przed zjawiskiem", "Wystarczająca (pożar pali się płomieniem)", "Niska (pożar zdławiony, tlący się)"],
        ["Główne sygnały ostrzegawcze", "Rollover w dymie, gwałtowny skok ciepła, obniżenie dymu", "Pulsujący brązowy/żółty dym, czarne gorące szyby, brak płomienia"],
        ["Charakter zjawiska", "Błyskawiczne zapalenie całej przestrzeni", "Wybuchowy wyrzut kuli ognia i fali ciśnienia z otworu"]
      ]
    },
    safety: {
      level: "danger",
      title: "Zakaz bezmyślnego wybijania okien!",
      items: [
        "Rozbicie szyby w budynku podejrzanym o backdraft bez zgody IC i gotowej linii gaśniczej może w jednej sekundzie zabić załogę stojącą przy drzwiach frontowych.",
        "Jeżeli musisz wejść przez drzwi, stosuj kontrolowane uchylanie i trzymaj się z boku w bezpiecznej osłonie ściany."
      ]
    },
    rpExample: {
      title: "Ostrzeżenie przed backdraftem przy sklepie z roletami",
      dispatch: "Engine 18, Truck 18 - smoke coming from locked liquor store, Strawberry.",
      radio: [
        "Engine 18: \"All units, hold ventilation! Heavy pulsing yellowish-brown smoke from front door seams, stained hot glass, no flame visible. High backdraft potential.\""
      ],
      narrative: [
        "Młody strażak sięga po Halligana, żeby wybić boczną witrynę i „wypuścić dym”.",
        "Kapitan zatrzymuje go stanowczym poleceniem, ustawia załogę z boku za narożnikiem muru i najpierw rozciąga linię gaśniczą oraz konsultuje z Truck 18 możliwość kontrolowanego otwarcia od góry."
      ],
      rpNote: "Jasny komunikat „hold ventilation - high backdraft potential” idealnie oddaje dyscyplinę nowoczesnej amerykańskiej straży pożarnej."
    },
    commonMistakes: [
      "Wyważanie drzwi i otwieranie ich na oścież stojąc dokładnie na środku progu.",
      "Niekontrolowane wybijanie okien przed podaniem wody lub bez zgody IC.",
      "Mylenie backdraftu ze zwykłym wybuchem gazu lub z flashoverem."
    ],
    relatedIds: ["cat02-flashover", "cat02-zagrozenia-dymem", "cat02-czym-jest-pozar"],
    sourceIds: ["nfpa_1001", "usfa", "niosh_fire"]
  },
  {
    id: "cat02-zagrozenia-konstrukcyjne",
    categoryId: "cat-02",
    code: "2.11",
    title: "Zagrożenia konstrukcyjne (Building Construction Types I-V)",
    shortTitle: "Zagrożenia konstrukcyjne",
    badge: "Budownictwo USA • NFPA 1001",
    standardType: "real",
    tags: ["konstrukcja", "Type I", "Type II", "Type III", "Type IV", "Type V", "lightweight truss", "collapse zone", "zawalenie"],
    summary:
      "W USA budynki dzieli się na 5 typów konstrukcji (Types I-V): od odpornych żelbetowych wieżowców po lekkie drewniane domy szkieletowe (Type V). W połączeniu z lekkimi kratownicami (lightweight trusses) rodzaj budynku decyduje o ryzyku zawalenia.",
    photoId: "residential_house_fire",
    basicInfo: [
      "Amerykańska architektura - szczególnie w Kalifornii / San Andreas - różni się od europejskiej murowanej zabudowy. Ogromna część domów jednorodzinnych i apartamentowców to lekkie konstrukcje drewniane (Type V Wood-Frame), które w pożarze ulegają szybkiemu osłabieniu.",
      "Znajomość 5 klas konstrukcyjnych pozwala przewidzieć zachowanie obiektu: jak szybko rozprzestrzeni się ogień w ukrytych przestrzeniach (stropy, strychy) oraz kiedy trzeba opuścić środek i wyznaczyć strefę zawalenia (Collapse Zone - tradycyjnie ok. 1,5 × wysokość zagrożonej ściany).",
      "Wyjątkowym zagrożeniem współczesnych dachów i stropów są lekkie wiązary kratowe (Lightweight Truss Construction) łączone metalowymi płytkami kolczastymi (gusset plates) - mogą runąć niemal bez ostrzeżenia już po kilkunastu minutach intensywnego pożaru."
    ],
    purpose:
      "Rozpoznawanie głównych typów konstrukcji w USA oraz objawów zagrożenia zawaleniem budynku podczas działań gaśniczych.",
    whenToUse: [
      "Podczas każdego Size-Up pożaru budynku.",
      "Przy podejmowaniu decyzji: taktyka ofensywna (wewnątrz) czy defensywna (z zewnątrz).",
      "Gdy strażacy pracują na dachu (wentylacja pionowa) lub w pobliżu osłabionych ścian."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Wykrywanie gorących stref w stropach i poddaszu" },
      { name: "Taśma ostrzegawcza / pachołki", note: "Wyznaczanie strefy zawalenia (Collapse Zone)" },
      { name: "Narzędzia do otwierania ścian i sufitów", note: "Ocena, czy ogień zajął elementy nośne" }
    ],
    flowchart: {
      title: "Ocena stabilności konstrukcji podczas pożaru",
      nodes: [
        { id: "n1", type: "start", label: "Określ typ budynku (Type I-V) i wiek/materiał", detail: "Zwróć uwagę na dach płaski, kratownice i szyldy." },
        { id: "n2", type: "decision", label: "Czy to lekka konstrukcja (Type V / truss) lub widoczne uszkodzenia?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "warning", label: "Krótki czas bezpiecznej pracy! Ciągła obserwacja dachu i ścian", detail: "Szukaj pęknięć, ugięć, trzasków i dymu z podbitki." },
        { id: "n4", type: "process", label: "Sprawdzaj puste przestrzenie i obciążenia na dachu (klimatyzatory)", detail: "Ciężkie urządzenia przyspieszają zapadanie dachu." },
        { id: "n5", type: "decision", label: "Czy zauważono oznaki zawalenia (ugięcie, pękanie muru, jęk stali)?", yesTo: "n6", noTo: "n7" },
        { id: "n6", type: "warning", label: "NATYCHMIASTOWA EWAKUACJA - Collapse Zone (min. 1,5× wysokość ściany)!", detail: "Przejście do taktyki defensywnej." },
        { id: "n7", type: "end", label: "Kontynuuj z zachowaniem stałego nadzoru bezpieczeństwa", detail: "Monitoruj upływ czasu i zmiany w ogniu." }
      ]
    },
    steps: [
      {
        title: "Rozpoznaj typ budynku podczas Size-Up",
        desc: "Zwróć uwagę na materiał ścian i dachu (żelbet, stal, cegła, ciężkie drewno, lekki szkielet). W wielu stanach USA obiekty z lekkimi kratownicami mają nawet specjalne tabliczki ostrzegawcze dla straży (Truss Placards)."
      },
      {
        title: "Wypatruj oznak zbliżającego się zawalenia",
        desc: "Alarmujące sygnały to: ugięty lub „miękki” pod nogami dach (spongy roof), nowe pęknięcia w murze, wybrzuszenie ścian zewnętrznych, wypadające cegły, dźwięki pękania i skrzypienia, woda wypływająca nie z okien, lecz ze szpar ścian oraz ciężkie jednostki HVAC na płonącym dachu."
      },
      {
        title: "Wyznacz strefę zawalenia (Collapse Zone)",
        desc: "Jeżeli ściana lub dach grożą upadkiem, odsuń ludzi i pojazdy na odległość co najmniej półtorej wysokości tej ściany (1.5 × wall height)."
      },
      {
        title: "Zwróć uwagę na czas trwania pożaru",
        desc: "Im dłużej konstrukcja nagrzewa się bez opanowania ognia, tym mniejsza szansa bezpiecznego wejścia. Nie wchodź do płonącego pustostanu."
      }
    ],
    table: {
      caption: "Pięć typów konstrukcji budowlanych w USA (klasyfikacja NFPA)",
      headers: ["Typ (USA)", "Materiał główny", "Odporność ogniowa / charakterystyka", "Główne zagrożenia dla straży"],
      rows: [
        ["Type I (Fire-Resistive)", "Żelbet i zabezpieczona stal", "Najwyższa - duże biurowce, wieżowce, parkingi", "Wysokie obciążenie ogniowe wnętrza, trudna logistyka/dym"],
        ["Type II (Noncombustible)", "Niezabezpieczona stal, blacha, beton", "Średnia - magazyny, sklepy wielkopowierzchniowe", "Szybkie odkształcenie i zawalenie dachu stalowego w żarze"],
        ["Type III (Ordinary)", "Ściany zewnętrzne murowane + wnętrze/dach drewniane", "Zmieszana - starsze kamienice, sklepy Main Street", "Ukryty ogień w stropach, upadek ciężkiej ceglanej fasady"],
        ["Type IV (Heavy Timber)", "Grube belki drewniane (Heavy Timber)", "Dobra przy dużym przekroju - stare fabryki, stodoły", "Ogromna ilość paliwa, trudne dogaszanie w stykach belek"],
        ["Type V (Wood-Frame)", "Lekki szkielet drewniany (Wood-Frame)", "Najniższa - większość domów w USA / San Andreas", "Bardzo szybki pożar, lekkie kratownice, błyskawiczne zawalenie"]
      ]
    },
    safety: {
      level: "danger",
      title: "Dach z lekkich kratownic (Lightweight Truss) może runąć bez ostrzeżenia",
      items: [
        "W raportach NIOSH zawalenia lekkich dachów i podłóg po pożarach piwnic lub strychów należą do najgroźniejszych pułapek dla strażaków.",
        "Nigdy nie wyznaczaj wozu bojowego ani strefy odpoczynku dokładnie przed wysoką murowaną ścianą szczytową w trakcie defensywnego pożaru."
      ]
    },
    rpExample: {
      title: "Wyznaczenie Collapse Zone przy pożarze sklepu Type III",
      dispatch: "Engine 18, Truck 18, Battalion 18 - working commercial fire, Davis.",
      radio: [
        "Battalion 18: \"All units, evacuate the structure immediately. Emergency tones. Establishing collapse zone one-and-a-half times building height on Alpha and Bravo sides.\""
      ],
      narrative: [
        "Podczas pożaru starszego budynku z ceglaną elewacją i drewnianym dachem (Type III) dowódca zauważa wygięcie ściany nad szyldem i odpadającą zaprawę.",
        "Natychmiast ogłasza ewakuację wnętrza i odsuwa załogi za wyznaczoną strefę bezpieczną - po kilku minutach dach zapada się do środka bez żadnych ofiar."
      ],
      rpNote: "Nawet krótkie nazwanie typu budynku (np. „Type V single-family” albo „Type II warehouse”) dodaje ogromnego realizmu w meldunkach Size-Up."
    },
    commonMistakes: [
      "Zakładanie, że wszystkie domy w San Andreas są murowane jak w Europie i wytrzymają godziny ognia.",
      "Parkowanie wozów i stanie bezpośrednio przy ścianie budynku w trakcie pożaru defensywnego.",
      "Wchodzenie na płonący dach z ciężkimi klimatyzatorami bez sprawdzenia typu konstrukcji i wsparcia."
    ],
    relatedIds: ["cat02-rozprzestrzenianie-ognia", "cat02-przewodzenie-ciepla", "cat02-organizacja-dzialan-gasniczych"],
    sourceIds: ["nfpa_1001", "niosh_fire", "usfa"]
  },
  {
    id: "cat02-podstawowe-srodki-gasnicze",
    categoryId: "cat-02",
    code: "2.12",
    title: "Podstawowe środki gaśnicze (Extinguishing Agents)",
    shortTitle: "Środki gaśnicze",
    badge: "Taktyka gaśnicza • Standard Realny",
    standardType: "real",
    tags: ["środki gaśnicze", "woda", "piana", "CO2", "proszek", "Wet Chemical", "Class A foam", "Class B foam"],
    summary:
      "Każdy środek gaśniczy oddziałuje na inny bok czworościanu spalania: woda chłodzi, piana izoluje i chłodzi paliwa, CO₂ wypiera tlen bez pozostawiania osadu, proszek przerywa reakcję łańcuchową, a Wet Chemical zmydla gorące tłuszcze.",
    photoId: "fire_nozzle",
    basicInfo: [
      "Woda pozostaje najważniejszym, najtańszym i najbardziej uniwersalnym środkiem gaśniczym na świecie - posiada ogromną zdolność pochłaniania ciepła przy zamianie w parę wodną. Nie nadaje się jednak do urządzeń pod napięciem, metali palnych (Class D), gorących tłuszczów (Class K) ani bezpośredniego zwartego natarcia na niektóre ciecze palne lżejsze od wody.",
      "Piana gaśnicza (Foam) powstaje przez zmieszanie wody, koncentratu i powietrza. W USA wyraźnie rozróżnia się pianę Class A (do drewna, lasów, śmieci - zwiększa zwilżanie i wnika w paliwo) oraz pianę Class B (do cieczy palnych, np. benzyny - tworzy szczelny koc odcinający pary paliwa od tlenu).",
      "Środki specjalne - dwutlenek węgla (CO₂), proszki gaśnicze (ABC/BC), suche proszki do metali (Class D) oraz środki mokre chemiczne (Wet Chemical / Class K) - stosuje się tam, gdzie woda byłaby nieskuteczna lub niebezpieczna."
    ],
    purpose:
      "Świadomy dobór właściwego środka gaśniczego do klasy pożaru i specyfiki miejsca zdarzenia.",
    whenToUse: [
      "Przy pożarach budynków i lasów (woda, piana Class A).",
      "Przy wyciekach i pożarach paliw płynnych (piana Class B, proszek).",
      "Przy urządzeniach elektrycznych i serwerowniach (CO₂, czyste gazy) oraz w kuchniach (Class K)."
    ],
    equipment: [
      { name: "Woda z sieci / zbiornika pojazdu", note: "Podstawa gaszenia Class A i chłodzenia Exposures" },
      { name: "Koncentrat i wytwornica piany (Class A / B)", note: "Paliwa stałe lub ciecze palne" },
      { name: "Gaśnice CO₂, proszkowe, Class K/D", note: "Pożary specjalistyczne i początkowe" }
    ],
    flowchart: {
      title: "Dobór środka gaśniczego do sytuacji",
      nodes: [
        { id: "n1", type: "start", label: "Zidentyfikowano pożar", detail: "Oceń rodzaj paliwa i otoczenie." },
        { id: "n2", type: "decision", label: "Czy to zwykłe paliwo stałe (Class A) bez prądu?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Woda (ew. z domieszką piany Class A)", detail: "Skuteczne chłodzenie i głębokie wnikanie." },
        { id: "n4", type: "decision", label: "Czy to ciecz palna (Class B)?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "process", label: "Piana Class B lub proszek / CO₂", detail: "Utwórz koc izolujący bez rozchlapywania paliwa." },
        { id: "n6", type: "end", label: "Class C: CO₂/proszek • Class K: Wet Chemical • Class D: proszek D", detail: "Unikaj zwykłej wody!" }
      ]
    },
    steps: [
      {
        title: "Oceń ryzyko wtórnych szkód i reakcji",
        desc: "Woda może zniszczyć drogi sprzęt elektroniczny albo rozlać benzynę. Zastanów się przez sekundę, czy nie lepszy będzie środek czysty lub piana."
      },
      {
        title: "Dobierz stężenie i rodzaj piany",
        desc: "Piana Class A służy do gaszenia lasów, opon i budynków. Do rozlanej benzyny potrzebna jest piana Class B podawana łagodnie (bankowanie od ściany lub mgłowo), aby nie rozerwać warstwy izolującej."
      },
      {
        title: "Uwzględnij bezpieczeństwo w zamkniętych pomieszczeniach",
        desc: "CO₂ wypiera tlen, a proszek gaśniczy błyskawicznie ogranicza widoczność i drażni drogi oddechowe - po użyciu wywietrz pomieszczenie."
      },
      {
        title: "Po użyciu środka tłumiącego kontroluj temperaturę",
        desc: "Sprawdź, czy paliwo nie pozostaje na tyle gorące, by ponownie się zapalić po rozproszeniu gazu lub przerwaniu warstwy piany."
      }
    ],
    table: {
      caption: "Zestawienie podstawowych środków gaśniczych",
      headers: ["Środek gaśniczy", "Mechanizm działania", "Najlepsze klasy (USA)", "Ograniczenia"],
      rows: [
        ["Woda", "Chłodzenie (Cooling)", "Class A (i chłodzenie otoczenia)", "Nie na Class C, D, K i nie bezpośrednio na paliwa lekkie"],
        ["Piana Class A", "Chłodzenie + lepsze zwilżanie", "Class A (budynki, lasy, bele, śmieci)", "Nie na Class B w dużych rozlewiskach i nie na prąd"],
        ["Piana Class B", "Odcięcie tlenu/par + chłodzenie", "Class B (benzyna, olej, paliwa)", "Nie przewodzić przy prądzie; uwaga na rozbicie koca wodą"],
        ["CO₂", "Wypieranie tlenu + lekkie chłodzenie", "Class B, C (małe pożary, elektronika)", "Wypiera tlen w małych pokojach; ryzyko ponownego zapłonu"],
        ["Proszek ABC / BC", "Przerwanie reakcji łańcuchowej", "A, B, C (ABC) lub B, C (BC)", "Brudzi i niszczy elektronikę, ogranicza widoczność"],
        ["Wet Chemical", "Zmydlanie i chłodzenie", "Class K (oleje/tłuszcze kuchenne)", "Zastosowanie wyłącznie specjalistyczne w kuchni"]
      ]
    },
    safety: {
      level: "warning",
      title: "Piana gaśnicza i środowisko",
      items: [
        "Współczesne departamenty w USA odchodzą od pian fluorowych (PFAS) na rzecz bezpieczniejszych koncentratów bezfluorowych - staraj się unikać niepotrzebnego spuszczania piany do studzienek deszczowych.",
        "Nie podawaj zwykłego strumienia wody bezpośrednio na koc pianowy Class B - zniszczysz warstwę ochronną i pożar wróci."
      ]
    },
    rpExample: {
      title: "Rozlana benzyna przy stacji paliw",
      dispatch: "Engine 18 - fuel spill with small fire near pump two, Grove Street gas station.",
      radio: [
        "Engine 18: \"Engine 18 on scene, emergency shutoff activated, applying Class B foam blanket over fuel spill. Requesting HazMat awareness cleanup.\""
      ],
      narrative: [
        "Zamiast zmywać płonącą benzynę mocnym strumieniem wody wprost do kanału ściekowego, załoga zakłada nakładkę pianową i delikatnie pokrywa rozlewisko warstwą piany Class B.",
        "Pary paliwa zostają szczelnie odcięte od tlenu, a strażacy zabezpieczają teren przed ponownym zapłonem."
      ],
      rpNote: "Świadomy wybór między wodą a pianą Class B jest jednym z najważniejszych detali wyróżniających dobre RP strażackie."
    },
    commonMistakes: [
      "Używanie wody do „rozpędzenia” płonącej benzyny.",
      "Mylenie piany Class A (do lasu/drewna) z pianą Class B (do paliw).",
      "Rozbijanie położonego koca pianowego silnym zwartym prądem wody.",
      "Użycie CO₂ w małym niewentylowanym pomieszczeniu bez kontroli bezpieczeństwa."
    ],
    relatedIds: ["cat02-klasy-pozarow", "cat02-rodzaje-gasnic", "cat02-trojkat-czworoscian-spalania"],
    sourceIds: ["nfpa_1001", "usfa", "dot_erg"]
  },
  {
    id: "cat02-rodzaje-gasnic",
    categoryId: "cat-02",
    code: "2.13",
    title: "Rodzaje gaśnic i zasada PASS (Portable Fire Extinguishers)",
    shortTitle: "Rodzaje gaśnic (PASS)",
    badge: "Sprzęt podręczny • NFPA 10",
    standardType: "real",
    tags: ["gaśnice", "PASS", "extinguisher", "ABC", "CO2", "Class K", "Class D", "NFPA 10"],
    summary:
      "Gaśnice przenośne służą wyłącznie do małych pożarów w fazie początkowej (Incipient). W USA obsługuje się je według prostej procedury PASS (Pull, Aim, Squeeze, Sweep), mając zawsze za plecami czystą drogę odwrotu.",
    photoId: "fire_extinguisher",
    basicInfo: [
      "W amerykańskich budynkach, szkołach i na wozach strażackich najczęściej spotyka się gaśnice proszkowe wielozadaniowe (ABC Dry Chemical), gaśnice wodne pod ciśnieniem (Pressurized Water - Class A), gaśnice CO₂ (Class B/C), gaśnice kuchenne Wet Chemical (Class K) oraz specjalistyczne gaśnice proszkowe do metali (Class D).",
      "Pamiętaj, że gaśnica przenośna działa zaledwie przez kilkanaście do kilkudziesięciu sekund! Jest to narzędzie pierwszego reagowania dla małego, rozwijającego się ogniska (np. kosz na śmieci, mały pożar silnika lub patelni), a nie zamiennik linii gaśniczej.",
      "Standardowa amerykańska technika użycia gaśnicy to akronim PASS: Pull (wyciągnij zawleczkę), Aim (wyceluj w podstawę ognia), Squeeze (ściśnij dźwignię), Sweep (omiataj na boki wzdłuż podstawy płomieni)."
    ],
    purpose:
      "Zapewnienie szybkiego doboru właściwej gaśnicy i poprawnego, bezpiecznego jej użycia w fazie początkowej pożaru.",
    whenToUse: [
      "Przy małym, ograniczonym pożarze w fazie Incipient (np. śmietnik, patelnia, komora silnika).",
      "Gdy masz pewną drogę ucieczki za plecami i nie ma ryzyka zadymienia całego pokoju.",
      "Jako szybka pierwsza reakcja przed rozwinięciem linii z wozu (np. na patrolu)."
    ],
    equipment: [
      { name: "Gaśnica proszkowa ABC", note: "Najpopularniejsza na wozach i w budynkach (np. 10 lb / 20 lb)" },
      { name: "Gaśnica CO₂ (z szerokim lejkiem)", note: "Urządzenia elektryczne i małe rozlewiska - uwaga na odmrożenia lejka!" },
      { name: "Gaśnica wodna / Class K / Class D", note: "Zależnie od profilu obiektu lub wozu" }
    ],
    flowchart: {
      title: "Bezpieczne użycie gaśnicy (zasada PASS)",
      nodes: [
        { id: "n1", type: "start", label: "Zauważony mały pożar", detail: "Sprawdź klasę paliwa i czy dym nie odcina wyjścia." },
        { id: "n2", type: "decision", label: "Czy pożar jest mały i masz drogę odwrotu za plecami?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Dobierz odpowiednią gaśnicę (A, B, C, D lub K)", detail: "P - Pull (wyciągnij zawleczkę)." },
        { id: "n4", type: "warning", label: "Ewakuuj i przejdź do linii gaśniczej!", detail: "Nie walcz z dużym pożarem małą gaśnicą." },
        { id: "n5", type: "process", label: "A - Aim (podstawa ognia) • S - Squeeze (ściśnij) • S - Sweep (omiataj)", detail: "Utrzymuj bezpieczny dystans i kieruj z wiatrem." },
        { id: "n6", type: "end", label: "Ogień ugaszony? Cofaj się przodem do miejsca pożaru", detail: "Nie odwracaj się plecami i sprawdź ponowny zapłon." }
      ]
    },
    steps: [
      {
        title: "Oceń sytuację zanim sięgniesz po gaśnicę",
        desc: "Upewnij się, że ogień nie jest większy niż typowy kosz/szafka, wiesz jaka to klasa pożaru (USA) i masz za plecami otwarte wyjście."
      },
      {
        title: "P - Pull (Wyciągnij zawleczkę)",
        desc: "Przekręć i wyciągnij zabezpieczenie z rączki gaśnicy."
      },
      {
        title: "A - Aim (Wyceluj nisko)",
        desc: "Skieruj dyszę u podstawy płomieni (na samo paliwo), nie w czubki ognia ani w dym."
      },
      {
        title: "S - Squeeze (Ściśnij) oraz S - Sweep (Omiataj)",
        desc: "Ściśnij dźwignię płynnie i wykonuj spokojne ruchy w lewo i prawo u podstawy pożaru. Zbliżaj się ostrożnie dopiero wtedy, gdy płomień wyraźnie ustępuje."
      },
      {
        title: "Wycofaj się twarzą do pogorzeliska",
        desc: "Nawet po zgaszeniu ognia nie odwracaj się plecami - pożar może się ponownie zapalić. Sprawdź stan zużycia i odłóż gaśnicę do ponownego nabicia."
      }
    ],
    table: {
      caption: "Najczęstsze typy gaśnic w USA (NFPA 10)",
      headers: ["Typ gaśnicy", "Klasy (USA)", "Cechy charakterystyczne", "Uwaga bezpieczeństwa"],
      rows: [
        ["Pressurized Water (APW)", "Class A", "Srebrny stalowy zbiornik, zwykła woda", "Nie używaj na prąd, paliwa ani olej!"],
        ["Dry Chemical ABC", "Class A, B, C", "Najczęstsza czerwona gaśnica z manometrem", "Proszek bardzo silnie zapyla i niszczy elektronikę"],
        ["CO₂", "Class B, C", "Brak manometru, duży czarny lejek (horn)", "Lejek robi się lodowaty - nie trzymaj za niego!"],
        ["Wet Chemical", "Class K (i pomocniczo A)", "Srebrny zbiornik z mgłową lancą (gastronomia)", "Przeznaczona do gorących olejów w kuchni"],
        ["Dry Powder (Class D)", "Class D", "Żółty zbiornik (np. sód/magnez)", "Tylko do konkretnych metali palnych"]
      ]
    },
    safety: {
      level: "warning",
      title: "Kiedy odpuścić gaśnicę?",
      items: [
        "Jeśli po opróżnieniu jednej gaśnicy pożar nie maleje, natychmiast się wycofaj i sięgnij po linię wodną lub zamknij drzwi.",
        "Na gaśnicy CO₂ zawsze chwytaj wyłącznie za izolowany uchwyt - kontakt gołej skóry z zamarzniętym lejkiem powoduje odmrożenia."
      ]
    },
    rpExample: {
      title: "Gaszenie małego pożaru kosza za garażem",
      dispatch: "Engine 18 - small rubbish fire next to commercial alley, Vespucci.",
      narrative: [
        "Pali się pojedynczy plastikowy kontener z dala od ścian budynku.",
        "Strażak z Engine 18 bierze gaśnicę wodną/ABC lub szybką linię, staje z wiatrem i za pomocą metody PASS tłumi płomień u podstawy, a potem kontroluje pogorzelisko pod kątem żaru."
      ],
      rpNote: "Nawet przy małej akcji warto pokazać świadome ustawienie się z wiatrem i sprawdzenie, czy pożar nie może ponownie się rozpalić."
    },
    commonMistakes: [
      "Celowanie gaśnicą w górną część płomieni zamiast w podstawę paliwa.",
      "Chwytanie za plastikowy lub metalowy lejek gaśnicy CO₂ podczas wypływu.",
      "Próba gaszenia płonącego pokoju jedną małą gaśnicą bez odwrotu.",
      "Odwracanie się plecami do świeżo ugaszonego ognia i odstawianie pustej gaśnicy na wóz."
    ],
    relatedIds: ["cat02-klasy-pozarow", "cat02-podstawowe-srodki-gasnicze"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-hydranty",
    categoryId: "cat-02",
    code: "2.14",
    title: "Hydranty pożarnicze (Fire Hydrants - oznaczenia USA)",
    shortTitle: "Hydranty (USA)",
    badge: "Zaopatrzenie wodne • NFPA 291",
    standardType: "real",
    tags: ["hydrant", "wet barrel", "dry barrel", "NFPA 291", "GPM", "kolory hydrantów", "Steamer", "woda"],
    summary:
      "W USA stosuje się dwa główne typy hydrantów nadziemnych: mokre (Wet Barrel - typowe dla ciepłej Kalifornii/San Andreas) i suche (Dry Barrel - rejony mroźne). Według zalecanego systemu NFPA 291 kolor czapy i zaślepek informuje o wydajności wody (GPM).",
    photoId: "fire_hydrant",
    basicInfo: [
      "Hydranty w Ameryce różnią się wizualnie od polskich hydrantów podziemnych - niemal wszędzie w miastach są to charakterystyczne, solidne słupki nadziemne z dużym wylotem frontowym (Steamer Connection, zwykle 4,5″) oraz dwoma bocznymi wylotami 2,5″.",
      "W południowej Kalifornii i na nizinach San Andreas dominują hydranty mokre (Wet Barrel), w których woda stoi pod ciśnieniem aż do samego wylotu zaworu - ponieważ nie ma tam silnych mrozów. W rejonach górskich lub północnych stanach USA stosuje się hydranty suche (Dry Barrel), gdzie główny zawór jest głęboko pod ziemią, a korpus odwadnia się po zamknięciu.",
      "Amerykański system zalecany przez NFPA 291 wykorzystuje kolory czapy (Bonnet) i zaślepek (Caps), aby załoga już z okna wozu oceniła realną wydajność wodną hydrantu w galonach na minutę (GPM; 1 GPM ≈ 3,785 l/min). Warto pamiętać, że w realnych miastach korpus bywa żółty, srebrny lub czerwony zależnie od gminy."
    ],
    purpose:
      "Umiejętność szybkiego rozpoznania typu hydrantu, oszacowania jego wydajności według kolorystyki USA (NFPA 291) oraz poprawnego otwarcia i zamknięcia bez uszkodzenia sieci.",
    whenToUse: [
      "Podczas dojazdu do każdego pożaru strukturalnego lub większego pożaru pojazdu.",
      "Gdy Engineer planuje podłączenie linii zasilającej (Supply Line / LDH).",
      "Podczas przeglądów i mapowania hydrantów w rejonie First-Due Station 18."
    ],
    equipment: [
      { name: "Klucz hydrantowy (Hydrant Wrench)", note: "Otwieranie zaworu i odkręcanie zaślepek" },
      { name: "Wąż zasilający (LDH 4″/5″ lub 2,5″-3″)", note: "Podłączenie do portu Steamer lub bocznego" },
      { name: "Zawór kulowy / rozdzielacz (Gate Valve)", note: "Zależnie od potrzeby podłączenia drugiej linii" }
    ],
    flowchart: {
      title: "Prawidłowe podłączenie do hydrantu",
      nodes: [
        { id: "n1", type: "start", label: "Zlokalizuj najbliższy sprawny hydrant", detail: "Zwróć uwagę na kolor czapy/zaślepek (GPM)." },
        { id: "n2", type: "decision", label: "Czy wóz potrzebuje pełnej wydajności (duży pożar)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Podepnij LDH (4″/5″) pod główny wylot Steamer", detail: "Zawsze ustaw wąż bez ostrych załamań." },
        { id: "n4", type: "process", label: "Podepnij linię 2,5″/3″ do portu bocznego", detail: "Wystarcza do małych akcji lub zasilenia wstępnego." },
        { id: "n5", type: "process", label: "Powoli otwórz hydrant DO PEŁNA (Flush przed podpięciem w razie osadu)", detail: "Chroni pompę przed brudem i uderzeniem hydraulicznym." },
        { id: "n6", type: "end", label: "Zgłoś gotowość wody do operatora pompy", detail: "Stałe ciśnienie po stronie ssawnej/zasilającej." }
      ]
    },
    steps: [
      {
        title: "Odczytaj klasę hydrantu (NFPA 291)",
        desc: "Zwróć uwagę na kolor czapy (Bonnet) i zaślepek (Caps) - dzięki temu od razu wiesz, czy jeden hydrant wystarczy na cały pożar, czy trzeba rozwinąć drugi."
      },
      {
        title: "Obejdź i przepłucz hydrant (Flush) jeśli jest ryzyko osadu",
        desc: "Przed trwałym podpięciem zdejmij zaślepkę, sprawdź gwint i krótko spuść rdzawą wodę (jeśli sytuacja pozwala), aby nie zapchać pompy ani prądownic."
      },
      {
        title: "Otwieraj i zamykaj zawsze POWOLI",
        desc: "Gwałtowne zamknięcie zaworu wywołuje uderzenie hydrauliczne (Water Hammer), które potrafi rozerwać rurę wodociągową albo wąż! Hydrant otwiera się do końca, szczególnie w typie Dry Barrel."
      },
      {
        title: "Zwróć uwagę na dostępność",
        desc: "W USA obowiązuje zakaz parkowania w pobliżu hydrantów (często 15 stóp ≈ 4,5 m). Na akcji nie parkuj wozu w sposób blokujący dostęp innej jednostce do Steamer Connection."
      }
    ],
    table: {
      caption: "Kodowanie kolorystyczne wydajności hydrantów w USA (NFPA 291 - Bonnet / Caps)",
      headers: ["Klasa / Kolor czapy (Bonnet)", "Wydajność (GPM)", "Ok. wydajność (l/min)", "Zastosowanie taktyczne"],
      rows: [
        ["Klasa AA - Jasnoniebieski (Light Blue)", "1500+ GPM", "5680+ l/min", "Bardzo wysoka - duże pożary komercyjne i przemysłowe"],
        ["Klasa A - Zielony (Green)", "1000-1499 GPM", "3785-5675 l/min", "Wysoka - większość zabudowy miejskiej i mieszkalnej"],
        ["Klasa B - Pomarańczowy (Orange)", "500-999 GPM", "1890-3780 l/min", "Średnia - wystarcza do mniejszych pożarów, czasem potrzeba 2. hydrantu"],
        ["Klasa C - Czerwony (Red)", "Poniżej 500 GPM", "< 1890 l/min", "Niska - ograniczona sieć; rozważ wsparcie cysterną lub 2. źródło!"]
      ]
    },
    safety: {
      level: "warning",
      title: "Unikaj uderzenia hydraulicznego (Water Hammer)",
      items: [
        "Gwałtowne otwarcie lub zamknięcie hydrantu albo zaworu na dużym wężu LDH wywołuje skok ciśnienia zdolny uszkodzić pompę i rurociąg miejski.",
        "Nie stawaj bezpośrednio przed zdejmowaną zaślepką hydrantu (Caps) - jeśli zawór przepuszcza, ciśnienie może ją wyrzucić z ogromną siłą."
      ]
    },
    rpExample: {
      title: "Rozpoznanie słabego hydrantu (Red Cap) na obrzeżach",
      dispatch: "Engine 18 - large barn fire, Grapeseed.",
      radio: [
        "Engine 18 (Engineer): \"Command, hooked to the hydrant on Main - red bonnet, under 500 GPM. Recommend requesting a Water Tender early.\""
      ],
      narrative: [
        "Kierowca podłącza linię do hydrantu przy wiejskiej drodze, widzi czerwoną czapę (Class C) i od razu ostrzega dowódcę, że wydajność nie wystarczy do zasilenia dużego natarcia.",
        "IC zawczasu wzywa cysternę (Water Tender), zanim zbiornik Engine 18 zdąży się opróżnić."
      ],
      rpNote: "Nawet na fikcyjnej mapie FiveM zwrócenie uwagi na kolor hydrantu (np. niebieski/zielony w mieście vs czerwony na wsi) jest genialnym ukłonem w stronę realnych standardów USA (NFPA 291)."
    },
    commonMistakes: [
      "Otwieranie lub zamykanie hydrantu gwałtownym szarpnięciem.",
      "Przekonanie, że kolor całego korpusu zawsze oznacza wydajność - w NFPA 291 decyduje kolor czapy/zaślepek (a część miast ma własne systemy, np. fioletowy dla wody niepitnej/szarej!).",
      "Stanie dokładnie naprzeciwko wylotu podczas odkręcania zaślepki.",
      "Pozostawienie niedomkniętego hydrantu lub brak założonej zaślepki po akcji."
    ],
    relatedIds: ["cat02-zaopatrzenie-wodne", "cat02-weze-pozarnicze", "cat02-organizacja-dzialan-gasniczych"],
    sourceIds: ["nfpa_1001", "usfa", "lafd"]
  },
  {
    id: "cat02-weze-pozarnicze",
    categoryId: "cat-02",
    code: "2.15",
    title: "Węże pożarnicze (Fire Hose)",
    shortTitle: "Węże pożarnicze",
    badge: "Sprzęt gaśniczy • Standard USA",
    standardType: "real",
    tags: ["węże", "fire hose", "attack line", "supply line", "LDH", "booster line", "1.75", "2.5", "5 inch"],
    summary:
      "W amerykańskiej straży pożarnej węże mierzy się w calach i dzieli na trzy główne rodziny: linie natarcia (Attack Lines: zwykle 1¾″ i 2½″), linie zasilające (Supply Lines / LDH: 4″-5″) oraz węże szybkiego natarcia (Booster Lines: ¾″-1″).",
    photoId: "fire_hose",
    basicInfo: [
      "Zrozumienie rozmiarów węży amerykańskich (1 cal = 2,54 cm) jest kluczowe przy obsłudze wozów typu Engine. Najpopularniejszą linią do pożarów mieszkań i samochodów jest 1¾″ (około 44 mm) - wystarczająco lekka do manewrowania w dwie osoby i dająca wydajność rzędu ~125-185 GPM.",
      "Przy większych pożarach komercyjnych, magazynów lub budynków wielopiętrowych stosuje się ciężką linię natarcia 2½″ (około 64 mm), która wymaga większej siły i stabilnego zaparcia załogi (często 2-3 strażaków), ale dostarcza znacznie więcej wody (250-325+ GPM).",
      "Do zasilania pompy z hydrantu służą węże o dużej średnicy - LDH (Large Diameter Hose), w miastach Kalifornii najczęściej 4″ lub 5″ (około 100-127 mm). Do małych pożarów traw czy koszy na śmieci przydaje się sztywny wąż zwijany (Booster Line / Trash Line)."
    ],
    purpose:
      "Rozróżnianie przeznaczenia węży pożarniczych w standardzie USA oraz bezpieczne ich rozwijanie, użytkowanie i zabezpieczanie.",
    whenToUse: [
      "Podczas doboru linii gaśniczej do skali pożaru (mały vs duży pożar strukturalny).",
      "W trakcie budowania zasilania z hydrantu (Supply Line / LDH).",
      "Przy zwijaniu, myciu i inspekcji węży po akcji."
    ],
    equipment: [
      { name: "Linia 1¾″ (Crosslay / Preconnect)", note: "Standardowa linia natarcia w mieszkaniach i autach" },
      { name: "Linia 2½″ (Heavy Attack Line)", note: "Duże pożary komercyjne, duże oddawanie ciepła" },
      { name: "Wąż zasilający LDH (4″/5″)", note: "Szybkie połączenie hydrantu z pompą Engine" }
    ],
    flowchart: {
      title: "Dobór węża pożarniczego do rodzaju pożaru",
      nodes: [
        { id: "n1", type: "start", label: "Rozpoznanie rodzaju i skali pożaru", detail: "Oceń ilość paliwa, zasięg i potrzebną wodę (GPM)." },
        { id: "n2", type: "decision", label: "Czy to drobny pożar zewnętrzny (śmieci/krzewy)?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Booster Line (¾″-1″) lub Bumper Line", detail: "Szybkie rozwinięcie i łatwe zwinięcie." },
        { id: "n4", type: "decision", label: "Czy pożar jest duży, komercyjny lub w pełni rozwinięty?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "process", label: "Linia 2½″ (ew. Master Stream) + zasilanie LDH 4″/5″", detail: "Wysoki przepływ wody, potrzeba większej obsady." },
        { id: "n6", type: "end", label: "Standardowa linia natarcia 1¾″ (+ LDH z hydrantu)", detail: "Optymalna mobilność w budynkach mieszkalnych." }
      ]
    },
    steps: [
      {
        title: "Usuń załamania przed podaniem wody (Kinks)",
        desc: "Każde ostre załamanie węża gwałtownie zmniejsza przepływ i ciśnienie. Rozkładaj linię w szerokich łukach przy schodach i narożnikach."
      },
      {
        title: "Chroń węże przed ruchem drogowym i ogniem",
        desc: "Przejechanie samochodem po pełnym wężu LDH potrafi go rozerwać lub uszkodzić pompę. W razie potrzeby stosuj mostki przejazdowe lub zamknij pas drogi."
      },
      {
        title: "Pamiętaj o napełnieniu przed wejściem (Charge & Bleed)",
        desc: "Przed otwarciem drzwi do płonącego mieszkania zawsze napełnij wąż wodą i wypuść powietrze (Bleed the Air), aby nie zostać bez strumienia w krytycznej chwili."
      },
      {
        title: "Zwróć uwagę na łączniki (Couplings)",
        desc: "W USA tradycyjne węże mają łączniki gwintowane (NH/NST - męski i żeński), a duże węże LDH bardzo często szybkozłącza symetryczne Storz (ćwierć obrotu)."
      }
    ],
    table: {
      caption: "Główne typy węży pożarniczych w USA",
      headers: ["Typ / Rozmiar (USA)", "Przybliżona średnica", "Zastosowanie", "Typowy przepływ"],
      rows: [
        ["Booster Line (¾″-1″)", "19-25 mm", "Szybkie natarcie (trawa, kosze, małe ogniska)", "15-30 GPM"],
        ["Attack Line 1¾″", "44 mm", "Standardowe natarcie: domy, mieszkania, auta", "~125-185 GPM"],
        ["Attack Line 2½″", "64 mm", "Duże pożary komercyjne, magazyny, ciężkie natarcie", "~250-325 GPM"],
        ["LDH Supply Line (4″-5″)", "100-127 mm", "Zasilanie pompy z hydrantu (Supply)", "1000+ GPM"]
      ]
    },
    safety: {
      level: "warning",
      title: "Nie wolno jeździć po rozłożonym wężu!",
      items: [
        "Przejechanie przez samochód po wężu zasilającym pod ciśnieniem może spowodować jego pęknięcie i gwałtowne odrzucenie końcówki.",
        "Nigdy nie stawaj w wewnętrznym łuku (zagięciu) pustego węża podczas jego napełniania."
      ]
    },
    rpExample: {
      title: "Wybór linii 2½″ zamiast 1¾″ przy pożarze hali",
      dispatch: "Engine 18, Truck 18 - large commercial fire, warehouse on El Rancho Blvd.",
      radio: [
        "Engine 18: \"Pulling the 2-and-a-half inch blitz line for high-heat knock down, Truck 18 watch traffic around the 5-inch supply.\""
      ],
      narrative: [
        "Widząc ogromny żar w otwartej bramie magazynu, strażacy świadomie rezygnują z lekkiej linii 1¾″ i rozwijają ciężki wąż 2½″ obsługiwany przez dwie osoby.",
        "Jednocześnie pilnują, by nadjeżdżające pojazdy nie przejechały po dużym wężu zasilającym 5″ poprowadzonym przez jezdnię."
      ],
      rpNote: "Użycie amerykańskich nazw rozmiarów (np. „linia 1¾ cala”, „supply 5 cali”) natychmiast oddaje klimat Engine Company z USA."
    },
    commonMistakes: [
      "Próba ugaszenia w pełni rozwiniętego magazynu cienkim wężem zwijadłowym (Booster Line).",
      "Wejście do zadymionego budynku z pustym, nienapełnionym wężem.",
      "Przejeżdżanie wozem bojowym po rozłożonym wężu LDH bez mostków.",
      "Nieusuwanie ostrych załamań (kinks) na klatce schodowej."
    ],
    relatedIds: ["cat02-pradownice", "cat02-hydranty", "cat02-zaopatrzenie-wodne"],
    sourceIds: ["nfpa_1001", "nfpa_1901", "usfa"]
  },
  {
    id: "cat02-pradownice",
    categoryId: "cat-02",
    code: "2.16",
    title: "Prądownice pożarnicze (Nozzles)",
    shortTitle: "Prądownice (Nozzles)",
    badge: "Sprzęt gaśniczy • Standard USA",
    standardType: "real",
    tags: ["prądownica", "nozzle", "smooth bore", "fog nozzle", "combination nozzle", "master stream", "GPM", "odrzut"],
    summary:
      "Prądownica kształtuje strumień wody, reguluje przepływ (GPM) i tworzy ciśnienie pracy. W USA dominują dwa główne rodzaje ręcznych prądownic: gładkolufowe (Smooth Bore) oraz mgłowe/uniwersalne (Combination / Fog Nozzle), a do największych pożarów działka (Master Stream).",
    photoId: "fire_nozzle",
    basicInfo: [
      "Prądownica (Nozzle) jest końcowym narzędziem na linii natarcia - decyduje o zasięgu, kształcie strumienia i wielkości kropli wody. Prawidłowe ciśnienie i dobór ustawienia bezpośrednio wpływają na skuteczność gaszenia oraz siłę odrzutu (Nozzle Reaction), którą muszą utrzymać strażacy.",
      "Prądownica gładkolufowa (Smooth Bore) podaje ciężki, zwarty strumień (Solid Stream) o dużym zasięgu, głębokiej penetracji i mniejszej ilości pary wodnej - idealny do wysokiego żaru i dużych odległości.",
      "Prądownica mgłowa/uniwersalna (Combination / Fog Nozzle) pozwala płynnie zmieniać strumień od zwartego prostego (Straight Stream) po szeroki stożek mgłowy (Narrow / Wide Fog). Wymaga wyższego ciśnienia na dyszy (zwykle ok. 100 PSI lub 75 PSI w modelach niskociśnieniowych) i dobrze sprawdza się przy chłodzeniu gazów, ochronie Exposure czy gaszeniu aut."
    ],
    purpose:
      "Zrozumienie różnic między prądownicą Smooth Bore, Fog/Combination oraz działkiem Master Stream i bezpiecznego panowania nad odrzutem.",
    whenToUse: [
      "Smooth Bore: silny pożar wewnętrzny, daleki zasięg, mała produkcja pary wodnej.",
      "Combination / Fog Nozzle: uniwersalne natarcie, chłodzenie dymu (impulsy), ochrona sąsiednich ścian i pojazdów.",
      "Master Stream / Monitor: ogromne pożary defensywne bez ludzi w środku."
    ],
    equipment: [
      { name: "Prądownica gładkolufowa (Smooth Bore)", note: "Prosta budowa, stały zwarty strumień (Solid Stream)" },
      { name: "Prądownica mgłowa / uniwersalna (Fog / Combination)", note: "Regulowany kształt strumienia i często regulowany przepływ" },
      { name: "Działko wodne / Monitor (Master Stream)", note: "Na dachu wozu lub przenośne (Blitz / Deck Gun)" }
    ],
    flowchart: {
      title: "Dobór ustawienia prądownicy do zadania",
      nodes: [
        { id: "n1", type: "start", label: "Pożar wymaga podania wody", detail: "Przyjmij stabilną pozycję przed otwarciem zaworu." },
        { id: "n2", type: "decision", label: "Czy potrzebujesz dalekiego zasięgu i przebicia się do ogniska?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Strumień zwarty (Smooth Bore lub Straight Stream)", detail: "Mniej pary wodnej, większy zasięg rzutu." },
        { id: "n4", type: "decision", label: "Czy chłodzisz warstwę dymu lub osłaniasz sąsiednią ścianę?", yesTo: "n5", noTo: "n6" },
        { id: "n5", type: "process", label: "Strumień stożkowy / mgłowy (Narrow / Wide Fog)", detail: "Krótkie impulsy - nie zalewaj pokoju parą!" },
        { id: "n6", type: "end", label: "Zamknij płynnie po zadaniu (ochrona przed Water Hammer)", detail: "Kontroluj efekt i widoczność." }
      ]
    },
    steps: [
      {
        title: "Przyjmij stabilną pozycję i kontroluj odrzut",
        desc: "Zanim otworzysz dźwignię prądownicy (Bail), mocno oprzyj ciało i sprawdź, czy partner (Backup Firefighter) trzyma linię tuż za Tobą."
      },
      {
        title: "Otwieraj i zamykaj płynnie",
        desc: "Gwałtowne szarpnięcie dźwigni szarpnie wężem i może uszkodzić pompę (Water Hammer). Przed wejściem wykonaj test i wypuść powietrze z linii."
      },
      {
        title: "Uważaj z mgłą wodną wewnątrz budynku",
        desc: "Szeroki strumień mgłowy (Wide Fog) w nagrzanym pomieszczeniu błyskawicznie produkuje gigantyczną ilość pary wodnej i popycha dym przed siebie - używaj go świadomie, nigdy „na ślepo” podczas natarcia."
      },
      {
        title: "Komunikuj się z operatorem pompy",
        desc: "Jeśli ciśnienie jest za słabe lub za silne, zgłoś to krótko do Engineer („Increase pressure on line 1” / „Back off pressure”)."
      }
    ],
    table: {
      caption: "Porównanie głównych rodzajów prądownic w USA",
      headers: ["Rodzaj prądownicy", "Kształt strumienia", "Typowe ciśnienie pracy (dysza)", "Zalety / Kiedy używać"],
      rows: [
        ["Smooth Bore (gładkolufowa)", "Wyłącznie zwarty (Solid Stream)", "Zwykle ~50 PSI (ręczna)", "Daleki zasięg, duża penetracja, mniej pary, mniejszy odrzut przy tym samym GPM"],
        ["Combination / Fog (uniwersalna)", "Od zwartego po szeroką mgłę", "Zwykle ~75-100 PSI", "Wszechstronna: ochrona Exposure, impulsowe chłodzenie dymu, pożary aut"],
        ["Master Stream / Monitor (działko)", "Potężny strumień zwarty lub mgłowy", "80 PSI (smooth) / 100 PSI (fog)", "Bardzo duże pożary defensywne (500-1000+ GPM); nigdy na niepewnego człowieka"]
      ]
    },
    safety: {
      level: "warning",
      title: "Wide Fog wewnątrz i siła działka",
      items: [
        "W ciasnych korytarzach szeroka mgła potrafi natychmiast zakłócić warstwę termiczną (Thermal Layering) i poparzyć parą załogę.",
        "Nie kieruj działka wodnego (Master Stream) prosto w strefę, w której przebywają inni strażacy lub poszkodowani - siła wody może zranić lub zawalić osłabioną ścianę."
      ]
    },
    rpExample: {
      title: "Przełączenie ze strumienia zwartego na ochronę sąsiedniej ściany",
      dispatch: "Engine 18 - vehicle fire next to wooden carport, Rancho.",
      narrative: [
        "Prądownik podaje najpierw zwarty strumień w komorę silnika i podwozie auta, żeby szybko zbić temperaturę.",
        "Gdy zaczyna podnosić się żar przy drewnianych słupach wiaty, otwiera kąt strumienia na wąską mgłę (Narrow Fog), schładzając całą powierzchnię drewna i zapobiegając przeniesieniu ognia."
      ],
      rpNote: "Krótkie opisanie kształtu strumienia (zwarty do źródła, wąska mgła do chłodzenia/ochrony) od razu pokazuje dobrą technikę gaśniczą."
    },
    commonMistakes: [
      "Gaszenie całego pokoju pełną szeroką mgłą (Wide Fog), co zamienia wnętrze w parowy piekarnik.",
      "Otwieranie dźwigni jedną ręką bez wsparcia partnera na linii 2½″.",
      "Brak zamykania prądownicy powoli (uderzenie ciśnienia w pompę)."
    ],
    relatedIds: ["cat02-weze-pozarnicze", "cat02-zaopatrzenie-wodne", "cat02-konwekcja"],
    sourceIds: ["nfpa_1001", "usfa"]
  },
  {
    id: "cat02-zaopatrzenie-wodne",
    categoryId: "cat-02",
    code: "2.17",
    title: "Podstawy zaopatrzenia wodnego (Water Supply)",
    shortTitle: "Zaopatrzenie wodne",
    badge: "Logistyka wody • Standard USA",
    standardType: "real",
    tags: ["zaopatrzenie wodne", "water supply", "Forward Lay", "Reverse Lay", "Relay Pumping", "Water Shuttle", "Tanker", "GPM"],
    summary:
      "Zbiornik własny wozu gaśniczego (zwykle 500-750 galonów w mieście) wystarcza tylko na kilka minut intensywnego gaszenia. Ciągłość wody zapewnia sieć hydrantów (Forward/Reverse Lay), przepompowywanie (Relay Pumping) lub wahadłowy dowóz cysternami (Water Shuttle).",
    photoId: "water_supply_pump",
    basicInfo: [
      "Każda linia gaśnicza 1¾″ zużywa około 150 GPM wody na minutę. Typowy miejski Engine przewozi 500-750 galonów (ok. 1900-2800 litrów) - oznacza to, że bez podpięcia do hydrantu lub innego źródła zbiornik opróżni się w ciągu zaledwie 3-5 minut!",
      "W USA podstawowym schematem na terenie miejskim jest Forward Lay (rozwinięcie węża zasilającego od hydrantu w kierunku pożaru przez pierwszy wóz) albo Reverse Lay (rozwinięcie od miejsca pożaru z powrotem do hydrantu, np. gdy pożar jest w wąskiej uliczce).",
      "Poza miastem - np. w Blaine County, Grapeseed lub na zboczach Mount Chiliad - gdzie nie ma hydrantów, straż pożarna organizuje Relay Pumping (szeregowe przepompowywanie wody przez kilka Engine) albo Water Shuttle (wahadłowy dowóz wody przez cysterny / Water Tenders do rozkładanych basenów przenośnych Portable Drop Tanks)."
    ],
    purpose:
      "Zapewnienie nieprzerwanej dostawy wody dla załóg pracujących w strefie ognia oraz uniknięcie sytuacji „pustej linii” podczas ataku wewnętrznego.",
    whenToUse: [
      "Od pierwszych minut każdego pożaru budynku większego niż pojedynczy pokój.",
      "Na terenach wiejskich i leśnych bez sieci hydrantowej.",
      "Gdy jedna linia zasilająca nie pokrywa zapotrzebowania wszystkich działających wozów."
    ],
    equipment: [
      { name: "Zbiornik pokładowy Engine (Booster Tank)", note: "Zwykle 500-750 galonów - tylko na start akcji!" },
      { name: "Wąż LDH (4″/5″) i hydrant", linkId: "cat02-hydranty", note: "Stałe zasilanie miejskie" },
      { name: "Water Tender (cysterna) / Portable Tank", note: "Dowóz wody w rejonach bez hydrantów" }
    ],
    flowchart: {
      title: "Zapewnienie ciągłego zaopatrzenia wodnego",
      nodes: [
        { id: "n1", type: "start", label: "Dojazd pierwszego Engine na pożar", detail: "Start z wody ze zbiornika wozu (Tank Water)." },
        { id: "n2", type: "decision", label: "Czy w pobliżu jest sprawny hydrant miejski?", yesTo: "n3", noTo: "n4" },
        { id: "n3", type: "process", label: "Forward Lay lub Reverse Lay do hydrantu", detail: "Drugi wóz (lub strażak) otwiera hydrant i dopina LDH." },
        { id: "n4", type: "warning", label: "Rejon bez hydrantów - zgłoś potrzebę Water Supply!", detail: "Nie trać wody na puste lanie." },
        { id: "n5", type: "process", label: "Relay Pumping (długi odcinek) lub Water Shuttle (cysterny + basen)", detail: "Ciągły dopływ z odległego źródła / jeziora." },
        { id: "n6", type: "end", label: "Stałe zasilanie (Sustained Water Supply)", detail: "Bezpieczna kontynuacja natarcia." }
      ]
    },
    steps: [
      {
        title: "Pamiętaj o zegarze zbiornika (Tank Water Clock)",
        desc: "Natychmiast po rozpoczęciu podawania wody licz minuty. Zanim poziom spadnie poniżej połowy (50%), zgłoś do dowódcy stan zbiornika i potwierdź źródło uzupełniania."
      },
      {
        title: "Wybierz Forward Lay lub Reverse Lay",
        desc: "Forward Lay sprawdza się najlepiej, gdy hydrant jest blisko po drodze na pożar. Reverse Lay wybiera się, gdy Engine wjeżdża pierwszy na miejsce i drugi wóz ciągnie wąż z powrotem do hydrantu."
      },
      {
        title: "Wyznacz Water Supply Officer przy dużej akcji",
        desc: "Jeśli pożar angażuje kilka stacji lub wymaga cystern, jedna osoba (często Engineer lub oficer) koordynuje wyłącznie wodę, żeby IC mógł zająć się bezpieczeństwem i taktyką."
      },
      {
        title: "Pamiętaj o przejściu Tank-to-Hydrant",
        desc: "Operator pompy płynnie przełącza zawory, aby w chwili pojawienia się wody z hydrantu załoga w budynku nie zauważyła przerwy ani gwałtownego skoku ciśnienia."
      }
    ],
    table: {
      caption: "Główne metody zaopatrzenia wodnego w amerykańskiej straży pożarnej",
      headers: ["Metoda", "Na czym polega", "Gdzie stosujemy"],
      rows: [
        ["Tank Water (zbiornik wozu)", "Start z własnej wody (500-750 gal.)", "Pierwsze 2-4 minuty / pożary aut i koszy"],
        ["Forward Lay", "Wąż LDH ciągnięty od hydrantu w stronę pożaru", "Standard miejski (Engine staje przy pożarze)"],
        ["Reverse Lay", "Wąż ciągnięty od pożaru do hydrantu", "Gdy pierwszy wóz musi od razu podać wodę w ciasnym miejscu"],
        ["Relay Pumping", "Kilka wozów ustawionych szeregowo pompuje wodę", "Długie odległości między hydrantem a pożarem"],
        ["Water Shuttle", "Cysterny (Water Tenders) wahadłowo dowożą wodę do basenu", "Tereny wiejskie, Blaine County, Paleto, Wildland"]
      ]
    },
    safety: {
      level: "danger",
      title: "Utrata wody wewnątrz pożaru to śmiertelna pułapka",
      items: [
        "Wysłanie strażaków w głąb płonącego domu bez pewnego planu zasilania (Water Supply) naraża ich na utratę jedynej ochrony przed flashoverem.",
        "Gdy poziom w zbiorniku gwałtownie spada bez zasilania z zewnątrz, Engineer natychmiast ostrzega dowódcę i parę wewnątrz."
      ]
    },
    rpExample: {
      title: "Przełączenie na Water Shuttle w Blaine County",
      dispatch: "Engine 18, Water Tender 18 - fully involved barn fire, Route 68.",
      radio: [
        "Engine 18 (Engineer): \"Command, Tank at half, no hydrants on this stretch. Requesting second Water Tender to establish shuttle with drop tank.\""
      ],
      narrative: [
        "Na wiejskiej drodze nie ma hydrantów, więc pierwszy Engine podaje oszczędny atak ze zbiornika, a załoga ostrzega dowódcę, gdy poziom spada do 50%.",
        "Water Tender zrzuca wodę do przenośnego basenu (Drop Tank) i wraca do najbliższego hydrantu w miasteczku po kolejną porcję."
      ],
      rpNote: "Ograniczanie ilości wody poza miastem to świetny element realizmu w San Andreas - w końcu nie każdy skrawek mapy Blaine County ma sieć hydrantów!"
    },
    commonMistakes: [
      "Lanie wody przez 30 minut z jednego wozu bez żadnego hydrantu ani cysterny (nierealistyczna „nieskończona woda”).",
      "Brak meldowania do IC, gdy zbiornik zbliża się do zera.",
      "Mylenie Forward Lay z Reverse Lay.",
      "Zapominanie o wezwaniu Water Tender przy dużym pożarze poza miastem."
    ],
    relatedIds: ["cat02-hydranty", "cat02-weze-pozarnicze", "cat02-organizacja-dzialan-gasniczych"],
    sourceIds: ["nfpa_1001", "nfpa_1901", "usfa", "safd_rp"]
  },
  {
    id: "cat02-organizacja-dzialan-gasniczych",
    categoryId: "cat-02",
    code: "2.18",
    title: "Organizacja działań gaśniczych (Fireground Operations)",
    shortTitle: "Organizacja działań",
    badge: "Taktyka • Standard Hybrydowy",
    standardType: "hybrid",
    tags: ["organizacja akcji", "Size-Up", "RECEO-VS", "ofensywna", "defensywna", "overhaul", "IC", "taktyka"],
    summary:
      "Skuteczna akcja gaśnicza przebiega zawsze w logicznej kolejności: dojazd i rozpoznanie 360° (Size-Up), ustalenie strategii (ofensywna lub defensywna), przydział ról w ICS, realizacja priorytetów (ochrona życia, izolacja/gaszenie, ochrona mienia) oraz dokładne dogaszanie (Overhaul).",
    photoId: "command_post",
    schematicId: "incident_flow",
    basicInfo: [
      "Niezależnie od tego, czy pali się mały domek w Mirror Park, czy magazyn w porcie, każda dobrze przeprowadzona akcja gaśnicza w USA podąża za znanym schematem priorytetów taktycznych (klasyczny akronim RECEO-VS: Rescue, Exposures, Confinement, Extinguishment, Overhaul, Ventilation, Salvage) połączonym z trzema strategicznymi celami NIMS: Life Safety, Incident Stabilization, Property Conservation.",
      "Po dojeździe pierwszy dowódca wybiera jeden z trzech trybów działania: Offensive (natarcie wewnętrzne, gdy jest szansa na ratunek lub bezpieczne opanowanie pożaru), Defensive (działania wyłącznie z zewnątrz przy dużym ryzyku zawalenia lub pustostanie) albo Transitional (szybkie zbicie temperatury z zewnątrz przed bezpiecznym wejściem).",
      "Podział podstawowych zadań między jednostki (Engine = woda i ogień, Truck = dostęp, wentylacja i przeszukanie, Rescue = pomoc medyczna, IC = nadzór) eliminuje chaos i chroni zdrowie strażaków."
    ],
    purpose:
      "Połączenie wiedzy z Kategorii 01 i 02 w jeden spójny, łatwy do odtworzenia przebieg każdej interwencji gaśniczej.",
    whenToUse: [
      "Jako uniwersalny szablon taktyczny przy każdym pożarze budynku.",
      "Podczas odpraw przed ćwiczeniami i ocen egzaminacyjnych w Akademii SAFD.",
      "W trakcie analizy akcji po powrocie do Station 18 (AAR)."
    ],
    equipment: [
      { name: "Pełny zestaw PPE + SCBA", note: "Podstawa bezpieczeństwa wszystkich załóg" },
      { name: "Tablica dowodzenia / radio taktyczne", note: "Koordynacja ICS i podział ról" },
      { name: "Linie natarcia, zasilania i kamera TIC", note: "Zależnie od wybranej strategii" }
    ],
    flowchart: {
      title: "Standardowy przebieg działań gaśniczych (Fireground Flow)",
      nodes: [
        { id: "n1", type: "start", label: "Dojazd, bezpieczne ustawienie i Size-Up 360°", detail: "Ocena budynku, dymu, ludzi i zagrożeń." },
        { id: "n2", type: "process", label: "Meldunek radiowy + przejęcie Command (IC)", detail: "Jasny opis sytuacji i zapotrzebowania na siły." },
        { id: "n3", type: "decision", label: "Czy wejście do środka jest bezpieczne i uzasadnione?", yesTo: "n4", noTo: "n5" },
        { id: "n4", type: "process", label: "Strategia OFENSYWNA (lub Transitional)", detail: "Ratowanie, lokalizacja, gaszenie, przeszukanie i wentylacja." },
        { id: "n5", type: "warning", label: "Strategia DEFENSYWNA (z zewnątrz)", detail: "Collapse Zone, ochrona Exposures, Master Streams." },
        { id: "n6", type: "process", label: "Opanowanie pożaru (Under Control) i Overhaul", detail: "Szukanie ukrytych zarzewi z TIC i kontrola gazów." },
        { id: "n7", type: "end", label: "Zwolnienie zasobów, raport i powrót do gotowości", detail: "In Service w Station 18." }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie 360° i meldunek początkowy (Size-Up)",
        desc: "Obejdź budynek (jeśli jest bezpiecznie), określ strony Alpha/Bravo/Charlie/Delta, oceń typ konstrukcji, dym, możliwe osoby w środku i najbliższy hydrant. Przekaż krótki meldunek do Dispatch i obejmij Command."
      },
      {
        title: "Ustal strategię: Ofensywna, Defensywna lub Transitional",
        desc: "Ogłoś jasno wybraną strategię na kanale taktycznym, aby wszystkie nadjeżdżające załogi wiedziały, czy przygotować się do wejścia z linią 1¾″, czy rozkładać działka na zewnątrz."
      },
      {
        title: "Realizuj zadania według priorytetów (Life Safety First)",
        desc: "Najpierw ratowanie zagrożonego życia (Rescue), następnie ochrona sąsiednich obiektów (Exposures), odcięcie drogi ognia (Confinement) i samo gaszenie (Extinguishment). Równolegle prowadź koordynowaną wentylację."
      },
      {
        title: "Przeprowadź dokładne dogaszanie (Overhaul) i Salvage",
        desc: "Odsłoń podejrzane przestrzenie, sprawdź temperaturę kamerą termowizyjną, ogranicz niepotrzebne szkody od wody (Salvage) i zabezpiecz mienie."
      },
      {
        title: "Zakończ akcję i wykonaj szybkie podsumowanie (AAR)",
        desc: "Sprawdź stan zdrowia załogi (Rehab), uzupełnij sprzęt, zwolnij jednostki wsparcia i omów krótko, co poszło dobrze, a co można poprawić następnym razem."
      }
    ],
    table: {
      caption: "Priorytety taktyczne RECEO-VS (klasyczny model USA)",
      headers: ["Litera", "Termin (USA)", "Znaczenie po polsku"],
      rows: [
        ["R", "Rescue", "Ratowanie życia i ewakuacja poszkodowanych"],
        ["E", "Exposures", "Ochrona sąsiednich budynków, mieszkań i obiektów przed ogniem"],
        ["C", "Confinement", "Ograniczenie rozprzestrzeniania się pożaru (odcięcie drogi)"],
        ["E", "Extinguishment", "Bezpośrednie ugaszenie ogniska pożaru"],
        ["O", "Overhaul", "Dogaszanie, kontrola ukrytych zarzewi, zabezpieczenie pogorzeliska"],
        ["V / S", "Ventilation / Salvage", "Koordynowana wentylacja i ochrona mienia (wykonywane wtedy, gdy wspierają główne priorytety)"]
      ]
    },
    safety: {
      level: "warning",
      title: "Spójna strategia dla wszystkich - zakaz mieszania trybów bez kontroli",
      items: [
        "W jednym momencie w tej samej strefie pożaru nie powinny trwać nieskoordynowane działania ofensywne (ludzie w środku) i defensywne (silne strumienie wody z zewnątrz wypychające parę i ogień na zespół w środku!).",
        "Każda zmiana strategii (np. z Offensive na Defensive) musi zostać głośno ogłoszona przez IC i potwierdzona przez wszystkie załogi."
      ]
    },
    rpExample: {
      title: "Modelowe przejęcie i poprowadzenie pożaru domu w Mirror Park",
      dispatch: "Engine 18, Truck 18, Rescue 18 - structure fire, possible trapped occupant, Mirror Park Blvd.",
      radio: [
        "Engine 18: \"Engine 18 on scene, single-story Type V residence, heavy black smoke from side Alpha. Assuming Mirror Park Command. Offensive strategy - deploying 1¾ line for fire attack and primary search.\"",
        "Truck 18: \"Truck 18 on scene, taking ventilation and primary search support, side Alpha.\""
      ],
      narrative: [
        "W ciągu pierwszych minut każda jednostka zna swoją rolę: Engine 18 gasi i pilnuje wody z hydrantu, Truck 18 wchodzi w parze z narzędziami do przeszukania i kontroli drzwi, a Rescue 18 czeka przy bezpiecznym narożniku na ewentualnego poszkodowanego.",
        "Po wyprowadzeniu lokatora i zdławieniu ognia załoga sprawdza strych kamerą TIC (Overhaul), ogłasza „Under Control” i po krótkim Rehab wraca do Station 18."
      ],
      rpNote: "Nawet w niewielkiej obsadzie graczy ten prosty schemat (Size-Up → Strategia → Role → Overhaul) zamienia zwykły pożar w świetny, wiarygodny spektakl zespołowy."
    },
    commonMistakes: [
      "Brak jakiegokolwiek rozpoznania i rzucanie się do drzwi w pierwszej sekundzie po wyjściu z wozu.",
      "Lanie wody z zewnątrz prosto w okno, gdy koledzy są jeszcze w środku tego samego pokoju.",
      "Brak ogłoszenia jasnej strategii (Offensive vs Defensive) na kanale radiowym.",
      "Opuszczenie miejsca akcji bez sprawdzenia ukrytych zarzewi (Overhaul) i stanu załogi."
    ],
    relatedIds: ["cat02-czym-jest-pozar", "cat02-zaopatrzenie-wodne", "cat01-struktura-dowodzenia"],
    sourceIds: ["fema_nims", "nfpa_1001", "nfpa_1710", "usfa", "safd_rp"]
  }
];
