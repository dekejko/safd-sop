/**
 * Kategoria 10: Ratownictwo medyczne (EMS - Emergency Medical Services)
 * Standardy: AHA CPR/ECC, NHTSA National EMS Scope of Practice Model, American Red Cross
 * WAŻNE: Wyraźny podział uprawnień Firefighter/EMT (BLS) vs Paramedic (ALS)!
 * SAFD Station 18 - Dokumentacja SOP (FiveM RP / realia USA)
 */

export const CAT10_ARTICLES = [
  {
    id: "cat10-rola-firefighter-emt",
    categoryId: "cat-10",
    code: "10.1",
    title: "Rola Firefighter/EMT (Poziom BLS - Basic Life Support)",
    shortTitle: "Rola Firefighter/EMT",
    badge: "BLS • NHTSA EMT Scope",
    standardType: "real",
    emsScope: "EMT",
    trainingRequired: "Certyfikat EMT-Basic (NREMT / stanowy) + autoryzacja lokalnego Medical Director",
    tags: ["emt", "bls", "firefighter/emt", "scope of practice", "nhtsa", "kompetencje", "nieinwazyjne", "tlen", "aed"],
    summary:
      "Zakres obowiązków i uprawnień strażaka-ratownika medycznego poziomu podstawowego (Firefighter/EMT - Basic Life Support) według modelu NHTSA National EMS Scope of Practice. Wyraźnie określa czynności dozwolone dla EMT (nieinwazyjne) oraz granicę, za którą wymagany jest Paramedic (ALS).",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "W amerykańskiej straży pożarnej (np. LAFD, LACoFD i w strukturze SAFD Station 18) większość strażaków na wozach gaśniczych (Engine/Truck) posiada uprawnienia Firefighter/EMT. Są oni pierwszym ogniwem pomocy medycznej (BLS First Response) zanim dotrze zespół zaawansowany (ALS Paramedic).",
      "Według krajowego modelu NHTSA National EMS Scope of Practice uprawnienia EMT koncentrują się na działaniach NIEINWAZYJNYCH: bezpieczeństwie sceny, ocenie pacjenta, podstawowym udrażnianiu dróg oddechowych (OPA/NPA, odsysanie, wentylacja BVM), tlenoterapii, RKO i obsłudze AED, tamowaniu masywnych krwotoków (ucisk bezpośredni, packing, staza), unieruchomieniu urazów/SMR oraz asyście przy podstawowych lekach dopuszczonych stanowo.",
      "UWAGA: EMT NIE wykonuje procedur inwazyjnych ani zaawansowanych (ALS) - nie zakłada wkłuć dożylnych (IV) ani doszpikowych (IO), nie intubuje dotchawiczo, nie wykonuje odbarczenia igłowego odmy, nie interpretuje 12-odprowadzeniowego EKG i nie podaje leków dożylnych/ACLS. W razie potrzeby natychmiast wzywa Paramedic (ALS Upgrade).",
    ],
    purpose:
      "Określenie jasnych granic kompetencji Firefighter/EMT w celu zapewnienia bezpiecznej, zgodnej z prawem i standardem USA pomocy przedszpitalnej BLS.",
    whenToUse: [
      "Każda interwencja medyczna (EMS Call) realizowana przez załogę Engine, Truck lub BLS Rescue Ambulance.",
      "Wstępna stabilizacja pacjenta przed przyjazdem jednostki ALS (Medic / Paramedic Engine).",
      "Weryfikacja uprawnień w szkoleniach SAFD i realistycznych scenach FiveM RP.",
    ],
    equipment: [
      { name: "Torba urazowo-medyczna BLS (Airway/Trauma Bag)", note: "Opatrunki, staza CAT, kołnierz, BVM, OPA/NPA, nożyczki" },
      { name: "AED (Automated External Defibrillator)", note: "Automatyczny defibrylator z analizą rytmu" },
      { name: "Zestaw tlenowy (O₂) + maska z rezerwuarem (NRB) i wąsy tlenowe (NC)", note: "Zgodnie z zalecanym SpO₂ docelowym" },
      { name: "Ciśnieniomierz, pulsoksymetr (SpO₂), stetoskop, termometr", note: "Podstawowy pomiar parametrów życiowych" },
    ],
    flowchart: {
      title: "Schemat 10.1: Decyzja EMT - leczenie BLS czy pilny upgrade do ALS?",
      nodes: [
        { id: "n1", label: "Przybycie Firefighter/EMT - Scene Safety i BSI", type: "start", detail: "Rękawice nitrylowe, okulary, maseczka przy ryzyku zakażenia" },
        { id: "n2", label: "Przeprowadź Primary Assessment (XABCDE) i pomiar parametrów", type: "process", detail: "Zadbaj o oddech, krwawienie, AED w razie NZK" },
        { id: "n3", label: "Czy pacjent wymaga interwencji ALS (np. trudne drogi oddechowe, ból w klatce, wstrząs, wstrząs anafilaktyczny, zaburzenia rytmu)?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Wezwij Paramedic (ALS Intercept / Medic Upgrade) i kontynuuj BLS!", type: "warning", detail: "Przekaż zwięzły raport (wiek, główny problem, parametry, wykonane działania)" },
        { id: "n5", label: "Prowadź dalszą opiekę BLS i transport do odpowiedniego szpitala", type: "process", detail: "Monitoruj parametry co 5 min (niestabilny) lub co 15 min (stabilny)" },
        { id: "n6", label: "Przekaż pacjenta (MIST) i sporządź raport ePCR", type: "end", detail: "Patrz procedury 10.22 i 10.23" },
      ],
    },
    steps: [
      {
        title: "Bezpieczeństwo i ocena wstępna BLS",
        desc: "Każdy kontakt rozpocznij od BSI/PPE oraz oceny bezpieczeństwa miejsca. Następnie określ stopień przytomności (AVPU), kontroluj masywne krwawienie (X) i sprawdź ABC.",
      },
      {
        title: "Czynności dozwolone dla EMT (NHTSA National Scope - wybór)",
        desc: "Wspomagaj drogi oddechowe nieinwazyjnie (Head-Tilt/Chin-Lift, Jaw-Thrust, OPA/NPA, ssak, BVM), podaj tlen, prowadź wysokiej jakości RKO i obsługuj AED. Unieruchamiaj złamania, stosuj SMR, zakładaj opatrunki uciskowe, okluzyjne i stazę (Tourniquet).",
      },
      {
        title: "Leki w zakresie EMT (zależnie od stanu i Medical Director)",
        desc: "Model NHTSA obejmuje m.in.: tlen, glukozę doustną (przytomny pacjent z hipoglikemią i odruchem połykania), aspirynę (przy bólu w klatce piersiowej wg protokołu), nalokson donosowy/auto-strzykawkę (podejrzenie przedawkowania opioidów), epinefrynę auto-strzykawkową/asystę (anafilaksja) oraz asystę przy własnym inhalatorze/nitroglicerynie pacjenta - zawsze zgodnie z lokalnymi protokołami medycznymi.",
      },
      {
        title: "Czego EMT NIE wykonuje (granica ALS)",
        desc: "Nie zakładaj wenflonów (IV) ani dostępów doszpikowych (IO), nie wykonuj intubacji dotchawiczej, nie podawaj dożylnie leków ACLS/przeciwbólowych, nie odbarczaj odmy igłą i nie wykonuj kardiowersji ani elektrostymulacji.",
      },
    ],
    table: {
      caption: "Wyraźne porównanie kompetencji: Firefighter/EMT (BLS) vs Paramedic (ALS)",
      headers: ["Obszar kliniczny", "Firefighter/EMT (BLS)", "Paramedic (ALS)"],
      rows: [
        ["Drogi oddechowe", "Ręczne, OPA/NPA, ssak, BVM (CPAP wg stanu)", "Intubacja dotchawicza, SGA, konikotomia (wg prot.)"],
        ["Dostęp naczyniowy", "BRAK (nieinwazyjny)", "Wkłucie IV, wkłucie doszpikowe IO, płyny i.v."],
        ["Kardiologia / EKG", "AED (tryb automatyczny/półautomatyczny)", "EKG 12-odprow., defibrylacja ręczna, kardiowersja, pacing"],
        ["Leki", "O₂, glukoza p.o., ASA, nalokson IN, epi auto-inj. (wg stanu)", "Pełna farmakologia ACLS, przeciwbólowe, sedacja, leki wazoaktywne"],
        ["Urazy klatki", "Opatrunek okluzyjny (vented chest seal)", "Odbarczenie igłowe odmy prężnej (Needle Decompression)"],
      ],
    },
    safety: {
      level: "warning",
      title: "Zakaz przekraczania zakresu uprawnień (Scope of Practice)",
      items: [
        "Wykonywanie czynności zastrzeżonych dla Paramedic przez EMT jest w USA poważnym naruszeniem prawa i zagraża życiu pacjenta.",
        "Gdy nie masz uprawnień lub sprzętu ALS - Twoim najlepszym narzędziem jest perfekcyjna podstawowa opieka BLS i szybkie wezwanie Medic/ALS (lub szybki transport do szpitala).",
        "Zawsze weryfikuj przeciwwskazania przed asystowaniem przy jakimkolwiek leku (np. brak aspiryny przy alergii/czynnym krwawieniu, brak nitrogliceryny przy niskim ciśnieniu lub zażyciu inhibitorów PDE-5!).",
      ],
    },
    rpExample: {
      title: "Pierwszy kontakt EMT z pacjentem z dusznością i bólem w klatce",
      dispatch: "Engine 18 pierwszy na miejscu zgłoszenia „Chest Pain”. Ambulans ALS Medic 18 w drodze (ETA 4 min).",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene with a 58-year-old male complaining of substernal chest pain. Starting BLS assessment, vitals, and administering 324 mg chewable aspirin per standing orders. Confirming Medic 18 ALS ETA.”",
      ],
      narrative: [
        "Strażak/EMT nie podejmuje próby założenia wenflonu ani interpretacji EKG - skupia się na ułożeniu pacjenta w wygodnej pozycji, pomiarze ciśnienia i SpO₂, podaniu tlenu (jeśli SpO₂ <94% lub duszność) oraz aspiryny zgodnej z protokołem i brakiem przeciwwskazań.",
        "Gdy przyjeżdża Medic 18, EMT płynnie przekazuje krótkie podsumowanie (MIST) i pomaga przy noszach oraz zapisie parametrów.",
      ],
      rpNote: "W FiveM RP przestrzeganie granicy `EMT` vs `Paramedic` jest jednym z najważniejszych wyznaczników realizmu! Zwykły strażak nie nosi morfiny ani zestawu do intubacji.",
    },
    commonMistakes: [
      "Odgrywanie wkłuć IV, intubacji czy podawania leków ACLS jako zwykły Firefighter/EMT.",
      "Podawanie nitrogliceryny bez sprawdzenia ciśnienia skurczowego lub zażytych wcześniej leków.",
      "Opóźnianie wezwania wsparcia ALS (Medic) przy poważnym stanie pacjenta.",
      "Zaniedbywanie podstawowych parametrów (BP, HR, RR, SpO₂, stan świadomości) w oczekiwaniu na karetkę.",
    ],
    relatedIds: ["cat10-rola-paramedic", "cat10-bls", "cat10-rko-aed"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "redcross", "safd_rp"],
  },

  {
    id: "cat10-rola-paramedic",
    categoryId: "cat-10",
    code: "10.2",
    title: "Rola Paramedic (Poziom ALS - Advanced Life Support)",
    shortTitle: "Rola Paramedic",
    badge: "ALS • NHTSA Paramedic Scope",
    standardType: "real",
    emsScope: "Paramedic",
    trainingRequired: "Licencja Paramedic (NREMT-P / stanowa), ACLS, PALS/ITLS/PHTLS oraz nadzór Medical Director",
    tags: ["paramedic", "als", "medic", "iv", "io", "intubacja", "ekg", "acls", "leki", "odbarczenie", "kardiowersja"],
    summary:
      "Zaawansowane kompetencje medyczne poziomu Paramedic (Advanced Life Support - ALS) według modelu NHTSA: zaawansowane zabezpieczenie dróg oddechowych, dostęp IV/IO, interpretacja 12-odprowadzeniowego EKG, farmakologia ACLS/PALS oraz interwencje ratujące życie w ciężkich stanach urazowych i internistycznych.",
    photoId: "veh_paramedic_unit",
    basicInfo: [
      "Paramedic (na wozach Medic / Rescue Ambulance lub jako Paramedic Engine/Squad w modelu kalifornijskim) jest najwyższym przedszpitalnym szczeblem opieki ratunkowej w USA. W stosunku do EMT posiada wielokrotnie dłuższe szkolenie akademickie i kliniczne (zwykle 1200-1800+ godzin poza EMT).",
      "Uprawnienia Paramedic (ALS) obejmują procedury inwazyjne i zaawansowaną diagnostykę: intubację dotchawiczą i przyrządy nadgłośniowe (SGA), dostęp dożylny (IV) i doszpikowy (IO), podawanie szerokiego spektrum leków (adrenalina, amiodaron, atropina, adenozyna, przeciwbólowe/sedacja, leki wazoaktywne wg protokołu), ręczną defibrylację, zsynchronizowaną kardiowersję, elektrostymulację przezskórną (TCP), interpretację 12-odprowadzeniowego EKG (rozpoznanie STEMI!) oraz odbarczenie igłowe odmy prężnej.",
      "Nawet najbardziej doświadczony Paramedic działa zawsze pod nadzorem medycznym (Online/Offline Medical Control - lekarz Medical Director) oraz opiera swoje decyzje na fundamencie perfekcyjnego BLS („ALS doesn’t replace good BLS - it builds on it”).",
    ],
    purpose:
      "Zdefiniowanie zaawansowanych uprawnień i odpowiedzialności klinicznej Paramedic oraz pokazanie, jak zespół ALS współpracuje ze strażakami EMT.",
    whenToUse: [
      "Interwencje o wysokim priorytecie (NZK, STEMI, udar, wstrząs, ciężkie urazy, anafilaksja, niewydolność oddechowa, drgawki przedłużające się).",
      "Każde zdarzenie wymagające leków dożylnych, monitorowania rytmu serca lub zaawansowanej kontroli dróg oddechowych.",
    ],
    equipment: [
      { name: "Monitor/Defibrylator wielofunkcyjny (np. Zoll / Lifepak 15)", note: "EKG 12-odprow., kapnografia EtCO₂, SpO₂, NIBP, kardiowersja/TCP" },
      { name: "Zestaw do zaawansowanych dróg oddechowych (ALS Airway)", note: "Laryngoskop / wideolaryngoskop, rurki ET, SGA (i-gel/King), BVM" },
      { name: "Zestaw IV / IO (np. EZ-IO) oraz płyny infuzyjne", note: "Wyłącznie dla uprawnionego personelu ALS" },
      { name: "Apteczka leków ALS (ACLS / PALS / leki przeciwbólowe i sedacyjne)", note: "Przechowywane i ewidencjonowane pod ścisłą kontrolą" },
    ],
    flowchart: {
      title: "Schemat 10.2: Praca zespołu ALS (Paramedic) z wsparciem EMT",
      nodes: [
        { id: "n1", label: "Przejęcie opieki klinicznej od pierwszego zastępu EMT (MIST)", type: "start", detail: "Kontynuuj trwające RKO / tlenoterapię / ucisk krwawienia" },
        { id: "n2", label: "Podłącz monitor/EKG, oceń kapnografię (EtCO₂) i XABCDE", type: "process", detail: "Szybkie rozpoznanie STEMI, arytmii, hipoksji, hipowolemii" },
        { id: "n3", label: "Czy występuje bezpośrednie zagrożenie wymagające interwencji ALS?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Wykonaj procedurę ALS (IV/IO, leki wg protokołu, Airway, odbarczenie)", type: "warning", detail: "Deleguj uciśnięcia klatki, BVM i zapisywanie czasów do EMT!" },
        { id: "n5", label: "Zabezpiecz pacjenta, rozważ kontakt z Medical Control (Base Hospital)", type: "process", detail: "Wyślij wczesne powiadomienie do szpitala (STEMI / Stroke / Trauma Alert)" },
        { id: "n6", label: "Transport ALS do docelowego ośrodka i przekazanie lekarzowi ER", type: "end", detail: "Pełna dokumentacja leków, dawek, rytmów EKG i czasów (ePCR)" },
      ],
    },
    steps: [
      {
        title: "Dowodzenie kliniczne i podział zadań (Team Dynamics)",
        desc: "W trakcie ciężkiego zdarzenia (np. NZK lub uraz) Paramedic pełni rolę Team Leadera medycznego: podejmuje decyzje o lekach i EKG, podczas gdy strażacy EMT wykonują wysokiej jakości uciśnięcia klatki piersiowej, obsługują ssak/BVM i prowadzą notatki czasowe.",
      },
      {
        title: "Diagnostyka monitorowana (12-Lead EKG, EtCO₂)",
        desc: "Wykonuj 12-odprowadzeniowe EKG w podejrzeniu OZW/STEMI oraz monitoruj ciągłą kapnografię (EtCO₂) u każdego pacjenta zaintubowanego, z NZK, po sedacji lub w ciężkiej niewydolności oddechowej. Wczesny „STEMI Alert” oszczędza bezcenny czas w pracowni hemodynamiki (Cath Lab).",
      },
      {
        title: "Interwencje inwazyjne i farmakoterapia",
        desc: "Zakładaj wkłucia IV/IO, prowadź farmakoterapię zgodnie z aktualnymi algorytmami AHA ACLS/PALS i protokołami lokalnymi (w tym kontrolę bólu i drgawek). Pamiętaj: nie przedłużaj pobytu na miejscu zdarzenia („Stay and Play”) u krytycznego pacjenta urazowego - inwazyjne procedury wykonuj w miarę możliwości w drodze do Trauma Center!",
      },
      {
        title: "Komunikacja z Base Hospital / Receiving ER",
        desc: "Przy złożonych dawkach, odmowach wysokiego ryzyka lub specjalnych wskazaniach skonsultuj się z lekarzem dyżurnym (Online Medical Control). Wyślij wczesną zapowiedź (Pre-Notification) do SOR-u.",
      },
    ],
    safety: {
      level: "danger",
      title: "Bezpieczeństwo farmakoterapii i kontrola sterylności",
      items: [
        "Przed podaniem każdego leku zastosuj zasadę „Six Rights”: właściwy pacjent, lek, dawka, droga, czas i dokumentacja.",
        "Po każdym użyciu igieł lub wenflonów natychmiast wrzucaj je do twardego pojemnika na odpady ostre (Sharps Container) - nigdy nie zakładaj ponownie osłonek na igły (No Recapping).",
        "Potwierdź położenie rurki intubacyjnej zawsze wieloma metodami, w tym obowiązkowo ciągłą kapnografią falową (waveform EtCO₂).",
      ],
    },
    rpExample: {
      title: "Rozpoznanie STEMI i aktywacja Cath Lab przez Medic 18",
      dispatch: "Engine 18 udzieliło już pierwszej pomocy BLS (tlen, aspiryna). Na miejsce wchodzi dwuosobowy zespół Paramedic z Medic 18.",
      radio: [
        "Medic 18 to Hospital (Base Station): „Medic 18 inbound with a 58yo male, STEMI Alert! 12-lead shows ST elevation in leads II, III, and aVF. Aspirin 324 mg PO given by Fire BLS, 18G IV left AC, nitroglycerin 0.4 mg SL x1 - BP dropped from 138/84 to 118/76. ETA 6 minutes.”",
      ],
      narrative: [
        "Paramedic nie marnuje czasu na scenie: szybko przejmuje pacjenta od EMT, podłącza monitor Lifepak, rozpoznaje uniesienie odcinka ST (zawału ściany dolnej - uwaga na prawą komorę!), zakłada wkłucie IV i w trakcie jazdy powiadamia szpital.",
      ],
      rpNote: "Świetne RP paramedyka to nie tylko nazwy leków, ale także monitorowanie (`12-lead`, `EtCO₂`), krótkie meldunki do szpitala (`STEMI Alert`, `Trauma Alert`) i praca w parze z BLS.",
    },
    commonMistakes: [
      "Przedłużanie pobytu na miejscu z pacjentem urazowym zamiast szybkiego transportu (Load & Go + ALS w drodze).",
      "Brak potwierdzenia położenia rurki intubacyjnej krzywą EtCO₂.",
      "Zostawianie zużytych igieł na podłodze ambulansu lub próba ponownego nasuwania kapturka.",
      "Pomijanie prostego BLS (dobrego uciskania klatki!) w pogoni za założeniem wkłucia IV.",
    ],
    relatedIds: ["cat10-rola-firefighter-emt", "cat10-nzk", "cat10-podejrzenie-zawalu"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-bezpieczenstwo-sceny-ems",
    categoryId: "cat-10",
    code: "10.3",
    title: "Bezpieczeństwo miejsca zdarzenia i ochrona biologiczna (Scene Safety & BSI/PPE)",
    shortTitle: "Bezpieczeństwo i BSI",
    badge: "BSI / PPE • OSHA Bloodborne",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["bsi", "ppe", "bezpieczeństwo", "scena", "krew", "choroby", "igły", "rękawice", "maseczka", "agresja"],
    summary:
      "Podstawowy nawyk każdego ratownika (EMT i Paramedic): ocena bezpieczeństwa fizycznego sceny (ruch, prąd, broń, agresja) oraz ochrona biologiczna (BSI / Standard Precautions) przed zakażeniami przenoszonymi drogą krwi i kropelkową.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "W egzaminach NREMT oraz w praktyce każdej jednostki EMS w USA pierwsze dwa słowa przed dotknięciem pacjenta to zawsze: „Scene Safe, BSI!”. Nawet jeśli pacjent krzyczy z bólu, ranny ratownik staje się drugą ofiarą i nie pomoże nikomu.",
      "BSI (Body Substance Isolation - dziś szerzej określane jako Standard Precautions wg CDC/OSHA) oznacza traktowanie krwi i wszystkich płynów ustrojowych każdego pacjenta tak, jakby mogły być zakaźne (HIV, HBV, HCV, patogeny oddechowe). Minimum na każdym wezwaniu to rękawice nitrylowe; przy ryzyku rozprysku lub kaszlu dodaje się okulary ochronne i maseczkę chirurgiczną/N95.",
      "Oprócz zagrożeń biologicznych zawsze oceniaj środowisko: czy policja zabezpieczyła agresywnego świadka lub miejsce po bójce/strzelaninie, czy nie ma psa obronnego, czy nie czuć gazu/CO oraz czy na podłodze nie leżą zużyte igły (Sharps).",
    ],
    purpose:
      "Wykluczenie obrażeń fizycznych i ekspozycji biologicznej u personelu SAFD/EMS podczas każdej interwencji medycznej.",
    whenToUse: [
      "Absolutnie KAŻDE wezwanie medyczne i techniczne - bez wyjątków.",
      "Zgłoszenia ze środowiskiem podwyższonego ryzyka (strzelanina, napaść, przedawkowanie, zakażenie, wypadek drogowy).",
    ],
    equipment: [
      { name: "Rękawice nitrylowe (dobrany rozmiar, podwójna para przy urazie)", note: "Nie używaj lateksu (ryzyko alergii pacjenta/ratownika)" },
      { name: "Okulary ochronne / przyłbica + maseczka N95 / chirurgiczna", note: "Przy kaszlu, gruźlicy, wymiotach lub rozprysku krwi" },
      { name: "Fartuch ochronny (Isolation Gown)", note: "Przy silnych krwotokach, porodzie lub zakażeniu kontaktowym" },
      { name: "Pojemnik na odpady ostre (Sharps) + worek Biohazard", note: "Bezpieczna utylizacja po każdym działaniu" },
    ],
    flowchart: {
      title: "Schemat 10.3: Szybki filtr bezpieczeństwa przed wejściem do pacjenta",
      nodes: [
        { id: "n1", label: "Zatrzymanie na miejscu - załóż rękawice i oceń PPE (BSI)", type: "start", detail: "Przy kaszlu/krwotoku dodaj okulary i maseczkę" },
        { id: "n2", label: "Czy występuje przemoc, broń, ogień, HazMat, CO lub niestabilny teren?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "STOP! Wycofaj się / Stage Away - wezwij LSPD/LSSD lub HazMat", type: "warning", detail: "Wchodzisz dopiero po komunikacie „Scene Secure”" },
        { id: "n4", label: "Ustaw bezpieczną drogę wyjścia (Escape Route - nie daj się zapędzić w kąt!)", type: "process", detail: "Stań między pacjentem/świadkiem a drzwiami wyjściowymi" },
        { id: "n5", label: "Rozejrzyj się za igłami, szkłem i zwierzętami; ustal ilu jest pacjentów", type: "process", detail: "Zwróć uwagę na Mechanizm Urazu (MOI) lub Naturę Choroby (NOI)" },
        { id: "n6", label: "Wejście bezpieczne - przejdź do Primary Assessment (art. 10.4)", type: "end", detail: "Monitoruj otoczenie przez cały czas trwania wizyty" },
      ],
    },
    steps: [
      {
        title: "Kontrola wizualna przed podejściem (Scene Survey)",
        desc: "Zwróć uwagę na: głośne krzyki, rozbite szkło, obecność broni, zapach gazu/chemikaliów, agresywne zwierzęta i liczbę poszkodowanych. Jeśli coś budzi poważny niepokój - wycofaj się i poczekaj na policję.",
      },
      {
        title: "Taktyczne ustawienie w pomieszczeniu",
        desc: "W mieszkaniach nigdy nie stawaj tak, by pacjent lub zdenerwowany członek rodziny blokowali Ci drogę do drzwi wyjściowych. Podczas podejścia zawsze sprawdzaj dłonie pacjenta i jego bezpośrednie otoczenie (np. poduszka, łóżko).",
      },
      {
        title: "Dobór właściwego poziomu BSI / PPE",
        desc: "Rękawice zakładaj zawsze przed dotknięciem pacjenta (przy silnych krwotokach podwójne). Gdy słyszysz kaszel lub widzisz objawy infekcji oddechowej, załóż maseczkę N95 i poproś pacjenta (o ile toleruje) o założenie maseczki chirurgicznej.",
      },
      {
        title: "Postępowanie po ekspozycji (Exposure Protocol)",
        desc: "W razie zakłucia igłą lub zachlapania oczu/błon śluzowych krwią natychmiast przerwij działanie (przekaż pacjenta partnerowi), obficie przemyj miejsce wodą z mydłem/solą fizjologiczną i zgłoś zdarzenie oficerowi (Infection Control Officer) zgodnie z procedurą OSHA.",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasada zero kompromisów przy agresji i broni",
      items: [
        "W przypadku wezwania o bójkę, ranę postrzałową, dźgnięcie nożem lub agresywnego pacjenta psychicznego EMS oczekuje w bezpiecznym punkcie (Staging) aż policja potwierdzi „Scene Secure”.",
        "Nigdy nie wkładaj gołych rąk pod łóżko, do kieszeni pacjenta po przedawkowaniu ani w ciemne zakamarki - ryzyko zakłucia zużyta igłą!",
        "Zwracaj uwagę na alarm czujnika CO na torbie - jeśli w mieszkaniu jest kilka osób z bólem głowy i nudnościami, natychmiast podejrzewaj zatrucie tlenkiem węgla i wyprowadź wszystkich na zewnątrz!",
      ],
    },
    rpExample: {
      title: "Wejście na zgłoszenie o nieprzytomnym w domu po kłótni",
      dispatch: "Zgłoszenie „Unknown Medical”, sąsiad słyszał krzyki i trzask drzwi w Sandy Shores.",
      radio: [
        "Medic 18: „Medic 18 staging two blocks east until LSSD clears the residence due to reported domestic disturbance.”",
        "LSSD: „County 2-Lincoln-4, residence cleared, one calm male inside with minor laceration. Scene safe for EMS.”",
      ],
      narrative: [
        "Przed wejściem ratownicy zakładają podwójne rękawice i okulary ochronne. Wchodząc, trzymają otwartą drogę do drzwi wejściowych i rozglądają się za rozbitym szkłem na dywanie.",
      ],
      rpNote: "Nawet krótkie `Staging` w bezpiecznym punkcie przy zgłoszeniach z elementem przemocy albo założenie rękawic i maseczki pokazuje wysoką kulturę bezpieczeństwa EMS.",
    },
    commonMistakes: [
      "Wchodzenie na miejsce strzelaniny lub bójki bez potwierdzenia zabezpieczenia przez policję.",
      "Przeszukiwanie kieszeni nieprzytomnego pacjenta bez kontroli wzrokowej (zakłucie igłą).",
      "Dotykanie krwi, twarzy lub klamki wozu brudnymi zakrwawionymi rękawicami.",
      "Brak maseczki/okularów przy kontakcie z aktywnie krwawiącym lub wymiotującym pacjentem.",
    ],
    relatedIds: ["cat10-podstawowa-ocena", "cat10-zatrucia", "cat10-krwawienia"],
    sourceIds: ["nhtsa_ems", "redcross", "osha_fire", "safd_rp"],
  },

  {
    id: "cat10-podstawowa-ocena",
    categoryId: "cat-10",
    code: "10.4",
    title: "Podstawowa ocena pacjenta (Primary Assessment & General Impression)",
    shortTitle: "Podstawowa ocena",
    badge: "Diagnostyka • NHTSA / BLS & ALS",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["primary assessment", "ocena pacjenta", "avpu", "gcs", "general impression", "chief complaint", "load and go", "vitals"],
    summary:
      "Ustrukturyzowana wstępna ocena pacjenta stosowana przez EMT i Paramedic (Primary Assessment): ogólne wrażenie (General Impression), poziom przytomności (AVPU), identyfikacja bezpośrednich zagrożeń życia (XABCDE) oraz szybka decyzja transportowa (Priority / Load & Go vs Stay & Treat).",
    photoId: "emt_paramedic_care",
    basicInfo: [
      "Primary Assessment ma jeden nadrzędny cel: w ciągu pierwszych 60-90 sekund wykryć i natychmiast zwalczyć wszystkie stany bezpośrednio zagrażające życiu (Life Threats), zanim przejdziesz do szczegółowego wywiadu SAMPLE lub badania całego ciała.",
      "Na samym początku ratownik formułuje ogólne wrażenie (General Impression): czy pacjent wygląda na „chorego” czy „niechorego” (Sick vs Not Sick), jaka jest jego pozycja, kolor skóry, wysiłek oddechowy, czy słychać głośne dźwięki oddechowe oraz czy widoczne jest masywne krwawienie.",
      "Skala AVPU pozwala błyskawicznie określić przytomność: A (Alert - przytomny, świadomy), V (Verbal - reaguje na głos), P (Pain - reaguje na bodziec bólowy), U (Unresponsive - brak reakcji). Po zabezpieczeniu priorytetów przechodzimy do parametrów życiowych, wywiadu SAMPLE / OPQRST i decyzji: szybki transport (High Priority) czy stabilizacja na miejscu.",
    ],
    purpose:
      "Błyskawiczne wykrycie krytycznych zaburzeń oddechu, krążenia i świadomości oraz podjęcie trafnej decyzji o tempie transportu.",
    whenToUse: [
      "Każdy pacjent na każdym zgłoszeniu medycznym i urazowym - niezwłocznie po potwierdzeniu Scene Safety & BSI.",
      "Ponowna ocena (Reassessment) zawsze po zmianie stanu pacjenta lub po ważnej interwencji.",
    ],
    equipment: [
      { name: "Stetoskop, pulsoksymetr, ciśnieniomierz, latarka źreniczna", note: "Komplet do szybkiej kontroli parametrów" },
      { name: "Glukometr (EMT wg stanu / Paramedic standardowo)", note: "Wykluczenie hipoglikemii przy zaburzeniach świadomości!" },
      { name: "Zegarek / stoper lub timer monitora", note: "Dokładny pomiar częstości oddechu i tętna" },
    ],
    flowchart: {
      title: "Schemat 10.4: Primary Assessment (pierwsze 60-90 sekund)",
      nodes: [
        { id: "n1", label: "General Impression (Sick vs Not Sick?) + główna dolegliwość", type: "start", detail: "Stabilizacja głowy (C-spine) jeśli wskazuje mechanizm urazu" },
        { id: "n2", label: "Oceń przytomność w skali AVPU (A / V / P / U)", type: "process", detail: "Jeśli „U” (brak reakcji) - sprawdź oddech i tętno jednocześnie (max 10 s!)" },
        { id: "n3", label: "Oceń i natychmiast lecz XABCDE (krwawienie, drogi oddechowe, oddech, krążenie)", type: "warning", detail: "Nie odkładaj tamowania krwotoku ani BVM na koniec badania!" },
        { id: "n4", label: "Czy pacjent jest niestabilny (High Priority / Critical)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "LOAD & GO - natychmiastowy transport, wezwij ALS / Trauma Alert!", type: "warning", detail: "Wykonuj dalsze badanie i wywiad w ambulansie w drodze do szpitala" },
        { id: "n6", label: "Wykonaj badanie wtórne (Secondary), parametry i wywiad SAMPLE/OPQRST", type: "end", detail: "Ponawiaj ocenę co 15 min (stabilny) lub co 5 min (niestabilny)" },
      ],
    },
    steps: [
      {
        title: "General Impression i kontrola świadomości (AVPU)",
        desc: "Podejdź od strony wzroku pacjenta (aby nie obracał szyi przy urazie!). Przedstaw się krótko, zapytaj co się stało i oceń jakość mowy, wyraz twarzy, kolor skóry (bladość, sinica, poty) i wysiłek oddechowy.",
      },
      {
        title: "Wykrycie i leczenie stanów zagrożenia życia (XABCDE)",
        desc: "Rozwiąż problem natychmiast gdy go zobaczysz: masywny krwotok → staza/ucisk; zablokowane drogi oddechowe → udrożnienie; brak lub skrajnie słaby oddech → BVM / RKO; objawy wstrząsu → pozycja, ciepło, szybki transport.",
      },
      {
        title: "Wywiad SAMPLE i ocena bólu OPQRST (u przytomnego pacjenta)",
        desc: "SAMPLE: Objawy (Signs/Symptoms), Alergie, Leki (Medications), Przeszłość chorobowa (Past history), Ostatni posiłek (Last oral intake), Co doprowadziło (Events). Dla bólu: OPQRST (Początek, Czynniki nasilające/łagodzące, Charakter, Promieniowanie, Nasilenie 1-10, Czas).",
      },
      {
        title: "Decyzja priorytetowa i podział BLS/ALS",
        desc: "Pacjent „High Priority” to m.in. zaburzenia świadomości, ciężkie problemy z oddychaniem, zły stan perfuzji/wstrząs, silny ból w klatce piersiowej, podejrzenie udaru, niekontrolowane krwawienie lub ciężki mechanizm urazu. Firefighter/EMT natychmiast prosi o ALS lub rozpoczyna szybki transport.",
      },
    ],
    table: {
      caption: "Wartości prawidłowe podstawowych parametrów u dorosłego (punkt odniesienia)",
      headers: ["Parametr", "Norma dorosły (spoczynek)", "Sygnał ostrzegawczy (Red Flag)"],
      rows: [
        ["Oddech (RR)", "12-20 / min (równy, spokojny)", "< 10 / min lub > 28 / min, wysiłek, siny kolor"],
        ["Tętno (HR)", "60-100 / min (miarowe)", "< 50 / min lub > 120 / min, nitkowate, brak na promieniowej"],
        ["Ciśnienie (BP)", "ok. 100-139 / 60-89 mmHg", "Skurczowe < 90 mmHg (hipotensja / wstrząs)"],
        ["Saturacja (SpO₂)", "95-100%", "< 94% (wg AHA podaj tlen, jeśli duszność/hipoksja)"],
        ["Glukoza (BGL)", "ok. 70-110 mg/dl (na czczo)", "< 60-70 mg/dl (hipoglikemia!) lub bardzo wysoka > 300"],
      ],
    },
    safety: {
      level: "info",
      title: "Dlaczego nie wolno pomijać „Primary” na rzecz historii choroby?",
      items: [
        "W wywiadzie można spędzić 10 minut i nie zauważyć, że pacjent ma cicho narastającą niewydolność oddechową albo krwawi pod kurtką.",
        "U każdego pacjenta z zaburzeniem świadomości (bez wyraźnego powodu) rozważ wczesną kontrolę glukozy we krwi (wg zakresu EMT stanowego lub Paramedic) - hipoglikemia świetnie „udaje” udar i upojenie!",
      ],
    },
    rpExample: {
      title: "Szybka ocena Primary Assessment i podział ról EMT vs Paramedic",
      dispatch: "Zgłoszenie „Difficulty Breathing / Altered” w sklepie na Vinewood Blvd.",
      radio: [
        "Engine 18 (EMT): „Engine 18 on scene with 67yo female, AVPU Verbal, rapid shallow breathing at 28/min, SpO2 86% on room air, pale cool skin. Starting high-flow O2 via NRB at 15 L/min and requesting priority Medic 18 ALS response.”",
      ],
      narrative: [
        "EMT w niecałą minutę rozpoznaje pacjenta „Sick / High Priority”, nie traci czasu na długi wywiad przed podaniem tlenu i natychmiast aktualizuje dispatch.",
      ],
      rpNote: "Struktura `AVPU` + `SAMPLE` + `OPQRST` daje graczom EMS gotowy, logiczny scenariusz rozmowy z pacjentem zamiast chaotycznych pytań.",
    },
    commonMistakes: [
      "Rozpoczynanie wywiadu o alergie, kiedy pacjent dusi się lub aktywnie krwawi z tętnicy.",
      "Nieoszacowanie ogólnego wrażenia (Sick vs Not Sick) i zbyt późna decyzja o transporcie.",
      "Pomijanie kontroli częstości oddechu (wyłącznie „oddychanie w normie” bez policzenia!).",
      "Jednorazowe zmierzenie parametrów bez ponownej oceny (Reassessment).",
    ],
    relatedIds: ["cat10-abcde-xabcde", "cat10-bls", "cat10-przekazanie-pacjenta"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "redcross", "safd_rp"],
  },

  {
    id: "cat10-abcde-xabcde",
    categoryId: "cat-10",
    code: "10.5",
    title: "Schemat ABCDE i XABCDE w urazach (Exsanguinating Hemorrhage First)",
    shortTitle: "ABCDE i XABCDE",
    badge: "Algorytm • PHTLS / AHA",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["abcde", "xabcde", "march", "uraz", "krwotok", "airway", "breathing", "circulation", "disability", "exposure"],
    summary:
      "Wyjaśnienie klasycznego algorytmu badania ABCDE (dla pacjentów nieurazowych/internistycznych) oraz nowoczesnego schematu XABCDE (stosowanego w urazach wg PHTLS i NHTSA), w którym litera „X” - masywne, zagrażające życiu krwawienie zewnętrzne - wyprzedza udrażnianie dróg oddechowych.",
    photoId: "first_aid_bandaging",
    basicInfo: [
      "Klasyczny schemat ABCDE (Airway, Breathing, Circulation, Disability, Exposure) jest międzynarodowym standardem oceny każdego pacjenta - najpierw sprawdzamy drożność dróg oddechowych, potem oddech, krążenie, stan neurologiczny oraz ekspozycję (odkrycie obrażeń i ochronę przed wychłodzeniem).",
      "W nowoczesnej medycynie urazowej (PHTLS / TCCC / NHTSA) stosuje się rozszerzony schemat XABCDE (odpowiednik wojskowego MARCH), ponieważ pacjent z przeciętą tętnicą udową wykrwawi się na śmierć w 2-3 minuty - szybciej, niż udusi się z powodu niedrożnych dróg oddechowych! Dlatego „X” (eXsanguinating hemorrhage - masywne krwawienie zewnętrzne) stawiamy na samym pierwszym miejscu.",
      "Pamiętaj: oba schematy działają metodą „Treat as you go” - gdy tylko znajdziesz problem w punkcie X, A lub B, zatrzymujesz się na chwilę, usuwasz bezpośrednie zagrożenie (np. zakładasz stazę, otwierasz drogi oddechowe) i dopiero wtedy przechodzisz do kolejnej litery!",
    ],
    purpose:
      "Dostarczenie ratownikom EMT i Paramedic niezawodnego, powtarzalnego algorytmu priorytetyzacji w ciężkich przypadkach medycznych i urazowych.",
    whenToUse: [
      "ABCDE - głównie stany internistyczne/nieurazowe (duszność, ból w klatce, omdlenie, drgawki, zatrucie).",
      "XABCDE - każdy pacjent urazowy (wypadek drogowy, upadek z wysokości, postrzał, rana kłuta, maszyna).",
    ],
    equipment: [
      { name: "Zestaw krwotokowy (Staza CAT, gaza hemostatyczna, opatrunek izraelski)", note: "Litera X - zawsze w zasięgu ręki!" },
      { name: "Sprzęt BLS Airway (OPA/NPA, ssak, BVM) / ALS Airway (Paramedic)", note: "Litera A i B" },
      { name: "Opatrunek okluzyjny wentylowy (Vented Chest Seal) + tlen", note: "Litera B (rany otwarte klatki)" },
      { name: "Latarka źreniczna, koc termiczny, nożyczki ratownicze (Trauma Shears)", note: "Litera D i E" },
    ],
    flowchart: {
      title: "Schemat 10.5: Przebieg badania XABCDE (z podziałem na BLS/ALS)",
      nodes: [
        { id: "n1", label: "X - eXsanguinating Hemorrhage: Czy jest masywne krwawienie?", type: "decision", yesTo: "n2", noTo: "n3" },
        { id: "n2", label: "NATYCHMIAST: ucisk, Wound Packing lub Staza (Tourniquet) - BLS/ALS", type: "warning", detail: "Rana tętnicza zabija w 2-3 min; nie czekaj do litery C!" },
        { id: "n3", label: "A - Airway: Drożność dróg oddechowych (+ C-spine w urazie)", type: "process", detail: "BLS: Jaw-Thrust/OPA/NPA/ssak • ALS: intubacja/SGA gdy konieczne" },
        { id: "n4", label: "B - Breathing: Oddech, symetria klatki, SpO₂, rany otwarte", type: "process", detail: "BLS: tlen, BVM, chest seal • ALS: odbarczenie odmy igłą (Needle D)" },
        { id: "n5", label: "C - Circulation: Tętno, skóra, nawrót kapilarny, reszta krwawień", type: "process", detail: "BLS: kontrola krwawień, ciepło • ALS: IV/IO, płyny wg protokołu" },
        { id: "n6", label: "D - Disability (AVPU/GCS, źrenice, glukoza) + E - Exposure (odkryj i okryj!)", type: "end", detail: "Szukaj ukrytych ran, ale CHROŃ pacjenta przed wychłodzeniem (koc!)" },
      ],
    },
    steps: [
      {
        title: "X - Masywne krwawienie zewnętrzne (tylko XABCDE)",
        desc: "Natychmiast zlokalizuj tryskającą jasnoczerwoną krew, szybko powiększającą się kałużę krwi lub amputację urazową. Zastosuj silny ucisk bezpośredni, opaskę uciskową (Tourniquet na kończynach) lub upakowanie rany gazą hemostatyczną (Wound Packing w miejscach przejściowych jak pachwina/pacha).",
      },
      {
        title: "A - Airway (Drogi oddechowe z ochroną szyi w urazie)",
        desc: "U przytomnego mówiącego pacjenta drogi są drożne. U nieprzytomnego wykonaj wysunięcie żuchwy (Jaw-Thrust przy urazie!) lub odgięcie głowy (Head-Tilt/Chin-Lift bez urazu), odessaj krew/wymiociny i w razie potrzeby użyj rurki ustno- lub nosowo-gardłowej (OPA/NPA - BLS). Intubacja dotchawicza to wyłącznie zakres ALS (Paramedic)!",
      },
      {
        title: "B - Breathing (Oddychanie i wentylacja)",
        desc: "Oceń częstość, głębokość i symetrię ruchów klatki piersiowej oraz SpO₂. Przy ranach ssących klatki piersiowej załóż opatrunek okluzyjny z wentylem (Vented Chest Seal - BLS). Przy niewydolnym oddechu wentyluj workiem BVM z tlenem. Odbarczenie igłowe odmy prężnej należy wyłącznie do Paramedic (ALS)!",
      },
      {
        title: "C, D, E - Krążenie, Neurologia, Ekspozycja",
        desc: "C: sprawdź tętno na tętnicy promieniowej/szyjnej, kolor/wilgotność skóry i szukaj ukrytych krwotoków wewnętrznych (miednica, brzuch, uda). D: oceń AVPU/GCS, źrenice, siłę kończyn i (wg protokołu) poziom glukozy. E: rozetnij ubranie w miejscu podejrzewanego urazu, obejrzyj plecy (log roll gdy konieczne), a NATYCHMIAST potem okryj pacjenta kocem!",
      },
    ],
    table: {
      caption: "Różnica między ABCDE a XABCDE oraz podział interwencji",
      headers: ["Litera", "Znaczenie", "Co robi Firefighter/EMT (BLS)", "Co dodatkowo może Paramedic (ALS)"],
      rows: [
        ["X", "eXsanguinating (urazy!)", "Ucisk, Wound Packing, staza CAT", "Płyny/TXA (wg protokołu lokalnego)"],
        ["A", "Airway (drogi oddech.)", "Jaw-Thrust, ssak, OPA/NPA", "Intubacja ET, SGA, odsysanie zaaw., sedacja"],
        ["B", "Breathing (oddech)", "Tlen, BVM, wentylacja, Chest Seal", "CPAP (wg stanu EMT też), odbarczenie odmy igłą"],
        ["C", "Circulation (krążenie)", "Tętno, tamowanie, ochrona termiczna", "IV/IO, EKG 12-odprow., kardiowersja, leki"],
        ["D", "Disability (neurologia)", "AVPU/GCS, źrenice, FAST, glukoza (wg stanu)", "Leki na drgawki (np. midazolam), sedacja"],
        ["E", "Exposure (ekspozycja)", "Rozcięcie ubrania, szukanie ran, koc", "Analogicznie + leczenie hipotermii ciepłym płynem"],
      ],
    },
    safety: {
      level: "warning",
      title: "Hipotermia w literze E - cichy zabójca urazów",
      items: [
        "W literze E (Exposure) musisz rozebrać pacjenta, by nie przeoczyć np. rany postrzałowej pod pachą lub w plecach - ale nie zostawiaj go nagiego na wietrze lub chłodnej podłodze!",
        "Utrata ciepła powyżej normy gwałtownie zaburza krzepnięcie krwi (lethal triad: hipotermia + kwasica + koagulopatia). Natychmiast po obejrzeniu okryj pacjenta kocem!",
      ],
    },
    rpExample: {
      title: "Praktyczne zastosowanie XABCDE przy ranie uda po wypadku motocyklowym",
      dispatch: "Motocyklista z silnym krwawieniem z prawego uda leży przy krawężniku na Route 68.",
      radio: [
        "Engine 18 EMT: „Starting XABCDE - X: active arterial bleeding right thigh, applying CAT tourniquet high and tight at 14:22. Bleeding stopped. Moving to A - patient alert, airway patent.”",
      ],
      narrative: [
        "Ratownik nie traci czasu na rozmowę o tym, jak doszło do wypadku ani na zakładanie kołnierza, zanim opanuje śmiertelny krwotok (litera X).",
        "Dopiero po zatrzymaniu krwi przechodzi po kolei przez A, B, C, D i E (rozcięcie spodni wokół rany i szybkie okrycie pacjenta kocem termicznym).",
      ],
      rpNote: "Zapamiętaj jedno zdanie dla RP urazowego: **„Najpierw X (krwotok), potem A-B-C-D-E!”**.",
    },
    commonMistakes: [
      "Używanie ABCDE zamiast XABCDE przy widocznym tryskającym krwotoku (strata krytycznych minut).",
      "Przejście do badania stopy, zanim rozwiązano problem z oddychaniem w literze B.",
      "Rozebranie pacjenta na mrozie lub deszczu bez natychmiastowego przykrycia kocem.",
      "Przypisywanie EMT odbarczenia igłowego odmy lub zakładania wkłucia IV w literze B/C.",
    ],
    relatedIds: ["cat10-krwawienia", "cat10-urazy", "cat10-podstawowa-ocena"],
    sourceIds: ["nhtsa_ems", "redcross", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-bls",
    categoryId: "cat-10",
    code: "10.6",
    title: "Podstawowe czynności ratunkowe (BLS - Airway, Breathing & Circulation)",
    shortTitle: "Czynności BLS",
    badge: "BLS • AHA / NHTSA EMT",
    standardType: "real",
    emsScope: "EMT",
    tags: ["bls", "opa", "npa", "bvm", "ssak", "suction", "jaw-thrust", "tlen", "maska", "drogi oddechowe"],
    summary:
      "Katalog kluczowych nieinwazyjnych czynności ratunkowych BLS wykonywanych przez każdego strażaka/EMT: udrażnianie dróg oddechowych, odsysanie, rurki OPA/NPA, wentylacja workiem samorozprężalnym (BVM), tlenoterapia celowana oraz wsparcie podstawowego krążenia.",
    photoId: "cpr_aed_training",
    basicInfo: [
      "Badania AHA i USFA niezmiennie dowodzą, że to właśnie perfekcyjnie wykonane podstawowe czynności ratunkowe (Basic Life Support - BLS) mają największy wpływ na przeżywalność pacjentów. Zanim przyjedzie Paramedic z monitorami i lekami, to ręce EMT utrzymują tlen w mózgu.",
      "Do najważniejszych umiejętności BLS należą: ręczne udrożnienie dróg oddechowych (Head-Tilt/Chin-Lift lub Jaw-Thrust przy urazie), odsysanie wydzielin (suction - maks. 15 s u dorosłego!), dobór i założenie rurki ustno-gardłowej (OPA - tylko bez odruchu wymiotnego!) lub nosowo-gardłowej (NPA - przy zachowanym odruchu, ostrożność przy ciężkim urazie twarzy/podstawy czaszki) oraz efektywna wentylacja dwuosobowa BVM.",
      "Pamiętaj: tlen jest lekiem! Nie podajemy go bezmyślnie wszystkim w maksymalnym przepływie - zgodnie z AHA u stabilnego pacjenta dążymy do SpO₂ 94-99% (w wybranych stanach przewlekłych jak POChP docelowe ok. 88-92%, przy duszności lub zatruciu CO zawsze wysoki przepływ!).",
    ],
    purpose:
      "Utrzymanie drożności dróg oddechowych, skutecznej oksygenacji i podstawowego krążenia metodami nieinwazyjnymi przez personel BLS.",
    whenToUse: [
      "Każdy pacjent z niepełną drożnością dróg oddechowych, spadkiem saturacji (<94%), hipowentylacją lub bezdechem.",
      "Wstępna stabilizacja pacjenta przed interwencją ALS (Paramedic).",
    ],
    equipment: [
      { name: "Ssak ręczny lub elektryczny (Portable Suction Unit) + końcówka Yankauer", note: "Maks. 15 s u dorosłego (10 s dziecko, 5 s niemowlę)" },
      { name: "Zestaw rurek OPA (Guedel) i NPA (nosowo-gardłowe) + żel nawilżający", note: "Właściwy dobór rozmiaru przed wprowadzeniem" },
      { name: "Worek samorozprężalny (BVM) z rezerwuarem tlenu (15 L/min)", note: "Preferowana technika dwuosobowa (Two-Person BVM)" },
      { name: "Maska NRB (Non-Rebreather) i wąsy tlenowe (Nasal Cannula)", note: "NRB 10-15 L/min; NC 2-6 L/min" },
    ],
    flowchart: {
      title: "Schemat 10.6: Podstawowe zabezpieczenie dróg oddechowych (BLS)",
      nodes: [
        { id: "n1", label: "Oceń drożność i głośność oddechu (chrapanie, bulgotanie, brak?)", type: "start", detail: "Przy podejrzeniu urazu szyi stosuj wyłącznie Jaw-Thrust!" },
        { id: "n2", label: "Czy w ustach są wymioty, krew lub śluz (bulgotanie)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Odessij ssakiem (Yankauer) maks. 15 s (przy wyciąganiu!)", type: "process", detail: "Odwróć pacjenta na bok (jeśli brak przeciwwskazań) dla drenażu" },
        { id: "n4", label: "Czy pacjent jest nieprzytomny bez odruchu wymiotnego?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Załóż OPA (pomiar: kącik ust → płatek ucha)", type: "process", detail: "Jeśli pojawi się odruch wymiotny - natychmiast wyjmij!" },
        { id: "n6", label: "Rozważ NPA (pomiar: czubek nosa → płatek ucha; nie przy złamaniu podstawy czaszki!)", type: "process", detail: "Użyj żelu wodnego, wprowadzaj delikatnie" },
        { id: "n7", label: "Oddech własny wydolny → O₂ (NC/NRB) | Niewydolny → BVM (1 oddech co 6 s)", type: "end", detail: "Obserwuj unoszenie klatki - nie hiperwentyluj!" },
      ],
    },
    steps: [
      {
        title: "Ręczne udrażnianie i odsysanie (Suctioning)",
        desc: "Bez podejrzenia urazu: Head-Tilt/Chin-Lift. Z podejrzeniem urazu szyi: Jaw-Thrust (wysunięcie żuchwy bez odchylania głowy). Jeśli słychać bulgotanie - użyj ssaka sztywnego (Yankauer): wsuwaj bez ssania, ssij wyłącznie podczas wyciągania, nie dłużej niż 15 sekund u dorosłego (ryzyko hipoksji!).",
      },
      {
        title: "Dobór i użycie OPA oraz NPA",
        desc: "Rurkę OPA mierzymy od kącika ust do płatka ucha (lub kąta żuchwy). Stosujemy ją WYŁĄCZNIE u pacjenta bez odruchu wymiotnego! Rurkę NPA mierzymy od czubka nosa do płatka ucha, smarujemy żelem - można jej użyć u pacjenta półprzytomnego, ale unikamy przy podejrzeniu złamania podstawy czaszki (płyn z nosa/uszu, krwiaki okularowe).",
      },
      {
        title: "Wentylacja BVM - lepiej w dwie osoby",
        desc: "Jedna osoba trzyma maskę obiema rękami w chwycie „C-E” (uszczelnia maskę i unosi żuchwę), druga naciska worek płynnie przez ok. 1 sekundę - tylko do widocznego uniesienia klatki piersiowej! Dorosły bez tętna z zaawansowaną drogą lub sam oddech ratowniczy bez ucisków: 1 oddech co 6 sekund (10/min). Nie pompuj za szybko - hiperwentylacja podnosi ciśnienie w klatce i pogarsza powrót krwi do serca!",
      },
      {
        title: "Podanie tlenu (Oxygen Therapy)",
        desc: "Wąsy tlenowe (NC 2-6 L/min) przy łagodnej hipoksji. Maska z rezerwuarem (NRB 10-15 L/min - wcześniej napełnij worek!) przy ciężkiej duszności, SpO₂ <90%, wstrząsie lub zatruciu CO (100% tlen niezależnie od odczytu pulsoksymetru!).",
      },
    ],
    safety: {
      level: "warning",
      title: "Unikaj hiperwentylacji i zbyt długiego ssania",
      items: [
        "Zbyt szybkie i mocne ściskanie worka BVM wtłacza powietrze do żołądka (wymioty i zachłyśnięcie!) oraz zmniejsza przepływ krwi do mózgu i serca.",
        "Nie odsysaj dorosłego dłużej niż 15 sekund jednorazowo (10 s dziecko, 5 s niemowlę).",
        "W przypadku zatrucia tlenkiem węgla (CO) zwykły pulsoksymetr oszukuje (pokazuje 99-100%!) - podaj tlen przez NRB 15 L/min na podstawie wywiadu i objawów!",
      ],
    },
    rpExample: {
      title: "Dwuosobowa wentylacja BVM przed przyjazdem Paramedic",
      dispatch: "Pacjent nieprzytomny po przedawkowaniu opioidów, oddech 5/min, sinica wokół ust.",
      radio: [
        "Engine 18 EMT: „Engine 18 administering assisted ventilations via two-person BVM at 10 breaths per minute with 15 L/min oxygen. NPA placed, airway suctioned clear. Preparing intranasal naloxone per state EMT protocol.”",
      ],
      narrative: [
        "Dwóch strażaków EMT nie czeka biernie na karetkę ALS - jeden uszczelnia maskę oburącz (chwyt C-E), drugi podaje delikatny oddech co 6 sekund, obserwując unoszenie się klatki piersiowej i poprawę koloru skóry.",
      ],
      rpNote: "Opis `chwytu C-E`, odliczania `1 oddech co 6 sekund` i ograniczenia ssania do 15 s natychmiast uwiarygadnia zespół BLS w RP.",
    },
    commonMistakes: [
      "Próba włożenia rurki OPA pacjentowi z zachowanym odruchem wymiotnym (wywołuje wymioty!).",
      "Ściskanie worka BVM co sekundę w panice (śmiertelna hiperwentylacja!).",
      "Odsysanie przez 30-40 sekund bez przerwy.",
      "Poleganie wyłącznie na wyniku SpO₂ 99% przy pożarze lub podejrzeniu zatrucia CO.",
    ],
    relatedIds: ["cat10-rko-aed", "cat10-problemy-oddychanie", "cat10-zatrucia"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-rko-aed",
    categoryId: "cat-10",
    code: "10.7",
    title: "RKO i AED - wytyczne AHA (High-Quality CPR & Early Defibrillation)",
    shortTitle: "RKO i AED",
    badge: "AHA BLS • 100-120/min | 5-6 cm",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["rko", "cpr", "aed", "aha", "100-120", "5-6 cm", "30:2", "defibrylacja", "uciski", "resuscytacja"],
    summary:
      "Aktualne wytyczne American Heart Association (AHA CPR/ECC) dotyczące wysokiej jakości resuscytacji krążeniowo-oddechowej (RKO) i wczesnej defibrylacji z użyciem AED. Kluczowe liczby dla dorosłych: 100-120 uciśnięć/min, głębokość 5-6 cm (2-2,4 cala), pełna relaksacja klatki, minimalne przerwy (<10 s) i natychmiastowe użycie AED.",
    photoId: "cpr_aed_training",
    basicInfo: [
      "Według American Heart Association (AHA) przeżywalność w pozaszpitalnym zatrzymaniu krążenia zależy przede wszystkim od dwóch pierwszych ogniw łańcucha przeżycia: natychmiastowej, wysokiej jakości RKO oraz możliwie najwcześniejszej defibrylacji (AED). Każda minuta bez RKO i defibrylacji drastycznie obniża szansę na powrót spontanicznego krążenia (ROSC).",
      "Standard AHA dla dorosłego (BLS - ratownik przeszkolony): tempo 100-120 uciśnięć na minutę, głębokość 5-6 cm (2-2,4 cala), pełna relaksacja klatki piersiowej po każdym uciśnięciu (nie opieraj się na mostku!), przerwy krótsze niż 10 sekund (CCF - Chest Compression Fraction >80% w profesjonalnym zespole!). Stosunek uciśnięć do oddechów bez zaawansowanej drogi oddechowej wynosi 30:2 (dla nieprzeszkolonego świadka: samo uciskanie - Hands-Only CPR).",
      "AED należy włączyć i nakleić elektrody najszybciej jak to możliwe - druga osoba kontynuuje uciskanie podczas naklejania! Gdy AED analizuje rytm lub wyzwala wstrząs, nikt nie może dotykać pacjenta („CLEAR!”). Natychmiast po wstrząsie - BEZ sprawdzania tętna - wznów uciśnięcia przez pełne 2 minuty!",
    ],
    purpose:
      "Maksymalizacja przepływu wieńcowego i mózgowego dzięki perfekcyjnej technice RKO oraz natychmiastowej defibrylacji zgodnie ze standardem AHA.",
    whenToUse: [
      "Pacjent nie reaguje (Unresponsive), NIE oddycha lub ma wyłącznie oddech agonalny (gasping - pojedyncze westchnienia!) i brak wyczuwalnego tętna (kontrola maks. 10 s!).",
      "RKO i AED mogą i muszą rozpocząć zarówno strażacy EMT (BLS), jak i Paramedic (ALS).",
    ],
    equipment: [
      { name: "AED z elektrodami dla dorosłych (i pediatrycznymi/kluczem dla dzieci <8 lat)", note: "Włącz natychmiast po otwarciu torby" },
      { name: "Zestaw przygotowania klatki: maszynka do golenia, ręcznik, nożyczki", note: "Osusz mokrą skórę; ogol gęste owłosienie; odsuń plastry leków" },
      { name: "Worek BVM z tlenem (15 L/min) lub maseczka kieszonkowa", note: "Unikaj hiperwentylacji podczas oddechów ratowniczych" },
      { name: "Twarde podłoże (podłoga lub deska pod plecy) + stoper/metronom", note: "Zmieniaj uciskającego co 2 minuty (cykl analizy AED!)" },
    ],
    flowchart: {
      title: "Schemat 10.7: Algorytm AHA BLS (RKO + AED u dorosłego)",
      nodes: [
        { id: "n1", label: "Scene Safe & BSI → brak reakcji, brak normalnego oddechu (lub gasping)", type: "start", detail: "Sprawdź tętno na szyjnej i oddech jednocześnie - maks. 10 sekund!" },
        { id: "n2", label: "Aktywuj Dispatch (ALS/Medic) + poproś o AED + zacznij uciski 100-120/min", type: "warning", detail: "Głębokość 5-6 cm, pełny powrót klatki, stosunek 30:2 (twarde podłoże!)" },
        { id: "n3", label: "Włącz AED, odsłoń/osusz klatkę i naklej elektrody (nie przerywaj ucisków!)", type: "process", detail: "Prawa góra pod obojczykiem; lewy bok poniżej pachy" },
        { id: "n4", label: "Analiza rytmu AED - „EVERYBODY CLEAR!” - Czy rytm do defibrylacji?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Odsunąć wszystkich („CLEAR!”), oddaj WSTRZĄS (Shock!)", type: "warning", detail: "Sprawdź wzrokowo czy nikt (ani tlen z BVM) nie dotyka klatki!" },
        { id: "n6", label: "NATYCHMIAST wznów RKO na 2 minuty (ZMIEŃ uciskającego!) - bez sprawdzania tętna", type: "process", detail: "Po 2 minutach ponowna analiza AED; przejście do ALS gdy przyjedzie Paramedic" },
        { id: "n7", label: "Powrót oddechu / ruchu (ROSC) lub przejęcie przez zespół ALS / decyzja lekarska", type: "end", detail: "W razie ROSC zostaw elektrody naklejone i monitoruj oddech/ciśnienie!" },
      ],
    },
    steps: [
      {
        title: "Parametry wysokiej jakości uciśnięć AHA (Adults)",
        desc: "Ułóż pacjenta na twardym podłożu. Nasada dłoni na środku klatki piersiowej (dolna połowa mostka), druga dłoń spleciona na niej, ramiona wyprostowane pionowo nad klatką. Tempo: 100-120 uciśnięć/min (ok. 2 na sekundę). Głębokość: 5-6 cm (2-2,4 cala). Pozwól klatce w pełni wrócić do pozycji wyjściowej po każdym ruchu (Zero Leaning!).",
      },
      {
        title: "Minimalne przerwy i rotacja co 2 minuty",
        desc: "Jakość uciśnięć drastycznie spada już po 90-120 sekundach ze zmęczenia, nawet jeśli ratownik tego nie czuje! Dlatego co 2 minuty (dokładnie podczas analizy rytmu AED) wyznaczony zmiennik przejmuje uciśnięcia. Każda przerwa musi być krótsza niż 10 sekund.",
      },
      {
        title: "Przygotowanie skóry i bezpieczne użycie AED",
        desc: "Jeśli pacjent jest mokry (basen, deszcz, pot) - najpierw osusz klatkę piersiową ręcznikiem. Przy bardzo gęstym owłosieniu szybko ogol miejsca elektrod. Zdejmij plastry transdermalne (np. nitroglicerynę) w rękawiczkach. Jeśli widać wszczepiony rozrusznik (twardy guzek pod skórą), naklej elektrodę ok. 2-3 cm obok niego. Przed analizą i wyładowaniem głośno ogłoś: „I’m clear, you’re clear, everybody clear!” i odsuń maskę tlenową BVM!",
      },
      {
        title: "Różnica BLS (EMT) vs ALS (Paramedic) podczas RKO",
        desc: "EMT: 30:2 (z BVM/OPA/NPA), obsługa AED, zmiana uciskających co 2 min. Paramedic (ALS): dodaje zaawansowaną drogę oddechową (po której przechodzimy na CIĄGŁE uciśnięcia + 1 oddech co 6 s bez przerw!), monitorowanie EtCO₂ (nagły skok często sygnalizuje ROSC!), dostęp IV/IO oraz leki ACLS (np. adrenalina, amiodaron wg algorytmu AHA).",
      },
    ],
    table: {
      caption: "Podsumowanie wytycznych AHA RKO według grupy wiekowej (BLS)",
      headers: ["Parametr AHA", "Dorosły (i młodzież)", "Dziecko (1 r.ż. - pokwitanie)", "Niemowlę (<1 r.ż.)"],
      rows: [
        ["Tempo uciśnięć", "100-120 / min", "100-120 / min", "100-120 / min"],
        ["Głębokość", "5-6 cm (2-2,4 cala)", "ok. 1/3 głębokości (~5 cm)", "ok. 1/3 głębokości (~4 cm)"],
        ["Technika rąk", "2 ręce (mostek)", "1 lub 2 ręce", "2 palce lub 2 kciuki (obejmująco)"],
        ["Stosunek bez adv. airway", "30:2 (1 lub 2 rat.)", "30:2 (1 rat.) / 15:2 (2 rat.!)", "30:2 (1 rat.) / 15:2 (2 rat.!)"],
        ["Z zaaw. drogą (ALS)", "Ciągłe uciski + 1 oddech / 6 s", "Ciągłe uciski + 1 oddech / 2-3 s", "Ciągłe uciski + 1 oddech / 2-3 s"],
      ],
    },
    safety: {
      level: "danger",
      title: "Bezpieczeństwo defibrylacji i nieprzerywanie ucisków",
      items: [
        "W chwili wyładowania AED upewnij się wzrokowo od stóp do głowy, że żaden ratownik, kabel ani metalowa poręcz nie dotyka pacjenta oraz że strumień tlenu (NRB/BVM) jest odsunięty od klatki (ryzyko iskry/zapłonu tlenu!).",
        "NIGDY nie sprawdzaj tętna natychmiast po wstrząsie AED - wznów uciskanie na pełne 2 minuty!",
        "Oddech agonalny (rzadkie chrapnięcia / łapanie powietrza) to NIE jest prawidłowy oddech - traktuj go jako zatrzymanie krążenia i zacznij RKO!",
      ],
    },
    rpExample: {
      title: "Perfekcyjny przebieg RKO i AED przez załogę Engine 18",
      dispatch: "62-letni mężczyzna upadł na parkingu przed sklepem 24/7 na Route 68. Nie reaguje.",
      radio: [
        "Engine 18: „Engine 18 on scene, confirmed cardiac arrest! CPR started at 100-120/min, AED applied - shock advised, shock #1 delivered. Resuming 2 minutes of chest compressions. Confirming Medic 18 ALS ETA.”",
      ],
      narrative: [
        "Strażak A liczy głośno cykle uciśnięć 1-30 na twardym asfalcie (5-6 cm głębokości), strażak B podaje 2 spokojne oddechy workiem BVM z tlenem. Strażak C błyskawicznie włącza AED i nakleja elektrody bez przerywania ucisków.",
        "Gdy AED krzyczy „Shock advised”, zespół krzyczy „CLEAR!”, odsuwa maskę BVM, wyzwala wstrząs i w mniej niż 2 sekundy wraca do ucisków z nowym uciskającym.",
      ],
      rpNote: "Zapamiętaj 4 kluczowe liczby dla RP z `cat10-rko-aed`: **100-120/min**, **5-6 cm**, **przerwy <10 s**, **natychmiastowe AED**.",
    },
    commonMistakes: [
      "Uznanie pojedynczych oddechów agonalnych (gasping) za „oddychanie prawidłowe” i zaniechanie RKO.",
      "Przerwanie uciśnięć na 20-30 sekund podczas wyjmowania lub włączania AED.",
      "Prowadzenie uciśnięć na miękkim łóżku lub materacu (bez podłożenia deski / przełożenia na podłogę).",
      "Sprawdzanie tętna przez 15 sekund zaraz po wyzwoleniu wstrząsu zamiast natychmiastowego powrotu do RKO.",
    ],
    relatedIds: ["cat10-nzk", "cat10-bls", "cat10-utrata-przytomnosci"],
    sourceIds: ["aha_cpr", "redcross", "nhtsa_ems", "safd_rp"],
  },

  {
    id: "cat10-nzk",
    categoryId: "cat-10",
    code: "10.8",
    title: "Nagłe zatrzymanie krążenia (Cardiac Arrest - BLS to ALS Transition)",
    shortTitle: "Zatrzymanie krążenia",
    badge: "Krytyczny • AHA Chains of Survival",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["nzk", "cardiac arrest", "rosc", "vf", "pvt", "pea", "asystolia", "h i t", "pit crew cpr", "acls"],
    summary:
      "Zintegrowane postępowanie w nagłym zatrzymaniu krążenia (NZK) - model „Pit Crew CPR” (High-Performance CPR) łączący strażaków BLS i zespół ALS (Paramedic). Jasny podział zadań: natychmiastowe uciski i AED przez EMT, następnie zaawansowane leczenie odwracalnych przyczyn (H’s & T’s) i farmakologia ACLS przez Paramedic.",
    photoId: "cpr_aed_training",
    basicInfo: [
      "W amerykańskiej straży pożarnej (tzw. Pit Crew CPR) każdy członek zespołu wchodzący na zgłoszenie Cardiac Arrest ma z góry przypisaną pozycję przy pacjencie niczym mechanicy w boksie Formuły 1: osoba 1 - uciśnięcia po prawej stronie, osoba 2 - drogi oddechowe za głową, osoba 3 - AED/monitor i wymiana uciskającego po lewej, dowódca (Paramedic/Captain) - kontrola czasów, leków i koordynacja.",
      "Paramedic (ALS) dzieli rytmy zatrzymania krążenia na defibrylacyjne (Shockable: VF - migotanie komór, pVT - częstoskurcz komorowy bez tętna) oraz niedefibrylacyjne (Non-Shockable: Asystolia, PEA - aktywność elektryczna bez tętna). W trakcie akcji analizuje się również odwracalne przyczyny NZK (5H i 5T: hipowolemia, hipoksja, kwasica, hipo-/hiperkaliemia, hipotermia oraz odma prężna, tamponada, toksyny, zakrzepica płucna/wieńcowa).",
      "Po uzyskaniu ROSC (powrót spontanicznego krążenia) najważniejsza jest opieka poresuscytacyjna: nie hiperwentyluj, utrzymuj odpowiednią saturację (92-98%) i ciśnienie, zrób 12-odprowadzeniowe EKG (ALS) i szybko transportuj do szpitala (PCI / Cardiac Center).",
    ],
    purpose:
      "Zmaksymalizowanie ułamka czasu uciskania klatki piersiowej (CCF >80%) i sprawne przejście od BLS (EMT) do pełnego ACLS (Paramedic).",
    whenToUse: [
      "Każde potwierdzone pozaszpitalne zatrzymanie krążenia (OHCA - Out-of-Hospital Cardiac Arrest).",
      "Zatrzymanie krążenia występujące w obecności służb (np. po urazie, zawale, uduszeniu).",
    ],
    equipment: [
      { name: "AED (BLS) / Monitor-Defibrylator ręczny z kapnografią EtCO₂ (ALS)", note: "Śledzenie jakości RKO i wczesne wykrycie ROSC" },
      { name: "Sprzęt BLS (BVM, OPA/NPA, ssak) + zestaw ALS (SGA/ET, IV/IO, leki)", note: "Ścisły podział uprawnień!" },
      { name: "Opcjonalnie mechaniczne urządzenie do RKO (np. LUCAS)", note: "Wyłącznie do bezpiecznego transportu lub długiej resuscytacji - nie opóźniaj startu!" },
    ],
    flowchart: {
      title: "Schemat 10.8: Przejście Pit Crew CPR (EMT → Paramedic)",
      nodes: [
        { id: "n1", label: "Potwierdzone NZK - natychmiastowa RKO BLS (100-120/min, 5-6 cm)", type: "start", detail: "Równolegle: przypisane role Pit Crew i wezwanie ALS" },
        { id: "n2", label: "Podłącz AED (BLS) / Monitor (ALS) i oceń rytm", type: "process", detail: "Przerwa na ocenę i wstrząs musi być maksymalnie krótka!" },
        { id: "n3", label: "Czy rytm jest do defibrylacji (VF / pVT)?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "WSTRZĄS (Shock) + natychmiast 2 min RKO (ALS: adrenalina/amiodaron wg cyklu AHA)", type: "warning", detail: "Leki ACLS i dostęp IV/IO wykonuje WYŁĄCZNIE Paramedic!" },
        { id: "n5", label: "Bez wstrząsu (PEA / Asystolia) → 2 min RKO (ALS: wczesna adrenalina + szukaj 5H/5T)", type: "process", detail: "Oceń odwracalne przyczyny: hipoksja, przedawkowanie, odma, hipowolemia..." },
        { id: "n6", label: "Czy uzyskano ROSC (tętno, ruch, nagły skok EtCO₂)?", type: "decision", yesTo: "n7", noTo: "n2" },
        { id: "n7", label: "Opieka po ROSC: unikaj hiperwentylacji, SpO₂ 92-98%, 12-lead EKG (ALS), transport", type: "end", detail: "Zostaw elektrody na klatce piersiowej na wypadek ponownego NZK!" },
      ],
    },
    steps: [
      {
        title: "Podział ról Pit Crew (minimalizacja chaosu)",
        desc: "Natychmiast wskaż role: Uciskający #1 (prawy bok), Uciskający #2 / AED (lewy bok), Drogi oddechowe (głowa), Timekeeper / Recorder (notuje minuty, cykle 2-min, wstrząsy i leki) oraz Medical Lead (Paramedic).",
      },
      {
        title: "Praca zespołu BLS (Firefighter/EMT)",
        desc: "Kontynuuj doskonałe uciśnięcia, wymieniaj się dokładnie co 2 minuty, prowadź BVM z tlenem bez hiperwentylacji i trzymaj gotowy ssak. NIE przerywaj uciśnięć na moment, kiedy Paramedic zakłada wkłucie IO/IV lub przygotowuje rurkę!",
      },
      {
        title: "Interwencje zespołu ALS (Paramedic)",
        desc: "Ocena rytmu na monitorze (VF/pVT vs PEA/Asystolia), dostęp IV/IO, wczesna podaż adrenaliny w rytmach niedefibrylacyjnych oraz wg AHA w defibrylacyjnych, rozważenie amiodaronu/lidokainy przy opornym VF/pVT, zaawansowana droga oddechowa (SGA lub intubacja z EtCO₂!) i leczenie odwracalnych przyczyn (5H/5T).",
      },
      {
        title: "Opieka po powrocie krążenia (ROSC)",
        desc: "Zbadaj obecność oddechu i ciśnienia, wyreguluj wentylację do ok. 10 oddechów/min (SpO₂ 92-98%), wykonaj 12-odprowadzeniowe EKG (czy to STEMI wymagający PCI?) i przetransportuj do szpitala.",
      },
    ],
    table: {
      caption: "Rytmy zatrzymania krążenia (poziom Paramedic / ALS) i kluczowe działania",
      headers: ["Rytm", "Defibrylacja?", "Kluczowe działanie BLS", "Kluczowe działanie ALS (Paramedic)"],
      rows: [
        ["VF (migotanie komór)", "TAK (Shockable)", "Ciągłe RKO + AED Shock", "Defibrylacja, adrenalina, amiodaron/lidokaina wg AHA"],
        ["pVT (częstoskurcz bez tętna)", "TAK (Shockable)", "Ciągłe RKO + AED Shock", "Defibrylacja, adrenalina, amiodaron/lidokaina wg AHA"],
        ["PEA (akt. elektr. bez tętna)", "NIE (Non-Shockable)", "Wysokiej jakości RKO", "Wczesna adrenalina + intensywne szukanie 5H/5T"],
        ["Asystolia (linia płaska)", "NIE (Non-Shockable)", "Wysokiej jakości RKO", "Potwierdź w 2 odprow., adrenalina, 5H/5T"],
      ],
    },
    safety: {
      level: "warning",
      title: "RKO urazowe i bezpieczeństwo transportu",
      items: [
        "W przypadku NZK spowodowanego masywnym urazem (Traumatic Cardiac Arrest) samo uciskanie bez zatamowania krwotoku lub odbarczenia odmy prężnej (ALS) zwykle nie wystarcza - kluczowy jest natychmiastowy transport i kontrola 5H/5T.",
        "RKO w pędzącym ambulansie bez mechanicznego urządzenia (np. LUCAS) jest bardzo mało skuteczne i skrajnie niebezpieczne dla stojącego ratownika - dlatego nowoczesne protokoły w USA zalecają stabilizację „Work the Arrest on Scene” dla większości pozaszpitalnych NZK nieurazowych (wg lokalnego protokołu!).",
      ],
    },
    rpExample: {
      title: "Współpraca Engine 18 (BLS) i Medic 18 (ALS) w modelu Pit Crew",
      dispatch: "Engine 18 od 3 minut prowadzi RKO i podało już 1 wstrząs AED. Na scenę wchodzi Medic 18.",
      radio: [
        "Medic 18: „Copy Engine 18, taking medical lead. Please keep compressions going uninterrupted while we drop an IO in the right tibia and switch pads to the Lifepak. Timekeeper, call every two-minute cycle!”",
      ],
      narrative: [
        "Przejęcie przez Paramedic odbywa się płynnie: EMT nie zatrzymują rąk nawet na chwilę, kiedy ALS zakłada dostęp doszpikowy (IO) i przykleja elektrody monitora.",
        "Po kolejnej analizie rytmu i wykryciu VF pada wstrząs, a następnie nagły skok EtCO₂ z 14 do 38 mmHg i wyczuwalne tętno na szyjnej - ROSC!",
      ],
      rpNote: "Opisanie `Pit Crew CPR`, wyznaczenia `Timekeepera` i skoku `EtCO₂` przy ROSC to absolutna ekstraklasa realizmu FiveM EMS!",
    },
    commonMistakes: [
      "Przerywanie uciśnięć na 30 sekund po to, żeby Paramedic mógł w spokoju założyć wenflon lub rurkę.",
      "Przekazywanie przez EMT „pacjent ma asystolię”, podczas gdy zwykłe AED nie wyświetla nazwy rytmu!",
      "Wywołanie wstrząsu na asystolii (błąd merytoryczny w RP - asystolii się NIE defibryluje!).",
      "Hiperwentylacja pacjenta po powrocie spontanicznego krążenia (ROSC).",
    ],
    relatedIds: ["cat10-rko-aed", "cat10-rola-paramedic", "cat10-wstrzas"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "safd_rp"],
  },

  {
    id: "cat10-utrata-przytomnosci",
    categoryId: "cat-10",
    code: "10.9",
    title: "Utrata przytomności (Unresponsive Patient - AEIOU-TIPS)",
    shortTitle: "Utrata przytomności",
    badge: "Diagnostyka • Różnicowanie",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["nieprzytomny", "omdlenie", "utrata przytomności", "aeiou-tips", "hipoglikemia", "glukoza", "pozycja bezpieczna"],
    summary:
      "Systematyczne podejście do pacjenta nieprzytomnego lub z zaburzeniami świadomości (Altered Mental Status / Unresponsive). Pamiętaj o szybkim wykluczeniu NZK, ochronie dróg oddechowych (pozycja bezpieczna, jeśli oddycha prawidłowo i brak urazu!) oraz diagnostyce przyczyn za pomocą akronimu AEIOU-TIPS.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "Nieprzytomność może być krótkotrwałym omdleniem (syncope), ale także objawem śmiertelnego zagrożenia: NZK, udaru, hipoglikemii, przedawkowania opioidów, ciężkiego urazu głowy, zatrucia tlenkiem węgla (CO), sepsy lub stanu po napadzie drgawkowym.",
      "Pierwszym odruchem EMT/Paramedic po upewnieniu się, że scena jest bezpieczna, jest równoczesne sprawdzenie oddechu i tętna (maks. 10 sekund). Jeśli NIE oddycha prawidłowo lub nie ma tętna → natychmiast RKO i AED (art. 10.7)! Jeśli oddycha normalnie i ma tętno → zabezpiecz drogi oddechowe (w braku urazu rozważ pozycję boczną ustaloną / Recovery Position).",
      "Aby niczego nie pominąć, ratownicy USA używają mnemotechniki AEIOU-TIPS: A - Alkohol, E - Epilepsja/drgawki, I - Insulina (hipo-/hiperglikemia!), O - Overdose (przedawkowanie) / O₂ (hipoksja), U - Mocznica/nerki, T - Trauma (uraz), I - Infekcja/sepsa, P - Psychiatria/zatrucie, S - Udar (Stroke) / Wstrząs (Shock).",
    ],
    purpose:
      "Szybkie odróżnienie nagłego zatrzymania krążenia od nieprzytomności z zachowanym krążeniem i wykrycie odwracalnych przyczyn (zwłaszcza hipoksji, hipoglikemii i opioidów).",
    whenToUse: [
      "Każde zgłoszenie „Unresponsive / Unconscious Person”, „Man Down” lub nagłe zasłabnięcie.",
      "Pacjent w stanie głębokiej senności, dezorientacji lub reagujący wyłącznie na ból (AVPU: P lub U).",
    ],
    equipment: [
      { name: "AED + worek BVM + ssak + OPA/NPA", note: "Zawsze pod ręką przy nieprzytomnym pacjencie!" },
      { name: "Pulsoksymetr (SpO₂) i tlenoterapia", note: "Utrzymuj SpO₂ ≥94%" },
      { name: "Glukometr (wg protokołu EMT/Paramedic)", note: "Jedno z najważniejszych badań przy „Man Down”!" },
      { name: "Nalokson (IN - wg protokołu EMT/Paramedic)", note: "W razie podejrzenia przedawkowania opioidów (wąskie źrenice, wolny oddech)" },
    ],
    flowchart: {
      title: "Schemat 10.9: Postępowanie z pacjentem nieprzytomnym",
      nodes: [
        { id: "n1", label: "Scene Safe & BSI → brak reakcji (AVPU: P lub U)", type: "start", detail: "Wyklucz CO, prąd, broń i urazy szyi" },
        { id: "n2", label: "Sprawdź jednocześnie oddech i tętno (maks. 10 s). Czy obecne?", type: "decision", yesTo: "n4", noTo: "n3" },
        { id: "n3", label: "NATYCHMIAST RKO i AED (procedura 10.7)!", type: "warning", detail: "Oddech agonalny (gasping) = brak normalnego oddechu!" },
        { id: "n4", label: "Udrożnij drogi oddechowe (Jaw-Thrust w urazie / Head-Tilt bez), ssak/OPA/NPA", type: "process", detail: "Jeśli brak urazu i oddech prawidłowy → pozycja boczna ustalona (Recovery)" },
        { id: "n5", label: "Sprawdź szybko: SpO₂, źrenice, glukoza (BGL), ślady igieł/urazu, AEIOU-TIPS", type: "process", detail: "EMT: O₂, nalokson IN (wg stanu) • ALS: IV glukoza (D10/D50), leki, intubacja" },
        { id: "n6", label: "Pilny transport z ciągłym monitoringiem (High Priority)", type: "end", detail: "Reassessment co 5 minut - bądź gotów na nagłe NZK!" },
      ],
    },
    steps: [
      {
        title: "Zasada 10 sekund (oddech + tętno) i ochrona dróg oddechowych",
        desc: "Ułóż pacjenta bezpiecznie na plecach (chyba że oddycha normalnie na boku bez urazu). Jeśli ma oddech i tętno, ale brak świadomości - zabezpiecz drogi oddechowe przed zapadnięciem języka i zachłyśnięciem wymiocinami (NPA/OPA lub pozycja bezpieczna przy braku urazu).",
      },
      {
        title: "Przesiew „Trzech Zabójców”: Hipoksja, Hipoglikemia, Opioidy",
        desc: "Natychmiast sprawdź pulsoksymetr (tlen lub BVM jeśli <94% lub oddech <10/min), oceń źrenice i częstość oddechu (wąskie szpilkowate + bradypnoe → nalokson) oraz zbadaj poziom cukru we krwi (glukometr!). UWAGA: NIGDY nie wkładaj glukozy doustnej do ust nieprzytomnego pacjenta (zadławienie!) - dożylną dekstrozę D10/D50 lub domięśniowy glukagon podaje wyłącznie ALS / zgodnie z protokołem!",
      },
      {
        title: "Szybkie badanie od stóp do głów (Rapid Scan)",
        desc: "Szukaj urazu głowy, krwi w uszach/nosie, bransoletki medycznej (cukrzyca, padaczka), śladów wkłuć, zapachu alkoholu lub acetonu oraz nierówności źrenic (udar / krwiak mózgu).",
      },
      {
        title: "Przekazanie i stała gotowość do RKO",
        desc: "U nieprzytomnego pacjenta stan może w każdej chwili przejść w NZK - sprawdzaj oddech i tętno regularnie co 5 minut i miej AED oraz ssak przy samej głowie.",
      },
    ],
    safety: {
      level: "danger",
      title: "Dwa najgroźniejsze błędy przy pacjencie nieprzytomnym",
      items: [
        "Nie podawaj żadnych płynów, wody ani żelu z glukozą do ust nieprzytomnego pacjenta (grozi śmiertelnym zachłyśnięciem!).",
        "Nigdy nie zakładaj, że nieprzytomna osoba pachnąca alkoholem jest „tylko pijana” - alkoholicy bardzo często mają jednocześnie krwiak mózgu, hipoglikemię lub zatrucie!",
      ],
    },
    rpExample: {
      title: "„Nieprzytomny pijany” okazuje się ciężką hipoglikemią",
      dispatch: "Zgłoszenie „Man Down” na ławce przy Vespucci Beach. Świadek uważa, że bezdomny jest pijany.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene - 52yo male unresponsive to verbal, withdraws to pain. Airway patent, RR 16, SpO2 97%, strong radial pulse. Checking fingerstick blood glucose per BLS standing orders - result is 32 mg/dL! Requesting Medic 18 ALS for IV Dextrose.”",
      ],
      narrative: [
        "Zespół EMT nie ufa sugestii świadka o alkoholu - sprawdza bransoletkę medyczną i wykonuje pomiar glukozy (wynik 32 mg/dL!). Nie podaje żelu doustnego nieprzytomnemu pacjentowi, lecz utrzymuje drożność dróg oddechowych do przybycia Paramedic.",
      ],
      rpNote: "Odróżnienie „pijanego” od hipoglikemii/urazu oraz bezwzględny zakaz dawania żelu doustnego nieprzytomnemu to klasyk egzaminów NREMT i świetny detal RP.",
    },
    commonMistakes: [
      "Przypięcie etykietki „pijany” lub „ćpun” bez zbadania glukozy, źrenic i urazu głowy.",
      "Wkładanie żelu glukozowego lub wody do ust osoby bez odruchu połykania.",
      "Zostawienie nieprzytomnego leżącego płasko na plecach z pełnymi ustami wymiocin.",
      "Brak przygotowania AED i BVM obok pacjenta w trakcie transportu.",
    ],
    relatedIds: ["cat10-rko-aed", "cat10-zatrucia", "cat10-udar"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-problemy-oddychanie",
    categoryId: "cat-10",
    code: "10.10",
    title: "Problemy z oddychaniem (Respiratory Distress vs Respiratory Failure)",
    shortTitle: "Problemy z oddychaniem",
    badge: "Oddech • BLS & ALS",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["duszność", "astma", "pochp", "copd", "anafilaksja", "obrzęk płuc", "świst", "spo2", "cpap", "albuterol", "tlen"],
    summary:
      "Rozróżnienie między niewydolnością skompensowaną (Respiratory Distress) a zagrażającym życiu wyczerpaniem oddechowym (Respiratory Failure) - od tlenoterapii i asysty przy inhalatorze (EMT) po CPAP, leki wziewne/dożylne i intubację (Paramedic).",
    photoId: "medical_kit_ems",
    basicInfo: [
      "Problemy z oddychaniem należą do najczęstszych wezwań EMS w USA. Kluczowe jest szybkie odróżnienie trzech etapów: Respiratory Distress (pacjent ciężko pracuje, ale wciąż utrzymuje tlen i świadomość), Respiratory Failure (pacjent się męczy, spada częstość/głębokość oddechu, pojawia się senność i sinica - zaraz przestanie oddychać!) oraz Respiratory Arrest (całkowity bezdech).",
      "Podczas badania słuchaj i obserwuj: świst wydechowy (wheezing → astma/POChP/anafilaksja), świst wdechowy (stridor → obrzęk lub ciało obce w górnych drogach oddechowych!), rzężenia u podstawy płuc (crackles → obrzęk płuc/niewydolność serca), asymetria lub cisza nad jednym płucem (odma opłucnowa!).",
      "Uważaj na pozorną „poprawę”: gdy pacjent z ciężkim atakiem astmy nagle przestaje świstać i staje się cichy (Silent Chest) - to NIE poprawa, lecz brak przepływu powietrza i natychmiastowy alarm!",
    ],
    purpose:
      "Wczesne rozpoznanie pogarszającej się wydolności oddechowej, prawidłowe wsparcie tlenem lub BVM oraz dobranie właściwego zakresu leczenia EMT vs Paramedic.",
    whenToUse: [
      "Duszność, astma, zaostrzenie POChP (COPD), obrzęk płuc, podejrzenie anafilaksji, ciało obce w drogach oddechowych.",
      "Nagły spadek saturacji (SpO₂ <94%), sinica, mówienie pojedynczymi słowami, zaciąganie mięśni oddechowych.",
    ],
    equipment: [
      { name: "Pulsoksymetr + maska NRB / wąsy tlenowe / worek BVM", note: "Podstawa BLS - natychmiastowa ocena i wsparcie" },
      { name: "Stetoskop (osłuchiwanie szczytów i podstaw płuc)", note: "Wheezing, stridor, rzężenia, cisza nad płucem" },
      { name: "System CPAP (nieinwazyjne dodatnie ciśnienie)", note: "Paramedic (i część stanów EMT wg protokołu!)" },
      { name: "Inhalator/nebulizator (albuterol), epinefryna i zestaw Airway ALS", note: "EMT: tylko wg stanu / asysta przy leku własnym; ALS: pełna terapia" },
    ],
    flowchart: {
      title: "Schemat 10.10: Postępowanie w duszności (Distress vs Failure)",
      nodes: [
        { id: "n1", label: "Ułóż pacjenta w pozycji siedzącej (High Fowler / Tripod) - pozwól mu się oprzeć!", type: "start", detail: "Nigdy nie kładź duszącego się pacjenta na płasko bez konieczności!" },
        { id: "n2", label: "Oceń wysiłek, mowę, SpO₂ i osłuchaj płuca (wheezing / stridor / rzężenia)", type: "process", detail: "Sprawdź alergie i historię (astma, POChP, niewydolność serca, zakrzepica)" },
        { id: "n3", label: "Czy pacjent jest senny, siny, mówi ledwo słowami lub ma cichą klatkę (Failure)?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "ALARM! Wspomagaj oddech BVM (10/min) + pilne ALS (Paramedic: CPAP/leki/intubacja)", type: "warning", detail: "Przy stridorze/ciało obcym przygotuj rękoczyn/odsysanie/ALS" },
        { id: "n5", label: "Tlenoterapia celowana (SpO₂ ≥94%; POChP ~88-92%) + wezwij ALS przy umiark./ciężkim stanie", type: "process", detail: "EMT: asysta przy własnym inhalatorze/EpiPen wg protokołu stanowego" },
        { id: "n6", label: "Monitoruj co 5 minut i transportuj z gotowym BVM w zasięgu ręki", type: "end", detail: "W anafilaksji natychmiast podaj epinefrynę IM (EpiPen/ALS)!" },
      ],
    },
    steps: [
      {
        title: "Pozycja i uspokojenie pacjenta",
        desc: "Pozwól pacjentowi pozostać w pozycji, w której najlepiej oddycha (zwykle siedzącej z podparciem rąk - Tripod Position). Panika nasila zużycie tlenu - mów spokojnie, krótkimi zdaniami.",
      },
      {
        title: "Rozpoznanie przyczyny (osłuchiwanie i wywiad)",
        desc: "Świst wydechowy (wheezing) + historia astmy/alergii → skurcz oskrzeli / anafilaksja. Stridor + wysypka/obrzęk warg → grożąca niedrożność krtani (pilna epinefryna IM i ALS!). Rzężenia + obrzęki kostek + leżenie utrudnia oddech → możliwy obrzęk płuc.",
      },
      {
        title: "Wyraźny podział leczenia BLS (EMT) vs ALS (Paramedic)",
        desc: "EMT: pozycja, tlenoterapia (NC lub NRB zależnie od SpO₂), wspomaganie oddechu BVM przy niewydolności, asysta przy przepisanym inhalatorze lub autostrzykawce z epinefryną (oraz w wybranych stanach CPAP/albuterol wg protokołu). Paramedic (ALS): nebulizacja (albuterol/ipratropium), CPAP, siarczan magnezu IV, sterydy IV, nitrogliceryna w obrzęku płuc, a w razie załamania - zaawansowana droga oddechowa.",
      },
      {
        title: "Ciało obce (Choking - wg AHA)",
        desc: "Jeśli dorosły przytomny kaszle efektywnie - zachęcaj do kaszlu. Jeśli nie może mówić, kaszleć ani oddychać - wykonaj uciśnięcia nadbrzusza (Abdominal Thrusts / Heimlich) aż do usunięcia przeszkody lub utraty przytomności (wtedy RKO + sprawdzaj jamę ustną przed oddechem!). U niemowląt <1 r.ż. stosuj 5 uderzeń między łopatki + 5 uciśnięć klatki dwoma palcami.",
      },
    ],
    table: {
      caption: "Różnicowanie głównych dźwięków oddechowych",
      headers: ["Objaw / Dźwięk", "Typowa przyczyna", "Zagrożenie", "Priorytetowa reakcja"],
      rows: [
        ["Stridor (wdech)", "Obrzęk krtani / anafilaksja / ciało obce", "Całkowite zamknięcie dróg", "Epinefryna IM (anafil.), usuwanie ciała obc., pilne ALS"],
        ["Wheezing (wydech)", "Astma, POChP, reakcja alergiczna", "Ciężki skurcz oskrzeli", "O₂, inhalator/albuterol, ALS; uwaga na „Silent Chest”!"],
        ["Crackles (rzężenia)", "Obrzęk płuc / niewydolność serca", "Zalanie pęcherzyków płynem", "Pozycja siedząca, O₂, CPAP / nitrogliceryna (ALS)"],
        ["Cisza po jednej str.", "Odma opłucnowa (lub płyn)", "Zapaść płuca / odma prężna", "O₂, Chest Seal jeśli rana, pilny transport / odbarczenie ALS"],
      ],
    },
    safety: {
      level: "danger",
      title: "Pułapka „Silent Chest” i zmuszania do leżenia",
      items: [
        "Cicha klatka piersiowa (Silent Chest) u pacjenta z ciężką astmą oznacza brak ruchu powietrza i nadchodzące zatrzymanie krążenia - natychmiast sięgnij po BVM i wezwij ALS!",
        "Nigdy nie kładź pacjenta w ciężkiej duszności płasko na desce lub noszach, jeśli może siedzieć - pogorszy to wentylację i wywoła panikę!",
      ],
    },
    rpExample: {
      title: "Anafilaksja ze stridorem po użądleniu osy w Paleto Bay",
      dispatch: "Kobieta 29 lat z narastającą dusznością i obrzękiem warg po użądleniu na szlaku.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene with suspected anaphylaxis - diffuse hives, lip swelling, mild inspiratory stridor. Administering 0.3 mg epinephrine IM into right lateral thigh per standing orders. High-flow oxygen applied. Medic 18 expediting ALS!”",
      ],
      narrative: [
        "Zespół EMT nie traci czasu na czekanie - podaje epinefrynę domięśniowo w boczną część uda (zgodnie z uprawnieniami dla wstrząsu anafilaktycznego), utrzymuje pacjentkę w pozycji siedzącej i ma w gotowości BVM.",
      ],
      rpNote: "Zapamiętaj: **Epi = pierwsza linia w anafilaksji!** (0,3 mg IM dorosły, 0,15 mg dziecko - autostrzykawka lub wg protokołu stanowego).",
    },
    commonMistakes: [
      "Kładzenie ciężko duszącego się pacjenta na płasko na noszach.",
      "Pomylenie zaniku świstów („Silent Chest”) z poprawą stanu pacjenta z astmą.",
      "Zwlekanie z podaniem epinefryny w anafilaksji na rzecz „podania tlenu i obserwacji”.",
      "Zastosowanie uciśnięć nadbrzusza u niemowlęcia poniżej 1 r.ż. (stosujemy 5 uderzeń w plecy + 5 uciśnięć klatki!).",
    ],
    relatedIds: ["cat10-bls", "cat10-wstrzas", "cat10-rola-paramedic"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-krwawienia",
    categoryId: "cat-10",
    code: "10.11",
    title: "Krwawienia i tamowanie krwotoków (Stop the Bleed & Tourniquet)",
    shortTitle: "Krwawienia",
    badge: "Stop the Bleed • XABCDE",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["krwawienie", "krwotok", "staza", "tourniquet", "cat", "wound packing", "gaza hemostatyczna", "stop the bleed", "opaska"],
    summary:
      "Nowoczesne metody tamowania masywnych krwawień zewnętrznych zgodne z programem American College of Surgeons „Stop the Bleed” i American Red Cross: silny ucisk bezpośredni, upakowanie rany (Wound Packing) oraz prawidłowe założenie opaski uciskowej (Tourniquet - „High & Tight” lub 5-8 cm powyżej rany).",
    photoId: "first_aid_bandaging",
    basicInfo: [
      "Masywne niekontrolowane krwawienie jest główną odwracalną przyczyną zgonów w urazach. Człowiek może wykrwawić się z uszkodzonej tętnicy udowej lub ramiennej w ciągu zaledwie 2-5 minut. Dlatego w nowoczesnym protokole XABCDE tamowanie krwi zawsze wyprzedza inne czynności.",
      "Na kończynach (ręce, nogi) przy ciężkim krwotoku tętniczym (pulsujący, jasnoczerwony strumień, przesiąkający opatrunek, amputacja) bez wahania zakładamy komercyjną opaskę uciskową (CAT - Combat Application Tourniquet lub SOFTT-W). Współczesne badania potwierdzają, że prawidłowo założona staza na 1-2 godziny jest bezpieczna i ratuje życie bez niepotrzebnego ryzyka utraty kończyny!",
      "W okolicach przejściowych (pachwina, pacha, szyja, pośladki), gdzie nie da się założyć stazy, stosujemy głębokie upakowanie rany (Wound Packing) gazą hemostatyczną (np. QuikClot Combat Gauze) lub zwykłą sterylną gazą, a następnie minimum 3-5 minut silnego, nieprzerwanego ucisku!",
    ],
    purpose:
      "Natychmiastowe zatrzymanie krwotoków zagrażających życiu za pomocą sprawdzonych technik ucisku, packingu i opaski uciskowej - bez zbędnych opóźnień.",
    whenToUse: [
      "Każde krwawienie tętnicze, szybko przesiąkające opatrunki, duża kałuża krwi, amputacje, rany postrzałowe lub kłute kończyn.",
      "Rany głębokie w pachwinie, pasze lub na szyi (wyłącznie ucisk i packing - NIGDY staza na szyję!).",
    ],
    equipment: [
      { name: "Opaska uciskowa (CAT Tourniquet / SOFTT-W)", note: "Tylko komercyjna, nigdy prowizoryczny kabel ani pasek!" },
      { name: "Gaza hemostatyczna (QuikClot / Celox) lub sterylna gaza w rolce", note: "Do Wound Packing w strefach przejściowych" },
      { name: "Opatrunek uciskowy (Israeli Bandage / Olaes)", note: "Po zatamowaniu mniejszych ran lub po packingu" },
      { name: "Marker permanentny", note: "Obowiązkowo zapisz godzinę założenia stazy (np. „T 14:22”)!" },
    ],
    flowchart: {
      title: "Schemat 10.11: Algorytm „Stop the Bleed” (tamowanie krwotoków)",
      nodes: [
        { id: "n1", label: "Odsłoń ranę (rozetnij ubranie!) i zlokalizuj źródło krwawienia", type: "start", detail: "Rękawice nitrylowe (najlepiej podwójne)" },
        { id: "n2", label: "Czy to masywny krwotok na kończynie (ręka / noga)?", type: "decision", yesTo: "n3", noTo: "n5" },
        { id: "n3", label: "Załóż STAZĘ (CAT) 5-8 cm nad raną (lub „High & Tight” jeśli ubrana/niejasna)", type: "warning", detail: "OMIJĄC stawy! Dokręcaj aż krwawienie całkowicie USTĘPI i zniknie tętno obwodowe" },
        { id: "n4", label: "Zapisz CZAS założenia stazy! Jeśli wciąż krwawi → 2. staza tuż nad pierwszą!", type: "process", detail: "NIE ZDEJMUJ i NIE POLUŹNIAJ stazy w terenie!" },
        { id: "n5", label: "Rana w pachwinie/pasze/szyi: silny ucisk + Wound Packing (gaza hemostatyczna)", type: "process", detail: "Utrzymuj ciągły ucisk min. 3 min (hemostat.) lub 10 min (zwykła gaza)" },
        { id: "n6", label: "Okryj pacjenta kocem (hipotermia!) i natychmiast transportuj do Trauma Center", type: "end", detail: "ALS (Paramedic) może rozważyć płyny/TXA wg protokołu" },
      ],
    },
    steps: [
      {
        title: "Bezpośredni ucisk i opatrunek uciskowy",
        desc: "Na umiarkowane krwawienie wywieraj silny, pionowy ucisk bezpośrednio na źródło krwi przez jałowy gazik. Jeśli pierwsza warstwa przesiąknie - nie zdejmuj jej, dołóż kolejną i zawiń ciasnym opatrunkiem izraelskim (Israeli Bandage).",
      },
      {
        title: "Prawidłowe założenie stazy (CAT Tourniquet)",
        desc: "Załóż opaskę bezpośrednio na skórę 5-8 cm (2-3 cale) powyżej rany (lub maksymalnie wysoko na udzie/ramieniu - „High & Tight” - gdy nie widzisz dokładnie źródła lub sytuacja jest nagła). Zaciągnij rzep maksymalnie ciasno przed kręceniem! Kręć pokrętłem (windlass), aż krwawienie CAŁKOWICIE ustanie (będzie boleć - ostrzeż pacjenta!). Zabezpiecz pokrętło, zaklej taśmą „TIME” i zapisz dokładną godzinę.",
      },
      {
        title: "Wound Packing (upakowanie rany przejściowej)",
        desc: "W pachwinie, pasze lub przy głębokiej ranie kłutej nie zatrzymasz krwi samym położeniem gazika na wierzchu. Wciskaj gazę palcem prosto do dna rany aż do źródła krwawienia, wypełnij ją ciasno i mocno przyciskaj obiema dłońmi przez minimum 3-5 minut (nie podglądaj czy przestało!).",
      },
      {
        title: "Zasada: NIE rozluźniaj stazy w terenie!",
        desc: "Staza założona w warunkach przedszpitalnych pozostaje zaciśnięta aż do przekazania pacjenta w szpitalu (wyjątek: planowana konwersja wyłącznie przez wyszkolony personel medyczny przy bardzo długim transporcie wg specjalnych protokołów). Gdy krew nadal cieknie mimo jednej stazy - załóż DRUGĄ tuż powyżej pierwszej!",
      },
    ],
    table: {
      caption: "Dobór metody tamowania krwawienia",
      headers: ["Lokalizacja / Typ", "Najlepsza metoda", "Najważniejsza zasada", "Czego NIE robić"],
      rows: [
        ["Kończyna - tętniczy / amputacja", "Staza CAT (Tourniquet)", "Dokręcaj aż krwi ZERO; zapisz czas", "Nie zakładaj na staw, nie luzuj co 15 min!"],
        ["Pachwina / pacha / pośladek", "Wound Packing + ucisk", "Wciskaj gazę w głąb rany, ucisk 3-5 min", "Nie kładź gazy tylko powierzchownie"],
        ["Szyja", "Ucisk miejscowy / packing ostrożny", "Oszczędź drogi oddechowe, nie krępuj całej szyi", "ZAKAZ zakładania stazy wokół szyi!"],
        ["Umiarkowana rana powierzchowna", "Ucisk + opatrunek izraelski", "Dokładaj warstwy bez zrywania zakrzepu", "Nie zdejmuj przesiąkniętej pierwszej warstwy"],
      ],
    },
    safety: {
      level: "danger",
      title: "Kiedy staza nie działa? Najczęstszy błąd!",
      items: [
        "W ponad połowie przypadków nieskuteczna staza jest po prostu za słabo dociągnięta przed kręceniem pokrętłem! Musi boleć i zatrzymać krew w 100%.",
        "Nie zakładaj stazy na łokieć ani kolano - dwie kości przedramienia/podudzia lub staw blokują ucisk tętnicy.",
        "Nie podawaj aspiryny pacjentowi z aktywnym krwawieniem!",
      ],
    },
    rpExample: {
      title: "Założenie podwójnej stazy po ciężkim urazie nogi w tartaku",
      dispatch: "Mężczyzna z głębokim rozcięciem prawego uda piłą łańcuchową w Paleto Forest. Duża kałuża krwi.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene - massive arterial hemorrhage right thigh. First CAT applied high and tight at 16:04; slight oozing persisted so second CAT placed immediately proximal. Bleeding now 100% controlled. Trauma Alert requested, Medic 18 expediting.”",
      ],
      narrative: [
        "Ratownik rozcina spodnie, zakłada stazę wysoko na udzie i dokręca aż do zatrzymania krwi (zapisując godzinę markerem na białej taśmie i czole pacjenta). Gdy krew jeszcze lekko sączy, dodaje drugą stazę tuż nad pierwszą - bez zdejmowania pierwszej.",
      ],
      rpNote: "Zapamiętaj 3 złote zasady RP `Stop the Bleed`: **nie luzuj stazy**, **zapisz godzinę**, **jak wciąż krwawi - druga staza wyżej**.",
    },
    commonMistakes: [
      "Okresowe „poluźnianie stazy co 15 minut żeby krew dopłynęła” (przestarzały, śmiertelnie groźny mit!).",
      "Założenie stazy na wierzchu grubych spodni z kluczami lub portfelem w kieszeni.",
      "Zakładanie opaski uciskowej bezpośrednio na staw kolanowy lub łokciowy.",
      "Zapomnienie o zapisaniu dokładnej godziny założenia stazy.",
    ],
    relatedIds: ["cat10-abcde-xabcde", "cat10-wstrzas", "cat10-urazy"],
    sourceIds: ["redcross", "nhtsa_ems", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-urazy",
    categoryId: "cat-10",
    code: "10.12",
    title: "Postępowanie w urazach (Trauma: Blunt, Penetrating & Chest Injuries)",
    shortTitle: "Urazy (Trauma)",
    badge: "Trauma • XABCDE / PHTLS",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["uraz", "trauma", "złamanie", "odma", "chest seal", "miednica", "pelvic binder", "impaled object", "wytrzewienie"],
    summary:
      "Kompleksowe zasady zaopatrywania urazów tępych i przenikających: rany ssące klatki piersiowej (Vented Chest Seal), urazy miednicy (Pelvic Binder), ciała obce wbite w ciało (NIE wyjmować!), wytrzewienie oraz złamania kończyn - z jasnym oddzieleniem działań EMT (BLS) i Paramedic (ALS).",
    photoId: "first_aid_bandaging",
    basicInfo: [
      "W medycynie urazowej (Trauma) obowiązuje koncepcja „Golden Period” (złotego okresu) i zasady „10-Minute Scene Time”: ciężko ranny pacjent potrzebuje stołu operacyjnego w Trauma Center, a nie długich zabiegów na asfalcie! Dlatego wszystkie niekrytyczne procedury wykonuje się w ambulansie w drodze.",
      "Do najczęstszych urazów wymagających specjalnego podejścia należą: rany otwarte/ssące klatki piersiowej (stosujemy opatrunek okluzyjny z wentylem - Vented Chest Seal), złamania miednicy (wysokie ryzyko śmiertelnego krwotoku wewnętrznego - zakładamy pas miedniczny / Pelvic Binder i NIE „kołyszemy” miednicą!), wytrzewienie (wilgotny, luźny opatrunek, nie wpychamy jelit z powrotem!) oraz ciała obce wbite w ciało (stabilizujemy bez wyciągania!).",
      "Różnica BLS vs ALS w urazach jest wyjątkowo wyraźna: EMT tamuje krwotoki, zakłada Chest Seal, pas miedniczny, szyny i chroni przed hipotermią. Paramedic (ALS) dodatkowo wykonuje odbarczenie igłowe odmy prężnej, podaje płyny IV/IO, leki przeciwbólowe oraz w wybranych protokołach kwas traneksamowy (TXA).",
    ],
    purpose:
      "Szybka stabilizacja ciężkich urazów mechanicznych bez pogarszania obrażeń i skrócenie czasu dotarcia do centrum urazowego (Trauma Center).",
    whenToUse: [
      "Upadki z wysokości, wypadki komunikacyjne, postrzały, rany kłute, przygniecenia i urazy sportowe.",
      "Każde podejrzenie złamania miednicy, odmy opłucnowej, uszkodzenia narządów wewnętrznych lub otwartego złamania.",
    ],
    equipment: [
      { name: "Opatrunek okluzyjny wentylowy (Vented Chest Seal - para!)", note: "Zawsze szukaj dziury wlotowej I wylotowej (plecy/pachy!)" },
      { name: "Pas miedniczny (Pelvic Binder / SAM Pelvic Sling)", note: "Zakładany na wysokości krętarzy większych, nie na pasie!" },
      { name: "Szyny unieruchamiające (SAM Splint, Traction Splint dla kości udowej)", note: "Sprawdź PMS (tętno, ruch, czucie) przed i po szynie!" },
      { name: "Koc termiczny (Hypothermia Prevention)", note: "Obowiązkowy u każdego ciężko rannego!" },
    ],
    flowchart: {
      title: "Schemat 10.12: Zaopatrzenie pacjenta urazowego (Golden Period)",
      nodes: [
        { id: "n1", label: "Scene Safe, BSI → badanie XABCDE (tamuj krwotok natychmiast!)", type: "start", detail: "Odsłoń rany - sprawdź też plecy i pachy (dziura wylotowa!)" },
        { id: "n2", label: "Czy jest otwarta rana klatki piersiowej?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Załóż Vented Chest Seal (BLS) - obserwuj objawy odmy prężnej!", type: "warning", detail: "Jeśli narasta duszność i wstrząs → odbarczenie igłowe wykonuje WYŁĄCZNIE ALS!" },
        { id: "n4", label: "Sprawdź: ciało obce (stabilizuj!), miednica (Pelvic Binder!), złamania (PMS!)", type: "process", detail: "Nie wpychaj wytrzewionych jelit i nie wyjmuj noża/pręta!" },
        { id: "n5", label: "Czy to krytyczny uraz (Major Trauma)?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "LOAD & GO (cel: <10 min na scenie!) + Trauma Alert do szpitala", type: "warning", detail: "IV/IO, płyny, leki p/bólowe ALS wykonuj w trakcie jazdy" },
        { id: "n7", label: "Unieruchom złamania, okryj kocem i transportuj spokojnie", type: "end", detail: "Kontroluj PMS i parametry co 5-15 min" },
      ],
    },
    steps: [
      {
        title: "Rana ssąca klatki piersiowej (Sucking Chest Wound)",
        desc: "Natychmiast zakryj otwór ręką w rękawicy, oczyść skórę z krwi i naklej opatrunek okluzyjny z wentylem (Vented Chest Seal). Pamiętaj: przy ranach postrzałowych i kłutych ZAWSZE sprawdź drugą stronę ciała (plecy, pachy), by nie przeoczyć rany wylotowej!",
      },
      {
        title: "Ciała obce wbite (Impaled Objects) i wytrzewienie",
        desc: "Noża, szkła ani metalowego pręta NIGDY nie wyjmuj w terenie (działa jak korek tamujący krwawienie - wyjątek: całkowite zablokowanie dróg oddechowych w policzku). Obłóż go grubymi gazikami i ustabilizuj. Przy wytrzewieniu (jelita na zewnątrz) nie wpychaj ich z powrotem - przykryj jałowym opatrunkiem zwilżonym solą fizjologiczną i osłoń folią przed wyschnięciem.",
      },
      {
        title: "Złamania kończyn i sprawdzanie PMS",
        desc: "Przed i po założeniu każdej szyny sprawdź PMS: Pulse (tętno obwodowe), Motor (ruch palców), Sensory (czucie). Jeśli kończyna jest zniekształcona i nie ma tętna - zgodnie z protokołem można podjąć jedną delikatną próbę wyprostowania w osi (lub wezwać ALS/szybki transport).",
      },
      {
        title: "Ochrona przed odmą prężną (podział BLS/ALS)",
        desc: "Jeśli po zaklejeniu rany klatki pacjent gwałtownie gorzej oddycha, rośnie tętno i spada ciśnienie (podejrzenie odmy prężnej), EMT może chwilowo odkleić brzeg opatrunku („burp the seal”), by wypuścić powietrze. Wkłucie igły odbarczającej w klatkę piersiową (Needle Decompression) wykonuje WYŁĄCZNIE Paramedic (ALS)!",
      },
    ],
    table: {
      caption: "Specjalistyczne zasady postępowania w typowych urazach",
      headers: ["Typ urazu", "Prawidłowe działanie", "Czego kategorycznie NIE robić"],
      rows: [
        ["Rana otwarta klatki", "Vented Chest Seal + sprawdź plecy", "Nie zaklejaj bez obserwacji narastania odmy prężnej"],
        ["Wbity nóż / pręt", "Stabilizacja na miejscu opatrunkiem", "NIE wyciągać w terenie!"],
        ["Wytrzewienie brzucha", "Luźny wilgotny opatrunek (NaCl) + folia", "NIE wpychać narządów z powrotem do brzucha!"],
        ["Podejrzenie złam. miednicy", "Pas miedniczny (Pelvic Binder) na krętarze", "NIE naciskać / nie kołysać miednicą (rozwala skrzepy!)"],
        ["Amputacja częściowa/całkowita", "Staza + kikut owinięty; część w wilgotnej gazie w worku na lodzie", "NIE kłaść amputowanego palca bezpośrednio na lód!"],
      ],
    },
    safety: {
      level: "warning",
      title: "10-Minute Scene Time & Hipotermia",
      items: [
        "W ciężkich urazach wewnętrznych każda dodatkowa minuta spędzona na „ładnym bandażowaniu” na asfalcie obniża szanse przeżycia na stole operacyjnym.",
        "Nie kołysz i nie sprawdzaj stabilności miednicy rękami („springing the pelvis” to przestarzały, szkodliwy manewr!).",
      ],
    },
    rpExample: {
      title: "Rana kłuta klatki piersiowej i zasada sprawdzenia pleców",
      dispatch: "Mężczyzna dźgnięty nożem w lewą stronę klatki przed barem. Policja zabezpieczyła scenę.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene, single penetrating wound left anterior chest. Vented chest seal applied, back and axillae cleared - no exit wound. SpO2 93%, applying O2. Calling Trauma Alert, keeping scene time under 10 minutes.”",
      ],
      narrative: [
        "Zespół EMT zakłada wentylowy Chest Seal na ranę z przodu i od razu sprawdza pachy oraz plecy, upewniając się, że nie ma drugiej ukrytej rany.",
        "Nie traci czasu - po przybyciu Medic 18 pacjent od razu trafia do karetki (Load & Go), gdzie Paramedic w drodze zakłada IV i monitoruje oddech pod kątem odmy prężnej.",
      ],
      rpNote: "Zapytanie w narracji RP o sprawdzenie pach/pleców oraz kontrola `PMS` przy szynie to doskonały znak jakości dla każdego ratownika SAFD.",
    },
    commonMistakes: [
      "Wyciągnięcie wbitego noża z brzucha lub klatki piersiowej na miejscu zdarzenia.",
      "Wpychanie jelit z powrotem przy wytrzewieniu.",
      "Przeoczenie rany wylotowej na plecach lub pod pachą przy postrzale.",
      "Kładzenie amputowanej kończyny bezpośrednio w goły lód (odmrożenie tkanek!).",
    ],
    relatedIds: ["cat10-abcde-xabcde", "cat10-krwawienia", "cat10-urazy-kregoslupa"],
    sourceIds: ["nhtsa_ems", "redcross", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-oparzenia",
    categoryId: "cat-10",
    code: "10.13",
    title: "Oparzenia (Thermal, Chemical & Electrical Burns)",
    shortTitle: "Oparzenia",
    badge: "Burns • AHA / ABA Criteria",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["oparzenia", "burns", "termiczne", "chemiczne", "elektryczne", "reguła dziewiątek", "drogi oddechowe", "hipotermia", "koc"],
    summary:
      "Postępowanie w oparzeniach termicznych, chemicznych i elektrycznych: zatrzymanie procesu parzenia (Stop the Burning Process), chłodzenie chłodną (nie lodowatą!) wodą przy małych oparzeniach, bezwzględna ochrona przed hipotermią przy dużych powierzchniach oraz rozpoznanie oparzenia dróg oddechowych.",
    photoId: "first_aid_bandaging",
    basicInfo: [
      "Pierwszym priorytetem w oparzeniach jest zatrzymanie procesu parzenia i zdjęcie nieprzyklejonej odzieży oraz biżuterii (pierścionki, zegarki - obrzęk szybko uniemożliwi ich zdjęcie!). Jeśli ubranie stopiło się i wtopiło w skórę, NIE zrywaj go - obetnij dookoła.",
      "Małe oparzenia (do ok. 10% powierzchni ciała - TBSA) można krótko chłodzić chłodną (nie lodowatą!) wodą przez 10-20 minut. Natomiast duże oparzenia (>10-15% TBSA) NIGDY nie powinny być długo zalewane zimną wodą ani obkładane lodem, ponieważ utrata bariery skórnej błyskawicznie wywołuje śmiertelną hipotermię!",
      "Szczególnym alarmem dla EMT i Paramedic jest oparzenie dróg oddechowych (sadza wokół ust/nosa, opalone brwi i włosy w nosie, chrypka, stridor, kaszel z sadzą po pożarze w zamkniętym pomieszczeniu) - obrzęk może całkowicie zamknąć krtań w ciągu kilkunastu minut! Wymaga to natychmiastowego wezwania ALS (Paramedic) do wczesnego zabezpieczenia dróg oddechowych.",
    ],
    purpose:
      "Ograniczenie głębokości uszkodzenia tkanek, zapobieganie zakażeniom i hipotermii oraz wczesne wykrycie oparzenia dróg oddechowych wymagającego interwencji ALS.",
    whenToUse: [
      "Oparzenia termiczne (płomień, gorąca para, wrzątek), chemiczne (kwasy, zasady) oraz elektryczne (porażenie prądem).",
      "Każdy poszkodowany ewakuowany z pożaru budynku lub samochodu.",
    ],
    equipment: [
      { name: "Suche, jałowe opatrunki nieprzywierające (Dry Sterile Burn Sheets)", note: "Standard dla rozległych oparzeń!" },
      { name: "Woda pitna / sól fizjologiczna (do małych oparzeń i płukania oczu/chemii)", note: "ZAKAZ lodu, masła, kremów i pasty do zębów!" },
      { name: "Koc termiczny (ochrona przed wychłodzeniem) + tlenoterapia (NRB 15 L/min!)", note: "Podejrzewaj zatrucie CO/cyjanowodorem po pożarze!" },
      { name: "Zestaw ALS (Paramedic): IV/IO, płyny wg protokołu, leki przeciwbólowe, rurki ET", note: "Tylko personel Paramedic!" },
    ],
    flowchart: {
      title: "Schemat 10.13: Postępowanie w oparzeniach (Stop → Cool/Dry → Airway)",
      nodes: [
        { id: "n1", label: "Scene Safe & BSI - zatrzymaj proces parzenia (zdejmij biżuterię/zegarek)", type: "start", detail: "Przy prądzie: odłącz źródło! Przy suchych chemikaliach: NAJPIERW strzep proszek!" },
        { id: "n2", label: "Czy są cechy oparzenia dróg oddechowych (sadza, chrypka, stridor, pożar zamknięty)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "ALARM AIRWAY! Wysoki przepływ O₂ (NRB 15 L/min) + PILNE ALS (Paramedic)!", type: "warning", detail: "Obrzęk krtani narasta błyskawicznie - wczesny transport do Burn Center!" },
        { id: "n4", label: "Czy oparzenie jest małe (<10% TBSA) czy rozległe (>10-15% TBSA)?", type: "decision", yesTo: "n5", noTo: "n6" },
        { id: "n5", label: "Małe: krótko schłodź chłodną (nie lodowatą!) wodą + jałowy opatrunek", type: "process", detail: "Przy chemii ciekłej płucz obficie minimum 15-20 min" },
        { id: "n6", label: "Rozległe: SUCHE jałowe prześcieradło (Burn Sheet) + KOC przeciw hipotermii!", type: "warning", detail: "NIE polewaj zimną wodą, NIE przekłuwaj pęcherzy, NIE smaruj maściami" },
        { id: "n7", label: "Oszacuj % TBSA (Rule of Nines) i transportuj (rozważ Burn Center)", type: "end", detail: "ALS: płynoterapia wg lokalnego protokołu + leczenie bólu" },
      ],
    },
    steps: [
      {
        title: "Stopienie ubrania i biżuteria",
        desc: "Zgaś ogień i zdejmij niesklejoną odzież oraz wszystkie pierścionki, bransoletki i zegarki zanim rozwinie się obrzęk. Wtopionych tkanin nie odrywaj od skóry!",
      },
      {
        title: "Różnica: oparzenie małe vs duże vs chemiczne vs elektryczne",
        desc: "Termiczne małe: chłodna (nie lodowata!) woda do ok. 10-15 min, potem jałowy opatrunek. Termiczne rozległe: WYŁĄCZNIE suche jałowe opatrunki (Dry Sterile Dressing/Burn Sheet) i koc! Chemiczne suche (proszek/wapno): najpierw zmieć suchą szczotką, potem obficie spłukuj wodą przez 15-20 min. Elektryczne: najpierw wyłącz zasilanie; zawsze pamiętaj o ukrytych obrażeniach wewnętrznych i zaburzeniach rytmu serca (EKG/ALS!).",
      },
      {
        title: "Ocena powierzchni - Reguła Dziewiątek (Rule of Nines - dorosły)",
        desc: "Głowa = 9%, każda ręka = 9%, przód tułowia = 18%, tył tułowia = 18%, każda noga = 18%, krocze = 1%. Mała wskazówka (Palmar Method): dłoń pacjenta z palcami to ok. 1% TBSA!",
      },
      {
        title: "Ochrona pęcherzy i dróg oddechowych",
        desc: "Nigdy nie przebijaj pęcherzy (ryzyko ciężkiego zakażenia!) ani nie nakładaj kremów, olejów, masła czy lodu. U każdej ofiary pożaru wnętrza podejrzewaj zatrucie CO - podaj 100% O₂ przez maskę NRB i wezwij ALS!",
      },
    ],
    safety: {
      level: "danger",
      title: "Pułapki oparzeń elektrycznych i chemicznych",
      items: [
        "W oparzeniach elektrycznych na skórze widać często tylko dwie małe plamki (wejście/wyjście prądu), podczas gdy mięśnie i serce wewnątrz są ciężko uszkodzone - zawsze monitoruj rytm (ALS) i wezwij karetkę!",
        "Suchych substancji chemicznych (np. sproszkowany ług lub wapno) nie polewaj wodą przed dokładnym zmiotkiem na sucho - woda aktywuje reakcję egzotermiczną!",
        "Hipotermia przy rozległym oparzeniu potrafi zabić szybciej niż sama rana - utrzymuj ciepłą temperaturę wewnątrz ambulansu!",
      ],
    },
    rpExample: {
      title: "Ofiara pożaru kuchni z sadzą przy ustach i oparzonym przedramieniem",
      dispatch: "Engine 18 ewakuował lokatora z zadymionego mieszkania na Davis. Oparzenie obu przedramion i twarzy.",
      radio: [
        "Engine 18 EMT: „Engine 18 with burn victim - partial-thickness burns both forearms (~8% TBSA), singed nasal hairs and hoarse voice! Applying dry sterile burn dressings, 15 L/min NRB for suspected smoke inhalation/CO. Requesting ALS Medic 18 and Burn Center notification.”",
      ],
      narrative: [
        "Strażak zdejmuje zegarek pacjenta, nie przebija pęcherzy i nie smaruje skóry żadnymi maściami. Ponieważ pacjent ma chrypkę i sadzę w nozdrzach, EMT uznaje to za wysokie ryzyko obrzęku dróg oddechowych i natychmiast zamawia ALS.",
      ],
      rpNote: "Wychwycenie `singed nasal hairs / hoarse voice` i zastosowanie `NRB 15 L/min` + `dry sterile dressings` świetnie pokazuje realia ratownictwa pożarowego.",
    },
    commonMistakes: [
      "Okładanie oparzenia lodem lub zlewanie rozlegle oparzonego ciała lodowatą wodą (hipotermia i odmrożenie!).",
      "Zrywanie stopionego ubrania przyklejonego do skóry lub przebijanie pęcherzy.",
      "Smarowanie oparzeń masłem, olejem, pastą do zębów lub gęstym kremem.",
      "Brak sprawdzenia ust/nosa pod kątem oparzenia dróg oddechowych po pożarze.",
    ],
    relatedIds: ["cat10-wstrzas", "cat10-problemy-oddychanie", "cat10-rola-paramedic"],
    sourceIds: ["redcross", "nhtsa_ems", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-zatrucia",
    categoryId: "cat-10",
    code: "10.14",
    title: "Zatrucia i przedawkowania (Poisoning, CO & Opioid Overdose)",
    shortTitle: "Zatrucia i Overdose",
    badge: "Toksykologia • Nalokson / CO",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["zatrucie", "overdose", "przedawkowanie", "nalokson", "narcan", "opioidy", "fentanyl", "co", "tlenek węgla", "poison control"],
    summary:
      "Postępowanie przy zatruciach wziewnych (tlenek węgla - CO), pokarmowych, kontaktowych oraz przedawkowaniu opioidów. Jasny opis roli wentylacji BVM oraz podania naloksonu (Narcan IN - w uprawnieniach EMT w większości stanów USA pod nadzorem Medical Director!), a także zasad bezpieczeństwa przy nieznanych substancjach.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "Zatrucia dzielą się na cztery główne drogi: wziewne (np. tlenek węgla CO, chlor), pokarmowe (leki, chemia domowa), skórne/kontaktowe (pestycydy, kwasy) oraz dożylne/iniekcyjne (np. przedawkowanie opioidów - heroina, fentanyl).",
      "W USA klasyczną triadą przedawkowania opioidów jest: 1) nieprzytomność / brak reakcji, 2) bardzo wolny lub brak oddechu (depresja oddechowa), 3) szpilkowate zwężenie źrenic (Pinpoint Pupils). Najważniejszym działaniem ratującym życie jest natychmiastowa wentylacja BVM z tlenem - dopiero potem podajemy nalokson (Narcan) donosowo (IN, np. 4 mg spray wg standardowego zestawu)!",
      "Uwaga na różnicę uprawnień: zgodnie z modelem NHTSA oraz lokalnymi protokołami stanowymi w USA Firefighter/EMT może podawać nalokson donosowy (IN) lub autostrzykawkę jako część zatwierdzonego protokołu. Wszelkie leki dożylne, sedacja po agresywnym wybudzeniu oraz zaawansowane antidota (np. hydroksykobalamina na cyjanek po pożarze) należą wyłącznie do zakresu Paramedic (ALS)!",
    ],
    purpose:
      "Bezpieczne zabezpieczenie ratownika przed skażeniem, szybkie podtrzymanie oddychania i prawidłowe zastosowanie naloksonu oraz Poison Control Center.",
    whenToUse: [
      "Podejrzenie przedawkowania leków, opioidów (fentanyl/heroina), alkoholu lub środków pobudzających.",
      "Zatrucie tlenkiem węgla (kilka osób z bólem głowy/mdłościami w jednym lokalu lub po pożarze).",
      "Połknięcie chemikaliów lub kontakt ze szkodliwymi substancjami na skórze/w oczach.",
    ],
    equipment: [
      { name: "Zestaw BVM + tlen 15 L/min (NRB) + ssak", note: "Tlen i wentylacja są ważniejsze od samego czekania na Narcan!" },
      { name: "Nalokson donosowy (Narcan 4 mg IN spray)", note: "EMT: wg protokołu stanowego i Medical Director" },
      { name: "Czujnik CO na torbie medycznej / detektor 4-gazowy", note: "Ochrona ratowników w zamkniętych pomieszczeniach" },
      { name: "Numer Poison Control (w USA: 1-800-222-1222)", note: "Konsultacja lub przez Medical Control / Base Hospital" },
    ],
    flowchart: {
      title: "Schemat 10.14: Reakcja na przedawkowanie opioidów i inne zatrucia",
      nodes: [
        { id: "n1", label: "Scene Safe & BSI - sprawdź zapachy, alarm CO, igły i proszki!", type: "start", detail: "Kilka osób z mdłościami = podejrzewaj CO lub HazMat, wyjdź na powietrze!" },
        { id: "n2", label: "Czy pacjent jest nieprzytomny bez tętna (NZK)?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "NATYCHMIAST RKO + AED (art. 10.7) - potem rozważ nalokson", type: "warning", detail: "Sama dawka Narcanu nie zastąpi ucisków w zatrzymaniu krążenia!" },
        { id: "n4", label: "Oddech wolny (<10/min) lub brak? → NATYCHMIAST BVM (1 oddech / 6 s)!", type: "process", detail: "Przygotuj ssak - po wybudzeniu pacjenci często wymiotują!" },
        { id: "n5", label: "Czy objawy wskazują na opioidy (wąskie źrenice, brak reakcji, akcesoria)?", type: "decision", yesTo: "n6", noTo: "n7" },
        { id: "n6", label: "Podaj nalokson IN (EMT wg stanu / Paramedic) i kontynuuj BVM!", type: "warning", detail: "Dawka do uzyskania prawidłowego oddechu (niekoniecznie pełnego szału!)" },
        { id: "n7", label: "Zabezpiecz opakowania/buteleczki, skonsultuj Poison Control/ALS i transportuj", type: "end", detail: "Monitoruj przez cały transport - opioidy działają dłużej niż Narcan!" },
      ],
    },
    steps: [
      {
        title: "Bezpieczeństwo i podejrzenie zatrucia CO / HazMat",
        desc: "Zawsze rozglądaj się za zużytymi igłami i nieznanymi proszkami (fentanyl: zwykłe rękawice nitrylowe wystarczają przy typowym kontakcie ze skórą, ale unikaj wzbijania pyłu i myj ręce wodą z mydłem!). Jeśli w pomieszczeniu kilka osób zgłasza ból głowy, zawroty i mdłości - natychmiast wyprowadź wszystkich na świeże powietrze i wezwij Engine z detektorem CO.",
      },
      {
        title: "Przedawkowanie opioidów: najpierw BVM, potem Narcan",
        desc: "Ułóż pacjenta, odessij jamę ustną jeśli trzeba i natychmiast rozpocznij wentylację workiem BVM z tlenem. Następnie podaj nalokson donosowo (1 dawka do nozdrza wg protokołu stanowego). Celem jest przywrócenie własnego, bezpiecznego oddechu - pamiętaj, że pacjent nagle pozbawiony opioidów może być zdezorientowany, agresywny i wymiotować!",
      },
      {
        title: "Zatrucie pokarmowe i kontaktowe",
        desc: "NIE wywołuj wymiotów (zwłaszcza przy kwasach, zasadach, benzynie i środkach żrących!). Zabierz (bezpiecznie!) opakowania po lekach lub butelki do pokazania w szpitalu. Skórę i oczy skażone chemikaliami spłukuj obficie wodą.",
      },
      {
        title: "Ryzyko nawrotu („Re-narcotization”)",
        desc: "Czas działania naloksonu (ok. 30-60 min) jest często krótszy niż czas działania silnych opioidów (np. fentanyl, metadon). Pacjent, który się obudził i „czuje się świetnie”, może za 30 minut ponownie przestać oddychać - zawsze zachęcaj do transportu do szpitala i ostrzegaj zgodnie z protokołem odmowy.",
      },
    ],
    safety: {
      level: "danger",
      title: "Zasady bezpieczeństwa przy wybudzeniu i zatruciu CO",
      items: [
        "W przypadku zatrucia tlenkiem węgla (CO) zwykły pulsoksymetr daje FAŁSZYWIE dobry wynik (98-100%) - zawsze stosuj 100% tlen przez maskę NRB (15 L/min)!",
        "Po podaniu naloksonu stań nieco z boku i miej ssak pod ręką - gwałtowne wybudzenie często kończy się wymiotami lub atakiem paniki/agresji (miej policję w pobliżu jeśli trzeba).",
        "Nie wkładaj palca ani sprzętu do gardła i NIE wywołuj wymiotów przy połknięciu substancji żrących.",
      ],
    },
    rpExample: {
      title: "Reakcja na przedawkowanie opioidów w zaułku przy Sandy Shores",
      dispatch: "Mężczyzna 26 lat leży na ziemi, nie oddycha prawidłowo (4 oddechy/min), szpilkowate źrenice.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene with suspected opioid overdose - RR 4, pinpoint pupils, strong pulse. Supporting ventilations via BVM and administering 4 mg intranasal naloxone per state EMT protocol. Medic 18 en route.”",
      ],
      narrative: [
        "Ratownicy najpierw włączają tlen i podają 2-3 spokojne oddechy BVM, zanim wpuszczą spray naloksonu do nozdrza. Trzymają ssak obok głowy i zostawiają pacjentowi bezpieczną przestrzeń, by nie doszło do szarpaniny przy wybudzeniu.",
      ],
      rpNote: "Zapamiętaj realia USA: **EMT często może podać Narcan IN (spray) w ramach protokołu stanowego**, ale najważniejszym krokiem ratującym mózg jest **natychmiastowy BVM**!",
    },
    commonMistakes: [
      "Wstrzyknięcie Narcanu i czekanie z założonymi rękami bez wentylacji workiem BVM.",
      "Wywoływanie wymiotów po wypiciu wybielacza lub benzyny.",
      "Poleganie na wyniku SpO₂ 100% przy pacjencie z podejrzeniem zatrucia tlenkiem węgla.",
      "Pomijanie faktu, że pacjent może ponownie przestać oddychać po wygaśnięciu działania Narcanu.",
    ],
    relatedIds: ["cat10-utrata-przytomnosci", "cat10-bls", "cat10-rola-firefighter-emt"],
    sourceIds: ["nhtsa_ems", "redcross", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-wstrzas",
    categoryId: "cat-10",
    code: "10.15",
    title: "Wstrząs (Shock / Hypoperfusion - Recognition & Management)",
    shortTitle: "Wstrząs (Shock)",
    badge: "Hipoperfuzja • BLS & ALS",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["wstrząs", "shock", "hipowolemia", "anafilaktyczny", "kardiogenny", "septyczny", "neurogenny", "skóra", "hipotermia"],
    summary:
      "Wczesne rozpoznawanie i leczenie wstrząsu (niewystarczającego przepływu krwi przez tkanki - hypoperfusion): nie czekaj na spadek ciśnienia (hipotensję)! Wstrząs wyrównany zdradzają szybkie tętno, blada/chłodna/spocona skóra i niepokój.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "Wstrząs (Shock) to NIE „szok psychiczny po wypadku”, lecz stan bezpośredniego zagrożenia życia, w którym układ krążenia nie dostarcza wystarczającej ilości tlenu do narządów. Wyróżniamy główne typy: hipowolemiczny (utrata krwi lub płynów), kardiogenny (niewydolność serca), dystrybucyjny (anafilaktyczny, septyczny, neurogenny) i obturacyjny (odma prężna, tamponada, zatorowość).",
      "Najczęstszym błędem początkujących ratowników jest czekanie na niskie ciśnienie krwi (BP <90 skurczowe). Niskie ciśnienie to już wstrząs NIEWYRÓWNYWANY (decompensated) - organizm jest na granicy zatrzymania krążenia! Wczesny wstrząs wyrównany (compensated) poznasz po: niepokoju/splątaniu, przyspieszonym tętnie (tachykardii), przyspieszonym oddechu oraz chłodnej, bladej i spoconej skórze (pale, cool, clammy).",
      "Leczenie wstrząsu przez Firefighter/EMT (BLS) opiera się na usunięciu przyczyny (np. zatrzymanie krwotoku / epinefryna IM w anafilaksji!), tlenoterapii, ułożeniu płasko na plecach (bez niepotrzebnego unoszenia nóg wg nowych wytycznych przy urazie!), ochronie przed wychłodzeniem (koc!) oraz szybkim transporcie. Płynoterapia IV/IO i leki naczynioskurczowe należą wyłącznie do zakresu Paramedic (ALS)!",
    ],
    purpose:
      "Wykrycie wstrząsu zanim spadnie ciśnienie krwi oraz natychmiastowe rozpoczęcie leczenia podtrzymującego i szybkiego transportu.",
    whenToUse: [
      "Każdy ciężki uraz, krwawienie, podejrzenie krwotoku wewnętrznego, rozległe oparzenia, anafilaksja, zawał lub ciężka infekcja (sepsa).",
      "Pacjent z zimną, bladą, spoconą skórą i szybkim tętnem (HR >100-120/min) lub zaburzeniami świadomości.",
    ],
    equipment: [
      { name: "Zestaw Stop the Bleed (staza CAT / packing)", note: "Usunięcie przyczyny hipowolemii" },
      { name: "Tlenoterapia (NRB 10-15 L/min) + koc termiczny", note: "Podstawa BLS w każdym wstrząsie!" },
      { name: "Epinefryna IM (autostrzykawka - wg protokołu)", note: "Pierwsza linia we wstrząsie anafilaktycznym!" },
      { name: "Zestaw IV/IO, płyny izotoniczne, monitor EKG (WYŁĄCZNIE ALS)", note: "Paramedic - podaż ostrożna (np. w urazach kontrolowana!)" },
    ],
    flowchart: {
      title: "Schemat 10.15: Rozpoznanie i leczenie wstrząsu (Compensated vs Decompensated)",
      nodes: [
        { id: "n1", label: "Oceń perfuzję: skóra (blada/zimna/pot?), świadomość, tętno, nawrót kapilarny", type: "start", detail: "NIE czekaj na niskie ciśnienie krwi - reaguj na tachykardię i poty!" },
        { id: "n2", label: "Czy jest aktywne krwawienie lub anafilaksja?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "Tamuj krwotok (staza/packing) / podaj epinefrynę IM (anafilaksja)!", type: "warning", detail: "Zawsze najpierw usuń przyczynę wstrząsu" },
        { id: "n4", label: "Ułóż pacjenta płasko (jeśli toleruje bez duszności), podaj tlen (NRB) i KOC!", type: "process", detail: "Ochrona przed hipotermią jest kluczowa dla krzepnięcia krwi" },
        { id: "n5", label: "High Priority - szybki transport (Load & Go) + wsparcie ALS", type: "process", detail: "Paramedic: IV/IO, ostrożne płyny, leki wazoaktywne / odbarczenie odmy" },
        { id: "n6", label: "Reassessment parametrów (BP, HR, RR, SpO₂, AVPU) co 5 minut!", type: "end", detail: "Zamelduj wczesny alert do SOR / Trauma Center" },
      ],
    },
    steps: [
      {
        title: "Rozpoznanie wstrząsu wyrównanego vs niewyrównanego",
        desc: "Wyrównany (Compensated): niepokój, pragnienie, tachykardia, przyspieszony oddech, blada/chłodna/wilgotna skóra - ciśnienie może być JESZCZE prawidłowe! Niewyrównany (Decompensated): spadek ciśnienia (SBP <90 mmHg), splątanie/senność, bardzo słabe lub nieobecne tętno na tętnicy promieniowej.",
      },
      {
        title: "Postępowanie BLS (Firefighter/EMT)",
        desc: "Zatrzymaj wszystkie krwawienia zewnętrzne. Podaj wysoki przepływ tlenu (NRB 10-15 L/min, jeśli SpO₂ <94% lub ciężki wstrząs). Ułóż pacjenta na płasko (przy duszności lub urazie głowy - półsiedząco zgodnie z komfortem i protokołem). Zabezpiecz termicznie kocem i natychmiast przygotuj transport.",
      },
      {
        title: "Różnice interwencji ALS (Paramedic)",
        desc: "Paramedic (ALS) zakłada wkłucie IV/IO, podaje płyny izotoniczne (z uwagą: w niekontrolowanym krwawieniu wewnętrznym nie „pompujemy” bezmyślnie ciśnienia do 140 - tzw. hipotensja permisywna wg protokołu!), w kardiogennym ocenia EKG/ostrożnie z płynami, w septycznym i anafilaktycznym prowadzi farmakoterapię dożylną.",
      },
      {
        title: "Zakaz podawania płynów doustnie",
        desc: "Pacjent we wstrząsie często krzyczy „pić!”. NIE wolno podawać mu wody ani żadnych napojów doustnie (ryzyko wymiotów, aspiracji oraz opóźnienia pilnego znieczulenia do operacji!).",
      },
    ],
    table: {
      caption: "Główne rodzaje wstrząsu i typowe wskazówki",
      headers: ["Typ wstrząsu", "Mechanizm", "Charakterystyczne cechy", "Priorytetowa reakcja"],
      rows: [
        ["Hipowolemiczny", "Utrata krwi / płynów", "Zimna, blada, spocona skóra; krwotok/uraz", "Staza/packing, koc, pilny transport (Trauma)"],
        ["Anafilaktyczny", "Reakcja alergiczna", "Pokrzywka, obrzęk warg, stridor/wheezing", "Epinefryna IM natychmiast + tlen + ALS"],
        ["Kardiogenny", "Niewydolność pompy serca", "Ból w klatce, duszność, rzężenia w płucach", "Pozycja wg tolerancji, EKG 12-lead (ALS)"],
        ["Septyczny", "Ciężka infekcja", "Gorączka/hipotermia, ciepła lub zimna skóra, splątanie", "Tlen, szybki transport, płyny IV (ALS)"],
        ["Neurogenny", "Uraz rdzenia kręgowego", "Ciepła/sucha skóra poniżej urazu + wolne tętno!", "SMR, utrzymanie ciepła, pilne ALS/Trauma"],
      ],
    },
    safety: {
      level: "warning",
      title: "Dlaczego nie podajemy wody i uważamy z unoszeniem nóg?",
      items: [
        "Współczesne wytyczne AHA/Red Cross nie zalecają już rutynowego unoszenia nóg (Trendelenburg) u pacjentów urazowych ani w bólu klatki piersiowej - połóż pacjenta płasko i ogrzej!",
        "Nigdy nie poisz pacjenta we wstrząsie (ryzyko zachłyśnięcia i komplikacji operacyjnych).",
      ],
    },
    rpExample: {
      title: "Wczesne rozpoznanie wstrząsu wyrównanego przy urazie brzucha",
      dispatch: "Pasażer po uderzeniu kierownicą/pasa w brzuch. Ciśnienie 108/74 mmHg, ale tętno 126/min.",
      radio: [
        "Engine 18 EMT: „Engine 18 warning - despite BP 108/74, patient shows early signs of compensated hemorrhagic shock: HR 126, RR 24, pale cool clammy skin, anxious. Keeping warm with blankets, high-flow O2, immediate Load and Go with Trauma Alert!”",
      ],
      narrative: [
        "Ratownik nie daje się uśpić „dobrym ciśnieniem” 108/74 - zauważa spoconą, bladą skórę oraz szybkie tętno i natychmiast ogłasza stan priorytetowy.",
      ],
      rpNote: "Pojęcie `compensated shock` (dobre BP, ale szybkie HR i zimna spocona skóra) to jeden z najlepszych dowodów solidnej wiedzy medycznej w FiveM RP!",
    },
    commonMistakes: [
      "Mylenie wstrząsu fizjologicznego (hipoperfuzji) ze „zdenerwowaniem / szokiem psychicznym”.",
      "Stwierdzenie „wszystko w normie, bo ciśnienie ma 110/70”, mimo tętna 130 i bladej, mokrej skóry.",
      "Dawanie wody do picia pacjentowi proszącemu o picie po wypadku.",
      "Podanie nadmiaru płynów bez rozwagi u pacjenta we wstrząsie kardiogennym (obrzęk płuc).",
    ],
    relatedIds: ["cat10-krwawienia", "cat10-urazy", "cat10-podstawowa-ocena"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "redcross", "safd_rp"],
  },

  {
    id: "cat10-udar",
    categoryId: "cat-10",
    code: "10.16",
    title: "Podejrzenie udaru mózgu (Stroke - FAST / BE-FAST & Last Known Well)",
    shortTitle: "Udar (FAST)",
    badge: "Stroke Alert • AHA / ASA",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["udar", "stroke", "fast", "be-fast", "lkw", "last known well", "mowa", "niedowład", "glukoza", "tromboliza"],
    summary:
      "Rozpoznanie udaru mózgu według akronimu FAST / BE-FAST (Balance, Eyes, Face, Arm, Speech, Time). Najważniejszą informacją dla szpitala jest dokładna godzina ostatniego momentu, gdy pacjent był widziany zdrowy (Last Known Well - LKW) oraz wykluczenie hipoglikemii!",
    photoId: "veh_ambulance",
    basicInfo: [
      "W udarze mózgu (niedokrwiennym lub krwotocznym) obowiązuje hasło American Heart Association / American Stroke Association: „Time is Brain” (Czas to mózg!). Każda minuta opóźnienia niszczy miliony neuronów, a okno czasowe dla leczenia trombolitycznego lub mechanicznego (trombektomii) jest ściśle ograniczone.",
      "Podstawowym narzędziem przesiewowym jest skala FAST (również w wersji Cincinnati Prehospital Stroke Scale) oraz rozszerzona BE-FAST: B - Balance (nagła utrata równowagi), E - Eyes (zaburzenia widzenia), F - Face (opadający kącik ust), A - Arm (opadanie jednej ręki przy uniesieniu obu z zamkniętymi oczami), S - Speech (niewyraźna mowa, mylenie słów lub brak mowy), T - Time (natychmiastowy transport + zapisanie dokładnej godziny LKW!).",
      "Uwaga: „Last Known Well” (LKW) to NIE godzina znalezienia pacjenta na podłodze, lecz ostatni moment, kiedy ktoś widział go lub słyszał w pełni normalnym stanie! Dodatkowo zawsze zmierz poziom glukozy (zgodnie z protokołem) - ciężka hipoglikemia idealnie naśladuje objawy udaru!",
    ],
    purpose:
      "Błyskawiczne rozpoznanie objawów udaru, wykluczenie hipoglikemii, ustalenie czasu LKW oraz wczesna aktywacja „Stroke Alert” do odpowiedniego centrum udarowego.",
    whenToUse: [
      "Nagłe opadnięcie twarzy, osłabienie/drętwienie jednej strony ciała, zaburzenia mowy, zawroty głowy, nagła utrata wzroku lub najsilniejszy w życiu ból głowy.",
    ],
    equipment: [
      { name: "Glukometr (wg protokołu EMT/Paramedic)", note: "Bezwzględnie wyklucz hipoglikemię (Stroke Mimic)!" },
      { name: "Pulsoksymetr + tlen (tylko jeśli SpO₂ <94%!)", note: "Nie podawaj rutynowo tlenu przy prawidłowej saturacji ≥94%" },
      { name: "Zegarek / notatnik + telefon rodziny (zapis LKW!)", note: "Zabierz numer do świadka/rodziny dla lekarza udarowego" },
    ],
    flowchart: {
      title: "Schemat 10.16: Ocena BE-FAST i aktywacja Stroke Alert",
      nodes: [
        { id: "n1", label: "Podejrzenie objawów neurologicznych → wykonaj test BE-FAST", type: "start", detail: "Uśmiech (Face), uniesienie obu rąk na 10 s (Arm), zdanie testowe (Speech)" },
        { id: "n2", label: "Czy którykolwiek objaw BE-FAST jest dodatni (nieprawidłowy)?", type: "decision", yesTo: "n3", noTo: "n7" },
        { id: "n3", label: "Sprawdź GLUKOZĘ (BGL) - czy to hipoglikemia (<60-70 mg/dl)?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Leczenie hipoglikemii (EMT: glukoza p.o. tylko przytomny!; ALS: D10/D50 IV)", type: "warning", detail: "Po wyrównaniu cukru sprawdź BE-FAST ponownie!" },
        { id: "n5", label: "Ustal dokładne LKW (Last Known Well) i aktywuj STROKE ALERT!", type: "warning", detail: "Zapisz leki przeciwkrzepliwe pacjenta (np. warfaryna, apiksaban/Eliquis)" },
        { id: "n6", label: "Szybki transport do Stroke Center (głowa lekko uniesiona 15-30° jeśli bezpieczne)", type: "end", detail: "Nie podawaj NIC doustnie (NPO - ryzyko zakrztuszenia!) i NIE podawaj aspiryny!" },
        { id: "n7", label: "Poszukaj innych przyczyn, monitoruj parametry i skonsultuj transport", type: "end", detail: "Pamiętaj o rzadkich objawach tylnego krążenia (zawroty, oczopląs)" },
      ],
    },
    steps: [
      {
        title: "Test FAST / BE-FAST (krok po kroku)",
        desc: "F (Face): poproś o pokazanie zębów lub uśmiech - czy jedna strona opada? A (Arm): poproś o uniesienie obu prostych rąk na 10 sekund z zamkniętymi oczami - czy jedna opada lub obraca się? S (Speech): poproś o powtórzenie prostego zdania - czy mowa jest bełkotliwa lub nieskładna? B/E: sprawdź nagłe zaburzenia równowagi lub podwójne/utracone widzenie.",
      },
      {
        title: "Wyklucz hipoglikemię i ustal LKW",
        desc: "Sprawdź cukier (glukometr). Zapytaj rodzinę nie „kiedy się źle poczuł”, tylko „kiedy ostatnio widziano lub słyszano go mówiącego zupełnie normalnie?” - to jest LKW (Last Known Well)!",
      },
      {
        title: "Czego NIE robić w podejrzeniu udaru!",
        desc: "NIGDY nie podawaj aspiryny (nie wiesz, czy to udar niedokrwienny czy krwotoczny - aspiryna może zabić przy krwotoku do mózgu!). Nie podawaj wody ani leków doustnie (NPO - osłabione mięśnie gardła grożą zachłyśnięciem!). Nie zbijaj agresywnie wysokiego ciśnienia krwi na miejscu (utrzymuje ono przepływ przez zagrożony mózg - decyzję o lekach podejmuje szpital!).",
      },
      {
        title: "Wczesny Stroke Alert i podział BLS/ALS",
        desc: "EMT: szybkie rozpoznanie, LKW, wykluczenie cukru (wg stanu), tlen tylko przy SpO₂ <94%, pozycja z lekko uniesioną głową (jeśli brak urazu/wymiotów), szybki transport. Paramedic (ALS): dodaje EKG (szukanie migotania przedsionków!) oraz wkłucie IV (duży rozmiar w razie pilnego CT z kontrastem!) bez opóźniania wyjazdu!",
      },
    ],
    safety: {
      level: "danger",
      title: "Złote zakazy przy udarze",
      items: [
        "ZAKAZ podawania aspiryny przed tomografią komputerową głowy (CT)!",
        "ZAKAZ podawania wody i jedzenia (NPO) - pacjent ma częste zaburzenia połykania!",
        "Nie myl godziny znalezienia chorego z godziną Last Known Well (LKW)!",
      ],
    },
    rpExample: {
      title: "Stroke Alert z poprawnym ustaleniem LKW i wykluczeniem cukru",
      dispatch: "71-letnia kobieta z nagłym opadnięciem prawego kącika ust i bełkotliwą mową w Rockford Hills.",
      radio: [
        "Medic 18 to Hospital: „Medic 18 inbound with a Stroke Alert! 71yo female, positive BE-FAST: right facial droop, right arm drift, slurred speech. Blood glucose 112 mg/dL, SpO2 97% on room air. Last Known Well confirmed as 13:15 per husband. Patient takes Eliquis. ETA 7 minutes.”",
      ],
      narrative: [
        "Ratownicy wykluczają hipoglikemię (112 mg/dL), zapisują ważną informację o przyjmowaniu leku przeciwkrzepliwego (Eliquis), nie podają aspiryny ani tlenu na siłę i jak najszybciej jadą do centrum udarowego.",
      ],
      rpNote: "Zapytanie o `Last Known Well` i `leki przeciwkrzepliwe` (warfaryna/Eliquis/Xarelto) oraz sprawdzenie cukru to podręcznikowe wykonanie sceny udarowej w RP!",
    },
    commonMistakes: [
      "Podanie aspiryny w podejrzeniu udaru (śmiertelny błąd w udarze krwotocznym!).",
      "Pomijanie sprawdzenia glukozy we krwi.",
      "Podanie wody pacjentowi z opadniętym kącikiem ust i zaburzeniami połykania.",
      "Zapomnienie o ustaleniu LKW i kontaktu telefonicznego do świadka/rodziny.",
    ],
    relatedIds: ["cat10-utrata-przytomnosci", "cat10-podejrzenie-zawalu", "cat10-przekazanie-pacjenta"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-podejrzenie-zawalu",
    categoryId: "cat-10",
    code: "10.17",
    title: "Podejrzenie zawału serca (Suspected Heart Attack / ACS)",
    shortTitle: "Podejrzenie zawału",
    badge: "ACS / STEMI • AHA Guidelines",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["zawał", "heart attack", "acs", "stemi", "aspiryna", "nitrogliceryna", "ekg", "ból w klatce", "chest pain", "12-lead"],
    summary:
      "Rozpoznawanie i wczesne postępowanie przy ostrym zespole wieńcowym (ACS / podejrzenie zawału serca): nietypowe objawy (szczególnie u kobiet, seniorów i diabetyków!), bezpieczne podanie aspiryny (BLS wg stanu), ostrożność przy nitroglicerynie oraz wczesne 12-odprowadzeniowe EKG i STEMI Alert (Paramedic).",
    photoId: "veh_paramedic_unit",
    basicInfo: [
      "Klasyczny zawał serca (ACS - Acute Coronary Syndrome) kojarzy się z gniotącym bólem za mostkiem promieniującym do lewego ramienia lub żuchwy, potem i nudnościami. Jednak u kobiet, osób starszych oraz chorych na cukrzycę objawy mogą być NIETYPOWE: nagła duszność, ból pleców lub nadbrzusza („niestrawność”), nagłe osłabienie, zawroty głowy - nigdy nie bagatelizuj takich sygnałów!",
      "W zakresie BLS (Firefighter/EMT): wyciszenie pacjenta (pozycja siedząca, zero chodzenia!), wezwanie ALS (Paramedic), podanie aspiryny do żucia (zwykle 324 mg - 4 tabletki po 81 mg wg protokołu stanowego, po wykluczeniu alergii i aktywnego krwawienia!), tlen TYLKO przy SpO₂ <94% lub duszności (wg AHA rutynowy tlen przy normalnej saturacji nie jest zalecany!) oraz ewentualna asysta przy własnej nitroglicerynie pacjenta (po sprawdzeniu ciśnienia i zakazu leków typu sildenafil/Viagra!).",
      "Paramedic (ALS) wykonuje natychmiastowe 12-odprowadzeniowe EKG w ciągu 10 minut od kontaktu („Door/First-Contact-to-ECG”). W przypadku rozpoznania STEMI uruchamia natychmiastowy „STEMI Alert” do szpitala z pracownią hemodynamiki (PCI / Cath Lab), zakłada dostęp IV i prowadzi leczenie przeciwbólowe oraz farmakologiczne.",
    ],
    purpose:
      "Ograniczenie obszaru martwicy mięśnia sercowego poprzez wczesne rozpoznanie ACS, bezpieczną terapię aspiryną, wykonanie EKG (ALS) i szybki transport do ośrodka PCI.",
    whenToUse: [
      "Każdy ból/ucisk w klatce piersiowej, żuchwie, lewej ręce lub między łopatkami, zimne poty, duszność i nagłe osłabienie u dorosłych.",
    ],
    equipment: [
      { name: "Aspiryna do żucia (81 mg x 4 = 324 mg lub 162-325 mg wg protokołu)", note: "EMT wg protokołu stanowego - pacjent musi ROZGRYŹĆ!" },
      { name: "Ciśnieniomierz + pulsoksymetr + AED w pogotowiu!", note: "Zawał w każdej chwili może przejść w VF/NZK!" },
      { name: "Monitor 12-lead EKG + IV + leki ALS (WYŁĄCZNIE Paramedic)", note: "Wczesny STEMI Alert do Cath Lab" },
    ],
    flowchart: {
      title: "Schemat 10.17: Postępowanie w podejrzeniu zawału (BLS vs ALS)",
      nodes: [
        { id: "n1", label: "Zatrzymaj wszelki wysiłek pacjenta (zakaz chodzenia!), uspokój go, pozycja siedząca", type: "start", detail: "Przygotuj AED i BVM w pobliżu - ryzyko nagłego NZK!" },
        { id: "n2", label: "Wywiad OPQRST/SAMPLE + parametry (BP, HR, RR, SpO₂)", type: "process", detail: "Tlen podawaj TYLKO jeśli SpO₂ <94%, duszność lub objawy wstrząsu!" },
        { id: "n3", label: "Brak alergii, krwawienia z przew. pokarm. i czynnego udaru?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Podaj 324 mg aspiryny DO ŻUCIA (EMT wg protokołu / ALS)", type: "process", detail: "Poproś o dokładne rozgryzienie - szybsze wchłanianie!" },
        { id: "n5", label: "Paramedic (ALS): wykonaj 12-lead EKG + dostęp IV + rozważ nitroglicerynę", type: "warning", detail: "UWAGA przed nitro: SBP ≥100 mmHg, brak Viagry/Cialis (24-48 h), ostrożnie w zawale ściany dolnej!" },
        { id: "n6", label: "Czy stwierdzono STEMI lub niestabilność?", type: "decision", yesTo: "n7", noTo: "n8" },
        { id: "n7", label: "Aktywuj STEMI ALERT - pilny transport do szpitala z Cath Lab (PCI)!", type: "warning", detail: "Minimalizuj czas na miejscu!" },
        { id: "n8", label: "Transport do SOR z ciągłym monitoringiem rytmu i parametrów", type: "end", detail: "Reassessment co 5 minut" },
      ],
    },
    steps: [
      {
        title: "Zero wysiłku + gotowość na NZK",
        desc: "Pacjent z bólem w klatce piersiowej NIGDY nie powinien schodzić po schodach ani iść sam do karetki - znoś go na krzesełku kardiologicznym lub noszach! Zawsze miej AED w zasięgu ręki.",
      },
      {
        title: "Aspiryna do żucia (bezpieczna weryfikacja)",
        desc: "Po sprawdzeniu braku alergii, czynnego krwawienia z przewodu pokarmowego lub podejrzenia rozwarstwienia aorty/udaru, podaj aspirynę (najczęściej 324 mg = 4×81 mg) i poleć ją dokładnie przeżuć.",
      },
      {
        title: "Nitrogliceryna - ścisłe przeciwwskazania!",
        desc: "Zanim EMT pomoże przy własnym leku pacjenta (lub Paramedic poda go z torby), ZAWSZE sprawdź: 1) ciśnienie skurczowe (zwykle ≥100 mmHg wg protokołu), 2) czy pacjent nie przyjmował inhibitorów PDE-5 na potencję/nadciśnienie płucne (np. Viagra/sildenafil w ciągu 24 h, Cialis/tadalafil w ciągu 48 h - grozi śmiertelnym spadkiem ciśnienia!). Paramedic zachowuje szczególną ostrożność w zawale ściany dolnej/prawej komory.",
      },
      {
        title: "12-lead EKG i STEMI Alert (Paramedic)",
        desc: "W ciągu maksymalnie 10 minut Paramedic wykonuje pełny zapis 12-odprowadzeniowego EKG, przesyła/raportuje uniesienie ST do szpitala i jedzie bezpośrednio do placówki wyposażonej w PCI (angioplastykę wieńcową).",
      },
    ],
    safety: {
      level: "danger",
      title: "Pułapka nitrogliceryny i leków PDE-5",
      items: [
        "Podanie nitrogliceryny pacjentowi, który w ciągu ostatnich 24-48 godzin zażył sildenafil (Viagra) lub tadalafil (Cialis), może wywołać nieodwracalny, śmiertelny spadek ciśnienia tętniczego!",
        "Tlen przy prawidłowej saturacji (≥94%) nie jest już rutynowo podawany w niepowikłanym ACS (wytyczne AHA - nadmiar tlenu może obkurczać naczynia wieńcowe!).",
      ],
    },
    rpExample: {
      title: "Bezpieczne wykluczenie przeciwwskazań przed nitrogliceryną",
      dispatch: "56-letni mężczyzna z piekącym bólem w klatce i potami w restauracji na Vinewood.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene - 56yo male, 8/10 substernal chest pressure radiating to left jaw. SpO2 97% so holding supplemental O2. BP 146/90, HR 92. Chewable aspirin 324 mg given. Patient denies PDE-5 inhibitors and allergies. Standing by for Medic 18 12-lead.”",
      ],
      narrative: [
        "Strażak EMT nie pozwala pacjentowi pójść do toalety ani wyjść samemu przed restaurację - sadza go spokojnie, zadaje pytanie o leki na potencję/ciśnienie zanim dotrze Medic 18 i trzyma AED obok.",
      ],
      rpNote: "Zapytanie o `Viagrę/Cialis` przed nitrogliceryną, `niepodawanie tlenu` przy SpO₂ 97% oraz `żucie aspiryny 324 mg` to podręcznikowe wytyczne AHA w RP!",
    },
    commonMistakes: [
      "Pozwolenie pacjentowi z bólem w klatce piersiowej na samodzielny marsz do ambulansu.",
      "Połknięcie aspiryny w całości lub zapomnienie o pytaniu o alergie i krwawienia.",
      "Podanie nitrogliceryny bez pomiaru ciśnienia lub pytania o leki PDE-5 (Viagra/Cialis).",
      "Zakładanie, że młody wiek, płeć żeńska lub ból „tylko w plecach/żołądku” wykluczają zawał.",
    ],
    relatedIds: ["cat10-rola-paramedic", "cat10-rko-aed", "cat10-udar"],
    sourceIds: ["aha_cpr", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-drgawki",
    categoryId: "cat-10",
    code: "10.18",
    title: "Drgawki i stan padaczkowy (Seizures & Status Epilepticus)",
    shortTitle: "Drgawki (Seizures)",
    badge: "Neurologia • BLS Safety / ALS Meds",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["drgawki", "padaczka", "seizure", "status epilepticus", "faza ponapadowa", "postictal", "midazolam", "glukoza"],
    summary:
      "Bezpieczne postępowanie podczas aktywnego napadu drgawek (ochrona głowy, NIC nie wkładać do ust, nie przytrzymywać na siłę!) oraz po napadzie (pozycja bezpieczna, ssak, tlen, glukoza). Wyjaśnienie groźnego stanu padaczkowego (Status Epilepticus) wymagającego leków ALS.",
    photoId: "medical_kit_ems",
    basicInfo: [
      "Większość napadów drgawkowych trwa 1-2 minuty i ustępuje samoistnie. W trakcie drgawek najważniejszym zadaniem ratownika (EMT) jest NIE robić szkody: nie krępuj pacjenta na siłę, nie wkładaj mu NICZEGO do ust (ani łyżki, ani rurki OPA, ani palców - pacjent NIE połknie języka, za to łatwo złamie zęby lub odgryzie Ci palec!).",
      "Chroń głowę pacjenta przed uderzeniami (miękka kurtka/poduszka), usuń twarde przedmioty w pobliżu, mierz czas trwania napadu! Po ustąpieniu drgawek pacjent zwykle wchodzi w fazę ponapadową (Postictal State) - jest senny, zdezorientowany lub płytko oddycha. Wtedy układamy go na boku (jeśli brak urazu!), odsysamy wydzieliny, podajemy tlen/BVM w razie potrzeby i bezwzględnie mierzymy poziom glukozy!",
      "Stan padaczkowy (Status Epilepticus - napad trwający ponad 5 minut lub kolejne napady bez odzyskania świadomości pomiędzy nimi) to stan bezpośredniego zagrożenia życia! Wymaga natychmiastowego wsparcia Paramedic (ALS), który może podać leki przeciwdrgawkowe (np. midazolam IM/IN/IV wg protokołu).",
    ],
    purpose:
      "Ochrona pacjenta przed wtórnym urazem w trakcie napadu, zabezpieczenie dróg oddechowych w fazie ponapadowej i szybkie rozpoznanie stanu padaczkowego oraz hipoglikemii.",
    whenToUse: [
      "Napad drgawek uogólnionych, drgawki gorączkowe u dzieci, drgawki po urazie głowy, zatruciu lub hipoglikemii.",
    ],
    equipment: [
      { name: "Miękkie podparcie pod głowę (koc/kurtka)", note: "Ochrona przed uderzeniami w trakcie napadu" },
      { name: "Ssak + tlenoterapia + worek BVM", note: "Gotowe na fazę ponapadową (Postictal)!" },
      { name: "Glukometr (wg protokołu EMT/Paramedic)", note: "Bardzo częsta przyczyna drgawek to niski cukier!" },
      { name: "Leki przeciwdrgawkowe (benzodiazepiny - WYŁĄCZNIE ALS!)", note: "Np. midazolam - Paramedic przy Status Epilepticus" },
    ],
    flowchart: {
      title: "Schemat 10.18: Postępowanie podczas drgawek i po napadzie",
      nodes: [
        { id: "n1", label: "Rozpocznij mierzenie czasu! Usuń twarde przedmioty wokół pacjenta", type: "start", detail: "Chroń głowę - NIC nie wkładaj do ust, nie przytrzymuj kończyn!" },
        { id: "n2", label: "Czy napad trwa dłużej niż 5 minut lub nawraca bez wybudzenia?", type: "decision", yesTo: "n3", noTo: "n4" },
        { id: "n3", label: "STATUS EPILEPTICUS! Pilne ALS (Paramedic: leki przeciwdrgawkowe) + BVM!", type: "warning", detail: "Zadbaj o natychmiastową tlenoterapię i gotowość na niewydolność oddechu" },
        { id: "n4", label: "Po zakończeniu drgawek: pozycja bezpieczna (brak urazu) + ssak + O₂", type: "process", detail: "Monitoruj oddech (często jest głośny i płytki - faza postictal)" },
        { id: "n5", label: "Sprawdź: urazy głowy/języka, gorączkę (dziecko) i GLUKOZĘ (BGL)!", type: "process", detail: "Uwaga: hipoglikemia wywołuje drgawki!" },
        { id: "n6", label: "Reassessment i transport (szczególnie 1. napad w życiu, ciąża, uraz, cukier)", type: "end", detail: "Monitoruj dokładnie drogę oddechową aż do pełnego wybudzenia" },
      ],
    },
    steps: [
      {
        title: "W trakcie aktywnego napadu",
        desc: "Odsuń krzesła, stoły i szkło. Podłóż pod głowę złożony koc lub bluzę. Spójrz na zegarek i zapisz dokładną godzinę początku. Nie siłuj się z kończynami (ryzyko zwichnięcia stawu lub złamania!) i nie wkładaj żadnych przedmiotów między zęby.",
      },
      {
        title: "Faza ponapadowa (Postictal State)",
        desc: "Gdy drgawki ustaną, natychmiast oceń drożność dróg oddechowych i oddech. Ułóż pacjenta na boku (jeśli nie ma podejrzenia urazu kręgosłupa), aby ślina/wymioty nie blokowały gardła. Odsysaj w razie bulgotania, podaj tlen (NRB/NC wg SpO₂) lub BVM jeśli pacjent długo nie podejmuje oddechu.",
      },
      {
        title: "Wykluczenie przyczyn i ocena urazów",
        desc: "Zmierz glukozę (ważne!), sprawdź temperaturę (u dziecka), oceń czy pacjent nie uderzył głową podczas upadku oraz spytaj świadków o padaczkę, przyjmowane leki, ciążę lub spożycie alkoholu/substancji.",
      },
      {
        title: "Podział BLS vs ALS",
        desc: "EMT: ochrona, mierzenie czasu, drogi oddechowe, tlen/BVM, pomiar cukru (wg stanu), ocena urazów. Paramedic (ALS): podaż benzodiazepin (np. midazolam IM/IN/IV) w przedłużającym się napadzie (Status Epilepticus), glukoza IV (D10/D50) przy hipoglikemii i zaawansowane zabezpieczenie oddechu.",
      },
    ],
    safety: {
      level: "danger",
      title: "Mity i błędy śmiertelne przy drgawkach",
      items: [
        "Człowiek podczas napadu padaczkowego NIE może połknąć języka! Wkładanie mu rurek, łyżek lub palców do ust kończy się wybitymi zębami, zadławieniem albo ugryzieniem ratownika.",
        "Po ustąpieniu napadu zawsze sprawdź, czy nie doszło do zatrzymania oddechu lub krążenia.",
        "Drgawki w ciąży (rzucawka!) oraz pierwszy w życiu napad u dorosłego wymagają ZAWSZE pilnego transportu i oceny ALS.",
      ],
    },
    rpExample: {
      title: "Status Epilepticus na parkingu sklepu - współpraca EMT i Paramedic",
      dispatch: "Mężczyzna 34 lata ma drgawki od ponad 4 minut bez przerwy.",
      radio: [
        "Engine 18 EMT: „Engine 18 on scene - ongoing generalized tonic-clonic seizure approaching 5 minutes! Protecting head, suction and O2 ready. Requesting immediate Medic 18 ALS for Status Epilepticus.”",
        "Medic 18: „Medic 18 on scene, drawing up midazolam 10 mg IM per protocol while Engine prepares BVM and glucose check.”",
      ],
      narrative: [
        "Strażacy nie kładą rąk na rzucających się nogach pacjenta - chronią głowę podkładką i od razu przygotowują tlen oraz ssak na moment, gdy drgawki ustaną.",
      ],
      rpNote: "Zapamiętaj: **nigdy nic do ust**, **mierz czas (5 min = Status Epilepticus)** i **zbadaj cukier po napadzie**.",
    },
    commonMistakes: [
      "Próba rozwierania szczęk pacjenta lub wkładanie portfela/rurki OPA podczas drgawek.",
      "Siłowe przytrzymywanie kończyn.",
      "Niezapisanie dokładnego czasu trwania napadu (lekarz na SOR zawsze o to pyta!).",
      "Zapomnienie o zbadaniu poziomu glukozy po ustąpieniu drgawek.",
    ],
    relatedIds: ["cat10-utrata-przytomnosci", "cat10-bls", "cat10-rola-paramedic"],
    sourceIds: ["redcross", "nhtsa_ems", "aha_cpr", "safd_rp"],
  },

  {
    id: "cat10-urazy-kregoslupa",
    categoryId: "cat-10",
    code: "10.19",
    title: "Urazy kręgosłupa (Spinal Motion Restriction - SMR)",
    shortTitle: "Urazy kręgosłupa (SMR)",
    badge: "SMR • Nowoczesny Standard USA",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["kręgosłup", "smr", "kołnierz", "c-collar", "deska", "backboard", "c-spine", "scoop", "nexus"],
    summary:
      "Nowoczesny amerykański standard ograniczenia ruchu kręgosłupa (Spinal Motion Restriction - SMR), który zastąpił dawne sztywne unieruchamianie wszystkich na twardej desce ortopedycznej. Kiedy zakładać kołnierz szyjny, kiedy użyć noszy podbierakowych (Scoop) oraz dlaczego deska (Backboard) służy głównie do wydobycia.",
    photoId: "traffic_accident_extrication",
    basicInfo: [
      "Przez dekady strażacy i ratownicy na całym świecie rutynowo unieruchamiali niemal każdego uczestnika stłuczki na twardej desce ortopedycznej (Long Spine Board - LSB). Współczesne badania oraz wytyczne amerykańskich towarzystw (NAEMSP, ACS, NHTSA) wykazały jednak, że długotrwałe leżenie na twardej desce powoduje silny ból, odleżyny, utrudnienie oddychania oraz zafałszowuje badanie kliniczne, nie zmniejszając przy tym ryzyka uszkodzenia rdzenia!",
      "Obecnie w USA obowiązuje koncepcja SMR (Spinal Motion Restriction - ograniczenie ruchu kręgosłupa): stabilizujemy głowę ręcznie, zakładamy odpowiednio dobrany kołnierz szyjny (C-Collar), przenosimy pacjenta płynnie (np. przy użyciu deski lub noszy Scoop jako narzędzia transferowego), po czym ZDEJMUJEMY twardą deskę i układamy pacjenta wygodnie na miękkim materacu noszy transportowych ambulansu, utrzymując oś ciała.",
      "Aby ocenić, kto rzeczywiście wymaga SMR, wiele protokołów korzysta z kryteriów przesiewowych (podobnych do NEXUS / Canadian C-Spine Rule): ból/tkliwość szyi lub pleców w linii środkowej, objawy neurologiczne (drętwienie, niedowład), zmieniona świadomość, zatrucie (alkohol/narkotyki) lub silny „ból odwracający uwagę” (distracting injury, np. złamane udo).",
    ],
    purpose:
      "Ochrona potencjalnie uszkodzonego rdzenia kręgowego przy jednoczesnym uniknięciu szkodliwych skutków długiego leżenia na twardej desce ortopedycznej.",
    whenToUse: [
      "Wysokoenergetyczne urazy (wypadek drogowy, skok do wody, upadek z wysokości) z bólem szyi/kręgosłupa w linii środkowej.",
      "Obecność deficytów neurologicznych (mrowienie, brak czucia, osłabienie kończyn).",
      "Pacjent nieprzytomny, odurzony alkoholem/lekami lub z silnym bólem odwracającym uwagę po istotnym urazie.",
    ],
    equipment: [
      { name: "Regulowany kołnierz ortopedyczny (Cervical Collar)", note: "Prawidłowy pomiar od obojczyka do linii żuchwy!" },
      { name: "Nosze podbierakowe (Scoop Stretcher) lub deska (LSB)", note: "Narzędzie do wydobycia i transferu - nie do długiej jazdy!" },
      { name: "Klocki boczne / stabilizator głowy (CID) lub ręczniki", note: "Tylko jeśli nie wymuszają nienaturalnego wygięcia szyi" },
      { name: "Miękki materac noszy ambulansu + pasy stabilizujące", note: "Bezpieczne i wygodne utrzymanie osi ciała w transporcie" },
    ],
    flowchart: {
      title: "Schemat 10.19: Nowoczesna decyzja SMR (Spinal Motion Restriction)",
      nodes: [
        { id: "n1", label: "Uraz wskazujący na ryzyko kręgosłupa → utrzymuj ręczną oś głowy (Manual Inline)", type: "start", detail: "Wykonaj Primary Assessment XABCDE; oddychaj/krwotok zawsze wygrywa!" },
        { id: "n2", label: "Czy jest tkliwość szyi/pleców, deficyt neuro., AVPU<A, intoksykacja lub silny ból?", type: "decision", yesTo: "n3", noTo: "n6" },
        { id: "n3", label: "Dobierz i załóż kołnierz (C-Collar) bez wymuszania bólu/oporu!", type: "process", detail: "Nie zmuszaj wykręconej głowy do prostowania przy oporze lub bólu!" },
        { id: "n4", label: "Użyj Scoop/LSB do wydobycia z auta/podłoża (inline transfer)", type: "process", detail: "Sprawdź PMS wszystkich kończyn przed i po przeniesieniu!" },
        { id: "n5", label: "Przełóż na miękki materac noszy (w większości przypadków usuń twardą deskę!)", type: "warning", detail: "Transport z utrzymaniem neutralnej osi ciała i pasami bezpieczeństwa" },
        { id: "n6", label: "Brak wskazań do SMR wg protokołu - komfortowy transport i obserwacja", type: "end", detail: "W ranach postrzałowych/kłutych bez objawów neuro. zwykle NIE unieruchamiaj!" },
      ],
    },
    steps: [
      {
        title: "Ręczna stabilizacja w osi (Manual In-Line Stabilization)",
        desc: "Podejdź od przodu, by pacjent nie odwracał głowy. Utrzymuj głowę delikatnie w neutralnej pozycji. Jeśli podczas prostowania pojawia się silny ból, skurcz mięśni lub opór - ZATRZYMAJ SIĘ i stabilizuj w pozycji, w której głowę znaleziono!",
      },
      {
        title: "Dobór rozmiaru kołnierza szyjnego (C-Collar)",
        desc: "Zmierz palcami odległość od podstawy szyi (mięsień czworoboczny) do linii żuchwy i ustaw kołnierz na odpowiednią wysokość. Za wysoki wygina głowę do tyłu, za niski pozwala na zginanie. Pamiętaj: w przypadku pacjenta wymiotującego lub z bardzo krótką szyją nie wolno dopuścić do zablokowania dróg oddechowych!",
      },
      {
        title: "Transfer i odejście od twardej deski",
        desc: "Wykorzystaj deskę lub nosze podbierakowe (Scoop Stretcher) do przeniesienia pacjenta na nosze karetki. Gdy pacjent znajdzie się na miękkim materacu ambulansu - ostrożnie wysuń lub rozepnij Scoop/deskę, zostawiając kołnierz i pasy.",
      },
      {
        title: "Wyjątek: rany przenikające (Penetrating Trauma)",
        desc: "Według aktualnych wytycznych u pacjentów z izolowaną raną postrzałową lub kłutą bez deficytów neurologicznych NIE zaleca się rutynowego SMR/kołnierza - utrudnia to kontrolę krwawienia, dróg oddechowych i wydłuża transport!",
      },
    ],
    safety: {
      level: "warning",
      title: "Dwie pułapki starego podejścia",
      items: [
        "W przypadku pożaru pojazdu lub zatrzymania krążenia NIE wolno marnować czasu na idealny kołnierz i deskę - priorytetem jest życie (Rapid Extrication).",
        "Przy wymiotach u pacjenta unieruchomionego natychmiast obróć go w całości na bok (log roll) i odessij drogi oddechowe!",
      ],
    },
    rpExample: {
      title: "Nowoczesne SMR po uderzeniu w tył auta (bez zbędnej jazdy na twardej desce)",
      dispatch: "Kierowca po silnym uderzeniu zgłasza tkliwość w okolicy karku i mrowienie w palcach prawej ręki.",
      radio: [
        "Medic 18: „Implementing SMR protocol - appropriately sized C-collar applied, patient transferred via Scoop to ambulance mattress, Scoop removed for transport. Distal PMS intact except mild tingling right hand.”",
      ],
      narrative: [
        "Zespół mierzy dokładnie szyję pod kołnierz, sprawdza siłę i czucie w dłoniach oraz stopach przed przeniesieniem i po nim, po czym usuwa twarde nosze podbierakowe z ambulansu przed odjazdem.",
      ],
      rpNote: "Pokazanie nowoczesnego `SMR` (miękki materac zamiast „przypinania każdego na godzinę do deski”) stawia jakość Twojego RP na poziomie amerykańskich szkoleń z 2026 roku!",
    },
    commonMistakes: [
      "Rutynowe przypinanie na twardą deskę wszystkich uczestników drobnej stłuczki.",
      "Prostowanie wykręconej głowy na siłę mimo wyraźnego bólu i oporu.",
      "Zakładanie kołnierza szyjnego na ranę kłutą szyi, co ukrywa narastający krwiak i dusi pacjenta!",
      "Pomijanie kontroli PMS (tętno, ruch, czucie) przed i po założeniu SMR.",
    ],
    relatedIds: ["cat09-ewakuacja-poszkodowanych", "cat10-urazy", "cat10-wypadki-komunikacyjne"],
    sourceIds: ["nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-wypadki-komunikacyjne",
    categoryId: "cat-10",
    code: "10.20",
    title: "Opieka medyczna na miejscu wypadku komunikacyjnego (MVC Patient Care)",
    shortTitle: "Opieka na MVC",
    badge: "Trauma • Fire-EMS Sync",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["mvc", "wypadek", "pasy", "poduszki", "spidering", "intrusion", "moi", "patient care", "golden period"],
    summary:
      "Specyficzne zasady oceny i leczenia pacjenta podczas wypadków drogowych (MVC): odczyt mechanizmu urazu (MOI - wgniecenie kabiny, zgięta kierownica, pajęczynka na szybie!), ochrona pacjenta podczas cięcia blachy i płynna współpraca między EMT/Paramedic a ekipą techniczną SAFD.",
    photoId: "traffic_accident_extrication",
    basicInfo: [
      "Wypadek drogowy to w rzeczywistości „trzy zderzenia”: 1) pojazd uderza w przeszkodę, 2) ciało pasażera uderza w kierownicę/pasy/poduszkę, 3) narządy wewnętrzne (mózg, aorta, śledziona, wątroba) uderzają o ściany czaszki, klatki i brzucha! Dlatego nawet u chodzącego uczestnika silnej kolizji mogą występować ciche, śmiertelne obrażenia wewnętrzne.",
      "Ratownik medyczny wchodzący do wraku zbiera informacje o mechanizmie urazu (MOI - Mechanism of Injury): ślad pasa (Seatbelt Sign na brzuchu/klatce!), pajączek na przedniej szybie (Spidering / Bull’s-eye = uraz głowy i szyi!), zdeformowana kierownica (= uraz klatki/serca!), wyrzucenie z pojazdu, śmierć innego pasażera w tym samym aucie lub głębokie wgniecenie boku (Intrusion).",
      "Podczas pracy wewnątrz wraku z ekipą hydrauliczną pacjent bywa przerażony hałasem nożyc i pękającego szkła. Jednym z najważniejszych zadań EMT/Paramedic (Internal Medic) jest ciągły kontakt słowny, zasłonięcie oczu i ust pacjenta tarczą ochronną oraz niezwłoczne zgłoszenie zmiany stanu (przejście z Controlled na Rapid Extrication!).",
    ],
    purpose:
      "Zapewnienie ciągłej, trafnej diagnostycznie opieki medycznej w dynamicznym środowisku wraku oraz przekazanie pełnej analizy MOI do zespołu Trauma Center.",
    whenToUse: [
      "Każdy wypadek samochodowy, motocyklowy, rowerowy lub potrącenie pieszego obsługiwany wspólnie przez SAFD i EMS.",
      "Uzupełnienie dla procedury 9.8 (Współpraca z EMS od strony technicznej).",
    ],
    equipment: [
      { name: "Pełne PPE ratownika (kask, gogle, rękawice techniczne na nitrylowych!)", note: "Ochrona przed odłamkami szkła i stali w kabinie" },
      { name: "Twarda/miękka osłona pacjenta (Hard Shield / koc) + maseczka/gogle", note: "Zakładana przed cięciem lub wybiciem szyby" },
      { name: "Zestaw BLS (tlen, staza, opatrunki, kołnierz SMR)", note: "Zawsze minimalny, poręczny zestaw do wnętrza wraku" },
    ],
    flowchart: {
      title: "Schemat 10.20: Medyczna obsługa pacjenta w rozbitym pojeździe",
      nodes: [
        { id: "n1", label: "Wejście PO potwierdzeniu: Scene Safe + Vehicle Stabilized!", type: "start", detail: "Pełne PPE (kask, okulary, rękawice) - nie wchodź do chwiejnego auta!" },
        { id: "n2", label: "Oceń XABCDE + zauważ wskazówki MOI (pasy, szyba, kierownica, intrusion)", type: "process", detail: "Sprawdź ewentualnych innych pasażerów i foteliki dziecięce" },
        { id: "n3", label: "Czy pacjent jest niestabilny (krwotok, zły oddech, AVPU<A) lub rośnie ogień?", type: "decision", yesTo: "n4", noTo: "n5" },
        { id: "n4", label: "Ogłoś „RAPID EXTRICATION!” - natychmiastowe wydobycie do bezpiecznej strefy", type: "warning", detail: "Nie trać 20 min w dymie lub z pogarszającym się wstrząsem!" },
        { id: "n5", label: "Kontynuuj opiekę w środku (uspokajaj, tlen, opatrunek, C-Collar, osłona przed cięciem)", type: "process", detail: "Wywołuj ostrzeżenia z operatorami: „Glass breaking!” / „Cutting!”" },
        { id: "n6", label: "Przeniesienie na nosze (SMR/koc) → szybka ocena wtórna w ambulansie", type: "end", detail: "Przekaż wszystkie cechy MOI w raporcie MIST do Trauma Center!" },
      ],
    },
    steps: [
      {
        title: "Bezpieczne wejście i „C-Spine & Calm”",
        desc: "Wejdź dopiero na sygnał zespołu technicznego („Stabilized!”). Stań lub uklęknij tak, by nie opierać się o nieodpaloną poduszkę powietrzną! Przedstaw się pacjentowi, ustabilizuj głowę (jeśli wskazane) i spokojnym głosem mów, co będzie się działo.",
      },
      {
        title: "Wyłapanie czerwonych flag MOI (Trauma Triage Criteria)",
        desc: "Zwróć szczególną uwagę na: wyrzucenie z auta (ejection), zgon współpasażera, wgniecenie boku >30 cm (12 cali przy pacjencie), zderzenie dachowaniem, ślad pasa na brzuchu (ryzyko pęknięcia jelita/śledziony!) oraz pajączek na szybie. Takie osoby wymagają rozważenia transportu bezpośrednio do Trauma Center!",
      },
      {
        title: "Ochrona i leczenie w trakcie extrication",
        desc: "Załóż tlen (gdy SpO₂ <94% lub ciężki uraz), zatamuj widoczne krwotoki, chroń oczy pacjenta goglami/tarczą przed cięciem słupków i powiadamiaj operatorów przed każdym hałaśliwym ruchem. Pamiętaj, że ALS (wkłucie IV/leki p/bólowe) wykonuje wyłącznie Paramedic - i tylko jeśli nie opóźnia wyjęcia!",
      },
      {
        title: "Kompletny przegląd w karetce",
        desc: "Dopiero wewnątrz ciepłego ambulansu przeprowadź dokładne badanie od stóp do głów (Secondary Assessment), pełne parametry i raport MIST do szpitala (uwzględnij w nim np. „driver restrained, airbag deployed, moderate steering wheel deformity”).",
      },
    ],
    safety: {
      level: "warning",
      title: "Pułapka „wygląda dobrze, idzie do domu”",
      items: [
        "W wypadkach z udziałem pasów i poduszek powietrznych adrenalina maskuje ból przez pierwsze 20-40 minut! Pacjent może mieć powolny krwotok ze śledziony lub uraz aorty.",
        "Nie wchodź do wnętrza auta obok nieodpalonej poduszki powietrznej bez wcześniejszego sprawdzenia przez ekipę techniczną (Peel & Peek).",
        "Zawsze zakładaj podwójną ochronę dłoni w kabinie pełnej drobnego szkła.",
      ],
    },
    rpExample: {
      title: "Przekazanie ważnego MOI po zderzeniu czołowym bez zapiętych pasów",
      dispatch: "Kierowca po uderzeniu w słup ma tylko niewielkie rozcięcie czoła, chce odmówić transportu.",
      radio: [
        "Medic 18 to Hospital: „Trauma consultation - 29yo male unrestrained driver, frontal collision ~45 mph, spidering on windshield and bent steering wheel! Currently A&Ox4, HR 114, BP 118/78. Explaining severe internal injury risk despite mild external cuts.”",
      ],
      narrative: [
        "Ratownicy nie zbywają pacjenta plastrem na czole - wyraźnie pokazują mu pajączek na szybie i zgiętą kierownicę, dokładnie dokumentują mechanizm urazu (MOI) i zachęcają do pełnej diagnostyki w Trauma Center.",
      ],
      rpNote: "Nawiązanie do szczegółów takich jak `Seatbelt Sign`, `Spidering` (pajączek na szybie) czy `bent steering wheel` robi ogromne wrażenie w trakcie każdej akcji drogowej RP.",
    },
    commonMistakes: [
      "Wejście ratownika EMS do wraku w samych rękawiczkach nitrylowych bez kasku i okularów ochronnych.",
      "Pominięcie opisu mechanizmu urazu (pasy, poduszki, deformacja) w raporcie dla lekarza SOR.",
      "Zostawienie pacjenta bez osłony twarzy podczas cięcia szyby klejonej lub słupka.",
      "Pozwolenie uczestnikowi ciężkiego wypadku na łatwą odmowę bez wyraźnego poinformowania o ryzyku krwotoku wewnętrznego.",
    ],
    relatedIds: ["cat09-wspolpraca-z-ems", "cat10-urazy-kregoslupa", "cat10-urazy"],
    sourceIds: ["nhtsa_ems", "redcross", "nfpa_1670", "safd_rp"],
  },

  {
    id: "cat10-segregacja-start",
    categoryId: "cat-10",
    code: "10.21",
    title: "Segregacja medyczna w zdarzeniach masowych (START Triage / MCI)",
    shortTitle: "Segregacja START (MCI)",
    badge: "MCI • START / JumpSTART",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["start", "triage", "segregacja", "mci", "czerwony", "żółty", "zielony", "czarny", "jumpstart", "rpm", "30-2-can do"],
    summary:
      "Procedura błyskawicznej segregacji medycznej START (Simple Triage and Rapid Treatment) dla dorosłych oraz wzmianka o JumpSTART dla dzieci podczas wypadków masowych (MCI). Zawiera tabelę kolorów Red / Yellow / Green / Black oraz złotą zasadę „30-2-Can Do” (<60 s na pacjenta!).",
    photoId: "ems_triage_drill",
    basicInfo: [
      "Kiedy liczba poszkodowanych przekracza aktualne możliwości przybyłych służb (wypadek autobusu, karambol, strzelanina masowa, zawalenie budynku), ogłaszamy MCI (Mass Casualty Incident) i zmieniamy myślenie z „wszystko dla jednego pacjenta” na „największe dobro dla największej liczby osób” (greatest good for the greatest number).",
      "System START (stosowany szeroko w USA, wywodzący się z Kalifornii!) pozwala ratownikowi EMT lub Paramedic ocenić jednego dorosłego pacjenta w mniej niż 30-60 sekund za pomocą trzech kryteriów RPM (akronim „30-2-Can Do”): R - Respirations (oddech ≤30/min?), P - Perfusion (tętno na promieniowej / nawrót kapilarny ≤2 s?), M - Mental status (wykonuje proste polecenia?).",
      "Podczas wstępnej segregacji START wykonujemy WYŁĄCZNIE trzy szybkie interwencje ratujące życie: 1) udrożnienie dróg oddechowych, 2) zatamowanie masywnego krwotoku (staza/ucisk), 3) ewentualne ułożenie w pozycji bezpiecznej. NIE prowadzimy RKO u bezdechu w MCI (chyba że zasoby pozwalają)! Dla dzieci (<8 lat / wygląd dziecka) stosujemy zmodyfikowany system JumpSTART (gdzie przy bezdechu z wyczuwalnym tętnem podaje się 5 wdechów ratowniczych).",
    ],
    purpose:
      "Błyskawiczne posortowanie dużej liczby poszkodowanych według pilności zagrożenia życia, aby pierwsze karetki i zespoły medyczne trafiły do osób najbardziej potrzebujących i mających szansę na przeżycie.",
    whenToUse: [
      "Wypadek masowy (MCI): karambol, wypadek autobusu, pożar w klubie/hotelu, strzelanina masowa, katastrofa budowlana.",
      "Zawsze gdy pierwszych ratowników jest za mało, by udzielać pełnej pomocy każdemu naraz.",
    ],
    equipment: [
      { name: "Zestaw tagów segregacyjnych (Triage Tags) lub kolorowe wstążki", note: "Czerwona, Żółta, Zielona, Czarna - wiązane w widocznym miejscu!" },
      { name: "Kamizelki funkcyjne ICS (Triage / Treatment / Transport Officer)", note: "Utrzymanie porządku w strefach MCI" },
      { name: "Zestaw „mini” podczas biegu segregacyjnego: kilka staz CAT, markery", note: "Nie noś ciężkiej 20-kg torby w pierwszej fali Triage!" },
    ],
    flowchart: {
      title: "Schemat 10.21: Algorytm START Triage (dorosły - „30-2-Can Do”)",
      nodes: [
        { id: "n1", label: "Wezwij wszystkich chodzących w jedno miejsce - oznacz jako GREEN (Minor)", type: "start", detail: "„Kto może chodzić, proszę przejść do wozu z zieloną flagą!”" },
        { id: "n2", label: "R - Czy pacjent oddycha? Jeśli NIE → udrożnij raz drogi oddechowe", type: "decision", yesTo: "n4", noTo: "n3" },
        { id: "n3", label: "Nadal brak oddechu? → BLACK (Expectant / Deceased). Zaczął oddychać? → RED!", type: "warning", detail: "W MCI u dzieci (JumpSTART) sprawdź tętno i rozważ 5 oddechów ratowniczych" },
        { id: "n4", label: "Czy oddech jest >30/min? Jeśli TAK → RED (Immediate)!", type: "decision", yesTo: "n7", noTo: "n5" },
        { id: "n5", label: "P - Czy brak tętna promieniowego lub nawrót kapilarny >2 s? Jeśli TAK → RED!", type: "decision", yesTo: "n7", noTo: "n6" },
        { id: "n6", label: "M - Czy wykonuje proste polecenia? Jeśli NIE → RED | Jeśli TAK → YELLOW!", type: "decision", yesTo: "n8", noTo: "n7" },
        { id: "n7", label: "RED - Immediate (priorytet #1! Pierwszy transport)", type: "warning", detail: "Zatamuj masywny krwotok i idź do kolejnego pacjenta" },
        { id: "n8", label: "YELLOW - Delayed (stabilny na chwilę; ponawiaj ocenę!)", type: "end", detail: "Zadbaj o komfort, ale transportuj PO pacjentach RED" },
      ],
    },
    steps: [
      {
        title: "Krok 0: Odseparowanie „Walking Wounded” (GREEN)",
        desc: "Na samym wejściu krzyknij głośno (lub przez megafon wozu): „Wszyscy, którzy mogą chodzić, proszę podejść tutaj do strefy zielonej!”. To w 15 sekund wyłapuje połowę poszkodowanych i odkrywa najciężej rannych leżących na ziemi.",
      },
      {
        title: "Krok 1-3: Test RPM („30-2-Can Do”)",
        desc: "Dla każdego leżącego: R (Respirations): brak oddechu → jedno udrożnienie (zaczął = RED, nie = BLACK); >30/min = RED. P (Perfusion): brak tętna promieniowego lub nawrót kapilarny >2 s = RED (zatamuj silny krwotok!). M (Mental): nie spełnia prostych poleceń (np. „ściśnij moją dłoń”) = RED; spełnia wszystko i jest w normie = YELLOW.",
      },
      {
        title: "Wyznaczenie trzech stref Medical Group",
        desc: "Osobny zespół zakłada na bezpiecznym terenie (Cold Zone / Treatment Area): plandekę Czerwoną (Immediate), Żółtą (Delayed), Zieloną (Minor) oraz dyskretne miejsce dla Czarnych (Morgue - poza widokiem rodzin i mediów!).",
      },
      {
        title: "Segregacja jest DYNAMICZNA!",
        desc: "Pacjent oznaczony jako YELLOW może po 10 minutach zacząć ciężko oddychać i stać się RED! W strefach leczenia regularnie powtarzaj ocenę (Re-Triage).",
      },
    ],
    table: {
      caption: "Kategorie segregacji medycznej START Triage (MCI)",
      headers: ["Kolor (Tag)", "Nazwa USA", "Kryteria START (dorośli)", "Przykłady obrażeń / stanów", "Kolejność transportu"],
      rows: [
        ["CZERWONY (Red)", "Immediate (P1)", "Oddech po udrożnieniu, RR >30/min, brak tętna prom./CRT >2 s, lub brak wykonywania poleceń", "Masywne krwawienie, ciężka duszność, wstrząs, uraz głowy z zaburz. św.", "1. - Natychmiastowy!"],
        ["ŻÓŁTY (Yellow)", "Delayed (P2)", "Nie chodzi, ale RR ≤30/min, dobre tętno prom./CRT ≤2 s i wykonuje polecenia", "Złamania kończyn, stabilne urazy pleców/brzucha, oparzenia umiarkowane", "2. - Opóźniony (po Red)"],
        ["ZIELONY (Green)", "Minor (P3)", "Chodzący samodzielnie („Walking Wounded”)", "Otarcia, stłuczenia, drobne skaleczenia, niepokój bez ciężkich urazów", "3. - Ostatni / autobus"],
        ["CZARNY (Black)", "Expectant / Deceased", "Brak oddechu mimo jednokrotnego udrożnienia dróg oddechowych", "Śmiertelne obrażenia, brak funkcji życiowych (brak RKO w MCI!)", "Pozostaje w strefie (policja/Koroner)"],
      ],
    },
    safety: {
      level: "danger",
      title: "Zasada psychiczna MCI: nie zatrzymuj się na RKO!",
      items: [
        "W trakcie aktywnego wypadku masowego (gdy wciąż brakuje ratowników!) rozpoczęcie RKO na pacjencie czarnym pochłania 2-3 ratowników i zabiera szansę 5 pacjentom czerwonym, którzy mogliby przeżyć!",
        "Tylko w małej liczbie rannych lub po przybyciu wystarczającej liczby załóg lekarz / IC może zmienić decyzję wobec pojedynczego zatrzymania krążenia.",
        "U dzieci (wygląd dziecka) stosujemy JumpSTART - przed oznaczeniem jako Czarny sprawdza się tętno i (jeśli jest!) podaje 5 wdechów ratowniczych.",
      ],
    },
    rpExample: {
      title: "Segregacja START po wypadku autobusu (14 poszkodowanych)",
      dispatch: "Engine 18 pierwszy na miejscu zdarzenia MCI. Karetki będą dojeżdżać falami.",
      radio: [
        "Engine 18 (Triage Lead): „MCI Command, Triage complete on bus interior: 3 Red, 5 Yellow, 6 Green walking to sidewalk, 1 Black. Requesting immediate first 3 ALS ambulances to Red Tarp!”",
      ],
      narrative: [
        "Pierwszy strażak woła wszystkich chodzących na chodnik (Green), a dwaj kolejni szybko oznaczają pozostałych wstążkami w mniej niż minutę na osobę, wykonując jedynie udrożnienia i założenie jednej stazy.",
        "Dopiero kolejni przybywający ratownicy (Treatment Group) rozpoczynają dokładne leczenie na plandekach Red i Yellow.",
      ],
      rpNote: "Zapamiętaj **30-2-Can Do** oraz dokładną tabelę **Red / Yellow / Green / Black** - to jedna z najczęściej sprawdzanych procedur w egzaminach akademii SAFD!",
    },
    commonMistakes: [
      "Rozpoczęcie 15-minutowej RKO na pierwszym nieoddychającym pacjencie w autobusie z 20 rannymi.",
      "Oznaczenie pacjenta chodzącego ze złamanym palcem jako Żółtego lub Czerwonego (paraliż strefy!).",
      "Robienie pełnego wywiadu SAMPLE i mierzenia ciśnienia podczas pierwszego przebiegu START.",
      "Brak ponownej oceny (Re-Triage) na plandekach Yellow/Green.",
    ],
    relatedIds: ["cat09-wypadki-wielopojazdowe", "cat09-wypadki-autobusow", "cat10-przekazanie-pacjenta"],
    sourceIds: ["fema_nims", "nhtsa_ems", "redcross", "safd_rp"],
  },

  {
    id: "cat10-przekazanie-pacjenta",
    categoryId: "cat-10",
    code: "10.22",
    title: "Przekazanie pacjenta (MIST Handover & Radio Pre-Notification)",
    shortTitle: "Przekazanie (MIST)",
    badge: "Komunikacja • EMT → ALS / ER",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["mist", "handover", "przekazanie", "raport", "sor", "er", "sbar", "pre-notification", "komunikacja"],
    summary:
      "Ujednolicony, zwięzły format przekazywania pacjenta w USA - zarówno między strażakiem EMT a Paramedic, jak i zespołem EMS a lekarzem/pielęgniarką na SOR (ER). Format MIST (Mechanism, Injuries, Signs/Vitals, Treatments) pozwala przekazać wszystkie kluczowe fakty w 30 sekund bez utraty ważnych danych.",
    photoId: "veh_ambulance",
    basicInfo: [
      "Chwila przekazywania pacjenta (Handover / Transfer of Care) jest jednym z momentów, w których najczęściej giną krytyczne informacje (np. godzina założenia stazy, ostatnia godzina zdrowia LKW w udarze albo przyjęte leki przeciwkrzepliwe). W głośnym ambulansie lub na ruchliwym SOR-ze chaotyczna opowieść przez 4 minuty nie działa!",
      "W amerykańskiej medycynie ratunkowej (EMS & Trauma Centers) standardem jest akronim MIST (używany w urazach i równie dobrze w internie) lub IMIST-AMBO: M - Mechanism of Injury / Medical complaint (mechanizm / główny problem), I - Injuries / Illnesses found (stwierdzone obrażenia lub objawy), S - Signs & Symptoms / Vital Signs (parametry życiowe, AVPU/GCS, trend zmian!), T - Treatments given (co podano i zrobiono - dawki, godziny, staza, dostęp IV!).",
      "Zasada ciszy („Hands Off, Ears On”): podczas przekazywania pacjenta przez 30 sekund cały zespół odbierający słucha, nie przerywa i nie zaczyna jednocześnie dziesięciu pytań - wyjątkiem jest natychmiastowe ratowanie dróg oddechowych lub RKO!",
    ],
    purpose:
      "Przekazanie kompletnego, zrozumiałego i zwięzłego raportu o pacjencie bez zniekształcenia czasów, dawek i krytycznych ryzyk.",
    whenToUse: [
      "Przekazanie pacjenta z Engine (EMT) do ambulansu ALS (Paramedic).",
      "Wczesna zapowiedź radiowa do szpitala (Radio Pre-Notification / Alert).",
      "Przekazanie pacjenta w izbie przyjęć / na sali resuscytacyjnej SOR (ER Handover).",
    ],
    equipment: [
      { name: "Notatnik / karta ePCR / tablet", note: "Dokładne czasy, wartości parametrów i dawki leków" },
      { name: "Zapis EKG 12-odprow. (wydruk/plik - ALS)", note: "Przekazywany razem z pacjentem przy podejrzeniu ACS/STEMI" },
    ],
    flowchart: {
      title: "Schemat 10.22: Szybkie przekazanie pacjenta w 30-45 sekund (MIST)",
      nodes: [
        { id: "n1", label: "Zidentyfikuj pacjenta (wiek, płeć, imię/alert np. Trauma/Stroke/STEMI)", type: "start", detail: "Przy niestabilnym zacznij od najpilniejszego zagrożenia!" },
        { id: "n2", label: "M - Mechanism / Medical complaint (co się stało, LKW, MOI)", type: "process", detail: "Np. czołowe zderzenie 45 mph, brak pasów, pajączek na szybie" },
        { id: "n3", label: "I - Injuries / Illnesses (wykryte urazy i główne dolegliwości)", type: "process", detail: "Podejrzenie złamania miednicy, krwotok z uda, niedowład..." },
        { id: "n4", label: "S - Signs / Vitals (AVPU/GCS, HR, BP, RR, SpO₂, BGL + trend!)", type: "process", detail: "Powiedz, czy parametry poprawiają się czy pogarszają!" },
        { id: "n5", label: "T - Treatments (co zrobiono: tlen, staza+godzina, leki+dawka, IV)", type: "warning", detail: "Uwaga na alergie i leki przeciwkrzepliwe (np. Eliquis/warfaryna)" },
        { id: "n6", label: "Zapytaj: „Czy są jakieś pytania?” → formalne przejęcie opieki (podpis)", type: "end", detail: "Dopiero teraz zakończ odpowiedzialność zespołu transportowego" },
      ],
    },
    steps: [
      {
        title: "Wcześniejsza zapowiedź do szpitala (Pre-Notification)",
        desc: "Przy pacjentach krytycznych (Trauma Alert, STEMI Alert, Stroke Alert, Cardiac Arrest, Sepsis) zgłoś przyjazd przez radio na 5-10 minut przed dotarciem - szpital zdąży wezwać zespół chirurgów, przygotować tomograf lub pracownię hemodynamiki!",
      },
      {
        title: "Meldunek MIST w punkcie przekazania",
        desc: "Mów głośno, spokojnie i bez zbędnych dygresji: wiek/płeć → M (mechanizm) → I (obrażenia) → S (parametry) → T (leczenie i godziny!). Dodatkowo wspomnij o alergiach, lekach i ważnych chorobach przewlekłych.",
      },
      {
        title: "Wyraźny moment przekazania odpowiedzialności",
        desc: "Odpowiedzialność prawna za pacjenta przechodzi na szpital lub Paramedic dopiero w chwili, gdy odbierający zespół przejmie pacjenta fizycznie i wysłucha raportu (oraz w ePCR złoży wymagany podpis/potwierdzenie).",
      },
    ],
    table: {
      caption: "Struktura raportu MIST z przykładową treścią",
      headers: ["Litera", "Pytanie kontrolne", "Przykład (urazowy)", "Przykład (internistyczny)"],
      rows: [
        ["M", "Co się stało?", "Motocyklista ~40 mph w barierę, kask pęknięty", "68-latek, nagły ból w klatce od 30 min"],
        ["I", "Co znaleziono?", "Krwawienie tętnicze lewego uda, ból żeber", "Zimne poty, promieniowanie do żuchwy, STEMI II/III/aVF"],
        ["S", "Jakie parametry?", "GCS 14, HR 122, BP 96/62, RR 24, SpO₂ 95%", "A&Ox4, HR 94, BP 136/84, RR 18, SpO₂ 98%"],
        ["T", "Co zrobiono?", "Staza CAT o 14:18, NRB 15 L/min, koc, 18G IV (ALS)", "ASA 324 mg p.o., NTG 0.4 mg SL x1, 18G IV (ALS)"],
      ],
    },
    safety: {
      level: "info",
      title: "Drobne szczegóły, które ratują życie w przekazaniu",
      items: [
        "Zawsze podawaj EXACT TIME (dokładny czas) dla: założenia stazy, ostatniego normalnego stanu w udarze (LKW), zatrzymania krążenia oraz dawek adrenaliny/naloksonu.",
        "Nie zapominaj o najważniejszej „dwójce”: alergiach (Allergies) i lekach przeciwkrzepliwych (Blood Thinners)!",
      ],
    },
    rpExample: {
      title: "Wzorcowe przekazanie MIST na sali resuscytacyjnej Pillbox Hill Hospital",
      dispatch: "Medic 18 wprowadza pacjenta po wypadku motocyklowym (Trauma Alert).",
      radio: [
        "Medic 18 (Paramedic): „Good evening Trauma Team - this is John Doe, 32yo male. M: Motorcycle vs SUV at ~45 mph, helmet cracked, no ejection over barrier. I: Deep arterial laceration right thigh, deformity right forearm, tenderness RUQ. S: GCS 14, HR 124 down from 136, BP 102/68, RR 22, SpO2 97% on NRB. T: CAT tourniquet right thigh at 18:14 - bleeding controlled, forearm splinted with PMS intact, 18G IV left AC, 250 mL NS bolus. No known allergies or blood thinners. Any questions?”",
      ],
      narrative: [
        "Lekarz na sali wysłuchuje 30-sekundowego raportu bez przerywania, dziękuje i przejmuje kierowanie resuscytacją urazową.",
      ],
      rpNote: "Użycie `MIST` w rozmowie z lekarzem na szpitalnym SOR w FiveM RP zawsze brzmi krótko, konkretnie i wyjątkowo profesjonalnie!",
    },
    commonMistakes: [
      "Opowiadanie historii o tym, jak wyglądała pogoda i kto zadzwonił na 911 zamiast faktów MIST.",
      "Pominięcie dokładnej godziny założenia stazy lub czasu LKW przy udarze.",
      "Brak wyraźnej zapowiedzi radiowej (Pre-Notification) przed wjazdem z pacjentem krytycznym.",
      "Wymyślanie nieistniejących parametrów (lepiej uczciwie powiedzieć: „BP nie udało się zmierzyć w hałasie”).",
    ],
    relatedIds: ["cat10-dokumentacja-epcr", "cat10-udar", "cat10-wypadki-komunikacyjne"],
    sourceIds: ["nhtsa_ems", "fema_nims", "safd_rp"],
  },

  {
    id: "cat10-dokumentacja-epcr",
    categoryId: "cat-10",
    code: "10.23",
    title: "Dokumentacja medyczna (PCR / ePCR, HIPAA & Refusal of Care)",
    shortTitle: "Dokumentacja (ePCR)",
    badge: "Prawo • NEMSIS / HIPAA",
    standardType: "real",
    emsScope: "Mixed",
    tags: ["epcr", "pcr", "dokumentacja", "raport", "hipaa", "ama", "refusal", "odmowa", "prawo", "nemsis"],
    summary:
      "Zasady rzetelnego prowadzenia elektronicznej karty medycznej (ePCR - Electronic Patient Care Report) według amerykańskiej zasady „If it wasn’t documented, it wasn’t done”. Zawiera również zasady poufności danych pacjenta (HIPAA) oraz bezpiecznego dokumentowania odmowy pomocy lub transportu (AMA / Refusal).",
    photoId: "medical_kit_ems",
    basicInfo: [
      "W amerykańskim systemie prawnym i medycznym karta pacjenta (PCR / ePCR zgodna ze standardem NEMSIS) jest oficjalnym dokumentem prawnym, który może zostać wezwany przed sąd nawet po kilku latach. Fundamentalna zasada brzmi: „If you didn’t document it, you didn’t do it” (czego nie zapisałeś, tego nie zrobiłeś).",
      "Dobry raport ePCR jest OBIEKTYWNY, dokładny, kompletny i pozbawiony osądów lub żartów: zamiast pisać „pacjent był wkurzonym pijakiem”, piszemy obiektywnie: „pacjent mówi bełkotliwie, wyczuwalny silny zapach alkoholu z ust, podnosi głos, potwierdził wypicie 6 piw”. Zawsze zapisujemy co najmniej dwa pełne zestawy parametrów życiowych z dokładnymi godzinami oraz reakcję pacjenta na każdą czynność!",
      "Poufność danych pacjenta chroni w USA ustawa federalna HIPAA (Health Insurance Portability and Accountability Act) - nigdy nie publikujemy zdjęć poszkodowanych w sieci, nie rozpowiadamy nazwisk ani diagnoz osobom nieupoważnionym. Szczególnym dokumentem jest odmowa pomocy/transportu (Refusal of Care / AMA - Against Medical Advice): wymaga sprawdzenia zdolności decyzyjnej pacjenta (A&Ox4, trzeźwy/brak urazu głowy), jasnego ostrzeżenia o ryzyku śmierci oraz podpisu pacjenta i świadka.",
    ],
    purpose:
      "Zapewnienie ciągłości leczenia w szpitalu, ochrony prawnej ratowników i SAFD oraz pełnego poszanowania prywatności pacjentów (HIPAA).",
    whenToUse: [
      "Absolutnie każde wezwanie medyczne (EMS), w tym również przypadki odmowy transportu (AMA/Refusal) lub przekazania pacjenta innej jednostce.",
    ],
    equipment: [
      { name: "Tablet / system ePCR (lub papierowy formularz zapasowy)", note: "Uzupełniany natychmiast po przekazaniu pacjenta - nie na koniec tygodnia!" },
      { name: "Formularz odmowy transportu (AMA / Refusal Form)", note: "Podpis pacjenta + świadka (np. policjanta lub członka rodziny)" },
    ],
    flowchart: {
      title: "Schemat 10.23: Poprawne zakończenie raportu ePCR / odmowy AMA",
      nodes: [
        { id: "n1", label: "Zakończenie opieki na SOR lub decyzja pacjenta o odmowie", type: "start", detail: "Sprawdź kompletność wszystkich czasów, dawek i parametrów" },
        { id: "n2", label: "Czy pacjent odmawia leczenia lub transportu (AMA / Refusal)?", type: "decision", yesTo: "n3", noTo: "n6" },
        { id: "n3", label: "Sprawdź zdolność decyzyjną (A&Ox4, brak ciężkiego urazu/zatrucia/hipoglikemii)", type: "warning", detail: "Osoba splątana lub po silnym urazie głowy NIE może po prostu odjechać!" },
        { id: "n4", label: "Wyjaśnij ryzyko (pogorszenie, śmierć, niepełnosprawność) i zalecenia (911!)", type: "process", detail: "W razie wątpliwości skonsultuj Base Hospital (Medical Control)!" },
        { id: "n5", label: "Uzyskaj podpis pacjenta + świadka (lub zapisz odmowę podpisu) w ePCR", type: "process", detail: "Zapisz dosłowne cytaty pacjenta i potwierdź bezpieczeństwo opieki" },
        { id: "n6", label: "Uzupełnij obiektywną narrację (np. CHART/SOAP) bez osądów i błędów!", type: "end", detail: "Zadbaj o ochronę danych HIPAA - zero prywatnych zdjęć czy plotek!" },
      ],
    },
    steps: [
      {
        title: "Co musi zawierać rzetelny raport ePCR?",
        desc: "1) Godziny (alarm, wyjazd, przyjazd, kontakt, odjazd, szpital), 2) Dane i zgłaszane dolegliwości (Chief Complaint w cudzysłowie!), 3) Obiektywny opis badania (negatywy istotne, np. „brak tkliwości szyi”), 4) Minimum 2 zestawy parametrów życiowych (czas każdego!), 5) Wszystkie interwencje z reakcją pacjenta (np. „SpO₂ wzrosło z 88% do 96% po NRB”), 6) Podpisy przekazania opieki.",
      },
      {
        title: "Styl narracji (CHART / SOAP) i korekta błędów",
        desc: "Używaj spójnego schematu (np. CHART: Chief complaint, History, Assessment, Rx/Treatment, Transport). W dokumentacji medycznej NIGDY nie fałszuje się czasów ani nie usuwa wpisów po fakcie - wszelkie poprawki wprowadza się jako jawny dodatek (Addendum) z datą i podpisem autora.",
      },
      {
        title: "Odmowa transportu (Refusal / AMA) - wysoki poziom ostrożności",
        desc: "Aby pacjent mógł świadomie odmówić, musi rozumieć sytuację, konsekwencje i nie być pod silnym wpływem środków zmieniających świadomość. Zawsze zaznacz, że w razie pogorszenia może natychmiast ponownie zadzwonić pod 911!",
      },
      {
        title: "Poufność HIPAA (szczególnie ważne w realiach RP / Discord!)",
        desc: "W rzeczywistości HIPAA zabrania robienia prywatnych zdjęć pacjentom i ujawniania ich stanu osobom postronnym. W realiach RP również warto szanować granicę między raportem służbowym a publicznym kanałem.",
      },
    ],
    table: {
      caption: "Jak pisać obiektywnie w ePCR (unikanie błędów prawnych)",
      headers: ["Źle (subiektywnie / osądzająco)", "Dobrze (obiektywnie / faktograficznie)"],
      rows: [
        ["„Pacjent jest pijany i agresywny.”", "„Silny zapach alkoholu, bełkotliwa mowa, przeklina; przyznał do 6 piw.”"],
        ["„Wygląda, że nic mu nie jest.”", "„A&Ox4, RR 16, BP 122/78, brak tkliwości wzdłuż kręgosłupa.”"],
        ["„Zrobiono tlen i opatrunek.”", "„NRB 15 L/min o 14:02 (SpO₂ 89%→97%); opatrunek ucisk. na lewe przedramię.”"],
        ["„Nie chciał jechać do szpitala.”", "„Poinformowano o ryzyku krwotoku wew. i zgonu; pacjent A&Ox4 podpisał AMA.”"],
      ],
    },
    safety: {
      level: "warning",
      title: "Odmowa w wysokim ryzyku i zakaz fałszowania",
      items: [
        "W przypadku poważnego urazu, hipoglikemii po podaniu cukru, podejrzenia zawału/udaru lub osoby nieletniej bez opiekuna - przed przyjęciem odmowy skonsultuj się z Medical Control (Base Hospital) i/lub policją zgodnie z prawem stanowym!",
        "Nigdy nie wpisuj parametrów, których nie zmierzyłeś („making up vitals”) - to poważne przestępstwo zawodowe i naruszenie etyki.",
      ],
    },
    rpExample: {
      title: "Zwięzły wpis ePCR po drobnej kolizji i odmowie AMA",
      dispatch: "Uczestnik kolizji parkingowej (prędkość ~10 mph) bez widocznych obrażeń odmawia transportu.",
      radio: [
        "Engine 18: „Engine 18 clearing minor TC with one patient refusal signed and witnessed by LSPD. Returning available.”",
      ],
      narrative: [
        "Wpis ePCR: „Pacjent 41 lat, A&Ox4, zaprzecza utracie przytomności, bólowi głowy/szyi/klatki. Parametry (12:15): BP 124/80, HR 78, RR 14, SpO₂ 99%. Poinformowano o możliwości opóźnionych objawów i zalecono kontakt z 911 w razie pogorszenia. Podpisano formularz AMA w obecności LSPD 1-Adam-14.”",
      ],
      rpNote: "Nawet w FiveM RP krótkie, konkretne podsumowanie ePCR z obiektywnymi faktami i podpisem świadka (LSPD/LSSD) kończy interwencję wzorowo!",
    },
    commonMistakes: [
      "Pisanie ocennych komentarzy („symulant”, „ćpun”, „niech sobie sam radzi”) zamiast faktów.",
      "Przyjęcie odmowy od osoby zdezorientowanej lub po ciężkim urazie głowy bez konsultacji.",
      "Wpisywanie niezmierzonych „normatywnych” parametrów życiowych z pamięci.",
      "Omawianie danych pacjenta ze znajomymi lub mediami (naruszenie HIPAA).",
    ],
    relatedIds: ["cat10-przekazanie-pacjenta", "cat09-zakonczenie-interwencji", "cat10-rola-firefighter-emt"],
    sourceIds: ["nhtsa_ems", "fema_nims", "safd_rp"],
  },
];
