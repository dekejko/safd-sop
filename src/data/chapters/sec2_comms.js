export const SEC2_CHAPTERS = [
  {
    id: "ch-201",
    code: "201",
    groupId: "comms",
    title: "Łączność Radiowa, Oznaczenia i Kody",
    shortTitle: "Radio i Kody",
    badge: "Łączność",
    summary: "Znaki wywoławcze (wzór DOSARP), podstawowe kody 10-x i kody reakcji, zasada Plain Text (FEMA NIMS) oraz gotowe meldunki do kopiowania.",
    heroPhotoId: "fire_dispatch",
    tags: ["radio", "lacznosc", "kody", "10-4", "10-7", "10-8", "10-20", "10-97", "code 0", "code 2", "code 3", "code 4", "can", "mayday", "lunar", "callsign", "dispatch", "plain text"],
    sourceIds: ["fema_nims", "usfa", "safd_rp"],
    sections: [
      {
        id: "ch-201-s1",
        title: "Plain Text czy kody? (Zasada USA)",
        type: "alert",
        level: "info",
        alertTitle: "Ważne - nie wszystkie służby używają tych samych kodów",
        content: "FEMA NIMS zaleca używanie jasnego języka (Plain Text / Plain Language) podczas akcji z wieloma służbami. Kody 10-x i Code poniżej to praktyczne uproszczenie FiveM RP (wzorowane na LSFD / DOSARP) - dostosuj je do regulaminu swojego serwera."
      },
      {
        id: "ch-201-s1b",
        title: "Złota zasada radia dla każdego (3 kroki)",
        type: "steps",
        steps: [
          { title: "Kogo wołasz", desc: "Najpierw powiedz nazwę odbiorcy (np. \"Dispatch\" albo \"Engine 18\")." },
          { title: "Kto mówi", desc: "Potem podaj swój znak (np. \"tu Rescue 18\")." },
          { title: "Krótka, jasna treść", desc: "Jedno lub dwa zdania bez zbędnych ozdobników. Zawsze poczekaj na krótkie potwierdzenie (np. 10-4)." },
        ]
      },
      {
        id: "ch-201-s2",
        title: "Oznaczenia radiowe jednostek (Callsigns)",
        type: "table",
        headers: ["Skrót", "Typ jednostki", "Skrót", "Typ jednostki"],
        rows: [
          ["E18", "Engine (wóz gaśniczy)", "B18", "Battalion Chief (dowódca)"],
          ["T18", "Truck / Ladder (drabina)", "CM18", "Command Vehicle (sztab)"],
          ["LF18", "Light Force (Truck + Engine)", "BP18", "Brush Patrol (terenowy)"],
          ["TF18", "Task Force (LF + Engine)", "WT18", "Water Tender (cysterna)"],
          ["R18 / HR18", "Rescue / Heavy Rescue", "HM18", "HazMat Unit (chemiczny)"],
          ["RA18 / M18", "Ambulans / Paramedic", "FIRE1", "Śmigłowiec / Air Ops"],
        ]
      },
      {
        id: "ch-201-s3",
        title: "Najczęściej używane kody radiowe",
        type: "table",
        headers: ["Kod", "Znaczenie", "Kiedy używasz"],
        rows: [
          ["10-4", "Zrozumiano / Przyjąłem", "Krótkie potwierdzenie komunikatu"],
          ["10-7", "Poza służbą (Out of Service)", "Zejście ze służby, awaria lub serwis wozu"],
          ["10-8", "W służbie / Dostępny", "Gotowość do przyjęcia wezwania"],
          ["10-20", "Lokalizacja", "Pytanie lub podanie dokładnego położenia"],
          ["10-97", "Na miejscu (On Scene)", "Dojazd pierwszego lub kolejnego wozu na miejsce"],
          ["Code 0", "Ratownik w krytycznym zagrożeniu", "Natychmiastowa cisza radiowa i pełne wsparcie"],
          ["Code 2", "Dojazd bez sygnałów", "Zwykły przejazd z zachowaniem przepisów ruchu"],
          ["Code 3", "Dojazd alarmowy", "Światła i syreny aktywne, zachowaj ostrożność"],
          ["Code 4", "Sytuacja opanowana", "Brak potrzeby dalszych posiłków na miejscu"],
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
            text: "Dispatch, tu Engine 18. Przyjęliśmy zgłoszenie, wyjeżdżamy Code 3 na [ulica / obiekt]."
          },
          {
            label: "Meldunek przyjazdu (Size-Up)",
            text: "Engine 18 na miejscu (10-97). Budynek [opis], widoczny [dym/ogień]. Wykonuję 360. Obejmuję dowodzenie jako [Nazwa] IC."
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
        intro: "Nie każda służba istnieje na każdym serwerze FiveM. Dostosuj podział do regulaminu serwera.",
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
