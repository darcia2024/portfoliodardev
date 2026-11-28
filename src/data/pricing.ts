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

/**
 * Rupiah per US dollar used for the English price list. Prices are set in
 * rupiah; change this one number when the rate moves. The fixed dollar
 * figures in messages/en.json (maintenance, per-video notes, domain, budget
 * ranges) were worked out with this rate and must be updated with it.
 */
export const IDR_PER_USD = 16_000;

/** Converts rupiah to a round dollar figure: to $5 below $100, $10 below $1,000, $50 above. */
export function toUsd(amount: number) {
  const usd = amount / IDR_PER_USD;
  const step = usd < 100 ? 5 : usd < 1_000 ? 10 : 50;
  return Math.max(step, Math.round(usd / step) * step);
}

/** "Rp1,5 jt" / "Rp750 rb" in Indonesian, "$95" / "$1,550" in English. */
export function formatPrice(amount: number, locale: string) {
  if (locale !== "id") return `$${toUsd(amount).toLocaleString("en-US")}`;
  if (amount < 1_000_000) return `Rp${Math.round(amount / 1_000)} rb`;
  const millions = amount / 1_000_000;
  return `Rp${millions.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
}
