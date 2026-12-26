import React from "react";

export const SCHEMATICS_CATALOG = [
  { id: "fire_triangle", title: "Trójkąt spalania", category: "Fizyka pożaru", desc: "Trzy podstawowe czynniki niezbędne do powstania i podtrzymania ognia." },
  { id: "fire_tetrahedron", title: "Czworościan spalania", category: "Fizyka pożaru", desc: "Czwarty element: niezakłócona łańcuchowa reakcja chemiczna." },
  { id: "ics_structure", title: "Struktura Incident Command System (ICS / NIMS)", category: "Dowodzenie", desc: "Standardowa architektura FEMA NIMS: IC, Command Staff i 4 sekcje General Staff." },
  { id: "scba_diagram", title: "Budowa aparatu SCBA i systemu PASS", category: "Wyposażenie", desc: "Główne podzespoły aparatu ochrony dróg oddechowych i alarmu bezruchu." },
  { id: "ppe_diagram", title: "Wyposażenie osobiste strażaka (PPE / Turnout Gear)", category: "Wyposażenie", desc: "Kompletny zestaw ochrony indywidualnej zgodny z koncepcją NFPA 1971 / 1970." },
  { id: "hazmat_zones", title: "Podział miejsca zdarzenia i strefy HAZMAT", category: "HAZMAT", desc: "Strefa gorąca (wykluczenia), ciepła (dekontaminacji) i zimna (wsparcia) z uwzględnieniem wiatru." },
  { id: "nfpa_704", title: "System NFPA 704 (Fire Diamond)", category: "HAZMAT", desc: "Znaczenie pól kolorystycznych, skali 0-4 oraz symboli specjalnych." },
  { id: "apparatus_types", title: "Rodzaje i zadania pojazdów SAFD", category: "Flota", desc: "Podział ról: Engine, Truck/Ladder, Rescue, Wildland, EMT, Command i HAZMAT." },
  { id: "incident_flow", title: "Schemat organizacji interwencji", category: "Operacje", desc: "Pełny cykl działań SAFD od zgłoszenia 911 do raportu końcowego." },
  { id: "transfer_command", title: "Przekazywanie dowodzenia (Transfer of Command)", category: "Dowodzenie", desc: "Bezpieczne przejęcie funkcji IC od pierwszej jednostki przez Battalion Chief." },
  { id: "size_up_receo", title: "Ocena miejsca zdarzenia (Size-Up 360° & RECEO-VS)", category: "Taktyka", desc: "Kolejność priorytetów taktycznych przy pożarach budynków." },
  { id: "radio_comm", title: "Schemat komunikacji radiowej (Zamknięta pętla / CAN)", category: "Łączność", desc: "Model wywołania, potwierdzenia, meldunku CAN i procedury MAYDAY LUNAR." },
  { id: "mvc_scene", title: "Organizacja zabezpieczenia wypadku drogowego", category: "Ratownictwo", desc: "Ustawienie wozu blokującego (blocking), strefy pracy, stabilizacja i ścieżka EMT." },
  { id: "lces_wildland", title: "System bezpieczeństwa LCES & Współpraca służb", category: "Wildland / ICS", desc: "Zasady LCES (CAL FIRE / NWCG) oraz Unified Command dla wielu agencji." },
  { id: "car_anatomy_extrication", title: "Słupki samochodu (A-B-C-D), poduszki i gdzie ciąć", category: "Wypadki drogowe", desc: "Prosty schemat boczny auta: słupki A, B, C, D, strefy poduszek SRS i zasada Peel & Peek." },
  { id: "car_battery_disconnect", title: "Akumulatory (12V i EV) - gdzie są i jak odłączyć", category: "Wypadki / EV", desc: "4 typowe miejsca akumulatora 12V, bateria HV w EV oraz kolejność odpinania minus-plus." },
  { id: "fire_hoses_types", title: 'Amerykańskie węże pożarnicze (1" / 1.75" / 2.5" / 5" LDH)', category: "Gaśnictwo", desc: 'Standard NFPA 1961: porównanie średnic w calach (1", 1.75", 2.5", 5" LDH) oraz przepływ wody.' },
  { id: "hydrant_pass_guide", title: "Hydranty w San Andreas i gaśnica P.A.S.S.", category: "Gaśnictwo", desc: "Zasady podłączania hydrantu w stanie San Andreas oraz 4 obrazkowe kroki użycia gaśnicy." },
  { id: "building_sides_abcd", title: "Strony budynku A-B-C-D i strefa zawalenia", category: "Pożary budynków", desc: "Jak nazywamy ściany budynku w meldunku radiowym oraz gdzie ustawić Engine i Truck." },
  { id: "cpr_quick_visual", title: "Prosta ściąga: RKO, AED i Staza", category: "EMT / Pierwsza pomoc", desc: "Parametry ucisków RKO, miejsca naklejenia elektrod AED oraz zasady zakładania stazy." },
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
      <text x="24" y="25" fill="#e5c158" fontSize="14" fontWeight="800" fontFamily="'IBM Plex Sans', 'Segoe UI', sans-serif">{title}</text>
      <text x="24" y="42" fill="#d1d5db" fontSize="11" fontFamily="'IBM Plex Sans', 'Segoe UI', sans-serif">{subtitle}</text>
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
            { x: 420, t: "LOGISTICS", s: "Łączność, sprzęt,\nwoda, Rehab, EMT", c: "#f59e0b" },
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
        <SvgFrame title="BUDOWA APARATU SCBA I SYSTEMU PASS" subtitle="Prawdziwy aparat Scott Air-Pak NxG2 4.5 - sprężone powietrze (nie czysty tlen)">
          <defs>
            <clipPath id="clipScbaReal"><rect x="220" y="68" width="380" height="285" rx="12" /></clipPath>
          </defs>
          {/* Exact 4:3 frame matching scba-real.jpg (1280x960) -> ZERO distortion, 1:1 coords! */}
          <g clipPath="url(#clipScbaReal)">
            <svg x="220" y="68" width="380" height="285" viewBox="0 0 1280 960">
              <image href="/guides/scba-real.jpg" x="0" y="0" width="1280" height="960" />
              {/* Target dots directly on real Scott Air-Pak components */}
              <circle cx="350" cy="240" r="22" fill="#e5c158" stroke="#0b0708" strokeWidth="6" />
              <circle cx="485" cy="465" r="22" fill="#ef4444" stroke="#fff" strokeWidth="6" />
              <circle cx="220" cy="765" r="22" fill="#38bdf8" stroke="#fff" strokeWidth="6" />
              <circle cx="1025" cy="185" r="22" fill="#22c55e" stroke="#fff" strokeWidth="6" />
              <circle cx="670" cy="460" r="22" fill="#eab308" stroke="#0b0708" strokeWidth="6" />
              <circle cx="755" cy="805" r="22" fill="#f97316" stroke="#fff" strokeWidth="6" />
              <circle cx="1020" cy="720" r="22" fill="#a855f7" stroke="#fff" strokeWidth="6" />
            </svg>
          </g>
          <rect x="220" y="68" width="380" height="285" rx="12" fill="none" stroke="#e5c158" strokeOpacity="0.65" strokeWidth="1.5" />

          {/* Left callouts (dot mapped 1:1: sx = 220 + x*380/1280, sy = 68 + y*285/960) */}
          <line x1="324" y1="139" x2="210" y2="112" stroke="#e5c158" strokeWidth="1.5" />
          <text x="202" y="109" textAnchor="end" fill="#fff" fontSize="11.2" fontWeight="800">1. Noszak i szelki</text>
          <text x="202" y="123" textAnchor="end" fill="#d1d5db" fontSize="9.2">Odporne na ciepło i ciężar</text>

          <line x1="364" y1="206" x2="210" y2="206" stroke="#ef4444" strokeWidth="1.5" />
          <text x="202" y="203" textAnchor="end" fill="#fca5a5" fontSize="11.2" fontWeight="800">2. System PASS</text>
          <text x="202" y="217" textAnchor="end" fill="#d1d5db" fontSize="9.2">Alarm bezruchu ~30 s</text>

          <line x1="285" y1="295" x2="210" y2="305" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="202" y="302" textAnchor="end" fill="#bae6fd" fontSize="11.2" fontWeight="800">3. Automat (MMR)</text>
          <text x="202" y="316" textAnchor="end" fill="#d1d5db" fontSize="9.2">Czerwony przycisk purge</text>

          {/* Right callouts */}
          <line x1="524" y1="123" x2="612" y2="108" stroke="#22c55e" strokeWidth="1.5" />
          <text x="618" y="105" fill="#86efac" fontSize="11.2" fontWeight="800">4. Manometr / konsola</text>
          <text x="618" y="119" fill="#d1d5db" fontSize="9.2">Sprawdź przed wejściem</text>

          <line x1="419" y1="205" x2="612" y2="205" stroke="#eab308" strokeWidth="1.5" />
          <text x="618" y="202" fill="#fde047" fontSize="11.2" fontWeight="800">5. Butla powietrza</text>
          <text x="618" y="216" fill="#d1d5db" fontSize="9.2">Sprężone (4500 PSI), nie tlen</text>

          <line x1="523" y1="282" x2="612" y2="278" stroke="#a855f7" strokeWidth="1.5" />
          <text x="618" y="275" fill="#e9d5ff" fontSize="11.2" fontWeight="800">6. Pas biodrowy</text>
          <text x="618" y="289" fill="#d1d5db" fontSize="9.2">Przenosi ciężar z ramion</text>

          <line x1="444" y1="307" x2="612" y2="338" stroke="#f97316" strokeWidth="1.5" />
          <text x="618" y="335" fill="#fdba74" fontSize="11.2" fontWeight="800">7. Zawór główny</text>
          <text x="618" y="349" fill="#d1d5db" fontSize="9.2">Zawsze otwarty do końca</text>

          {/* Bottom safety bar */}
          <rect x="28" y="366" width="764" height="38" rx="10" fill="#2b1114" stroke="#ef4444" strokeWidth="1.5" />
          <text x="410" y="389" textAnchor="middle" fill="#fecaca" fontSize="10.2" fontWeight="800">
            ZASADA: w każdym dymie i na dogaszaniu (overhaul) zakładasz maskę • alarm niskiego powietrza = natychmiastowe wyjście!
          </text>
        </SvgFrame>
      );

    case "ppe_diagram":
      return (
        <SvgFrame title="WYPOSAŻENIE OSOBISTE STRAŻAKA (PPE / TURNOUT GEAR)" subtitle="Prawdziwe zdjęcia amerykańskiego strażaka w pełnym ubraniu bojowym i SCBA (hełm -> buty)">
          <defs>
            <clipPath id="clipPpeMain"><rect x="270" y="64" width="244" height="332" rx="12" /></clipPath>
            <clipPath id="clipPpeBoots"><rect x="634" y="252" width="132" height="142" rx="12" /></clipPath>
          </defs>
          {/* Exact portrait ratio matching ppe-firefighter-usa.jpg (1280x1739 -> 244x332) */}
          <g clipPath="url(#clipPpeMain)">
            <svg x="270" y="64" width="244" height="332" viewBox="0 0 1280 1739">
              <image href="/guides/ppe-firefighter-usa.jpg" x="0" y="0" width="1280" height="1739" />
              <circle cx="480" cy="265" r="24" fill="#ef4444" stroke="#fff" strokeWidth="7" />
              <circle cx="490" cy="555" r="24" fill="#38bdf8" stroke="#fff" strokeWidth="7" />
              <circle cx="385" cy="1020" r="24" fill="#a855f7" stroke="#fff" strokeWidth="7" />
              <circle cx="630" cy="1360" r="24" fill="#e5c158" stroke="#0b0708" strokeWidth="7" />
              <circle cx="705" cy="485" r="24" fill="#22c55e" stroke="#fff" strokeWidth="7" />
              <circle cx="795" cy="775" r="24" fill="#38bdf8" stroke="#fff" strokeWidth="7" />
              <circle cx="855" cy="1025" r="24" fill="#eab308" stroke="#0b0708" strokeWidth="7" />
              <circle cx="1020" cy="1140" r="24" fill="#e5c158" stroke="#0b0708" strokeWidth="7" />
              <circle cx="1215" cy="1550" r="24" fill="#f97316" stroke="#fff" strokeWidth="7" />
            </svg>
          </g>
          <rect x="270" y="64" width="244" height="332" rx="12" fill="none" stroke="#e5c158" strokeOpacity="0.65" strokeWidth="1.5" />

          {/* Left callouts (sx = 270 + x*244/1280, sy = 64 + y*332/1739) */}
          <line x1="361" y1="115" x2="258" y2="96" stroke="#ef4444" strokeWidth="1.5" />
          <text x="250" y="93" textAnchor="end" fill="#fca5a5" fontSize="11.2" fontWeight="800">1. Hełm strażacki (USA)</text>
          <text x="250" y="107" textAnchor="end" fill="#d1d5db" fontSize="9.1">Tarcza, rondo i osłona przed żarem</text>

          <line x1="363" y1="170" x2="258" y2="170" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="250" y="167" textAnchor="end" fill="#bae6fd" fontSize="11.2" fontWeight="800">2. Maska SCBA</text>
          <text x="250" y="181" textAnchor="end" fill="#d1d5db" fontSize="9.1">Szczelność + nadciśnienie</text>

          <line x1="343" y1="259" x2="258" y2="250" stroke="#a855f7" strokeWidth="1.5" />
          <text x="250" y="247" textAnchor="end" fill="#e9d5ff" fontSize="11.2" fontWeight="800">3. Manometr / PASS</text>
          <text x="250" y="261" textAnchor="end" fill="#d1d5db" fontSize="9.1">Odczyt butli i alarm bezruchu</text>

          <line x1="390" y1="324" x2="258" y2="332" stroke="#e5c158" strokeWidth="1.5" />
          <text x="250" y="329" textAnchor="end" fill="#fde68a" fontSize="11.2" fontWeight="800">4. Pas biodrowy i automat</text>
          <text x="250" y="343" textAnchor="end" fill="#d1d5db" fontSize="9.1">Ciężar butli i przyłącze</text>

          {/* Right upper callouts */}
          <line x1="404" y1="157" x2="526" y2="88" stroke="#22c55e" strokeWidth="1.5" />
          <text x="534" y="85" fill="#86efac" fontSize="11.2" fontWeight="800">5. Kominiarka (Nomex)</text>
          <text x="534" y="99" fill="#d1d5db" fontSize="9.1">Chroni szyję, uszy i głowę</text>

          <line x1="422" y1="212" x2="526" y2="132" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="534" y="129" fill="#bae6fd" fontSize="11.2" fontWeight="800">6. Uprząż SCBA i radio</text>
          <text x="534" y="143" fill="#d1d5db" fontSize="9.1">Trzyma butlę i łączność</text>

          <line x1="433" y1="260" x2="526" y2="176" stroke="#eab308" strokeWidth="1.5" />
          <text x="534" y="173" fill="#fde047" fontSize="11.2" fontWeight="800">7. Latarka kątowa</text>
          <text x="534" y="187" fill="#d1d5db" fontSize="9.1">Światło w zerowej widoczności</text>

          <line x1="464" y1="282" x2="526" y2="220" stroke="#e5c158" strokeWidth="1.5" />
          <text x="534" y="217" fill="#fde68a" fontSize="11.2" fontWeight="800">8. Kurtka bojowa (3 warstwy)</text>
          <text x="534" y="231" fill="#d1d5db" fontSize="9.1">Ogniem, parą i wodą + pasy</text>

          {/* Bottom-right: glove callout + real turnout pants & boots inset (Chicago firefighter) */}
          <line x1="502" y1="360" x2="526" y2="368" stroke="#f97316" strokeWidth="1.5" />
          <text x="530" y="365" fill="#fdba74" fontSize="10.2" fontWeight="800">9. Rękawice</text>
          <text x="530" y="378" fill="#d1d5db" fontSize="8.8">Chwyt i żar</text>

          <g clipPath="url(#clipPpeBoots)">
            <svg x="634" y="252" width="132" height="142" viewBox="160 1290 430 460">
              <image href="/guides/ppe-boots.jpg" x="0" y="0" width="1280" height="1925" />
            </svg>
          </g>
          <rect x="634" y="252" width="132" height="142" rx="12" fill="none" stroke="#e5c158" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="624" y="274" textAnchor="end" fill="#fff" fontSize="10.2" fontWeight="800">10. Spodnie</text>
          <text x="624" y="287" textAnchor="end" fill="#d1d5db" fontSize="8.8">i buty</text>
          <text x="624" y="302" textAnchor="end" fill="#fde047" fontSize="8.8">podnosek +</text>
          <text x="624" y="314" textAnchor="end" fill="#d1d5db" fontSize="8.8">wkładka</text>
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
          <text x="385" y="264" textAnchor="middle" fill="#fde68a" fontSize="9.5">Tylko HAZMAT Tech + pełne PPE</text>
          <text x="385" y="155" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">STREFA CIEPŁA (Warm Zone)</text>
          <text x="385" y="170" textAnchor="middle" fill="#fef3c7" fontSize="10">Dekontaminacja (Decon Corridor)</text>
          <text x="385" y="106" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="800">STREFA ZIMNA (Cold Zone - Wsparcie)</text>
          <text x="385" y="121" textAnchor="middle" fill="#e0f2fe" fontSize="10">Dowództwo ICS • Staging • EMT • Media</text>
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
            { x: 290, y: 185, t: "AMBULANCE / PARAMEDIC", s: "EMT: transport BLS i zaawansowana pomoc ALS", c: "#fb7185" },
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
          <text x="55" y="322" fill="#fff" fontSize="11">• N - Needs (Potrzeby: dodatkowa rota, woda, EMT)</text>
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
          <text x="651" y="344" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700">Szybki wyjazd EMT do szpitala</text>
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
          <text x="410" y="346" textAnchor="middle" fill="#f3f4f6" fontSize="11">SAFD (Gaszenie / WUI) • LSSD / SAHP / LSPD (Ewakuacja i blokady dróg) • SASPR (Tereny parkowe) • EMT (Triage)</text>
          <text x="410" y="366" textAnchor="middle" fill="#9ca3af" fontSize="9.8">Zawsze ustanów LCES przed wejściem na linię pożaru.</text>
        </SvgFrame>
      );

    case "car_anatomy_extrication":
      return (
        <SvgFrame title="SŁUPKI SAMOCHODU (A-B-C-D), PODUSZKI I STREFY CIĘCIA" subtitle="Czysty profil boczny 90° SUV-a - dokładne oznaczenie każdego słupka bez zniekształceń">
          <defs>
            <clipPath id="clipCarProf90"><rect x="28" y="70" width="516" height="233" rx="12" /></clipPath>
          </defs>
          {/* Exact 1:1 ratio: viewBox 1280 x 579 -> 516 x 233 (2.214 vs 2.211) ZERO slice distortion! */}
          <rect x="28" y="70" width="516" height="233" rx="12" fill="#0d080a" />
          <g clipPath="url(#clipCarProf90)">
            <svg x="28" y="70" width="516" height="233" viewBox="0 -64 1280 579">
              <image href="/guides/car-profile-90.jpg" x="0" y="0" width="1280" height="515" />
              {/* Roof SRS danger bar along exact Audi Q5 roof rail */}
              <line x1="646" y1="30" x2="1032" y2="44" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" />
              {/* Exact pillar overlays on real Audi Q5 side view */}
              <line x1="422" y1="176" x2="646" y2="38" stroke="#22c55e" strokeWidth="18" strokeLinecap="round" strokeOpacity="0.92" />
              <line x1="744" y1="170" x2="740" y2="38" stroke="#f59e0b" strokeWidth="20" strokeLinecap="round" strokeOpacity="0.92" />
              <line x1="946" y1="170" x2="912" y2="42" stroke="#22c55e" strokeWidth="18" strokeLinecap="round" strokeOpacity="0.92" />
              <line x1="1085" y1="168" x2="1020" y2="54" stroke="#ef4444" strokeWidth="18" strokeLinecap="round" strokeOpacity="0.92" />
              {/* Safe cut marker circles */}
              <circle cx="534" cy="107" r="20" fill="none" stroke="#86efac" strokeWidth="6" strokeDasharray="8 6" />
              <circle cx="742" cy="104" r="20" fill="none" stroke="#fde047" strokeWidth="6" strokeDasharray="8 6" />
              <circle cx="929" cy="106" r="20" fill="none" stroke="#86efac" strokeWidth="6" strokeDasharray="8 6" />
              {/* Badges directly above roof with vertical leader lines */}
              <line x1="600" y1="10" x2="600" y2="-16" stroke="#22c55e" strokeWidth="5" />
              <rect x="550" y="-56" width="100" height="42" rx="10" fill="#16a34a" stroke="#fff" strokeWidth="3" />
              <text x="600" y="-28" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="900">A</text>

              <line x1="740" y1="30" x2="740" y2="-16" stroke="#f59e0b" strokeWidth="5" />
              <rect x="670" y="-56" width="140" height="42" rx="10" fill="#d97706" stroke="#fff" strokeWidth="3" />
              <text x="740" y="-28" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">B (PAS)</text>

              <line x1="912" y1="36" x2="912" y2="-16" stroke="#22c55e" strokeWidth="5" />
              <rect x="862" y="-56" width="100" height="42" rx="10" fill="#16a34a" stroke="#fff" strokeWidth="3" />
              <text x="912" y="-28" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="900">C</text>

              <line x1="1028" y1="44" x2="1028" y2="-16" stroke="#ef4444" strokeWidth="5" />
              <rect x="978" y="-56" width="100" height="42" rx="10" fill="#dc2626" stroke="#fff" strokeWidth="3" />
              <text x="1028" y="-28" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="900">D</text>
            </svg>
          </g>
          <rect x="28" y="70" width="516" height="233" rx="12" fill="none" stroke="#e5c158" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="38" y="272" width="214" height="22" rx="6" fill="rgba(0,0,0,0.82)" />
          <text x="46" y="287" fill="#fca5a5" fontSize="9.3" fontWeight="800">CZERWONA LINIA = KURTYNY SRS</text>

          {/* Legend panel on right */}
          <rect x="560" y="70" width="235" height="233" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="578" y="96" fill="#e5c158" fontSize="11.5" fontWeight="900">ZNAKI I STREFY</text>
          <rect x="578" y="110" width="18" height="10" rx="3" fill="#22c55e" />
          <text x="604" y="119" fill="#f3f4f6" fontSize="10.2" fontWeight="700">Słupki A / C - bezpieczne</text>
          <text x="604" y="132" fill="#9ca3af" fontSize="9">Tnij po zdjęciu plastiku</text>
          <rect x="578" y="148" width="18" height="10" rx="3" fill="#f59e0b" />
          <text x="604" y="157" fill="#fde047" fontSize="10.2" fontWeight="700">Słupek B (gruby)</text>
          <text x="604" y="170" fill="#9ca3af" fontSize="9">Wzmocniony + napinacz pasa</text>
          <rect x="578" y="186" width="18" height="10" rx="3" fill="#ef4444" />
          <text x="604" y="195" fill="#fca5a5" fontSize="10.2" fontWeight="700">ZAKAZ CIĘCIA</text>
          <text x="604" y="208" fill="#9ca3af" fontSize="9">Kurtyny SRS, słupek D (siłownik),</text>
          <text x="604" y="220" fill="#9ca3af" fontSize="9">napinacze pasów i okolice baku</text>
          <rect x="578" y="236" width="199" height="54" rx="10" fill="rgba(220,38,38,0.18)" stroke="#ef4444" strokeWidth="1" />
          <text x="590" y="254" fill="#fde68a" fontSize="10" fontWeight="900">1. Odsłoń • 2. Sprawdź • 3. Tnij</text>
          <text x="590" y="270" fill="#e5e7eb" fontSize="9.2">Zawsze zdejmij plastik ze słupka,</text>
          <text x="590" y="282" fill="#e5e7eb" fontSize="9.2">zanim przyłożysz nożyce!</text>

          {/* Bottom simple rule bar */}
          <rect x="28" y="318" width="767" height="80" rx="12" fill="#181214" stroke="#e5c158" strokeOpacity="0.45" strokeWidth="1.5" />
          <text x="48" y="343" fill="#e5c158" fontSize="11.5" fontWeight="900">ZASADA PEEL &amp; PEEK (ZDEJMIJ I SPRAWDŹ) - NAJWAŻNIEJSZE PRZY CIĘCIU</text>
          <text x="48" y="364" fill="#f3f4f6" fontSize="10.4">• Pod plastikową osłoną w słupku i dachu może być metalowy nabój poduszki powietrznej pod dużym ciśnieniem.</text>
          <text x="48" y="382" fill="#d1d5db" fontSize="10.2">• Zawsze najpierw stabilizuj auto (kliny/podpory), potem sprawdź klamki (Try before you pry), na końcu tnij słupki.</text>
        </SvgFrame>
      );

    case "car_battery_disconnect":
      return (
        <SvgFrame title="GDZIE SĄ AKUMULATORY (12V I EV) I JAK JE ODŁĄCZYĆ" subtitle="Prawdziwe zdjęcie komory silnika + przekrój pakietu HV (EV / hybryda) i kolejność odpinania">
          <defs>
            <clipPath id="clipBatBay"><rect x="28" y="68" width="320" height="206" rx="12" /></clipPath>
            <clipPath id="clipEvPack"><rect x="28" y="284" width="320" height="104" rx="12" /></clipPath>
          </defs>
          {/* Real battery in engine bay with pixel-accurate callouts on + and - */}
          <g clipPath="url(#clipBatBay)">
            <svg x="28" y="68" width="320" height="206" viewBox="260 220 680 480" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/car-battery-bay.jpg" x="0" y="0" width="1280" height="853" />
              <rect x="0" y="0" width="1280" height="853" fill="rgba(0,0,0,0.14)" />
              {/* Minus clamp (real metal terminal near bottom-right of battery) */}
              <circle cx="696" cy="566" r="40" fill="none" stroke="#22c55e" strokeWidth="10" />
              <line x1="736" y1="566" x2="800" y2="600" stroke="#22c55e" strokeWidth="6" />
              <rect x="752" y="592" width="166" height="58" rx="12" fill="#15803d" stroke="#fff" strokeWidth="3" />
              <text x="835" y="618" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">1. MINUS (-)</text>
              <text x="835" y="639" textAnchor="middle" fill="#dcfce7" fontSize="15" fontWeight="800">NAJPIERW!</text>
              {/* Plus clamp (real red cable & terminal near top-middle of battery) */}
              <circle cx="618" cy="396" r="36" fill="none" stroke="#ef4444" strokeWidth="10" />
              <line x1="654" y1="396" x2="740" y2="355" stroke="#ef4444" strokeWidth="6" />
              <rect x="730" y="314" width="170" height="58" rx="12" fill="#b91c1c" stroke="#fff" strokeWidth="3" />
              <text x="815" y="340" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">2. PLUS (+)</text>
              <text x="815" y="361" textAnchor="middle" fill="#fee2e2" fontSize="15" fontWeight="800">DOP. POTEM</text>
            </svg>
          </g>
          <rect x="28" y="68" width="320" height="206" rx="12" fill="none" stroke="#22c55e" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="38" y="76" width="178" height="22" rx="6" fill="rgba(0,0,0,0.82)" />
          <text x="46" y="91" fill="#86efac" fontSize="9.5" fontWeight="800">KOMORA SILNIKA - AKU 12V</text>

          {/* Real cutaway EV/hybrid HV battery */}
          <g clipPath="url(#clipEvPack)">
            <svg x="28" y="284" width="320" height="104" viewBox="0 0 1280 518" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/ev-battery.jpg" x="0" y="0" width="1280" height="518" />
              <rect x="0" y="0" width="1280" height="518" fill="rgba(0,0,0,0.28)" />
            </svg>
          </g>
          <rect x="28" y="284" width="320" height="104" rx="12" fill="none" stroke="#f97316" strokeWidth="2" />
          <rect x="38" y="356" width="298" height="24" rx="6" fill="rgba(124,45,18,0.92)" />
          <text x="187" y="372" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="900">PAKIET HV (EV / HYBRYDA) - NIE PODPIERAĆ, NIE CIĄĆ!</text>

          {/* Right side top: 4 places where 12V battery hides */}
          <rect x="364" y="68" width="428" height="128" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="382" y="92" fill="#e5c158" fontSize="11.5" fontWeight="900">GDZIE SZUKAĆ AKUMULATORA 12V?</text>
          {[
            { n: "1", c: "#22c55e", t: "Pod maską (najczęściej)", d: "Zwykłe auta osobowe i dostawcze." },
            { n: "2", c: "#38bdf8", t: "W bagażniku (podłoga / bok)", d: "BMW, Mercedes, część hybryd i aut USA." },
            { n: "3", c: "#eab308", t: "Pod fotelem / tylną kanapą", d: "SUV-y i vany (np. Jeep, Dodge, Audi)." },
            { n: "4", c: "#a855f7", t: "W przednim nadkolu", d: "Wybrane modele (np. Chrysler, Dodge)." },
          ].map((item, i) => (
            <g key={item.n}>
              <circle cx={392 + (i % 2) * 206} cy={120 + Math.floor(i / 2) * 44} r="10" fill={item.c} />
              <text x={392 + (i % 2) * 206} y={124 + Math.floor(i / 2) * 44} textAnchor="middle" fill="#0b0708" fontSize="10" fontWeight="900">{item.n}</text>
              <text x={408 + (i % 2) * 206} y={118 + Math.floor(i / 2) * 44} fill="#fff" fontSize="9.9" fontWeight="800">{item.t}</text>
              <text x={408 + (i % 2) * 206} y={132 + Math.floor(i / 2) * 44} fill="#9ca3af" fontSize="8.8">{item.d}</text>
            </g>
          ))}

          {/* Right side bottom: 4 steps */}
          <rect x="364" y="210" width="428" height="178" rx="14" fill="#181214" stroke="#22c55e" strokeOpacity="0.55" strokeWidth="1.5" />
          <text x="382" y="234" fill="#86efac" fontSize="11.5" fontWeight="900">JAK BEZPIECZNIE ODŁĄCZYĆ PRĄD? (4 KROKI)</text>
          {[
            { n: "1", t: "Wyłącz zapłon (w EV odsuń kluczyk >5 m)", d: "Najpierw opuść szyby / otwórz klapę, jeśli działa prąd." },
            { n: "2", t: "NAJPIERW odkręć / przetnij CZARNY MINUS (-)", d: "Dzięki temu klucz nie zrobi zwarcia z karoserią auta!" },
            { n: "3", t: "Zawiń lub zaizoluj zdjętą klemę", d: "Aby nie dotknęła z powrotem bieguna akumulatora." },
            { n: "4", t: "Potem CZERWONY PLUS (+) lub pętla Cut Loop", d: "W ratownictwie stosuje się podwójne cięcie przewodu." },
          ].map((st, i) => (
            <g key={st.n}>
              <rect x="382" y={248 + i * 32} width="22" height="22" rx="6" fill={i === 1 ? "#ef4444" : "#22c55e"} />
              <text x="393" y={263 + i * 32} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">{st.n}</text>
              <text x="412" y={258 + i * 32} fill="#f3f4f6" fontSize="9.9" fontWeight="800">{st.t}</text>
              <text x="412" y={270 + i * 32} fill="#9ca3af" fontSize="8.8">{st.d}</text>
            </g>
          ))}
          <text x="410" y="406" textAnchor="middle" fill="#fdba74" fontSize="9.6" fontWeight="700">Uwaga EV: pomarańczowe przewody niosą wysokie napięcie (400-800V) - NIGDY ich nie dotykaj ani nie tnij!</text>
        </SvgFrame>
      );

    case "fire_hoses_types":
      return (
        <SvgFrame title='AMERYKAŃSKIE WĘŻE POŻARNICZE (1" / 1.75" / 2.5" / 5" LDH)' subtitle="Standardowe średnice w calach (NFPA / LAFD) od linii zasilającej LDH po linię leśną">
          <defs>
            <clipPath id="clipHose75"><rect x="28" y="70" width="212" height="118" rx="12" /></clipPath>
            <clipPath id="clipHoseRack"><rect x="28" y="198" width="212" height="118" rx="12" /></clipPath>
          </defs>
          {/* Real red coiled supply hose photo */}
          <g clipPath="url(#clipHose75)">
            <svg x="28" y="70" width="212" height="118" viewBox="80 60 1120 740" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/fire-hose-75.jpg" x="0" y="0" width="1280" height="853" />
            </svg>
          </g>
          <rect x="28" y="70" width="212" height="118" rx="12" fill="none" stroke="#ef4444" strokeWidth="1.5" />
          <rect x="36" y="160" width="150" height="20" rx="5" fill="rgba(0,0,0,0.82)" />
          <text x="44" y="174" fill="#fca5a5" fontSize="9" fontWeight="800">Linia zasilająca 5&quot; LDH</text>

          {/* Real folded white attack hose photo */}
          <g clipPath="url(#clipHoseRack)">
            <svg x="28" y="198" width="212" height="118" viewBox="280 120 680 580" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/fire-hose-action.jpg" x="0" y="0" width="1280" height="853" />
            </svg>
          </g>
          <rect x="28" y="198" width="212" height="118" rx="12" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="36" y="288" width="166" height="20" rx="5" fill="rgba(0,0,0,0.82)" />
          <text x="44" y="302" fill="#93c5fd" fontSize="9" fontWeight="800">Linia natarcia 1.75&quot;</text>

          {/* 4 US hose rows on right */}
          {[
            { name: '5" LDH (Supply Line)', label: '5"', size: "127 mm • zasilający", r: 21, c: "#eab308", use: "Duża ilość wody z hydrantu lub cysterny do pompy wozu." },
            { name: '2.5" (Heavy Attack / Standpipe)', label: '2.5"', size: "64 mm • ciężkie natarcie", r: 17, c: "#ef4444", use: "Magazyny, duże pożary, rozdzielacz (Wye) i piony hydrantowe." },
            { name: '1.75" (Attack / Crosslay)', label: '1.75"', size: "45 mm • najczęstszy!", r: 13, c: "#3b82f6", use: "Podstawowy wąż do domów, mieszkań i pojazdów (obsługa 2 os.)." },
            { name: '1" / 1.5" (Booster / Forestry)', label: '1"', size: "25-38 mm • leśny", r: 9, c: "#22c55e", use: "Szybkie natarcie na trawy, pożary lasów i dogaszanie." },
          ].map((h, i) => (
            <g key={h.name}>
              <rect x="254" y={70 + i * 63} width="538" height="54" rx="12" fill="#1b1114" stroke={h.c} strokeWidth="1.5" />
              <circle cx="290" cy={97 + i * 63} r={h.r} fill={h.c} fillOpacity="0.22" stroke={h.c} strokeWidth="3" />
              <text x="290" y={100.5 + i * 63} textAnchor="middle" fill="#fff" fontSize="7.4" fontWeight="900">{h.label}</text>
              <text x="326" y={90 + i * 63} fill="#fff" fontSize="11" fontWeight="900">{h.name}</text>
              <text x="776" y={90 + i * 63} textAnchor="end" fill={h.c} fontSize="10" fontWeight="800">{h.size}</text>
              <text x="326" y={110 + i * 63} fill="#d1d5db" fontSize="9.8">{h.use}</text>
            </g>
          ))}

          {/* Flow bar at bottom */}
          <rect x="28" y="328" width="764" height="72" rx="12" fill="#151014" stroke="#e5c158" strokeOpacity="0.5" strokeWidth="1.5" />
          <text x="410" y="348" textAnchor="middle" fill="#e5c158" fontSize="10.5" fontWeight="900">JAK PŁYNIE WODA DO POŻARU?</text>
          {[
            { x: 48, w: 112, t: "1. HYDRANT", c: "#38bdf8" },
            { x: 188, w: 132, t: '2. WĄŻ 5" LDH', c: "#eab308" },
            { x: 348, w: 124, t: "3. POMPA (ENGINE)", c: "#ef4444" },
            { x: 500, w: 126, t: '4. LINIA 1.75"', c: "#3b82f6" },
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
        <SvgFrame title="HYDRANTY W SAN ANDREAS I GAŚNICA P.A.S.S." subtitle="Zasady podłączenia hydrantu miejskiego oraz obsługa gaśnicy ABC według zasady P.A.S.S.">
          <defs>
            <clipPath id="clipHydrant"><rect x="44" y="106" width="128" height="232" rx="10" /></clipPath>
            <clipPath id="clipExt"><rect x="436" y="106" width="132" height="232" rx="10" /></clipPath>
          </defs>
          {/* Left panel: San Andreas yellow SAFD Fire Hydrant */}
          <rect x="28" y="68" width="376" height="328" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="48" y="94" fill="#e5c158" fontSize="11.5" fontWeight="900">HYDRANT W STANIE SAN ANDREAS</text>
          <g clipPath="url(#clipHydrant)">
            <svg x="44" y="106" width="128" height="232" viewBox="468 48 344 624">
              <image href="/gta5/hydrant-gtav.webp" x="0" y="0" width="1280" height="720" />
              {/* Callout circles on hydrant top valve nut & front outlet cap */}
              <circle cx="634" cy="96" r="24" fill="none" stroke="#38bdf8" strokeWidth="11" />
              <circle cx="738" cy="296" r="44" fill="none" stroke="#eab308" strokeWidth="11" />
            </svg>
          </g>
          <rect x="44" y="106" width="128" height="232" rx="10" fill="none" stroke="#eab308" strokeWidth="1.5" />
          <text x="186" y="124" fill="#fde047" fontSize="10.2" fontWeight="900">Hydranty miejskie SA</text>
          <text x="186" y="140" fill="#d1d5db" fontSize="9">Zawsze przepłucz krótko i</text>
          <text x="186" y="152" fill="#d1d5db" fontSize="9">sprawdź ciśnienie przed podpięciem.</text>
          {[
            { n: "1", t: "Nie zastawiaj hydrantu", d: "Stań wozem obok niego." },
            { n: "2", t: "Krótko przepłucz", d: "Otwórz pokrywę na chwilę." },
            { n: "3", t: 'Podepnij 5" LDH / 2.5"', d: "Od hydrantu do pompy." },
            { n: "4", t: "Otwieraj powoli", d: "Poza miastem: Tanker 88." },
          ].map((st, i) => (
            <g key={st.n}>
              <circle cx="196" cy={180 + i * 40} r="10" fill="#38bdf8" />
              <text x="196" y={184 + i * 40} textAnchor="middle" fill="#0b0708" fontSize="9.8" fontWeight="900">{st.n}</text>
              <text x="212" y={178 + i * 40} fill="#fff" fontSize="9.8" fontWeight="800">{st.t}</text>
              <text x="212" y={191 + i * 40} fill="#9ca3af" fontSize="8.8">{st.d}</text>
            </g>
          ))}
          <text x="216" y="380" textAnchor="middle" fill="#fde047" fontSize="9.3" fontWeight="700">Uwaga: niebieskie kółko = zawór u góry • żółte = złącze węża</text>

          {/* Right panel: Real ABC Fire Extinguisher cropped from fire-hose-action.jpg */}
          <rect x="420" y="68" width="372" height="328" rx="14" fill="#1b1114" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <text x="440" y="94" fill="#e5c158" fontSize="11.5" fontWeight="900">OBSŁUGA GAŚNICY: ZASADA P.A.S.S.</text>
          <g clipPath="url(#clipExt)">
            <svg x="436" y="106" width="132" height="232" viewBox="965 290 305 560" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/fire-hose-action.jpg" x="0" y="0" width="1280" height="853" />
              {/* P - pin & safety area */}
              <circle cx="1095" cy="390" r="24" fill="#ef4444" fillOpacity="0.82" stroke="#fff" strokeWidth="4" />
              <text x="1095" y="398" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">P</text>
              {/* S - squeeze lever */}
              <circle cx="1136" cy="378" r="24" fill="#eab308" fillOpacity="0.88" stroke="#fff" strokeWidth="4" />
              <text x="1136" y="386" textAnchor="middle" fill="#0b0708" fontSize="22" fontWeight="900">S</text>
              {/* A - aim nozzle */}
              <circle cx="992" cy="605" r="24" fill="#f97316" fillOpacity="0.88" stroke="#fff" strokeWidth="4" />
              <text x="992" y="613" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="900">A</text>
            </svg>
          </g>
          <rect x="436" y="106" width="132" height="232" rx="10" fill="none" stroke="#ef4444" strokeWidth="1.5" />
          {[
            { k: "P", t: "PULL - Wyciągnij zawleczkę", d: "Zerwij plombę i wysuń bolec.", c: "#ef4444" },
            { k: "A", t: "AIM - Celuj w podstawę", d: "W to co się pali, nie w dym.", c: "#f97316" },
            { k: "S", t: "SQUEEZE - Naciśnij dźwignię", d: "Równym chwytem z dystansu.", c: "#eab308" },
            { k: "S", t: "SWEEP - Zamiataj na boki", d: "Przesuwaj strumień aż zgaśnie.", c: "#22c55e" },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x="578" y={110 + i * 58} width="198" height="48" rx="10" fill="#130b0d" stroke={s.c} strokeWidth="1.5" />
              <circle cx="600" cy={134 + i * 58} r="13" fill={s.c} />
              <text x="600" y={139 + i * 58} textAnchor="middle" fill="#0b0708" fontSize="13" fontWeight="900">{s.k}</text>
              <text x="620" y={130 + i * 58} fill="#fff" fontSize="9.6" fontWeight="800">{s.t}</text>
              <text x="620" y={145 + i * 58} fill="#d1d5db" fontSize="8.8">{s.d}</text>
            </g>
          ))}
          <text x="606" y="380" textAnchor="middle" fill="#fca5a5" fontSize="9.3" fontWeight="700">Zawsze stań tyłem do wyjścia, żeby móc bezpiecznie uciec!</text>
        </SvgFrame>
      );

    case "building_sides_abcd":
      return (
        <SvgFrame title="STRONY BUDYNKU (A-B-C-D) I STREFA ZAWALENIA" subtitle="Widok z góry - ściana A zawsze od ulicy, dalej zgodnie ze wskazówkami zegara">
          <defs>
            <clipPath id="clipHouseAerial"><rect x="172" y="76" width="476" height="246" rx="14" /></clipPath>
          </defs>
          {/* Aerial view cropped 1:1 with central standalone building and road along bottom */}
          <g clipPath="url(#clipHouseAerial)">
            <svg x="172" y="76" width="476" height="246" viewBox="80 88 1120 578">
              <image href="/gta5/house-aerial-gtav.webp" x="0" y="0" width="1280" height="720" />
              <rect x="0" y="0" width="1280" height="720" fill="rgba(11,7,8,0.10)" />
              {/* Single clean red dashed collapse zone framing the standalone building */}
              <rect
                x="442"
                y="162"
                width="290"
                height="282"
                rx="18"
                fill="rgba(239,68,68,0.14)"
                stroke="#ef4444"
                strokeWidth="7"
                strokeDasharray="18 11"
              />
              {/* Label attached directly to top-right corner of the collapse zone box */}
              <rect x="748" y="162" width="272" height="44" rx="10" fill="#991b1b" stroke="#fecaca" strokeWidth="3" />
              <text x="884" y="191" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="900">STREFA ZAWALENIA 1,5x</text>
            </svg>
          </g>
          <rect x="172" y="76" width="476" height="246" rx="14" fill="none" stroke="#e5c158" strokeWidth="2" />
          {/* A/B/C/D badges around the house sides */}
          <rect x="316" y="302" width="188" height="24" rx="8" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
          <text x="410" y="318" textAnchor="middle" fill="#fff" fontSize="10.4" fontWeight="900">A - ALPHA (FRONT / ULICA)</text>
          <rect x="28" y="182" width="136" height="28" rx="8" fill="#3b82f6" stroke="#fff" strokeWidth="1.5" />
          <text x="96" y="200" textAnchor="middle" fill="#fff" fontSize="10.2" fontWeight="900">B - BRAVO (LEWA)</text>
          <rect x="328" y="64" width="164" height="24" rx="8" fill="#f97316" stroke="#fff" strokeWidth="1.5" />
          <text x="410" y="80" textAnchor="middle" fill="#fff" fontSize="10.2" fontWeight="900">C - CHARLIE (TYŁ)</text>
          <rect x="656" y="182" width="136" height="28" rx="8" fill="#22c55e" stroke="#fff" strokeWidth="1.5" />
          <text x="724" y="200" textAnchor="middle" fill="#0b0708" fontSize="10.2" fontWeight="900">D - DELTA (PRAWA)</text>
          {/* Street & apparatus bar */}
          <rect x="28" y="336" width="764" height="54" rx="10" fill="#1f2937" stroke="#6b7280" strokeWidth="1.5" />
          <line x1="28" y1="363" x2="792" y2="363" stroke="#facc15" strokeWidth="2" strokeDasharray="16 12" />
          <circle cx="92" cy="353" r="11" fill="#facc15" stroke="#fff" strokeWidth="2" />
          <text x="92" y="381" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="800">HYDRANT</text>
          <rect x="172" y="344" width="165" height="38" rx="8" fill="#991b1b" stroke="#fecaca" strokeWidth="2" />
          <text x="254" y="367" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">ENGINE (5&quot; LDH -&gt; 1.75&quot;)</text>
          <rect x="492" y="344" width="175" height="38" rx="8" fill="#1e3a8a" stroke="#bfdbfe" strokeWidth="2" />
          <text x="579" y="367" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="900">TRUCK (DRABINA / WEJŚCIE)</text>
          <text x="410" y="408" textAnchor="middle" fill="#d1d5db" fontSize="9.5">Strony liczymy ZAWSZE zgodnie z ruchem wskazówek zegara: A (front) -&gt; B (lewa) -&gt; C (tył) -&gt; D (prawa).</text>
        </SvgFrame>
      );

    case "cpr_quick_visual":
      return (
        <SvgFrame title="PROSTA ŚCIĄGA: RKO, ELEKTRODY AED I STAZA" subtitle="Prawdziwy defibrylator AED (z ekranem klejenia elektrod) oraz realne zakładanie stazy taktycznej">
          <defs>
            <clipPath id="clipAed"><rect x="301" y="108" width="218" height="140" rx="10" /></clipPath>
            <clipPath id="clipTq"><rect x="562" y="108" width="218" height="140" rx="10" /></clipPath>
          </defs>
          {/* Card 1: CPR */}
          <rect x="28" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#ef4444" strokeWidth="2" />
          <text x="149" y="99" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="900">1. RKO (DOROSŁY)</text>
          <circle cx="149" cy="176" r="52" fill="rgba(239,68,68,0.16)" stroke="#ef4444" strokeWidth="3" />
          <text x="149" y="172" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="900">30 : 2</text>
          <text x="149" y="192" textAnchor="middle" fill="#fecaca" fontSize="10">uciski : wdechy</text>
          <text x="48" y="254" fill="#e5c158" fontSize="11" fontWeight="800">• Tempo: 100 - 120 / min</text>
          <text x="48" y="278" fill="#e5c158" fontSize="11" fontWeight="800">• Głębokość: 5 - 6 cm</text>
          <text x="48" y="302" fill="#f3f4f6" fontSize="10.2">• Miejsce: środek klatki piersiowej</text>
          <text x="48" y="326" fill="#f3f4f6" fontSize="10.2">• Pozwól klatce wrócić w górę</text>
          <text x="48" y="350" fill="#fca5a5" fontSize="10.2" fontWeight="700">• Przerwy max &lt; 10 sekund</text>
          <text x="48" y="372" fill="#9ca3af" fontSize="9.4">Zmieniaj osobę uciskającą co 2 min.</text>

          {/* Card 2: Real AED photo */}
          <rect x="289" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#38bdf8" strokeWidth="2" />
          <text x="410" y="99" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="900">2. DEFIBRYLATOR AED</text>
          <g clipPath="url(#clipAed)">
            <svg x="301" y="108" width="218" height="140" viewBox="220 260 760 460" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/aed-real.jpg" x="0" y="0" width="1280" height="963" />
            </svg>
          </g>
          <rect x="301" y="108" width="218" height="140" rx="10" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="309" y="274" fill="#7dd3fc" fontSize="10.2" fontWeight="800">1. Pod prawym obojczykiem</text>
          <text x="309" y="296" fill="#fde047" fontSize="10.2" fontWeight="800">2. Lewy bok, pod pachą</text>
          <text x="309" y="320" fill="#f3f4f6" fontSize="10">• Osusz mokrą klatkę piersiową</text>
          <text x="309" y="344" fill="#fca5a5" fontSize="10" fontWeight="700">• NIE DOTYKAJ pacjenta przy analizie</text>
          <text x="309" y="366" fill="#9ca3af" fontSize="9.4">i podczas wyładowania prądu!</text>

          {/* Card 3: Real Tourniquet photo */}
          <rect x="550" y="72" width="242" height="318" rx="14" fill="#1b1114" stroke="#22c55e" strokeWidth="2" />
          <text x="671" y="99" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="900">3. STAZA (KRWOTOK)</text>
          <g clipPath="url(#clipTq)">
            <svg x="562" y="108" width="218" height="140" viewBox="120 480 540 380" preserveAspectRatio="xMidYMid slice">
              <image href="/guides/tourniquet-real.jpg" x="0" y="0" width="1280" height="905" />
            </svg>
          </g>
          <rect x="562" y="108" width="218" height="140" rx="10" fill="none" stroke="#22c55e" strokeWidth="1.5" />
          <rect x="570" y="220" width="120" height="20" rx="5" fill="rgba(0,0,0,0.82)" />
          <text x="578" y="234" fill="#86efac" fontSize="9.2" fontWeight="900">5-7 cm NAD RANĄ</text>
          <text x="570" y="274" fill="#86efac" fontSize="10.2" fontWeight="800">• 5-7 cm NAD raną (bliżej serca)</text>
          <text x="570" y="296" fill="#fca5a5" fontSize="10.2" fontWeight="800">• NIGDY na stawie (kolano/łokieć)</text>
          <text x="570" y="320" fill="#f3f4f6" fontSize="10">• Kręć aż krwotok całkowicie ustanie</text>
          <text x="570" y="344" fill="#fde047" fontSize="10" fontWeight="800">• ZAWSZE zapisz godzinę założenia!</text>
          <text x="570" y="366" fill="#9ca3af" fontSize="9.4">Nie zdejmuj stazy - robi to lekarz.</text>
        </SvgFrame>
      );

    default:
      return null;
  }
}
