// Słownik pojęć, skróty amerykańskie i FAQ dla portalu SAFD Station 18.
// Terminologia oparta na standardach USA (NFPA, NIMS/ICS, NWCG, DOT ERG, OSHA) z objaśnieniami po polsku.

export const GLOSSARY_TERMS = [
  {
    term: "Rozgorzenie (Flashover)",
    en: "Flashover",
    def: "Nagłe, niemal jednoczesne zapalenie się wszystkich materiałów palnych w pomieszczeniu w wyniku silnego promieniowania cieplnego z warstwy gorących gazów pod sufitem. Zwykle zachodzi przy ok. 500-600°C (900-1100°F) i stanowi bezpośrednie zagrożenie życia dla ratowników wewnątrz.",
  },
  {
    term: "Wsteczny ciąg płomieni (Backdraft)",
    en: "Backdraft",
    def: "Gwałtowny zapłon lub eksplozja gazów pożarowych nagromadzonych w słabo wentylowanym pomieszczeniu w momencie nagłego dopływu tlenu (np. po otwarciu drzwi lub wybiciu okna). Objawami ostrzegawczymi są m.in. gęsty żółtobrązowy dym, „oddychanie” dymem przez szczeliny, osmalone gorące szyby i brak widocznych płomieni.",
  },
  {
    term: "Przewrót płomieniowy (Rollover)",
    en: "Rollover / Flameover",
    def: "Zapłon wyłącznie nieprzepalonych gazów pożarowych w górnej warstwie dymu pod sufitem bez jednoczesnego zapalenia wyposażenia w pomieszczeniu. Jest to krytyczny sygnał ostrzegawczy poprzedzający flashover.",
  },
  {
    term: "Eksplozja dymu",
    en: "Smoke Explosion",
    def: "Szybki zapłon mieszaniny gazów pożarowych z powietrzem, gdy stężenie paliwa osiągnie zakres wybuchowy (LEL-UEL) poza pierwotną strefą spalania. Różni się od backdraftu tym, że nie wymaga niedoboru tlenu w chwili zapłonu.",
  },
  {
    term: "Rozpoznanie wstępne (Size-Up)",
    en: "Size-Up",
    def: "Ciągły proces oceny sytuacji przez pierwszego przybyłego dowódcę (IC), obejmujący m.in. obejście 360°, ocenę konstrukcji, zachowania dymu, zagrożenia dla ludzi, zasobów wodnych i ryzyk dodatkowych przed wyborem strategii (ofensywnej lub defensywnej).",
  },
  {
    term: "Dogaszanie i rozbiórka ukrytych zarzewi",
    en: "Overhaul",
    def: "Faza działań po opanowaniu głównego pożaru polegająca na wyszukiwaniu i dogaszaniu ukrytych zarzewi w ścianach, sufitach i izolacji (często z użyciem kamery termowizyjnej TIC). W trakcie overhaul nadal wymagane są PPE i SCBA ze względu na toksyczne gazy (CO, HCN).",
  },
  {
    term: "Ochrona mienia (Salvage)",
    en: "Salvage",
    def: "Działania prowadzone równolegle z gaszeniem i po nim w celu ograniczenia strat wtórnych od wody, dymu i ciepła - np. przykrywanie wyposażenia plandekami (salvage covers), odprowadzanie wody czy zabezpieczanie otworów dachowych.",
  },
  {
    term: "Wentylacja taktyczna",
    en: "Ventilation",
    def: "Planowe usuwanie gorących gazów, dymu i pary wodnej z obiektu oraz wprowadzanie świeżego powietrza skoordynowane z natarciem gaśniczym. Nieskoordynowana wentylacja (zanim rota ma wodę na pozycji) może gwałtownie nasilić pożar.",
  },
  {
    term: "Wentylacja nadciśnieniowa (PPV)",
    en: "Positive Pressure Ventilation",
    def: "Metoda wentylacji poziomej polegająca na wprowadzeniu strumienia powietrza wentylatorem przez otwór wlotowy w celu wypchnięcia dymu i ciepła przez zaplanowany otwór wylotowy. Stosowana po opanowaniu ognia lub ściśle skoordynowana z dowódcą natarcia.",
  },
  {
    term: "Wentylacja pionowa",
    en: "Vertical Ventilation",
    def: "Wykonywanie otworów w dachu lub wykorzystanie świetlików/klap dymowych nad ogniskiem pożaru, aby wykorzystać naturalną konwekcję gorących gazów. Wymaga stałej kontroli stateczności dachu.",
  },
  {
    term: "Wejście siłowe",
    en: "Forcible Entry",
    def: "Uzyskiwanie dostępu do zamkniętych budynków, drzwi, bram lub pojazdów przy użyciu narzędzi ręcznych (np. zestawu Irons: Halligan + siekiera toporowa) lub mechanicznych, z zasadą „spróbuj przed wyważeniem” (try before you pry).",
  },
  {
    term: "Uwalnianie poszkodowanych",
    en: "Extrication",
    def: "Techniki stabilizacji, dostępu, cięcia i rozpierania konstrukcji (najczęściej pojazdów po MVC) w celu bezpiecznego wydobycia uwięzionych osób przy jednoczesnej ochronie ratowników i poszkodowanego.",
  },
  {
    term: "Ewidencja sił i środków",
    en: "Accountability",
    def: "System stałego śledzenia tożsamości, przynależności do roty, lokalizacji i czasu pracy każdego strażaka na terenie akcji - najczęściej za pomocą tabliczek imiennych (passport/tag system) i meldunków radiowych.",
  },
  {
    term: "Meldunek stanu osobowego (PAR)",
    en: "Personnel Accountability Report",
    def: "Potwierdzenie obecności i bezpieczeństwa wszystkich członków załogi/roty na żądanie dowódcy (IC). Wywoływany m.in. co 15-20 minut w działaniach wewnętrznych, po zmianie strategii, zawaleniu konstrukcji lub ogłoszeniu MAYDAY.",
  },
  {
    term: "Zespół ratowniczy ds. strażaków (RIT / RIC)",
    en: "Rapid Intervention Team / Crew",
    def: "Wydzielona, w pełni wyposażona (SCBA, lina, narzędzia, zapasowa butla) załoga czekająca w gotowości poza strefą bezpośredniego zagrożenia wyłącznie do natychmiastowej ewakuacji i ratowania strażaków w potrzebie.",
  },
  {
    term: "Zasada 2-In / 2-Out",
    en: "Two-In / Two-Out (OSHA 1910.134)",
    def: "Przepis bezpieczeństwa OSHA stanowiący, że przed wejściem minimum dwuosobowej roty do atmosfery IDLH na zewnątrz muszą pozostać co najmniej dwie osoby w gotowości do ratunku. Wyjątek dotyczy wyłącznie sytuacji bezpośredniego, znanego zagrożenia życia (life rescue).",
  },
  {
    term: "Umundurowanie bojowe",
    en: "Turnout Gear / Bunker Gear",
    def: "Trójwarstwowa odzież ochronna strażaka (warstwa zewnętrzna, bariera przeciwwilgociowa i termiczna) wraz z hełmem, kominiarką (hood), rękawicami i butami. Chroni przed ciepłem i czynnikami mechanicznymi, lecz nie zastępuje SCBA.",
  },
  {
    term: "Hydrant pożarowy",
    en: "Hydrant (Wet/Dry Barrel)",
    def: "Punkt poboru wody z sieci wodociągowej. W ciepłych rejonach USA (w tym w Kalifornii / San Andreas) dominują hydranty mokre (wet barrel) z wodą w korpusie pod ciśnieniem, a w zimnych - suche (dry barrel).",
  },
  {
    term: "Prąd rozproszony (mgłowy)",
    en: "Fog Stream",
    def: "Strumień wody uformowany przez prądownicę w stożek kropel, idealny do szybkiego schładzania gazów pożarowych (gas cooling) i osłony cieplnej. Przy niewłaściwym użyciu może jednak zaburzyć równowagę termiczną warstwy dymu.",
  },
  {
    term: "Prąd zwarty / prosty",
    en: "Straight / Solid Stream",
    def: "Skupiony strumień wody o dużym zasięgu i sile penetracji, skuteczny do bezpośredniego gaszenia zarzewia z bezpiecznej odległości i przy silnym wietrze. Minimalizuje zasysanie powietrza i parowanie na kask ratowników.",
  },
  {
    term: "Obiekty zagrożone (Exposures)",
    en: "Exposures",
    def: "Sąsiednie budynki, pojazdy, zbiorniki, roślinność lub instalacje narażone na przeniesienie się pożaru przez promieniowanie cieplne, konwekcję albo lotne żagwie (embers). Ochrona exposures ma wysoki priorytet taktyczny.",
  },
  {
    term: "Strefa koncentracji sił",
    en: "Staging Area",
    def: "Wyznaczone przez IC bezpieczne miejsce poza bezpośrednim terenem akcji (najczęściej 1-2 przecznice dalej lub przed wjazdem na osiedle), w którym kolejne jednostki oczekują w pełnej gotowości na przydział zadań.",
  },
  {
    term: "Dowództwo Zunifikowane",
    en: "Unified Command (UC)",
    def: "Element systemu ICS, w którym dowódcy różnych służb (np. SAFD, LSPD/BCSO, EMS, HazMat, CAL FIRE) wspólnie ustalają cele i jeden plan działań (IAP) bez utraty odpowiedzialności służbowej za własne siły.",
  },
  {
    term: "Przekazanie dowodzenia",
    en: "Transfer of Command",
    def: "Formalne przejęcie roli Incident Commandera przez wyższego rangą lub bardziej doświadczonego oficera. Wymaga osobistego lub radiowego briefingu (sytuacja, zasoby, zadania, zagrożenia) oraz wyraźnego ogłoszenia na kanale taktycznym.",
  },
  {
    term: "Strefa Gorąca / Ciepła / Zimna",
    en: "Hot / Warm / Cold Zone",
    def: "Trójstrefowy podział miejsca zdarzenia (głównie HazMat i ratownictwo specjalistyczne). Hot Zone (Exclusion) to strefa bezpośredniego zagrożenia (pełne PPE/SCBA), Warm Zone (Contamination Reduction) mieści korytarz dekontaminacji, a Cold Zone (Support) - IC, Staging i EMS.",
  },
  {
    term: "Dekontaminacja wstępna",
    en: "Gross Decon",
    def: "Szybkie wstępne spłukanie wodą (ew. z detergentem) ratownika lub poszkodowanego w celu usunięcia większości sadzy, toksycznych cząstek lub chemikaliów jeszcze przed zdjęciem SCBA i wyjściem do strefy czystej.",
  },
  {
    term: "Dogaszanie pożaru leśnego",
    en: "Mop-Up",
    def: "Systematyczne wygaszanie i przekopywanie żarzących się korzeni, pni i ściółki po zatrzymaniu czoła pożaru leśnego, aby zapobiec jego ponownemu rozprzestrzenieniu po zmianie wiatru.",
  },
  {
    term: "Kontrola zimnego pasa (Cold Trailing)",
    en: "Cold Trailing",
    def: "Technika sprawdzania granicy pożaru leśnego gołą dłonią (z zachowaniem ostrożności) na wypalonym skraju, aby wykluczyć obecność ukrytego żaru bez niepotrzebnego niszczenia gruntu.",
  },
  {
    term: "Strefa styku las-zabudowa (WUI)",
    en: "Wildland-Urban Interface",
    def: "Obszar, gdzie naturalna roślinność i tereny leśne stykają się lub przenikają z zabudową mieszkalną i infrastrukturą. Charakteryzuje się wysokim ryzykiem szybkiego przeniesienia pożaru przez żagwie i trudną ewakuacją.",
  },
  {
    term: "Alert czerwonej flagi",
    en: "Red Flag Warning",
    def: "Komunikat służb meteorologicznych (NWS) o ekstremalnym zagrożeniu pożarowym wywołanym kombinacją niskiej wilgotności powietrza, silnego wiatru i suchej roślinności. Wymaga podwyższonej gotowości i agresywnej odpowiedzi na zgłoszenia.",
  },
  {
    term: "Ucieczka termiczna baterii",
    en: "Thermal Runaway",
    def: "Samonapędzająca się reakcja egzotermiczna w uszkodzonych lub przegrzanych ogniwach litowo-jonowych (EV, hulajnogi, magazyny energii). Prowadzi do emisji toksycznych/palnych gazów, gwałtownego wzrostu temperatury i ryzyka ponownego zapłonu po wielu godzinach.",
  },
  {
    term: "Segregacja medyczna (Triage)",
    en: "Triage",
    def: "Szybkie sortowanie poszkodowanych (np. w zdarzeniu masowym MCI według protokołu START) pod kątem pilności udzielania pomocy medycznej i transportu: Czarny, Czerwony, Żółty, Zielony.",
  },
  {
    term: "Ograniczenie ruchomości kręgosłupa",
    en: "Spinal Motion Restriction (SMR)",
    def: "Współczesny standard EMS zastępujący sztywną, rutynową immobilizację na desce ortopedycznej. Polega na ograniczeniu ruchów szyi/tułowia (kołnierz, stabilizacja ręczna, nosze próżniowe lub nosze ambulansu) u pacjentów ze wskazaniami klinicznymi.",
  },
  {
    term: "Strefa zawalenia",
    en: "Collapse Zone",
    def: "Strefa bezpieczeństwa wokół niestabilnego budynku wyznaczana na odległość minimum 1,5 × wysokość ściany. W działaniach defensywnych ratownicy i pojazdy nie mogą przebywać w jej obrębie.",
  },
  {
    term: "Alarm MAYDAY",
    en: "MAYDAY Call",
    def: "Kodyfikowany sygnał najwyższego priorytetu wzywający natychmiastową pomoc dla strażaka w bezpośrednim zagrożeniu (uwięzienie, brak powietrza, upadek, dezorientacja). Wymaga wyciszenia zbędnego ruchu radiowego, zebrania danych LUNAR i aktywacji RIT.",
  },
  {
    term: "Punkt zakotwiczenia (pożar lasu)",
    en: "Anchor Point",
    def: "Bezpieczne miejsce na granicy pożaru leśnego (droga, rzeka, spalony czarny obszar - black), od którego rozpoczyna się budowę linii obrony (fireline), aby zminimalizować ryzyko obejścia ratowników przez ogień.",
  },
  {
    term: "Pas przeciwpożarowy / Linia obrony",
    en: "Fireline / Handline",
    def: "Pas terenu pozbawiony materiałów palnych aż do gleby mineralnej, ograniczający rozprzestrzenianie się ognia w terenie otwartym. Może być wykonany ręcznie (handline) lub ciężkim sprzętem (dozerline).",
  },
  {
    term: "Strefa bezpieczna wokół budynku",
    en: "Defensible Space",
    def: "Obszar wokół domu w strefie WUI oczyszczony lub przerzedzony z suchej roślinności i łatwopalnych przedmiotów, umożliwiający strażakom bezpieczną obronę obiektu.",
  },
  {
    term: "Szybkie wydobycie (Rapid Extrication)",
    en: "Rapid Extrication",
    def: "Natychmiastowe ewakuowanie poszkodowanego z pojazdu przy użyciu minimalnej stabilizacji, stosowane wyłącznie przy bezpośrednim zagrożeniu życia (pożar, niestabilność, zatrzymanie krążenia) lub gdy pacjent blokuje dostęp do ciężej rannego.",
  },
  {
    term: "Dowóz wody wahadłowy",
    en: "Water Shuttle / Tender Ops",
    def: "System ciągłego zaopatrzenia w wodę na obszarach bez hydrantów przy użyciu cystern (Water Tender/Tanker), przenośnych zbiorników składanych (dump tanks) i stanowiska tankowania (fill site).",
  },
  {
    term: "Atmosfera IDLH",
    en: "Immediately Dangerous to Life or Health",
    def: "Atmosfera stanowiąca bezpośrednie zagrożenie dla życia, zdrowia lub uniemożliwiająca samodzielną ucieczkę (niedobór tlenu poniżej 19,5%, dym, toksyczne gazy). Wymaga bezwzględnego użycia SCBA.",
  },
  {
    term: "Strategia ofensywna / defensywna",
    en: "Offensive vs Defensive Strategy",
    def: "Ofensywna oznacza aktywne natarcie wewnętrzne w celu szybkiego ugaszenia pożaru i ratowania ludzi. Defensywna (exterior) polega na gaszeniu z zewnątrz i ochronie exposures, gdy konstrukcja lub intensywność pożaru wyklucza bezpieczne wejście.",
  },
  {
    term: "Zasada ryzyko-korzyść",
    en: "Risk-Benefit Rule",
    def: "Podstawowa doktryna taktyczna USA: „Podejmiemy duże ryzyko, aby uratować życie, które można ocalić; umiarkowane ryzyko dla mienia; i żadnego ryzyka dla życia lub mienia już utraconego”.",
  },
  {
    term: "Złota godzina",
    en: "Golden Hour",
    def: "Koncepcja ratownictwa urazowego podkreślająca, że szybkie rozpoznanie, zatrzymanie masywnego krwotoku i transport pacjenta z ciężkim urazem do ośrodka urazowego (Trauma Center) w ciągu pierwszej godziny radykalnie zwiększają szansę przeżycia.",
  },
];

