import React from "react";

export const SCHEMATICS_CATALOG = [
  { id: "fire_triangle", title: "Trójkąt spalania", category: "Fizyka pożaru", desc: "Trzy podstawowe czynniki niezbędne do powstania i podtrzymania ognia." },
  { id: "fire_tetrahedron", title: "Czworościan spalania", category: "Fizyka pożaru", desc: "Czwarty element: niezakłócona łańcuchowa reakcja chemiczna." },
  { id: "ics_structure", title: "Struktura Incident Command System (ICS / NIMS)", category: "Dowodzenie", desc: "Standardowa architektura FEMA NIMS: IC, Command Staff i 4 sekcje General Staff." },
  { id: "scba_diagram", title: "Budowa aparatu SCBA i systemu PASS", category: "Wyposażenie", desc: "Główne podzespoły aparatu ochrony dróg oddechowych i alarmu bezruchu." },
  { id: "ppe_diagram", title: "Wyposażenie osobiste strażaka (PPE / Turnout Gear)", category: "Wyposażenie", desc: "Kompletny zestaw ochrony indywidualnej zgodny z koncepcją NFPA 1971 / 1970." },
  { id: "hazmat_zones", title: "Podział miejsca zdarzenia i strefy HazMat", category: "HazMat", desc: "Strefa gorąca (wykluczenia), ciepła (dekontaminacji) i zimna (wsparcia) z uwzględnieniem wiatru." },
  { id: "nfpa_704", title: "System NFPA 704 (Fire Diamond)", category: "HazMat", desc: "Znaczenie pól kolorystycznych, skali 0-4 oraz symboli specjalnych." },
  { id: "apparatus_types", title: "Rodzaje i zadania pojazdów SAFD", category: "Flota", desc: "Podział ról: Engine, Truck/Ladder, Rescue, Wildland, EMS, Command i HazMat." },
  { id: "incident_flow", title: "Schemat organizacji interwencji", category: "Operacje", desc: "Pełny cykl działań SAFD od zgłoszenia 911 do raportu końcowego." },
  { id: "transfer_command", title: "Przekazywanie dowodzenia (Transfer of Command)", category: "Dowodzenie", desc: "Bezpieczne przejęcie funkcji IC od pierwszej jednostki przez Battalion Chief." },
  { id: "size_up_receo", title: "Ocena miejsca zdarzenia (Size-Up 360° & RECEO-VS)", category: "Taktyka", desc: "Kolejność priorytetów taktycznych przy pożarach budynków." },
  { id: "radio_comm", title: "Schemat komunikacji radiowej (Zamknięta pętla / CAN)", category: "Łączność", desc: "Model wywołania, potwierdzenia, meldunku CAN i procedury MAYDAY LUNAR." },
  { id: "mvc_scene", title: "Organizacja zabezpieczenia wypadku drogowego", category: "Ratownictwo", desc: "Ustawienie wozu blokującego (blocking), strefy pracy, stabilizacja i ścieżka EMS." },
  { id: "lces_wildland", title: "System bezpieczeństwa LCES & Współpraca służb", category: "Wildland / ICS", desc: "Zasady LCES (CAL FIRE / NWCG) oraz Unified Command dla wielu agencji." },
  { id: "car_anatomy_extrication", title: "Słupki samochodu (A-B-C-D), poduszki i gdzie ciąć", category: "Wypadki drogowe", desc: "Prosty schemat boczny auta: słupki A, B, C, D, strefy poduszek SRS i zasada Peel & Peek." },
  { id: "car_battery_disconnect", title: "Akumulatory (12V i EV) - gdzie są i jak odłączyć", category: "Wypadki / EV", desc: "4 typowe miejsca akumulatora 12V, bateria HV w EV oraz kolejność odpinania minus-plus." },
  { id: "fire_hoses_types", title: "Rodzaje węży pożarniczych (W-25, W-52, W-75, W-110)", category: "Gaśnictwo", desc: "Porównanie średnic W-25, W-52 (\"pięćdziesiątka\"), W-75 i W-110 (\"setka\") oraz przepływ wody." },
  { id: "hydrant_pass_guide", title: "Hydranty (GTA 5 / SA) i gaśnica P.A.S.S.", category: "Gaśnictwo", desc: "Jak działają hydranty w realiach GTA 5 oraz 4 obrazkowe kroki użycia gaśnicy." },
  { id: "building_sides_abcd", title: "Strony budynku A-B-C-D i strefa zawalenia", category: "Pożary budynków", desc: "Jak nazywamy ściany budynku w meldunku radiowym oraz gdzie ustawić Engine i Truck." },
  { id: "cpr_quick_visual", title: "Prosta ściąga: RKO, AED i Staza", category: "EMS / Pierwsza pomoc", desc: "Parametry ucisków RKO, miejsca naklejenia elektrod AED oraz zasady zakładania stazy." },
];

function SvgFrame({ title, subtitle, children }) {
  return (
    <svg
      viewBox="0 0 820 420"
      className="w-full h-auto block rounded-2xl bg-[#110a0c] border border-white/10"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="safdRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id="safdGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5d76e" />
          <stop offset="100%" stopColor="#b8902a" />
        </linearGradient>
        <marker id="arr" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#e5c158" />
        </marker>
      </defs>
      <rect x="0" y="0" width="820" height="420" fill="#110a0c" />
      <rect x="0" y="0" width="820" height="50" fill="#1f0d11" />
      <line x1="0" y1="50" x2="820" y2="50" stroke="#e5c158" strokeOpacity="0.45" strokeWidth="1.5" />
      <text x="24" y="25" fill="#e5c158" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">{title}</text>
      <text x="24" y="42" fill="#d1d5db" fontSize="11" fontFamily="Inter, sans-serif">{subtitle}</text>
      <text x="796" y="31" textAnchor="end" fill="#fca5a5" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">SAFD • ST. 18</text>
      {children}
    </svg>
  );
}

