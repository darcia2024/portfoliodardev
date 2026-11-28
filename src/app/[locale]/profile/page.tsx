import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/container";
import { PrintButton } from "@/components/print-button";
import { getPortfolioStats, getProjectBySlug } from "@/data/projects";
import { PACKAGES, formatPrice } from "@/data/pricing";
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

  return (
    <>
      <section className="pt-12 pb-12 sm:pt-20 sm:pb-16 md:pt-28">
        <Container>
          <p className="kicker">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-3xl leading-[1.15] tracking-tight text-foreground sm:mt-6 sm:text-5xl md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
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
        </Container>
      </section>

      <section className="border-t border-border py-12 sm:py-16">
        <Container className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted">{t("aboutBody")}</p>
            <h3 className="mt-8 text-sm font-medium text-foreground">{t("clientsTitle")}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <li key={sector} className="rounded-full bg-surface px-4 py-2 text-sm text-foreground">
                  {sector}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-3 gap-4 md:col-span-7 md:self-start">
            {[
              [stats.totalProjects, t("statProjects")],
              [stats.clientDeliveries, t("statDeliveries")],
              [stats.categories, t("statDisciplines")],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-surface p-5">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-2 font-display text-4xl tracking-tight text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="print-page-break border-t border-border py-12 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
            {t("pricingTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("pricingSubtitle")}</p>

          <div className="print-cols-3 mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <article key={pkg.key} className="print-card flex flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <h3 className="font-display text-xl tracking-tight text-foreground sm:text-2xl">
                  {tOffers(`${pkg.key}.title`)}
                </h3>
                <p className="mt-4 text-sm text-muted">{t("startingFrom")}</p>
                <p className="font-display text-4xl tracking-tight text-accent">
                  {formatPrice(pkg.startingPrice, locale)}
                </p>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted">
                  {tOffers(`${pkg.key}.description`)}
                </p>
                <h4 className="mt-6 text-sm font-medium text-foreground">{t("includesLabel")}</h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
                  {(t.raw(`includes.${pkg.key}`) as string[]).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className="text-accent">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <h4 className="mt-6 text-sm font-medium text-foreground">{t("examplesLabel")}</h4>
                <p className="mt-2 text-sm leading-relaxed">
                  {pkg.exampleSlugs.map((slug, i) => (
                    <span key={slug}>
                      {i > 0 && <span className="text-muted-2">, </span>}
                      <Link href={`/work/${slug}`} className="text-foreground underline underline-offset-4 hover:text-accent">
                        {getProjectBySlug(slug, locale)?.title ?? slug}
                      </Link>
                    </span>
                  ))}
                </p>
                <a
                  href={createWhatsAppUrl(t("waMessage", { service: tOffers(`${pkg.key}.title`) }))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-print mt-auto inline-flex min-h-11 items-center pt-6 text-sm text-foreground underline underline-offset-4 hover:text-accent"
                >
                  {t("askThisPackage")}
                </a>
              </article>
            ))}
          </div>

          <ul className="mt-8 space-y-2 text-sm leading-relaxed text-muted">
            {notes.map((note) => (
              <li key={note}>* {note}</li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="print-page-break border-t border-border py-12 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
            {t("processTitle")}
          </h2>
          <ol className="print-cols-4 mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_KEYS.map((key) => (
              <li key={key} className="print-card rounded-2xl bg-surface p-6">
                <h3 className="font-display text-lg tracking-tight text-foreground">{tProcess(`${key}Title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tProcess(`${key}Body`)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-border py-12 sm:py-16">
        <Container>
          <div>
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
              {t("contactTitle")}
            </h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 text-muted">WhatsApp</dt>
                <dd><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">+62 813-1150-6025</a></dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 text-muted">Email</dt>
                <dd><a href={`mailto:${EMAIL_ADDRESS}`} className="text-foreground underline underline-offset-4">{EMAIL_ADDRESS}</a></dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 text-muted">{t("websiteLabel")}</dt>
                <dd><a href="https://dardevs.vercel.app" className="text-foreground underline underline-offset-4">dardevs.vercel.app</a></dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
