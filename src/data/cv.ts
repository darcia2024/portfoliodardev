/** Projects listed on the CV page, in this order. Everything shown about them comes from projects.ts. */
export const CV_PROJECT_SLUGS = [
  "aina",
  "umrahme",
  "markaz-fiqih",
  "el-massa-travel-management-system",
  "hamasah-international",
  "katalis-erp",
  "kelas-aigypt",
  "talqeeh",
] as const;

/**
 * Every project sorted by what kind of thing it is, in the order the CV shows
 * the groups. A project missing from every group lands in "other".
 */
export const CV_GROUPS = [
  {
    key: "erp",
    slugs: [
      "katalis-erp",
      "hamasah-international",
      "el-massa-travel-management-system",
      "kpi-ppmi-mesir",
      "barber-member-system",
      "igh-tour",
    ],
  },
  {
    key: "webApp",
    slugs: [
      "umrahme",
      "markaz-fiqih",
      "perisa-azhariyah",
      "nemsyi",
      "kael",
      "jalan-cahaya",
      "deenme",
      "masisir-life",
      "jembar-diesel",
      "stroll-around",
    ],
  },
  { key: "ai", slugs: ["aina", "kelas-aigypt", "talqeeh"] },
  {
    key: "website",
    slugs: [
      "dreammecca",
      "pgs-tour",
      "temantiket",
      "oslo-park",
      "symp",
      "rudy-alfarizi",
      "itinerary-mesir",
      "darcia-wedding-invitation",
    ],
  },
  {
    key: "landing",
    slugs: ["aterra", "gallop-madinah", "valeoora", "babas-hasan", "skolahin", "elevgro"],
  },
] as const;

type Localized = { id: string; en: string };

export type CvEntry = {
  title: Localized;
  place: Localized;
  period: string;
};

/**
 * Education and languages are not in the portfolio data yet, so both start
 * empty and their sections stay hidden until entries are added here.
 * Example: { title: { id: "S1 Syariah", en: "BA in Sharia" }, place: { id: "Universitas Al-Azhar, Kairo", en: "Al-Azhar University, Cairo" }, period: "2021 – 2025" }
 */
export const CV_EDUCATION: CvEntry[] = [];

/** Example: { title: { id: "Bahasa Inggris", en: "English" }, place: { id: "Profesional", en: "Professional" }, period: "" } */
export const CV_LANGUAGES: CvEntry[] = [];
