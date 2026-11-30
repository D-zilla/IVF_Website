// Registry of long-form info pages. Routes, the sitemap, llms.txt and
// "Related reading" cards are all built from this list.

import type { InfoPageContent } from "@/lib/types";
import { about } from "./about";
import { experts } from "./experts";
import { fertilityTesting } from "./fertility-testing";
import { icsi } from "./icsi";
import { internationalPatients } from "./international-patients";
import { iui } from "./iui";
import { ivf } from "./ivf";
import { laparoscopyHysteroscopy } from "./laparoscopy-hysteroscopy";
import { privacyPolicy } from "./privacy-policy";
import { treatments } from "./treatments";

/** Treatment detail pages under /treatments/[slug], in menu order. */
export const TREATMENT_PAGES: InfoPageContent[] = [ivf, icsi, iui, fertilityTesting, laparoscopyHysteroscopy];

export const INFO_PAGES: InfoPageContent[] = [
  treatments,
  ...TREATMENT_PAGES,
  internationalPatients,
  about,
  experts,
  privacyPolicy,
];

const BY_PATH = new Map(INFO_PAGES.map((p) => [p.path, p]));

export function getInfoPage(path: string): InfoPageContent | undefined {
  return BY_PATH.get(path);
}

export { about, experts, internationalPatients, privacyPolicy, treatments };
