export const SEC4_CHAPTERS = [
  {
    id: "ch-401",
    code: "401",
    groupId: "ems",
    title: "BLS - Basic Life Support (Firefighter / EMT)",
    shortTitle: "BLS / EMT (RKO, AED)",
    badge: "EMT • BLS",
    summary: "Prosty schemat oceny pacjenta (3S + c-ABCDE) dla EMT (Emergency Medical Technician), parametry RKO/AED wg AHA oraz tabela stanów nagłych.",
    heroPhotoId: "emt_paramedic_care",
    tags: ["emt", "emergency medical technician", "bls", "rko", "cpr", "aed", "abcde", "xabcde", "krwotok", "staza", "oparzenia", "udar", "fast", "zawal", "drgawki", "zatrucia", "wstrzas", "kregoslup", "nieprzytomny"],
    sourceIds: ["aha_cpr", "redcross", "nhtsa_ems"],
    sections: [
      {
        id: "ch-401-s0",
        title: "Prosta ściąga obrazkowa: RKO, AED i Staza",
        type: "schematic",
        schematicId: "cpr_quick_visual",
        caption: "3 najważniejsze rzeczy ratujące życie w jednym obrazku"
      },
      {
        id: "ch-401-s1",
        title: "Schemat oceny pacjenta: 3S + c-ABCDE",
        type: "steps",
        steps: [
          { title: "3S: Situation, Safety, Sitrep", desc: "Najpierw patrzysz dookoła: czy nie ma ruchu ulicznego, gazu, prądu lub agresji? Zakładasz rękawiczki jednorazowe i meldujesz krótko na radiu, co widzisz i czy potrzebujesz wsparcia.", photoId: "emt_paramedic_care" },
          { title: "c - Catastrophic Bleeding (masywny krwotok)", desc: "Jeśli krew sika lub szybko tworzy się duża kałuża - nie czekasz ani sekundy. Najpierw mocny ucisk na ranę, a na kończynie staza taktyczna 5-7 cm nad raną (dociągasz aż przestanie krwawić i zapisujesz godzinę!)." },
          { title: "A - Airway (drogi oddechowe)", desc: "Zawołaj pacjenta i potrząśnij lekko za ramię. Gdy nie reaguje, udrożnij drogi oddechowe (w urazie: nie odchylaj mocno głowy - wysuń żuchwę przy stabilizacji szyi)." },
          { title: "B - Breathing (oddech)", desc: "Sprawdzaj oddech przez maks. 10 sekund. Jeśli pacjent w ogóle nie oddycha albo tylko pojedynczo charczy (oddech agonalny), traktujesz to jak zatrzymanie krążenia: od razu RKO i AED!", photoId: "cpr_aed_training" },
          { title: "C - Circulation (krążenie)", desc: "Sprawdź tętno, kolor i ciepłotę skóry (blada, zimna i spocona skóra to silny znak wstrząsu lub ukrytego krwawienia wewnętrznego). Przy zatrzymanym oddechu i tlenoterapii używaj worka BVM lub maski NRB (10-15 l/min)." },
          { title: "D - Disability & E - Exposure", desc: "Sprawdź przytomność w skali AVPU (Alert - przytomny, Voice - reaguje na głos, Pain - na ból, Unresponsive - brak reakcji), źrenice i test udaru FAST. Obejrzyj ciało pod kątem ukrytych ran i szybko okryj kocem przed wychłodzeniem." },
        ]
      },
      {
        id: "ch-401-s1b",
        title: "Wywiad z pacjentem: SAMPLE i OPQRST",
        type: "table",
        intro: "Gdy pacjent jest przytomny (lub są świadkowie), te proste pytania dają lekarzowi i Paramedicowi komplet informacji.",
        headers: ["Litera", "Pytanie do pacjenta / świadka"],
        rows: [
          ["S - Signs / Symptoms", "Co dokładnie Cię boli lub co się dzieje teraz?"],
          ["A - Allergies", "Czy jesteś uczulony na jakieś leki, jedzenie lub jad owadów?"],
          ["M - Medications", "Jakie leki bierzesz na co dzień (szczególnie na serce lub rozrzedzenie krwi)?"],
          ["P - Past History", "Czy chorujesz na serce, cukrzycę, astmę lub miałeś niedawno operację?"],
          ["L - Last Oral Intake", "Kiedy i co ostatnio jadłeś lub piłeś?"],
          ["E - Events", "Co robiłeś tuż przed tym, jak to się zaczęło?"],
          ["OPQRST (przy bólu)", "Kiedy się zaczęło? Co nasila ból? Jaki jest (piekący, gniotący)? Gdzie promieniuje? Jak silny w skali 0-10?"],
        ]
      },
      {
        id: "ch-401-s2",
        title: "RKO i AED - najważniejsze liczby (AHA BLS)",
        type: "table",
        headers: ["Parametr", "Dorosły (AHA BLS)", "Uwaga praktyczna"],
        rows: [
          ["Częstość uciśnięć", "100-120 / minutę", "Równe tempo, pełna relaksacja klatki"],
          ["Głębokość uciśnięć", "5-6 cm", "Na środku klatki piersiowej"],
          ["Stosunek uciśnięć do oddechów", "30 : 2", "Gdy brak zaawansowanej drogi oddechowej"],
          ["Przerwy w uciśnięciach", "Maks. < 10 sekund", "Zmiana osoby uciskającej co ok. 2 min"],
          ["Defibrylator AED", "Jak najszybciej", "Naklej elektrody, nie dotykaj pacjenta podczas analizy/wyładowania"],
        ]
      },
      {
        id: "ch-401-s3",
        title: "Szybkie protokoły BLS",
        type: "table",
        headers: ["Stan nagły", "Co robi Firefighter / EMT (BLS)"],
        rows: [
          ["Krwawienie", "Ucisk bezpośredni -> opatrunek -> przy masywnym krwotoku kończyny: staza (zapisz godzinę!)"],
          ["Oparzenia", "Przerwij działanie ciepła, chłódź letnią wodą, jałowy suchy opatrunek, chroń przed wychłodzeniem"],
          ["Udar (FAST)", "Twarz / Ramię / Mowa / Czas - zanotuj dokładny czas ostatnich prawidłowych objawów, szybki transport"],
          ["Podejrzenie zawału", "Spokój, pozycja półsiedząca, tlen przy niskiej saturacji, monitoruj pod kątem RKO (aspiryna wg uprawnień stanu)"],
          ["Drgawki", "Chroń głowę, usuń ostre przedmioty, nic do ust; po ataku oceń oddech i pozycję boczną"],
          ["Uraz kręgosłupa", "Stabilizacja osiowa (MILS), kołnierz zgodnie z protokołem, delikatne przeniesienie"],
          ["Zatrucie / przedawkowanie", "Sprawdź bezpieczeństwo i oddech; wsparcie wentylacji BVM, nalokson donosowo tylko jeśli dopuszcza protokół EMT"],
          ["Wstrząs", "Zatamuj krwawienie, ułóż wygodnie, okryj kocem termicznym, szybkie przekazanie ALS / transport"],
        ]
      },
      {
        id: "ch-401-s3b",
        title: "Stany nagłe w terenie: pozycja boczna, zadławienie, hipotermia i udar cieplny",
        type: "table",
        intro: "Praktyczne czynności ratujące życie przed dojazdem ambulansu lub wsparcia ALS:",
        headers: ["Sytuacja", "Kiedy stosujesz", "Dokładne postępowanie BLS"],
        rows: [
          ["Pozycja boczna bezpieczna", "Pacjent nieprzytomny, ale prawidłowo oddycha i nie ma podejrzenia urazu kręgosłupa.", "Ułóż na boku z głową lekko odchyloną do tyłu (drogi oddechowe otwarte, wymioty nie zaleją płuc) i sprawdzaj oddech co minutę."],
          ["Zadławienie (przytomny dorosły)", "Chwyta się za szyję, nie może mówić, kaszleć ani nabrać powietrza.", "Zrób 5 energicznych uderzeń między łopatki, a jeśli nie pomaga - 5 uciśnięć nadbrzusza (rękoczyn Heimlicha). Powtarzaj do skutku; przy utracie przytomności zacznij RKO."],
          ["Hipotermia (wychłodzenie)", "Długi pobyt w zimnej wodzie/górach, drżenie lub splątanie, zimna skóra.", "Przenieś bardzo delikatnie (ryzyko arytmii), zdejmij mokre ubranie, okryj suchym kocem i kocem termicznym, ogrzewaj powoli (bez gorącej wody na skórę)."],
          ["Udar cieplny (przegrzanie)", "Praca w upale/pożarze lasu, gorąca zaczerwieniona skóra, zawroty głowy lub utrata przytomności.", "Natychmiast przenieś w cień, rozluźnij strój/bojówkę, chłodź kark, pachy i pachwiny zimnymi okładami, monitoruj przytomność AVPU i wezwij ALS."],
        ]
      },
      {
        id: "ch-401-s4",
        title: "Ważne - zakres uprawnień",
        type: "alert",
        level: "info",
        alertTitle: "Granica BLS vs ALS",
        content: "Strażak/EMT nie wykonuje intubacji, wkłuć dożylnych (IV/IO) ani nie podaje zaawansowanych leków kardiologicznych. To domena ról Paramedic (Paramedic In Charge, Certyfikowany Paramedic, Firefighter/Paramedic) - patrz rozdział 402."
      }
    ]
  },
  {
    id: "ch-402",
    code: "402",
    groupId: "ems",
    title: "ALS - Advanced Life Support (Paramedic) & Triage",
    shortTitle: "ALS, Triage START, MIST",
    badge: "EMT • ALS",
    summary: "Czytelny podział EMT (Emergency Medical Technician) vs Paramedic wg NHTSA, kolory segregacji masowej START oraz schemat przekazania pacjenta MIST.",
    heroPhotoId: "cpr_aed_training",
    tags: ["als", "paramedic", "emt", "nhtsa", "triage", "start", "mci", "segregacja", "mist", "sample", "pcr", "epcr", "przekazanie pacjenta"],
    sourceIds: ["nhtsa_ems", "aha_cpr", "fema_nims"],
    sections: [
      {
        id: "ch-402-s1",
        title: "EMT (BLS) vs Paramedic (ALS)",
        type: "table",
        headers: ["Obszar", "Firefighter / EMT (BLS)", "Certyfikowany Paramedic / FF-Paramedic (ALS)"],
        rows: [
          ["Drogi oddechowe", "Udrożnienie ręczne, rurki OPA/NPA, tlen, BVM", "Wszystko z BLS + intubacja, zaawansowane drogi"],
          ["Krążenie i leki", "RKO, AED, tamowanie krwotoków, wybrane leki wg stanu (np. tlen, nalokson IN)", "Wkłucia IV/IO, monitor EKG, defibrylacja ręczna, leki ratunkowe (ACLS)"],
          ["Decyzje kliniczne", "Stabilizacja i szybkie wezwanie ALS / transport", "Prowadzenie procedur ALS pod nadzorem Paramedic In Charge / dyrektora medycznego"],
        ]
      },
      {
        id: "ch-402-s1b",
        title: "Segregacja medyczna w praktyce (MCI / START)",
        type: "photo",
        photoId: "ems_triage_drill"
      },
      {
        id: "ch-402-s2",
        title: "Segregacja medyczna START (krok po kroku, maks. 30 s na osobę)",
        type: "table",
        intro: "Gdy rannych jest wielu (np. wypadek autobusu), nie leczysz pierwszej osoby przez 10 minut! Najpierw głośno krzyczysz: „Kto może chodzić, niech podejdzie tutaj!” (to są Zieloni). Pozostałych oceniasz po kolei w 30 sekund regułą 30 - 2 - Can Do.",
        headers: ["Kolor", "Priorytet", "Krótki opis i szybki test"],
        rows: [
          ["Zielony", "Minimalny (Chodzi)", "Szedł sam po wezwaniu. Zbierz w jednym bezpiecznym miejscu z dala od drogi i wraków."],
          ["Żółty", "Opóźniony (Delayed)", "Nie chodzi, ale oddycha spokojnie (<30/min), nawrót krwi w paznokciu <=2 s i wykonuje proste polecenia."],
          ["Czerwony", "Natychmiastowy (Immediate)", "Zagrożenie życia: oddech >30/min, nawrót >2 s / brak tętna na nadgarstku albo nie spełnia poleceń. Jedzie PIERWSZY."],
          ["Czarny", "Oczekujący / Zgon (Deceased)", "Nie oddycha mimo ręcznego udrożnienia dróg oddechowych. Nie zatrzymujesz się przy nim - ratujesz żywych."],
        ]
      },
      {
        id: "ch-402-s3",
        title: "Przekazanie pacjenta (MIST) i raport (PCR)",
        type: "list",
        items: [
          { label: "M - Mechanizm", text: "Co się stało (np. zderzenie boczne 60 km/h, upadek z 4 metrów, pożar w zamkniętym garażu)." },
          { label: "I - Urazy", text: "Jakie obrażenia i objawy zauważyłeś (np. złamanie uda, ból klatki, oparzenie twarzy)." },
          { label: "S - Stan / parametry", text: "Przytomność (AVPU), częstość oddechu, tętno, saturacja SpO2 oraz czy stan się poprawia czy pogarsza." },
          { label: "T - Terapia i raport PCR", text: "Co zrobiłeś i o której (tlen 15 l/min, staza 14:20, AED 1 wyładowanie, kołnierz). Wszystkie te dane razem z danymi pacjenta wpisujesz do raportu PCR w systemie raportów SOP." },
        ]
      },
      {
        id: "ch-402-s4",
        title: "2 gotowe przykłady przekazania MIST (kopiuj)",
        type: "radio",
        items: [
          {
            label: "Przekazanie po wypadku (MVC)",
            text: "Pacjent po zderzeniu bocznym, kierowca w pasach. Podejrzenie urazu szyi i barku, przytomny, SpO2 97%, tętno 102. Założono kołnierz SMR i tlen 10 l/min o 18:40."
          },
          {
            label: "Przekazanie po zatrzymaniu krążenia",
            text: "Mężczyzna znaleziony bez oddechu przy sklepie, brak reakcji. Rozpoczęto RKO 100-120/min o 20:12, podłączono AED - 1 wyładowanie, trwa dalsza resuscytacja."
          },
        ]
      }
    ]
  }
];