export const US_ACRONYMS = [
  { code: "SCBA", full: "Self-Contained Breathing Apparatus", pl: "Aparat ochrony dróg oddechowych z niezależnym zapasem sprężonego powietrza" },
  { code: "PASS", full: "Personal Alert Safety System", pl: "System alarmu bezruchu strażaka zintegrowany ze SCBA (głośny sygnał przy braku ruchu ~30 s)" },
  { code: "PPE", full: "Personal Protective Equipment", pl: "Środki ochrony indywidualnej (hełm, kominiarka, ubranie bojowe, rękawice, buty)" },
  { code: "TIC", full: "Thermal Imaging Camera", pl: "Kamera termowizyjna do szukania ludzi, zarzewi pożaru i oceny warstwy cieplnej" },
  { code: "ICS", full: "Incident Command System", pl: "Ujednolicony system dowodzenia zdarzeniem stosowany przez wszystkie służby w USA" },
  { code: "NIMS", full: "National Incident Management System", pl: "Krajowy system zarządzania incydentami FEMA obejmujący m.in. strukturę ICS" },
  { code: "IC", full: "Incident Commander", pl: "Dowódca zdarzenia odpowiedzialny za strategię, bezpieczeństwo i alokację zasobów" },
  { code: "IAP", full: "Incident Action Plan", pl: "Plan działań ratowniczych (ustny przy małych akcjach, pisemny przy dużych incydentach)" },
  { code: "PIO", full: "Public Information Officer", pl: "Oficer prasowy i ds. informacji publicznej współpracujący z mediami oraz mieszkańcami" },
  { code: "RIT", full: "Rapid Intervention Team", pl: "Zespół szybkiego reagowania wydzielony wyłącznie do ratowania strażaków" },
  { code: "RIC", full: "Rapid Intervention Crew", pl: "Alternatywna (często zachodnia/kalifornijska) nazwa dla RIT - załoga ratownicza ds. strażaków" },
  { code: "PAR", full: "Personnel Accountability Report", pl: "Raport stanu osobowego potwierdzający, że wszyscy strażacy są obecni i bezpieczni" },
  { code: "CAN", full: "Conditions, Actions, Needs", pl: "Krótki meldunek taktyczny: Warunki, Podejmowane działania, Potrzeby" },
  { code: "LUNAR", full: "Location, Unit, Name, Assignment/Air, Resources", pl: "Schemat meldunku podczas MAYDAY: Lokalizacja, Jednostka, Nazwisko, Zadanie/Powietrze, Potrzebne zasoby" },
  { code: "RECEO-VS", full: "Rescue, Exposures, Confinement, Extinguishment, Overhaul - Ventilation, Salvage", pl: "Kolejność priorytetów taktycznych w pożarach budynków (V i S realizowane w miarę możliwości)" },
  { code: "LCES", full: "Lookouts, Communications, Escape Routes, Safety Zones", pl: "Zasady bezpieczeństwa w pożarach lasów: Obserwatorzy, Łączność, Drogi ewakuacji, Strefy bezpieczne" },
  { code: "WUI", full: "Wildland-Urban Interface", pl: "Strefa styku lasów/roślinności otwartej z zabudową mieszkalną i infrastrukturą" },
  { code: "EMT", full: "Emergency Medical Technician", pl: "Ratownik medyczny poziomu podstawowego (BLS) - stabilizacja, tlen, AED, tamowanie krwotoków" },
  { code: "EMR", full: "Emergency Medical Responder", pl: "Pierwszy ratownik medyczny - podstawowe czynności ratujące życie przed przybyciem ambulansu" },
  { code: "ALS", full: "Advanced Life Support", pl: "Zaawansowane czynności ratunkowe (Paramedic): intubacja, dostęp dożylny, leki, kardiowerter/EKG" },
  { code: "BLS", full: "Basic Life Support", pl: "Podstawowe czynności ratunkowe realizowane przez EMT i strażaków bez procedur inwazyjnych" },
  { code: "CPR", full: "Cardiopulmonary Resuscitation", pl: "Resuscytacja krążeniowo-oddechowa (RKO)" },
  { code: "AED", full: "Automated External Defibrillator", pl: "Automatyczny defibrylator zewnętrzny analizujący rytm serca" },
  { code: "ABCDE", full: "Airway, Breathing, Circulation, Disability, Exposure", pl: "Ustrukturyzowane badanie pierwotne pacjenta (drogi oddechowe, oddech, krążenie, neurologia, ekspozycja)" },
  { code: "XABCDE", full: "eXsanguinating hemorrhage + ABCDE", pl: "Urazowy schemat badania rozpoczynający się od natychmiastowego tamowania masywnych krwotoków" },
  { code: "START", full: "Simple Triage and Rapid Treatment", pl: "Protokół szybkiej segregacji medycznej (Czarny/Czerwony/Żółty/Zielony) w zdarzeniach masowych" },
  { code: "MCI", full: "Mass Casualty Incident", pl: "Zdarzenie masowe, w którym liczba poszkodowanych przekracza bieżące możliwości sił na miejscu" },
  { code: "MIST", full: "Mechanism, Injuries, Signs/Symptoms, Treatments", pl: "Zwięzły schemat przekazania pacjenta urazowego do zespołu EMS/szpitala" },
  { code: "SAMPLE", full: "Signs/Symptoms, Allergies, Medications, Past history, Last oral intake, Events", pl: "Standardowy wywiad medyczny zbierany od pacjenta lub świadków" },
  { code: "PCR", full: "Patient Care Report", pl: "Karta medyczna / raport z opieki nad pacjentem (dokumentacja prawna i kliniczna zdarzenia)" },
  { code: "NFPA", full: "National Fire Protection Association", pl: "Amerykańska organizacja tworząca normy pożarnicze i bezpieczeństwa (np. NFPA 704, 1500, 1971)" },
  { code: "FEMA", full: "Federal Emergency Management Agency", pl: "Federalna Agencja Zarządzania Kryzysowego koordynująca duże katastrofy i system NIMS" },
  { code: "USFA", full: "U.S. Fire Administration", pl: "Amerykańska Administracja Pożarnicza podległa FEMA - szkolenia, statystyki i badania" },
  { code: "OSHA", full: "Occupational Safety and Health Administration", pl: "Agencja BHP w USA - twórca m.in. przepisów 2-In/2-Out (29 CFR 1910.134)" },
  { code: "NIOSH", full: "National Institute for Occupational Safety and Health", pl: "Instytut badający wypadki śmiertelne strażaków (LODD) i certyfikujący aparaty SCBA" },
  { code: "CAL FIRE", full: "California Department of Forestry and Fire Protection", pl: "Kalifornijska służba ochrony lasów i przeciwpożarowej - wzorzec dla taktyki WUI w USA" },
  { code: "NWCG", full: "National Wildfire Coordinating Group", pl: "Krajowa grupa koordynująca standardy szkolenia i taktyki pożarów lasów (np. LCES)" },
  { code: "ERG", full: "Emergency Response Guidebook", pl: "Podręcznik reagowania na zdarzenia HazMat (strefy ewakuacji i izolacji na podstawie numeru UN)" },
  { code: "DOT", full: "Department of Transportation", pl: "Departament Transportu USA - system tabliczek ostrzegawczych HazMat na pojazdach" },
  { code: "HAZWOPER", full: "Hazardous Waste Operations and Emergency Response", pl: "Standard OSHA (29 CFR 1910.120) określający poziomy wyszkolenia w zdarzeniach HazMat" },
  { code: "US&R", full: "Urban Search and Rescue", pl: "Grupa miejskiego poszukiwania i ratownictwa w gruzowiskach i zawalonych budynkach" },
  { code: "MVC", full: "Motor Vehicle Collision", pl: "Wypadek lub kolizja pojazdu mechanicznego (dawniej często nazywana MVA)" },
  { code: "EV", full: "Electric Vehicle", pl: "Pojazd elektryczny z akumulatorem wysokiego napięcia (HV) i ryzykiem thermal runaway" },
  { code: "CO", full: "Carbon Monoxide", pl: "Tlenek węgla (czad) - bezwonny, bezbarwny i silnie toksyczny gaz powstający przy niepełnym spalaniu" },
  { code: "LPG", full: "Liquefied Petroleum Gas", pl: "Skroplony gaz ropopochodny (np. propan/butan) - cięższy od powietrza, gromadzi się w zagłębieniach" },
  { code: "IDLH", full: "Immediately Dangerous to Life or Health", pl: "Atmosfera natychmiastowo zagrażająca życiu lub zdrowiu - wymaga pełnej ochrony dróg oddechowych" },
];

