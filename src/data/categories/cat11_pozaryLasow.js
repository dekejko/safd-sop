export const CAT11_ARTICLES = [
  {
    id: "cat11-charakterystyka-pozarow-lasow",
    categoryId: "cat-11",
    code: "11.1",
    title: "Charakterystyka pożarów lasów (Wildland Fire Characteristics)",
    shortTitle: "Charakterystyka pożarów lasów",
    badge: "Wildland • NWCG / CAL FIRE",
    standardType: "hybrid",
    tags: ["wildland", "chaparral", "las", "trójkąt zachowania pożaru", "fuel", "weather", "topography", "Blaine County", "Paleto Bay", "Mount Chiliad", "San Andreas"],
    summary:
      "Pożary roślinności (wildland fires) w stanie San Andreas przypominają realia południowej Kalifornii: gęste zarośla typu chaparral, strome kaniony oraz długotrwałą suszę. Ich rozwój opisuje trójkąt zachowania pożaru (Fire Behavior Triangle): paliwo (fuel), pogoda (weather) i ukształtowanie terenu (topography).",
    photoId: "wildfire_california",
    basicInfo: [
      "W przeciwieństwie do pożaru budynku, pożar roślinności rozwija się w otwartym środowisku, na ogromnej powierzchni i przy zmiennych warunkach atmosferycznych. W realiach San Andreas (Blaine County, Paleto Forest, Mount Chiliad, wzgórza Vinewood i kaniony Tongva) dominują zarośla chaparral, sucha trawa (light flashy fuels) oraz lasy iglaste w wyższych partiach.",
      "Zachowanie ognia wyznaczają trzy wzajemnie powiązane czynniki tzw. trójkąta zachowania pożaru (Wildland Fire Behavior Triangle): paliwo (ilość, wilgotność, ciągłość i układ), pogoda (temperatura, wilgotność względna powietrza, wiatr) oraz topografia (nachylenie stoku, ekspozycja słoneczna, ukształtowanie kanionów).",
      "Paliwa lekkie (sucha trawa, liście, igliwie - tzw. 1-hour fuels) bardzo szybko reagują na zmianę wilgotności powietrza i pozwalają ogniowi błyskawicznie rozprzestrzeniać się w kierunku wiatru. Paliwa ciężkie (kłody, pnie, grube gałęzie) palą się wolniej, ale oddają ogromną energię cieplną i długo wymagają dogaszania.",
      "Wzorcem operacyjnym dla SAFD Station 18 są realne standardy amerykańskie: California Department of Forestry and Fire Protection (CAL FIRE) oraz Incident Response Pocket Guide (IRPG) wydawany przez National Wildfire Coordinating Group (NWCG). W FiveM RP skala zdarzeń bywa zmniejszona, ale logika bezpieczeństwa i priorytety pozostają niezmienne."
    ],
    purpose:
      "Zrozumienie fundamentalnych mechanizmów rozwoju pożarów lasów i zarośli w klimacie południowej Kalifornii / San Andreas w celu bezpiecznego planowania taktyki i przewidywania gwałtownego rozwoju ognia.",
    whenToUse: [
      "Przy każdym zgłoszeniu pożaru trawy, zarośli (brush fire), lasu lub nieużytków w rejonie Blaine County, Paleto Bay, Mount Chiliad i wzgórz miejskich.",
      "Podczas odprawy przed sezonem podwyższonego zagrożenia pożarowego (Red Flag season).",
      "Jako baza decyzyjna przed wyborem ataku bezpośredniego (direct attack) lub pośredniego (indirect attack)."
    ],
    equipment: [
      { name: "Mundur leśny (Wildland PPE - Nomex)", note: "Odporna na żar odzież jednowarstwowa, lżejsza niż strój strukturalny" },
      { name: "Radiotelefon przenośny z zapasem baterii", note: "Stały nasłuch kanału taktycznego i pogodowego" },
      { name: "NWCG IRPG (Incident Response Pocket Guide)", note: "Kieszonkowy poradnik bezpieczeństwa i tabel zachowania ognia" },
      { name: "Kompas i mapa topograficzna / GPS", note: "Orientacja w kanionach i wyznaczanie sektorów" }
    ],
    flowchart: {
      title: "Ocena trójkąta zachowania pożaru (Wildland Size-Up)",
      nodes: [
        { id: "n1", label: "Zgłoszenie pożaru roślinności", type: "start", detail: "Odbiór danych z Dispatch: lokalizacja, wielkość, wiatr." },
        { id: "n2", label: "Oceń paliwo, pogodę i teren", type: "process", detail: "Rodzaj roślinności (trawa/chaparral/las), nachylenie stoku, siła wiatru." },
        { id: "n3", label: "Czy występuje ekstremalne zachowanie ognia?", type: "decision", detail: "Biegi w koronach drzew, silne zawirowania, intensywny spotting.", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Taktyka obronna / pośrednia + wsparcie", type: "warning", detail: "Ochrona WUI, ewakuacja, wezwanie wsparcia lotniczego i CAL FIRE." },
        { id: "n5", label: "Atak kontrolowany (Direct/Flanking)", type: "process", detail: "Budowa linii z zachowaniem LCES i bezpiecznego punktu zakotwiczenia." },
        { id: "n6", label: "Monitorowanie zmian pogody i terenu", type: "end", detail: "Ciągła aktualizacja prognozy i bezpieczeństwa załóg." }
      ]
    },
    steps: [
      {
        title: "Rozpoznanie rodzaju paliwa (Fuel Type)",
        desc: "Określ, czy ogień pali się w lekkiej trawie (szybki bieg, krótsze trwanie), gęstym chaparral (wysokie płomienie, intensywne ciepło) czy ściółce i koronach drzew leśnych."
      },
      {
        title: "Ocena części pożaru (Parts of a Fire)",
        desc: "Zidentyfikuj czoło pożaru (head - najszybszy rozwój), boki (flanks), tył (heel - najbezpieczniejszy punkt startu) oraz zarzewia wtórne (spot fires) przenoszone przez wiatr.",
        checklist: [
          "Head - kierunek głównego biegu ognia (największe zagrożenie).",
          "Flanks - prawe i lewe skrzydło pożaru (najczęstszy punkt ataku).",
          "Heel - tylna, najwolniejsza krawędź (Anchor Point).",
          "Fingers / Pockets - języki ognia i zatoki grożące odcięciem załogi."
        ]
      },
      {
        title: "Wyznaczenie punktu zakotwiczenia (Anchor Point)",
        desc: "Nigdy nie rozpoczynaj budowy linii ogniowej w środku zbocza ani przed czołem pożaru. Zakotwicz działania na drodze, rzece, nagiej skale lub wypalonym już czarnym terenie (black)."
      },
      {
        title: "Dobór skali sił i środków",
        desc: "Pożar zarośli szybko przekracza możliwości pojedynczego wozu Engine. Wcześnie żądaj jednostek Brush/Type 3, cysterny Water Tender, a przy rozległym froncie wsparcia stanowego (CAL FIRE)."
      }
    ],
    table: {
      caption: "Główne typy paliw roślinnych w San Andreas (wzorzec południowej Kalifornii)",
      headers: ["Typ paliwa", "Przykładowa lokalizacja RP", "Tempo rozwoju", "Główne zagrożenie taktyczne"],
      rows: [
        ["Trawa i zarośla lekkie (Grass)", "Grand Senora Desert, pobocza Route 68", "Bardzo szybkie", "Błyskawiczne odcięcie dróg odwrotu i szybki bieg po zboczu"],
        ["Chaparral (krzewy olejowe)", "Tongva Hills, wzgórza Vinewood, Raton Canyon", "Szybkie do ekstremalnego", "Ogromna długość płomieni, żar promieniowania i daleki spotting"],
        ["Las iglasty i ściółka (Timber)", "Paleto Forest, zbocza Mount Chiliad", "Umiarkowane (wysokie w koronach)", "Torching, crown fire, spadające spalone drzewa (snags)"],
        ["Mieszanka WUI (Wildland-Urban)", "Paleto Bay, Grapeseed, obrzeża Vinewood", "Zmienne", "Przenoszenie ognia na dachy, tarasy, ogrodzenia i butle LPG"]
      ]
    },
    safety: {
      level: "warning",
      title: "Złota zasada zachowania ognia",
      items: [
        "Nie wchodź nigdy bezpośrednio przed rozwijające się czoło pożaru (head of the fire) w gęstym chaparralu.",
        "Traktuj każdą zmianę jednego z boków trójkąta (np. poryw wiatru lub wzniesienie) jako sygnał do natychmiastowej ponownej oceny ryzyka.",
        "Pamiętaj: pożar może zmienić prędkość i kierunek wielokrotnie szybciej niż pieszy ratownik z narzędziami ręcznymi."
      ]
    },
    rpExample: {
      title: "Mały pożar zarośli przy drodze w Tongva Valley",
      dispatch: "Dispatch: Station 18, Brush 18, Engine 18 - zgłoszony pożar zarośli o powierzchni ok. pół akra przy Tongva Drive. Możliwy silny wiatr z północnego wschodu.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene Tongva Drive. Half-acre brush fire in heavy chaparral, moderate rate of spread uphill. Establishing Tongva Command.”",
        "Brush 18: „Command, Brush 18 staging at asphalt turnout - good anchor point on the heel. Requesting Water Tender and additional Brush unit for flank attack.”"
      ],
      narrative: [
        "Dowódca Engine 18 zatrzymuje pojazd na poboczu asfaltowym (Anchor Point) od strony nawietrznej i nie wjeżdża w wąską, nieznaną ścieżkę gruntową.",
        "Zespół określa czoło, boki i tył pożaru, odnotowując ryzyko rozwoju w górę zbocza. Decyzja: atak oskrzydlający od tyłu pożaru po zabezpieczeniu LCES."
      ],
      rpNote: "W RP nie ma potrzeby symulowania dokładnej fizyki wiatru w akrach na minutę - kluczowe jest realistyczne opisanie paliwa, nachylenia terenu oraz punktu zakotwiczenia w meldunku radiowym."
    },
    commonMistakes: [
      "Używanie pojęć z pożarów budynków (np. atak wewnętrzny) i kierowanie załogi bez LCES na czoło pożaru zarośli.",
      "Brak punktu zakotwiczenia (Anchor Point) i otwieranie linii ogniowej w nieznanym terenie.",
      "Niedoszacowanie intensywności spalania gęstego chaparralu w suchy dzień."
    ],
    relatedIds: ["cat11-zagrozenia-terenowe", "cat11-wplyw-pogody", "cat11-lces", "cat11-ochrona-zabudowan-wui"],
    sourceIds: ["calfire", "nwcg_lces", "safd_rp"]
  },
  {
    id: "cat11-zagrozenia-terenowe",
    categoryId: "cat-11",
    code: "11.2",
    title: "Zagrożenia terenowe (Topography, Slope & Chimney Effect)",
    shortTitle: "Zagrożenia terenowe",
    badge: "Topografia • NWCG IRPG",
    standardType: "real",
    tags: ["topografia", "slope", "chimney effect", "efekt kominowy", "kanion", "Raton Canyon", "Mount Chiliad", "saddle", "aspect", "uphill"],
    summary:
      "Ukształtowanie terenu (topography) jest najbardziej stałym, ale jednocześnie zdradliwym elementem trójkąta pożaru. Ogień na stoku rozprzestrzenia się znacznie szybciej w górę zbocza (uphill), a wąskie kaniony tworzą śmiertelny efekt kominowy (chimney effect).",
    photoId: "wildland_crew_line",
    basicInfo: [
      "Ogień biegnący pod górę wstępnie podgrzewa i wysusza roślinność znajdującą się wyżej, ponieważ płomienie i gorące spaliny układają się bliżej zbocza. W praktyce pożarniczej przyjmuje się, że na stromych stokach tempo rozprzestrzeniania może się podwoić wraz ze znacznym wzrostem nachylenia.",
      "Ekspozycja stoku (aspect) decyduje o tym, jak wcześnie i jak mocno paliwo nagrzewa się od słońca. W Kalifornii i San Andreas stoki południowe i południowo-zachodnie są zwykle najcieplejsze, najsuchsze i mają lżejsze, szybciej palące się paliwo.",
      "Szczególnie groźne formy terenu to kaniony pudełkowe (box canyons), żleby (chutes), wąwozy (draws) oraz przełęcze (saddles). W wąskich wcięciach terenu, jak Raton Canyon czy żleby Mount Chiliad, tworzy się tzw. efekt kominowy (chimney effect) - gorące gazy zasysają świeże powietrze z dołu i błyskawicznie popychają ogień ku górze.",
      "Dodatkowym ryzykiem są staczające się płonące elementy (rolling debris): szyszki, kłody i kamienie zrzucane przez ogień mogą wzniecać nowe pożary poniżej pozycji strażaków i odcinać drogi odwrotu."
    ],
    purpose:
      "Identyfikacja form terenu zwiększających ryzyko gwałtownego przyspieszenia ognia oraz zapobieganie uwięzieniu załóg w kanionach i na stromych zboczach.",
    whenToUse: [
      "Przed rozmieszczeniem załóg pieszych lub pojazdów w terenach górzystych (Mount Chiliad, Paleto Hills, Raton Canyon, Vinewood Hills).",
      "Podczas wyznaczania dróg ewakuacji (Escape Routes) i punktów obserwacyjnych (Lookouts).",
      "W trakcie oceny ryzyka powstawania pożarów wtórnych u podnóża zbocza (rolling debris)."
    ],
    equipment: [
      { name: "Mapa warstwicowa / tablet GIS", note: "Ocena stromizny, żlebów, przełęczy i ślepych dróg" },
      { name: "Kompas i lornetka", note: "Obserwacja dolnych partii zbocza oraz sąsiednich kanionów" },
      { name: "Wildland PPE i kask z paskiem podbródkowym", note: "Ochrona przed spadającymi kamieniami i gałęziami" }
    ],
    flowchart: {
      title: "Ocena bezpieczeństwa terenu przed wprowadzeniem załogi",
      nodes: [
        { id: "t1", label: "Analiza rzeźby terenu", type: "start", detail: "Sprawdź nachylenie, kształt doliny i kierunek ekspozycji." },
        { id: "t2", label: "Czy załoga ma działać powyżej pożaru w żlebie lub kanionie?", type: "decision", yesTo: "t3", noTo: "t4" },
        { id: "t3", label: "STOP - Efekt kominowy!", type: "warning", detail: "Zakaz wejścia w oś żlebu. Wybierz bezpieczne flanki lub grań." },
        { id: "t4", label: "Czy teren grozi toczeniem się płonących kłód?", type: "decision", yesTo: "t5", noTo: "t6" },
        { id: "t5", label: "Utrzymaj obserwację i odstęp od podnóża", type: "process", detail: "Zabezpiecz rowy lub naturalne bariery, ostrzegaj załogi poniżej." },
        { id: "t6", label: "Prowadź działania z kontrolą LCES", type: "end", detail: "Utrzymuj stałą drogę ucieczki poza osią zbocza." }
      ]
    },
    steps: [
      {
        title: "Odczytaj nachylenie i ekspozycję (Slope & Aspect)",
        desc: "Sprawdź, czy pożar ma przed sobą nieprzerwane, strome zbocze wystawione na południe lub zachód. W takich warunkach spodziewaj się szybkiego biegu ku grani."
      },
      {
        title: "Unikaj pułapek terenowych (Chutes, Draws & Box Canyons)",
        desc: "Traktuj każdy wąski kanion jak komin. Nigdy nie buduj linii ogniowej bezpośrednio nad ogniem w osi żlebu ani w ślepym kanionie bez wyjścia na drugą stronę."
      },
      {
        title: "Uważaj na przełęcze (Saddles) i wąskie granie",
        desc: "Wiatr i prądy konwekcyjne przyspieszają w najniższych siodłach grzbietów. Nie ustawiaj tam pojazdów ani strefy bezpieczeństwa."
      },
      {
        title: "Monitoruj spadające materiały (Rollout / Rolling Debris)",
        desc: "Płonące pnie i kamienie mogą przeskoczyć linię ogniową za plecami strażaków. Obserwator (Lookout) musi widzieć także teren poniżej załogi."
      }
    ],
    safety: {
      level: "danger",
      title: "Zakazy taktyczne w terenie górzystym (NWCG Watch Out)",
      items: [
        "Nigdy nie schodź w dół zbocza z linią ognia bezpośrednio pod sobą (building fireline downhill) bez spełnienia ścisłych wymogów NWCG IRPG.",
        "Nie wchodź do nieznanych kanionów i żlebów w gęstym dymie oraz w porze popołudniowego nagrzania stoków.",
        "Ścieżki na Mount Chiliad i w Raton Canyon często kończą się ślepo - zawsze weryfikuj możliwość zawrócenia pojazdu przed wjazdem."
      ]
    },
    rpExample: {
      title: "Zagrożenie efektem kominowym w Raton Canyon",
      dispatch: "Dispatch: Unit 18, turyści zgłosili dym unoszący się z dna bocznego żlebu w Raton Canyon pod linią kolejową.",
      radio: [
        "Brush 18: „Command, Brush 18 negative access into the narrow draw - steep box canyon with chimney potential. Holding on the upper ridge road.”",
        "Battalion 18: „Copy Brush 18. Do not place crews in the chute. Establish lookout overlooking the canyon floor and request air reconnaissance.”"
      ],
      narrative: [
        "Załoga Brush 18 rozpoznaje wąskie wcięcie terenu z suchym chaparralem prowadzącym wprost ku drodze widokowej.",
        "Dowódca wstrzymuje zejście piesze w oś żlebu, ustawia obserwatora na odkrytej grani i planuje obronę na naturalnej barierze drogowej."
      ],
      rpNote: "W RP realistycznie pokazane wstrzymanie przed wejściem do niebezpiecznego kanionu buduje wysoki poziom realizmu i uczy zasad NWCG."
    },
    commonMistakes: [
      "Ustawianie wozu w najwęższym punkcie drogi kanionowej, co blokuje odwrót wszystkim jednostkom.",
      "Praca na zboczu bezpośrednio nad ogniem w przekonaniu, że 'do nas jeszcze daleko'.",
      "Pomijanie zagrożenia staczającymi się płonącymi kłodami i kamieniami."
    ],
    relatedIds: ["cat11-charakterystyka-pozarow-lasow", "cat11-drogi-ewakuacji", "cat11-lces", "cat11-bezpieczenstwo-10-18"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-wplyw-pogody",
    categoryId: "cat-11",
    code: "11.3",
    title: "Wpływ pogody (Temperature, Humidity & Red Flag Warning)",
    shortTitle: "Wpływ pogody i Red Flag",
    badge: "Pogoda • NWS / CAL FIRE",
    standardType: "real",
    tags: ["pogoda", "temperatura", "wilgotność", "RH", "Red Flag Warning", "susza", "crossover", "pioruny", "dry lightning"],
    summary:
      "Pogoda (weather) jest najbardziej zmiennym elementem trójkąta zachowania pożaru. Wysoka temperatura, bardzo niska wilgotność względna (Relative Humidity - RH) oraz ogłoszony alert Red Flag Warning oznaczają krytyczne ryzyko gwałtownego rozwoju pożaru.",
    photoId: "wildfire_california",
    basicInfo: [
      "Temperatura powietrza bezpośrednio wpływa na temperaturę paliwa roślinnego - im cieplej, tym mniej energii potrzeba do zapłonu suchej trawy i krzewów. W godzinach wczesnopopołudniowych (najwyższe nasłonecznienie) aktywność pożaru zwykle gwałtownie rośnie.",
      "Wilgotność względna (RH) określa, jak łatwo paliwo oddaje lub pochłania wodę z powietrza. Spadek RH poniżej 20% znacząco przyspiesza wysychanie drobnych paliw, a sytuacja, gdy temperatura w °F jest równa lub wyższa niż RH w % (tzw. 'crossover condition', np. 90°F i ≤15-20% RH w ekstremalnych realiach zachodnich USA), zapowiada bardzo gwałtowne zachowanie ognia.",
      "Red Flag Warning (ostrzeżenie czerwonej flagi wydawane przez National Weather Service w USA) informuje o jednoczesnym wystąpieniu ciepłego, bardzo suchego powietrza i silnych porywów wiatru - czyli idealnych warunków do niekontrolowanego rozwoju pożaru (explosive fire growth).",
      "Szczególnym zjawiskiem jest sucha burza (dry lightning), podczas której wyładowania elektryczne zapalają suche lasy bez opadu deszczu docierającego do ziemi, a nagłe prądy zstępujące (downdrafts) rozrzucają ogień we wszystkich kierunkach."
    ],
    purpose:
      "Wczesne rozpoznawanie niekorzystnych warunków meteorologicznych i odpowiednie podnoszenie gotowości taktycznej podczas alertów pogodowych.",
    whenToUse: [
      "Podczas każdej odprawy dziennej (morning briefing) w okresie suchym.",
      "Po ogłoszeniu przez Dispatch lub NWS komunikatu Red Flag Warning albo Fire Weather Watch.",
      "W trakcie wielogodzinnych działań gaśniczych - przed zmianą pory dnia lub przejściem frontu atmosferycznego."
    ],
    equipment: [
      { name: "Zestaw pomiarowy pogody (np. Kestrel / Belt Weather Kit)", note: "Pomiar temperatury, wilgotności RH, kierunku i prędkości wiatru" },
      { name: "Karta pogodowa w radiu / meldunki NWS", note: "Aktualizacje co 1-2 godziny przy dużych pożarach" },
      { name: "Zapas wody pitnej i elektrolitów", note: "Profilaktyka udaru cieplnego u ratowników w wysokich temperaturach" }
    ],
    flowchart: {
      title: "Reakcja na pogorszenie warunków pogodowych",
      nodes: [
        { id: "w1", label: "Odbiór danych pogodowych / Red Flag", type: "start", detail: "Temperatura, RH, wiatr, ryzyko burz." },
        { id: "w2", label: "Czy wilgotność RH gwałtownie spada lub zbliża się front?", type: "decision", yesTo: "w3", noTo: "w4" },
        { id: "w3", label: "Zwiększ gotowość i przejdź na tryb ostrożny", type: "warning", detail: "Zaktualizuj LCES, sprawdź strefy bezpieczeństwa, przygotuj dodatkowe wsparcie." },
        { id: "w4", label: "Utrzymaj standardowy monitoring co godzinę", type: "process", detail: "Obserwuj zachowanie słupa dymu i chmur." },
        { id: "w5", label: "Przekaż zmiany wszystkim załogom przez radio", type: "end", detail: "Każdy ratownik musi znać aktualny trend pogodowy." }
      ]
    },
    steps: [
      {
        title: "Zbierz kluczowe parametry na odprawie",
        desc: "Zanotuj prognozowaną temperaturę maksymalną, minimalną wilgotność względną (RH), kierunek i porywy wiatru oraz prawdopodobieństwo wyładowań."
      },
      {
        title: "Rozpoznaj porę dnia i wilgotność nocną",
        desc: "Zwykle nocą wilgotność rośnie, co spowalnia ogień (tzw. good recovery). Brak nocnego wzrostu wilgotności (poor humidity recovery) oznacza, że pożar będzie płonął agresywnie także przed świtem."
      },
      {
        title: "Monitoruj zachowanie nieba i dymu",
        desc: "Pionowo wznoszący się, wysoki słup dymu wskazuje na niestabilną atmosferę (unstable air) i ryzyko gwałtownych wybuchów konwekcyjnych. Nagłe chmury burzowe zwiastują nieprzewidywalne szkwały."
      },
      {
        title: "Zadbaj o rotację i nawodnienie załogi",
        desc: "Upał i suche powietrze szybko wyczerpują strażaków. Wprowadzaj przerwy w strefie Rehab, rotacje i bieżącą kontrolę objawów wyczerpania cieplnego."
      }
    ],
    table: {
      caption: "Wpływ kluczowych wskaźników pogodowych na działania Wildland",
      headers: ["Parametr / Komunikat", "Znaczenie operacyjne", "Działanie SAFD"],
      rows: [
        ["Fire Weather Watch", "Warunki mogące wywołać ekstremalny pożar w ciągu 24-72 h", "Przegląd Brush/Water Tender, gotowość załóg"],
        ["Red Flag Warning", "Krytyczne warunki występują teraz lub w ciągu 24 h", "Pełna gotowość, szybka eskalacja sił, rygorystyczne LCES"],
        ["Spadek RH < 20%", "Bardzo łatwy zapłon paliw lekkich i daleki spotting", "Zakaz działań w pobliżu czoła bez solidnych stref bezpieczeństwa"],
        ["Wyładowania bez deszczu", "Wielokrotne, rozproszone ogniska w trudno dostępnym terenie", "Priorytetowa ochrona WUI i wczesne wezwanie wsparcia lotniczego"]
      ]
    },
    safety: {
      level: "warning",
      title: "Zasada bezpieczeństwa pogodowego",
      items: [
        "W warunkach Red Flag Warning nawet mały pożar trawy przy autostradzie traktuj jako zdarzenie o potencjale dużej katastrofy WUI.",
        "Nie polegaj na porannej prognozie z bazy - lokalna wilgotność i wiatr w głębi kanionu mogą diametralnie różnić się od danych z lotniska.",
        "Chroń ludzi przed stresem cieplnym (heat stress) - odwodniony i przegrzany strażak popełnia błędy przy ocenie drogi ewakuacji."
      ]
    },
    rpExample: {
      title: "Ogłoszenie Red Flag Warning na zmianie w Station 18",
      dispatch: "Dispatch: All SAFD units, National Weather Service has issued a Red Flag Warning for Blaine County and Vinewood Hills until 20:00 hours. Humidity dropping to 12%, gusts up to 45 mph.",
      radio: [
        "Battalion 18: „All Station 18 crews, copy Red Flag Warning. Pre-check Brush 18, Wildland Engine and Water Tender. Increase initial wildland dispatch awareness - notify command immediately of any smoke reports.”"
      ],
      narrative: [
        "Dowódca zmiany zarządza sprawdzenie pomp przenośnych, węży leśnych oraz zapasów wody pitnej i elektrolitów na wszystkich pojazdach.",
        "Załoga w czasie patrolu w rejonie Paleto Forest oraz wzgórz miejskich notuje wyjątkowo suchą roślinność i utrzymuje pełną gotowość do natychmiastowej reakcji."
      ],
      rpNote: "Wprowadzenie krótkiego komunikatu pogodowego przez Dispatch podczas suszy lub silnego wiatru znacząco podnosi klimat rozgrywki pożarniczej w stylu południowej Kalifornii."
    },
    commonMistakes: [
      "Ignorowanie faktu, że w godzinach popołudniowych pożar, który rano był spokojny, gwałtownie przyśpiesza.",
      "Brak przerw na nawadnianie i regenerację w strefie Rehab podczas upałów.",
      "Traktowanie zachmurzenia jako 'bezpiecznego znaku' - chmury burzowe (cumulonimbus) zwiastują groźne szkwały."
    ],
    relatedIds: ["cat11-wplyw-wiatru", "cat11-bezpieczenstwo-10-18", "cat11-rozpoznanie-wildland"],
    sourceIds: ["nwcg_lces", "calfire", "safd_rp"]
  },
  {
    id: "cat11-wplyw-wiatru",
    categoryId: "cat-11",
    code: "11.4",
    title: "Wpływ wiatru (Wind & Santa Ana-Style Foehn Winds)",
    shortTitle: "Wpływ wiatru (Santa Ana)",
    badge: "Wiatr • CAL FIRE / NWCG",
    standardType: "real",
    tags: ["wiatr", "Santa Ana", "porywy", "spotting", "zmiana kierunku wiatru", "wind shift", "ember cast", "firebrand"],
    summary:
      "Wiatr jest najważniejszym czynnikiem decydującym o kierunku i prędkości biegu pożaru oraz dalekim przenoszeniu iskier (spotting). W San Andreas odpowiednikiem kalifornijskich wiatrów Santa Ana są gorące, suche podmuchy z głębi pustyni Grand Senora w stronę wybrzeża i wzgórz.",
    photoId: "wildfire_california",
    basicInfo: [
      "Wiatr dostarcza tlenu do strefy spalania, przechyla płomienie w stronę niepalonego paliwa i wynosi płonące cząstki (embers / firebrands) na setki metrów, a przy silnych podmuchach nawet na ponad milę przed czołem pożaru.",
      "Wiatry fenowe typu Santa Ana (w południowej Kalifornii) wieją od strony wyżu w głębi lądu ku oceanowi, nagrzewając się i gwałtownie tracąc wilgotność podczas opadania przez przełęcze. W realiach RP San Andreas analogiczny mechanizm napędza pożary od strony Grand Senora Desert w stronę Tongva Hills, Vinewood i Los Santos.",
      "Największym zagrożeniem dla załóg naziemnych jest nagła zmiana kierunku wiatru (wind shift), np. przy przejściu bryzy morskiej na lądową lub nadejściu frontu chłodnego. Spokojny dotąd bok pożaru (flank) w kilka sekund zamienia się wtedy w szerokie, mordercze czoło (head).",
      "Dodatkowo silny wiatr może całkowicie uziemić śmigłowce i samoloty gaśnicze (air tankers) z powodu turbulencji oraz obniżonej skuteczności zrzutów wody i środka opóźniającego palenie (retardant)."
    ],
    purpose:
      "Przewidywanie skutków silnego wiatru oraz nagłych zmian jego kierunku, aby zapobiegać odcięciu załóg i pożarom wtórnym poza linią obrony.",
    whenToUse: [
      "Przy każdym pożarze roślinności w obecności wyczuwalnego wiatru lub zapowiadanych podmuchów z pustyni/znad oceanu.",
      "Kiedy obserwuje się iskry przeskakujące drogi, autostrady lub linie ogniowe (spot fires).",
      "W trakcie koordynacji działań ze wsparciem lotniczym."
    ],
    equipment: [
      { name: "Wskaźnik wiatru (anemometr / flagi / dym)", note: "Stałe porównywanie dymu głównego z lokalnymi podmuchami" },
      { name: "Łączność z dowódcą sekcji lotniczej (Air Attack)", note: "Informacje o sile wiatru na graniach i ograniczeniach zrzutów" },
      { name: "Zespół Patrol / Structure Defense", note: "Szybkie gaszenie pożarów punktowych (spot fires) za linią" }
    ],
    flowchart: {
      title: "Postępowanie przy zmianie kierunku wiatru (Wind Shift)",
      nodes: [
        { id: "wi1", label: "Zauważona zmiana dymu / wzrost porywów", type: "start", detail: "Lookout zgłasza skręt wiatru lub nagłe ucichnięcie (przed szkwałem)." },
        { id: "wi2", label: "Czy obecny bok pożaru staje się czołem?", type: "decision", yesTo: "wi3", noTo: "wi4" },
        { id: "wi3", label: "Natychmiastowe wycofanie z zagrożonego odcinka", type: "warning", detail: "Ogłoś komunikat alarmowy w radiu, użyj Escape Route do Safety Zone." },
        { id: "wi4", label: "Sprawdź teren po stronie zawietrznej (Spotting)", type: "process", detail: "Wyślij patrol w celu wykrycia zarzewi za plecami załogi." },
        { id: "wi5", label: "Nowy plan taktyczny i aktualizacja LCES", type: "end", detail: "Przeorganizuj sektory po stabilizacji kierunku wiatru." }
      ]
    },
    steps: [
      {
        title: "Obserwuj dym na wielu wysokościach",
        desc: "Dym unoszący się tuż przy ziemi może płynąć inaczej niż pióropusz na dużej wysokości. Kiedy górne warstwy zaczynają się pochylać w inną stronę, wkrótce skręci też wiatr przyziemny."
      },
      {
        title: "Uwzględnij opóźnienie i 'ciszę przed burzą'",
        desc: "Nagłe uspokojenie wiatru po długich porywach bardzo często poprzedza jego gwałtowny skręt o 90-180 stopni. Natychmiast ostrzeż załogi."
      },
      {
        title: "Zabezpiecz się przed lotem iskier (Spotting)",
        desc: "Nie uznawaj drogi dwupasmowej ani autostrady (np. Route 68, Great Ocean Hwy) za absolutną barierę przy silnym wietrze. Rozmieść załogi patrolowe za linią obrony."
      },
      {
        title: "Komunikuj każdą zmianę natychmiast przez radio",
        desc: "Używaj prostych, wyraźnych komunikatów plain text (np. 'Wind shift from north to west - all divisions prepare to reposition')."
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne ryzyko: nagły skręt wiatru",
      items: [
        "Najwięcej tragicznych wypadków w historii amerykańskich pożarów lasów miało miejsce po nagłej zmianie kierunku wiatru zamieniającej flankę w szerokie czoło pożaru.",
        "Gdy wiatr unosi iskry na daleką odległość, priorytetem staje się ochrona życia, ewakuacja i obrona zabudowań (WUI), a nie utrzymywanie linii za wszelką cenę.",
        "Pamiętaj, że przy ekstremalnym wietrze zrzuty lotnicze mogą nie być możliwe."
      ]
    },
    rpExample: {
      title: "Gwałtowne wiatry w stylu Santa Ana nad Vinewood Hills",
      dispatch: "Dispatch: Station 18, raportowane intensywne porywy wiatru ze wschodu na północnym obrzeżu miasta. Dym z pożaru zarośli kieruje się w stronę osiedla mieszkalnego.",
      radio: [
        "Lookout 1: „Command, Lookout 1. Winds just shifted hard northeast, embers jumping across the road - spotting confirmed 200 yards ahead of the fire!”",
        "Command: „All units, urgent wind shift! Flank Division stop handline work and move immediately to Safety Zone at the paved lot. Structure Group deploy to defend homes on the west side.”"
      ],
      narrative: [
        "Obserwator natychmiast wychwytuje zmianę pochylenia słupa dymu i przeskakujące przez jezdnię iskry.",
        "IC przerywa prace liniowe na zagrożonym boku i przekierowuje załogi do strefy bezpieczeństwa oraz na obronę bezpośrednio zagrożonych domów."
      ],
      rpNote: "Nawet pojedyncze zarzewie po drugiej stronie drogi świetnie odgrywa mechanikę spotting w FiveM RP i wymusza dynamiczną koordynację z innymi jednostkami."
    },
    commonMistakes: [
      "Traktowanie zwykłej drogi asfaltowej jako 'nieprzekraczalnej' zapory podczas silnego wiatru.",
      "Brak wyznaczonej osoby obserwującej zmiany dymu i lokalnego wiatru.",
      "Pozostawanie na dotychczasowym boku pożaru mimo zmiany kierunku porywów."
    ],
    relatedIds: ["cat11-wplyw-pogody", "cat11-rodzaje-pozarow-roslinnosci", "cat11-lces", "cat11-ochrona-zabudowan-wui"],
    sourceIds: ["calfire", "nwcg_lces", "safd_rp"]
  },
  {
    id: "cat11-rodzaje-pozarow-roslinnosci",
    categoryId: "cat-11",
    code: "11.5",
    title: "Rodzaje pożarów roślinności (Surface, Crown & Ground Fire)",
    shortTitle: "Rodzaje pożarów roślinności",
    badge: "Klasyfikacja • NWCG",
    standardType: "real",
    tags: ["surface fire", "crown fire", "ground fire", "torching", "pożar powierzchniowy", "pożar koron drzew", "pożar podpowierzchniowy"],
    summary:
      "W zależności od warstwy paliwa, w której rozwija się spalanie, wyróżniamy pożary powierzchniowe (surface), koronowe (crown) oraz podpowierzchniowe / glebowe (ground). Każdy z nich wymaga innej taktyki i niesie odmienne zagrożenia dla załóg.",
    photoId: "wildland_air_drop",
    basicInfo: [
      "Pożar powierzchniowy (Surface Fire) obejmuje trawę, niskie krzewy, opadłe liście i ściółkę leśną. Jest najczęstszym rodzajem pożaru - można go skutecznie powstrzymywać wodą z linii wężowych, wozami Brush oraz budową linii ogniowej (handline).",
      "Pożar koronowy (Crown Fire) przenosi się po koronach drzew. Najpierw pojedyncze drzewa zapalają się od dołu (tzw. torching / candling), a przy silnym wietrze i gęstym drzewostanie ogień zaczyna biec niezależnie od korony do korony (active/independent crown fire). Jego energia uniemożliwia bezpieczny atak bezpośredni załóg naziemnych.",
      "Pożar podpowierzchniowy (Ground Fire) tli się powoli w głębokich warstwach humusu, torfu, korzeni lub zbutwiałego drewna. Często nie daje dużych płomieni, ale może przetrwać wiele dni lub tygodni i niespodziewanie rozgorzeć na nowo albo podkopać drzewa, powodując ich przewrócenie.",
      "W Kalifornii i San Andreas często mamy do czynienia z przejściem pożaru powierzchniowego (z wysokiej trawy i krzewów tzw. ladder fuels) prosto w korony drzew sosnowych - np. w rejonie Paleto Forest."
    ],
    purpose:
      "Prawidłowe rozpoznanie warstwy spalania w celu dobrania właściwych środków gaśniczych i natychmiastowego wycofania załóg z bezpośredniego zasięgu pożarów koronowych.",
    whenToUse: [
      "Podczas pierwszego rozpoznania (Size-Up) i raportowania zachowania ognia do Dispatch i IC.",
      "Kiedy obserwuje się tzw. ladder fuels (gałęzie i krzewy łączące ściółkę z koronami drzew).",
      "Podczas długotrwałego dogaszania (Mop-Up) w poszukiwaniu pożarów podpowierzchniowych."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Wykrywanie ukrytych pożarów podpowierzchniowych (ground fires) i gorących korzeni" },
      { name: "Narzędzia ręczne (Pulaski / McLeod)", note: "Odkopywanie i przemieszanie żarzącej się ściółki do mineralnej ziemi" },
      { name: "Wsparcie lotnicze (Air Tanker / Helicopter)", note: "Kluczowy środek do spowalniania pożarów koronowych" }
    ],
    flowchart: {
      title: "Dobór taktyki do typu pożaru roślinności",
      nodes: [
        { id: "r1", label: "Określ warstwę spalania", type: "start", detail: "Czy płonie ściółka, korony drzew czy głęboka warstwa gruntu?" },
        { id: "r2", label: "Czy ogień wchodzi w korony drzew (Torching / Crown)?", type: "decision", yesTo: "r3", noTo: "r4" },
        { id: "r3", label: "Wycofaj ludzi spod drzew - atak pośredni", type: "warning", detail: "Użyj dróg, stref wypalonych i wsparcia lotniczego. Ochrona WUI." },
        { id: "r4", label: "Czy dym wydobywa się spod ziemi / z korzeni?", type: "decision", yesTo: "r5", noTo: "r6" },
        { id: "r5", label: "Ground Fire - głębokie dogaszanie (Mop-Up)", type: "process", detail: "Odkop, zmocz i przemieszaj do gołej ziemi mineralnej; sprawdzaj TIC." },
        { id: "r6", label: "Surface Fire - atak bezpośredni lub flankowy", type: "end", detail: "Buduj linię ogniową przy pełnym LCES." }
      ]
    },
    steps: [
      {
        title: "Oceń ciągłość pionową (Ladder Fuels)",
        desc: "Sprawdź, czy niskie krzewy i suche gałęzie sięgają aż do koron drzew. To 'drabina', po której ogień błyskawicznie przeskoczy z poziomu ziemi w górę."
      },
      {
        title: "W przypadku Surface Fire działaj od tyłu i boków",
        desc: "Zastosuj natarcie bezpośrednie strumieniem wody lub budowę linii ręcznej, utrzymując zawsze bezpieczny odwrót do spalonej strefy (black)."
      },
      {
        title: "W przypadku Crown Fire nie ryzykuj walki pod koronami",
        desc: "Natychmiast wycofaj piesze załogi. Przekieruj działania na szerokie bariery (autostrady, rzeki), ochronę zabudowań i koordynację z lotnictwem."
      },
      {
        title: "W przypadku Ground Fire zastosuj cierpliwe dogaszanie",
        desc: "Odkopuj gorące miejsca aż do zimnej ziemi mineralnej (mineral soil), obficie nawilżaj wodą i weryfikuj temperaturę dłonią lub kamerą termowizyjną."
      }
    ],
    table: {
      caption: "Porównanie trzech głównych typów pożarów roślinności",
      headers: ["Rodzaj pożaru", "Co płonie", "Zachowanie ognia", "Dopuszczalna taktyka"],
      rows: [
        ["Surface Fire (powierzchniowy)", "Trawa, ściółka, krzewy, opadłe gałęzie", "Płomienie od niskich do wysokich; zależny od wiatru i stoku", "Atak bezpośredni / flankowy z LCES"],
        ["Crown Fire (koronowy)", "Korony drzew (często z udziałem torching)", "Ekstremalne ciepło, szybkie przeskoki i silny spotting", "Wyłącznie obronna / pośrednia + lotnictwo"],
        ["Ground Fire (podpowierzchniowy)", "Torf, głęboki humus, podziemne korzenie", "Wolne tlenie, gęsty dym, bardzo długi czas trwania", "Rozkopywanie, zalewanie wodą, Cold Trailing / TIC"]
      ]
    },
    safety: {
      level: "danger",
      title: "Zagrożenie podczas pożarów koronowych i tlących się korzeni",
      items: [
        "W lesie dotkniętym pożarem koronowym nigdy nie próbuj uciekać prosto pod koronami przed rozwijającym się ogniem.",
        "Pożary podpowierzchniowe potrafią przepalić korzenie zdrowo wyglądających drzew - uwaga na cicho padające pnie (snags / hazard trees)!"
      ]
    },
    rpExample: {
      title: "Torching w Paleto Forest przy trasie leśnej",
      dispatch: "Dispatch: Station 18, raportowany słup dymu w gęstym lesie sosnowym nad Paleto Bay. Na miejscu zgłoszono płonące pojedyncze drzewa.",
      radio: [
        "Engine 18: „Command, Engine 18 reports surface fire transitioning to passive crown fire - isolated torching observed in heavy timber. Crews pulling back to dirt road break.”",
        "Battalion 18: „Copy. Keep personnel out from under the canopy. Requesting CAL FIRE Air Tanker and Helicopter support to hold the ridge.”"
      ],
      narrative: [
        "Początkowo pożar rozwijał się po suchej ściółce, lecz przez niskie suche gałęzie przeskoczył na korony kilku wysokich sosen.",
        "Dowódca wstrzymuje wejście załogi w głąb lasu, cofa ludzi na szeroką drogę gruntową i zamawia wsparcie lotnicze do schłodzenia koron."
      ],
      rpNote: "Użycie terminów 'torching', 'surface fire' i 'crown fire' w meldunku brzmi bardzo realistycznie i precyzyjnie określa poziom ryzyka."
    },
    commonMistakes: [
      "Próba gaszenia pożaru koronowego prądem z ręcznej linii wężowej tuż pod drzewami.",
      "Zakończenie akcji w lesie bez sprawdzenia głębokich warstw ściółki i korzeni.",
      "Ignorowanie pojedynczych podpalających się drzew (torching) jako 'niegroźnych'."
    ],
    relatedIds: ["cat11-charakterystyka-pozarow-lasow", "cat11-dzialania-po-zakonczeniu-mop-up", "cat11-wspolpraca-cal-fire"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-rozpoznanie-wildland",
    categoryId: "cat-11",
    code: "11.6",
    title: "Rozpoznanie miejsca zdarzenia (Wildland Size-Up)",
    shortTitle: "Rozpoznanie (Size-Up)",
    badge: "Size-Up • NWCG IRPG",
    standardType: "real",
    tags: ["size-up", "rozpoznanie", "pierwszy meldunek", "rate of spread", "ROS", "exposures", "anchor point", "values at risk"],
    summary:
      "Wildland Size-Up to szybka, ustrukturyzowana ocena sytuacji przez pierwszą jednostkę na miejscu. Pozwala przekazać Dispatch jasny obraz zagrożenia, dobrać właściwe siły oraz bezpiecznie rozpocząć działania gaśnicze.",
    photoId: "command_post",
    basicInfo: [
      "Zgodnie ze standardem NWCG IRPG (Initial Size-Up), pierwsza jednostka musi natychmiast ocenić: wielkość pożaru (np. w akrach), rodzaj i gęstość paliwa, prędkość rozprzestrzeniania się (rate of spread - ROS), ukształtowanie terenu, lokalną pogodę, zagrożone obiekty (values at risk) oraz dostęp dla pojazdów.",
      "Dobry meldunek wstępny nie wymaga wchodzenia na środek pożarzyska - często najlepszą ocenę daje zatrzymanie w bezpiecznej odległości od strony nawietrznej lub na wyżej położonym punkcie drogi.",
      "Oprócz samego ognia rozpoznanie musi od razu wskazać potencjalny punkt zakotwiczenia (Anchor Point), drogi dojazdu (Access) oraz potrzeby w zakresie zaopatrzenia wodnego (water supply) i dodatkowych służb (LSPD/LSSD/SASPR do blokady dróg i ewakuacji).",
      "Size-Up nie kończy się na jednym meldunku: jest procesem ciągłym aktualizowanym przy każdej zmianie wiatru, wejściu ognia w nowe paliwo lub zbliżeniu do zabudowań."
    ],
    purpose:
      "Ujednolicenie pierwszego rozpoznania i meldunku radiowego na pożarach lasów i zarośli, aby skrócić czas wezwania wystarczających sił i zabezpieczyć załogę.",
    whenToUse: [
      "W pierwszych 1-3 minutach po dojeździe pierwszej jednostki SAFD do pożaru roślinności.",
      "Przy przekazaniu dowodzenia kolejnemu oficerowi (np. Battalion Chief).",
      "Po każdej istotnej zmianie warunków pogodowych lub przekroczeniu bariery przez ogień."
    ],
    equipment: [
      { name: "Lornetka", note: "Bezpieczna obserwacja czoła pożaru i potencjalnych zagrożeń" },
      { name: "Radiotelefon mobilny i przenośny", note: "Nadanie meldunku wstępnego i przejęcie kanału taktycznego" },
      { name: "Lista kontrolna NWCG IRPG Size-Up", note: "Pewność, że żaden kluczowy element nie został pominięty" }
    ],
    flowchart: {
      title: "Schemat Initial Size-Up dla pierwszej jednostki",
      nodes: [
        { id: "s1", label: "Dojazd z bezpiecznej strony (Upwind / Anchor)", type: "start", detail: "Nie wjeżdżaj w dym ani w wąską ślepą ścieżkę." },
        { id: "s2", label: "Oceń: rozmiar, paliwo, ROS, wiatr, teren", type: "process", detail: "Określ też, czy płonie trawa, chaparral czy drzewa." },
        { id: "s3", label: "Czy zagrożone są budynki, drogi lub ludzie?", type: "decision", yesTo: "s4", noTo: "s5" },
        { id: "s4", label: "Nadaj priorytet Life Safety / WUI", type: "warning", detail: "Żądaj wsparcia policji do ewakuacji i dodatkowych wozów Brush/Engine." },
        { id: "s5", label: "Przekaż pełny meldunek Size-Up do Dispatch", type: "process", detail: "Ustal nazwę dowodzenia, lokalizację Staging i plan taktyczny." },
        { id: "s6", label: "Ciągła aktualizacja co 15-30 min", type: "end", detail: "Koryguj plan wraz z rozwojem pożaru." }
      ]
    },
    steps: [
      {
        title: "Oceń bezpieczeństwo dojazdu i ustaw wóz",
        desc: "Zatrzymaj pojazd przodem do wyjazdu (backed in / facing escape), nie blokując wąskich przejazdów innym jednostkom. Sprawdź, czy masz wolną drogę odwrotu."
      },
      {
        title: "Zbierz dane według listy kontrolnej NWCG",
        desc: "Przekaż kolejno: lokalizację, przybliżoną powierzchnię, typ paliwa, tempo biegu (low/moderate/high/extreme), zagrożone obiekty (exposures) oraz potrzeby sprzętowe.",
        checklist: [
          "Exact location & best access route",
          "Size (np. spot fire, 1 acre, 10+ acres) & Fuel type",
          "Rate of Spread (ROS) & Wind direction",
          "Values at risk (domy, linie energetyczne, kempingi)",
          "Recommended staging area & additional resources"
        ]
      },
      {
        title: "Wskaż potrzebne zasoby na zapas",
        desc: "Lepiej zamówić Brush Truck, Water Tender lub wsparcie lotnicze zbyt wcześnie i odwołać je w drodze, niż czekać na nie, gdy pożar obejmie już osiedle."
      },
      {
        title: "Przejmij dowodzenie (Establish Command)",
        desc: "Nadaj zdarzeniu prostą nazwę geograficzną (np. 'Chiliad Command', 'Tongva Command') i wyznacz kanał taktyczny."
      }
    ],
    safety: {
      level: "warning",
      title: "Błąd tunelowego widzenia podczas Size-Up",
      items: [
        "Nie zaczynaj rozwijać linii wężowej, zanim nie rozejrzysz się za zagrożeniem z boku i z tyłu oraz nie nadasz meldunku wstępnego.",
        "Uważaj na napowietrzne linie energetyczne (downed power lines) i ukryte zbiorniki LPG przy zabudowaniach wiejskich w Blaine County."
      ]
    },
    rpExample: {
      title: "Wzorcowy meldunek Size-Up na obrzeżach Grapeseed",
      dispatch: "Dispatch: Engine 18, Brush 18 - zgłoszony dym na polu za stodołami przy Grapeseed Main Street.",
      radio: [
        "Engine 18: „Dispatch, Engine 18 on scene east of Grapeseed Main. Approximately 2 acres of dry grass and brush, moderate rate of spread moving north toward two wooden barns. Light wind from south. Best access via north gravel road. Establishing Grapeseed Command, requesting 2 additional Brush units, 1 Water Tender and LSSD for road closure.”"
      ],
      narrative: [
        "Kierownik załogi Engine 18 nie wjeżdża bezmyślnie w wysoką suchą trawę. Zatrzymuje się na żwirowym zjeździe, ocenia wielkość i kierunek rozwoju.",
        "Jedno krótkie zgłoszenie pozwala Dispatch i pozostałym jednostkom natychmiast zorientować się w skali zagrożenia i obrać właściwy dojazd."
      ],
      rpNote: "Ustrukturyzowany meldunek Size-Up to jedna z najlepiej ocenianych umiejętności lidera zmiany w FiveM RP."
    },
    commonMistakes: [
      "Brak informacji o najlepszym dojeździe (access) i kierunku wiatru w pierwszym meldunku.",
      "Niedoszacowanie powierzchni i zbyt późne zamawianie wody oraz wsparcia lotniczego.",
      "Parkowanie przodem do ognia na wąskiej drodze gruntowej bez możliwości szybkiego odjazdu."
    ],
    relatedIds: ["cat11-organizacja-dowodzenia", "cat11-lces", "cat11-charakterystyka-pozarow-lasow"],
    sourceIds: ["nwcg_lces", "fema_nims", "safd_rp"]
  },
  {
    id: "cat11-organizacja-dowodzenia",
    categoryId: "cat-11",
    code: "11.7",
    title: "Organizacja dowodzenia na pożarze lasu (Wildland ICS)",
    shortTitle: "Organizacja dowodzenia",
    badge: "ICS / NIMS • FEMA",
    standardType: "hybrid",
    tags: ["ICS", "dowodzenie", "IC", "Division", "Unified Command", "Staging", "Air Operations", "Span of Control"],
    summary:
      "Pożary lasów szybko angażują wiele jednostek i służb. System ICS (Incident Command System) pozwala utrzymać kontrolę dzięki podziałowi terenu na sektory geograficzne (Divisions), zachowaniu rozpiętości kierowania (Span of Control 3-7) oraz jasnemu wspólnemu dowództwu (Unified Command).",
    photoId: "command_post",
    basicInfo: [
      "Na małym pożarze trawy dowodzenie sprawuje dowódca pierwszego wozu (Company Officer / IC). Gdy liczba zasobów rośnie (np. kilka wozów Brush, Water Tender, lotnictwo, LSSD/SASPR), dowodzenie przejmuje wyższy oficer (np. Battalion Chief), a teren dzieli się na odcinki zwane Divisions (np. Division Alpha - czoło/lewy bok, Division Bravo - prawy bok).",
      "Podstawową zasadą NIMS/ICS jest zachowanie rozpiętości kierowania (Span of Control): jeden przełożony powinien nadzorować optymalnie 5 (zakres 3-7) podwładnych jednostek lub grup. Chroni to przed przeciążeniem radiowym i utratą kontroli nad bezpieczeństwem ludzi.",
      "Na pożarach rozległych wprowadza się grupy funkcjonalne, np. Structure Group (obrona budynków WUI), Water Supply Group (wahadło cystern), Air Operations (koordynacja zrzutów lotniczych) oraz funkcję Safety Officer (wyłączny nadzór nad bezpieczeństwem i LCES).",
      "Jeżeli pożar wymaga ewakuacji ludności lub zamknięcia dróg stanowych, tworzy się Unified Command (wspólne dowodzenie) SAFD z lokalną policją (LSSD/LSPD/SAHP), Park Rangers (SASPR) oraz wsparciem leśnym (CAL FIRE)."
    ],
    purpose:
      "Zapewnienie przejrzystej struktury dowodzenia, dyscypliny radiowej i bezpiecznej koordynacji wieloagencyjnej podczas małych i dużych pożarów lasów.",
    whenToUse: [
      "Gdy na pożarze roślinności działają co najmniej 2-3 jednostki lub więcej niż jedna służba.",
      "W sytuacji rozciągnięcia linii gaśniczych poza bezpośredni wzrok IC.",
      "Przy konieczności wydzielenia zadań lotniczych, obrony WUI i ewakuacji."
    ],
    equipment: [
      { name: "Pojazd dowódczy / Incident Command Post (ICP)", note: "Ustawiony w bezpiecznej strefie poza dymem i z dobrym zasięgiem radiowym" },
      { name: "Tablica taktyczna i mapa sektorów", note: "Wizualne oznaczanie Divisions, Staging i Safety Zones" },
      { name: "Osobne kanały radiowe (Tactical / Command / Air-to-Ground)", note: "Odciążenie głównego kanału Dispatch" }
    ],
    flowchart: {
      title: "Rozbudowa struktury ICS w miarę wzrostu pożaru",
      nodes: [
        { id: "c1", label: "Pożar początkowy (1-2 wozy)", type: "start", detail: "Pierwszy oficer pełni funkcję IC i prowadzi działania." },
        { id: "c2", label: "Czy liczba jednostek przekracza 5 lub obejmuje wiele służb?", type: "decision", yesTo: "c3", noTo: "c4" },
        { id: "c3", label: "Rozszerz ICS: Divisions / Groups / Unified Command", type: "process", detail: "Wyznacz Safety Officer, Staging i oddzielne kanały radiowe." },
        { id: "c4", label: "Utrzymaj proste dowodzenie bezpośrednie", type: "process", detail: "Wszystkie meldunki i LCES bezpośrednio przez IC." },
        { id: "c5", label: "Czy potrzebne jest wsparcie stanowe (CAL FIRE)?", type: "decision", yesTo: "c6", noTo: "c7" },
        { id: "c6", label: "Włącz CAL FIRE do Unified Command", type: "warning", detail: "Przekaż pełną odprawę sytuacji, kanały i stan załóg." },
        { id: "c7", label: "Stała kontrola ludzi (Accountability) i rotacja", type: "end", detail: "Zapisuj pozycję każdej jednostki do zakończenia akcji." }
      ]
    },
    steps: [
      {
        title: "Utwórz bezpieczny punkt dowodzenia (ICP) i Staging",
        desc: "Wyznacz punkt koncentracji nadjeżdżających jednostek (Staging Area) poza strefą zagrożenia i poza wąskimi drogami dojazdowymi do pożaru."
      },
      {
        title: "Podziel pożar na przejrzyste odcinki (Divisions)",
        desc: "Oznaczaj boki geograficznie lub literowo (Division A, B, Z - zgodnie z ruchem wskazówek zegara od Anchor Point), aby każdy dokładnie wiedział, gdzie ma pracować."
      },
      {
        title: "Wyznacz Safety Officer i śledź obecność (Accountability)",
        desc: "Osoba nadzorująca bezpieczeństwo sprawdza, czy każda grupa ma działające LCES, drogi ewakuacji i kontakt radiowy."
      },
      {
        title: "Utrzymaj Unified Command z innymi służbami",
        desc: "Wspólnie z LSSD/SAHP/SASPR ustal strefy ewakuacji, blokady dróg i przejazdy uprzywilejowane."
      }
    ],
    safety: {
      level: "info",
      title: "Zasada komunikacji w Wildland ICS",
      items: [
        "W przypadku braku łączności z dowódcą sektora wstrzymaj posuwanie się w nieznany teren i wróć do ostatniego bezpiecznego punktu.",
        "Nie duplikuj rozkazów na różnych kanałach - każda jednostka słucha jednego bezpośredniego przełożonego (Unity of Command)."
      ]
    },
    rpExample: {
      title: "Rozszerzenie dowodzenia na pożarze w rejonie Paleto Forest",
      dispatch: "Dispatch: Chiliad Command, w drodze są Brush 12, Engine 14, Water Tender 18, Air Unit oraz dwa patrole LSSD.",
      radio: [
        "Battalion 18: „All units, Battalion 18 assuming Chiliad Command. ICP established at Paleto Lumber parking lot. Staging Area at Highway 1 rest stop. Brush 12 and 18 assigned Division Alpha - west flank. LSSD please link with Command for Unified Command evacuation planning.”"
      ],
      narrative: [
        "Zamiast chaosu radiowego dziesięciu osób jednocześnie, Battalion 18 tworzy prostą strukturę dwóch odcinków i wyznacza bezpieczny punkt Staging.",
        "Współpraca z LSSD przy Unified Command pozwala błyskawicznie zamknąć drogę turystyczną i utrzymać korytarz dla cysterny wahadłowej."
      ],
      rpNote: "W realiach FiveM RP nawet przy 6-10 graczach podział na IC, jeden odcinek gaśniczy i patrol policyjny na blokadzie całkowicie porządkuje rozgrywkę."
    },
    commonMistakes: [
      "Samodzielne podejmowanie akcji przez nowo przybyłe jednostki bez meldunku w Staging i przydziału od IC (tzw. freelancing).",
      "Mieszanie kanałów i mówienie wszystkiego bezpośrednio przez Dispatch podczas dużej akcji.",
      "Brak wyraźnego przekazania dowodzenia (Transfer of Command) przy przyjeździe wyższego oficera."
    ],
    relatedIds: ["cat11-rozpoznanie-wildland", "cat11-wspolpraca-cal-fire", "cat11-wspolpraca-park-rangers"],
    sourceIds: ["fema_nims", "nwcg_lces", "safd_rp"]
  },
  {
    id: "cat11-bezpieczenstwo-10-18",
    categoryId: "cat-11",
    code: "11.8",
    title: "Bezpieczeństwo strażaków (10 Standard Firefighting Orders & 18 Watch Out Situations)",
    shortTitle: "10 Orders / 18 Watch Outs",
    badge: "Bezpieczeństwo • NWCG IRPG",
    standardType: "real",
    tags: ["10 Standard Firefighting Orders", "18 Watch Out Situations", "bezpieczeństwo", "NWCG", "IRPG", "safety"],
    summary:
      "Dwa filary bezpieczeństwa w amerykańskim pożarnictwie leśnym to 10 Standardowych Rozkazów Gaśniczych (10 Standard Firefighting Orders) - zasady bezwzględnie obowiązujące - oraz 18 Sytuacji Ostrzegawczych (18 Watch Out Situations), czyli konkretne znaki alarmowe wymagające natychmiastowego złagodzenia ryzyka.",
    photoId: "wildland_crew_line",
    basicInfo: [
      "10 Standard Firefighting Orders powstało po analizie tragicznych wypadków strażaków leśnych w USA i jest podzielone na trzy bloki: Zachowanie Pożaru (1-3), Bezpieczeństwo Linii Ogniowej (4-6) oraz Kontrola Organizacyjna (7-9) plus kluczowe podsumowanie (10: Fight fire aggressively, having provided for safety first).",
      "18 Watch Out Situations nie jest listą rzeczy 'zakazanych na zawsze' - to konkretne sygnały ostrzegawcze (np. nieprzeprowadzone rozpoznanie, nocny teren, brak łączności, praca na zboczu pod ogniem czy nieprzewidziana zmiana pogody). Każde napotkane 'Watch Out' wymaga zatrzymania się i wdrożenia środka naprawczego (mitigation).",
      "Jeżeli nie da się bezpiecznie rozwiązać napotkanych sytuacji ostrzegawczych, dowódca ma obowiązek wycofać załogę lub odmówić wykonania niebezpiecznego rozkazu (Turn Down Protocol wg NWCG).",
      "W strukturze SAFD Station 18 zasady 10/18 stanowią bezpośrednie uzupełnienie systemu LCES i obowiązują każdego strażaka - od rekruta po dowódcę batalionu."
    ],
    purpose:
      "Utrwalenie kluczowych reguł przeżycia na pożarze lasu oraz nauczenie ratowników wczesnego wykrywania pułapek taktycznych i pogodowych.",
    whenToUse: [
      "Przed każdym wyjściem z pojazdu na teren działań Wildland.",
      "Podczas odprawy przed zmianą odcinka lub przy zmianie pogody.",
      "W momencie pojawienia się niepewności co do drogi odwrotu lub łączności."
    ],
    equipment: [
      { name: "NWCG IRPG (karty 10/18)", note: "Noszony w kieszeni munduru leśnego do szybkiej weryfikacji" },
      { name: "Radiotelefon i gwizdek alarmowy", note: "Szybkie ogłoszenie zagrożenia w dymie i hałasie" },
      { name: "Wildland PPE z Fire Shelter", note: "Obowiązkowe wyposażenie ochronne na linii" }
    ],
    flowchart: {
      title: "Pętla weryfikacji 10 Orders & 18 Watch Outs",
      nodes: [
        { id: "o1", label: "Przed wykonaniem zadania sprawdź teren", type: "start", detail: "Zadaj pytanie: które Watch Out Situations występują?" },
        { id: "o2", label: "Czy wykryto sytuację z listy 18 Watch Outs?", type: "decision", yesTo: "o3", noTo: "o5" },
        { id: "o3", label: "Czy możesz skutecznie złagodzić ryzyko (mitigate)?", type: "decision", yesTo: "o4", noTo: "o6" },
        { id: "o4", label: "Wdróż zabezpieczenia (LCES, zmiana pozycji)", type: "process", detail: "Potwierdź zmianę przez radio z przełożonym." },
        { id: "o5", label: "Działaj zgodnie z 10 Orders", type: "end", detail: "Monitoruj zmiany pogody i zachowania ognia." },
        { id: "o6", label: "Turn Down / Odwrót do Safety Zone", type: "warning", detail: "Bezpieczeństwo ludzi jest zawsze ważniejsze niż teren czy drzewostan." }
      ]
    },
    steps: [
      {
        title: "Blok 1-3: Zachowanie pożaru (Fire Behavior)",
        desc: "1) Zbieraj informacje o pogodzie i prognozach. 2) Wiedz dokładnie, co robi twój pożar przez cały czas. 3) Planuj działania na podstawie obecnego i przewidywanego zachowania ognia."
      },
      {
        title: "Blok 4-6: Bezpieczeństwo linii (Fireline Safety)",
        desc: "4) Zidentyfikuj drogi ewakuacji i strefy bezpieczeństwa (przekaż je każdemu). 5) Wystawiaj obserwatorów (Lookouts) przy potencjalnych zagrożeniach. 6) Zachowaj czujność, spokój, myśl logicznie i działaj zdecydowanie."
      },
      {
        title: "Blok 7-10: Kontrola organizacyjna (Organizational Control)",
        desc: "7) Utrzymuj stałą łączność z załogą, sąsiadami i przełożonymi. 8) Wydawaj jasne instrukcje i sprawdzaj, czy zostały zrozumiane. 9) Utrzymuj kontrolę nad ludźmi. 10) Walcz z ogniem agresywnie - wyłącznie po wcześniejszym zapewnieniu bezpieczeństwa!"
      },
      {
        title: "Wybrane krytyczne Watch Out Situations (1-18)",
        desc: "Zwróć szczególną uwagę na sytuacje najbardziej typowe dla San Andreas i działań w nocy lub kanionach.",
        checklist: [
          "Fire not scouted and sized up (pożar nierozpoznany).",
          "In country not seen in daylight (nieznany teren w nocy).",
          "Safety zones and escape routes not identified.",
          "Unfamiliar with weather and local factors.",
          "Building fireline downhill with fire below.",
          "Wind increases and/or changes direction.",
          "Getting frequent spot fires across line.",
          "Terrain and fuels make escape to safety zones difficult.",
          "Attempting frontal assault on fire.",
          "Unburned fuel between you and the fire."
        ]
      }
    ],
    table: {
      caption: "Podsumowanie 10 Standard Firefighting Orders (NWCG IRPG)",
      headers: ["Grupa", "Nr", "Zasada (skrót)", "Znaczenie praktyczne"],
      rows: [
        ["Fire Behavior", "1-3", "Pogoda, stan ognia, przewidywanie", "Nie działaj w ciemno - zawsze wiedz, jak ogień może przyspieszyć"],
        ["Fireline Safety", "4-6", "Drogi ewakuacji, Lookouts, spokój", "Każdy strażak musi znać wyjście i zachować jasną głowę"],
        ["Organizational", "7-9", "Łączność, jasne rozkazy, kontrola", "Brak radia lub niezrozumiały rozkaz = natychmiastowe zatrzymanie pracy"],
        ["Priority", "10", "Agresywna walka po zapewnieniu bezpieczeństwa", "Najpierw życie i bezpieczeństwo załogi, dopiero potem linia ogniowa"]
      ]
    },
    safety: {
      level: "danger",
      title: "Prawo do odmowy niebezpiecznego rozkazu (Turn Down Protocol)",
      items: [
        "W standardzie NWCG każdy strażak ma prawo i obowiązek zgłosić wątpliwości bezpieczeństwa, jeśli rozkaz narusza 10 Orders lub nie rozwiązuje Watch Out Situations.",
        "Zmęczenie, presja czasu lub chęć 'szybkiego zakończenia w RP' nigdy nie usprawiedliwiają pominięcia strefy bezpieczeństwa."
      ]
    },
    rpExample: {
      title: "Zastosowanie Watch Out #16 i #17 w gęstym chaparralu",
      dispatch: "Dispatch: Division Alpha, prośba o sprawdzenie zgłoszenia o iskrach przeskakujących w rejonie suchego wąwozu.",
      radio: [
        "Brush 18 Leader: „Command, we have three Watch Outs here: frequent spot fires across the line, unburned heavy chaparral between us and the fire, and darkening visibility. Holding off entry until daylight reconnaissance or air drop confirms clear flank.”"
      ],
      narrative: [
        "Lider załogi zauważa, że wejście w nieznany wąwóz o zmroku z niepalonym paliwem poniżej pozycji łamie podstawowe zasady NWCG.",
        "Zamiast brawury zgłasza problem dowódcy i utrzymuje bezpieczną pozycję na wyczyszczonej drodze asfaltowej."
      ],
      rpNote: "Nawiązanie do 10 Orders i Watch Out Situations podczas odpraw lub odmowy ryzykownego manewru pokazuje autentyczną wiedzę amerykańskiego strażaka."
    },
    commonMistakes: [
      "Traktowanie 10 Orders jako 'pustej teorii z akademii', a nie realnej checklisty przed wyjściem w teren.",
      "Praca w nieznanym lesie po zmroku bez rozpoznania terenu w dzień (Watch Out #2).",
      "Kontynuowanie zadania mimo zerwanej łączności z sąsiednim odcinkiem (Watch Out #7)."
    ],
    relatedIds: ["cat11-lces", "cat11-drogi-ewakuacji", "cat11-strefy-bezpieczenstwa"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-lces",
    categoryId: "cat-11",
    code: "11.9",
    title: "System bezpieczeństwa LCES (Lookouts, Communications, Escape Routes, Safety Zones)",
    shortTitle: "LCES",
    badge: "Krytyczne • NWCG IRPG",
    standardType: "real",
    tags: ["LCES", "Lookout", "Communications", "Escape Route", "Safety Zone", "obserwator", "łączność", "droga ewakuacji", "strefa bezpieczeństwa"],
    summary:
      "LCES to podstawowy, sprawdzony system przetrwania w pożarnictwie leśnym (opracowany przez Paula Gleasona i wdrożony w NWCG IRPG). Żadna załoga nie może podjąć pracy na linii ogniowej, dopóki wszystkie cztery filary - Lookouts, Communications, Escape Routes i Safety Zones - nie są ustanowione, sprawdzone i znane każdemu.",
    photoId: "wildland_crew_line",
    schematicId: "lces_wildland",
    basicInfo: [
      "L - Lookouts (Obserwatorzy): wyznaczone, doświadczone osoby ustawione w punkcie dającym szeroką widoczność zarówno pożaru, jak i pracujących strażaków. Muszą wcześnie wykrywać wzrost aktywności ognia, spotting i zmiany wiatru.",
      "C - Communications (Łączność): niezawodny, przetestowany kontakt radiowy między obserwatorem, dowódcą i załogą (plus sygnał zapasowy, np. gwizdek lub klakson pojazdu). Zasada: jeśli nie masz łączności, nie masz LCES.",
      "E - Escape Routes (Drogi ewakuacji): przynajmniej dwie wyznaczone, sprawdzone trasy ucieczki prowadzące od miejsca pracy do strefy bezpieczeństwa. Muszą być znane każdemu ratownikowi, wolne od przeszkód i dostosowane do tempa najsłabszego członka zespołu.",
      "S - Safety Zones (Strefy bezpieczeństwa): miejsca, w których ratownik może przetrwać przejście pożaru bez użycia schronu pożarowego (Fire Shelter) - wolne od paliwa, wystarczająco duże i osłonięte od promieniowania i konwekcji cieplnej."
    ],
    purpose:
      "Stworzenie nienaruszalnego systemu wczesnego ostrzegania i bezpiecznej ucieczki dla każdej załogi pracującej w terenie leśnym i WUI.",
    whenToUse: [
      "Obowiązkowo przed rozpoczęciem jakichkolwiek działań naziemnych na każdym pożarze lasu, zarośli lub trawy.",
      "Za każdym razem, gdy załoga przemieszcza się w nowy sektor - LCES musi 'podróżować' razem z ludźmi.",
      "W trakcie ochrony zabudowań (WUI), aby strażacy nie zostali uwięzieni na prywatnych posesjach."
    ],
    equipment: [
      { name: "Lornetka i radiotelefon dla obserwatora (Lookout)", note: "Stałe połączenie głosowe z zespołem i IC" },
      { name: "Taśma sygnalizacyjna (flagging)", note: "Oznaczanie przebiegu Escape Routes w gęstym lesie" },
      { name: "Sprawdzony kanał taktyczny i sygnalizator dźwiękowy", note: "Zapasowy sposób alarmowania w dymie i hałasie" }
    ],
    flowchart: {
      title: "Weryfikacja LCES przed wejściem na odcinek (Go / No-Go)",
      nodes: [
        { id: "l1", label: "Przydzielenie odcinka pracy (Division / Task)", type: "start", detail: "Każdy strażak sprawdza 4 filary LCES." },
        { id: "l2", label: "Czy Lookout widzi jednocześnie ogień i załogę?", type: "decision", yesTo: "l3", noTo: "l6" },
        { id: "l3", label: "Czy łączność (C) została przetestowana na żywo?", type: "decision", yesTo: "l4", noTo: "l6" },
        { id: "l4", label: "Czy Escape Routes (E) prowadzą do potwierdzonej Safety Zone (S)?", type: "decision", yesTo: "l5", noTo: "l6" },
        { id: "l5", label: "LCES AKTYWNE - zezwolenie na pracę", type: "end", detail: "Przekaż potwierdzenie przez radio i aktualizuj w miarę przesuwania linii." },
        { id: "l6", label: "STOP - BRAK LCES!", type: "warning", detail: "Zakaz rozpoczęcia działań do czasu uzupełnienia brakującego filaru." }
      ]
    },
    steps: [
      {
        title: "Ustaw obserwatora (Lookout)",
        desc: "Wybierz osobę spostrzegawczą, która umie ocenić zachowanie ognia. Jeśli teren zasłania widoczność, ustaw dwóch obserwatorów (np. w górnej części kanionu i na boku)."
      },
      {
        title: "Przetestuj łączność (Communications)",
        desc: "Wykonaj realny test radiowy (radio check) przed wejściem w dym lub zagłębienie terenu - pamiętaj o 'martwych strefach' w kanionach (dead spots)."
      },
      {
        title: "Przejdź i oceń drogi ewakuacji (Escape Routes)",
        desc: "Upewnij się, że trasa nie jest zagrodzona płotem, przepaścią ani gęstymi zaroślami. Przekaż czas potrzebny na dotarcie do strefy bezpieczeństwa (uwzględnij ciężar sprzętu)."
      },
      {
        title: "Potwierdź strefę bezpieczeństwa (Safety Zone)",
        desc: "Zawsze weryfikuj, że wybrane miejsce jest realnie wolne od paliwa i wystarczająco duże - parking asfaltowy, duże pole orne lub szeroki wypalony teren (black)."
      }
    ],
    table: {
      caption: "Cztery filary LCES - szybka checklista przed startem",
      headers: ["Litera", "Element", "Kluczowe pytanie kontrolne", "Zasada bezpieczeństwa"],
      rows: [
        ["L", "Lookouts", "Czy ktoś cały czas patrzy na ogień, wiatr i załogę?", "Lookout nie kopie i nie trzyma linii - jego jedyne zadanie to obserwacja"],
        ["C", "Communications", "Czy każdy słyszy sygnał alarmowy za pierwszym razem?", "Brak potwierdzenia radiowego = wstrzymaj pracę"],
        ["E", "Escape Routes", "Czy mamy min. dwie znane, drożne drogi ucieczki?", "Oznacz taśmą, unikaj ścieżek pod górę do dymu"],
        ["S", "Safety Zones", "Czy przeżyjemy tam bez użycia Fire Shelter?", "Min. zasada 4× wysokość płomienia (+ poprawka na wiatr i stok!)"]
      ]
    },
    safety: {
      level: "danger",
      title: "LCES musi działać jednocześnie",
      items: [
        "Posiadanie świetnej strefy bezpieczeństwa nic nie daje bez drożnej drogi ewakuacji i obserwatora, który odpowiednio wcześnie krzyknie 'uciekamy!'.",
        "Gdy grupa przesuwa się wzdłuż linii ogniowej, poprzednie Escape Routes mogą przestać być aktualne - LCES trzeba cyklicznie odnawiać."
      ]
    },
    rpExample: {
      title: "Potwierdzenie LCES na zboczu przed atakiem flankowym",
      dispatch: "Dispatch: Division Alpha, potwierdźcie gotowość LCES przed rozpoczęciem budowy linii ręcznej.",
      radio: [
        "Division Alpha: „Command, LCES is in place for Division Alpha. Lookout is Firefighter Miller on the north rock outcrop with visual on fire and crew. Radio check good on Tac 2, air horn backup. Primary escape route follows the creek trail north; secondary downhill to paved turnout. Safety Zone confirmed - wide asphalt parking lot west of the highway.”"
      ],
      narrative: [
        "Każdy z członków załogi zna imię obserwatora, ma sprawdzony kanał taktyczny i wie, dokąd pobiec na wypadek nagłego skrętu wiatru.",
        "Dopiero po krótkim potwierdzeniu przez radio zespół rozpoczyna pracę z narzędziami ręcznymi i linią wężową."
      ],
      rpNote: "Krótki meldunek LCES to absolutny znak rozpoznawczy profesjonalnego odgrywania straży pożarnej w USA (NWCG/CAL FIRE)."
    },
    commonMistakes: [
      "Wyznaczanie obserwatora, który jednocześnie obsługuje prądownicę i traci z oczu cały front pożaru.",
      "Niezgłoszenie zmiany strefy bezpieczeństwa, kiedy załoga odeszła 500 metrów dalej w głąb lasu.",
      "Traktowanie wąskiej żwirowej ścieżki z wysokimi krzewami po obu stronach jako 'strefy bezpieczeństwa'."
    ],
    relatedIds: ["cat11-drogi-ewakuacji", "cat11-strefy-bezpieczenstwa", "cat11-bezpieczenstwo-10-18", "cat11-sprzet-lesny"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-drogi-ewakuacji",
    categoryId: "cat-11",
    code: "11.10",
    title: "Drogi ewakuacji (Escape Routes)",
    shortTitle: "Drogi ewakuacji",
    badge: "LCES • NWCG IRPG",
    standardType: "real",
    tags: ["escape route", "droga ewakuacji", "ewakuacja załogi", "trigger point", "deployment site", "zapas czasu"],
    summary:
      "Droga ewakuacji (Escape Route) to wcześniej wyznaczona i sprawdzona trasa łącząca pozycję pracy strażaków ze strefą bezpieczeństwa. Kluczowe są: wyznaczenie punktu wyzwolenia odwrotu (Trigger Point), unikanie biegu pod górę z ciężkim sprzętem oraz stałe dostosowanie trasy do tempa marszu całej grupy.",
    photoId: "wildland_crew_line",
    basicInfo: [
      "Zawsze staraj się mieć minimum dwie drogi ewakuacji - jedną główną (primary) i jedną zapasową (secondary) na wypadek, gdyby główną odciął ogień, spadające drzewo lub dym.",
      "Kluczowym pojęciem jest Trigger Point (punkt wyzwolenia decyzji): konkretny obiekt w terenie (np. zakręt drogi, rzeka, grzbiet, linia drzew), którego przekroczenie przez ogień oznacza natychmiastowe rozpoczęcie odwrotu bez czekania na dodatkowe dyskusje.",
      "Wybierając trasę ucieczki pamiętaj o realnej fizjologii: ciężki plecak, hełm, buty i zmęczenie drastycznie spowalniają tempo pod górę, w gęstym dymie i na luźnych kamieniach. Zawsze licz czas marszu z dużym zapasem bezpieczeństwa.",
      "W ekstremalnej sytuacji podczas ucieczki przed nadciągającym ogniem rozważ zrzucenie ciężkiego sprzętu (narzędzia, plecaki, ale ZACHOWAJ hełm, rękawice, radiotelefon, wodę i Fire Shelter!)."
    ],
    purpose:
      "Zapewnienie szybkiego, niezakłóconego odwrotu całej załogi zanim czoło pożaru lub gęsty dym zamkną dostęp do strefy bezpieczeństwa.",
    whenToUse: [
      "Podczas każdego planowania LCES przed rozpoczęciem pracy w terenie.",
      "Przy zmianie sektora pracy lub wjeździe pojazdem na drogi gruntowe i leśne.",
      "Po usłyszeniu sygnału od obserwatora lub przekroczeniu Trigger Point."
    ],
    equipment: [
      { name: "Taśma sygnalizacyjna (flagging tape)", note: "Wyraźne oznaczenie trasy w gęstym lesie i w warunkach dymu" },
      { name: "Latarka czołowa (headlamp)", note: "Widoczność na drodze ucieczki o zmierzchu i w nocy" },
      { name: "Fire Shelter (zawsze przy ciele!)", note: "Ostatnia deska ratunku, nigdy nie porzucaj podczas odwrotu" }
    ],
    flowchart: {
      title: "Zarządzanie drogą ewakuacji i Trigger Point",
      nodes: [
        { id: "e1", label: "Wyznacz główną i zapasową Escape Route", type: "start", detail: "Trasa musi być przejściowa i znana wszystkim." },
        { id: "e2", label: "Ustal Trigger Point", type: "process", detail: "Kiedy ogień przekroczy punkt X → natychmiastowy odwrót." },
        { id: "e3", label: "Czy ogień przekroczył Trigger Point / zmienia się wiatr?", type: "decision", yesTo: "e4", noTo: "e5" },
        { id: "e4", label: "Natychmiastowy odwrót do Safety Zone", type: "warning", detail: "Utrzymuj grupę razem, w razie potrzeby zrzuć ciężkie narzędzia (zachowaj Fire Shelter i radio)." },
        { id: "e5", label: "Uaktualniaj czas dotarcia w miarę przesuwania pracy", type: "end", detail: "Nie odchodź dalej, niż zdążysz wrócić." }
      ]
    },
    steps: [
      {
        title: "Oceń trasę pod kątem przeszkód",
        desc: "Sprawdź, czy na trasie nie ma ogrodzeń z drutu kolczastego, stromych uskoków, gęstego chaparralu ani powalonych pni."
      },
      {
        title: "Unikaj odwrotu w górę stromego stoku i w dym",
        desc: "Ogień biegnie pod górę szybciej niż człowiek. Jeśli to możliwe, kieruj trasę w bok zbocza lub ku już spalonemu terenowi (black)."
      },
      {
        title: "Ustal jasny sygnał i zasadę zwartości zespołu",
        desc: "Wszyscy muszą znać tempo najwolniejszego strażaka (zwykle nie wolno rozdzielać załogi podczas ucieczki)."
      },
      {
        title: "Zostaw miejsce na zawrócenie wozów",
        desc: "Podczas ochrony WUI i jazdy drogami gruntowymi zawsze parkuj przodem do kierunku ucieczki (backed in / nose out), aby nie tracić cennych minut na manewry w dymie."
      }
    ],
    safety: {
      level: "danger",
      title: "Co zrobić, gdy trasa jest zbyt długa lub odcięta",
      items: [
        "W przypadku realnego wyprzedzenia przez ogień (entrapment risk) zrzuć piłę i ciężkie narzędzia, ale ZAWSZE zabierz Fire Shelter, radio, wodę i PPE.",
        "Nie uruchamiaj spóźnionego odwrotu na ostatnią sekundę - bezpieczny czas wyjścia musi być ustalony wcześniej jako Trigger Point."
      ]
    },
    rpExample: {
      title: "Ogłoszenie Trigger Point i kontrolowany odwrót",
      dispatch: "Dispatch: Division Bravo, obserwator zgłasza dojście ognia do wyschniętego koryta rzeki.",
      radio: [
        "Lookout 2: „Division Bravo, fire just crossed the creek bed - Trigger Point reached! Begin escape route immediately!”",
        "Division Bravo: „Copy! All crew drop hand tools, grab shelters and radios, move together down the flagged trail to the asphalt turnout. Report headcount upon arrival.”"
      ],
      narrative: [
        "Ponieważ załoga wcześniej ustaliła wyschnięte koryto jako Trigger Point, nikt nie dyskutuje ani nie traci czasu na 'jeszcze chwilę gaszenia'.",
        "Ratownicy zwartą grupą schodzą oznaczoną ścieżką do asfaltowego parkingu i natychmiast meldują kompletny stan osobowy (PAR)."
      ],
      rpNote: "Dodanie krótkiej komendy 'PAR complete - all crew safe at Safety Zone' świetnie domyka scenę ewakuacji w RP."
    },
    commonMistakes: [
      "Wyznaczanie drogi ewakuacji, której nikt z załogi nigdy wcześniej nie widział na żywo.",
      "Brak ustalonego Trigger Point i zwlekanie z odwrotem 'jeszcze tylko 2 minuty'.",
      "Parkowanie pojazdów tak, że uniemożliwiają szybkie zawrócenie lub przejazd innym jednostkom."
    ],
    relatedIds: ["cat11-lces", "cat11-strefy-bezpieczenstwa", "cat11-bezpieczenstwo-10-18"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-strefy-bezpieczenstwa",
    categoryId: "cat-11",
    code: "11.11",
    title: "Strefy bezpieczeństwa (Safety Zones)",
    shortTitle: "Strefy bezpieczeństwa",
    badge: "LCES • NWCG 4× Flame Height",
    standardType: "real",
    tags: ["safety zone", "strefa bezpieczeństwa", "4x flame height", "radiant heat", "convective heat", "black", "parking", "deployment site"],
    summary:
      "Strefa bezpieczeństwa (Safety Zone) to obszar, w którym ratownicy mogą bezpiecznie przetrwać przejście pożaru bez rozkładania schronu pożarowego (Fire Shelter). Zgodnie z NWCG IRPG podstawowym punktem odniesienia przy samym promieniowaniu cieplnym jest odstęp minimum 4× wysokość płomienia - a przy wietrze i na stoku znacznie większy!",
    photoId: "wui_structure_protection",
    basicInfo: [
      "Zasada NWCG '4× flame height' (minimum czterokrotna wysokość płomienia jako promień odstępu od otaczającego paliwa) stanowi klasyczny punkt wyjścia dla ochrony wyłącznie przed promieniowaniem cieplnym (radiant heat) na płaskim terenie i bez silnego wiatru.",
      "Gdy jednak w grę wchodzi silny wiatr, nachylenie zbocza (slope) lub gorące prądy konwekcyjne (convective heat), bezpieczna odległość musi być znacznie większa! Dlatego współczesne wytyczne NWCG podkreślają, że w chaparralu lub w koronach drzew bezpieczne strefy muszą być naprawdę rozległe (np. duże parkingi centrów handlowych, pola orne, szerokie plaże, betonowe place bez suchej roślinności).",
      "Najlepsze strefy bezpieczeństwa to m.in. duże utwardzone parkingi z dala od drzew i aut, szerokie, wypalone już do cna powierzchnie (the black - jeśli nie grozi ponowny zapłon), szerokie koryta wodne lub rozległe tereny pozbawione paliwa.",
      "Uwaga: strefa bezpieczeństwa to NIE jest miejsce rozłożenia schronu pożarowego (deployment site). Deployment site to rozwiązanie ostatniej szansy, gdy strefa bezpieczeństwa nie jest już osiągalna."
    ],
    purpose:
      "Właściwy dobór rozmiaru i lokalizacji stref bezpieczeństwa (Safety Zones) zapewniających realne przetrwanie załogi bez ciężkich poparzeń lub zatrucia gorącym powietrzem.",
    whenToUse: [
      "Zawsze podczas wyznaczania LCES przed wejściem na linię ogniową lub w strefę WUI.",
      "Przy szybkim wzroście wysokości płomieni (np. po wejściu ognia w gęsty chaparral lub korony drzew).",
      "Podczas odpraw i wyznaczania punktów zbiórki ewakuacyjnej dla załóg."
    ],
    equipment: [
      { name: "Dalmierz lub szacunkowa ocena wysokości płomienia", note: "Porównuj płomienie z wysokością drzew lub pojazdów" },
      { name: "Pojazdy pożarnicze (osłona taktyczna)", note: "Mogą dać częściowe schronienie, lecz ich opony i szyby nie są odporne na ekstremalne ciepło" },
      { name: "Mapa lotnicza / satelitarna terenu", note: "Wskazanie dużych placów, łąk wykoszonych i stref 'black'" }
    ],
    flowchart: {
      title: "Weryfikacja przydatności Safety Zone",
      nodes: [
        { id: "sz1", label: "Kandydat na strefę bezpieczeństwa", type: "start", detail: "Sprawdź powierzchnię, rodzaj podłoża i otoczenie." },
        { id: "sz2", label: "Czy obszar jest wolny od palnego paliwa i budynków?", type: "decision", yesTo: "sz3", noTo: "sz6" },
        { id: "sz3", label: "Czy odstęp od płomieni wynosi min. 4× wysokość płomienia?", type: "decision", yesTo: "sz4", noTo: "sz6" },
        { id: "sz4", label: "Czy uwzględniono poprawkę na wiatr i stok (konwekcja)?", type: "decision", yesTo: "sz5", noTo: "sz6" },
        { id: "sz5", label: "Zatwierdzona Safety Zone", type: "end", detail: "Przekaż lokalizację wszystkim załogom i zaznacz na mapie." },
        { id: "sz6", label: "Odrzuć lub powiększ strefę!", type: "warning", detail: "To miejsce nie chroni przed promieniowaniem i gorącym podmuchem." }
      ]
    },
    steps: [
      {
        title: "Usuń paliwo ze środka wyobrażonej strefy",
        desc: "Strefa nie może zawierać suchych krzewów, wysokich traw, drewnianych szop, stert gałęzi ani zbiorników LPG."
      },
      {
        title: "Zastosuj regułę 4× wysokość płomienia (jako minimum)",
        desc: "Przykładowo: dla płomieni o wysokości 10 m w zaroślach (ok. 30 stóp) minimalna odległość od ściany ognia na płaskim terenie bez wiatru wynosi ok. 40 m (czyli średnica koła ok. 80 m!)."
      },
      {
        title: "Uwzględnij stok i wiatr (Convective Heat)",
        desc: "Pamiętaj, że strefa położona powyżej ognia na stoku albo po stronie zawietrznej (downwind) potrzebuje znacznie większego bufora niż płaski teren."
      },
      {
        title: "Rozważ 'The Black' jako strefę dynamiczną",
        desc: "Często najpewniejszą strefą jest już wypalony do czysta obszar za linią ognia - pod warunkiem braku niepalonych wysp paliwa i spadających spalonych drzew."
      }
    ],
    table: {
      caption: "Przykładowy przelicznik minimalnego promienia Safety Zone (zasada 4× NWCG - tylko teren płaski, bez silnego wiatru!)",
      headers: ["Typ ognia", "Szacowana wys. płomienia", "Min. odstęp (promień 4×)", "Uwaga przy wietrze / stoku"],
      rows: [
        ["Niska trawa", "1-2 m (3-6 ft)", "4-8 m", "Przy silnym wietrze powiększ 2-3×"],
        ["Gęsty chaparral", "6-9 m (20-30 ft)", "24-36 m", "Potrzebny duży parking / szerokie pole (śr. 60-100+ m)"],
        ["Pożar koronowy", "15-30 m (50-100 ft)", "60-120 m", "W wąskim kanionie praktycznie niemożliwe - ewakuuj z wyprzedzeniem"]
      ]
    },
    safety: {
      level: "danger",
      title: "Kiedy miejsce NIE jest strefą bezpieczeństwa",
      items: [
        "Wąska droga asfaltowa otoczona po obu stronach wysokim chaparralem nie spełnia zasady 4× wysokości płomienia.",
        "Przełęcz (saddle), ślepy kanion i szczyt żlebu to miejsca koncentracji ciepła, a nie strefy bezpieczeństwa.",
        "Zasada 4× dotyczy WYŁĄCZNIE promieniowania cieplnego na płaskim terenie - nigdy nie zakładaj, że wystarczy na stromym stoku po stronie zawietrznej!"
      ]
    },
    rpExample: {
      title: "Dobór Safety Zone podczas pożaru wzgórz nad Paleto Bay",
      dispatch: "Dispatch: Unit 18, gdzie wyznaczacie Safety Zone dla załóg z północnego odcinka?",
      radio: [
        "Battalion 18: „Division Alpha, that dirt clearing is too small for 25-foot chaparral flames - fails the 4x rule with this wind. Relocate Safety Zone to the Paleto Supermarket asphalt lot south of the highway.”"
      ],
      narrative: [
        "Dowódca odrzuca niewielką leśną polanę, ponieważ wysokie płomienie z krzewów i silny wiatr z łatwością przegrzałyby jej środek.",
        "Za strefę bezpieczeństwa wyznacza duży, pozbawiony roślinności parking sklepu przy autostradzie."
      ],
      rpNote: "Świadome przytoczenie zasady 4× wysokość płomienia z poprawką na wiatr i stok świetnie pokazuje profesjonalizm w RP."
    },
    commonMistakes: [
      "Mylenie strefy bezpieczeństwa (Safety Zone) z miejscem ostatniego ratunku (Deployment Site dla Fire Shelter).",
      "Branie pod uwagę samej szerokości jezdni bez oceny wysokości sąsiednich krzewów i drzew.",
      "Zapominanie o zaparkowanych autach z paliwem lub butlach gazowych w sąsiedztwie wybranej strefy."
    ],
    relatedIds: ["cat11-lces", "cat11-drogi-ewakuacji", "cat11-sprzet-lesny"],
    sourceIds: ["nwcg_lces", "calfire"]
  },
  {
    id: "cat11-wspolpraca-cal-fire",
    categoryId: "cat-11",
    code: "11.12",
    title: "Współpraca z CAL FIRE (w RP: stanowe wsparcie leśne)",
    shortTitle: "Współpraca z CAL FIRE",
    badge: "Wsparcie • CAL FIRE / Hybrid RP",
    standardType: "hybrid",
    tags: ["CAL FIRE", "air tanker", "retardant", "helitanker", "hand crew", "dozer", "stanowe wsparcie leśne", "Mutual Aid"],
    summary:
      "W Kalifornii główne działania na dużych pożarach terenów nieleśnych i leśnych wspiera lub przejmuje stanowa agencja CAL FIRE (California Department of Forestry and Fire Protection). W realiach FiveM RP San Andreas jej odpowiednikiem jest stanowe wsparcie leśne / Wildland Mutual Aid.",
    photoId: "wildland_air_drop",
    basicInfo: [
      "CAL FIRE dysponuje wyspecjalizowanymi zasobami niedostępnymi w standardowym wyposażeniu miejskich remiz: samolotami gaśniczymi (Air Tankers zrzucającymi środek opóźniający - retardant), śmigłowcami (Helitankers), ciężkimi spychaczami (Dozers) oraz 15-20-osobowymi pieszymi brygadami leśnymi (Hand Crews).",
      "Współpraca na styku miejskich jednostek (jak SAFD Station 18) i sił stanowych opiera się na Unified Command oraz wspólnym standardzie ICS/NIMS. Dzięki temu nie dochodzi do dublowania rozkazów ani konfliktów radiowych.",
      "Kluczowym elementem bezpieczeństwa podczas zrzutów lotniczych jest strefa pod zrzutem: woda lub retardant spadający z samolotu czy śmigłowca ma potężną masę - może połamać gałęzie, przewrócić ludzi i zniszczyć pojazdy.",
      "W warunkach serwera RP (gdzie graczy grających CAL FIRE może nie być lub są aktywni jako osobna frakcja/podjednostka), wsparcie lotnicze lub ciężki sprzęt można realistycznie odgrywać poprzez dyspozycję Dispatch lub koordynację z aktywnymi jednostkami stanowymi."
    ],
    purpose:
      "Skuteczna integracja sił miejskich/powiatowych SAFD z wyspecjalizowanym wsparciem stanowym i lotniczym na dużych pożarach lasów i WUI.",
    whenToUse: [
      "Kiedy pożar przekracza możliwości początkowych sił SAFD (initial attack) lub wchodzi w fazy dużego frontu / pożaru koronowego.",
      "Gdy wymagana jest budowa szerokich pasów przeciwpożarowych spychaczami lub zrzuty lotnicze (Air Drops).",
      "W ramach planów wzajemnej pomocy (Mutual Aid) na terenie Blaine County i Mount Chiliad."
    ],
    equipment: [
      { name: "Środki łączności z Air Attack / Ground Contacts", note: "Wyznaczony kanał Air-to-Ground (bezpieczne naprowadzanie zrzutów)" },
      { name: "Panel identyfikacyjny / dym sygnalizacyjny", note: "Wyraźne wskazanie pozycji naziemnych załóg pilotom" },
      { name: "Tablica Unified Command / ICS 201", note: "Szybkie przekazanie sytuacji taktycznej nadjeżdżającemu oficerowi CAL FIRE" }
    ],
    flowchart: {
      title: "Koordynacja ze wsparciem stanowym / lotniczym",
      nodes: [
        { id: "cf1", label: "Pożar przekracza możliwości Initial Attack", type: "start", detail: "Rosnący front, spotting lub teren niedostępny dla wozów." },
        { id: "cf2", label: "Żądaj wsparcia CAL FIRE przez Dispatch", type: "process", detail: "Podaj typ terenu, dostęp dla spychaczy, zagrożone WUI i kierunek wiatru." },
        { id: "cf3", label: "Czy planowany jest zrzut lotniczy (Air Drop)?", type: "decision", yesTo: "cf4", noTo: "cf5" },
        { id: "cf4", label: "Oczyść strefę zrzutu i potwierdź przez radio!", type: "warning", detail: "Odsłoń załogi, wskaż lokalizację przeszkód (linie energetyczne)." },
        { id: "cf5", label: "Utwórz Unified Command i zintegruj zadania", type: "process", detail: "SAFD skupia się np. na WUI, CAL FIRE na froncie leśnym." },
        { id: "cf6", label: "Monitoruj skuteczność i aktualizuj granice sektorów", type: "end", detail: "Stała wymiana informacji o linii ognia i spottingu." }
      ]
    },
    steps: [
      {
        title: "Wcześnie zgłoś potrzebę wsparcia stanowego",
        desc: "Samoloty gaśnicze i ciężkie spychacze potrzebują czasu na mobilizację i dolot - poproś o nie już w trakcie rozszerzonego Size-Up."
      },
      {
        title: "Przygotuj czytelny briefing (ICS 201)",
        desc: "Po przybyciu dowódcy stanowego przekaż: aktualny rozmiar, rozmieszczenie wszystkich ludzi, działające LCES, czynne strefy WUI oraz zagrożenia lotnicze (kable, maszty, drony!)."
      },
      {
        title: "Zachowaj bezwzględne bezpieczeństwo pod zrzutem lotniczym",
        desc: "Gdy pilot zapowiada zrzut retardantu lub wody, natychmiast wycofaj piesze załogi poza wyznaczony korytarz. Jeśli ktoś nie zdąży się odsunąć: połóż się twarzą w dół, stopami w stronę nadlatującego samolotu, trzymając narzędzia równolegle do ziemi z dala od głowy."
      },
      {
        title: "Zabezpiecz przestrzeń powietrzną przed dronami",
        desc: "Każdy prywatny dron nad pożarem zmusza do natychmiastowego uziemienia samolotów i śmigłowców gaśniczych ('If you fly, we can't'). Poproś policję o reakcję."
      }
    ],
    safety: {
      level: "warning",
      title: "Bezpieczeństwo pod zrzutami (Retardant / Water Drops)",
      items: [
        "Bezpośrednie trafienie strumieniem wody z helikoptera lub retardantu z samolotu może spowodować ciężkie obrażenia i powalić duże drzewa.",
        "Po zrzucie różowego retardantu nawierzchnia drogi i skały stają się bardzo śliskie - zachowaj ostrożność przy jeździe i marszu."
      ]
    },
    rpExample: {
      title: "Naprowadzenie zrzutu Air Tanker na grań nad Tongva Hills",
      dispatch: "Dispatch: Tongva Command, CAL FIRE Air Tanker 72 oraz Helitanker 405 mają ETA 4 minuty na strefę ognia.",
      radio: [
        "Tongva Command: „Air Attack, Tongva Command. We have high-voltage power lines on the south ridge. All SAFD ground crews are clear of the west flank. Requesting retardant drop along the ridgeline above the homes.”",
        "Air Attack (RP/Dispatch): „Copy Command, Tanker 72 inbound west-to-east for ridgeline retardant drop - keep all ground units clear.”"
      ],
      narrative: [
        "SAFD wcześnie ostrzega pilota o linii wysokiego napięcia i potwierdza wyprowadzenie ludzi z korytarza zrzutu.",
        "Po zrzucie załogi mogą bezpiecznie wzmocnić linię obrony bezpośrednio przed domami w strefie WUI."
      ],
      rpNote: "Nawet jeśli wsparcie lotnicze odgrywane jest narracyjnie (bez fizycznego modelu samolotu), koordynacja radiowa i opróżnienie strefy zrzutu świetnie wzbogacają akcję RP."
    },
    commonMistakes: [
      "Wzywanie lotnictwa w ostatniej chwili, gdy pożar już trawi osiedle.",
      "Niewskazanie przeszkód lotniczych (linie wysokiego napięcia, maszty radiowe, nielegalne drony).",
      "Pozostawianie pieszych strażaków dokładnie na linii przelotu zrzutu wody lub retardantu."
    ],
    relatedIds: ["cat11-organizacja-dowodzenia", "cat11-rodzaje-pozarow-roslinnosci", "cat11-ochrona-zabudowan-wui"],
    sourceIds: ["calfire", "nwcg_lces", "fema_nims", "safd_rp"]
  },
  {
    id: "cat11-wspolpraca-park-rangers",
    categoryId: "cat-11",
    code: "11.13",
    title: "Współpraca z Park Rangers (np. SASPR w realiach serwera RP)",
    shortTitle: "Współpraca z Park Rangers",
    badge: "Wieloagencyjne • Hybrid RP",
    standardType: "rp",
    tags: ["Park Rangers", "SASPR", "San Andreas State Park Rangers", "szlaki", "ewakuacja turystów", "regulamin serwera", "Unified Command"],
    summary:
      "Podczas pożarów lasów na terenach parków stanowych i rezerwatów kluczowym partnerem SAFD są Park Rangers (w realiach serwera RP np. SASPR - San Andreas State Park Rangers). Zakres ich uprawnień i udziału zależy zawsze od obowiązującego regulaminu serwera RP.",
    photoId: "wildland_crew_line",
    basicInfo: [
      "Park Rangers posiadają bezcenną wiedzę lokalną: znają ukryte szlaki turystyczne, kempingi, miejsca bez zasięgu, źródełka, mostki o ograniczonej nośności oraz punkty, w których mogą przebywać turyści lub myśliwi.",
      "W sytuacjach kryzysowych Rangers najczęściej odpowiadają za: zamykanie wejść na szlaki i parkingów leśnych, ewakuację turystów i obozowisk, zabezpieczenie dochodzenia w sprawie przyczyny pożaru (podpalenie, nieugaszone ognisko) oraz eskortowanie wozów SAFD po wąskich drogach terenowych.",
      "W realiach FiveM RP (np. frakcja SASPR) zakres kompetencji, kanały radiowe oraz możliwość prowadzenia drobnego gaszenia wstępnego lub patrolu przez Rangersów muszą być bezwzględnie zgodne z aktualnym regulaminem serwera i ustaleniami międzyfrakcyjnymi.",
      "Podobnie jak w przypadku policji (LSPD/LSSD/SAHP), SAFD zachowuje pełną odpowiedzialność za taktykę gaśniczą i bezpieczeństwo pożarowe, współpracując z Park Rangers w ramach Unified Command."
    ],
    purpose:
      "Wykorzystanie lokalnej wiedzy Park Rangers do bezpiecznego dostępu, skutecznej ewakuacji turystów i ochrony dowodów przyczyny pożaru.",
    whenToUse: [
      "Przy każdym pożarze lasu lub poszukiwaniu osób na terenie parków stanowych, szlaków Mount Chiliad, Raton Canyon i okolic Paleto Forest.",
      "Gdy istnieje podejrzenie podpalenia lub nielegalnego ogniska (konieczność zabezpieczenia śladów).",
      "Podczas zamykania szlaków i pól biwakowych przed nadchodzącym frontem ognia."
    ],
    equipment: [
      { name: "Wspólna mapa szlaków i kempingów", note: "Szybkie wskazanie odciętych obozowisk i punktów poboru wody" },
      { name: "Wspólny kanał koordynacyjny (Interagency Tac)", note: "Porozumienie bez przeciążania kanału taktycznego SAFD" },
      { name: "Zestaw zabezpieczenia miejsca (taśma, zdjęcia)", note: "Współpraca przy dochodzeniu pożarowym (Arson/Origin Investigation)" }
    ],
    flowchart: {
      title: "Podział ról SAFD i Park Rangers (SASPR)",
      nodes: [
        { id: "pr1", label: "Pożar na terenie parku / szlaku turystycznego", type: "start", detail: "Potwierdź obecność SASPR na częstotliwości koordynacyjnej." },
        { id: "pr2", label: "Włącz Rangersów do Unified Command", type: "process", detail: "Uwzględnij aktualne zasady regulaminu serwera RP." },
        { id: "pr3", label: "Rangers: zamknięcie szlaków, ewakuacja i pilotowanie wozów", type: "process", detail: "SAFD: taktyka gaśnicza, LCES i obrona mienia." },
        { id: "pr4", label: "Czy jest podejrzenie podpalenia / ogniska?", type: "decision", yesTo: "pr5", noTo: "pr6" },
        { id: "pr5", label: "Ogranicz deptanie strefy źródła ognia (Origin Area)", type: "warning", detail: "Zabezpiecz teren dla śledczych pożarowych / Rangersów." },
        { id: "pr6", label: "Wspólne podsumowanie i odbiór terenu po Mop-Up", type: "end", detail: "Decyzja o ponownym otwarciu szlaków po wykluczeniu zagrożeń." }
      ]
    },
    steps: [
      {
        title: "Skontaktuj się z SASPR już w fazie Size-Up",
        desc: "Poproś o informacje o aktualnej liczbie turystów na szlakach, stanie dróg gruntowych oraz punktach z wodą w okolicy."
      },
      {
        title: "Wykorzystaj eskortę terenową",
        desc: "Rangers w lekkich pojazdach 4x4 mogą sprawdzić stan mostów i szerokość przejazdu przed wjazdem ciężkiego wozu Type 3 lub Water Tender."
      },
      {
        title: "Zadbaj o ochronę miejsca powstania pożaru (Point of Origin)",
        desc: "Jeśli istnieje podejrzenie nielegalnego ogniska lub celowego podpalenia, ogranicz ruch pojazdów i narzędzi w bezpośrednim punkcie startu ognia (zgodnie z zasadą zachowania dowodów)."
      },
      {
        title: "Respektuj kompetencje i regulamin serwera",
        desc: "Nie narzucaj Rangersom zadań czysto gaśniczych wymagających SCBA czy linii ogniowych, jeśli nie jest to przewidziane w regulaminie serwera RP."
      }
    ],
    safety: {
      level: "info",
      title: "Wymóg zgodności z regulaminem serwera RP",
      items: [
        "Rola, liczebność i dopuszczalne wyposażenie frakcji SASPR (lub innej jednostki Park Rangers) zależą zawsze od aktualnego regulaminu danego serwera FiveM RP.",
        "Rangersi prowadzący ewakuację pieszych nie mogą wchodzić w strefy intensywnego zadymienia ani przed czoło ognia bez uzgodnienia z IC i wsparcia LCES."
      ]
    },
    rpExample: {
      title: "Ewakuacja obozowiska na szlaku Mount Chiliad z udziałem SASPR",
      dispatch: "Dispatch: Chiliad Command, patrol SASPR Ranger 4 zgłasza się do wsparcia na północnym wjeździe do parku.",
      radio: [
        "Chiliad Command: „Ranger 4, link up at the trailhead. Can you sweep the lower campground for hikers and guide Water Tender 18 along the wide service road?”",
        "Ranger 4: „Copy Command. Lower trail is clear of downed trees up to mile marker 2. We’ll close the gate and clear campers downhill to Highway 1.”"
      ],
      narrative: [
        "Rangers szybko zamykają wejście na szlak i bezpiecznie wyprowadzają turystów z dala od dymu, podczas gdy SAFD koncentruje się na powstrzymaniu ognia.",
        "Po opanowaniu pożaru SASPR przejmuje dokumentację nieugaszonego ogniska, które stało się prawdopodobną przyczyną zdarzenia."
      ],
      rpNote: "Przed rozpoczęciem akcji wielofrakcyjnej zawsze upewnij się, jakie zadania leżą w kompetencjach SASPR według aktualnych ustaleń serwera."
    },
    commonMistakes: [
      "Ignorowanie obecności turystów w głębi parku podczas skupienia wyłącznie na płomieniach.",
      "Zadeptanie i rozjeżdżenie pojazdem miejsca prawdopodobnego podpalenia przed oględzinami.",
      "Zlecanie Park Rangers zadań sprzecznych z ich wyposażeniem lub regulaminem serwera RP."
    ],
    relatedIds: ["cat11-organizacja-dowodzenia", "cat11-wspolpraca-cal-fire", "cat11-dzialania-po-zakonczeniu-mop-up"],
    sourceIds: ["fema_nims", "safd_rp"]
  },
  {
    id: "cat11-pojazdy-terenowe",
    categoryId: "cat-11",
    code: "11.14",
    title: "Pojazdy terenowe (Brush Truck / Type 3 Wildland Engine / Water Tender)",
    shortTitle: "Pojazdy terenowe",
    badge: "Flota Wildland • NWCG / NFPA 1906",
    standardType: "real",
    tags: ["Brush Truck", "Type 3", "Type 6", "Water Tender", "pump-and-roll", "4x4", "pojazdy leśne", "zaopatrzenie wodne"],
    summary:
      "Standardowe miejskie wozy Engine (Type 1) szybko grzęzną w piasku, mają słaby prześwit i nie nadają się do jazdy po bezdrożach. W działaniach leśnych SAFD wykorzystuje pojazdy terenowe o napędzie 4×4: lekkie Brush Trucks (Type 6), średnie Wildland Engines (Type 3) oraz cysterny Water Tender.",
    photoId: "veh_brush_truck",
    basicInfo: [
      "Lekki wóz Brush Truck (NWCG Type 6 - zwykle na podwoziu pickupa 4×4 z zabudową) cechuje wysoka mobilność w wąskich kanionach i na luźnym gruncie. Posiada zbiornik ok. 150-400 galonów wody, szybkie zwijadła (hose reels), narzędzia ręczne i możliwość jazdy i gaszenia w ruchu (pump-and-roll).",
      "Średni wóz leśny Wildland Engine (NWCG Type 3) łączy napęd terenowy, zwiększony prześwit i ochronę termiczną ze zbiornikiem ok. 500 galonów wody oraz mocniejszą pompą. Stanowi kręgosłup ataku w terenie górzystym i w strefie WUI.",
      "Cysterna Water Tender (tzw. Tactical lub Support Water Tender) dostarcza duże ilości wody (często 1 000-3 000+ galonów) w rejony pozbawione hydrantów, tworząc wahadło wodne (water shuttle) lub zasilając przenośne zbiorniki (porta-tank).",
      "Technika 'pump-and-roll' pozwala strażakowi prowadzić prąd wody idąc obok lub z bezpiecznego stanowiska w czasie powolnego przemieszczania się pojazdu wzdłuż płonącego pobocza trawy (wyłącznie w bezpiecznych warunkach terenowych!)."
    ],
    purpose:
      "Właściwy dobór pojazdów terenowych do warunków drogi, paliwa oraz potrzeb wodnych na obszarach pozbawionych sieci hydrantowej.",
    whenToUse: [
      "Podczas każdego wyjazdu na nieużytki, pola, drogi gruntowe, kaniony i tereny górskie.",
      "Do budowy mobilnego zaopatrzenia wodnego poza miastem (Grand Senora, Paleto Forest, Grapeseed).",
      "Podczas ochrony rozproszonych posesji WUI, gdzie wymagany jest duży zapas własnej wody."
    ],
    equipment: [
      { name: "Cewka szybkiego natarcia i odcinki leśne (forestry hose)", note: "Lekkie węże 1″ i 1.5″ do łatwego ciągnięcia w terenie" },
      { name: "Kliny, liny holownicze i wyciągarka", note: "Samowydobycie w razie ugrzęźnięcia na miękkim gruncie" },
      { name: "Zbiornik przenośny (folding/porta-tank)", note: "Szybki zrzut wody przez Water Tender w punkcie zaopatrzenia" }
    ],
    flowchart: {
      title: "Dobór pojazdu do terenu i zadania",
      nodes: [
        { id: "v1", label: "Oceń rodzaj drogi i zapotrzebowanie na wodę", type: "start", detail: "Asfalt vs wąska ścieżka gruntowa vs brak hydrantów." },
        { id: "v2", label: "Czy droga jest wąska, stroma lub piaszczysta?", type: "decision", yesTo: "v3", noTo: "v4" },
        { id: "v3", label: "Wyślij Brush Truck (Type 6) / Wildland Engine (Type 3)", type: "process", detail: "Wóz Type 1 (miejski) zostaw jako punkt zasilania na asfalcie." },
        { id: "v4", label: "Czy w pobliżu brakuje hydrantów?", type: "decision", yesTo: "v5", noTo: "v6" },
        { id: "v5", label: "Wcześnie dysponuj Water Tender (wahadło wodne)", type: "warning", detail: "Zorganizuj punkt czerpania (Fill Site) i zrzutu (Dump Site)." },
        { id: "v6", label: "Wspieraj działania z bezpiecznym ustawieniem (Nose-Out)", type: "end", detail: "Zachowaj min. 20-30% wody na samoobronę w nagłej sytuacji." }
      ]
    },
    steps: [
      {
        title: "Nie wjeżdżaj miejskim Engine w grząski teren",
        desc: "Ciężki wóz strukturalny Type 1 ma duży zwis i łatwo się zawiesza. Ustaw go na twardym asfalcie jako stację zasilania (base/relay)."
      },
      {
        title: "Zachowaj rezerwę wody na samoobronę",
        desc: "Podczas pracy Brush Truck lub Type 3 w strefie zagrożenia zawsze zostawiaj min. ok. 20-25% zbiornika (reserve tank) na wypadek konieczności awaryjnej ochrony załogi."
      },
      {
        title: "Zorganizuj bezpieczne wahadło wodne (Water Shuttle)",
        desc: "Wyznacz osobną trasę wjazdową i wyjazdową dla Water Tender, aby ciężkie cysterny nie blokowały się wzajemnie na wąskiej drodze."
      },
      {
        title: "Sprawdzaj podwozie i unikaj parkowania na wysokiej suchej trawie",
        desc: "Gorący układ wydechowy pojazdu może sam wzniecić pożar pod wozem - zawsze stawaj na żwirze, asfalcie lub już wypalonym terenie."
      }
    ],
    table: {
      caption: "Porównanie głównych pojazdów Wildland SAFD (wzorzec NWCG)",
      headers: ["Typ pojazdu", "Klasa NWCG", "Zapas wody (orient.)", "Główne zadanie"],
      rows: [
        ["Brush Truck", "Type 6 Engine", "150-400 gal", "Szybkie natarcie na trawy, wąskie kaniony, pump-and-roll"],
        ["Wildland Engine", "Type 3 Engine", "500+ gal", "Teren górzysty, obrona WUI, wsparcie załóg liniowych"],
        ["Water Tender", "Support / Tactical", "1 000-3 000+ gal", "Wahadło wodne (shuttle) poza siecią hydrantową"]
      ]
    },
    safety: {
      level: "warning",
      title: "Bezpieczeństwo jazdy i parkowania w terenie",
      items: [
        "W gęstym dymie nie wjeżdżaj na ślepo - pieszy naprowadzacz (spotter) pomaga bezpiecznie zawrócić i uniknąć rowów.",
        "Nie przewoź strażaków na otwartej pace/zderzaku na dużych prędkościach (z wyjątkiem ściśle określonych powolnych procedur pump-and-roll zgodnie z przepisami).",
        "Zawsze parkuj przodem w kierunku wyjazdu (backed in / nose out) i z niezablokowanymi drzwiami."
      ]
    },
    rpExample: {
      title: "Organizacja wahadła wodnego przy pożarze w Grand Senora",
      dispatch: "Dispatch: Senora Command, zgłoszony brak hydrantów w promieniu 2 mil od pożaru zarośli.",
      radio: [
        "Brush 18: „Command, Brush 18 down to 30% tank - holding reserve for self-protection. Heading out to Dump Site to refill.”",
        "Water Tender 18: „Command, Water Tender 18 arriving at dirt turnout, deploying porta-tank with 2,500 gallons ready. Engine 18 can draft for relay.”"
      ],
      narrative: [
        "Załoga Brush 18 nie wypompowuje zbiornika do zera w strefie zagrożenia - zachowuje bezpieczną rezerwę i wyjeżdża uzupełnić wodę.",
        "Water Tender 18 rozstawia przenośny zbiornik na twardym poboczu, zapewniając stały obieg wody bez konieczności wjazdu ciężkiego auta w piasek."
      ],
      rpNote: "Realistyczna wzmianka o rezerwie wody i wahadle z Water Tender od razu odróżnia doświadczoną załogę RP od stylu 'nieskończonego węża'."
    },
    commonMistakes: [
      "Wjechanie miejskim wozem drabinowym lub ciężkim Engine w piasek pustyni Grand Senora.",
      "Wypompowanie zbiornika do pustego w środku zagrożonej strefy bez rezerwy ochronnej.",
      "Parkowanie na wysokiej suchej trawie tuż obok pożaru (ryzyko zapłonu od układu wydechowego)."
    ],
    relatedIds: ["cat11-sprzet-lesny", "cat11-rozpoznanie-wildland", "cat11-ochrona-zabudowan-wui"],
    sourceIds: ["nwcg_lces", "calfire", "nfpa_1901", "safd_rp"]
  },
  {
    id: "cat11-sprzet-lesny",
    categoryId: "cat-11",
    code: "11.15",
    title: "Sprzęt do działań leśnych (Pulaski, McLeod, Wildland PPE, Fire Shelter)",
    shortTitle: "Sprzęt leśny i Fire Shelter",
    badge: "Wyposażenie • NWCG / NFPA 1977",
    standardType: "real",
    tags: ["Pulaski", "McLeod", "Wildland PPE", "Nomex", "Fire Shelter", "handline", "sprzęt leśny", "NFPA 1977"],
    summary:
      "W działaniach leśnych ciężki strój strukturalny i aparat SCBA zastępowane są lekkim, oddychającym wyposażeniem Wildland PPE (NFPA 1977), narzędziami ręcznymi do budowy linii ogniowej (Pulaski, McLeod) oraz schronem pożarowym Fire Shelter - środkiem absolutnie ostatniej szansy.",
    photoId: "veh_wildland_engine",
    basicInfo: [
      "Wildland PPE (zgodny z NFPA 1977) składa się z jednowarstwowej koszuli i spodni z ognioodpornej tkaniny (np. Nomex), lekkiego kasku leśnego, gogli ochronnych, rękawic skórzanych, wytrzymałych butów skórzanych (min. 8″) oraz chusty/maski osłaniającej drogi oddechowe (bandana/particulate shroud - nie chroni przed CO i toksycznymi gazami!).",
      "Pulaski to połączenie siekiery i motyki (grub hoe) - podstawowe narzędzie do rąbania korzeni, gałęzi i kopania wąskiej linii ogniowej w trudnej glebie. McLeod łączy szerokie grabie do usuwania ściółki i ostre ostrze motyki do wyrównywania pasa gołej ziemi mineralnej.",
      "Do budowy ręcznej linii ogniowej (handline) używa się też łopat (forestry shovel), plecakowych hydronetek (bladder bag / Indian pump) oraz pilarek łańcuchowych (sawyer team).",
      "Fire Shelter to lekki, składany schron z folii aluminiowej i włókna szklanego, odbijający promieniowanie cieplne i zatrzymujący niewielką ilość powietrza do oddychania. UWAGA: to NIE jest standardowa ochrona ani strefa bezpieczeństwa - to bezwzględna OSTATECZNOŚĆ (last resort) w sytuacji odcięcia i braku możliwości dotarcia do Safety Zone!"
    ],
    purpose:
      "Zapoznanie ratowników ze specjalistycznym sprzętem Wildland, zasadami ergonomii oraz bezpieczną rolą schronu Fire Shelter.",
    whenToUse: [
      "Podczas wszystkich pożarów lasów, zarośli i traw (wymiana stroju strukturalnego na Wildland PPE w miarę dostępności i czasu).",
      "Do ręcznej budowy linii ogniowej (handline) oraz dogaszania pogorzeliska (Mop-Up).",
      "Fire Shelter - wyłącznie w sytuacji śmiertelnego zagrożenia odcięciem (entrapment) przez nadciągający ogień."
    ],
    equipment: [
      { name: "Mundur leśny Wildland PPE (NFPA 1977)", note: "Żółta koszula Nomex, ciemne spodnie, rękawice skórzane, kask z paskiem" },
      { name: "Pulaski i McLeod", note: "Podstawowy duet narzędzi do wycinania i oczyszczania pasa do mineralnej ziemi" },
      { name: "Fire Shelter (M-2002 / New Generation)", note: "Przenoszony na pasie biodrowym w łatwo dostępnej kieszeni - kontrola przed każdą zmianą" },
      { name: "Węże leśne 1″ i 1.5″ (forestry hose)", note: "Niska waga, rozwijanie z plecaków wężowych (hose packs)" }
    ],
    flowchart: {
      title: "Dobór PPE i użycie narzędzi w terenie leśnym",
      nodes: [
        { id: "sp1", label: "Rodzaj zdarzenia: Wildland vs Budynek/Auto", type: "start", detail: "Dym z palonych aut lub budynków wymaga SCBA!" },
        { id: "sp2", label: "Czy płoną wyłącznie materiały roślinne na otwartym terenie?", type: "decision", yesTo: "sp3", noTo: "sp4" },
        { id: "sp3", label: "Stosuj Wildland PPE + narzędzia (Pulaski/McLeod)", type: "process", detail: "Noś Fire Shelter stale na pasie." },
        { id: "sp4", label: "Uwaga na toksyczne dymy (WUI/auta) - użyj SCBA!", type: "warning", detail: "Strój leśny nie chroni przed dymem syntetycznym ani promieniowaniem z wnętrza budynku." },
        { id: "sp5", label: "Ryzyko nagłego odcięcia przez ogień?", type: "decision", yesTo: "sp6", noTo: "sp7" },
        { id: "sp6", label: "Rozłóż Fire Shelter (OSTATECZNOŚĆ!)", type: "warning", detail: "Teren bez paliwa, głowa z dala od płomieni, dociśnij brzegi do ziemi." },
        { id: "sp7", label: "Praca w bezpiecznym odstępie narzędziowym (min. 10 ft)", type: "end", detail: "Zachowuj odstęp podczas marszu i rąbania." }
      ]
    },
    steps: [
      {
        title: "Skontroluj kompletność Wildland PPE",
        desc: "Załóż żółtą koszulę z długimi rękawami (zapięte mankiety), rękawice skórzane, okulary ochronne i sprawdź zapięcie paska kasku. Upewnij się, że Fire Shelter znajduje się w czystym, łatwo dostępnym etui na pasie."
      },
      {
        title: "Zachowaj bezpieczne odstępy podczas pracy narzędziami",
        desc: "Podczas marszu i rąbania utrzymuj odstęp minimum ok. 3 metrów (10 feet) od kolegi. Ostrza Pulaski i McLeod zawsze kieruj od siebie i zakładaj osłony na czas transportu."
      },
      {
        title: "Buduj linię ogniową do mineralnej ziemi",
        desc: "Szerokość pasa bez roślinności zależy od wysokości paliwa i stoku - usuń trawę, liście, próchnicę i korzenie aż do gołej, twardej ziemi (mineral soil)."
      },
      {
        title: "Pamiętaj o procedurze Fire Shelter (last resort)",
        desc: "W razie nieuniknionego odcięcia wybierz najbardziej płaski obszar bez roślinności (deployment site), wejdź głową do wewnątrz, przyciśnij ciałem krawędzie do ziemi, trzymaj hełm na głowie i oddychaj powietrzem tuż przy gruncie."
      }
    ],
    safety: {
      level: "danger",
      title: "Krytyczne ograniczenia sprzętu Wildland",
      items: [
        "Fire Shelter NIE daje gwarancji przeżycia przy bezpośrednim kontakcie z wysokim płomieniem - to wyłącznie środek ostatniej szansy, gdy zawiodą Escape Routes i Safety Zones!",
        "Wildland PPE nie nadaje się do gaszenia wnętrza budynków ani płonących pojazdów w strefie WUI (tam potrzebny jest strój strukturalny i aparat SCBA).",
        "W ciężkim stroju strukturalnym podczas upału na pożarze trawy błyskawicznie rośnie ryzyko udaru cieplnego - dbaj o rotację i nawodnienie."
      ]
    },
    rpExample: {
      title: "Budowa ręcznej linii ogniowej przy użyciu Pulaski i McLeod",
      dispatch: "Dispatch: Division Alpha, teren jest zbyt stromy dla wozu Brush - wymagana ręczna linia ogniowa (handline).",
      radio: [
        "Crew Lead: „Copy Command. Crew deploying on east flank with Pulaski and McLeod tools. Spacing 10 feet apart, cutting brush down to mineral soil from the creek bed anchor point.”"
      ],
      narrative: [
        "Pierwsza dwójka strażaków narzędziami Pulaski przecina korzenie i grube gałęzie chaparralu, a kolejni narzędziem McLeod oczyszczają pas do nagiej ziemi.",
        "Obserwator kontroluje flankę, a każdy ratownik ma przy pasie Fire Shelter i pełny bidon wody."
      ],
      rpNote: "Wspomnienie w akcji /me pracy narzędziami Pulaski i McLeod oraz noszenia lekkiego stroju Nomex zamiast ciężkiego SCBA wspaniale oddaje klimat straży leśnej USA."
    },
    commonMistakes: [
      "Wchodzenie w ciężkim stroju strukturalnym i z aparatem SCBA w wielokilometrowy marsz po górach w upał.",
      "Praca w lesie bez jakiegokolwiek przeszkolenia z narzędzi ostrych i zbyt ciasne stłoczenie ludzi obok siebie.",
      "Traktowanie Fire Shelter jako 'awaryjnego namiotu pozwalającego pracować bez strefy bezpieczeństwa'."
    ],
    relatedIds: ["cat11-strefy-bezpieczenstwa", "cat11-lces", "cat11-dzialania-po-zakonczeniu-mop-up"],
    sourceIds: ["nwcg_lces", "calfire", "nfpa_1971"]
  },
  {
    id: "cat11-ochrona-zabudowan-wui",
    categoryId: "cat-11",
    code: "11.16",
    title: "Ochrona zabudowań (WUI - Wildland-Urban Interface)",
    shortTitle: "Ochrona zabudowań (WUI)",
    badge: "WUI • CAL FIRE / NWCG",
    standardType: "real",
    tags: ["WUI", "Wildland-Urban Interface", "defensible space", "triage", "structure protection", "LPG", "Vinewood Hills", "Paleto Bay"],
    summary:
      "WUI (Wildland-Urban Interface) to strefa styku dzikiej roślinności z zabudową mieszkaniową - np. Vinewood Hills, Tongva Valley czy obrzeża Paleto Bay. Kluczem skutecznej obrony jest szybka segregacja domów (structure triage), wykorzystanie przestrzeni obronnej (defensible space) oraz bezwzględny priorytet bezpieczeństwa załogi.",
    photoId: "wui_structure_protection",
    basicInfo: [
      "W strefie WUI budynki najczęściej zapalają się nie od bezpośredniej ściany ognia, ale od milionów iskier (ember cast) niesionych wiatrem, które wpadają w rynny, na suche tarasy, pod zadaszenia lub zapalają krzewy i meble ogrodowe tuż przy elewacji.",
      "Wzorcem CAL FIRE i NWCG jest podział budynków (Structure Triage) na trzy główne kategorie: Defensible / Low-Risk (łatwe do obrony lub bezpieczne bez załogi), Defensible / Needs Prep (wymagające prostych przygotowań i pozostawienia wozu do obrony) oraz Non-Defensible / Indefensible (zbyt niebezpieczne - nie wolno ryzykować życia załogi!).",
      "Szczególne zagrożenia na posesjach w San Andreas to: zbiorniki gazu LPG (propane tanks), drewniane ogrodzenia prowadzące ogień pod sam dom, parkujące pod drzewami pojazdy, psy/zwierzęta domowe oraz prywatne ślepe podjazdy (one way in, one way out).",
      "Jeśli budynek jest już mocno objęty ogniem i brakuje czasu lub drogi ucieczki - załoga NIE zostaje, by go 'ratować na siłę'. Priorytetem jest życie ludzi i utrzymanie pozycji obronnej przy kolejnych, możliwych do uratowania domach."
    ],
    purpose:
      "Skuteczna i bezpieczna ochrona mienia w strefie styku lasu z zabudowaniami poprzez szybką segregację obiektów i przygotowanie przestrzeni wokół domów.",
    whenToUse: [
      "Gdy pożar zarośli lub lasu zbliża się do osiedli na wzgórzach, farm lub domków letniskowych.",
      "Podczas wiatrów Santa Ana i silnego spottingu w pobliżu dzielnic mieszkaniowych.",
      "Gdy wymagana jest współpraca ze służbami policyjnymi przy ewakuacji mieszkańców."
    ],
    equipment: [
      { name: "Wóz Type 3 / Engine + zapas wody", note: "Szybkie natarcie na zarzewia wokół domu i chłodzenie elewacji" },
      { name: "Strój strukturalny + SCBA (w rezerwie w kabinie!)", note: "Płonące budynki, tarasy i plastikowe meble wydzielają toksyczny dym" },
      { name: "Zapasowe taśmy / oznaczenia posesji", note: "Zaznaczanie sprawdzonych i ewakuowanych domów" }
    ],
    flowchart: {
      title: "Structure Triage w strefie WUI (Check & Go)",
      nodes: [
        { id: "wu1", label: "Ocena posesji i drogi odwrotu", type: "start", detail: "Sprawdź wjazd, miejsce do zawrócenia i zbiornik LPG." },
        { id: "wu2", label: "Czy posesja ma dobrą drogę ucieczki i przestrzeń obronną?", type: "decision", yesTo: "wu3", noTo: "wu6" },
        { id: "wu3", label: "Czy dom wymaga tylko drobnego przygotowania?", type: "decision", yesTo: "wu4", noTo: "wu5" },
        { id: "wu4", label: "Defensible: przygotuj i chroń obiekt", type: "process", detail: "Odsłoń okna, odsuń meble i palne rzeczy, zakręć LPG, zwilż krzewy." },
        { id: "wu5", label: "Ustaw wóz nose-out i prowadź obronę (LCES)", type: "end", detail: "Zadbaj o rezerwę wody i obserwuj dach/rynny pod kątem iskier." },
        { id: "wu6", label: "Non-Defensible - OZNACZ I OMIŃ!", type: "warning", detail: "Ewakuuj mieszkańców; nie trać załogi na ślepym podjeździe." }
      ]
    },
    steps: [
      {
        title: "Przeprowadź szybki Triage budynków",
        desc: "Oceń: dostęp dla wozu, przestrzeń wolną od krzewów (defensible space), materiał dachu i elewacji, obecność ludzi oraz lokalizację zbiornika LPG."
      },
      {
        title: "Wykonaj szybkie przygotowanie posesji (Prep Work)",
        desc: "Jeśli masz czas przed nadejściem ognia: zamknij okna i drzwi, usuń drewniane meble ogrodowe i wycieraczki z tarasów, odsuń drewno opałowe od ścian, zamknij zawór zbiornika LPG.",
        checklist: [
          "Close all windows, doors & garage doors.",
          "Move patio furniture & firewood away from walls.",
          "Shut off propane/LPG tank valve (poinformuj o lokalizacji).",
          "Connect garden hoses only as secondary backup - leave gates open."
        ]
      },
      {
        title: "Parkuj zawsze przodem do drogi ucieczki",
        desc: "Ustaw wóz tak, aby w każdym momencie móc odjechać bez cofania na wąskim podjeździe w Vinewood Hills. Zostaw otwartą bramę wjazdową."
      },
      {
        title: "Po przejściu czoła ognia wróć i sprawdź zarzewia",
        desc: "Najwięcej domów płonie po przejściu głównego frontu od małych iskier tlących się w rynnach, pod okapami lub w drewutniach - patroluj posesje po raz drugi (bump-and-run)."
      }
    ],
    safety: {
      level: "danger",
      title: "Zagrożenia specyficzne dla strefy WUI",
      items: [
        "Wąskie, kręte i ślepe podjazdy na wzgórzach (np. Vinewood Hills) to śmiertelne pułapki - jeśli nie możesz łatwo wyjechać w dymie, NIE wjeżdżaj.",
        "Butle i przydomowe zbiorniki LPG pod wpływem ognia mogą ulec BLEVE / wyrzutowi zaworu bezpieczeństwa - zachowuj ostrożność i chłodź zbiornik z bezpiecznego kąta.",
        "Płonący dom lub garaż produkuje skrajnie toksyczny dym - bez aparatu SCBA nie wchodź do wnętrza budynku!"
      ]
    },
    rpExample: {
      title: "Obrona grupy domów na skraju Tongva Hills",
      dispatch: "Dispatch: Structure Group, front ognia zmierza ku trzem drewnianym rezydencjom przy Buena Vista Road.",
      radio: [
        "Engine 18: „Command, Engine 18 completing structure triage. Homes #1 and #2 are defensible - wide paved drive, clearing patio furniture and shutting off propane tanks. Home #3 has a narrow steep dead-end driveway overgrown with chaparral - marking Non-Defensible, evacuating residents only.”"
      ],
      narrative: [
        "Załoga błyskawicznie segreguje domy: poświęca siły na dwa obiekty z bezpiecznym odwrotem i nie ryzykuje uwięzienia wozu na ślepym podjeździe trzeciego domu.",
        "Po przejściu frontu załoga wraca, gasi małe zarzewie w rynnie i chroni sąsiednią elewację."
      ],
      rpNote: "Odróżnienie 'Defensible' od 'Non-Defensible' pokazuje wysoki poziom realizmu i uczy trudnych decyzji taktycznych rodem z CAL FIRE."
    },
    commonMistakes: [
      "Próba ratowania za wszelką cenę całkowicie straconego domu bez drogi ucieczki.",
      "Zamykanie się w wąskim ślepym podjeździe i brak zostawienia otwartych bram wjazdowych.",
      "Bagatelizowanie małych iskier tlących się w rynnach i na tarasach po przejściu głównej ściany ognia."
    ],
    relatedIds: ["cat11-lces", "cat11-strefy-bezpieczenstwa", "cat11-pojazdy-terenowe", "cat11-wspolpraca-cal-fire"],
    sourceIds: ["calfire", "nwcg_lces", "usfa", "safd_rp"]
  },
  {
    id: "cat11-dzialania-po-zakonczeniu-mop-up",
    categoryId: "cat-11",
    code: "11.17",
    title: "Działania po zakończeniu pożaru (Mop-Up & Cold Trailing)",
    shortTitle: "Mop-Up & Cold Trailing",
    badge: "Dogaszanie • NWCG",
    standardType: "real",
    tags: ["mop-up", "cold trailing", "hot spots", "snags", "hazard trees", "kamera termowizyjna", "pogorzelisko", "patrol"],
    summary:
      "Opanowanie czoła pożaru (containment) to nie koniec pracy. Mop-Up polega na dokładnym wygaszeniu i schłodzeniu wszystkich żarzących się ognisk (hot spots) przy linii ogniowej, a Cold Trailing na ostrożnym sprawdzaniu krawędzi pożaru gołą dłonią lub kamerą termowizyjną, aby zapobiec ponownemu rozgorzeniu (rekindle).",
    photoId: "wildland_crew_line",
    basicInfo: [
      "Mop-Up to żmudny, ale absolutnie kluczowy etap po zatrzymaniu rozwoju pożaru. Zamiast bezmyślnego zalewania całego lasu, załogi skupiają się na szerokim pasie w głąb od linii kontrolnej (zwykle od kilku do kilkudziesięciu metrów - np. '100% mop-up' dla małego pożaru lub '30-100 ft in' przy dużym froncie).",
      "Cold Trailing to ostrożne badanie granicy spalonego i niespalonego terenu: strażak sprawdza, czy krawędź jest faktycznie zimna (bez dymu i żaru), delikatnie rozgrzebując popiół i czując temperaturę wierzchem nieuzbrojonej dłoni (w bezpiecznym miejscu bez aktywnych płomieni) lub weryfikując kamerą termowizyjną (TIC).",
      "Jednym z najczęstszych źródeł śmierci strażaków na etapie Mop-Up nie są płomienie, lecz osłabione, przepalone drzewa (snags / hazard trees), które mogą spaść bez ostrzeżenia nawet przy lekkim podmuchu wiatru, a także podziemne jamy po wypalonych korzeniach (ash pits).",
      "Przed oficjalnym zakończeniem akcji i zwolnieniem strefy należy wyznaczyć czasowy patrol przeciwpożarowy (fire watch / patrol schedule) - szczególnie w wietrzne i suche popołudnie."
    ],
    purpose:
      "Trwałe wygaszenie zarzewi, wyeliminowanie ryzyka ponownego rozgorzenia (rekindle) oraz bezpieczne przekazanie terenu bez ofiar wtórnych.",
    whenToUse: [
      "Bezpośrednio po zatrzymaniu rozprzestrzeniania się ognia (Forward Progress Stopped / Contained).",
      "W kolejnych godzinach lub dniach po dużym pożarze w rejonie Paleto Forest, Mount Chiliad lub Tongva Hills.",
      "Przed oficjalnym powrotem mieszkańców ewakuowanych ze strefy WUI."
    ],
    equipment: [
      { name: "Kamera termowizyjna (TIC)", note: "Błyskawiczne wykrywanie ukrytego żaru w kłodach i korzeniach" },
      { name: "Narzędzia ręczne (Pulaski / McLeod / łopata)", note: "Mieszanie popiołu z zimną ziemią i wodą (stir & cool)" },
      { name: "Beczkowóz / plecakowa hydronetka (bladder bag)", note: "Oszczędne, precyzyjne dozowanie wody w głąb żaru" }
    ],
    flowchart: {
      title: "Proces Mop-Up i Cold Trailing",
      nodes: [
        { id: "m1", label: "Zatrzymany bieg ognia (Forward Progress Stopped)", type: "start", detail: "Wyznacz strefę obowiązkowego dogaszenia od krawędzi." },
        { id: "m2", label: "Sprawdź drzewa zagrożone (Snags) i doły popiołu", type: "warning", detail: "Oznacz taśmą, nie przebywaj pod nadpalonymi drzewami." },
        { id: "m3", label: "Przeprowadź Cold Trailing / skan TIC wzdłuż linii", type: "process", detail: "Szukaj ciepła, dymu i białego popiołu." },
        { id: "m4", label: "Czy wykryto gorące miejsce (Hot Spot)?", type: "decision", yesTo: "m5", noTo: "m6" },
        { id: "m5", label: "Rozkop, zmocz, przemieszaj i potwierdź chłód", type: "process", detail: "Odsuń palące się kłody do wnętrza czarnej strefy." },
        { id: "m6", label: "Przekaż do patrolu lub zamknij incydent", type: "end", detail: "Zapisz godzinę zakończenia i ewentualne obserwacje dla Rangers/CAL FIRE." }
      ]
    },
    steps: [
      {
        title: "Usuń lub oznacz zagrożenia pionowe (Hazard Trees / Snags)",
        desc: "Zanim załoga zacznie kopać w popiele, sprawdź korony drzew nad sobą. Jeśli drzewo jest podpalone u podstawy, oznacz strefę upadku taśmą i wycofaj ludzi."
      },
      {
        title: "Stosuj technikę 'czuj, rozkop, zmocz, zmieszaj'",
        desc: "Samo polanie z wierzchu nie gasi żaru w pniu ani w głębokim humusie. Rozbij bryły, zmieszaj je z zimną mineralną ziemią i dokładnie zwilż wodą."
      },
      {
        title: "Przenieś palące się gałęzie do środka 'black'",
        desc: "Nie wyrzucaj żarzących się patyków na niespaloną stronę linii. Wszystkie tlące się elementy układaj bezpiecznie w głębi spalonego terenu, równolegle do spadku stoku (aby się nie stoczyły!)."
      },
      {
        title: "Zorganizuj patrol kontrolny (Re-check)",
        desc: "Nawet po osiągnięciu 100% Containment zostaw polecenie ponownego sprawdzenia pogorzeliska po wzroście temperatury lub wiatru (np. w południe kolejnego dnia)."
      }
    ],
    safety: {
      level: "warning",
      title: "Ukryte pułapki na pogorzelisku leśnym",
      items: [
        "Przepalone systemy korzeniowe tworzą głębokie, wypełnione gorącym popiołem jamy (ash pits) - nie stawiaj ciężkich kroków w podejrzanym białym popiele.",
        "Zmęczenie po długiej akcji sprzyja wypadkom podczas Mop-Up - zachowuj ostrożność, rękawice i czujność na spadające gałęzie ('widowmakers').",
        "W przypadku pożarów WUI uważaj na zerwane przewody, ostre gwoździe i nieznane chemikalia z przydomowych garaży."
      ]
    },
    rpExample: {
      title: "Finalny Cold Trailing po pożarze w rejonie Paleto Forest",
      dispatch: "Dispatch: Station 18, pożar zgłoszony jako opanowany. Jaki jest status dogaszania?",
      radio: [
        "Engine 18: „Command, Engine 18 completing cold trailing along Division Alpha perimeter. Two hot spots located with TIC inside root balls - excavated, soaked and cooled to ambient. Flagged one hazard tree (snag) near trail marker 4. Recommend morning patrol re-check.”"
      ],
      narrative: [
        "Strażacy nie wracają do remizy zaraz po zniknięciu wysokich płomieni - dokładnie sprawdzają obwód kamerą termowizyjną i narzędziami ręcznymi.",
        "Oznaczenie spalonego drzewa i zlecenie porannego patrolu chroni zarówno turystów, jak i inne służby przed nieprzyjemnym nawrotem pożaru."
      ],
      rpNote: "Nawet krótka scena Cold Trailing i meldunek o oznaczeniu 'hazard tree' realistycznie domyka każdy scenariusz Wildland w FiveM RP."
    },
    commonMistakes: [
      "Przedwczesne ogłoszenie zakończenia akcji tuż po zniknięciu otwartych płomieni bez rozkopania żaru.",
      "Polewanie wyłącznie z wierzchu grubych pni bez przemieszania i sprawdzenia TIC.",
      "Stawanie dokładnie pod nadpalonymi drzewami (snags) lub zostawianie kłód ułożonych prostopadle do stoku (ryzyko stoczenia)."
    ],
    relatedIds: ["cat11-rodzaje-pozarow-roslinnosci", "cat11-sprzet-lesny", "cat11-wspolpraca-park-rangers"],
    sourceIds: ["nwcg_lces", "calfire", "niosh_fire"]
  }
];
