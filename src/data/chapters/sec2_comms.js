export const SEC2_CHAPTERS = [
  {
    id: "ch-201",
    code: "201",
    groupId: "comms",
    title: "Łączność Radiowa - Clear Speech i Meldunki",
    shortTitle: "Radio (Clear Speech)",
    badge: "Łączność",
    summary: "Znaki wywoławcze, zasada Clear Speech (bez żadnych kodów radiowych), struktura meldunku oraz gotowe wzory do kopiowania.",
    heroPhotoId: "fire_dispatch",
    tags: ["radio", "lacznosc", "clear speech", "plain text", "can", "mayday", "lunar", "callsign", "dispatch", "meldunki"],
    sourceIds: ["fema_nims", "usfa", "safd_rp"],
    sections: [
      {
        id: "ch-201-s1",
        title: "Zasada bezwzględna: tylko Clear Speech",
        type: "alert",
        level: "info",
        alertTitle: "Bez kodów radiowych!",
        content: "W SAFD używamy wyłącznie Clear Speech (czystej, zrozumiałej mowy po polsku) - ZERO kodów dziesiętnych ani liczbowych. Dzięki temu każdy strażak i inne służby rozumieją meldunek od razu, bez zgadywania i bez tabelki w ręku."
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
        title: "Podstawowe komunikaty Clear Speech",
        type: "table",
        headers: ["Co mówisz", "Kiedy używasz"],
        rows: [
          ["\"Przyjąłem\" / \"Zrozumiano\"", "Krótkie potwierdzenie komunikatu"],
          ["\"W służbie, dostępny\"", "Gotowość do przyjęcia wezwania"],
          ["\"Poza służbą\"", "Zejście ze służby, tankowanie, awaria lub serwis wozu"],
          ["\"Wyjeżdżamy alarmowo na sygnałach\"", "Wyjazd z włączonymi światłami i syrenami"],
          ["\"Jedziemy bez sygnałów\"", "Zwykły dojazd z zachowaniem przepisów ruchu"],
          ["\"Na miejscu zdarzenia\"", "Dojazd pierwszego lub kolejnego wozu na miejsce"],
          ["\"Sytuacja opanowana\"", "Nie potrzeba już dodatkowych posiłków"],
          ["\"Wracamy do remizy\"", "Zakończenie akcji i powrót do bazy"],
          ["\"MAYDAY, MAYDAY, MAYDAY!\"", "Ratownik w krytycznym zagrożeniu - natychmiastowa cisza radiowa"],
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
            text: "Dispatch, tu Engine 18. Przyjęliśmy zgłoszenie, wyjeżdżamy alarmowo na sygnałach na [ulica / obiekt]."
          },
          {
            label: "Meldunek przyjazdu (Size-Up)",
            text: "Engine 18 na miejscu. Budynek [opis], widoczny [dym/ogień]. Wykonuję 360. Obejmuję dowodzenie jako [Nazwa] IC."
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
