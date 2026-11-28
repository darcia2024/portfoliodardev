/**
 * Services, packages and prices for the profile & pricelist page. Change the
 * numbers here; the page and its PDF both read from this file. Package names,
 * descriptions and feature lists live in messages/*.json under profilePage.services.
 * Each package lists portfolio projects built at that level as its examples.
 */
export const PRICES_VALID_FROM = { id: "November 2026", en: "November 2026" } as const;

export const SERVICES = [
  {
    key: "businessWebsite",
    tiers: [
      { key: "landing", price: 750_000, examples: ["babas-hasan", "skolahin"] },
      { key: "company", price: 1_500_000, recommended: true, examples: ["gallop-madinah", "pgs-tour"] },
      { key: "catalog", price: 3_500_000, examples: ["dreammecca", "aterra"] },
    ],
  },
  {
    key: "onlineClass",
    tiers: [
      { key: "basic", price: 3_500_000, examples: ["kelas-aigypt"] },
      { key: "complete", price: 5_000_000, recommended: true, examples: ["markaz-fiqih"] },
      { key: "academy", price: 7_500_000, examples: ["perisa-azhariyah"] },
    ],
  },
  {
    key: "onlineShop",
    tiers: [
      { key: "storefront", price: 5_000_000, examples: ["nemsyi"] },
      { key: "tidyShop", price: 7_500_000, recommended: true, examples: ["jembar-diesel"] },
      { key: "merchant", price: 10_000_000, examples: ["kael"] },
    ],
  },
  {
    key: "registration",
    tiers: [
      { key: "tidy", price: 3_500_000, examples: ["temantiket"] },
      { key: "smooth", price: 6_500_000, examples: ["igh-tour"] },
      { key: "grow", price: 9_500_000, recommended: true, examples: ["stroll-around"] },
    ],
  },
  {
    key: "internalSystem",
    tiers: [
      { key: "starter", price: 5_000_000, examples: ["barber-member-system"] },
      { key: "business", price: 10_000_000, recommended: true, examples: ["katalis-erp", "el-massa-travel-management-system"] },
      { key: "enterprise", price: 15_000_000, startingAt: true, examples: ["hamasah-international", "kpi-ppmi-mesir"] },
    ],
  },
  {
    key: "digitalProduct",
    tiers: [
      { key: "mvp", price: 7_000_000, examples: ["talqeeh"] },
      { key: "growth", price: 12_000_000, recommended: true, examples: ["aina"] },
      { key: "scale", price: 25_000_000, startingAt: true, examples: ["umrahme"] },
    ],
  },
] as const;

export type ServiceKey = (typeof SERVICES)[number]["key"];

/** Smaller services quoted in past offers; names and notes live in messages under profilePage.extras. */
/**
 * Grouped so each option has a short code a client can quote in chat ("saya mau U2").
 * Keep codes stable once published: clients may already refer to them.
 */
export const EXTRA_GROUPS = [
  {
    key: "eduVideo",
    items: [
      { key: "videoTrial", code: "E1", price: 900_000 },
      { key: "videoRoutine", code: "E2", price: 2_000_000 },
      { key: "videoActive", code: "E3", price: 2_800_000 },
    ],
  },
  {
    key: "ugcVideo",
    items: [
      { key: "ugcSingle", code: "U1", price: 300_000 },
      { key: "ugcPack8", code: "U2", price: 2_000_000 },
      { key: "ugcPack10", code: "U3", price: 2_400_000 },
    ],
  },
  {
    key: "explainerVideo",
    sample: { video: "/videos/explainer-ep02.mp4", poster: "/videos/explainer-ep02-poster.jpg" },
    items: [
      { key: "explainerSingle", code: "X1", price: 300_000 },
      { key: "explainerPack8", code: "X2", price: 2_000_000 },
      { key: "explainerPack10", code: "X3", price: 2_400_000 },
    ],
  },
  {
    key: "onlineCv",
    items: [
      { key: "cvBasic", code: "C1", price: 450_000 },
      { key: "cvPlus", code: "C2", price: 750_000 },
      { key: "cvFull", code: "C3", price: 950_000 },
    ],
  },
  {
    key: "testimonial",
    items: [
      { key: "testimonialSite", code: "T1", price: 650_000 },
      { key: "testimonialVoice", code: "T2", price: 200_000 },
    ],
  },
  {
    key: "design",
    items: [
      { key: "logo", code: "D1", price: 700_000 },
      { key: "poster", code: "D2", price: 100_000, startingAt: true },
      { key: "catalogPrint", code: "D3", price: 1_500_000 },
    ],
  },
] as const;

/** "Rp1,5 jt" / "Rp750 rb" in Indonesian, "IDR 1.5M" / "IDR 750K" in English. */
export function formatPrice(amount: number, locale: string) {
  if (amount < 1_000_000) {
    const thousands = Math.round(amount / 1_000);
    return locale === "id" ? `Rp${thousands} rb` : `IDR ${thousands}K`;
  }
  const millions = amount / 1_000_000;
  return locale === "id"
    ? `Rp${millions.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`
    : `IDR ${millions.toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
}
