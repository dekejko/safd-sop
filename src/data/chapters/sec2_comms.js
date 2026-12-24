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
          { title: "Kogo wołasz", desc: "Najpierw powiedz nazwę odbiorcy (np. \"Dispatch\" albo \"Engine 18\")." },
          { title: "Kto mówi", desc: "Potem podaj swój znak (np. \"tu Rescue 18\")." },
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
          ["Squad 8 (SQ8)", "Wóz HazMat / Rescue Squad", "RA / Medic", "Karetka EMS (wkrótce)"],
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
        id: "ch-201-s5",
        title: "Gotowe wzory meldunków (1 klik = kopiuj)",
        type: "radio",
        items: [
          {
            label: "Potwierdzenie i wyjazd",
            text: "Dispatch, tu Engine 18. Przyjęliśmy zgłoszenie, wyjeżdżamy Kod 3 na [ulica / obiekt]."
          },
          {
            label: "Meldunek przyjazdu (Size-Up)",
            text: "Engine 18 na miejscu (Kod 6). Budynek [opis], widoczny [dym/ogień]. Wykonuję 360. Obejmuję dowodzenie jako [Nazwa] IC."
          },
          {
            label: "Meldunek CAN",
            text: "IC, tu Engine 18. Warunki: pożar w kuchni pod kontrolą. Działania: jedna linia w środku, brak poszkodowanych. Potrzeby: wentylacja od Truck 18."
          },
          {
            label: "Alarm MAYDAY (LUNAR)",
            text: "MAYDAY, MAYDAY, MAYDAY! Engine 18, [Nazwisko], parter tylna ściana, przygnieciony elementem dachu, powietrze 1500 PSI, potrzebuję ekipy RIT.",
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
        title: "Najważniejsze role i pojęcia",
        type: "list",
        items: [
          { label: "Incident Commander (IC)", text: "Dowódca całego zdarzenia. Pierwszy oficer lub dowódca pierwszego wozu obejmuje IC do momentu przejęcia przez wyższego stopniem." },
          { label: "Safety Officer", text: "Pilnuje bezpieczeństwa ratowników i ma prawo natychmiast wstrzymać niebezpieczne działania." },
          { label: "Staging Area", text: "Wyznaczona strefa wyczekiwania w bezpiecznej odległości, gdzie dodatkowe wozy czekają na przydział zadań (brak zatoru pod obiektem)." },
          { label: "Accountability / PAR", text: "Ewidencja wszystkich ratowników w strefie zagrożenia. Na hasło PAR każda rota melduje stan osobowy." },
          { label: "Span of Control", text: "Jeden dowódca powinien kierować maksymalnie 3-7 jednostkami (optymalnie 5)." },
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
        id: "ch-202-s4b",
        title: "Wspólna praca wielu służb na jednym miejscu",
        type: "photo",
        photoId: "multi_agency_scene"
      },
      {
        id: "ch-202-s4",
        title: "Podział ról między służbami (Unified Command)",
        type: "table",
        intro: "Zakres współpracy dostosowuje się do aktualnie dostępnych na miejscu jednostek i agencji stanu San Andreas.",
        headers: ["Służba", "Główna odpowiedzialność na wspólnym zdarzeniu"],
        rows: [
          ["SAFD", "Gaszenie, ratownictwo techniczne, poszukiwania, ocena zagrożeń i dowodzenie ogniowe"],
          ["EMS (jeśli osobno)", "Opieka medyczna nad pacjentami, triage START, transport do szpitala"],
          ["LSPD / LSSD", "Blokada dróg w mieście/hrabstwie, kontrola tłumu, ewakuacja, dochodzenie"],
          ["SAHP", "Zamknięcie i kierowanie ruchem na autostradach oraz eskorty"],
          ["SASPR", "Wsparcie na terenach parków stanowych, rezerwatów, szlaków górskich i przy pożarach lasu"],
          ["Dispatch", "Przyjmowanie 911, dysponowanie zasobów, logowanie czasów i alarmów"],
        ]
      }
    ]
  }
];
