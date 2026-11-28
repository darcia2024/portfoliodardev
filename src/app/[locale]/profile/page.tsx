import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/container";
import { PrintButton } from "@/components/print-button";
import { cn } from "@/lib/utils";
import { getPortfolioStats, getProjectBySlug } from "@/data/projects";
import { PRICES_VALID_FROM, SERVICES, formatPrice } from "@/data/pricing";
import { EMAIL_ADDRESS, WHATSAPP_URL, createWhatsAppUrl } from "@/lib/contact";

const PROCESS_KEYS = ["understand", "design", "build", "ship"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "profilePage" });
  return { title: t("metaTitle"), description: t("intro") };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("profilePage");
  const tOffers = await getTranslations("offers");
  const tProcess = await getTranslations("process");
  const stats = getPortfolioStats();
  const sectors = t.raw("sectors") as string[];
  const notes = t.raw("notes") as string[];
  const validFrom = PRICES_VALID_FROM[locale === "id" ? "id" : "en"];

  const factRows = [
    [t("docLabel"), t("docValue")],
    [t("basedLabel"), t("basedValue")],
    [t("validLabel"), validFrom],
  ];

  return (
    <>
      {/* Cover */}
      <section className="pt-12 pb-12 sm:pt-20 sm:pb-16 md:pt-24">
        <Container className="print-cols-cover grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker">{t("eyebrow")}</p>
            <h1 className="mt-5 text-balance font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Dar Dev
            </h1>
            <p className="mt-3 font-display text-xl tracking-tight text-muted sm:text-2xl">{t("docValue")}</p>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {t("intro")}
            </p>
            <div className="no-print mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
              <PrintButton
                label={t("savePdf")}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-7 py-3 text-sm text-background transition-colors hover:bg-accent dark:bg-background dark:text-foreground dark:border dark:border-foreground/30 dark:hover:border-accent"
              />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-foreground underline underline-offset-4 hover:text-accent"
              >
                {t("askQuote")}
              </a>
            </div>
          </div>

          <dl className="rounded-2xl bg-surface p-6 text-sm sm:p-7 lg:col-span-5">
            {factRows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-foreground">{value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-6 py-2.5">
              <dt className="text-muted">WhatsApp</dt>
              <dd className="text-right text-foreground">+62 813-1150-6025</dd>
            </div>
            <div className="flex justify-between gap-6 py-2.5">
              <dt className="text-muted">{t("websiteLabel")}</dt>
              <dd className="text-right text-foreground">dardevs.vercel.app</dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* About */}
      <section className="border-t border-border py-12 sm:py-16">
        <Container className="print-cols-cover grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">{t("aboutBody")}</p>
            <h3 className="mt-8 text-sm font-medium text-foreground">{t("clientsTitle")}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <li key={sector} className="rounded-full bg-surface px-4 py-2 text-sm text-foreground">
                  {sector}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-3 gap-3 self-start lg:col-span-5 lg:grid-cols-1">
            {[
              [stats.totalProjects, t("statProjects")],
              [stats.clientDeliveries, t("statDeliveries")],
              [stats.categories, t("statDisciplines")],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col justify-between gap-2 rounded-2xl bg-surface p-5 lg:flex-row lg:items-baseline">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-display text-4xl tracking-tight text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Services and packages */}
      <section className="print-page-break border-t border-border py-12 sm:py-16">
        <Container>
          <h2 className="font-display text-3xl tracking-tight text-foreground md:text-4xl">
            {t("pricingTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("pricingSubtitle")}</p>

          <div className="mt-12 space-y-16 sm:mt-14 sm:space-y-20">
            {SERVICES.map((service) => (
              <div key={service.key} className="print-block">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <h3 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
                      {tOffers(`${service.key}.title`)}
                    </h3>
                    <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                      {tOffers(`${service.key}.description`)}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted lg:col-span-5 lg:text-right">
                    <span className="text-foreground">{t("examplesLabel")}: </span>
                    {service.exampleSlugs.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 && ", "}
                        <Link href={`/work/${slug}`} className="text-foreground underline underline-offset-4 hover:text-accent">
                          {getProjectBySlug(slug, locale)?.title ?? slug}
                        </Link>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="print-cols-3 mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {service.tiers.map((tier) => {
                    const base = `services.${service.key}.${tier.key}`;
                    const recommended = "recommended" in tier && tier.recommended;
                    const startingAt = "startingAt" in tier && tier.startingAt;
                    return (
                      <article
                        key={tier.key}
                        className={cn(
                          "print-card relative flex flex-col rounded-2xl border bg-surface p-6",
                          recommended ? "border-accent" : "border-border"
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="font-display text-lg tracking-tight text-foreground">{t(`${base}.name`)}</h4>
                          {recommended && (
                            <span className="rounded-full bg-accent px-3 py-1 text-xs text-background">
                              {t("recommended")}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 min-h-[2.5rem] text-sm leading-snug text-muted">{t(`${base}.fit`)}</p>
                        <p className="mt-5 text-xs text-muted">{startingAt ? t("startingFrom") : " "}</p>
                        <p className="font-display text-3xl tracking-tight text-foreground">
                          {formatPrice(tier.price, locale)}
                        </p>
                        <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm leading-relaxed text-foreground/90">
                          {(t.raw(`${base}.features`) as string[]).map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span aria-hidden className="text-accent">✓</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={createWhatsAppUrl(
                            t("waMessage", { tier: t(`${base}.name`), service: tOffers(`${service.key}.title`) })
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "no-print mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm transition-colors",
                            recommended
                              ? "bg-accent text-background hover:opacity-90"
                              : "border border-border text-foreground hover:border-accent hover:text-accent"
                          )}
                        >
                          {t("askThisPackage")}
                        </a>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Terms, process, contact */}
      <section className="print-page-break border-t border-border py-12 sm:py-16">
        <Container className="space-y-14">
          <div className="print-block">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("termsTitle")}</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm leading-relaxed text-muted md:grid-cols-2">
              {notes.map((note) => (
                <li key={note} className="rounded-xl bg-surface px-5 py-4">{note}</li>
              ))}
            </ul>
          </div>

          <div className="print-block">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("processTitle")}</h2>
            <ol className="print-cols-4 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_KEYS.map((key) => (
                <li key={key} className="print-card rounded-2xl bg-surface p-6">
                  <h3 className="font-display text-lg tracking-tight text-foreground">{tProcess(`${key}Title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tProcess(`${key}Body`)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="print-block">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("contactTitle")}</h2>
            <dl className="mt-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-xl bg-surface px-5 py-4">
                <dt className="text-muted">WhatsApp</dt>
                <dd className="mt-1"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">+62 813-1150-6025</a></dd>
              </div>
              <div className="rounded-xl bg-surface px-5 py-4">
                <dt className="text-muted">Email</dt>
                <dd className="mt-1"><a href={`mailto:${EMAIL_ADDRESS}`} className="text-foreground underline underline-offset-4">{EMAIL_ADDRESS}</a></dd>
              </div>
              <div className="rounded-xl bg-surface px-5 py-4">
                <dt className="text-muted">{t("websiteLabel")}</dt>
                <dd className="mt-1"><a href="https://dardevs.vercel.app" className="text-foreground underline underline-offset-4">dardevs.vercel.app</a></dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
