export const SEC4_CHAPTERS = [
  {
    id: "ch-401",
    code: "401",
    groupId: "ems",
    title: "BLS - Basic Life Support (Firefighter / EMT)",
    shortTitle: "BLS / EMT (RKO, AED)",
    badge: "EMS • BLS",
    summary: "Prosty schemat oceny pacjenta (3S + c-ABCDE, wzór DOSARP 301), parametry RKO/AED wg AHA oraz skrótowa tabela najczęstszych stanów nagłych.",
    heroPhotoId: "emt_paramedic_care",
    tags: ["ems", "bls", "emt", "rko", "cpr", "aed", "abcde", "xabcde", "krwotok", "staza", "oparzenia", "udar", "fast", "zawal", "drgawki", "zatrucia", "wstrzas", "kregoslup", "nieprzytomny"],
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
          { title: "3S: Situation, Safety, Sitrep", desc: "Oceń bezpieczeństwo własne, miejsce zdarzenia i załóż rękawiczki/PPE. Wezwij wsparcie, jeśli jest potrzebne.", photoId: "emt_paramedic_care" },
          { title: "c - Catastrophic Bleeding", desc: "Sprawdź i natychmiast zatamuj masywny krwotok (ucisk bezpośredni, opatrunek, staza taktyczna 5-7 cm nad raną)." },
          { title: "A - Airway (Drogi oddechowe)", desc: "Oceń przytomność. Udrożnij drogi oddechowe (w urazie: stabilizacja głowy i wysunięcie żuchwy)." },
          { title: "B - Breathing (Oddech)", desc: "Oceń obecność, częstość i jakość oddechu. Chrapliwy lub brak oddechu u nieprzytomnego = natychmiastowe RKO i AED.", photoId: "cpr_aed_training" },
          { title: "C - Circulation (Krążenie)", desc: "Sprawdź tętno, nawrót kapilarny, skórę (blada/zimna = możliwy wstrząs)." },
          { title: "D - Disability & E - Exposure", desc: "Stan świadomości (AVPU), źrenice, test udaru FAST. Obejrzyj urazy od głowy do stóp i okryj przed wychłodzeniem." },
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
        title: "Szybkie protokoły BLS (skrót)",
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
    badge: "EMS • ALS",
    summary: "Czytelny podział EMT vs Paramedic wg NHTSA, kolory segregacji masowej START oraz schemat przekazania pacjenta MIST.",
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
        title: "Segregacja medyczna START (zdarzenia masowe MCI)",
        type: "table",
        intro: "Szybka ocena wielu poszkodowanych na podstawie chodzenia, oddechu, nawrotu kapilarnego/tętna i wykonywania poleceń (RPM).",
        headers: ["Kolor", "Priorytet", "Krótki opis"],
        rows: [
          ["Zielony", "Minimalny (Chodzi)", "Lekkie urazy, chodzi o własnych siłach -> strefa bezpieczna"],
          ["Żółty", "Opóźniony (Delayed)", "Nie chodzi, ale stabilny oddech (<30/min), tętno OK i spełnia polecenia"],
          ["Czerwony", "Natychmiastowy (Immediate)", "Zagrożenie życia: brak lub >30 oddechów/min, zła perfuzja lub brak reakcji na polecenia"],
          ["Czarny", "Oczekujący / Zgon (Deceased)", "Brak oddechu mimo udrożnienia dróg oddechowych (zasób kierujesz do żywych)"],
        ]
      },
      {
        id: "ch-402-s3",
        title: "Przekazanie pacjenta (MIST) i dokumentacja (PCR)",
        type: "list",
        items: [
          { label: "M - Mechanizm", text: "Co się stało (np. zderzenie boczne, upadek z wysokości, pożar w zamkniętym pokoju)." },
          { label: "I - Urazy", text: "Jakie obrażenia i objawy zauważyłeś." },
          { label: "S - Stan / parametry", text: "Przytomność, oddech, tętno, zmiany w czasie." },
          { label: "T - Terapia i czas", text: "Co zostało zrobione (tlen, staza, AED, leki) i o której godzinie. Uzupełnij raport PCR/ePCR lub w Narzędziach (MIST)." },
        ]
      }
    ]
  }
];
