/**
 * Starting prices for the profile & pricelist page. Change the numbers here;
 * the page and its PDF both read from this file.
 */
export const PACKAGES = [
  {
    key: "businessWebsite",
    startingPrice: 1_500_000,
    exampleSlugs: ["pgs-tour", "dreammecca", "rudy-alfarizi", "aterra"],
  },
  {
    key: "internalSystem",
    startingPrice: 5_000_000,
    exampleSlugs: ["hamasah-international", "barber-member-system", "katalis-erp", "el-massa-travel-management-system"],
  },
  {
    key: "digitalProduct",
    startingPrice: 15_000_000,
    exampleSlugs: ["aina", "kelas-aigypt", "perisa-azhariyah", "kael"],
  },
] as const;

export type PackageKey = (typeof PACKAGES)[number]["key"];

/** "Rp1,5 jt" in Indonesian, "IDR 1.5M" in English. */
export function formatPrice(amount: number, locale: string) {
  const millions = amount / 1_000_000;
  return locale === "id"
    ? `Rp${millions.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`
    : `IDR ${millions.toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
}
