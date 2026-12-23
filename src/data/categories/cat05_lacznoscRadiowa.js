export const CAT05_ARTICLES = [
  {
    id: "cat05-podstawy-komunikacji",
    categoryId: "cat-05",
    code: "5.1",
    title: "Podstawy komunikacji radiowej (Radio Communications & Plain Text)",
    shortTitle: "Podstawy komunikacji",
    badge: "Łączność • FEMA NIMS Plain Text",
    standardType: "hybrid",
    tags: [
      "łączność radiowa",
      "plain text",
      "plain language",
      "ten-codes",
      "kody 10",
      "nims",
      "kanały taktyczne",
      "dispatch",
      "tac",
      "komunikacja",
      "safd",
    ],
    summary:
      "Fundamenty amerykańskiej łączności pożarniczej opartej na rekomendacji FEMA NIMS dotyczącej jasnego języka (Plain Text / Plain Language). Artykuł wyjaśnia również, dlaczego różne departamenty w USA stosują odmienne kody radiowe i jak łączność upraszczana jest w realiach FiveM RP.",
    photoId: "fire_radio",
    schematicId: "radio_comm",
    basicInfo: [
      "W Stanach Zjednoczonych nie istnieje jeden ogólnokrajowy słownik kodów radiowych (tzw. ten-codes, np. 10-4, 10-20) obowiązujący we wszystkich departamentach straży pożarnej. Każdy stan, hrabstwo, a nawet miasto (np. LAFD, LACoFD, FDNY, Chicago FD) może stosować własne oznaczenia, skróty i lokalne kody statusowe.",
      "Z tego powodu FEMA w ramach systemu NIMS (National Incident Management System) jednoznacznie zaleca stosowanie tzw. Plain Text (Plain Language — jasnego, potocznego języka pozbawionego żargonu i niejednoznacznych kodów), szczególnie podczas zdarzeń z udziałem wielu służb i agencji (mutual aid, multi-agency incidents). Jedynie zrozumiały dla wszystkich komunikat eliminuje ryzyko śmiertelnej pomyłki, np. gdy „10-50” w jednej służbie oznacza wypadek drogowy, a w sąsiednim hrabstwie coś zupełnie innego.",
      "Łączność pożarnicza działa zazwyczaj w architekturze wielokanałowej: kanał główny (Dispatch / Command Channel) służy do dysponowania, meldunków przyjazdu i raportów do dyspozytora, natomiast kanały taktyczne (Tactical Channels — TAC 1, TAC 2 itd.) służą do bezpośredniej pracy zespołów gaśniczych i ratowniczych na miejscu zdarzenia.",
      "W modelu FiveM RP dla SAFD Station 18 przyjęto podejście hybrydowe: głównym standardem merytorycznym jest Plain Text (krótkie, precyzyjne komunikaty po polsku lub angielsku zgodnie z wytycznymi serwera), przy czym dopuszczalne są powszechnie znane zwroty statusowe (np. En Route, On Scene, Copy/Received), jeżeli nie zaburzają zrozumiałości meldunku.",
    ],
    purpose:
      "Ujednolicenie zasad komunikacji radiowej w SAFD Station 18 tak, aby każdy meldunek był natychmiast zrozumiały dla własnych zastępów, dowódcy (IC), dyspozytorni oraz współpracujących służb (LSPD, LSSD, SAHP, EMS).",
    whenToUse: [
      "Podczas każdej zmiany służby w trakcie testu radia (Radio Check) i sprawdzania baterii.",
      "Przy każdej korespondencji z Dispatch oraz na kanałach taktycznych (TAC) podczas interwencji.",
      "Szczególnie na zdarzeniach wielosłużbowych (Multi-Agency), gdzie różnice w lokalnych kodach mogłyby doprowadzić do nieporozumień.",
      "Podczas wprowadzania nowych rekrutów Akademii SAFD w standardy komunikacyjne jednostki.",
    ],
    equipment: [
      { name: "Radiotelefon nasobny (Portable Radio) z mikrofonem głośnikowym (Lapel Mic)", note: "Standard NFPA / odporny na wysoką temperaturę i wilgoć" },
      { name: "Radiotelefon samochodowy (Mobile Radio) w kabinie pojazdu", note: "Wyższa moc nadawania, stałe zasilanie" },
      { name: "Karta podziału kanałów (Channel / Comms Plan — ICS 205)", note: "Dla większych zdarzeń wieloalarmowych" },
      { name: "Zapasowy akumulator do radiotelefonu", note: "Wymiana przy spadku poniżej 30% lub po długiej akcji" },
    ],
    flowchart: {
      title: "Schemat poprawnej transmisji radiowej (Model Plain Text)",
      nodes: [
        { id: "n1", label: "Potrzeba nadania komunikatu", type: "start", detail: "Ustal najważniejszą informację przed naciśnięciem PTT." },
        { id: "n2", label: "Czy kanał jest wolny?", type: "decision", detail: "Nasłuchuj przez 2–3 sekundy, nie przerywaj trwającej transmisji.", yesTo: "n3", noTo: "n4" },
        { id: "n4", label: "Czekaj (chyba że Emergency Traffic / MAYDAY)", type: "warning", detail: "Tylko sytuacja zagrożenia życia pozwala wejść w transmisję." },
        { id: "n3", label: "Formuła: [Adresat] od [Nadawca] + Plain Text", type: "process", detail: "Naciśnij PTT, odczekaj sekundę, mów wyraźnie i bez kodów." },
        { id: "n5", label: "Odbiorca potwierdza treść (Read-back / Copy)", type: "process", detail: "Kluczowe rozkazy i lokalizacje muszą być powtórzone." },
        { id: "n6", label: "Zakończenie wymiany i zwolnienie kanału", type: "end", detail: "Kanał wraca do ciszy operacyjnej." },
      ],
    },
    steps: [
      {
        title: "Przygotuj radiotelefon i sprawdź kanał",
        desc: "Upewnij się, że radio jest włączone, głośność ustawiona na słyszalny poziom i znajdujesz się na właściwym kanale (Dispatch lub przydzielonym TAC).",
        checklist: [
          "Poziom baterii odpowiedni na całą zmianę.",
          "Mikrofon głośnikowy przypięty blisko kołnierza/barku (poza strefą zahaczenia).",
          "Przełącznik kanałów zgodny z przydziałem jednostki (np. Station 18).",
        ],
      },
      {
        title: "Sformułuj komunikat przed naciśnięciem PTT",
        desc: "Przemyśl trzy elementy: kto jest adresatem, kim jesteś i co dokładnie chcesz przekazać. Unikaj niejednoznacznych kodów numerycznych typu „10-XX”.",
      },
      {
        title: "Zastosuj zasadę „Pause–Speak–Release”",
        desc: "Naciśnij przycisk nadawania (Push-To-Talk), odczekaj ok. 0,5–1 sekundy (aby repeater otworzył łącze i nie uciął pierwszego słowa), przekaż treść spokojnym głosem i natychmiast zwolnij PTT.",
      },
      {
        title: "Upewnij się, że odbiorca zrozumiał",
        desc: "Jeżeli nadajesz ważny rozkaz, prośbę o wsparcie lub zmianę taktyki, oczekuj potwierdzenia (lub powtórzenia kluczowej informacji — tzw. Echo/Read-back).",
      },
    ],
    table: {
      caption: "Dlaczego Plain Text (NIMS) zamiast kodów „10-XX”? — porównanie",
      headers: ["Sytuacja", "Niejednoznaczny kod (ryzyko błędu)", "Rekomendowany Plain Text (NIMS / SAFD)"],
      rows: [
        ["Przyjazd na miejsce", "10-23 / 10-97 (różne znaczenia w różnych hrabstwach)", "Engine 18 na miejscu (On Scene), rozpoczynam Size-Up."],
        ["Wypadek drogowy", "10-50 (w części departamentów to kod zdarzenia, w innych nieznany)", "Wypadek dwóch pojazdów osobowych, jedna osoba uwięziona."],
        ["Zagrożenie życia ratownika", "10-33 / 10-78 (różne w LSPD i straży)", "MAYDAY, MAYDAY, MAYDAY! Strażak uwięziony w piwnicy."],
        ["Prośba o karetkę", "10-52 / Code 3 Bus", "Proszę o dodatkowy zespół Medic (ALS) priorytetowo na adres."],
        ["Zakończenie akcji", "10-99 / 10-8", "Zdarzenie opanowane, jednostki wracają do gotowości (Available)."],
      ],
    },
    safety: {
      level: "warning",
      title: "Pułapka lokalnych kodów radiowych",
      items: [
        "W USA nie ma jednego spisanego prawa narzucającego identyczne ten-codes w każdej jednostce. Nawet sąsiednie miasta w jednym stanie mogą stosować inne znaczenia tych samych liczb.",
        "Na incydentach z udziałem wielu służb (np. SAFD + LSPD + LSSD + SAHP) używanie kodów bez wcześniejszego uzgodnienia jest niezgodne z zaleceniami FEMA NIMS.",
        "Nigdy nie używaj kodów numerycznych w sytuacjach krytycznych (MAYDAY, ewakuacja budynku, Emergency Traffic) — zawsze stosuj czysty, jednoznaczny język.",
      ],
    },
    rpExample: {
      title: "Przełączenie na kanał taktyczny i użycie Plain Text",
      dispatch: "Station 18, pożar garażu przy Strawberry Ave 114. Kanał główny Dispatch, taktyczny przydzielony: TAC 2.",
      radio: [
        "Dispatch, tu Engine 18. Przyjęliśmy zgłoszenie na Strawberry Ave 114, przechodzimy w drodze na TAC 2 po potwierdzeniu.",
        "Engine 18, tu Dispatch, przyjęto. Jesteście w drodze (En Route), potwierdzam kanał taktyczny TAC 2.",
        "Truck 18, tu Engine 18 na TAC 2 — słyszysz mnie czysto?",
        "Engine 18, tu Truck 18 — głośno i wyraźnie (Loud and clear), dojazd za około minutę.",
      ],
      narrative: [
        "Zespół Engine 18 nie używa tajemniczych kodów „10-XX” w rozmowie z nową załogą Truck 18 ani z policją oczekującą w pobliżu.",
        "Wszyscy uczestnicy sceny RP od razu rozumieją, gdzie jadą jednostki, na jakim kanale prowadzą działania i jaka jest sytuacja.",
      ],
      rpNote:
        "Na serwerach FiveM RP gracze z różnych frakcji mogą pochodzić z różnych „szkół” kodów radiowych. Plain Text gwarantuje najlepszą jakość rozgrywki i zero nieporozumień OOC/IC.",
    },
    commonMistakes: [
      "Używanie losowych kodów typu „10-42” czy „10-50” z przeświadczeniem, że obowiązują wszędzie w USA.",
      "Mówienie natychmiast po naciśnięciu PTT, co ucina nazwę wywoływanej jednostki.",
      "Zostawienie radia na niewłaściwym kanale po zakończeniu poprzedniej interwencji.",
      "Prowadzenie długich opowieści na kanale głównym Dispatch zamiast krótkiego meldunku lub przejścia na TAC.",
    ],
    relatedIds: [
      "cat05-dyscyplina-radiowa",
      "cat05-wywolywanie-jednostek",
      "cat05-komunikacja-z-dispatch",
      "cat06-komunikacja-operacyjna",
    ],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500", "safd_rp"],
  },
  {
    id: "cat05-dyscyplina-radiowa",
    categoryId: "cat-05",
    code: "5.2",
    title: "Dyscyplina radiowa (Radio Discipline)",
    shortTitle: "Dyscyplina radiowa",
    badge: "Łączność • Standard operacyjny",
    standardType: "hybrid",
    tags: ["dyscyplina radiowa", "cisza radiowa", "ptt", "zwięzłość", "emocje", "krótki komunikat", "nims", "kanał"],
    summary:
      "Zasady utrzymania czystego, szybkiego i profesjonalnego kanału radiowego. Dyscyplina radiowa decyduje o tym, czy krytyczne ostrzeżenie przed zawaleniem dachu lub MAYDAY dotrze do dowódcy w ułamku sekundy.",
    photoId: "fire_radio",
    basicInfo: [
      "W trakcie poważnego pożaru kanał radiowy jest dobrem deficytowym — może na nim nadawać jednocześnie kilkudziesięciu ratowników, ale w danym momencie technicznie słychać tylko jedną osobę. Zjawisko wzajemnego zagłuszania (stepping on / doubling) może całkowicie zablokować kluczowy meldunek.",
      "Amerykańska doktryna pożarnicza opiera się na zasadzie 3C/3K: Clear (jasny), Concise (zwięzły), Calm (spokojny). W nerwowej sytuacji głos naturalnie przyspiesza i podnosi się, dlatego świadome obniżenie tempa mówienia zwiększa zrozumiałość przez maskę SCBA i w hałasie pomp.",
      "Zasada ciszy radiowej oznacza, że w eterze pojawiają się wyłącznie informacje niezbędne do bezpiecznego i skutecznego prowadzenia działań — nie komentarze osobiste, nie żarty, nie zbędne „dziękuję, życzę miłego dnia”.",
      "W realiach FiveM RP dobra dyscyplina radiowa polega również na unikaniu mieszania komunikacji IC z uwagami OOC oraz niepowtarzania tych samych informacji przez trzy różne osoby z tego samego zastępu.",
    ],
    purpose:
      "Zapewnienie wolnego, drożnego kanału radiowego dla rozkazów operacyjnych, raportów bezpieczeństwa i komunikatów alarmowych.",
    whenToUse: [
      "Przez cały czas trwania zmiany oraz każdej interwencji ratowniczo-gaśniczej.",
      "Ze szczególną rygorystycznością podczas zdarzeń priorytetowych (pożar strukturalny, wypadek masowy, HazMat, MAYDAY).",
    ],
    equipment: [
      { name: "Radiotelefon nasobny (Portable Radio)", note: "Ustawiony na umiarkowaną głośność, aby nie tworzyć sprzężeń" },
      { name: "Słuchawka / zestaw podmaskowy (SCBA Voice Amplifier / Radio Interface)", note: "Poprawia czytelność głosu przy założonej masce ODO" },
    ],
    flowchart: {
      title: "Filtr dyscypliny przed naciśnięciem PTT",
      nodes: [
        { id: "n1", label: "Chcę nadać komunikat", type: "start" },
        { id: "n2", label: "Czy informacja ma wartość operacyjną?", type: "decision", detail: "Czy wpływa na bezpieczeństwo, decyzje IC lub zasoby?", yesTo: "n3", noTo: "n4" },
        { id: "n4", label: "Nie nadawaj — użyj rozmowy twarzą w twarz", type: "end", detail: "Zachowaj kanał dla ważnych raportów." },
        { id: "n3", label: "Czy to mogę powiedzieć w mniej niż 10–15 sekund?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n6", label: "Skróć do faktów lub poproś o zmianę kanału / spotkanie", type: "process", detail: "Bez zbędnych opisów." },
        { id: "n5", label: "Nasłuchuj 2 sek. i nadaj spokojnym głosem", type: "end" },
      ],
    },
    steps: [
      {
        title: "Stosuj zasadę jednej osoby z zastępu",
        desc: "Co do zasady na kanale głównym i taktycznym w imieniu zastępu melduje jego dowódca (Company Officer / Captain / Lieutenant). Pozostali strażacy nadają wyłącznie w sytuacji zagrożenia, pytania bezpośredniego lub realizacji osobnego zadania.",
      },
      {
        title: "Prowadź komunikację w oparciu o fakty, nie emocje",
        desc: "Mów wolniej niż w normalnej rozmowie. Zamiast krzyku używaj spokojnego, stanowczego tonu — zwłaszcza podczas nagłego pogorszenia sytuacji.",
      },
      {
        title: "Nie wcinaj się i nie reaguj na niedokładne wezwania podwójnym pytaniem",
        desc: "Po zakończeniu czyjejś transmisji odczekaj chwilę, by pozwolić adresatowi odpowiedzieć. Jeśli usłyszysz nakładające się głosy, daj miejsce jednostce o wyższym priorytecie.",
      },
      {
        title: "Utrzymuj higienę „otwartego mikrofonu” (Hot Mic)",
        desc: "Zwracaj uwagę na przypadkowe wciśnięcie PTT (np. pasem SCBA lub na fotelu). Gdy słyszysz ciągły szum lub oddech zablokowanego radia, IC powinien wydać krótką komendę: „Check for open mic / Sprawdźcie zablokowany przycisk nadawania”.",
      },
    ],
    safety: {
      level: "danger",
      title: "Blokowanie kanału może kosztować życie",
      items: [
        "Wciśnięty przycisk PTT (Hot Mic) przez jednego strażaka blokuje cały kanał w systemie simplex i może całkowicie zagłuszyć MAYDAY kolegi.",
        "Niepotrzebne dyskusje na kanale taktycznym wydłużają czas reakcji RIT (Rapid Intervention Team).",
        "W masce SCBA zawsze mów wolniej i wyraźniej, przysuwając mikrofon do membrany głosowej (voice emitter), a nie do boku kasku.",
      ],
    },
    rpExample: {
      title: "Porównanie złej i dobrej dyscypliny radiowej",
      dispatch: "Pożar magazynu przemysłowego w Cypress Flats. Na TAC 1 pracuje Engine 18, Truck 18 oraz Battalion 18.",
      radio: [
        "[ŹLE] „Eee, chłopaki, no pali się tu mocno z tyłu, dym straszny, chyba coś się tam wali, weźcie no podjedźcie szybciej bo nie wiem gdzie mam iść!”",
        "[DOBRZE] „Command, tu Engine 18. Gęsty ciemny dym wydobywa się z tylnej ściany Bravo. Proszę o linię zasilającą oraz sprawdzenie dachu przez Truck 18.”",
        "[DOBRZE] „Engine 18, tu Command — przyjęto. Truck 18, potwierdź wejście na dach po stronie Bravo.”",
      ],
      narrative: [
        "Pierwsza transmisja trwała długo, zawierała panikę i zero precyzyjnej lokalizacji (który bok budynku?).",
        "Druga wskazuje adresata, nadawcę, konkretną obserwację, stronę budynku (Bravo) oraz jasną prośbę operacyjną.",
      ],
      rpNote:
        "Na FiveM RP ogranicz komunikację głosową w radiu do krótkich zdań. Jeśli trzeba omówić szczegóły taktyki, spotkaj się przy wozie dowodzenia lub użyj czatu narracyjnego / lokalnego głosowego.",
    },
    commonMistakes: [
      "Używanie radia jak zwykłej rozmowy telefonicznej (długie zdania, potoczne wtrącenia).",
      "Meldowanie wszystkiego przez kierowcę i rotę równocześnie z dowódcą zastępu.",
      "Przepraszanie w eterze za każdą drobną pomyłkę („oj przepraszam, pomyliłem numer, nie ważne”).",
      "Brak pauzy po usłyszeniu końca poprzedniego komunikatu (wzajemne wchodzenie na siebie).",
    ],
    relatedIds: ["cat05-podstawy-komunikacji", "cat05-wywolywanie-jednostek", "cat05-komunikaty-alarmowe"],
    sourceIds: ["fema_nims", "usfa", "niosh_fire", "safd_rp"],
  },
  {
    id: "cat05-wywolywanie-jednostek",
    categoryId: "cat-05",
    code: "5.3",
    title: "Zasady wywoływania jednostek (Call Order & Callsigns)",
    shortTitle: "Wywoływanie jednostek",
    badge: "Łączność • „Receiver First”",
    standardType: "hybrid",
    tags: ["wywoływanie", "callsign", "kryptonim", "engine 18", "receiver first", "hej ty", "identyfikacja", "funkcja"],
    summary:
      "Standardowa kolejność wywołania „Kogo wywołuję — od kogo — treść” (Receiver-First / Hey You, It’s Me). Wyjaśnia też używanie nazw funkcji (IC, Interior, Vent) zamiast imion prywatnych podczas dużych akcji.",
    photoId: "fire_radio",
    basicInfo: [
      "W amerykańskiej straży pożarnej oraz w systemie FEMA NIMS obowiązuje kolejność „Adresat — Nadawca” (ang. Receiver First, potocznie: „Hey You, It’s Me”). Przykład: „Dispatch, Engine 18” lub „Command, Truck 18”. Dzięki temu adresat od pierwszych ułamków sekundy wie, że ma słuchać.",
      "Używanie imion i nazwisk na kanale operacyjnym jest błędem (np. „Marek, tu Tomek”). Podczas dużej akcji z udziałem wielu zmian i jednostek wsparcia nikt nie wie, gdzie jest „Marek”. Zamiast tego używa się kryptonimu pojazdu lub przydzielonej funkcji taktycznej (np. „Engine 18 Officer”, „Interior Group”, „Alpha Division”, „Staging”).",
      "Wywołanie wstępne (Call-and-Wait) stosuje się przy głośnym kanale lub długim meldunku: najpierw wywołujesz adresata („Command, Engine 18”), czekasz na zgodę („Engine 18, go ahead / nadawaj”), a dopiero potem podajesz treść. Na małym zdarzeniu z czystym kanałem można od razu podać krótką informację.",
    ],
    purpose:
      "Wykluczenie pomyłek dotyczących tego, kto do kogo mówi i kto odpowiada za wykonanie zadania.",
    whenToUse: [
      "Podczas każdego pierwszego nawiązania kontaktu z Dispatch, IC lub innym zastępem.",
      "Podczas przekazywania rozkazów, raportów postępu i pytań taktycznych.",
    ],
    equipment: [
      { name: "Radiotelefon z wyświetlaczem aliasu / ID jednostki", note: "Ułatwia identyfikację przy nadawaniu" },
      { name: "Tablica dowodzenia (Command Board) z kryptonimami", note: "Pozwala IC śledzić przypisane funkcje" },
    ],
    flowchart: {
      title: "Model wywołania radiowego (Call-and-Wait vs Direct Call)",
      nodes: [
        { id: "n1", label: "Potrzeba wywołania jednostki", type: "start" },
        { id: "n2", label: "Czy kanał jest obciążony lub meldunek długi?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Call-and-Wait: „[Adresat], [Nadawca]”", type: "process", detail: "Np. „Command, Engine 18”. Czekaj na odpowiedź." },
        { id: "n5", label: "Odpowiedź: „[Nadawca], nadawaj / go ahead”", type: "process" },
        { id: "n4", label: "Direct Call: „[Adresat], [Nadawca] — [krótka treść]”", type: "process", detail: "Np. „Dispatch, Engine 18 na miejscu.”" },
        { id: "n6", label: "Przekazanie treści i potwierdzenie", type: "end" },
      ],
    },
    steps: [
      {
        title: "Nazwij najpierw adresata",
        desc: "Zawsze zaczynaj od funkcji lub kryptonimu odbiorcy („Dispatch”, „Command”, „Safety”, „Medic 18”).",
      },
      {
        title: "Przedstaw się własnym kryptonimem / funkcją",
        desc: "Podaj pełny identyfikator („Engine 18”, nie samo „18”, bo obok może być Truck 18, Medic 18 i Battalion 18!).",
      },
      {
        title: "Rozdziel długie meldunki przez „Go ahead / Nadawaj”",
        desc: "Dzięki temu masz pewność, że dyspozytor lub dowódca akurat zapisuje dane i słucha cię w 100%.",
      },
      {
        title: "Zakończ pełnym zamknięciem komunikacji",
        desc: "Po otrzymaniu odpowiedzi potwierdź krótkim „Przyjęto (Copy)” — nie zostawiaj nadawcy bez informacji, czy wiadomość dotarła.",
      },
    ],
    table: {
      caption: "Przykłady kryptonimów używanych w SAFD Station 18 (zgodne ze standardem USA)",
      headers: ["Kryptonim", "Znaczenie", "Kiedy używać w radiu"],
      rows: [
        ["Engine 18", "Wóz gaśniczy (Pumper / Engine)", "Rutynowa komunikacja zastępu gaśniczego"],
        ["Truck 18", "Wóz drabinowy / wsparcia (Ladder / Truck)", "Prace na dachu, wentylacja, ratownictwo wysokościowe"],
        ["Medic 18 / Rescue 18", "Ambulans ALS / jednostka medyczna", "Komunikacja medyczna i transport pacjenta"],
        ["Battalion 18", "Dowódca batalionu (w drodze)", "Do momentu przejęcia dowodzenia jako IC"],
        ["[Ulica] Command", "Aktualny dowódca incydentu (IC)", "Po przejęciu dowodzenia, np. „Strawberry Command”"],
        ["Interior / Fire Attack", "Zespół gaśniczy wewnątrz", "Podczas natarcia w dużym pożarze budynku"],
      ],
    },
    safety: {
      level: "info",
      title: "Dlaczego kryptonimy ratują porządek?",
      items: [
        "W przypadku zmiany dowódcy (Transfer of Command) nazwa „Strawberry Command” pozostaje taka sama — zmienia się tylko osoba za mikrofonem. Zastępy nie muszą zapamiętywać nowego nazwiska.",
        "Skracanie „Engine 18” do „18” powoduje chaos, gdy wszystkie pojazdy stacji mają numer 18.",
      ],
    },
    rpExample: {
      title: "Call-and-Wait na obciążonym kanale",
      dispatch: "Akcja ratunkowa na autostradzie Great Ocean Highway z udziałem 4 jednostek SAFD i 2 patroli SAHP.",
      radio: [
        "Highway Command, tu Engine 18.",
        "Engine 18, tu Highway Command — nadawaj (go ahead).",
        "Command, odblokowaliśmy drzwi kierowcy w pojeździe A. Przekazujemy pacjenta zespołowi Medic 18.",
        "Przyjęto Engine 18, dobra robota. Medic 18, potwierdź przejęcie pacjenta.",
        "Command, Medic 18 — pacjent przejęty, rozpoczynamy ocenę urazową.",
      ],
      narrative: [
        "Dzięki metodzie Call-and-Wait Engine 18 nie zaczął referować sytuacji w momencie, gdy IC akurat rozmawiał z SAHP na drugim radiu.",
      ],
      rpNote:
        "Jeśli prowadzisz dowodzenie w FiveM RP i akurat wpisujesz coś na /me lub /do, krótkie „Standby / Oczekuj” dla wywołującego jest bardzo realistyczne i poprawia płynność sceny.",
    },
    commonMistakes: [
      "Mówienie „Tu Engine 18 do Dispatch” (odwrotna kolejność — odbiorca słyszy siebie na końcu).",
      "Mówienie po imieniu („Kuba, podjedź tu wozem”) zamiast po kryptonimie.",
      "Skracanie różnych typów pojazdów do samego numeru stacji („18, na miejscu”).",
    ],
    relatedIds: ["cat05-podstawy-komunikacji", "cat05-komunikacja-z-ic", "cat06-przekazywanie-dowodzenia"],
    sourceIds: ["fema_nims", "lafd", "safd_rp"],
  },
  {
    id: "cat05-meldunki-sytuacyjne",
    categoryId: "cat-05",
    code: "5.4",
    title: "Meldunki sytuacyjne (CAN Report & Size-Up)",
    shortTitle: "Meldunki sytuacyjne (CAN)",
    badge: "Łączność • Raportowanie taktyczne",
    standardType: "real",
    tags: ["can report", "conditions actions needs", "size-up", "meldunek sytuacyjny", "rozwój pożaru", "raport"],
    summary:
      "Standardowy raport amerykańskiej straży pożarnej w formacie CAN (Conditions — Actions — Needs), czyli: Warunki / Sytuacja — Podjęte działania — Potrzeby. Umożliwia IC podejmowanie decyzji bez zadawania dodatkowych pytań.",
    photoId: "command_post",
    basicInfo: [
      "W taktyce pożarniczej USA najczęściej stosowanym schematem raportu śródakcyjnego (Progress Report) jest akronim CAN: Conditions (warunki — co widzisz i co się zmienia), Actions (działania — co dokładnie robisz i gdzie), Needs (potrzeby — czego potrzebujesz od dowódcy lub innych zespołów).",
      "Raport CAN jest krótki, wystandaryzowany i eliminuje zjawisko meldowania „tylko problemów” bez informacji o tym, czy ogień słabnie czy narasta. Zawsze mówi się o faktach obserwowanych (np. „dużo czarnego dymu pod sufitem, brak widocznego płomienia, temperatura rośnie”).",
      "Pierwszy raport sytuacyjny po przyjeździe (Initial Size-Up) rozszerza ten schemat o typ budynku, wielkość, rodzaj konstrukcji, tryb działania (Offensive/Defensive) i ewentualne zagrożenia zewnętrzne.",
    ],
    purpose:
      "Zapewnienie dowódcy incydentu (IC) kompletnego, spójnego obrazu sytuacji ze wszystkich sektorów bez konieczności zadawania pytań doprecyzowujących.",
    whenToUse: [
      "Po ok. 5–10 minutach od wejścia do budynku lub rozpoczęcia działań (Progress Report).",
      "Natychmiast po wykryciu istotnej zmiany (np. znalezienie źródła ognia, odnalezienie poszkodowanego, naruszenie konstrukcji, wzrost temperatury).",
      "Na żądanie dowódcy (IC) w trakcie aktualizacji planu akcji (IAP).",
    ],
    equipment: [
      { name: "Radiotelefon nasobny", note: "Stała łączność zespołu z IC" },
      { name: "Kamera termowizyjna (TIC)", note: "Umożliwia obiektywną ocenę warunków cieplnych (Conditions)" },
    ],
    flowchart: {
      title: "Konstrukcja raportu CAN",
      nodes: [
        { id: "n1", label: "Wezwanie lub potrzeba raportu CAN", type: "start" },
        { id: "n2", label: "C — Conditions (Warunki)", type: "process", detail: "Dym, ogień, ciepło, stabilność, poszkodowani." },
        { id: "n3", label: "A — Actions (Działania)", type: "process", detail: "Gdzie jesteście i jakie zadanie wykonujecie." },
        { id: "n4", label: "N — Needs (Potrzeby)", type: "process", detail: "Wsparcie, wentylacja, RIT, EMS lub „brak potrzeb”." },
        { id: "n5", label: "Potwierdzenie od IC i aktualizacja taktyki", type: "end" },
      ],
    },
    steps: [
      {
        title: "C — Conditions (Warunki)",
        desc: "Opisz krótko, co widzisz i czujesz: kolor i ciśnienie dymu, obecność płomieni, widoczność, temperaturę na TIC, zagrożenia konstrukcyjne oraz stan osób poszkodowanych.",
      },
      {
        title: "A — Actions (Działania)",
        desc: "Podaj swoją dokładną lokalizację (piętro, sektor A/B/C/D) i wykonywane czynności (np. „prowadzimy natarcie linią gaśniczą na kuchnię na 1. piętrze”).",
      },
      {
        title: "N — Needs (Potrzeby)",
        desc: "Wskaż jasno, czego potrzebujesz, aby bezpiecznie dokończyć zadanie — lub wprost powiedz „Na ten moment brak dodatkowych potrzeb”.",
      },
    ],
    table: {
      caption: "Schemat raportu CAN — przykładowa struktura",
      headers: ["Litera", "Znaczenie (EN / PL)", "Przykładowa treść meldunku"],
      rows: [
        ["C", "Conditions (Warunki)", "Silne zadymienie na 1. piętrze, zero widoczności, pożar zlokalizowany w kuchni."],
        ["A", "Actions (Działania)", "Rota Engine 18 podaje wodę linią natarcia; wstępne przeszukanie korytarza czyste."],
        ["N", "Needs (Potrzeby)", "Potrzebujemy wentylacji poziomej od strony Charlie i wsparcia do otwarcia sufitu."],
      ],
    },
    safety: {
      level: "info",
      title: "Raportuj również brak potrzeb",
      items: [
        "Wypowiedzenie słowa „Potrzeb brak / No additional needs at this time” daje IC jasny sygnał, że nie pominąłeś ostatniej części meldunku.",
        "Jeżeli warunki (Conditions) gwałtownie się pogarszają (np. gęsty pulsujący dym, trzask konstrukcji), nie czekaj na kolejne pytania — zgłoś to od razu.",
      ],
    },
    rpExample: {
      title: "Raport CAN po wejściu do płonącego mieszkania",
      dispatch: "Akcja gaśnicza w domu jednorodzinnym przy Forum Drive 22.",
      radio: [
        "Forum Command, tu Engine 18 z raportem CAN.",
        "Engine 18, nadawaj CAN.",
        "Command: Warunki — gęsty czarny dym do połowy ściany na parterze, aktywny ogień w tylnym pokoju. Działania — prowadzimy natarcie główną linią i sprawdzamy sąsiednie pokoje. Potrzeby — prosimy o wentylację nadciśnieniową przez drzwi główne i linię wsparcia z Truck 18.",
        "Przyjęto Engine 18. Truck 18, ustawcie wentylator na Alpha i przygotujcie drugą rotę.",
      ],
      narrative: [
        "Dowódca otrzymuje w 12 sekund kompletną sytuację ze środka budynku i może natychmiast skoordynować wentylację z zespołem gaśniczym.",
      ],
      rpNote:
        "Format CAN sprawdza się doskonale w FiveM RP również w ratownictwie drogowym i medycznym (np. „2 osoby przytomne, stabilizujemy auto, potrzebujemy drugiego Medic”).",
    },
    commonMistakes: [
      "Meldowanie „działamy, jest OK” bez konkretnych warunków w środku.",
      "Pominięcie lokalizacji wewnątrz budynku (IC nie wie, czy jesteście w piwnicy, czy na piętrze).",
      "Mówienie tylko o potrzebach („dajcie więcej ludzi!”) bez wyjaśnienia, co się dzieje.",
    ],
    relatedIds: ["cat05-meldowanie-przyjazdu", "cat05-komunikacja-z-ic", "cat06-iap"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710"],
  },
  {
    id: "cat05-potwierdzanie-zgloszen",
    categoryId: "cat-05",
    code: "5.5",
    title: "Potwierdzanie zgłoszeń i rozkazów (Acknowledgment & Read-Back)",
    shortTitle: "Potwierdzanie zgłoszeń",
    badge: "Łączność • Kontrola błędów",
    standardType: "real",
    tags: ["potwierdzanie", "read-back", "copy", "received", "akceptacja rozkazu", "echo", "błąd komunikacji"],
    summary:
      "Zasada zamkniętej pętli komunikacyjnej (Closed-Loop Communication): każdy kluczowy rozkaz, dyspozycja, zmiana kanału lub parametr zagrożenia muszą zostać potwierdzone, a najważniejsze z nich — powtórzone dosłownie (Read-Back).",
    photoId: "fire_dispatch",
    basicInfo: [
      "Samo słowo „Przyjęto (Copy)” nie zawsze wystarcza. W sytuacjach wysokiego stresu, hałasu i dużego ryzyka stosuje się metodę Read-Back (powtórzenie sedna polecenia własnymi słowami). Dzięki temu nadawca ma pewność, że odbiorca usłyszał poprawny adres, kanał, zadanie lub informację o zagrożeniu.",
      "Przykładem jest zmiana kanału lub trybu działań: gdy IC ogłasza przejście z trybu natarcia (Offensive) na obronny (Defensive) albo wzywa do ewakuacji, każdy dowódca zastępu musi potwierdzić, że zrozumiał rozkaz i wycofuje swoich ludzi.",
      "W rutynowych komunikatach Dispatch potwierdzenie zgłoszenia oznacza przejście jednostki do statusu „Responding / En Route” (w drodze) wraz z ewentualnym powtórzeniem kanału taktycznego lub informacji o zagrożeniu (np. możliwe osoby wewnątrz).",
    ],
    purpose:
      "Wyeliminowanie cichych błędów komunikacyjnych, w których nadawca zakłada, że rozkaz dotarł, mimo że odbiorca go nie usłyszał lub zrozumiał błędnie.",
    whenToUse: [
      "Po otrzymaniu każdego nowego zadysponowania od Dispatch.",
      "Przy zmianie kanału taktycznego (np. przejście na TAC 2).",
      "Po otrzymaniu rozkazu taktycznego od IC (zwłaszcza dotyczącego wejścia do budynku, wycofania lub odcięcia mediów).",
      "Podczas przekazywania informacji medycznych, adresów oraz krytycznych ostrzeżeń (np. przewód pod napięciem).",
    ],
    equipment: [
      { name: "Radiotelefon z czystym odbiorem", note: "Sprawdzenie blokady szumów (squelch)" },
      { name: "Notatnik / tablet MDT w pojeździe", note: "Zapisanie adresu, hydrantu i uwag ze zgłoszenia" },
    ],
    flowchart: {
      title: "Zamknięta pętla komunikacyjna (Closed-Loop)",
      nodes: [
        { id: "n1", label: "Nadawca przekazuje rozkaz / dyspozycję", type: "start" },
        { id: "n2", label: "Czy to decyzja krytyczna lub zmiana taktyki?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Read-Back: Odbiorca powtarza sedno rozkazu", type: "process", detail: "Np. „Przyjęto, wycofujemy ludzi z budynku, przechodzimy w Defensive”." },
        { id: "n4", label: "Krótkie potwierdzenie: „Przyjęto (Copy)” + status", type: "process" },
        { id: "n5", label: "Nadawca weryfikuje poprawność i zatwierdza", type: "end", detail: "W razie błędu natychmiast koryguje." },
      ],
    },
    steps: [
      {
        title: "Słuchaj do końca zanim odpowiesz",
        desc: "Zwróć uwagę na liczby: numer domu, piętro, sektor, numer kanału TAC i liczbę poszkodowanych.",
      },
      {
        title: "Potwierdź przyjęcie dyspozycji (Responding / En Route)",
        desc: "Przy wyjeździe ze stacji zawsze podaj kryptonim jednostki, potwierdzenie adresu lub rodzaju zdarzenia oraz status wyjazdu.",
      },
      {
        title: "Zastosuj Read-Back przy rozkazach taktycznych",
        desc: "Zamiast samego „Copy”, powtórz krótkie zadanie: „Engine 18 przyjęło — zabezpieczamy hydrant przy rogu Carson i podajemy linię zasilającą”.",
      },
    ],
    safety: {
      level: "warning",
      title: "Brak potwierdzenia = brak wykonania",
      items: [
        "W doktrynie FEMA/USFA niepotwierdzony rozkaz traktuje się tak, jakby nigdy nie dotarł do adresata.",
        "Jeśli po dwóch próbach wywołania zastęp w strefie gorącej nie odpowiada, dowódca (IC) ma obowiązek potraktować to jako potencjalny incydent bezpieczeństwa i wysłać sprawdzenie.",
      ],
    },
    rpExample: {
      title: "Potwierdzenie zmiany trybu działań przez Read-Back",
      dispatch: "Pożar pustostanu — gwałtowny wzrost ryzyka zawalenia dachu.",
      radio: [
        "Wszystkie jednostki, tu Command. Przechodzimy w tryb obronny (Defensive). Wszystkie roty natychmiast opuszczają budynek. Potwierdźcie kolejno.",
        "Command, Engine 18 przyjęło — tryb obronny, wycofujemy rotę przez drzwi Alpha.",
        "Command, Truck 18 przyjęło — tryb obronny, schodzimy z dachu i zbieramy się przy wozie.",
        "Przyjęto od obu jednostek. Po wyjściu zgłoście pełen stan osobowy (PAR).",
      ],
      narrative: [
        "Samo „Copy” mogłoby ukryć fakt, że ktoś źle usłyszał komendę. Powtórzenie „tryb obronny, wycofujemy rotę” eliminuje jakiekolwiek wątpliwości.",
      ],
      rpNote:
        "W FiveM RP Read-Back brzmi niezwykle profesjonalnie i pomaga wszystkim graczom w drużynie upewnić się, jakie zadanie mają w danej chwili odegrać.",
    },
    commonMistakes: [
      "Odpowiadanie „Ok” lub „Jasne” bez identyfikacji własnej jednostki.",
      "Brak potwierdzenia wyjazdu (En Route) na wezwanie Dispatch.",
      "Niesłuchanie powtórzenia od odbiorcy (brak korekty, gdy jednostka pomyliła ulicę lub kanał).",
    ],
    relatedIds: ["cat05-wywolywanie-jednostek", "cat05-komunikacja-z-dispatch", "cat06-accountability-par"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500"],
  },
  {
    id: "cat05-meldowanie-przyjazdu",
    categoryId: "cat-05",
    code: "5.6",
    title: "Meldowanie przyjazdu (On-Scene Arrival Report / Initial Size-Up)",
    shortTitle: "Meldowanie przyjazdu",
    badge: "Łączność • Pierwszy raport z miejsca",
    standardType: "real",
    tags: ["on-scene", "arrival report", "initial size-up", "pierwsza jednostka", "meldunek przyjazdu", "ic", "tryb działania"],
    summary:
      "Najważniejszy meldunek całego incydentu — nadawany przez pierwszą przybyłą jednostkę. Zawiera ocenę obiektu, widocznych zagrożeń, trybu działania, lokalizacji ewentualnego dowodzenia oraz decyzji o przejęciu komendy (IC).",
    photoId: "veh_fire_engine",
    basicInfo: [
      "W amerykańskiej straży pożarnej mówi się, że „pierwsze 5 minut określa kolejne 5 godzin”. Meldunek przyjazdu (Initial Radio Report / On-Scene Size-Up) pierwszej jednostki daje dyspozytorni i kolejnym wozom jasny obraz, czego mają się spodziewać i jak się ustawić.",
      "Standardowy meldunek przyjazdu składa się z 6 stałych elementów: 1) Identyfikacja i status „On Scene” (na miejscu), 2) Opis obiektu lub zdarzenia (np. dom parterowy, 2 auta), 3) Co widać z zewnątrz (brak oznak, lekki/gęsty dym, widoczne płomienie), 4) Bezpośrednie działania i tryb pracy (Offensive / Investigative / Defensive), 5) Potrzeby początkowe (np. kolejna jednostka, EMS, woda z hydrantu), 6) Przejęcie dowodzenia i nazwa Command.",
      "Jeżeli na miejscu nic nie widać (Nothing Showing), pierwsza jednostka również natychmiast to melduje, informując, że udaje się na rozpoznanie („Engine 18 na miejscu, nic nie widać z zewnątrz, sprawdzamy obiekt — tryb rozpoznawczy / Investigating”). Kolejne jednostki wtedy zwalniają lub oczekują zgodnie z procedurą lokalną.",
    ],
    purpose:
      "Szybkie ustanowienie kontroli nad incydentem, potwierdzenie prawdziwości zgłoszenia i przekazanie kolejnym zastępom krytycznych informacji dojazdowych.",
    whenToUse: [
      "Natychmiast po zatrzymaniu pierwszego pojazdu w zasięgu wzroku zdarzenia (jeszcze przed opuszczeniem kabiny, jeśli sytuacja jest oczywista).",
      "Każda kolejna przybywająca jednostka składa skrócony meldunek (np. „Truck 18 na miejscu, oczekuję na przydział” lub melduje się bezpośrednio do IC).",
    ],
    equipment: [
      { name: "Radiotelefon samochodowy (Mobile Radio)", note: "Używany przez dowódcę z kabiny przy zatrzymaniu" },
      { name: "Wyposażenie osobiste PPE i radio nasobne", note: "Natychmiast po wyjściu do pełnego obchodu 360°" },
    ],
    flowchart: {
      title: "Kolejność elementów meldunku przyjazdu (Initial Size-Up)",
      nodes: [
        { id: "n1", label: "Zatrzymanie pierwszej jednostki w bezpiecznej odległości", type: "start" },
        { id: "n2", label: "Status: „[Jednostka] na miejscu (On Scene)”", type: "process" },
        { id: "n3", label: "Opis obiektu + warunki (Nothing Showing / Smoke / Fire)", type: "process" },
        { id: "n4", label: "Działania wstępne i tryb (Investigating / Offensive / Defensive)", type: "process" },
        { id: "n5", label: "Ustanowienie Command (np. „[Ulica] Command”)", type: "process", detail: "Dodatkowe potrzeby lub prośba o podniesienie alarmu." },
        { id: "n6", label: "Wykonanie obchodu 360° i ewentualna korekta meldunku", type: "end" },
      ],
    },
    steps: [
      {
        title: "Oceń sytuację już na dojeździe",
        desc: "Zwróć uwagę na słup dymu, zaparkowane samochody, linie energetyczne, hydranty oraz dostęp dla drabiny (Truck) przed zatrzymaniem.",
      },
      {
        title: "Nadaj krótki, pełny Initial Size-Up",
        desc: "Nie wysiadaj z pojazdu bez zgłoszenia przyjazdu. Meldunek powinien trwać około 15–20 sekund i obejmować fakty, nie domysły.",
      },
      {
        title: "Ustanów tymczasowe dowodzenie (Command)",
        desc: "Użyj nazwy ulicy lub obiektu (np. „Davis Command”) — nazwa ta pozostanie stała nawet po przyjeździe Battalion Chief.",
      },
      {
        title: "Uzupełnij raport po obchodzie 360°",
        desc: "Jeśli obchód wokół budynku ujawni np. płomień od strony Charlie (z tyłu) lub uwięzioną osobę, natychmiast zaktualizuj dane dla IC / Dispatch.",
      },
    ],
    safety: {
      level: "warning",
      title: "Nie wjeżdżaj „w ciemno” pod źródło zagrożenia",
      items: [
        "W przypadku zgłoszeń HazMat, wycieku gazu lub pożaru dużego budynku zatrzymaj pojazd w bezpiecznej odległości i pod wiatr (upwind/uphill), zanim nadasz meldunek przyjazdu.",
        "Nie zgłaszaj „pożar opanowany” podczas pierwszego Size-Up — to status końcowy po dokładnej kontroli.",
      ],
    },
    rpExample: {
      title: "Wzór wzorowego meldunku przyjazdu w FiveM RP",
      dispatch: "Zgłoszenie dymu z budynku mieszkalnego przy Grove Street 402.",
      radio: [
        "Dispatch, tu Engine 18 — na miejscu (On Scene) przy Grove Street 402. Jednopiętrowy dom drewniany, widoczny gęsty czarny dym z okna na piętrze od strony Alpha. Przechodzimy w tryb natarcia i ratownictwa (Offensive), rozwijamy linię z własnego zbiornika. Engine 18 obejmuje dowodzenie jako Grove Command. Proszę potwierdzić wyjazd Truck 18 oraz zespołu Medic.",
        "Przyjęto Engine 18 — Grove Command ustanowione. Truck 18 i Medic 18 w drodze, ETA 2 minuty.",
      ],
      narrative: [
        "Pierwsza jednostka przekazała typ budynku, warunki, zamiary taktyczne, nazwę dowodzenia i potwierdziła potrzebę wsparcia w jednym spójnym komunikacie.",
      ],
      rpNote:
        "Taki meldunek przyjazdu na FiveM RP od razu buduje klimat profesjonalnego amerykańskiego departamentu i ułatwia grę pozostałym służbom oraz dyspozytorowi.",
    },
    commonMistakes: [
      "Meldowanie wyłącznie „18 na miejscu” bez żadnego opisu zdarzenia.",
      "Pominięcie ustanowienia Command (efekt: nikt nie wie, kto dowodzi).",
      "Meldowanie przyjazdu dopiero po 2 minutach, gdy załoga dawno już rozwija węże.",
      "Zgłaszanie szczegółów, których jeszcze nie widać („na pewno w środku są 3 osoby i butla z gazem”).",
    ],
    relatedIds: ["cat05-meldunki-sytuacyjne", "cat05-rozpoczecie-dzialan", "cat06-pierwszy-dowodca"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "lafd"],
  },
  {
    id: "cat05-rozpoczecie-dzialan",
    categoryId: "cat-05",
    code: "5.7",
    title: "Meldowanie rozpoczęcia działań (Task Assignment & Starting Operations)",
    shortTitle: "Rozpoczęcie działań",
    badge: "Łączność • Kontrola załóg",
    standardType: "real",
    tags: ["rozpoczęcie działań", "making entry", "water on fire", "wejście do strefy", "accountability", "zadanie"],
    summary:
      "Zasady zgłaszania momentu faktycznego wejścia do strefy zagrożenia (IDLH), podania pierwszego prądu wody, rozpoczęcia cięcia hydraulicznego lub wejścia na dach. Kluczowe dla ewidencji czasu i bezpieczeństwa ratowników.",
    photoId: "structure_fire_flames",
    basicInfo: [
      "W systemach bezpieczeństwa straży pożarnej (OSHA 29 CFR 1910.134 i NFPA 1500) dowódca incydentu musi znać dokładny moment, w którym rota przekracza próg strefy bezpośredniego zagrożenia życia i zdrowia (IDLH — np. wchodzi do zadymionego budynku).",
      "Krótkie meldunki o rozpoczęciu kluczowych kamieni milowych pozwalają Dispatch notować czasy operacyjne (Benchmarki): „Entry made” (wejście do budynku), „Water on the fire” (woda na ogień), „Extrication started” (rozpoczęcie uwalniania), „Primary search underway” (trwa przeszukanie pierwotne).",
      "Zawsze zgłasza się również lokalizację wejścia (np. „przez drzwi Alpha”) i liczbę osób wchodzących w skład zespołu (np. „rota dwuosobowa na powietrzu”).",
    ],
    purpose:
      "Zapewnienie pełnej kontroli nad tym, kto, ilu ratowników, gdzie i w jakim celu rozpoczął pracę w strefie zagrożenia.",
    whenToUse: [
      "Przed przekroczeniem drzwi do zadymionego lub płonącego obiektu (zawsze w składzie minimum 2 osób, zasada 2-In/2-Out).",
      "Przy rozpoczęciu wentylacji dachu, cięcia pojazdu, akcji wodnej lub wejściu do strefy ciepłej/gorącej HazMat.",
      "Gdy pierwszy prąd wody zostaje skierowany na źródło ognia (Water on the Fire).",
    ],
    equipment: [
      { name: "Radiotelefon nasobny i aparat SCBA", note: "Sprawdzenie ciśnienia w butli przed zgłoszeniem wejścia" },
      { name: "Znaczniki ewidencji załogi (Accountability Tags)", note: "Przekazanie do punktu ewidencyjnego / dowódcy" },
    ],
    flowchart: {
      title: "Zgłoszenie rozpoczęcia działań w strefie zagrożenia",
      nodes: [
        { id: "n1", label: "Zespół gotowy przed strefą zagrożenia", type: "start" },
        { id: "n2", label: "Kontrola PPE, SCBA i 2-In/2-Out", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n4", label: "Wstrzymaj wejście (wyjątek: natychmiastowe ratowanie życia)", type: "warning" },
        { id: "n3", label: "Meldunek: liczba ratowników + miejsce wejścia + zadanie", type: "process" },
        { id: "n5", label: "IC / Dispatch zapisuje czas rozpoczęcia (Benchmark)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Sprawdź zespół i sprzęt przed zgłoszeniem",
        desc: "Upewnij się, że wszyscy ratownicy mają zapięte SCBA, aktywne czujniki PASS oraz dostępny środek łączności.",
      },
      {
        title: "Zgłoś wejście i dokładną stronę budynku",
        desc: "Podaj krótką formułę: „Command, Engine 18 — dwuosobowa rota wchodzi przez stronę Alpha z linią natarcia, cel: gaszenie parteru i przeszukanie”.",
      },
      {
        title: "Zamelduj kluczowy moment działania",
        desc: "Po osiągnięciu ogniska pożaru poinformuj krótko o „Water on the fire” (podaniu wody) — jest to kluczowy benchmark dla dowódcy.",
      },
    ],
    safety: {
      level: "danger",
      title: "Nigdy nie wchodź do strefy IDLH „po cichu”",
      items: [
        "Rota, która nie zgłosiła wejścia i drzwi, którymi weszła, jest w razie wypadku ekstremalnie trudna do odnalezienia przez RIT.",
        "Jeżeli zmieniasz plan i wchodzisz innym wejściem (np. przez bok Charlie), musisz natychmiast zaktualizować tę informację w radiu.",
      ],
    },
    rpExample: {
      title: "Meldowanie wejścia i podania wody",
      dispatch: "Pożar sklepu spożywczego przy Innocence Blvd.",
      radio: [
        "Innocence Command, tu Engine 18. Dwie osoby na powietrzu wchodzą drzwiami Alpha z linią główną — rozpoczynamy natarcie i przeszukanie sali sprzedaży.",
        "Przyjęto Engine 18 — wejście Alpha odnotowane, czas rozpoczęcia zapisany.",
        "[Po 2 minutach] Command, Engine 18 — dotarliśmy do zaplecza, podajemy wodę na ogień (Water on the fire).",
        "Przyjęto, Water on the fire odnotowane.",
      ],
      narrative: [
        "Krótkie raporty pozwalają dowódcy oraz dyspozytorowi dokładnie kontrolować zużycie powietrza w butlach (typowy czas ok. 20–30 minut) i przebieg akcji.",
      ],
      rpNote:
        "W FiveM RP ten nawyk znacząco podnosi realizm oraz pomaga w późniejszym opisywaniu raportów powypadkowych i akcji szkoleniowych.",
    },
    commonMistakes: [
      "Wejście do zadymionego budynku bez żadnego meldunku do IC.",
      "Brak podania liczby ratowników wchodzących do strefy.",
      "Nieinformowanie o zmianie zadania (np. zamiast przeszukania parteru rota poszła na piętro).",
    ],
    relatedIds: ["cat05-meldowanie-przyjazdu", "cat05-meldunki-sytuacyjne", "cat06-accountability-par"],
    sourceIds: ["osha_fire", "nfpa_1500", "fema_nims"],
  },
  {
    id: "cat05-prosba-o-wsparcie",
    categoryId: "cat-05",
    code: "5.8",
    title: "Prośba o wsparcie (Requesting Additional Resources)",
    shortTitle: "Prośba o wsparcie",
    badge: "Łączność • Zasoby & Multi-Alarm",
    standardType: "real",
    tags: ["wsparcie", "additional resources", "second alarm", "mutual aid", "ems", "policja", "staging", "zasoby"],
    summary:
      "Jak precyzyjnie zgłaszać zapotrzebowanie na dodatkowe wozy gaśnicze, zespoły EMS, specjalistów HazMat/Rescue, policję (LSPD/LSSD/SAHP) lub podniesienie alarmu — wraz z określeniem priorytetu i miejsca zbiórki.",
    photoId: "multi_agency_scene",
    basicInfo: [
      "Jednym z najczęstszych błędów początkujących dowódców jest opóźnione wzywanie posiłków. W amerykańskiej doktrynie pożarniczej obowiązuje zasada: „Order early, cancel later” (zamów wcześniej, odwołasz później) — lepiej, żeby wóz zawrócił w drodze, niż żeby na miejscu zabrakło ludzi do uratowania życia lub ochrony sąsiedniego budynku.",
      "Prośba o wsparcie musi zawsze określać 4 elementy: 1) Jaki rodzaj i ile jednostek (np. 1x Engine, 2x Medic ALS, LSPD), 2) Z jakim priorytetem (pilnie/Emergency z sygnałami czy spokojnie/Non-Emergency), 3) Do jakiego zadania (np. zasilanie z hydrantu, blokada skrzyżowania, transport), 4) Gdzie mają się zgłosić (adres bezpośredni lub strefa wyczekiwania Staging Area).",
      "Jeśli potrzebne są inne służby (np. blokada autostrady, odcięcie prądu, pomoc medyczna, ciężki sprzęt budowlany), prośbę kieruje się do Dispatch, podając konkretny cel współpracy.",
    ],
    purpose:
      "Zapewnienie szybkiego i uporządkowanego dopływu właściwych zasobów bez blokowania dróg dojazdowych i bez niedookreślonych wezwań „wyślijcie wszystko!”.",
    whenToUse: [
      "Gdy obecne zasoby nie wystarczają do jednoczesnego ratowania ludzi, gaszenia i zabezpieczenia strefy.",
      "Przy pożarach szybko rozprzestrzeniających się, w obiektach wielkokondygnacyjnych lub przy dużym ryzyku ekspozycji.",
      "Gdy potrzebna jest specjalistyczna pomoc (HazMat, Technical Rescue, Utility — prąd/gaz, Heavy Tow, koroner, LSPD/SAHP).",
    ],
    equipment: [
      { name: "Radiotelefon (kanał Dispatch lub Command)", note: "Prośba o nowe zasoby zawsze trafia przez IC do Dispatch" },
      { name: "Lista typów jednostek SAFD (Alarm Assignments)", note: "Pomaga określić, jakiego sprzętu brakuje" },
    ],
    flowchart: {
      title: "Schemat prośby o wsparcie",
      nodes: [
        { id: "n1", label: "Zidentyfikowano lukę w zasobach / wzrost zagrożenia", type: "start" },
        { id: "n2", label: "Określ rodzaj + liczbę jednostek + zadanie", type: "process", detail: "Np. „1 dodatkowy Engine do ochrony ekspozycji Bravo”." },
        { id: "n3", label: "Określ priorytet i punkt dojazdu (Staging / kierunek)", type: "process" },
        { id: "n4", label: "Wyślij prośbę do IC (lub Dispatch, jeśli sam jesteś IC)", type: "process" },
        { id: "n5", label: "Odbierz potwierdzenie dyspozycji i szacowany czas (ETA)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Nazwij dokładnie typ jednostki i cel",
        desc: "Zamiast „wyślijcie wsparcie”, powiedz: „Proszę o 1 dodatkowy Medic ALS do oceny drugiego poszkodowanego oraz patrol LSPD do zamknięcia ulicy”.",
      },
      {
        title: "Wskaż bezpieczną trasę lub Staging Area",
        desc: "Podaj kierunek dojazdu (np. „od północy ulicą Elgin”), by nowe wozy nie utknęły w korku ani nie zablokowały dojazdu drabinie.",
      },
      {
        title: "Poproś o ETA (szacowany czas przyjazdu)",
        desc: "Wiedza, czy posiłki dotrą za 2 czy za 12 minut, bezpośrednio decyduje o bieżącej taktyce (np. czy czekać, czy bronić sąsiedniego domu).",
      },
    ],
    safety: {
      level: "info",
      title: "Zasada „Nie zamawiaj chaosu”",
      items: [
        "Wzywanie wszystkich wolnych jednostek bez przydziału (freelancing) prowadzi do zatłoczenia dróg dojazdowych i braku kontroli nad personelem.",
        "Gdy wzywasz inne służby (np. pogotowie energetyczne), zawsze przypomnij o bezpiecznej strefie postoju do momentu potwierdzenia zabezpieczenia przez straż.",
      ],
    },
    rpExample: {
      title: "Prośba o drugi alarm i służby współpracujące",
      dispatch: "Pożar hurtowni opon z dużą ilością gęstego dymu i ruchem na pobliskiej drodze.",
      radio: [
        "Dispatch, tu Cypress Command. Podnosimy zdarzenie do drugiego alarmu (2nd Alarm). Proszę o dwa dodatkowe wozy Engine, jeden Truck, jeden Medic oraz wsparcie LSPD do całkowitego zamknięcia skrzyżowania. Wszystkie nowe jednostki straży proszę kierować do strefy Staging na rogu Popular i Dutch London, dojazd od północy. Podajcie ETA.",
        "Cypress Command, tu Dispatch — przyjęto drugi alarm. Wysyłamy wskazane zasoby oraz informujemy LSPD. ETA pierwszych dodatkowych jednostek około 4 minuty.",
      ],
      narrative: [
        "Kierowcy wiedzą dokładnie, skąd nadjechać i gdzie się zatrzymać, a LSPD zna dokładne skrzyżowanie do zamknięcia.",
      ],
      rpNote:
        "Jeśli na serwerze FiveM RP jest ograniczona liczba aktywnych graczy SAFD, zamiast „2nd Alarm” wzywaj dostępne jednostki lub NPC/AI zgodnie z zasadami serwera, zachowując jednak precyzyjną formułę radiową.",
    },
    commonMistakes: [
      "Mówienie „potrzebuję pomocy” lub „wyślijcie wszystko co macie”.",
      "Zbyt późne proszenie o wsparcie, dopiero gdy ogień przejdzie na sąsiedni budynek.",
      "Brak podania kierunku dojazdu lub Staging Area (wszystkie wozy stają jeden za drugim na wężach).",
    ],
    relatedIds: ["cat05-meldunki-sytuacyjne", "cat06-staging-area", "cat06-wieksze-zdarzenia", "cat06-unified-command"],
    sourceIds: ["fema_nims", "nfpa_1710", "usfa", "safd_rp"],
  },
  {
    id: "cat05-zgloszenie-zagrozenia",
    categoryId: "cat-05",
    code: "5.9",
    title: "Zgłaszanie zagrożenia (Emergency Traffic / Urgent)",
    shortTitle: "Zgłaszanie zagrożenia",
    badge: "Łączność • Priorytet bezpieczeństwa",
    standardType: "real",
    tags: ["emergency traffic", "urgent", "zagrożenie", "przerwanie transmisji", "zawalenie", "flashover", "niebezpieczeństwo"],
    summary:
      "Procedura natychmiastowego wstrzymania bieżącej korespondencji radiowej w sytuacji nagłego zagrożenia (np. ryzyko zawalenia, zerwana linia energetyczna, flashover, agresywny świadek), gdy jeszcze nie doszło do uwięzienia strażaka (MAYDAY).",
    photoId: "hero_firefighters",
    basicInfo: [
      "Amerykańskie departamenty stosują wyraźną hierarchię pilności komunikatów radiowych: 1) Zwykły ruch operacyjny (Routine Traffic), 2) Urgent / Priority (pilne zagrożenie wymagające szybkiej uwagi, ale nie całkowitego zamrożenia eteru), 3) Emergency Traffic (najwyższy priorytet — natychmiastowe wstrzymanie wszystkich rozmów na kanale), 4) MAYDAY (bezpośrednie zagrożenie życia strażaka).",
      "Komunikat „Emergency Traffic” używa się m.in. wtedy, gdy ktoś zauważy nagłe oznaki zawalenia dachu, wybuch butli gazowej, zbliżający się pojazd taranujący strefę lub obecność uzbrojonego sprawcy. W przeciwieństwie do MAYDAY nie oznacza on, że strażak już jest uwięziony — ma temu zapobiec.",
      "Po usłyszeniu hasła „Emergency Traffic” wszystkie jednostki natychmiast przestają nadawać i przechodzą na pełen nasłuch, aż dowódca (IC) lub nadawca potwierdzi rozwiązanie zagrożenia i przywróci zwykły ruch radiowy („All clear / Resume normal traffic”).",
    ],
    purpose:
      "Natychmiastowe wyczyszczenie kanału radiowego w celu przekazania krytycznego ostrzeżenia chroniącego życie ratowników i osób postronnych.",
    whenToUse: [
      "Gdy zauważysz objawy bliskiego flashoveru, backdraftu lub pękanie konstrukcji nośnej.",
      "Gdy przewód elektryczny spadnie na pojazd lub ziemię w strefie działań.",
      "Gdy na miejscu pojawi się zagrożenie kryminalne (strzały, agresywny napastnik) — konieczność wycofania i wezwania LSPD.",
      "Gdy pojazd z zewnątrz przedrze się przez blokadę strefy wypadku.",
    ],
    equipment: [
      { name: "Radiotelefon nasobny — przycisk Emergency (pomarańczowy)", note: "Używany zgodnie z lokalną polityką (część departamentów aktywuje go wyłącznie dla MAYDAY)" },
      { name: "Sygnał dźwiękowy pojazdu (Air Horn)", note: "Wspierające ostrzeżenie akustyczne przy ewakuacji" },
    ],
    flowchart: {
      title: "Hierarchia pilności: Urgent vs Emergency Traffic vs MAYDAY",
      nodes: [
        { id: "n1", label: "Nagłe zagrożenie na miejscu zdarzenia", type: "start" },
        { id: "n2", label: "Czy strażak jest już zaginiony, uwięziony lub w bezpośrednim stanie zagrożenia życia?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Ogłoś MAYDAY x3 (patrz art. 5.10)", type: "warning" },
        { id: "n4", label: "Czy wymaga natychmiastowej ciszy radiowej dla bezpieczeństwa innych?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Ogłoś „EMERGENCY TRAFFIC” + zagrożenie + lokalizacja", type: "warning" },
        { id: "n6", label: "Ogłoś „URGENT” + krótki komunikat do IC", type: "process" },
      ],
    },
    steps: [
      {
        title: "Wyraźnie zatrzymaj ruch radiowy",
        desc: "Powiedz: „Emergency Traffic! Wszystkie jednostki wstrzymać korespondencję — [twoja jednostka] z pilnym ostrzeżeniem”.",
      },
      {
        title: "Podaj zagrożenie i sektor",
        desc: "Mów krótko i rzeczowo: „Ściana boczna Bravo zaczyna się odchylać, natychmiast opuścić strefę pod nią!”.",
      },
      {
        title: "Poczekaj na potwierdzenie IC",
        desc: "IC lub Safety Officer potwierdza przyjęcie i wydaje polecenie (np. ewakuacja, wyznaczenie strefy zawalenia).",
      },
      {
        title: "Przywrócenie normalnego ruchu",
        desc: "Tylko IC znosi stan Emergency Traffic komunikatem: „All units, Emergency Traffic cleared / resume normal radio traffic”.",
      },
    ],
    safety: {
      level: "danger",
      title: "Nie nadużywaj hasła Emergency Traffic",
      items: [
        "Emergency Traffic jest zarezerwowane dla realnego zagrożenia życia, zdrowia lub stabilności obiektu — nigdy dla pytań logistycznych.",
        "Gdy usłyszysz „Emergency Traffic”, natychmiast zdejmij palec z PTT i nie pytaj „co się stało?” — słuchaj komunikatu.",
      ],
    },
    rpExample: {
      title: "Ostrzeżenie o zerwanej linii wysokiego napięcia",
      dispatch: "Wypadek drogowy z uderzeniem w słup energetyczny.",
      radio: [
        "EMERGENCY TRAFFIC! Wszystkie jednostki wstrzymać korespondencję, tu Engine 18.",
        "Engine 18 z Emergency Traffic, nadawaj — kanał jest czysty.",
        "Zauważyliśmy zerwany przewód energetyczny pod napięciem leżący w kałuży przy tylnym lewym kole auta B. Wszyscy wycofują się 15 metrów od pojazdu i słupa. Potrzebujemy pilnie pogotowia energetycznego.",
        "Przyjęto Engine 18 — wszystkie jednostki utrzymać dystans od strony auta B. Dispatch, priorytetowo energetyka.",
      ],
      narrative: [
        "Każdy ratownik, w tym nadjeżdżający Medic i policjant, błyskawicznie przerywa pracę i nie wchodzi w niebezpieczną kałużę.",
      ],
      rpNote:
        "Emergency Traffic to jedno z najbardziej emocjonujących i realistycznych narzędzi w FiveM RP — używaj go świadomie i wyłącznie przy realnym zagrożeniu.",
    },
    commonMistakes: [
      "Mówienie w eterze podczas trwania Emergency Traffic („kto to mówił?”, „powtórz bo nie słyszałem”).",
      "Używanie Emergency Traffic do błahych spraw typu „brakuje wody w bidonie”.",
      "Brak podania dokładnej lokalizacji zagrożenia (strona Alpha/Bravo/Charlie/Delta).",
    ],
    relatedIds: ["cat05-komunikaty-alarmowe", "cat05-dyscyplina-radiowa", "cat06-safety-officer", "cat06-strefy-bezpieczenstwa"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500", "niosh_fire"],
  },
  {
    id: "cat05-komunikaty-alarmowe",
    categoryId: "cat-05",
    code: "5.10",
    title: "Komunikaty alarmowe (MAYDAY, LUNAR & Evacuation Tones)",
    shortTitle: "Komunikaty alarmowe",
    badge: "KRYTYCZNY • MAYDAY & Ewakuacja",
    standardType: "real",
    tags: ["mayday", "lunar", "evacuation tones", "ewakuacja", "emergency alert", "rit", "air horn", "par", "ratownik w zagrożeniu"],
    summary:
      "Najważniejsza procedura bezpieczeństwa życia strażaków: jak i kiedy ogłosić MAYDAY, jak podać meldunek LUNAR (Location, Unit, Name, Assignment, Resources) oraz jak reagować na sygnał natychmiastowej ewakuacji obiektu (Evacuation Tones).",
    photoId: "fire_radio",
    basicInfo: [
      "MAYDAY to międzynarodowy i amerykański komunikat alarmowy najwyższego priorytetu oznaczający, że strażak (lub cała rota) znalazł się w bezpośrednim zagrożeniu życia: zgubił się, został uwięziony, spadł przez podłogę, skończyło mu się powietrze (low air / out of air) lub stracił przytomność partnera.",
      "Do przekazania danych w trakcie MAYDAY stosuje się akronim LUNAR (lub warianty jak LIP/CAN): Location (dokładna lub ostatnia znana lokalizacja), Unit (jednostka/zastęp), Name (imię/identyfikator ratownika), Assignment (przydzielone zadanie), Resources (jakiej pomocy potrzebujesz i ile powietrza zostało w butli, np. „500 PSI / 10%”).",
      "Sygnały ewakuacji (Evacuation Tones) w USA to zazwyczaj kombinacja trzech długich dźwięków syreny pneumatycznej (Air Horn) z wozów strażackich trwających ok. 3 sekundy każdy, powtarzanych wielokrotnie, połączona ze specjalnym tonem radiowym (Alert Tone) oraz jednoznacznym komunikatem głosowym IC: „All units evacuate the structure immediately!”.",
      "Gdy padnie MAYDAY, żaden inny zastęp nie porzuca samowolnie swojego stanowiska ani nie rusza „hurtem” na ratunek — do akcji ratunkowej wchodzi dedykowany zespół RIT (Rapid Intervention Team), a pozostali ratownicy mogą otrzymać osobny kanał taktyczny, by utrzymać ciszę radiową wokół MAYDAY.",
    ],
    purpose:
      "Zapewnienie maksymalnej szansy na przeżycie ratownika w kryzysie oraz bezpieczne, uporządkowane wycofanie całego personelu w przypadku zagrożenia katastrofalnego.",
    whenToUse: [
      "MAYDAY: natychmiast przy utracie orientacji, uwięzieniu, zawaleniu, upadku, braku powietrza lub awarii sprzętu ODO (nie czekaj na ostatnie sekundy tlenu!).",
      "Evacuation Tones: na rozkaz IC lub Safety Officer w obliczu nieuchronnego zawalenia konstrukcji, wybuchu, ekstremalnego flashoveru lub utraty kontroli nad pożarem.",
    ],
    equipment: [
      { name: "Radiotelefon z przyciskiem alarmowym (Emergency Button)", note: "Aktywacja wysyła ID ratownika do Dispatch/IC" },
      { name: "Czujnik bezruchu PASS", note: "Ręczna aktywacja zwiększa szanse odnalezienia akustycznego" },
      { name: "Syrena pneumatyczna (Air Horn) wozu gaśniczego", note: "Sygnał akustyczny ewakuacji (3x długi dźwięk)" },
    ],
    flowchart: {
      title: "Procedura MAYDAY i reakcja dowództwa",
      nodes: [
        { id: "n1", label: "Zagrożenie życia strażaka (uwięzienie / brak powietrza / zagubienie)", type: "start" },
        { id: "n2", label: "Ogłoś: „MAYDAY, MAYDAY, MAYDAY!” + przycisk Emergency", type: "warning" },
        { id: "n3", label: "Nadaj raport LUNAR (Lokalizacja, Jednostka, Imię, Zadanie, Zasoby/PSI)", type: "process" },
        { id: "n4", label: "IC wstrzymuje kanał, uruchamia RIT i potwierdza odbiór", type: "process", detail: "Ewentualne przeniesienie gaszenia na inny kanał TAC." },
        { id: "n5", label: "Aktywuj PASS, szukaj schronienia, oszczędzaj powietrze", type: "process" },
        { id: "n6", label: "IC przeprowadza PAR dla pozostałych jednostek", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ogłoś MAYDAY natychmiast i trzy razy",
        desc: "„MAYDAY, MAYDAY, MAYDAY! [Twoja jednostka] na kanale [nazwa kanału]”. Powtórzenie trzy razy przykuwa natychmiastową uwagę i otwiera ciszę radiową.",
      },
      {
        title: "Przekaż meldunek LUNAR",
        desc: "Zachowaj możliwie największy spokój, aby nie przyspieszać oddechu i nie marnować powietrza. Podaj: gdzie jesteś, z jakiej jednostki, jak się nazywasz, co robiłeś oraz czego potrzebujesz (np. „przecinak, dodatkowa butla, mam mało powietrza”).",
      },
      {
        title: "Przełącz działania ratownicze (IC + RIT)",
        desc: "IC natychmiast potwierdza MAYDAY, utrzymuje kontakt głosowy z ratownikiem (nie rozłącza się psychicznie!), wysyła zespół RIT i zarządza PAR dla pozostałych załóg.",
      },
      {
        title: "Ewakuacja budynku (Evacuation Tones)",
        desc: "Po usłyszeniu 3 długich dźwięków Air Horn i komunikatu głosowego natychmiast przerwij pracę, opuść strefę najkrótszą bezpieczną drogą i zamelduj pełny stan osobowy (PAR) przy swoim wozie.",
      },
    ],
    table: {
      caption: "Akronim LUNAR — obowiązkowe elementy zgłoszenia MAYDAY",
      headers: ["Litera", "Pojęcie (EN / PL)", "Pytanie pomocnicze", "Przykład"],
      rows: [
        ["L", "Location (Lokalizacja)", "Gdzie dokładnie lub ostatnio byłeś?", "2. piętro, pokój od strony Charlie/Delta"],
        ["U", "Unit (Jednostka)", "Do jakiego zastępu należysz?", "Engine 18 — rota wewnętrzna"],
        ["N", "Name (Imię / Nazwisko)", "Kto potrzebuje pomocy?", "Strażak A. Nowak (lub drugi z pary)"],
        ["A", "Assignment (Zadanie)", "Jakie zadanie wykonywałeś?", "Przeszukanie pierwotne (Primary Search)"],
        ["R", "Resources (Potrzeby / Powietrze)", "Co się stało i ile masz powietrza?", "Zawalona belka na nodze, 800 PSI (25%)"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasada bezwzględna: lepiej wezwać MAYDAY za wcześnie niż za późno",
      items: [
        "W analizach śmiertelnych wypadków NIOSH najczęstszym błędem jest zwlekanie z MAYDAY („sam się jakoś wyplączę”), aż skończy się powietrze.",
        "Gdy trwa MAYDAY, pozostali strażacy zachowują absolutną ciszę radiową — nie podpowiadają, nie komentują, nie pytają co się dzieje.",
        "Nigdy nie wyłączaj radiotelefonu i nie zdejmuj maski SCBA w zadymionym pomieszczeniu, aby „lepiej krzyczeć”.",
      ],
    },
    rpExample: {
      title: "Scenariusz MAYDAY + uruchomienie RIT",
      dispatch: "Pożar starej kamienicy. Rota Engine 18 pracuje na drugim piętrze.",
      radio: [
        "MAYDAY, MAYDAY, MAYDAY! Tu Engine 18, Firefighter Kowalski!",
        "Wszystkie jednostki wstrzymać korespondencję! Engine 18 z MAYDAY, tu Command — słyszę cię, nadawaj LUNAR.",
        "Lokalizacja: 2. piętro, tył budynku przy oknie od strony Charlie. Jednostka: Engine 18. Imię: Kowalski, jestem sam — straciłem kontakt z partnerem. Zadanie: przeszukanie pokoju. Zasoby: zapadła się podłoga, noga zakleszczona, zostało mi ok. 20% powietrza.",
        "Przyjęto Kowalski, zostajesz ze mną na tym kanale. Aktywuj swój PASS i oszczędzaj oddech. RIT 18 — ruszacie natychmiast po Kowalskiego i drugiego członka Engine 18 od strony Charlie! Pozostałe jednostki przechodzą na TAC 2 i robią PAR.",
      ],
      narrative: [
        "Ruch radiowy zostaje natychmiast podzielony: poszkodowany ma spokojny, otwarty kanał z IC, RIT rusza precyzyjnie do celu, a akcja gaśnicza nie zagłusza ratowania kolegi.",
      ],
      rpNote:
        "W FiveM RP MAYDAY jest sytuacją wyjątkową — należy je odgrywać z pełną powagą, spokojnym tempem i bez chaosu w głosówkach.",
    },
    commonMistakes: [
      "Zwlekanie z ogłoszeniem MAYDAY do momentu wyczerpania powietrza w butli.",
      "Samowolne rzucenie swoich zadań przez inne zastępy („lecimy szukać kolegi”) bez zgody IC.",
      "Ignorowanie sygnału 3 długich trąbek Air Horn („jeszcze tylko dogaszę ten kąt”).",
      "Brak podania poziomu pozostałego powietrza i dokładnej strony budynku w LUNAR.",
    ],
    relatedIds: ["cat05-zgloszenie-zagrozenia", "cat05-dyscyplina-radiowa", "cat06-accountability-par", "cat06-safety-officer"],
    sourceIds: ["fema_nims", "niosh_fire", "nfpa_1500", "osha_fire", "usfa"],
  },
  {
    id: "cat05-zakonczenie-dzialan",
    categoryId: "cat-05",
    code: "5.11",
    title: "Meldunek zakończenia działań (Benchmarks & Clearing Scene)",
    shortTitle: "Zakończenie działań",
    badge: "Łączność • Benchmarki & Gotowość",
    standardType: "real",
    tags: ["zakończenie działań", "under control", "fire out", "clear scene", "available", "in service", "command terminated"],
    summary:
      "Jak zamykać etapy interwencji (Fire Knocked Down, Under Control, Overhaul Complete) oraz jak zgłaszać rozwiązanie dowodzenia (Command Terminated) i powrót pojazdów do gotowości operacyjnej.",
    photoId: "veh_fire_engine",
    basicInfo: [
      "W amerykańskim systemie raportowania pożarów kluczowe są tzw. Benchmarki końcowe, które Dispatch zapisuje ze znacznikiem czasu: „Primary Search All Clear” (wstępne przeszukanie — brak osób), „Fire Knocked Down” (ogień stłumiony/zgaszony z wierzchu), „Under Control” (pożar opanowany, nie ma ryzyka rozprzestrzenienia), „Secondary Search All Clear” (powtórne przeszukanie czyste).",
      "Samo ugaszenie płomieni nie oznacza końca akcji — następuje dogaszanie (Overhaul), kontrola kamerą termowizyjną i sprzątanie/zwijanie węży. Dopiero gdy wszystkie jednostki są gotowe i nie ma zagrożeń ukrytych, IC przekazuje obiekt właścicielowi, policji lub inspektorowi pożarowemu (Fire Investigator) i ogłasza „Command Terminated” (rozwiązanie dowodzenia).",
      "Każdy zwalniany pojazd osobno melduje powrót do gotowości: „Available / In Service” (gotowy do kolejnego wyjazdu) lub „Returning to Station — Out of Service” (wraca do remizy w celu uzupełnienia paliwa, wody lub sprzętu, chwilowo niedostępny).",
    ],
    purpose:
      "Precyzyjne dokumentowanie zakończenia interwencji, unikanie przedwczesnego opuszczania pogorzeliska oraz natychmiastowe aktualizowanie gotowości floty dla Dispatch.",
    whenToUse: [
      "Po opanowaniu każdego głównego etapu akcji (przeszukanie, ugaszenie, opanowanie).",
      "Przy zwalnianiu poszczególnych zastępów (np. niepotrzebnego już Medic lub Truck).",
      "W momencie całkowitego zakończenia działań i przekazania miejsca zdarzenia.",
    ],
    equipment: [
      { name: "Radiotelefon nasobny/samochodowy", note: "Powrót z kanału TAC na główny kanał Dispatch" },
      { name: "Kamera termowizyjna (TIC)", note: "Ostateczna weryfikacja ukrytych zarzewi przed meldunkiem końcowym" },
    ],
    flowchart: {
      title: "Kolejność meldunków końcowych",
      nodes: [
        { id: "n1", label: "Ogień zgaszony i sprawdzony TIC (Overhaul zakończony)", type: "start" },
        { id: "n2", label: "Benchmark: „Under Control” + wyniki przeszukań", type: "process" },
        { id: "n3", label: "Przekazanie miejsca (właściciel / LSPD / Fire Investigator)", type: "process" },
        { id: "n4", label: "„Command Terminated” — wyjście z kanału TAC", type: "process" },
        { id: "n5", label: "Jednostki meldują „Available” lub „Out of Service (rehab/refill)”", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ogłoś Benchmark „Under Control” dopiero po pewności",
        desc: "Upewnij się, że nie ma ukrytych zarzewi w ścianach lub dachu i nie grozi ponowne rozgorzenie.",
      },
      {
        title: "Zwolnij zbędne jednostki jako pierwsze",
        desc: "Pozwól wrócić do gotowości jednostkom wsparcia (np. Truck, drugi Engine, Medic), jeśli nie są już potrzebne przy dogaszaniu.",
      },
      {
        title: "Rozwiąż dowodzenie i zmień kanał na Dispatch",
        desc: "Ostatnia jednostka lub IC ogłasza zamknięcie kanału taktycznego i zakończenie dowodzenia, po czym każdy wóz podaje swój aktualny status gotowości.",
      },
    ],
    safety: {
      level: "warning",
      title: "Uważaj na przedwczesne „Available”",
      items: [
        "Wóz, który ma puste butle SCBA, zużyte węże lub wymaga wymiany zabrudzonych ubrań bojowych (dekontaminacja po pożarze), nie może zgłaszać pełnej gotowości „In Service” do czasu uzupełnienia sprzętu.",
        "Przed zdaniem miejsca zdarzenia poinformuj właściciela lub policję o obowiązku dozoru pogorzeliska (Fire Watch) oraz o odłączonych mediach (prąd/gaz).",
      ],
    },
    rpExample: {
      title: "Zamknięcie akcji pożaru domu",
      dispatch: "Akcja przy Grove Street 402 dobiega końca.",
      radio: [
        "Dispatch, tu Grove Command. Pożar opanowany (Under Control). Przeszukanie pierwotne i wtórne czyste. Overhaul zakończony, kamera termowizyjna nie wykazuje punktów ciepła. Miejsce przekazano LSPD oraz właścicielowi.",
        "Przyjęto Grove Command — zapisuję czas Under Control.",
        "Wszystkie jednostki, tu Grove Command — rozwiązuję dowodzenie (Command Terminated). Wracamy na kanał Dispatch.",
        "Dispatch, Engine 18 wolny, wracamy do stacji 18 (Available).",
        "Dispatch, Truck 18 chwilowo niedostępny — uzupełnienie sprzętu i butli w Station 18 (Out of Service).",
      ],
      narrative: [
        "Dyspozytor od razu wie, że Engine 18 może już jechać do kolejnego zdarzenia, a Truck 18 potrzebuje chwili na przywrócenie pełnej gotowości.",
      ],
      rpNote:
        "Nie zapominaj w FiveM RP o meldunku powrotu z kanału TAC na kanał główny Dispatch — to częsty błąd nawet u doświadczonych graczy.",
    },
    commonMistakes: [
      "Odjechanie z miejsca zdarzenia bez poinformowania Dispatch i bez zamknięcia Command.",
      "Zgłoszenie „Under Control”, gdy w poddaszu nadal pali się izolacja.",
      "Pozostawienie radia na kanale TAC po powrocie do remizy (jednostka nie słyszy kolejnego alarmu!).",
    ],
    relatedIds: ["cat05-komunikacja-z-dispatch", "cat06-przekazywanie-dowodzenia", "cat06-zarzadzanie-zasobami"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat05-komunikacja-miedzy-zastepami",
    categoryId: "cat-05",
    code: "5.12",
    title: "Komunikacja między zastępami (Crew-to-Crew Coordination)",
    shortTitle: "Między zastępami",
    badge: "Łączność • Koordynacja taktyczna",
    standardType: "real",
    tags: ["zastępy", "koordynacja", "wentylacja", "woda", "linia zasilająca", "tac", "face-to-face", "przekazywanie"],
    summary:
      "Zasady bezpośredniej komunikacji pomiędzy dwoma zastępami na miejscu akcji (np. Engine z Truck podczas wentylacji lub Engine z kierowcą przy pompie). Wyjaśnia, kiedy rozmawiać bezpośrednio, a kiedy włączyć IC.",
    photoId: "fire_crew_briefing",
    basicInfo: [
      "Nie każda prośba między dwoma zastępami musi iść okrężną drogą przez IC — zwłaszcza gdy zadania są już przydzielone i wymagają szybkiej synchronizacji (np. „Engine 18 do Truck 18: potrzebujemy otwarcia dachu po stronie Bravo, dajcie znać kiedy zaczniecie”).",
      "Najwyższą i najbezpieczniejszą formą komunikacji przy krótkim dystansie jest zawsze rozmowa bezpośrednia twarzą w twarz (Face-to-Face) — nie zajmuje pasma radiowego i pozwala uniknąć błędów.",
      "Gdy jednak zastępy podejmują decyzję zmieniającą główną taktykę (np. wybicie okna wentylacyjnego zmienia przepływ dymu dla roty wewnątrz!), IC zawsze musi być świadomy tej koordynacji — dlatego na wspólnym kanale taktycznym TAC słyszy wszystkie kluczowe ustalenia.",
    ],
    purpose:
      "Płynna synchronizacja działań równoległych (gaśniczych, wentylacyjnych, zasilania wodnego i ratownictwa medycznego) bez przeciążania dowódcy drobiazgami.",
    whenToUse: [
      "Podczas synchronizacji otwarcia wentylacji z zespołem gaśniczym wewnątrz (Coordinate Ventilation with Fire Attack).",
      "Podczas ustalania zasilania wodnego z hydrantu (Supply Line / Charge the Line).",
      "Przy przekazywaniu pacjenta od strażaków (Engine) do zespołu medycznego (Medic).",
    ],
    equipment: [
      { name: "Radiotelefony na wspólnym kanale TAC", note: "IC prowadzi nasłuch na tym samym kanale" },
      { name: "Kontakt głosowy i znaki świetlne/dźwiękowe", note: "Przy bezpośredniej bliskości (Face-to-Face)" },
    ],
    flowchart: {
      title: "Wybór drogi komunikacji między zastępami",
      nodes: [
        { id: "n1", label: "Potrzeba koordynacji z innym zastępem", type: "start" },
        { id: "n2", label: "Czy jesteście obok siebie w bezpiecznej strefie?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Rozmowa Face-to-Face (kanał pozostaje wolny)", type: "end" },
        { id: "n4", label: "Czy zmiana wpływa na plan IC lub bezpieczeństwo?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Przekaż przez IC lub na wspólnym TAC z potwierdzeniem", type: "end" },
        { id: "n6", label: "Bezpośrednie wywołanie na TAC: „[Zastęp B], [Zastęp A]”", type: "end" },
      ],
    },
    steps: [
      {
        title: "Synchronizuj operacje wpływające na przepływ powietrza",
        desc: "Truck nigdy nie wybija okna ani nie tnie dachu bez wcześniejszego komunikatu i zgody zespołu gaśniczego wewnątrz budynku.",
      },
      {
        title: "Używaj jasnych komend wodnych",
        desc: "Komendy typu „Open the line / Podaj wodę na linię 1” lub „Shut down / Zakręć wodę” muszą zawierać nazwę konkretnej linii lub pojazdu, aby kierowca nie zakręcił nie tej linii.",
      },
      {
        title: "Zachowaj przejrzystość dla IC",
        desc: "Jeśli bezpośrednia wymiana między zastępami zaczyna trwać dłużej niż 2 krótkie komunikaty, przenieście się na rozmowę bezpośrednią.",
      },
    ],
    safety: {
      level: "danger",
      title: "Nieskoordynowana wentylacja grozi nagłym rozgorzeniem",
      items: [
        "Wybicie okna przez drugi zastęp bez uprzedzenia roty wewnątrz może gwałtownie zasilić pożar w tlen i poparzyć strażaków.",
        "Zakręcenie złej linii wodnej przez operatora pompy zostawia ratowników wewnątrz strefy ognia bez osłony.",
      ],
    },
    rpExample: {
      title: "Koordynacja wentylacji pomiędzy Truck 18 i Engine 18",
      dispatch: "Pożar parterowego magazynu — trwa natarcie wewnętrzne.",
      radio: [
        "Engine 18, tu Truck 18 na TAC 1. Jesteśmy gotowi na otwarcie drzwi garażowych od strony Bravo do wentylacji. Czy mamy zgodę?",
        "Truck 18, tu Engine 18 — wstrzymajcie się jeszcze minutę! Dopiero docieramy do ognia, damy znać.",
        "[Po 60 sekundach] Truck 18, Engine 18 — woda jest na ogniu, możecie otwierać stronę Bravo.",
        "Przyjęto Engine 18, otwieramy drzwi Bravo.",
      ],
      narrative: [
        "Dowódca (IC) cały czas słyszy tę krótką wymianę na TAC 1 i nie musi pośredniczyć w każdym słowie, ale ma pełną świadomość chwili otwarcia budynku.",
      ],
      rpNote:
        "W FiveM RP takie krótkie wymiany między różnymi wozami sprawiają, że akcja wygląda jak zgrana praca zespołu, a nie zbiór niezależnych graczy.",
    },
    commonMistakes: [
      "Prywatne dogadywanie się między zastępami poza kanałem (np. na Discordzie OOC zamiast przez radio IC).",
      "Rozbijanie okien „na własną rękę” bez upewnienia się, czy rota ma już wodę.",
      "Niejasne rozkazy do kierowcy („daj wodę!” — gdy rozwinięte są dwie lub trzy linie).",
    ],
    relatedIds: ["cat05-wywolywanie-jednostek", "cat05-komunikacja-z-ic", "cat06-operations-section"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat05-komunikacja-z-ic",
    categoryId: "cat-05",
    code: "5.13",
    title: "Komunikacja z dowódcą (Communicating with the IC)",
    shortTitle: "Komunikacja z IC",
    badge: "Łączność • Łańcuch dowodzenia",
    standardType: "real",
    tags: ["incident commander", "ic", "command", "łańcuch dowodzenia", "raportowanie", "rozdzielczość uwagi", "span of control"],
    summary:
      "Jak efektywnie komunikować się z Incident Commanderem (IC), nie przeciążając go nadmiarem szczegółów. Zasady zachowania łańcucha dowodzenia (Chain of Command) i filtrowania informacji przed wejściem na kanał Command.",
    photoId: "veh_command_vehicle",
    basicInfo: [
      "Dowódca incydentu (IC) w trakcie dużego zdarzenia jednocześnie słucha 2–3 kanałów, prowadzi tablicę dowodzenia, koordynuje inne służby, śledzi czas pracy rot oraz planuje kolejne kroki. Jego uwaga jest jednym z najbardziej wrażliwych zasobów na całej akcji.",
      "Dlatego w systemie ICS (NIMS) obowiązuje zasada zachowania łańcucha dowodzenia (Chain of Command): pojedynczy strażak nie wywołuje bezpośrednio IC, aby zapytać, gdzie leży łom — zwraca się do dowódcy swojego zastępu (Company Officer). Dopiero dowódca zastępu lub lider sektora (Division/Group Supervisor) komunikuje się z IC.",
      "Zasada „Brief, Bottom Line First” (najważniejsze na początku): kiedy łączysz się z IC, podaj najpierw wynik lub problem wymagający decyzji (np. „Brak przejścia przez klatkę schodową — potrzebujemy drabiny na okno Bravo”), a dopiero potem ewentualne krótkie szczegóły.",
    ],
    purpose:
      "Ochrona zdolności decyzyjnej IC przed przeciążeniem informacyjnym i utrzymanie przejrzystej struktury raportowania zgodnej z ICS.",
    whenToUse: [
      "Podczas przekazywania raportów CAN, zmian taktycznych i problemów z bezpieczeństwem.",
      "Gdy potrzebujesz przydziału nowego zadania (Task Assignment) po wykonaniu poprzedniego.",
      "Przy przekazywaniu informacji, że zadanie zostało ukończone (Task Completed).",
    ],
    equipment: [
      { name: "Radiotelefon nasobny", note: "Na kanale wyznaczonym przez IC" },
      { name: "Arkusz taktyczny / Command Board po stronie IC", note: "Umożliwia szybkie notowanie raportów" },
    ],
    flowchart: {
      title: "Czy powinienem wywołać IC?",
      nodes: [
        { id: "n1", label: "Mam informację lub pytanie", type: "start" },
        { id: "n2", label: "Czy jestem dowódcą zastępu / sektora (lub to MAYDAY/zagrożenie)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n4", label: "Przekaż najpierw dowódcy swojego zastępu", type: "end" },
        { id: "n3", label: "Czy IC musi o tym wiedzieć lub podjąć decyzję?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n6", label: "Rozwiąż lokalnie w zespole / z innym zastępem", type: "end" },
        { id: "n5", label: "Wywołaj Command — podaj najpierw sedno (Bottom Line First)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Stosuj właściwy tytuł — „Command” lub „[Nazwa ulicy] Command”",
        desc: "Nigdy nie zwracaj się do IC per „szefie”, „kapitanie” albo po imieniu — w radiu istnieje tylko jedna rola Command.",
      },
      {
        title: "Daj się wezwać i poczekaj na gotowość IC",
        desc: "Użyj krótkiego „Command, Engine 18”, aby IC mógł skończyć notowanie lub rozmowę ze służbami i skupić się na Tobie.",
      },
      {
        title: "Zgłaszaj zakończenie zadania i pytaj o kolejne",
        desc: "„Command, Engine 18 — przeszukanie parteru zakończone, wynik czysty. Jesteśmy gotowi na następne zadanie”.",
      },
    ],
    safety: {
      level: "info",
      title: "Wyjątek od łańcucha dowodzenia",
      items: [
        "W sytuacji bezpośredniego zagrożenia życia (MAYDAY, nagłe zawalenie, Emergency Traffic) każdy strażak — niezależnie od stopnia — ma prawo i obowiązek wywołać Command bezpośrednio.",
      ],
    },
    rpExample: {
      title: "Wzór krótkiej komunikacji z IC",
      dispatch: "Akcja gaśnicza w bloku mieszkalnym.",
      radio: [
        "Davis Command, tu Truck 18.",
        "Truck 18, nadawaj.",
        "Przeszukanie 2. piętra czyste — brak osób. Klatka schodowa nadal przejezdna, widoczność się poprawia. Oczekujemy na kolejne zadanie.",
        "Przyjęto Truck 18. Dobra robota — zejdźcie przed budynek, odpocznijcie i wymieńcie butle (Rehab). Potem przejmiecie wsparcie dla Engine 18.",
      ],
      narrative: [
        "Komunikat jest pozbawiony zbędnych słów, IC nie musiał zgadywać co się stało i natychmiast zaplanował rotację zmęczonych strażaków.",
      ],
      rpNote:
        "Jeśli grasz jako dowódca (IC) w FiveM RP, nie bój się mówić „Zaczekaj sekundę (Standby)” — daje to czas na sensowną reakcję zamiast chaotycznego przerywania.",
    },
    commonMistakes: [
      "Mijanie swojego dowódcy zastępu i bezpośrednie wywoływanie IC w drobnych sprawach.",
      "Niedomeldowanie ukończenia zadania (IC myśli, że nadal robisz poprzednie).",
      "Mówienie do IC w sposób niekonkretny („tu jest kiepsko, nie wiem co dalej”).",
    ],
    relatedIds: ["cat06-ics", "cat06-incident-commander", "cat05-meldunki-sytuacyjne"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1500"],
  },
  {
    id: "cat05-komunikacja-z-dispatch",
    categoryId: "cat-05",
    code: "5.14",
    title: "Komunikacja z Dispatch (Central Communications)",
    shortTitle: "Komunikacja z Dispatch",
    badge: "Łączność • Dyspozytornia",
    standardType: "hybrid",
    tags: ["dispatch", "dyspozytornia", "statusy", "czas", "timer", "en route", "on scene", "available", "psap"],
    summary:
      "Zasady współpracy radiowej z dyspozytornią (Dispatch / Communications Center): zgłaszanie zmian statusów, przekazywanie danych medycznych/policyjnych, zamawianie służb pomocniczych i prowadzenie licznika czasu akcji.",
    photoId: "fire_dispatch",
    basicInfo: [
      "Dyspozytor (Fire Dispatcher / Telecommunicator) jest okiem i uchem całej służby poza miejscem zdarzenia. Odpowiada za rejestrowanie czasów (timestamps), wysyłanie posiłków, kontakt z innymi agencjami (LSPD, LSSD, SAHP, szpitale, energetyka, gazownia), monitorowanie gotowości remiz oraz obsługę systemów lokalizacji.",
      "Na kanale głównym (Dispatch Channel) zgłasza się wyłącznie podstawowe statusy jednostek i prośby zewnętrzne: wyjazd ze stacji (Responding / En Route), przyjazd na miejsce (On Scene), raporty okresowe do dziennika zdarzenia (opcjonalnie), prośba o dodatkowe służby oraz zakończenie i powrót do gotowości (Available / In Service).",
      "W niektórych departamentach w USA Dispatch prowadzi także tzw. Incident Clock (zegar incydentu) — co 10 lub 15 minut przypomina IC o czasie trwania akcji („Command, minęło 15 minut akcji — poproszę aktualizację sytuacji”). Dzięki temu dowódca nie traci poczucia czasu na stresującej akcji.",
      "W FiveM RP rolę Dispatch może pełnić żywy gracz (dyspozytor), system tekstowy/CAD lub — gdy brakuje dyspozytora — krótkie meldunki statusowe realizowane bezpośrednio na kanale głównym lub w /do.",
    ],
    purpose:
      "Utrzymanie dokładnego rejestru czasu zdarzenia, aktualnej mapy dostępności jednostek i sprawnego wsparcia spoza miejsca akcji.",
    whenToUse: [
      "Przy zmianie każdego statusu operacyjnego pojazdu (Wyjazd, Przyjazd, Transport, Szpital, Powrót).",
      "Gdy trzeba wezwać zewnętrzne służby lub podnieść poziom alarmu.",
      "Gdy następuje istotny benchmark operacyjny (np. „Under Control”, „Primary Search All Clear”).",
    ],
    equipment: [
      { name: "Radiotelefon samochodowy (kanał główny Dispatch)", note: "Nie używaj kanału TAC do rozmowy z dyspozytorem, chyba że ma go włączony" },
      { name: "Terminal MDT / CAD (w pojeździe i w RP)", note: "Uzupełnienie dla statusów i uwag adresowych" },
    ],
    flowchart: {
      title: "Cykl komunikacji jednostki z Dispatch",
      nodes: [
        { id: "n1", label: "Alarm / zadysponowanie z Dispatch", type: "start" },
        { id: "n2", label: "Status: En Route (W drodze)", type: "process", detail: "Potwierdź adres i kierunek." },
        { id: "n3", label: "Status: On Scene (Na miejscu) + Initial Size-Up", type: "process" },
        { id: "n4", label: "Działania na TAC + okazjonalne prośby o wsparcie do Dispatch", type: "process" },
        { id: "n5", label: "Benchmarki końcowe (Under Control) i Command Terminated", type: "process" },
        { id: "n6", label: "Status: Available / Out of Service (powrót do remizy)", type: "end" },
      ],
    },
    steps: [
      {
        title: "Pamiętaj o kluczowych słowach statusowych",
        desc: "En Route (w drodze), On Scene (na miejscu), Transporting (transport pacjenta — opcjonalnie szpital), At Hospital (w szpitalu), Available / In Service (wolny), Out of Service (niedostępny).",
      },
      {
        title: "Nie obciążaj dyspozytora taktyką wewnętrzną",
        desc: "Dyspozytor nie musi wiedzieć, którą prądownicę rozwijacie ani kto trzyma klucz do hydrantu — to informacje na kanał taktyczny (TAC).",
      },
      {
        title: "Słuchaj zapytań kontrolnych (Elapsed Time Check)",
        desc: "Jeśli Dispatch pyta o czas akcji lub status pacjenta, odpowiedz krótko i potwierdź dalsze potrzeby.",
      },
    ],
    safety: {
      level: "info",
      title: "Bezpieczeństwo danych medycznych (HIPAA w USA)",
      items: [
        "W rzeczywistej praktyce USA nie podaje się nazwisk, dat urodzenia ani wrażliwych danych pacjentów w otwartym eterze radiowym (ochrona prywatności HIPAA). W radiu podaje się wiek, płeć, stan ogólny i typ urazu (np. „mężczyzna ok. 45 lat, podejrzenie zawału”).",
      ],
    },
    rpExample: {
      title: "Pełny cykl statusowy karetki Medic 18 z Dispatch",
      dispatch: "Wezwanie medyczne: utrata przytomności w siłowni przy Vespucci Blvd.",
      radio: [
        "Dispatch, tu Medic 18. Przyjęliśmy zgłoszenie na Vespucci Blvd, jesteśmy w drodze (En Route).",
        "Przyjęto Medic 18, En Route.",
        "Dispatch, Medic 18 na miejscu (On Scene). Wchodzimy z torbą BLS/ALS i monitorem.",
        "[Po 8 minutach] Dispatch, Medic 18 rozpoczyna transport jednego dorosłego mężczyzny z bólem w klatce piersiowej do Pillbox Hospital, priorytet 2 (bez sygnałów lub z sygnałami zgodnie ze stanem).",
        "Przyjęto Medic 18 — informuję szpital Pillbox.",
        "Dispatch, Medic 18 w szpitalu Pillbox, przekazujemy pacjenta.",
        "Dispatch, Medic 18 wolny (Available), wracamy na teren Station 18.",
      ],
      narrative: [
        "Każda zmiana fazy jest zapisana w systemie CAD/dzienniku i nie zajmuje więcej niż jedno zwięzłe zdanie.",
      ],
      rpNote:
        "Gdy na serwerze FiveM RP nie ma aktywnego gracza na stanowisku Dispatch, zwięzłe zgłaszanie statusów na kanale głównym nadal pomaga innym służbom (LSPD, EMS) orientować się w sytuacji.",
    },
    commonMistakes: [
      "Wyjazd na zdarzenie bez zgłoszenia statusu En Route.",
      "Podawanie prywatnych danych pacjenta w otwartym eterze.",
      "Mylenie kanału Dispatch z kanałem taktycznym TAC podczas długiej akcji.",
      "Zostawianie jednostki w statusie „na miejscu” mimo dawnego powrotu do bazy.",
    ],
    relatedIds: ["cat05-podstawy-komunikacji", "cat05-potwierdzanie-zgloszen", "cat05-zakonczenie-dzialan"],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "safd_rp"],
  },
  {
    id: "cat05-przykladowe-rozmowy",
    categoryId: "cat-05",
    code: "5.15",
    title: "Przykładowe rozmowy radiowe (FiveM RP Radio Dialogues)",
    shortTitle: "Przykładowe rozmowy",
    badge: "Praktyka • Scenariusze FiveM RP",
    standardType: "rp",
    tags: ["przykłady", "dialogi", "fivem", "roleplay", "rozmowy radiowe", "szablon", "ściągawka", "skrypt", "cwiczenia"],
    summary:
      "Kompletna ściągawka z realistycznymi dialogami radiowymi SAFD Station 18 dostosowanymi do FiveM RolePlay — obejmuje pożar budynku, wypadek drogowy z zakleszczeniem oraz krótką wymianę MAYDAY/RIT z wykorzystaniem Plain Text.",
    photoId: "fire_radio",
    basicInfo: [
      "Poniższe dialogi pokazują praktyczne zastosowanie wszystkich reguł z Kategorii 05: kolejność „Adresat — Nadawca”, Plain Text zamiast niejednoznacznych kodów „10-XX”, pełny meldunek przyjazdu (Initial Size-Up), raport CAN, Read-Back, zarządzanie kanałem TAC oraz zamykanie incydentu.",
      "Dialogi można wykorzystywać zarówno na szkoleniach rekrutów Akademii SAFD, jak i jako punkt odniesienia podczas normalnych patroli i akcji na serwerze FiveM RP.",
      "W tabeli poniżej przedstawiono pełny zapis korespondencji od alarmu do zakończenia działań dla trzech typowych sytuacji RP. Zwróć uwagę na krótką długość każdej linii — jedno zdanie rzadko przekracza 10–12 sekund wypowiedzi.",
    ],
    purpose:
      "Dostarczenie gotowych, poprawnych merytorycznie i klimatycznych wzorców dialogów radiowych dla strażaków SAFD Station 18 w FiveM RP.",
    whenToUse: [
      "Podczas ćwiczeń radiowych (Radio Drills) w Akademii SAFD.",
      "Jako szybka ściągawka dla nowych członków jednostki przed pierwszym wyjazdem.",
      "Podczas wspólnych szkoleń ze służbami LSPD, LSSD, SAHP i EMS.",
    ],
    equipment: [
      { name: "Radiotelefon / system głosowy serwera FiveM RP", note: "Sprawdź konfigurację kanałów Dispatch i TAC" },
      { name: "Karta skrócona (Cheat Sheet) w panelu MDT/CAD", note: "Przydatna w pierwszych tygodniach służby" },
    ],
    flowchart: {
      title: "Struktura pełnego cyklu dialogu RP",
      nodes: [
        { id: "n1", label: "Dyspozycja i potwierdzenie (En Route)", type: "start" },
        { id: "n2", label: "On-Scene + Size-Up + ustanowienie Command", type: "process" },
        { id: "n3", label: "Wejście do strefy, koordynacja TAC i raport CAN", type: "process" },
        { id: "n4", label: "Ewentualny Emergency Traffic / wsparcie / MAYDAY", type: "warning" },
        { id: "n5", label: "Benchmarki końcowe, Command Terminated i Available", type: "end" },
      ],
    },
    steps: [
      {
        title: "Ćwicz czytanie dialogów na głos w parach",
        desc: "Jedna osoba odgrywa Dispatch / IC, druga dowódcę Engine 18 lub Truck 18. Pilnujcie krótkich pauz między liniami.",
      },
      {
        title: "Zmieniaj szczegóły, zachowaj strukturę",
        desc: "Podstawiaj inne ulice, kolory dymu, liczbę poszkodowanych czy jednostki wsparcia — nie ucz się zdań na pamięć, tylko kolejności informacji.",
      },
      {
        title: "Sprawdź użycie Plain Text",
        desc: "Jeśli przypadkiem użyjesz kodu „10-XX” w trakcie ćwiczenia, zatrzymaj się i przetłumacz go na zrozumiały język potoczny.",
      },
    ],
    table: {
      caption: "Wzory dialogów radiowych SAFD Station 18 dla FiveM RP (Plain Text)",
      headers: ["Scenariusz", "Kanał", "Nadawca → Adresat", "Treść komunikatu radiowego"],
      rows: [
        ["Pożar domu", "Dispatch", "Dispatch → Station 18", "Station 18, pożar budynku mieszkalnego, Forum Drive 118. Engine 18, Truck 18, Medic 18. Zgłaszający widzi płomienie w kuchni. Kanał taktyczny TAC 1."],
        ["Pożar domu", "Dispatch", "Engine 18 → Dispatch", "Dispatch, tu Engine 18. Przyjęliśmy Forum Drive 118, jesteśmy w drodze (En Route), po wyjeździe przechodzimy na TAC 1."],
        ["Pożar domu", "Dispatch", "Engine 18 → Dispatch", "Dispatch, Engine 18 na miejscu (On Scene). Jednopiętrowy dom jednorodzinny, gęsty czarny dym z okna kuchni od strony Alpha. Przechodzimy w tryb natarcia (Offensive). Engine 18 obejmuje dowodzenie jako Forum Command. Truck 18 proszę o zasilanie z hydrantu przy rogu."],
        ["Pożar domu", "TAC 1", "Truck 18 → Command", "Forum Command, tu Truck 18 na miejscu. Zasilanie podłączone do hydrantu przy skrzyżowaniu, przechodzimy do przygotowania wentylacji."],
        ["Pożar domu", "TAC 1", "Engine 18 → Command", "Command, Engine 18 — dwuosobowa rota wchodzi drzwiami Alpha z linią natarcia, szukamy ognia w kuchni."],
        ["Pożar domu", "TAC 1", "Engine 18 → Command", "Command, raport CAN od Engine 18. Warunki: wysoka temperatura, pożar w kuchni przygasa. Działania: podajemy wodę (Water on the fire), przeszukanie salonu czyste. Potrzeby: wentylacja przez drzwi Alpha i kamera do sprawdzenia sufitu."],
        ["Pożar domu", "TAC 1", "Command → Truck 18", "Truck 18, tu Command — macie zgodę na ustawienie wentylatora na drzwiach Alpha oraz wejście z kamerą termowizyjną do pomocy przy kontroli sufitu."],
        ["Pożar domu", "Dispatch", "Command → Dispatch", "Dispatch, tu Forum Command. Pożar opanowany (Under Control). Przeszukania pierwotne i wtórne czyste. Rozwiązuję dowodzenie (Command Terminated). Jednostki wracają na kanał główny."],
        ["Wypadek drogowy", "Dispatch", "Dispatch → Station 18", "Engine 18, Medic 18, wypadek dwóch pojazdów osobowych, Great Ocean Highway przy zjeździe Banham. Brak pożaru, możliwa osoba zakleszczona."],
        ["Wypadek drogowy", "Dispatch", "Engine 18 → Dispatch", "Dispatch, Engine 18 na miejscu. Dwa samochody osobowe po zderzeniu czołowym na prawym pasie, jedna osoba przytomna uwięziona w pojeździe A. Engine 18 przejmuje Highway Command. Proszę o SAHP do zabezpieczenia prawego pasa."],
        ["Wypadek drogowy", "TAC 2", "Engine 18 → Command", "Command, Engine 18 — pojazdy ustabilizowane, akumulatory odłączone. Rozpoczynamy cięcie słupka B w pojeździe A. Medic 18 wewnątrz monitoruje pacjenta."],
        ["Wypadek drogowy", "TAC 2", "Engine 18 → Command", "Command, Engine 18 — drzwi otwarte, pacjent uwolniony i przekazany Medic 18 na nosze."],
        ["Wypadek drogowy", "Dispatch", "Medic 18 → Dispatch", "Dispatch, Medic 18 transportuje jednego dorosłego pacjenta z urazem kończyny dolnej do Pillbox Hospital, stan stabilny."],
        ["Sytuacja krytyczna", "TAC 1", "Firefighter → Command", "MAYDAY, MAYDAY, MAYDAY! Engine 18, Firefighter Miller!"],
        ["Sytuacja krytyczna", "TAC 1", "Command → Wszystkie", "Wszystkie jednostki wstrzymać korespondencję! Engine 18 z MAYDAY — nadawaj LUNAR."],
        ["Sytuacja krytyczna", "TAC 1", "Firefighter → Command", "Lokalizacja: piwnica, klatka schodowa od strony Bravo. Jednostka: Engine 18. Imię: Miller. Zadanie: przeszukanie piwnicy. Zasoby: przewróciła się półka i przygniotła nogę, zostało ok. 30% powietrza."],
        ["Sytuacja krytyczna", "TAC 1", "Command → RIT 18", "Przyjęto Miller, włącz PASS i oszczędzaj oddech. RIT 18 — wejście stroną Bravo, ratujecie Millera! Pozostałe zastępy przechodzą na TAC 2."],
      ],
    },
    safety: {
      level: "info",
      title: "Pamiętaj o różnicy między IRL a FiveM RP",
      items: [
        "W rzeczywistych departamentach USA wiele informacji (np. alarmy tekstowe, mapa hydrantu, statusy) idzie równolegle przez system CAD/MDT bez zaśmiecania głosu.",
        "W FiveM RP część komunikatów wypowiada się głośniej i częściej, aby gracze na scenie oraz obserwatorzy mieli pełen kontekst i dobrą imersję.",
      ],
    },
    rpExample: {
      title: "Szybkie ćwiczenie „60 sekund do rozruchu”",
      dispatch: "Scenariusz treningowy na dziedzińcu Station 18.",
      radio: [
        "Trener: „Masz zgłoszenie — dym z dachu warsztatu przy Popular Street 45, widać iskry na słupie. Zrób meldunek przyjazdu.”",
        "Rekrut: „Dispatch, Engine 18 na miejscu przy Popular Street 45. Jednopiętrowy warsztat, widoczny dym z dachu oraz iskrzenie na słupie energetycznym — strefa niebezpieczna. Zostajemy w bezpiecznej odległości, tryb obronny/oczekujący do czasu odcięcia prądu. Engine 18 obejmuje Popular Command. Proszę pilnie o energetykę.”",
      ],
      narrative: [
        "Instruktor sprawdza, czy rekrut nie zapomniał o zagrożeniu energetycznym, nazwie dowodzenia i wyraźnym Plain Text.",
      ],
      rpNote:
        "Tego typu krótkie ćwiczenie radiowe zajmuje tylko 2 minuty na początku zmiany w FiveM RP i natychmiast podnosi poziom całej ekipy.",
    },
    commonMistakes: [
      "Używanie skrótów i kodów numerycznych bez pewności, że pozostali gracze znają ich znaczenie.",
      "Pomijanie potwierdzenia „Command, przyjęto” przez dowódcę w dialogu.",
      "Zbyt długie monologi czytane z kartki zamiast naturalnego, spokojnego mówienia.",
    ],
    relatedIds: [
      "cat05-podstawy-komunikacji",
      "cat05-meldunki-sytuacyjne",
      "cat05-komunikaty-alarmowe",
      "cat06-ics",
    ],
    sourceIds: ["fema_nims", "usfa", "nfpa_1710", "safd_rp"],
  },
];
