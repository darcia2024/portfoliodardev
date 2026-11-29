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
