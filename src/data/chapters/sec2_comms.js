export const SEC2_CHAPTERS = [
  {
    id: "ch-201",
    code: "201",
    groupId: "comms",
    title: "Łączność Radiowa - Clear Speech i Meldunki",
    shortTitle: "Radio (Clear Speech)",
    badge: "Łączność",
    summary: "Znaki wywoławcze, zasada Clear Speech (bez kodów 10-x), używane w SAFD kody statusu (Kod 1, 2, 3, 4, 6, 7) oraz gotowe wzory meldunków.",
    heroPhotoId: "fire_dispatch",
    tags: ["radio", "lacznosc", "clear speech", "plain text", "kod 1", "kod 2", "kod 3", "kod 4", "kod 6", "kod 7", "code 1", "code 2", "code 3", "code 4", "code 6", "code 7", "can", "mayday", "lunar", "callsign", "dispatch", "meldunki"],
    sourceIds: ["fema_nims", "usfa", "safd_rp"],
    sections: [
      {
        id: "ch-201-s1",
        title: "Zasada łączności: Clear Speech + Kody 1, 2, 3, 4, 6, 7",
        type: "alert",
        level: "info",
        alertTitle: "Czysta mowa + 6 kodów statusu",
        content: "W SAFD mówimy w Clear Speech (czystą, zrozumiałą mową po polsku, bez kodów dziesiętnych 10-x). Do szybkiego określenia priorytetu dojazdu i statusu używamy wyłącznie kodów: Kod 1, Kod 2, Kod 3, Kod 4, Kod 6 oraz Kod 7."
      },
      {
        id: "ch-201-s1b",
        title: "Złota zasada radia dla każdego (3 kroki)",
        type: "steps",
        steps: [
          { title: "Kogo wołasz", desc: "Najpierw powiedz nazwę odbiorcy (np. \"Dispatch\" albo \"Engine 46\")." },
          { title: "Kto mówi", desc: "Potem podaj swój znak (np. \"tu Rescue 1\")." },
          { title: "Krótka, jasna treść", desc: "Jedno lub dwa zdania bez zbędnych ozdobników. Zawsze poczekaj na krótkie potwierdzenie (np. \"Przyjąłem\")." },
        ]
      },
      {
        id: "ch-201-s2",
        title: "Oznaczenia radiowe jednostek (Callsigns)",
        type: "table",
        headers: ["Skrót", "Typ jednostki", "Skrót", "Typ jednostki"],
        rows: [
          ["Engine 46 (E46)", "Wóz gaśniczy (Engine)", "Battalion 15 (B15)", "Dowódca batalionu"],
          ["Ladder 7 (L7)", "Wóz drabiniasty (st.18)", "OFC ST18", "Office of the Fire Chief"],
          ["Tanker 88 (T88)", "Cysterna wodna (Tanker)", "Command ST18", "Mobilne centrum dowodzenia"],
          ["Rescue 1 (R1)", "Ciężki wóz ratowniczy", "Guardian", "Śmigłowiec Air Ops / SAR"],
          ["Squad 8 (SQ8)", "Wóz HAZMAT / Rescue Squad", "RA / Medic", "Karetka EMT (wkrótce)"],
        ]
      },
      {
        id: "ch-201-s3",
        title: "Podstawowe komunikaty Clear Speech - Kody 1, 2, 3, 4, 6, 7",
        type: "table",
        headers: ["Kod / komunikat", "Znaczenie", "Kiedy używasz"],
        rows: [
          ["Kod 1", "Dojazd rutynowy", "Zwykły przejazd bez świateł i bez syreny, zgodnie z przepisami"],
          ["Kod 2", "Dojazd pilny (bez syreny)", "Pilny dojazd priorytetowy bez syreny (ew. same światła / krótki sygnał na skrzyżowaniu)"],
          ["Kod 3", "Dojazd alarmowy", "Włączone światła błyskowe i syrena dźwiękowa (pożar, wypadek, zagrożenie życia)"],
          ["Kod 4", "Sytuacja opanowana", "Zdarzenie pod kontrolą, nie potrzeba dalszego wsparcia na miejscu"],
          ["Kod 6", "Na miejscu / w terenie", "Załoga dotarła, wysiada z pojazdu i prowadzi rozpoznanie lub działania"],
          ["Kod 7", "Przerwa na posiłek", "Jednostka chwilowo niedostępna (przerwa / posiłek)"],
          ["Przyjąłem / W służbie / Poza służbą", "Zwykła mowa (Clear Speech)", "Potwierdzenia i zwykłe komunikaty bez kodów 10-x"],
          ["MAYDAY x3", "Ratownik w zagrożeniu", "Krytyczne zagrożenie życia strażaka - natychmiastowa cisza radiowa"],
        ]
      },
      {
        id: "ch-201-s4",
        title: "Schemat zamkniętej pętli, CAN i MAYDAY",
        type: "schematic",
        schematicId: "radio_comm",
        caption: "Krótko, wyraźnie, z potwierdzeniem odbioru (read-back)"
      },
      {
        id: "ch-201-s4b",
        title: "3 ważne schematy radiowe wytłumaczone prosto",
        type: "list",
        items: [
          { label: "Size-Up 360 (pierwszy meldunek po przyjeździe)", text: "Obejdź budynek lub miejsce zdarzenia ze wszystkich 4 stron (A-B-C-D) i podaj krótko: co się pali / jaki to wypadek, jak wygląda dym, czy są zagrożeni ludzie, kto obejmuje dowodzenie (IC) i czy potrzebujesz dodatkowych wozów." },
          { label: "Meldunek CAN (krótki raport z odcinka)", text: "C - Conditions (warunki: jak wygląda ogień i dym), A - Actions (działania: co teraz robicie, np. jedna linia w kuchni), N - Needs (potrzeby: czego potrzebujecie od dowódcy, np. wentylacji lub drugiej roty)." },
          { label: "MAYDAY i LUNAR (gdy strażak jest w zagrożeniu)", text: "Mówisz 3x MAYDAY, potem LUNAR: L - lokalizacja (piętro, strona), U - jednostka (np. Engine 46), N - nazwisko, A - zadanie i zapas powietrza w PSI, R - jakie wsparcie potrzebujesz. Pozostali na kanale NATYCHMIAST milkną, wchodzi ekipa RIT i dowódca robi PAR!" },
        ]
      },
      {
        id: "ch-201-s5",
        title: "Gotowe wzory meldunków (1 klik = kopiuj)",
        type: "radio",
        items: [
          {
            label: "Potwierdzenie i wyjazd",
            text: "Dispatch, tu Engine 46. Przyjęliśmy zgłoszenie, wyjeżdżamy Kod 3 na [ulica / obiekt]."
          },
          {
            label: "Meldunek przyjazdu (Size-Up)",
            text: "Engine 46 na miejscu (Kod 6). Budynek [opis], widoczny [dym/ogień]. Wykonuję 360. Obejmuję dowodzenie jako [Nazwa] IC."
          },
          {
            label: "Meldunek CAN",
            text: "IC, tu Engine 46. Warunki: pożar w kuchni pod kontrolą. Działania: jedna linia w środku, brak poszkodowanych. Potrzeby: wentylacja od Ladder 7."
          },
          {
            label: "Alarm MAYDAY (LUNAR)",
            text: "MAYDAY, MAYDAY, MAYDAY! Engine 46, [Nazwisko], parter tylna ściana, przygnieciony elementem dachu, powietrze 1500 PSI, potrzebuję ekipy RIT.",
            note: "Natychmiastowa cisza radiowa wszystkich innych jednostek."
          },
        ]
      }
    ]
  },
  {
    id: "ch-202",
    code: "202",
    groupId: "comms",
    title: "System Dowodzenia ICS i Współpraca Służb",
    shortTitle: "ICS i Służby",
    badge: "Dowodzenie",
    summary: "Prosty model FEMA NIMS/ICS: jedna osoba dowodzi, bezpieczne przekazanie dowodzenia, strefy, ewidencja ratowników i podział ról między służbami.",
    heroPhotoId: "command_post",
    tags: ["ics", "nims", "incident commander", "ic", "transfer of command", "przekazanie dowodzenia", "safety officer", "staging", "accountability", "par", "unified command", "lspd", "lssd", "sahp", "saspr", "ems", "dispatch"],
    sourceIds: ["fema_nims", "fema_ics_forms", "osha_fire", "safd_rp"],
    sections: [
      {
        id: "ch-202-s0",
        title: "Najprostsza zasada dowodzenia",
        type: "text",
        content: [
          "Na każdej akcji musi być tylko JEDEN główny dowódca (IC). Pierwszy wóz, który dojedzie na miejsce, przejmuje dowodzenie do momentu, aż na miejscu zjawi się wyższy stopniem (np. Captain lub Battalion Chief) i wyraźnie potwierdzi na radiu przejęcie."
        ]
      },
      {
        id: "ch-202-s1",
        title: "Struktura ICS (FEMA NIMS)",
        type: "schematic",
        schematicId: "ics_structure",
        caption: "Rozbudowujesz tylko te sekcje, których faktycznie wymaga wielkość zdarzenia"
      },
      {
        id: "ch-202-s2",
        title: "Najważniejsze role i pojęcia ICS",
        type: "list",
        items: [
          { label: "Incident Commander (IC)", text: "Główny dowódca całego zdarzenia. Pierwszy wóz na miejscu (np. Engine 46) ogłasza na radiu „obejmuję dowodzenie” i prowadzi akcję do czasu, aż wyższy stopniem (np. Captain lub Battalion 15) oficjalnie przejmie IC." },
          { label: "Safety Officer", text: "Strażak lub oficer patrzący wyłącznie na bezpieczeństwo ludzi (strop, prąd, dym, zmęczenie). Ma pełne prawo zatrzymać niebezpieczny manewr niezależnie od stopnia innych." },
          { label: "Staging Area", text: "Wyznaczone bezpieczne miejsce postoju (np. ulica obok lub parking), gdzie kolejne jadące wozy czekają na zadanie. Dzięki temu pod palącym się budynkiem nie tworzy się korek i zawsze jest miejsce dla ambulansu." },
          { label: "Accountability i meldunek PAR", text: "Dowódca zapisuje na tablicy, ile osób weszło do budynku i z jakiego wozu. Na hasło PAR (np. po wybuchu, zawaleniu lub MAYDAY) każda rota melduje krótko: ilu Was jest, czy wszyscy są cali i gdzie stoicie." },
          { label: "Span of Control (3 do 7)", text: "Jeden dowódca nie może ogarniać naraz 15 osób. Bezpieczny limit to 3-7 jednostek (najlepiej 5); gdy akcji przybywa, dowódca dzieli ją na sektory (np. strona A, dach, EMT)." },
        ]
      },
      {
        id: "ch-202-s3",
        title: "Przekazywanie dowodzenia (Transfer of Command)",
        type: "schematic",
        schematicId: "transfer_command",
        caption: "Dotychczasowy IC zostaje dowódcą aż do wyraźnego potwierdzenia przejęcia na radiu"
      },
      {
        id: "ch-202-s3b",
        title: "Przykład radiowy przekazania dowodzenia",
        type: "radio",
        items: [
          {
            label: "Przekazanie IC (Engine 46 -> Battalion 15)",
            text: "Battalion 15 od Engine 46 IC: mamy pożar parteru domu, jedna linia w natarciu na stronie Alpha, trwa przeszukanie, 2 osoby w środku, hydrant podpięty. Brak poszkodowanych na zewnątrz. Przekazuję dowodzenie.",
            note: "Nowy dowódca musi wyraźnie potwierdzić na radiu: „Battalion 15 przejmuje dowodzenie”."
          },
          {
            label: "Meldunek PAR (ewidencja roty)",
            text: "IC od Engine 46: PAR - 2 osoby na parterze, linia z wodą, wszyscy bezpieczni, zapas powietrza 3000 PSI.",
            note: "Krótko i konkretnie, żeby nie blokować kanału."
          },
        ]
      },
      {
        id: "ch-202-s4b",
        title: "Wspólna praca wielu służb na jednym miejscu",
        type: "photo",
        photoId: "multi_agency_scene"
      },
      {
        id: "ch-202-s4",
        title: "Podział ról między służbami (Unified Command)",
        type: "table",
        intro: "Na dużym zdarzeniu każda służba ma własny zakres pracy. Dowódca SAFD (Battalion 15 / Command Post ST18) stoi ramię w ramię z dowódcą policji, aby decyzje nie kolidowały ze sobą.",
        headers: ["Służba", "Główna odpowiedzialność na wspólnym zdarzeniu"],
        rows: [
          ["SAFD", "Gaszenie, ratownictwo techniczne, poszukiwania, HAZMAT, ocena zagrożeń i dowodzenie ogniowe"],
          ["SAFD EMT / Ambulance", "Opieka medyczna nad pacjentami, segregacja START, punkt CCP i transport do szpitala"],
          ["LSPD / LSSD", "Blokada dróg w mieście/hrabstwie, kontrola tłumu, ewakuacja, ochrona ratowników i dochodzenie"],
          ["SAHP", "Zamknięcie i kierowanie ruchem na autostradach, pasy awaryjne oraz eskorty karetek"],
          ["SASPR", "Wsparcie na terenach parków stanowych, rezerwatów, szlaków górskich i przy pożarach lasu"],
          ["Dispatch", "Przyjmowanie 911, dysponowanie zasobów, logowanie czasów, statusów (Kod 1-7) i alarmów"],
        ]
      },
      {
        id: "ch-202-s5",
        title: "3 strefy odpowiedzialności na jednym miejscu zdarzenia",
        type: "table",
        intro: "Aby służby nie wchodziły sobie w drogę, teren dzielimy na trzy logiczne kręgi:",
        headers: ["Strefa", "Kto zarządza", "Co się w niej dzieje"],
        rows: [
          ["Strefa wewnętrzna (zagrożenia)", "SAFD (IC / Operations)", "Gaszenie pożaru, cięcie pojazdu, stabilizacja, pomiary gazowe, Hot/Warm Zone HAZMAT. Policja wchodzi tylko w wyjątkowym razie na zgodę IC."],
          ["Korytarz medyczny i CCP", "SAFD EMT / Paramedic In Charge", "Punkt Zbiórki Poszkodowanych (Casualty Collection Point), triage START, zabezpieczenie do transportu. Zawsze drożny pas wyjazdu dla karetki!"],
          ["Strefa zewnętrzna i kordon", "LSPD / LSSD / SAHP / SASPR", "Zamknięcie pasów ruchu, objazdy, odsunięcie gapiów, zabezpieczenie miejsca dla mediów i ochrony dowodów oraz doprowadzenie posiłków."],
        ]
      },
      {
        id: "ch-202-s6",
        title: "5 konkretnych wspólnych scenariuszy (Unified Command)",
        type: "table",
        headers: ["Zdarzenie", "Rola SAFD", "Rola Policji / Rangers / EMT", "Kluczowy punkt styku"],
        rows: [
          ["Pożar budynku w mieście", "Size-Up 360, linie gaśnicze, przeszukanie, wentylacja i Overhaul (Engine 46, Ladder 7).", "LSPD blokuje ulicę dla węży 5\" LDH i odsuwa gapie; Ambulance zabezpiecza lokatorów.", "Ochrona linii zasilającej przed przejechaniem aut i drożny wjazd dla kolejnych wozów."],
          ["Karambol na autostradzie", "Wóz blokujący pod kątem, stabilizacja wraków, odłączanie akumulatora i cięcie (Rescue 1).", "SAHP zamyka pasy przed miejscem zdarzenia i kieruje ruchem; EMT przejmuje rannych (MIST).", "Przekazanie bezpiecznego pasa ruchu po zakończeniu akcji i uprzątnięciu jezdni."],
          ["Poszukiwania / wypadek w górach", "Koordynacja SAR z ziemi (Rescue 1) oraz zwiad / ewakuacja z powietrza (Guardian).", "SASPR zna szlaki i blokuje wejścia turystów; LSSD wspiera patrole lądowe i kontakt z rodziną.", "Wspólne ustalenie LKP (ostatniego znanego miejsca) i lądowiska LZ 30x30 m."],
          ["Podejrzenie podpalenia / ofiara śmiertelna", "Gaszenie bez zacierania śladów (ostrożny Overhaul) i wezwanie FMO na oględziny.", "LSPD/LSSD zabezpiecza cały budynek taśmą, spisuje świadków i przejmuje dochodzenie karne.", "FMO + detektywi razem ustalają punkt wyjścia ognia i łańcuch dowodowy."],
          ["Zdarzenie masowe (MCI) / HAZMAT", "Squad 8 stawia strefy Hot/Warm/Cold i decon; Battalion 15 obejmuje IC.", "LSPD/LSSD tworzy duży kordon pod wiatr; Ambulance prowadzi segregację START i wywóz Czerwonych.", "Jedna osoba wyznaczona do kontaktu z Dispatch i wspólny punkt CCP poza chmurą."],
        ]
      },
      {
        id: "ch-202-s7",
        title: "Łączność między służbami, Stage Away i przekazanie miejsca",
        type: "alert",
        level: "warning",
        alertTitle: "Zasady wspólnego kanału i bezpieczeństwa",
        items: [
          "Stanowisko dowodzenia (Battalion 15 lub Command Post ST18) ustawia się przy dowódcy policji - twarzą w twarz szybciej rozwiązujesz konflikty stref niż przez trzy pośrednie meldunki.",
          "Przez radio używamy Clear Speech (bez skrótów niezrozumiałych dla innej służby). Gdy sytuacja dotyczy przemocy lub broni, SAFD zatrzymuje się na Stage Away i czeka na wyraźny \"Kod 4\" od LSPD/LSSD.",
          "Po zakończeniu gaszenia (Kod 4) dowódca SAFD przekazuje odpowiedzialność za pogorzelisko właścicielowi obiektu, FMO albo policji - zawsze odnotuj nazwisko przejmującego w raporcie w zakładce Raporty."
        ]
      }
    ]
  }
];
