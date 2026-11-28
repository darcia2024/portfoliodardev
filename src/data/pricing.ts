/**
 * Services, packages and prices for the profile & pricelist page. Change the
 * numbers here; the page and its PDF both read from this file. Package names,
 * descriptions and feature lists live in messages/*.json under profilePage.services.
 */
export const PRICES_VALID_FROM = { id: "November 2026", en: "November 2026" } as const;

export const SERVICES = [
  {
    key: "businessWebsite",
    exampleSlugs: ["pgs-tour", "dreammecca", "rudy-alfarizi", "aterra"],
    tiers: [
      { key: "landing", price: 750_000 },
      { key: "company", price: 1_500_000, recommended: true },
      { key: "catalog", price: 3_500_000 },
    ],
  },
  {
    key: "internalSystem",
    exampleSlugs: ["hamasah-international", "barber-member-system", "katalis-erp", "el-massa-travel-management-system"],
    tiers: [
      { key: "starter", price: 5_000_000 },
      { key: "business", price: 10_000_000, recommended: true },
      { key: "enterprise", price: 15_000_000, startingAt: true },
    ],
  },
  {
    key: "digitalProduct",
    exampleSlugs: ["aina", "kelas-aigypt", "perisa-azhariyah", "kael"],
    tiers: [
      { key: "mvp", price: 7_000_000 },
      { key: "growth", price: 12_000_000, recommended: true },
      { key: "scale", price: 25_000_000, startingAt: true },
    ],
  },
] as const;

export type ServiceKey = (typeof SERVICES)[number]["key"];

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