export function FireSchematicSvg({ id }) {
  switch (id) {
    case "fire_triangle":
      return (
        <SvgFrame title="TRÓJKĄT SPALANIA" subtitle="Usunięcie dowolnego z trzech elementów powoduje przerwanie procesu spalania">
          <polygon points="410,92 225,355 595,355" fill="rgba(220,38,38,0.14)" stroke="#ef4444" strokeWidth="4" strokeLinejoin="round" />
          <polygon points="410,145 280,330 540,330" fill="rgba(229,193,88,0.08)" stroke="#e5c158" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="410" y="270" textAnchor="middle" fill="#fde68a" fontSize="22" fontWeight="900">OGIEŃ</text>
          <text x="410" y="293" textAnchor="middle" fill="#d1d5db" fontSize="11">Spalanie trwa przy</text>
          <text x="410" y="308" textAnchor="middle" fill="#d1d5db" fontSize="11">obecności wszystkich 3</text>
          <rect x="330" y="68" width="160" height="44" rx="10" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
          <text x="410" y="88" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">CIEPŁO (HEAT)</text>
          <text x="410" y="103" textAnchor="middle" fill="#fee2e2" fontSize="10">Usunięcie = chłodzenie wodą</text>
          <rect x="85" y="330" width="210" height="52" rx="10" fill="#b45309" stroke="#fde68a" strokeWidth="1.5" />
          <text x="190" y="352" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">PALIWO (FUEL)</text>
          <text x="190" y="369" textAnchor="middle" fill="#fef3c7" fontSize="10">Drewno, gazy, paliwa, tworzywa</text>
          <rect x="525" y="330" width="210" height="52" rx="10" fill="#0369a1" stroke="#bae6fd" strokeWidth="1.5" />
          <text x="630" y="352" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">TLEN (OXYGEN)</text>
          <text x="630" y="369" textAnchor="middle" fill="#e0f2fe" fontSize="10">Zwykle &gt;16% O₂ • piana / CO₂</text>
        </SvgFrame>
      );

    case "fire_tetrahedron":
      return (
        <SvgFrame title="CZWOROŚCIAN SPALANIA" subtitle="Nowoczesny model spalania płomieniowego - 4 współzależne elementy">
          <g transform="translate(260,80)">
            <polygon points="150,20 20,250 280,250" fill="rgba(220,38,38,0.16)" stroke="#f87171" strokeWidth="3" />
            <polygon points="150,20 280,250 150,185" fill="rgba(229,193,88,0.15)" stroke="#e5c158" strokeWidth="2" />
            <line x1="20" y1="250" x2="150" y2="185" stroke="#e5c158" strokeWidth="2" strokeDasharray="5 4" />
            <text x="95" y="185" textAnchor="middle" fill="#fecaca" fontSize="13" fontWeight="800">PALIWO</text>
            <text x="205" y="185" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="800">TLEN</text>
            <text x="150" y="110" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">CIEPŁO</text>
            <text x="150" y="232" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="800">REAKCJA ŁAŃCUCHOWA</text>
          </g>
          <rect x="40" y="110" width="210" height="58" rx="10" fill="#1e1214" stroke="#ef4444" strokeWidth="1.5" />
          <text x="55" y="133" fill="#fca5a5" fontSize="11" fontWeight="800">1. Chłodzenie</text>
          <text x="55" y="151" fill="#d1d5db" fontSize="10.5">Obniżenie temperatury (woda).</text>
          <rect x="40" y="186" width="210" height="58" rx="10" fill="#1e1214" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="55" y="209" fill="#fde68a" fontSize="11" fontWeight="800">2. Odcięcie paliwa</text>
          <text x="55" y="227" fill="#d1d5db" fontSize="10.5">Zakręcenie zaworu, pas ppoż.</text>
          <rect x="570" y="110" width="210" height="58" rx="10" fill="#1e1214" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="585" y="133" fill="#bae6fd" fontSize="11" fontWeight="800">3. Tłumienie / izolacja tlenu</text>
          <text x="585" y="151" fill="#d1d5db" fontSize="10.5">Piana gaśnicza, CO₂, koc.</text>
          <rect x="570" y="186" width="210" height="58" rx="10" fill="#1e1214" stroke="#a855f7" strokeWidth="1.5" />
          <text x="585" y="209" fill="#e9d5ff" fontSize="11" fontWeight="800">4. Inhibicja chemiczna</text>
          <text x="585" y="227" fill="#d1d5db" fontSize="10.5">Proszek ABC / środki czyste.</text>
        </SvgFrame>
      );

    case "ics_structure":
      return (
        <SvgFrame title="STRUKTURA INCIDENT COMMAND SYSTEM (ICS / NIMS)" subtitle="Skalowalny model FEMA: jedna osoba = jeden przełożony (Unity of Command)">
          <rect x="295" y="76" width="230" height="54" rx="10" fill="url(#safdRed)" stroke="#e5c158" strokeWidth="2" />
          <text x="410" y="99" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="900">INCIDENT COMMANDER (IC)</text>
          <text x="410" y="117" textAnchor="middle" fill="#fde68a" fontSize="10">Dowódca Zdarzenia / Unified Command</text>

          <line x1="410" y1="130" x2="410" y2="230" stroke="#e5c158" strokeWidth="2" />
          <line x1="150" y1="176" x2="670" y2="176" stroke="#e5c158" strokeWidth="1.5" strokeDasharray="5 3" />

          <rect x="50" y="152" width="170" height="46" rx="8" fill="#2a1619" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="135" y="172" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800">SAFETY OFFICER</text>
          <text x="135" y="187" textAnchor="middle" fill="#d1d5db" fontSize="9.5">Bezpieczeństwo ratowników</text>

          <rect x="600" y="152" width="170" height="46" rx="8" fill="#2a1619" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="685" y="172" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="800">PIO / LIAISON</text>
          <text x="685" y="187" textAnchor="middle" fill="#d1d5db" fontSize="9.5">Media i łączność z agencjami</text>

          <line x1="115" y1="230" x2="705" y2="230" stroke="#e5c158" strokeWidth="2" />
          {[
            { x: 30, t: "OPERATIONS", s: "Działania taktyczne\n(Division / Group)", c: "#ef4444" },
            { x: 225, t: "PLANNING", s: "Plan akcji (IAP),\nzasoby i sytuacja", c: "#3b82f6" },
            { x: 420, t: "LOGISTICS", s: "Łączność, sprzęt,\nwoda, Rehab, EMS", c: "#f59e0b" },
            { x: 615, t: "FINANCE / ADMIN", s: "Koszty, czas pracy,\ndokumentacja", c: "#10b981" },
          ].map((b) => (
            <g key={b.t}>
              <line x1={b.x + 87} y1="230" x2={b.x + 87} y2="255" stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />
              <rect x={b.x} y="258" width="175" height="68" rx="10" fill="#1c1114" stroke={b.c} strokeWidth="2" />
              <text x={b.x + 87} y="281" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">{b.t}</text>
              {b.s.split("\n").map((ln, i) => (
                <text key={i} x={b.x + 87} y={299 + i * 14} textAnchor="middle" fill="#d1d5db" fontSize="10">{ln}</text>
              ))}
            </g>
          ))}
          <rect x="30" y="346" width="760" height="44" rx="8" fill="#1a1214" stroke="rgba(255,255,255,0.14)" />
          <text x="410" y="372" textAnchor="middle" fill="#e5c158" fontSize="11" fontWeight="700">
            Rozpiętość kierowania (Span of Control): optymalnie 1 dowódca : 3-7 podwładnych (celowo 5)
          </text>
        </SvgFrame>
      );

    case "scba_diagram":
      return (
        <SvgFrame title="BUDOWA APARATU SCBA I SYSTEMU PASS" subtitle="Self-Contained Breathing Apparatus - nadciśnieniowy aparat powietrzny">
          <rect x="305" y="105" width="90" height="190" rx="42" fill="#eab308" stroke="#fef08a" strokeWidth="3" />
          <rect x="328" y="88" width="44" height="24" rx="6" fill="#9ca3af" stroke="#e5e7eb" strokeWidth="2" />
          <rect x="292" y="160" width="116" height="18" rx="5" fill="#1f2937" stroke="#6b7280" strokeWidth="2" />
          <rect x="292" y="220" width="116" height="18" rx="5" fill="#1f2937" stroke="#6b7280" strokeWidth="2" />
          <circle cx="350" cy="200" r="14" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
          <text x="350" y="204" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="900">PASS</text>
          <path d="M350,90 C445,80 465,120 465,155" fill="none" stroke="#9ca3af" strokeWidth="8" />
          <rect x="440" y="155" width="52" height="58" rx="22" fill="#1e293b" stroke="#bae6fd" strokeWidth="2.5" />
          <text x="466" y="188" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="800">MASKA</text>
          <line x1="295" y1="130" x2="215" y2="120" stroke="#e5c158" strokeWidth="1.5" />
          <text x="208" y="116" textAnchor="end" fill="#fff" fontSize="12" fontWeight="700">1. Butla powietrza</text>
          <text x="208" y="131" textAnchor="end" fill="#d1d5db" fontSize="10">Powietrze sprężone (nie czysty tlen)</text>
          <line x1="330" y1="95" x2="215" y2="180" stroke="#e5c158" strokeWidth="1.5" />
          <text x="208" y="178" textAnchor="end" fill="#fff" fontSize="12" fontWeight="700">2. Zawór główny i reduktor</text>
          <text x="208" y="193" textAnchor="end" fill="#d1d5db" fontSize="10">Obniża ciśnienie do oddychania</text>
          <line x1="338" y1="200" x2="215" y2="245" stroke="#e5c158" strokeWidth="1.5" />
          <text x="208" y="242" textAnchor="end" fill="#fca5a5" fontSize="12" fontWeight="700">3. System PASS</text>
          <text x="208" y="257" textAnchor="end" fill="#d1d5db" fontSize="10">Alarm bezruchu ~30 sek. (głośny dźwięk)</text>
          <line x1="292" y1="229" x2="215" y2="305" stroke="#e5c158" strokeWidth="1.5" />
          <text x="208" y="302" textAnchor="end" fill="#fff" fontSize="12" fontWeight="700">4. Noszak i pasy</text>
          <text x="208" y="317" textAnchor="end" fill="#d1d5db" fontSize="10">Odporne na ciepło i obciążenie</text>
          <line x1="492" y1="184" x2="575" y2="130" stroke="#e5c158" strokeWidth="1.5" />
          <text x="583" y="128" fill="#fff" fontSize="12" fontWeight="700">5. Maska pełnotwarzowa</text>
          <text x="583" y="143" fill="#d1d5db" fontSize="10">Szczelność (Fit Test) + nadciśnienie</text>
          <line x1="472" y1="213" x2="575" y2="200" stroke="#e5c158" strokeWidth="1.5" />
          <text x="583" y="198" fill="#fff" fontSize="12" fontWeight="700">6. Automat oddechowy (MMR)</text>
          <text x="583" y="213" fill="#d1d5db" fontSize="10">Podaje powietrze przy wdechu</text>
          <rect x="575" y="248" width="215" height="90" rx="10" fill="#2b1114" stroke="#ef4444" strokeWidth="1.5" />
          <text x="590" y="272" fill="#fca5a5" fontSize="11" fontWeight="800">ZASADA BEZPIECZEŃSTWA</text>
          <text x="590" y="290" fill="#f3f4f6" fontSize="10.5">• Sprawdź manometr przed wejściem</text>
          <text x="590" y="306" fill="#f3f4f6" fontSize="10.5">• Alarm niskiego powietrza (vibra/gwizd)</text>
          <text x="590" y="322" fill="#f3f4f6" fontSize="10.5">• Nigdy nie zdejmuj maski w dymie</text>
        </SvgFrame>
      );

    case "ppe_diagram":
      return (
        <SvgFrame title="WYPOSAŻENIE OSOBISTE STRAŻAKA (PPE / TURNOUT GEAR)" subtitle="Pełna ochrona termiczna, mechaniczna i oddechowa do działań wewnętrznych">
          {/* Silhouette */}
          <circle cx="410" cy="112" r="24" fill="#d4a373" stroke="#111" strokeWidth="2" />
          <path d="M376,105 C376,75 444,75 444,105 L458,112 L362,112 Z" fill="#dc2626" stroke="#fde68a" strokeWidth="2" />
          <rect x="392" y="135" width="36" height="18" rx="6" fill="#f3f4f6" stroke="#9ca3af" />
          <rect x="355" y="153" width="110" height="118" rx="16" fill="#7c5c3e" stroke="#e5c158" strokeWidth="2" />
          <rect x="355" y="210" width="110" height="12" fill="#facc15" />
          <rect x="355" y="236" width="110" height="12" fill="#facc15" />
          <rect x="322" y="158" width="32" height="92" rx="12" fill="#7c5c3e" stroke="#e5c158" strokeWidth="1.5" />
          <rect x="466" y="158" width="32" height="92" rx="12" fill="#7c5c3e" stroke="#e5c158" strokeWidth="1.5" />
          <rect x="318" y="246" width="36" height="24" rx="8" fill="#1f2937" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="466" y="246" width="36" height="24" rx="8" fill="#1f2937" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="360" y="272" width="46" height="86" rx="8" fill="#6b4f35" stroke="#e5c158" strokeWidth="1.5" />
          <rect x="414" y="272" width="46" height="86" rx="8" fill="#6b4f35" stroke="#e5c158" strokeWidth="1.5" />
          <rect x="356" y="354" width="52" height="24" rx="6" fill="#111827" stroke="#d1d5db" strokeWidth="1.5" />
          <rect x="412" y="354" width="52" height="24" rx="6" fill="#111827" stroke="#d1d5db" strokeWidth="1.5" />
          {/* Callouts */}
          {[
            { x1: 378, y1: 94, x2: 265, y2: 96, t: "Hełm strażacki + gogle", s: "Ochrona głowy przed uderzeniem i żarem", align: "end" },
            { x1: 392, y1: 144, x2: 265, y2: 158, t: "Kominiarka (Nomex / PBI)", s: "Osłona szyi, uszu i linii włosów", align: "end" },
            { x1: 355, y1: 215, x2: 265, y2: 222, t: "Kurtka ochronna (Turnout Coat)", s: "3 warstwy: zewnętrzna, membrana, podszewka", align: "end" },
            { x1: 318, y1: 258, x2: 265, y2: 288, t: "Rękawice strukturalne", s: "Chwyt narzędzi i bariera termiczna", align: "end" },
            { x1: 444, y1: 100, x2: 555, y2: 96, t: "Latarka i znacznik", s: "Widoczność w gęstym dymie", align: "start" },
            { x1: 465, y1: 190, x2: 555, y2: 162, t: "Radiostacja w etui / mikrofon", s: "Łączność pod kurtką lub na pasku", align: "start" },
            { x1: 460, y1: 310, x2: 555, y2: 270, t: "Spodnie bojowe (Bunker Pants)", s: "Ochrona nóg, nakolanniki, taśmy", align: "start" },
            { x1: 464, y1: 365, x2: 555, y2: 342, t: "Buty strażackie", s: "Podnosek, wkładka antyprzebiciowa", align: "start" },
          ].map((c, i) => (
            <g key={i}>
              <line x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} stroke="#e5c158" strokeWidth="1.5" />
              <text x={c.align === "end" ? c.x2 - 8 : c.x2 + 8} y={c.y2 - 2} textAnchor={c.align} fill="#fff" fontSize="12" fontWeight="700">{c.t}</text>
              <text x={c.align === "end" ? c.x2 - 8 : c.x2 + 8} y={c.y2 + 13} textAnchor={c.align} fill="#d1d5db" fontSize="10">{c.s}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case "hazmat_zones":
      return (
        <SvgFrame title="STREFY BEZPIECZEŃSTWA HAZMAT" subtitle="Podejście zawsze z wiatrem (upwind) i z góry (uphill) - OSHA HAZWOPER / DOT ERG">
          <ellipse cx="385" cy="238" rx="345" ry="150" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="3" />
          <ellipse cx="385" cy="238" rx="225" ry="105" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 4" />
          <ellipse cx="385" cy="238" rx="108" ry="56" fill="rgba(220,38,38,0.28)" stroke="#ef4444" strokeWidth="3" />
          <text x="385" y="233" textAnchor="middle" fill="#fecaca" fontSize="13" fontWeight="900">STREFA GORĄCA</text>
          <text x="385" y="250" textAnchor="middle" fill="#fee2e2" fontSize="10">Hot Zone (Wykluczenia)</text>
          <text x="385" y="264" textAnchor="middle" fill="#fde68a" fontSize="9.5">Tylko HazMat Tech + pełne PPE</text>
          <text x="385" y="155" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">STREFA CIEPŁA (Warm Zone)</text>
          <text x="385" y="170" textAnchor="middle" fill="#fef3c7" fontSize="10">Dekontaminacja (Decon Corridor)</text>
          <text x="385" y="106" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="800">STREFA ZIMNA (Cold Zone - Wsparcie)</text>
          <text x="385" y="121" textAnchor="middle" fill="#e0f2fe" fontSize="10">Dowództwo ICS • Staging • EMS • Media</text>
          <rect x="65" y="198" width="108" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="119" y="218" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="800">KORYTARZ</text>
          <text x="119" y="232" textAnchor="middle" fill="#e0f2fe" fontSize="9.5">DEKONTAMINACJI</text>
          <g transform="translate(650,82)">
            <rect x="0" y="0" width="145" height="58" rx="10" fill="#1e1214" stroke="#e5c158" strokeWidth="1.5" />
            <text x="72" y="20" textAnchor="middle" fill="#e5c158" fontSize="10" fontWeight="800">KIERUNEK WIATRU</text>
            <line x1="20" y1="38" x2="118" y2="38" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arr)" />
            <text x="72" y="52" textAnchor="middle" fill="#d1d5db" fontSize="9">Ustaw ICP po stronie nawietrznej</text>
          </g>
        </SvgFrame>
      );

    case "nfpa_704":
      return (
        <SvgFrame title="DIAMENT ZAGROŻEŃ NFPA 704 (FIRE DIAMOND)" subtitle="Szybka identyfikacja zagrożeń w obiektach stałych - skala od 0 (brak) do 4 (ekstremalne)">
          <g transform="translate(275,92)">
            <polygon points="135,0 215,80 135,160 55,80" fill="#dc2626" stroke="#111" strokeWidth="4" />
            <polygon points="55,80 135,160 55,240 -25,160" fill="#2563eb" stroke="#111" strokeWidth="4" />
            <polygon points="215,80 295,160 215,240 135,160" fill="#eab308" stroke="#111" strokeWidth="4" />
            <polygon points="135,160 215,240 135,320 55,240" fill="#f8fafc" stroke="#111" strokeWidth="4" />
            <text x="135" y="92" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="900">3</text>
            <text x="55" y="172" textAnchor="middle" fill="#fff" fontSize="42" fontWeight="900">2</text>
            <text x="215" y="172" textAnchor="middle" fill="#111" fontSize="42" fontWeight="900">1</text>
            <text x="135" y="252" textAnchor="middle" fill="#111" fontSize="34" fontWeight="900">OX</text>
          </g>
          <text x="30" y="175" fill="#93c5fd" fontSize="13" fontWeight="800">NIEBIESKI - ZDROWIE</text>
          <text x="30" y="193" fill="#d1d5db" fontSize="10.5">0: Normalny materiał</text>
          <text x="30" y="208" fill="#d1d5db" fontSize="10.5">4: Zagrożenie śmiertelne</text>
          <text x="590" y="175" fill="#fde047" fontSize="13" fontWeight="800">ŻÓŁTY - NIESTABILNOŚĆ</text>
          <text x="590" y="193" fill="#d1d5db" fontSize="10.5">0: Stabilny</text>
          <text x="590" y="208" fill="#d1d5db" fontSize="10.5">4: Ryzyko detonacji</text>
          <text x="590" y="95" fill="#fca5a5" fontSize="13" fontWeight="800">CZERWONY - PALNOŚĆ</text>
          <text x="590" y="113" fill="#d1d5db" fontSize="10.5">0: Niepalny • 4: Bardzo palny gaz/ciecz</text>
          <text x="30" y="308" fill="#f8fafc" fontSize="13" fontWeight="800">BIAŁY - SPECJALNE</text>
          <text x="30" y="326" fill="#d1d5db" fontSize="10.5">W̶ (zakaz wody) • OX (utleniacz) • SA (duszący)</text>
          <text x="30" y="352" fill="#e5c158" fontSize="10">Uwaga: NFPA 704 dotyczy obiektów stałych (transport = DOT/ERG).</text>
        </SvgFrame>
      );

    case "apparatus_types":
      return (
        <SvgFrame title="RODZAJE I ZADANIA POJAZDÓW SAFD" subtitle="Podział funkcji taktycznych na miejscu zdarzenia - przykład floty amerykańskiej">
          {[
            { x: 30, y: 78, t: "ENGINE COMPANY", s: "Woda, pompa, węże, pierwsze gaszenie i BLS", c: "#dc2626" },
            { x: 290, y: 78, t: "TRUCK / LADDER", s: "Drabina, wentylacja, wyważanie drzwi, SAR", c: "#ea580c" },
            { x: 550, y: 78, t: "RESCUE / HEAVY RESCUE", s: "Sprzęt hydrauliczny, stabilizacja, techniczne", c: "#f59e0b" },
            { x: 30, y: 185, t: "WILDLAND / BRUSH", s: "Terenowy dojazd, ochrona WUI, pożary roślinności", c: "#22c55e" },
            { x: 290, y: 185, t: "AMBULANCE / PARAMEDIC", s: "EMS: transport BLS i zaawansowana pomoc ALS", c: "#fb7185" },
            { x: 550, y: 185, t: "BATTALION / COMMAND", s: "Dowódca ICS, łączność, planowanie taktyczne", c: "#e5c158" },
            { x: 160, y: 292, t: "HAZMAT UNIT", s: "Detekcja, kombinezony, uszczelnianie, dekontaminacja", c: "#a855f7" },
            { x: 420, y: 292, t: "AIR & LIGHT / TENDER / SUPPORT", s: "Butle SCBA, oświetlenie, dowóz wody, Rehab", c: "#38bdf8" },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y={b.y} width="240" height="82" rx="12" fill="#1c1114" stroke={b.c} strokeWidth="2" />
              <text x={b.x + 120} y={b.y + 30} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="900">{b.t}</text>
              <text x={b.x + 120} y={b.y + 52} textAnchor="middle" fill="#d1d5db" fontSize="10">{b.s}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case "incident_flow":
      return (
        <SvgFrame title="OGÓLNY SCHEMAT ORGANIZACJI INTERWENCJI" subtitle="Od przyjęcia zgłoszenia 911 do dokumentacji końcowej i powrotu do gotowości">
          {[
            ["1. Zgłoszenie", "911 / CAD"],
            ["2. Dysponowanie", "Dobór sił"],
            ["3. Dojazd", "Ocena trasy"],
            ["4. Size-Up 360°", "Ocena zagrożeń"],
            ["5. Zabezpieczenie", "Blokada / strefy"],
            ["6. Dowodzenie", "Objęcie IC"],
            ["7. Działania", "Procedura celowa"],
            ["8. Kontrola", "PAR / Overhaul"],
            ["9. Zakończenie", "Raport / serwis"],
          ].map((st, idx) => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const x = 45 + col * 260;
            const y = 86 + row * 104;
            return (
              <g key={st[0]}>
                <rect x={x} y={y} width="210" height="68" rx="12" fill={idx === 0 ? "#7f1d1d" : idx === 8 ? "#14532d" : "#1f1215"} stroke="#e5c158" strokeWidth="1.8" />
                <text x={x + 105} y={y + 30} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{st[0]}</text>
                <text x={x + 105} y={y + 49} textAnchor="middle" fill="#fde68a" fontSize="10.5">{st[1]}</text>
                {col < 2 && <line x1={x + 210} y1={y + 34} x2={x + 256} y2={y + 34} stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />}
              </g>
            );
          })}
        </SvgFrame>
      );

    case "transfer_command":
      return (
        <SvgFrame title="PRZEKAZYWANIE DOWODZENIA (TRANSFER OF COMMAND)" subtitle="Bezpieczna i ciągła zmiana Incident Commandera bez luki decyzyjnej">
          {[
            { x: 35, t: "1. PIERWSZA JEDNOSTKA", s: "Engine 18 obejmuje IC\n(Initial Size-Up i raport)", c: "#ef4444" },
            { x: 235, t: "2. PRZYJAZD DOWÓDCY", s: "Battalion 18 potwierdza\nprzyjazd i prosi o briefing", c: "#f59e0b" },
            { x: 435, t: "3. BRIEFING TWARZĄ W TWARZ", s: "Stan pożaru, ludzie, zadania,\nzaopatrzenie wodne, zagrożenia", c: "#38bdf8" },
            { x: 635, t: "4. KOMUNIKAT RADIOWY", s: "„Battalion 18 przejmuje IC”\nPotwierdzenie przez Dispatch", c: "#10b981" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="128" width="150" height="145" rx="12" fill="#1c1114" stroke={b.c} strokeWidth="2" />
              <text x={b.x + 75} y="158" textAnchor="middle" fill={b.c} fontSize="10" fontWeight="900">{b.t}</text>
              {b.s.split("\n").map((ln, idx) => (
                <text key={idx} x={b.x + 75} y={196 + idx * 18} textAnchor="middle" fill="#e5e7eb" fontSize="10.5">{ln}</text>
              ))}
              {i < 3 && <line x1={b.x + 150} y1="200" x2={b.x + 196} y2="200" stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />}
            </g>
          ))}
          <rect x="35" y="310" width="750" height="58" rx="10" fill="#2b1114" stroke="#e5c158" strokeOpacity="0.4" />
          <text x="410" y="343" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">
            Złota zasada: dotychczasowy IC pozostaje dowódcą aż do wyraźnego potwierdzenia przejęcia przez nowego IC i Dispatch.
          </text>
        </SvgFrame>
      );

    case "size_up_receo":
      return (
        <SvgFrame title="OCENA MIEJSCA ZDARZENIA - SIZE-UP 360° & RECEO-VS" subtitle="Kolejność priorytetów operacyjnych przy pożarach budynków">
          {[
            { l: "R", t: "Rescue (Ratowanie)", d: "Życie ludzkie jest najwyższym priorytetem", c: "#ef4444" },
            { l: "E", t: "Exposures (Obrona sąsiedztwa)", d: "Ochrona przyległych budynków i dróg ewakuacji", c: "#f97316" },
            { l: "C", t: "Confinement (Ograniczenie)", d: "Zatrzymanie rozprzestrzeniania się ognia", c: "#f59e0b" },
            { l: "E", t: "Extinguishment (Gaszenie)", d: "Skuteczne podanie prądów gaśniczych", c: "#eab308" },
            { l: "O", t: "Overhaul (Dogaszanie)", d: "Wykrycie ukrytych zarzewi i kontrola pogorzeliska", c: "#22c55e" },
            { l: "V / S", t: "Ventilation & Salvage", d: "Wentylacja i ograniczenie strat wtórnych", c: "#38bdf8" },
          ].map((item, i) => {
            const x = 40 + (i % 2) * 380;
            const y = 84 + Math.floor(i / 2) * 98;
            return (
              <g key={i}>
                <rect x={x} y={y} width="360" height="74" rx="12" fill="#1b1114" stroke={item.c} strokeWidth="2" />
                <rect x={x + 14} y={y + 15} width="46" height="44" rx="10" fill={item.c} />
                <text x={x + 37} y={y + 43} textAnchor="middle" fill="#111" fontSize="16" fontWeight="900">{item.l}</text>
                <text x={x + 76} y={y + 32} fill="#fff" fontSize="13" fontWeight="800">{item.t}</text>
                <text x={x + 76} y={y + 52} fill="#d1d5db" fontSize="10.5">{item.d}</text>
              </g>
            );
          })}
        </SvgFrame>
      );

    case "radio_comm":
      return (
        <SvgFrame title="SCHEMAT KOMUNIKACJI RADIOWEJ (ZAMKNIĘTA PĘTLA & CAN)" subtitle="Plain Text (NIMS) • Krótko, wyraźnie, z potwierdzeniem odbioru">
          <rect x="35" y="92" width="225" height="90" rx="12" fill="#1f1215" stroke="#38bdf8" strokeWidth="2" />
          <text x="147" y="118" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="900">1. NADAWCA (UNIT)</text>
          <text x="147" y="140" textAnchor="middle" fill="#fff" fontSize="10.5">Wywołuje odbiorcę + podaje</text>
          <text x="147" y="156" textAnchor="middle" fill="#fff" fontSize="10.5">krótki komunikat Plain Text</text>
          <line x1="260" y1="137" x2="294" y2="137" stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />
          <rect x="298" y="92" width="225" height="90" rx="12" fill="#1f1215" stroke="#e5c158" strokeWidth="2" />
          <text x="410" y="118" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="900">2. ODBIORCA (IC / DISPATCH)</text>
          <text x="410" y="140" textAnchor="middle" fill="#fff" fontSize="10.5">Powtarza kluczowe dane</text>
          <text x="410" y="156" textAnchor="middle" fill="#fff" fontSize="10.5">(Read-back / potwierdzenie)</text>
          <line x1="523" y1="137" x2="557" y2="137" stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />
          <rect x="560" y="92" width="225" height="90" rx="12" fill="#1f1215" stroke="#22c55e" strokeWidth="2" />
          <text x="672" y="118" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="900">3. DOMKNIĘCIE PĘTLI</text>
          <text x="672" y="140" textAnchor="middle" fill="#fff" fontSize="10.5">Potwierdzenie poprawności</text>
          <text x="672" y="156" textAnchor="middle" fill="#fff" fontSize="10.5">„Zrozumiano / Copy”</text>
          <rect x="35" y="220" width="365" height="150" rx="12" fill="#1b1114" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="55" y="248" fill="#bae6fd" fontSize="12" fontWeight="900">MELDUNEK CAN</text>
          <text x="55" y="274" fill="#fff" fontSize="11">• C - Conditions (Warunki: dym, ogień, konstrukcja)</text>
          <text x="55" y="298" fill="#fff" fontSize="11">• A - Actions (Działania: linia gaśnicza, przeszukanie)</text>
          <text x="55" y="322" fill="#fff" fontSize="11">• N - Needs (Potrzeby: dodatkowa rota, woda, EMS)</text>
          <rect x="420" y="220" width="365" height="150" rx="12" fill="#310d12" stroke="#ef4444" strokeWidth="2" />
          <text x="440" y="248" fill="#fca5a5" fontSize="12" fontWeight="900">ALARM MAYDAY - SCHEMAT LUNAR</text>
          <text x="440" y="272" fill="#fff" fontSize="10.8">• L - Location (Gdzie jesteś?)</text>
          <text x="440" y="292" fill="#fff" fontSize="10.8">• U - Unit (Znak wywoławczy)</text>
          <text x="440" y="312" fill="#fff" fontSize="10.8">• N - Name (Imię / nazwisko)</text>
          <text x="440" y="332" fill="#fff" fontSize="10.8">• A - Assignment &amp; Air (Zadanie i ilość powietrza)</text>
          <text x="440" y="352" fill="#fff" fontSize="10.8">• R - Resources (Czego potrzebujesz natychmiast)</text>
        </SvgFrame>
      );

    case "mvc_scene":
      return (
        <SvgFrame title="SCHEMAT ZABEZPIECZENIA WYPADKU DROGOWEGO (MVC)" subtitle="Ochrona ratowników przez ustawienie wozu blokującego (blocking) pod kątem">
          <rect x="30" y="135" width="760" height="165" fill="#1f2937" stroke="#4b5563" strokeWidth="2" />
          <line x1="30" y1="218" x2="790" y2="218" stroke="#facc15" strokeWidth="3" strokeDasharray="18 12" />
          <text x="65" y="122" fill="#d1d5db" fontSize="11" fontWeight="700">← KIERUNEK RUCHU (NADJEŻDŻAJĄCE POJAZDY)</text>
          {/* Blocking Engine */}
          <g transform="translate(150,152) rotate(22)">
            <rect x="0" y="0" width="128" height="44" rx="8" fill="#dc2626" stroke="#fde68a" strokeWidth="2" />
            <text x="64" y="26" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">ENGINE 18</text>
          </g>
          {/* Cones */}
          {[70, 96, 122, 148].map((cx, i) => (
            <circle key={i} cx={cx} cy={145 + i * 16} r="6" fill="#f97316" stroke="#fff" strokeWidth="1" />
          ))}
          {/* Accident area */}
          <rect x="330" y="150" width="210" height="106" rx="14" fill="rgba(229,193,88,0.12)" stroke="#e5c158" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="375" y="176" width="82" height="40" rx="8" fill="#374151" stroke="#f87171" strokeWidth="2" transform="rotate(-12 416 196)" />
          <text x="435" y="246" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="800">STREFA PRACY (STABILIZACJA)</text>
          {/* Ambulance */}
          <rect x="590" y="158" width="122" height="46" rx="8" fill="#f8fafc" stroke="#ef4444" strokeWidth="2" />
          <text x="651" y="185" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="900">AMBULANCE</text>
          {/* Tool staging */}
          <rect x="330" y="318" width="210" height="42" rx="8" fill="#1c1114" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="435" y="344" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="800">PŁACHTA SPRZĘTU (TOOL STAGING)</text>
          <text x="200" y="344" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontWeight="700">Tarcza blokująca (bufor)</text>
          <text x="651" y="344" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700">Szybki wyjazd EMS do szpitala</text>
        </SvgFrame>
      );

    case "lces_wildland":
      return (
        <SvgFrame title="BEZPIECZEŃSTWO WILDLAND - LCES & UNIFIED COMMAND" subtitle="Model CAL FIRE / NWCG (IRPG) dla pożarów roślinności i terenów San Andreas">
          {[
            { l: "L", t: "LOOKOUTS (Obserwatorzy)", d: "Stała obserwacja pogody, wiatru i zachowania ognia.", c: "#f59e0b" },
            { l: "C", t: "COMMUNICATIONS (Łączność)", d: "Pewne kanały radiowe między linią, obserwatorem i IC.", c: "#38bdf8" },
            { l: "E", t: "ESCAPE ROUTES (Drogi ewakuacji)", d: "Co najmniej 2 drożne, oznaczone drogi odwrotu.", c: "#fb923c" },
            { l: "S", t: "SAFETY ZONES (Strefy bezpieczeństwa)", d: "Miejsce przetrwania bez potrzeby schronu pożarowego.", c: "#22c55e" },
          ].map((item, i) => (
            <g key={item.l}>
              <rect x={35 + (i % 2) * 385} y={82 + Math.floor(i / 2) * 102} width="365" height="82" rx="12" fill="#1b1114" stroke={item.c} strokeWidth="2" />
              <circle cx={78 + (i % 2) * 385} cy={123 + Math.floor(i / 2) * 102} r="24" fill={item.c} />
              <text x={78 + (i % 2) * 385} y={131 + Math.floor(i / 2) * 102} textAnchor="middle" fill="#111" fontSize="22" fontWeight="900">{item.l}</text>
              <text x={116 + (i % 2) * 385} y={114 + Math.floor(i / 2) * 102} fill="#fff" fontSize="12.5" fontWeight="800">{item.t}</text>
              <text x={116 + (i % 2) * 385} y={136 + Math.floor(i / 2) * 102} fill="#d1d5db" fontSize="10.2">{item.d}</text>
            </g>
          ))}
          <rect x="35" y="298" width="750" height="82" rx="12" fill="#1a1214" stroke="#e5c158" strokeWidth="1.5" />
          <text x="410" y="324" textAnchor="middle" fill="#e5c158" fontSize="12" fontWeight="900">UNIFIED COMMAND (WSPÓLNE DOWODZENIE)</text>
          <text x="410" y="346" textAnchor="middle" fill="#f3f4f6" fontSize="11">SAFD (Gaszenie / WUI) • LSSD / SAHP / LSPD (Ewakuacja i blokady dróg) • SASPR (Tereny parkowe) • EMS (Triage)</text>
          <text x="410" y="366" textAnchor="middle" fill="#9ca3af" fontSize="9.8">Zawsze ustanów LCES przed wejściem na linię pożaru.</text>
        </SvgFrame>
      );

    case "car_anatomy_extrication":
      return (
        <SvgFrame title="SŁUPKI SAMOCHODU (A-B-C-D), PODUSZKI I STREFY CIĘCIA" subtitle="Prosty schemat boczny: gdzie wolno ciąć nożycami, a gdzie kryją się naboje poduszek (SRS)">
          {/* Ground */}
          <line x1="30" y1="268" x2="545" y2="268" stroke="#6b7280" strokeWidth="2" />
          {/* Car body silhouette (side view SUV/sedan hybrid) */}
          <path d="M55,244 L58,195 L155,180 L232,118 L435,118 L495,176 L518,192 L518,244 Z" fill="#1f2937" stroke="#e5e7eb" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Windows */}
          <polygon points="172,179 237,128 292,128 292,179" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.5" />
          <polygon points="306,128 388,128 388,179 306,179" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="1.5" />
          <polygon points="402,128 430,128 476,174 402,179" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Wheels */}
          <circle cx="145" cy="246" r="28" fill="#111827" stroke="#9ca3af" strokeWidth="5" />
          <circle cx="145" cy="246" r="11" fill="#374151" />
          <circle cx="430" cy="246" r="28" fill="#111827" stroke="#9ca3af" strokeWidth="5" />
          <circle cx="430" cy="246" r="11" fill="#374151" />
          {/* Pillars highlighted */}
          <line x1="168" y1="181" x2="233" y2="122" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
          <line x1="299" y1="181" x2="299" y2="122" stroke="#f59e0b" strokeWidth="9" strokeLinecap="round" />
          <line x1="395" y1="181" x2="395" y2="122" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
          <line x1="435" y1="122" x2="485" y2="177" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
          {/* Red NO-CUT zones */}
          <rect x="236" y="114" width="188" height="10" rx="4" fill="#ef4444" />
          <rect x="291" y="183" width="16" height="32" rx="3" fill="#ef4444" stroke="#fecaca" strokeWidth="1" />
          <rect x="448" y="210" width="46" height="22" rx="4" fill="#ef4444" opacity="0.85" />
          <text x="471" y="224" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">BAK</text>
          {/* Green SAFE CUT markers */}
          <circle cx="200" cy="151" r="7" fill="none" stroke="#86efac" strokeWidth="2.5" strokeDasharray="3 2" />
          <circle cx="299" cy="146" r="7" fill="none" stroke="#86efac" strokeWidth="2.5" strokeDasharray="3 2" />
          <circle cx="395" cy="150" r="7" fill="none" stroke="#86efac" strokeWidth="2.5" strokeDasharray="3 2" />
          {/* Labels pointing to pillars */}
          <line x1="196" y1="118" x2="148" y2="82" stroke="#86efac" strokeWidth="1.5" />
          <text x="144" y="75" textAnchor="end" fill="#86efac" fontSize="11.5" fontWeight="900">SŁUPEK A</text>
          <text x="144" y="89" textAnchor="end" fill="#d1d5db" fontSize="9.5">Przy przedniej szybie</text>
          <line x1="299" y1="114" x2="299" y2="90" stroke="#fde047" strokeWidth="1.5" />
          <text x="299" y="72" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="900">SŁUPEK B</text>
          <text x="299" y="85" textAnchor="middle" fill="#fca5a5" fontSize="9">Wzmocniony + napinacz pasa</text>
          <line x1="395" y1="118" x2="395" y2="82" stroke="#86efac" strokeWidth="1.5" />
          <text x="395" y="75" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="900">SŁUPEK C</text>
          <line x1="472" y1="146" x2="500" y2="108" stroke="#fca5a5" strokeWidth="1.5" />
          <text x="500" y="93" textAnchor="middle" fill="#fca5a5" fontSize="11.5" fontWeight="900">SŁUPEK D</text>
          <text x="500" y="105" textAnchor="middle" fill="#d1d5db" fontSize="9">(kombi / SUV)</text>
          {/* Roof curtain SRS label */}
          <text x="330" y="111" textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontWeight="800">KURTYNY / NABOJE SRS W DACHU</text>
          {/* Legend panel on right */}
          <rect x="560" y="70" width="235" height="236" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="578" y="96" fill="#e5c158" fontSize="11.5" fontWeight="900">ZNAKI I STREFY</text>
          <rect x="578" y="110" width="18" height="10" rx="3" fill="#22c55e" />
          <text x="604" y="119" fill="#f3f4f6" fontSize="10.2" fontWeight="700">Strefa bezpiecznego cięcia</text>
          <text x="604" y="132" fill="#9ca3af" fontSize="9">Po zdjęciu plastiku (Peel &amp; Peek)</text>
          <rect x="578" y="148" width="18" height="10" rx="3" fill="#f59e0b" />
          <text x="604" y="157" fill="#fde047" fontSize="10.2" fontWeight="700">Słupek B (gruby)</text>
          <text x="604" y="170" fill="#9ca3af" fontSize="9">Często wzmocniona stal</text>
          <rect x="578" y="186" width="18" height="10" rx="3" fill="#ef4444" />
          <text x="604" y="195" fill="#fca5a5" fontSize="10.2" fontWeight="700">ZAKAZ CIĘCIA</text>
          <text x="604" y="208" fill="#9ca3af" fontSize="9">Naboje SRS, kurtyny, siłowniki</text>
          <text x="604" y="220" fill="#9ca3af" fontSize="9">klapy, napinacze pasów i bak</text>
          <rect x="578" y="236" width="199" height="54" rx="10" fill="rgba(220,38,38,0.18)" stroke="#ef4444" strokeWidth="1" />
          <text x="590" y="254" fill="#fde68a" fontSize="10" fontWeight="900">1. Odsłoń • 2. Sprawdź • 3. Tnij</text>
          <text x="590" y="270" fill="#e5e7eb" fontSize="9.2">Zawsze zdejmij plastik ze słupka,</text>
          <text x="590" y="282" fill="#e5e7eb" fontSize="9.2">zanim przyłożysz nożyce!</text>
          {/* Bottom simple rule bar */}
          <rect x="30" y="318" width="765" height="80" rx="12" fill="#181214" stroke="#e5c158" strokeOpacity="0.45" strokeWidth="1.5" />
          <text x="48" y="343" fill="#e5c158" fontSize="11.5" fontWeight="900">ZASADA PEEL &amp; PEEK (ZDEJMIJ I SPRAWDŹ) - DLACZEGO TO TAKIE WAŻNE?</text>
          <text x="48" y="364" fill="#f3f4f6" fontSize="10.5">• Poduszka powietrzna ma metalowy nabój z gazem pod wysokim ciśnieniem. Przecięcie go nożycami może rozerwać sprzęt lub zranić ratownika i pacjenta.</text>
          <text x="48" y="382" fill="#d1d5db" fontSize="10.2">• Pamiętaj też o kolejności: najpierw stabilizacja auta (kliny/podpory), potem dostęp do szyby/drzwi, dopiero na końcu cięcie słupków.</text>
        </SvgFrame>
      );

    case "car_battery_disconnect":
      return (
        <SvgFrame title="GDZIE SĄ AKUMULATORY (12V I EV) I JAK JE ODŁĄCZYĆ" subtitle="Najczęstsze lokalizacje w autach oraz prosta zasada: NAJPIERW CZARNY MINUS (-), POTEM CZERWONY PLUS (+)">
          {/* Top-down car outline on left */}
          <text x="200" y="76" textAnchor="middle" fill="#e5c158" fontSize="11" fontWeight="800">WIDOK AUTA Z GÓRY - 4 MIEJSCA AKU 12V</text>
          <rect x="112" y="88" width="176" height="288" rx="34" fill="#1f2937" stroke="#e5e7eb" strokeWidth="2.5" />
          {/* Hood / windshield / roof / trunk lines */}
          <line x1="120" y1="158" x2="280" y2="158" stroke="#64748b" strokeWidth="1.5" />
          <path d="M126,158 L136,192 L264,192 L274,158" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="136" y="192" width="128" height="106" rx="8" fill="rgba(249,115,22,0.16)" stroke="#f97316" strokeWidth="2" strokeDasharray="5 3" />
          <text x="200" y="241" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="900">PAKIET EV (HV)</text>
          <text x="200" y="255" textAnchor="middle" fill="#fed7aa" fontSize="8.8">W PODŁODZE AUTA</text>
          <text x="200" y="268" textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontWeight="800">NIE PODPIERAĆ / NIE CIĄĆ</text>
          {/* Orange HV cable running to front */}
          <path d="M200,192 L200,136" stroke="#f97316" strokeWidth="4" />
          <text x="210" y="172" fill="#fb923c" fontSize="8" fontWeight="800">KABEL HV</text>
          <line x1="120" y1="318" x2="280" y2="318" stroke="#64748b" strokeWidth="1.5" />
          {/* 4 numbered 12V battery markers */}
          {[
            { n: "1", x: 158, y: 122, c: "#22c55e" },
            { n: "2", x: 242, y: 344, c: "#38bdf8" },
            { n: "3", x: 162, y: 215, c: "#eab308" },
            { n: "4", x: 118, y: 132, c: "#a855f7" },
          ].map((p) => (
            <g key={p.n}>
              <circle cx={p.x} cy={p.y} r="13" fill={p.c} stroke="#0b0708" strokeWidth="2" />
              <text x={p.x} y={p.y + 4.5} textAnchor="middle" fill="#0b0708" fontSize="12" fontWeight="900">{p.n}</text>
            </g>
          ))}
          {/* Label front/back */}
          <text x="200" y="106" textAnchor="middle" fill="#9ca3af" fontSize="9" fontWeight="700">PRZÓD (MASKA)</text>
          <text x="200" y="366" textAnchor="middle" fill="#9ca3af" fontSize="9" fontWeight="700">TYŁ (BAGAŻNIK)</text>

          {/* Right side top: Legend of 4 locations */}
          <rect x="330" y="68" width="462" height="128" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="350" y="92" fill="#e5c158" fontSize="11.5" fontWeight="900">GDZIE SZUKAĆ AKUMULATORA 12V (I PĘTLI CUT LOOP)?</text>
          {[
            { n: "1", c: "#22c55e", t: "Pod maską (najczęściej)", d: "Zwykłe auta osobowe i dostawcze." },
            { n: "2", c: "#38bdf8", t: "W bagażniku (podłoga / bok)", d: "Np. BMW, Mercedes, część aut USA i hybryd." },
            { n: "3", c: "#eab308", t: "Pod fotelem / tylną kanapą", d: "SUV-y, vany (często Jeep, Dodge, Audi)." },
            { n: "4", c: "#a855f7", t: "W nadkolu (przednie koło)", d: "Wybrane modele (np. Chrysler, Dodge)." },
          ].map((item, i) => (
            <g key={item.n}>
              <circle cx={360 + (i % 2) * 222} cy={120 + Math.floor(i / 2) * 44} r="10" fill={item.c} />
              <text x={360 + (i % 2) * 222} y={124 + Math.floor(i / 2) * 44} textAnchor="middle" fill="#0b0708" fontSize="10" fontWeight="900">{item.n}</text>
              <text x={378 + (i % 2) * 222} y={118 + Math.floor(i / 2) * 44} fill="#fff" fontSize="10.2" fontWeight="800">{item.t}</text>
              <text x={378 + (i % 2) * 222} y={132 + Math.floor(i / 2) * 44} fill="#9ca3af" fontSize="9">{item.d}</text>
            </g>
          ))}

          {/* Right side bottom: 4 steps to safely disconnect */}
          <rect x="330" y="210" width="462" height="176" rx="14" fill="#181214" stroke="#22c55e" strokeOpacity="0.55" strokeWidth="1.5" />
          <text x="350" y="234" fill="#86efac" fontSize="11.5" fontWeight="900">JAK BEZPIECZNIE ODŁĄCZYĆ AKUMULATOR 12V? (4 KROKI)</text>
          {[
            { n: "1", t: "Wyłącz zapłon (w EV odsuń kluczyk >5 m)", d: "Włącz światła awaryjne? Najpierw odblokuj szyby/klapę." },
            { n: "2", t: "NAJPIERW odkręć / przetnij CZARNY MINUS (-)", d: "Klucz przy masie nie zrobi zwarcia z karoserią auta!" },
            { n: "3", t: "Zabezpiecz zdjętą klemę taśmą lub zawiń", d: "Aby nie dotknęła z powrotem bieguna akumulatora." },
            { n: "4", t: "Dopiero teraz CZERWONY PLUS (+) (albo Cut Loop)", d: "W akcji ratowniczej stosuje się podwójne cięcie kabla." },
          ].map((st, i) => (
            <g key={st.n}>
              <rect x="348" y={248 + i * 32} width="22" height="22" rx="6" fill={i === 1 ? "#ef4444" : "#22c55e"} />
              <text x="359" y={263 + i * 32} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">{st.n}</text>
              <text x="380" y={258 + i * 32} fill="#f3f4f6" fontSize="10.2" fontWeight="800">{st.t}</text>
              <text x="380" y={270 + i * 32} fill="#9ca3af" fontSize="9">{st.d}</text>
            </g>
          ))}
          <text x="410" y="405" textAnchor="middle" fill="#fdba74" fontSize="9.6" fontWeight="700">Uwaga EV: pomarańczowe przewody niosą wysokie napięcie (400-800V) - NIGDY ich nie dotykaj ani nie tnij!</text>
        </SvgFrame>
      );

    case "fire_hoses_types":
      return (
        <SvgFrame title="RODZAJE WĘŻY POŻARNICZYCH (W-25, W-52, W-75, W-110)" subtitle="Proste oznaczenia w milimetrach - od najgrubszej 'setki' do lekkiej 'dwudziestki piątki'">
          {[
            { name: "W-110 (\"SETKA\") - ZASILAJĄCY", size: "110 mm (najgrubszy)", r: 29, c: "#eab308", use: "Doprowadza dużo wody z hydrantu / zbiornika do pompy wozu. Nie biegasz z nim w ogniu." },
            { name: "W-75 (\"SIEDEMDZIESIĄTKA PIĄTKA\")", size: "75 mm (linia główna)", r: 21, c: "#ef4444", use: "Linia główna z pompy do rozdzielacza, zasilanie z hydrantu lub ciężkie natarcie na hale." },
            { name: "W-52 (\"PIĘĆDZIESIĄTKA\") - NATARCIE", size: "52 mm (najczęstszy!)", r: 15, c: "#3b82f6", use: "Podstawowy wąż gaśniczy do domów, mieszkań i aut. Lekki i zwinny dla 2 strażaków." },
            { name: "W-25 (\"DWUDZIESTKA PIĄTKA\")", size: "25 mm (lekki / leśny)", r: 10, c: "#22c55e", use: "Szybkie natarcie oraz długie odcinki w las, góry i zarośla (Brush Truck)." },
          ].map((h, i) => (
            <g key={h.name}>
              <rect x="28" y={70 + i * 62} width="764" height="52" rx="12" fill="#1b1114" stroke={h.c} strokeWidth="1.5" />
              <circle cx="72" cy={96 + i * 62} r={h.r} fill={h.c} fillOpacity="0.22" stroke={h.c} strokeWidth="3.5" />
              <text x="72" y={100 + i * 62} textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="900">{i === 0 ? "110" : i === 1 ? "75" : i === 2 ? "52" : "25"}</text>
              <text x="118" y={91 + i * 62} fill="#fff" fontSize="11.5" fontWeight="900">{h.name}</text>
              <text x="385" y={91 + i * 62} fill={h.c} fontSize="10.8" fontWeight="800">{h.size}</text>
              <text x="118" y={110 + i * 62} fill="#d1d5db" fontSize="10.2">{h.use}</text>
            </g>
          ))}
          {/* Flow bar at bottom */}
          <rect x="28" y="328" width="764" height="72" rx="12" fill="#151014" stroke="#e5c158" strokeOpacity="0.5" strokeWidth="1.5" />
          <text x="410" y="348" textAnchor="middle" fill="#e5c158" fontSize="10.5" fontWeight="900">JAK PŁYNIE WODA DO POŻARU?</text>
          {[
            { x: 48, w: 112, t: "1. HYDRANT", c: "#38bdf8" },
            { x: 188, w: 132, t: "2. WĄŻ W-75 / W-110", c: "#eab308" },
            { x: 348, w: 124, t: "3. POMPA (ENGINE)", c: "#ef4444" },
            { x: 500, w: 126, t: "4. LINIA W-52", c: "#3b82f6" },
            { x: 654, w: 120, t: "5. PRĄDOWNICA", c: "#22c55e" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="358" width={b.w} height="30" rx="8" fill="#23181c" stroke={b.c} strokeWidth="1.5" />
              <text x={b.x + b.w / 2} y="377" textAnchor="middle" fill="#f3f4f6" fontSize="9.6" fontWeight="800">{b.t}</text>
              {i < 4 && <line x1={b.x + b.w + 3} y1="373" x2={b.x + b.w + 25} y2="373" stroke="#e5c158" strokeWidth="2" markerEnd="url(#arr)" />}
            </g>
          ))}
        </SvgFrame>
      );

    case "hydrant_pass_guide":
      return (
        <SvgFrame title="HYDRANTY (GTA 5 / SA) I GAŚNICA P.A.S.S." subtitle="Realia gry GTA 5: kolor hydrantu nie oznacza wydajności - poniżej proste podłączenie i gaśnica">
          {/* Left panel: GTA 5 Hydrants */}
          <rect x="28" y="68" width="376" height="328" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="48" y="96" fill="#e5c158" fontSize="12" fontWeight="900">HYDRANTY W GTA 5 / SAN ANDREAS</text>
          {/* Yellow GTA 5 hydrant icon + note */}
          <rect x="46" y="110" width="340" height="72" rx="10" fill="rgba(234,179,8,0.10)" stroke="#eab308" strokeWidth="1.5" />
          <rect x="70" y="132" width="22" height="36" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
          <rect x="63" y="140" width="36" height="9" rx="3" fill="#eab308" stroke="#a16207" strokeWidth="1" />
          <path d="M68,132 Q81,115 94,132 Z" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
          <rect x="66" y="164" width="30" height="6" rx="2" fill="#ca8a04" />
          <text x="114" y="132" fill="#fde047" fontSize="11" fontWeight="900">Zazwyczaj żółte (czasem czerwone)</text>
          <text x="114" y="149" fill="#f3f4f6" fontSize="9.8">W GTA 5 wszystkie hydranty wyglądają</text>
          <text x="114" y="163" fill="#d1d5db" fontSize="9.8">podobnie - NIE oznaczają wydajności kolorem.</text>
          {/* 4 simple steps */}
          <text x="48" y="206" fill="#bae6fd" fontSize="10.5" fontWeight="900">JAK PODŁĄCZYĆ HYDRANT? (4 KROKI)</text>
          {[
            { n: "1", t: "Ustaw wóz obok hydrantu", d: "Nie zastawiaj go kołem ani drabiną." },
            { n: "2", t: "Odkręć korek i krótko przepłucz", d: "Usuń piasek/osad przed podłączeniem węża." },
            { n: "3", t: "Podepnij wąż zasilający W-75 / W-110", d: "Poprowadź linię prosto do pompy (Engine)." },
            { n: "4", t: "Otwieraj zawór powoli do końca", d: "Poza miastem użyj cysterny Water Tender." },
          ].map((st, i) => (
            <g key={st.n}>
              <circle cx="58" cy={230 + i * 38} r="11" fill="#38bdf8" />
              <text x="58" y={234 + i * 38} textAnchor="middle" fill="#0b0708" fontSize="10.5" fontWeight="900">{st.n}</text>
              <text x="78" y={228 + i * 38} fill="#fff" fontSize="10.2" fontWeight="800">{st.t}</text>
              <text x="78" y={241 + i * 38} fill="#9ca3af" fontSize="9.2">{st.d}</text>
            </g>
          ))}
          <text x="216" y="383" textAnchor="middle" fill="#fde047" fontSize="9.3" fontWeight="700">Uwaga RP: na mapie w górach i na pustyni brakuje hydrantów!</text>

          {/* Right panel: P.A.S.S. */}
          <rect x="420" y="68" width="372" height="328" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="440" y="96" fill="#e5c158" fontSize="12" fontWeight="900">OBSŁUGA GAŚNICY: ZASADA P.A.S.S.</text>
          {[
            { k: "P", t: "PULL - Wyciągnij zawleczkę", d: "Zerwij plombę i wyciągnij zabezpieczenie z rączki.", c: "#ef4444" },
            { k: "A", t: "AIM - Celuj w podstawę ognia", d: "Nie w dym ani w czubki płomieni, tylko w to co się pali.", c: "#f97316" },
            { k: "S", t: "SQUEEZE - Naciśnij dźwignię", d: "Wciśnij równym, pewnym chwytem z bezpiecznego dystansu.", c: "#eab308" },
            { k: "S", t: "SWEEP - Zamiataj z boku na bok", d: "Przesuwaj strumień po podstawie ognia aż zgaśnie.", c: "#22c55e" },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x="438" y={114 + i * 64} width="336" height="52" rx="10" fill="#130b0d" stroke={s.c} strokeWidth="1.5" />
              <circle cx="468" cy={140 + i * 64} r="17" fill={s.c} />
              <text x="468" y={146 + i * 64} textAnchor="middle" fill="#0b0708" fontSize="16" fontWeight="900">{s.k}</text>
              <text x="498" y={135 + i * 64} fill="#fff" fontSize="11" fontWeight="800">{s.t}</text>
              <text x="498" y={152 + i * 64} fill="#d1d5db" fontSize="9.5">{s.d}</text>
            </g>
          ))}
          <text x="606" y="382" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">Zawsze stań tyłem do wyjścia, żeby móc bezpiecznie uciec!</text>
        </SvgFrame>
      );

    case "building_sides_abcd":
      return (
        <SvgFrame title="STRONY BUDYNKU (A-B-C-D) I STREFA ZAWALENIA" subtitle="Dzięki tym nazwom każdy w radiu od razu wie, o której ścianie budynku mówisz">
          {/* Collapse zone dashed */}
          <rect x="195" y="78" width="430" height="232" rx="18" fill="rgba(239,68,68,0.08)" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="8 5" />
          <text x="410" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="900">STREFA ZAWALENIA (1,5x WYSOKOŚĆ ŚCIANY)</text>
          {/* Building box */}
          <rect x="285" y="128" width="250" height="132" rx="10" fill="#271c20" stroke="#e5c158" strokeWidth="3" />
          <text x="410" y="190" textAnchor="middle" fill="#fde68a" fontSize="16" fontWeight="900">BUDYNEK</text>
          <text x="410" y="210" textAnchor="middle" fill="#d1d5db" fontSize="10">(widok z góry)</text>
          {/* Side labels */}
          <rect x="330" y="266" width="160" height="26" rx="8" fill="#ef4444" />
          <text x="410" y="283" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">A - ALPHA (FRONT / WEJŚCIE)</text>
          <rect x="165" y="180" width="110" height="26" rx="8" fill="#3b82f6" />
          <text x="220" y="197" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">B - BRAVO (LEWA)</text>
          <rect x="342" y="100" width="136" height="24" rx="8" fill="#f97316" />
          <text x="410" y="116" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">C - CHARLIE (TYŁ)</text>
          <rect x="545" y="180" width="116" height="26" rx="8" fill="#22c55e" />
          <text x="603" y="197" textAnchor="middle" fill="#0b0708" fontSize="10.5" fontWeight="900">D - DELTA (PRAWA)</text>
          {/* Street and vehicles */}
          <rect x="28" y="328" width="764" height="62" rx="10" fill="#1f2937" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="28" y1="359" x2="792" y2="359" stroke="#facc15" strokeWidth="2" strokeDasharray="16 12" />
          <text x="72" y="352" fill="#9ca3af" fontSize="10" fontWeight="800">ULICA</text>
          {/* Engine & Truck positioned */}
          <rect x="165" y="338" width="140" height="42" rx="8" fill="#991b1b" stroke="#fecaca" strokeWidth="2" />
          <text x="235" y="363" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">ENGINE (WODA)</text>
          <rect x="495" y="338" width="160" height="42" rx="8" fill="#1e3a8a" stroke="#bfdbfe" strokeWidth="2" />
          <text x="575" y="363" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">TRUCK (DRABINA)</text>
          {/* Hydrant */}
          <circle cx="95" cy="316" r="10" fill="#38bdf8" stroke="#fff" strokeWidth="2" />
          <text x="95" y="302" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="800">HYDRANT</text>
          <path d="M105,316 Q135,316 165,352" fill="none" stroke="#eab308" strokeWidth="3.5" />
          <text x="148" y="405" fill="#d1d5db" fontSize="9.5">Strony liczymy ZAWSZE zgodnie z ruchem wskazówek zegara: A (front) -&gt; B (lewa) -&gt; C (tył) -&gt; D (prawa).</text>
        </SvgFrame>
      );

    case "cpr_quick_visual":
      return (
        <SvgFrame title="PROSTA ŚCIĄGA: RKO, ELEKTRODY AED I STAZA" subtitle="3 najważniejsze rzeczy ratujące życie - zapamiętaj liczby i miejsca przyłożenia">
          {/* Card 1: CPR */}
          <rect x="28" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#ef4444" strokeWidth="2" />
          <text x="149" y="99" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="900">1. RKO (DOROSŁY)</text>
          <circle cx="149" cy="166" r="44" fill="rgba(239,68,68,0.16)" stroke="#ef4444" strokeWidth="2.5" />
          <text x="149" y="163" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="900">30 : 2</text>
          <text x="149" y="182" textAnchor="middle" fill="#fecaca" fontSize="9.5">uciski : wdechy</text>
          <text x="48" y="242" fill="#e5c158" fontSize="11" fontWeight="800">• Tempo: 100 - 120 / min</text>
          <text x="48" y="266" fill="#e5c158" fontSize="11" fontWeight="800">• Głębokość: 5 - 6 cm</text>
          <text x="48" y="290" fill="#f3f4f6" fontSize="10.2">• Miejsce: środek klatki piersiowej</text>
          <text x="48" y="314" fill="#f3f4f6" fontSize="10.2">• Pozwól klatce wrócić w górę</text>
          <text x="48" y="338" fill="#fca5a5" fontSize="10.2" fontWeight="700">• Przerwy max &lt; 10 sekund</text>
          <text x="48" y="362" fill="#9ca3af" fontSize="9.5">Zmieniaj osobę uciskającą co 2 min.</text>

          {/* Card 2: AED */}
          <rect x="289" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#38bdf8" strokeWidth="2" />
          <text x="410" y="99" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="900">2. ELEKTRODY AED</text>
          {/* Simple torso drawing */}
          <path d="M362,126 L458,126 Q470,126 470,145 L466,244 L354,244 L350,145 Q350,126 362,126 Z" fill="#1f2937" stroke="#9ca3af" strokeWidth="2" />
          {/* Head circle */}
          <circle cx="410" cy="113" r="10" fill="#374151" stroke="#9ca3af" strokeWidth="1.5" />
          {/* Pad 1: right upper chest (viewer's left) */}
          <rect x="364" y="138" width="32" height="24" rx="4" fill="#38bdf8" stroke="#fff" strokeWidth="1.5" />
          <text x="380" y="154" textAnchor="middle" fill="#0b0708" fontSize="10" fontWeight="900">1</text>
          {/* Pad 2: left lower side (viewer's right) */}
          <rect x="426" y="192" width="30" height="34" rx="4" fill="#eab308" stroke="#fff" strokeWidth="1.5" />
          <text x="441" y="213" textAnchor="middle" fill="#0b0708" fontSize="10" fontWeight="900">2</text>
          <text x="309" y="272" fill="#7dd3fc" fontSize="10.2" fontWeight="800">1. Pod prawym obojczykiem</text>
          <text x="309" y="294" fill="#fde047" fontSize="10.2" fontWeight="800">2. Lewy bok, pod pachą</text>
          <text x="309" y="320" fill="#f3f4f6" fontSize="10">• Osusz mokrą klatkę piersiową</text>
          <text x="309" y="342" fill="#fca5a5" fontSize="10" fontWeight="700">• NIE DOTYKAJ pacjenta przy analizie</text>
          <text x="309" y="362" fill="#9ca3af" fontSize="9.5">i podczas wyładowania prądu!</text>

          {/* Card 3: Tourniquet */}
          <rect x="550" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#22c55e" strokeWidth="2" />
          <text x="671" y="99" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="900">3. STAZA (KRWOTOK)</text>
          {/* Simple arm/leg with tourniquet */}
          <rect x="646" y="118" width="50" height="128" rx="22" fill="#374151" stroke="#9ca3af" strokeWidth="2" />
          {/* Tourniquet band */}
          <rect x="641" y="146" width="60" height="18" rx="4" fill="#111" stroke="#f59e0b" strokeWidth="2" />
          <line x1="654" y1="155" x2="688" y2="155" stroke="#e5c158" strokeWidth="3" />
          {/* Bleeding wound */}
          <circle cx="671" cy="212" r="11" fill="#dc2626" />
          <line x1="696" y1="155" x2="722" y2="155" stroke="#86efac" strokeWidth="1.5" />
          <text x="726" y="159" fill="#86efac" fontSize="9.5" fontWeight="800">5-7 cm</text>
          <text x="570" y="272" fill="#86efac" fontSize="10.2" fontWeight="800">• 5-7 cm NAD raną (bliżej serca)</text>
          <text x="570" y="294" fill="#fca5a5" fontSize="10.2" fontWeight="800">• NIGDY na stawie (kolano/łokieć)</text>
          <text x="570" y="318" fill="#f3f4f6" fontSize="10">• Kręć aż krwotok całkowicie ustanie</text>
          <text x="570" y="340" fill="#fde047" fontSize="10" fontWeight="800">• ZAWSZE zapisz godzinę założenia!</text>
          <text x="570" y="362" fill="#9ca3af" fontSize="9.5">Nie zdejmuj stazy - robi to lekarz.</text>
        </SvgFrame>
      );

    default:
      return null;
  }
}