export const FAQ_ITEMS = [
  {
    q: "Czym różnią się realne procedury USA od realiów FiveM RP w SAFD Station 18?",
    a: "Portal opiera się na prawdziwych standardach amerykańskich (NFPA, NIMS/ICS, NWCG, OSHA, AHA), aby budować spójną i realistyczną rozgrywkę. W FiveM RP upraszczamy jednak czas trwania niektórych czynności (np. napełnianie butli, dekontaminacja, cięcie auta), liczbę wozów z jednego wezwania czy procedury formalne, gdy brakuje pełnej obsady - zachowując przy tym logikę bezpieczeństwa, kolejność działań i poprawną komunikację.",
  },
  {
    q: "Czy używamy kodów radiowych?",
    a: "W SAFD obowiązuje Clear Speech (czysta mowa po polsku, bez kodów dziesiętnych 10-x). Do szybkiego określenia priorytetu dojazdu i statusu używamy wyłącznie kodów: Kod 1 (rutynowy), Kod 2 (pilny bez syreny), Kod 3 (alarmowy - światła i syrena), Kod 4 (sytuacja opanowana), Kod 6 (na miejscu / w terenie) oraz Kod 7 (przerwa na posiłek). Dodatkowo działają uniwersalne hasła MAYDAY, PAR i schemat CAN.",
  },
  {
    q: "Jaka jest różnica między EMT (BLS) a Paramedic (ALS)?",
    a: "EMT (Emergency Medical Technician) działa w zakresie BLS: ocena XABCDE/SAMPLE, tlenoterapia, AED/CPR, tamowanie krwotoków, stabilizacja urazów (SMR) i wsparcie transportu. Certyfikowany Paramedic oraz Firefighter/Paramedic realizują poziom ALS: zaawansowane udrażnianie dróg oddechowych (np. intubacja), dostęp dożylny/doszpikowy (IV/IO), interpretacja 12-odprowadzeniowego EKG, defibrylacja ręczna oraz podawanie leków ratunkowych pod nadzorem Paramedic In Charge.",
  },
  {
    q: "Jaka jest rola SAFD Station 18 oraz Stacja 69 i jakie pojazdy tam stacjonują?",
    a: "Station 18 i Stacja 69 to remizy operacyjne SAFD obejmujące interwencje miejskie, techniczne, medyczne i podmiejskie/WUI. Typowy podział ról obejmuje: Engine (linia gaśnicza, pompa, zbiornik wody), Truck/Ladder (drabina - wymagane Szkolenie z użycia drabiny, wentylacja, forcible entry), Rescue/Squad (ratownictwo techniczne, MVC, Search & Rescue), Brush (tereny leśne i WUI), Tender (dowóz wody) oraz Ambulance/Rescue Ambulance (EMS).",
  },
  {
    q: "Jak zgłaszać błędy w SOP lub propozycje aktualizacji procedur?",
    a: "Każdą nieścisłość, przestarzałą normę lub sugestię usprawnienia rozgrywki zgłaszaj do Command (Fire Chief / Chief Deputy / Deputy Chief / Assistant Chief / Battalion Chief) lub oficera stacji (Captain / Lieutenant) przez kanał ticketów lub forum wewnętrzne. Podaj nazwę rozdziału, opis problemu oraz ewentualne źródło (NFPA, NWCG, AHA, regulamin serwera).",
  },
  {
    q: "Jakie szkolenia musi przejść nowy rekrut (Probationary Firefighter)?",
    a: "Okres próbny obejmuje zaliczenie modułów teoretycznych z Podręcznika Probie, praktyczne sprawdzenie zakładania PPE i SCBA, łączności radiowej (Plain Text, CAN, LUNAR, MAYDAY), podstaw MVC/extrication, test egzaminacyjny z wynikiem co najmniej 80% oraz końcowy odbiór instruktorski (Final Probie Sign-Off). Certyfikacje takie jak Szkolenie z użycia drabiny, Search & Rescue lub HAZMAT zdobywa się po awansie na Firefighter.",
  },
  {
    q: "Kiedy na miejscu akcji uruchamia się Unified Command (Dowództwo Zunifikowane)?",
    a: "Zawsze wtedy, gdy zdarzenie wymaga skoordynowanych działań wielu służb lub jurysdykcji - np. duży wypadek drogowy z zablokowaną autostradą (SAFD + LSPD/SAHP), zdarzenie masowe (MCI), pożar WUI na granicy powiatów czy wyciek HazMat. Dowódcy służb pracują razem w jednym punkcie Command Post nad wspólnym planem działań.",
  },
  {
    q: "Kiedy w RP musimy bezwzględnie zakładać aparat SCBA?",
    a: "Przy każdym wejściu do zadymionego budynku, podczas pożarów pojazdów (szczególnie EV i wnętrza), w pobliżu nieznanych gazów/dymów (HazMat) oraz podczas fazy overhaul, gdy nadal występują toksyczne opary CO i cyjanowodoru. Zasada: „Jeśli czujesz dym lub nie wiesz, czym oddychasz - zakładasz maskę”.",
  },
  {
    q: "Jak postępujemy przy pożarze pojazdu elektrycznego (EV) w realiach RP?",
    a: "Podchodzimy z wiatrem i z ukosa (z dala od osi przedniej/tylnej), odcinamy lub potwierdzamy wyłączenie układu wysokiego napięcia, sprawdzamy temperaturę baterii kamerą TIC i używamy dużych ilości wody do chłodzenia pakietu ogniw (nie licząc na szybkie ugaszenie pianą czy gaśnicą proszkową). Po stłumieniu ognia monitorujemy pojazd pod kątem ponownego zapłonu (re-ignition) i informujemy pomoc drogową.",
  },
  {
    q: "Czy w każdym pożarze musimy wyznaczać RIT/RIC?",
    a: "W działaniach wewnętrznych w atmosferze IDLH tak - wymaga tego zasada OSHA 2-In/2-Out. Jeśli na serwerze w danym momencie na służbie jest tylko jeden wóz z 2-3 osobami, informujemy dyspozytora o ograniczeniu zasobów, priorytetyzujemy bezpieczeństwo i stosujemy strategię defensywną, chyba że potwierdzono bezpośrednie zagrożenie życia do natychmiastowego ratunku.",
  },
  {
    q: "Do czego służy meldunek CAN i jak często go nadawać?",
    a: "CAN (Conditions - Actions - Needs) to zwięzły sposób raportowania z odcinka bojowego bez zatykania kanału radiowego. Nadajemy go po zajęciu pozycji, po wejściu do obiektu, przy istotnej zmianie warunków (np. przebicie ognia na dach) oraz zawsze wtedy, gdy potrzebujemy dodatkowych sił, wody lub narzędzi.",
  },
  {
    q: "Kiedy ogłasza się alarm MAYDAY i co robią pozostali strażacy?",
    a: "MAYDAY ogłasza każdy strażak (lub jego partner), który znalazł się w nagłym zagrożeniu: brak lub krytycznie niski poziom powietrza, uwięzienie, upadek przez strop, dezorientacja lub nagłe pogorszenie stanu zdrowia. Pozostali utrzymują bezwzględną ciszę radiową na kanale taktycznym, kontynuują swoje zadania i czekają na rozkazy IC - wyłącznie dowódca i RIT przejmują akcję ratunkową.",
  },
  {
    q: "Co zrobić, gdy na miejscu akcji wykryjemy substancję niebezpieczną (HazMat) i nie mamy pełnego zespołu HazMat?",
    a: "Stosujemy zasadę „Rozpoznaj, Odizoluj, Powiadom” (Identify - Isolate - Notify): zatrzymujemy pojazd pod wiatr i wyżej niż wyciek, używamy lornetki do odczytania tabliczek DOT/numeru UN, sprawdzamy dystans izolacji w podręczniku ERG, wyznaczamy strefy (Hot/Warm/Cold) i wzywamy specjalistyczną jednostkę HazMat. Nie wchodzimy w obłok ani rozlewisko w zwykłym ubraniu bojowym.",
  },
  {
    q: "Czym różni się Overhaul od Mop-Up?",
    a: "Oba terminy oznaczają dogaszanie ukrytych zarzewi, ale Overhaul dotyczy pożarów budynków/obiektów (otwieranie ścian, sufitów, użycie TIC w PPE/SCBA), a Mop-Up stosuje się w pożarach lasów i traw (przekopywanie korzeni, chłodzenie popiołu wodą i ręcznymi narzędziami, jak Pulaski czy McLeod).",
  },
  {
    q: "Czy można opuścić miejsce zdarzenia bez wykonania dokumentacji (PCR / raportu akcji)?",
    a: "W RP każdy incydent zakończony pomocą medyczną powinien mieć krótki wpis PCR (dane pacjenta, MIST/SAMPLE, wykonane procedury, przekazanie), a każdy poważniejszy pożar lub akcja techniczna - podstawowy raport w systemie CAD lub na Discordzie/panelu frakcji. Ułatwia to kontynuację wątków i analizę poakcyjną (AAR).",
  },
  {
    q: "Jak wygląda współpraca SAFD z LSPD/BCSO na miejscu wypadku drogowego (MVC)?",
    a: "Policja zabezpiecza zewnętrzny ruch drogowy, kieruje objazdami i prowadzi dochodzenie, natomiast SAFD odpowiada za bezpieczeństwo bezpośredniej strefy roboczej (blocking apparatus pod kątem, stabilizacja pojazdów, odłączenie akumulatora, gaszenie, extrication i opieka EMS). Obaj dowódcy szybko ustalają wspólny punkt kontaktu i kolejność ewakuacji.",
  },
  {
    q: "Jak długo trwa standardowa faza Probie i jak awansować na pełnego strażaka?",
    a: "Czas trwania zależy od aktywności na służbie i tempa opanowania materiału (najczęściej od kilku dni do kilku tygodni w RP). Awans wymaga zaliczenia wszystkich pięciu arkuszy instruktorskich, zdania egzaminu teoretycznego (min. 80%), braku poważnych naruszeń BHP/RP oraz pozytywnej opinii instruktora i oficera prowadzącego.",
  },
  {
    q: "Dlaczego w strefie WUI tak często mówi się o LCES?",
    a: "Pożary roślinności zmieniają kierunek w ciągu sekund przy zmianie wiatru lub ukształtowania terenu (komin terenowy, siodło). LCES (Lookouts, Communications, Escape Routes, Safety Zones) musi być wyznaczone i potwierdzone przez całą załogę przed rozpoczęciem pracy przy linii ognia - to najważniejsza bariera przed uwięzieniem strażaków przez płomienie.",
  },
];
