import { SAFD_METADATA, CATEGORY_DEFINITIONS } from "./articleSchema.js";
import { CAT01_ARTICLES } from "./categories/cat01_informacjePodstawowe.js";
import { CAT02_ARTICLES } from "./categories/cat02_podstawyStrazactwa.js";
import { CAT03_ARTICLES } from "./categories/cat03_wyposazenieStrazaka.js";
import { CAT04_ARTICLES } from "./categories/cat04_pojazdySafd.js";
import { CAT05_ARTICLES } from "./categories/cat05_lacznoscRadiowa.js";
import { CAT06_ARTICLES } from "./categories/cat06_systemDowodzenia.js";
import { CAT07_ARTICLES } from "./categories/cat07_pozaryBudynkow.js";
import { CAT08_ARTICLES } from "./categories/cat08_pozaryPojazdow.js";
import { CAT09_ARTICLES } from "./categories/cat09_wypadkiDrogowe.js";
import { CAT10_ARTICLES } from "./categories/cat10_ratownictwoMedyczne.js";
import { CAT11_ARTICLES } from "./categories/cat11_pozaryLasow.js";
import { CAT12_ARTICLES } from "./categories/cat12_hazmat.js";
import { CAT13_ARTICLES } from "./categories/cat13_ratownictwoSpecjalistyczne.js";
import { CAT14_ARTICLES } from "./categories/cat14_wspolpracaZeSluzbami.js";
import { CAT15_ARTICLES } from "./categories/cat15_scenariuszeRoleplay.js";
import { CAT16_ARTICLES } from "./categories/cat16_szkolenia.js";

export const CATEGORIES = CATEGORY_DEFINITIONS;

export const ALL_ARTICLES = [
  ...CAT01_ARTICLES,
  ...CAT02_ARTICLES,
  ...CAT03_ARTICLES,
  ...CAT04_ARTICLES,
  ...CAT05_ARTICLES,
  ...CAT06_ARTICLES,
  ...CAT07_ARTICLES,
  ...CAT08_ARTICLES,
  ...CAT09_ARTICLES,
  ...CAT10_ARTICLES,
  ...CAT11_ARTICLES,
  ...CAT12_ARTICLES,
  ...CAT13_ARTICLES,
  ...CAT14_ARTICLES,
  ...CAT15_ARTICLES,
  ...CAT16_ARTICLES,
];

export const VEHICLES_LIST = CAT04_ARTICLES;
export const SCENARIOS_LIST = CAT15_ARTICLES;

export { SAFD_METADATA };
