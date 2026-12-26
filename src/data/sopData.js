import { SAFD_METADATA } from "./articleSchema.js";
import { SEC1_CHAPTERS } from "./chapters/sec1_admin.js";
import { SEC2_CHAPTERS } from "./chapters/sec2_comms.js";
import { SEC3_CHAPTERS } from "./chapters/sec3_fire.js";
import { SEC4_CHAPTERS } from "./chapters/sec4_ems.js";
import { SEC5_CHAPTERS } from "./chapters/sec5_rescue.js";
import { SEC6_CHAPTERS } from "./chapters/sec6_ops.js";
import { SEC7_CHAPTERS } from "./chapters/sec7_divisions.js";

export const SOP_GROUPS = [
  { id: "admin", code: "100", title: "Administracja i Organizacja", shortTitle: "Organizacja", icon: "Shield", accent: "#ef4444", description: "Stopnie, zasady służby, mundury, wyposażenie PPE/SCBA i flota pojazdów." },
  { id: "comms", code: "200", title: "Łączność i Dowodzenie", shortTitle: "Radio i ICS", icon: "Radio", accent: "#38bdf8", description: "Znaki wywoławcze, Clear Speech + Kody 1, 2, 3, 4, 6, 7, ICS i współpraca służb." },
  { id: "fire", code: "300", title: "Procedury Gaśnicze", shortTitle: "Gaśnictwo", icon: "Flame", accent: "#f97316", description: "Fizyka pożaru, budynki, pojazdy w tym EV oraz pożary lasów (LCES)." },
  { id: "ems", code: "400", title: "Ratownictwo Medyczne (EMT)", shortTitle: "EMT", icon: "HeartPulse", accent: "#fb7185", description: "Schemat 3S + c-ABCDE, RKO/AED (AHA), EMT vs Paramedic, START i MIST." },
  { id: "rescue", code: "500", title: "Ratownictwo i HazMat", shortTitle: "Ratownictwo", icon: "Biohazard", accent: "#a855f7", description: "Wypadki drogowe, sprzęt hydrauliczny, NFPA 704, ERG i ratownictwo specjalne." },
  { id: "ops", code: "600", title: "Wezwania i Szkolenia", shortTitle: "Wezwania", icon: "Siren", accent: "#e5c158", description: "16 praktycznych kart wezwań alarmowych i program Akademii Probie." },
  { id: "divisions", code: "700", title: "Dywizje i Wydziały", shortTitle: "Dywizje", icon: "Award", accent: "#10b981", description: "Wydziały operacyjne SAFD: SAR, HAZMAT, EMT Bureau, Air Ops, Marine Unit i Fire Marshals Office." },
];

export const ALL_CHAPTERS = [
  ...SEC1_CHAPTERS,
  ...SEC2_CHAPTERS,
  ...SEC3_CHAPTERS,
  ...SEC4_CHAPTERS,
  ...SEC5_CHAPTERS,
  ...SEC6_CHAPTERS,
  ...SEC7_CHAPTERS,
];

// Flat list of vehicles extracted directly from Chapter 104 for VehiclesView
const ch104 = ALL_CHAPTERS.find((c) => c.id === "ch-104");
const ch104Cards = ch104?.sections?.find((s) => s.type === "cards")?.items || [];
export const VEHICLES_CATALOG = ch104Cards.map((v) => ({
  ...v,
  chapterId: "ch-104",
}));

// Flat list of situational callout cards extracted directly from Chapter 601 for ScenariosView
const ch601 = ALL_CHAPTERS.find((c) => c.id === "ch-601");
export const CALLOUT_SCENARIOS = (ch601?.sections || [])
  .filter((s) => s.type === "callout_grid")
  .flatMap((s) => s.items || [])
  .map((c) => ({ ...c, chapterId: "ch-601" }));

export { SAFD_METADATA };
