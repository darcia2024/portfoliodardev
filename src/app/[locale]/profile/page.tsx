import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/container";
import { PrintButton } from "@/components/print-button";
import { cn } from "@/lib/utils";
import { getPortfolioStats, getProjectBySlug } from "@/data/projects";
import Image from "next/image";
import {
  Globe,
  GraduationCap,
  IdCard,
  LayoutDashboard,
  MessageSquareQuote,
  Palette,
  Clapperboard,
  Rocket,
  Sparkles,
  Store,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { EXTRA_GROUPS, PRICES_VALID_FROM, SERVICES, formatPrice } from "@/data/pricing";
import { EMAIL_ADDRESS, WHATSAPP_DISPLAY, WHATSAPP_URL, createWhatsAppUrl } from "@/lib/contact";

const PROCESS_KEYS = ["understand", "design", "build", "ship"] as const;

const ICONS: Record<string, LucideIcon> = {
  businessWebsite: Globe,
  onlineClass: GraduationCap,
  onlineShop: Store,
  registration: Ticket,
  internalSystem: LayoutDashboard,
  digitalProduct: Rocket,
  ugcVideo: Sparkles,
  explainerVideo: Clapperboard,
  onlineCv: IdCard,
  testimonial: MessageSquareQuote,
  design: Palette,
};

function GroupIcon({ name, size = "md" }: { name: string; size?: "md" | "sm" }) {
  const Icon = ICONS[name];
  if (!Icon) return null;
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-xl bg-accent/15 text-accent",
        size === "md" ? "h-11 w-11" : "h-10 w-10"
      )}
    >
      <Icon className={size === "md" ? "h-5 w-5" : "h-[18px] w-[18px]"} strokeWidth={1.75} aria-hidden />
    </span>
  );
}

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
      <section className="pt-8 pb-8 sm:pt-20 sm:pb-16 md:pt-24">
        <Container className="print-cols-cover grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker">{t("eyebrow")}</p>
            <h1 className="mt-5 text-balance font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Dar Dev
            </h1>
            <p className="mt-3 font-display text-xl tracking-tight text-muted sm:text-2xl">{t("docValue")}</p>
            <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">
              {t("intro")}
            </p>
            <div className="no-print mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-8 sm:gap-6">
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

          <dl className="rounded-2xl bg-surface px-5 py-3 text-[13px] sm:p-7 sm:text-sm lg:col-span-5">
            {[
              ...factRows,
              ["WhatsApp", WHATSAPP_DISPLAY],
              ["Email", EMAIL_ADDRESS],
              [t("websiteLabel"), "dardevs.vercel.app"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-1.5 sm:gap-6 sm:py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* About */}
      <section className="border-t border-border py-8 sm:py-16">
        <Container className="print-cols-cover grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted sm:mt-4 sm:text-base">{t("aboutBody")}</p>
            <h3 className="mt-5 text-sm font-medium text-foreground sm:mt-8">{t("clientsTitle")}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
              {sectors.map((sector) => (
                <li key={sector} className="rounded-full bg-surface px-3 py-1.5 text-xs text-foreground sm:px-4 sm:py-2 sm:text-sm">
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
              <div key={label} className="flex flex-col justify-between gap-1 rounded-2xl bg-surface p-3.5 sm:gap-2 sm:p-5 lg:flex-row lg:items-baseline">
                <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                <dd className="font-display text-3xl tracking-tight text-foreground sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Process */}
      <section className="border-t border-border py-8 sm:py-16">
        <Container className="print-block">
          <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("processTitle")}</h2>
          <ol className="print-cols-4 mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-4">
            {PROCESS_KEYS.map((key) => (
              <li key={key} className="print-card rounded-2xl bg-surface p-4 sm:p-6">
                <h3 className="font-display text-base tracking-tight text-foreground sm:text-lg">{tProcess(`${key}Title`)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">{tProcess(`${key}Body`)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Services and packages */}
      <section className="print-page-break border-t border-border py-8 sm:py-16">
        <Container>
          <h2 className="font-display text-3xl tracking-tight text-foreground md:text-4xl">
            {t("pricingTitle")}
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-muted sm:mt-3 sm:text-base">{t("pricingSubtitle")}</p>

          <div className="mt-8 space-y-10 sm:mt-14 sm:space-y-20">
            {SERVICES.map((service) => (
              <div key={service.key} className="print-block">
                <div className="flex items-center gap-3">
                  <GroupIcon name={service.key} />
                  <h3 className="font-display text-xl tracking-tight text-foreground sm:text-2xl md:text-3xl">
                    {t(`serviceIntro.${service.key}.title`)}
                  </h3>
                </div>
                <p className="mt-2 max-w-2xl text-pretty text-[13px] leading-relaxed text-muted sm:mt-3 sm:text-base">
                  {t(`serviceIntro.${service.key}.description`)}
                </p>
                <p className="no-print mt-3 text-xs text-muted md:hidden">{t("swipeHint")}</p>

                {/* Phones: one swipeable row of cards. Tablets and up (and print): three columns. */}
                <div className="print-cols-3 -mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:mt-6 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
                  {service.tiers.map((tier) => {
                    const base = `services.${service.key}.${tier.key}`;
                    const recommended = "recommended" in tier && tier.recommended;
                    const startingAt = "startingAt" in tier && tier.startingAt;
                    return (
                      <article
                        key={tier.key}
                        className={cn(
                          "print-card relative flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border bg-surface p-4 sm:w-[60%] sm:p-6 md:w-auto",
                          recommended ? "border-accent" : "border-border"
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="font-display text-base tracking-tight text-foreground sm:text-lg">{t(`${base}.name`)}</h4>
                          {recommended && (
                            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] text-background sm:px-3 sm:py-1 sm:text-xs">
                              {t("recommended")}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[13px] leading-snug text-muted sm:min-h-[2.5rem] sm:text-sm">{t(`${base}.fit`)}</p>
                        <p className="mt-3 text-xs text-muted sm:mt-5">{startingAt ? t("startingFrom") : " "}</p>
                        <p className="font-display text-2xl tracking-tight text-foreground sm:text-3xl">
                          {formatPrice(tier.price, locale)}
                        </p>
                        <ul className="mt-3 flex-1 space-y-1.5 border-t border-border pt-3 text-[13px] leading-snug text-foreground/90 sm:mt-5 sm:space-y-2 sm:pt-5 sm:text-sm sm:leading-relaxed">
                          {(t.raw(`${base}.features`) as string[]).map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span aria-hidden className="text-accent">✓</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                        {tier.examples.length > 0 && (
                          <p className="mt-4 text-xs text-muted sm:mt-6">{t("examplesLabel")}</p>
                        )}
                        <ul className="mt-2 grid grid-cols-2 gap-2">
                          {(tier.examples as readonly string[]).map((slug) => {
                            const project = getProjectBySlug(slug, locale);
                            if (!project) return null;
                            return (
                              <li key={slug}>
                                <Link href={`/work/${slug}`} className="group block">
                                  <div className="relative aspect-video overflow-hidden rounded-lg bg-surface-2">
                                    {project.cover && (
                                      <Image
                                        src={project.cover}
                                        alt={`${project.title} preview`}
                                        fill
                                        sizes="(max-width: 768px) 45vw, 15vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                      />
                                    )}
                                  </div>
                                  <p className="mt-1.5 truncate text-xs text-foreground group-hover:text-accent">{project.title}</p>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <a
                          href={createWhatsAppUrl(
                            t("waMessage", { tier: t(`${base}.name`), service: t(`serviceIntro.${service.key}.title`) })
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "no-print mt-4 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm transition-colors sm:mt-6",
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

      {/* Other services */}
      <section className="print-page-break border-t border-border py-8 sm:py-16">
        <Container>
          <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("extrasTitle")}</h2>
          <p className="mt-2 max-w-2xl text-[15px] text-muted sm:mt-3 sm:text-base">{t("extrasSubtitle")}</p>
          <p className="mt-3 inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-surface px-3.5 py-2 text-[13px] text-foreground sm:mt-4 sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm">
            {t.rich("extrasHowTo", {
              code: (chunks) => (
                <span className="rounded-md bg-accent px-2 py-0.5 font-display text-xs text-background">{chunks}</span>
              ),
            })}
          </p>

          <div className="print-cols-3 mt-5 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-2">
            {EXTRA_GROUPS.map((group) => (
              <article key={group.key} className="print-card rounded-2xl border border-border bg-surface p-3.5 sm:p-6">
                <div className="flex items-center gap-3">
                  <GroupIcon name={group.key} size="sm" />
                  <h3 className="font-display text-lg tracking-tight text-foreground sm:text-xl">
                    {t(`extraGroups.${group.key}.title`)}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-1 sm:text-sm">{t(`extraGroups.${group.key}.description`)}</p>
                <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-2">
                  {group.items.map((item) => {
                    const name = t(`extras.${item.key}.name`);
                    return (
                      <li key={item.key} className="flex items-center gap-2.5 rounded-xl bg-background px-2.5 py-2 sm:gap-4 sm:px-4 sm:py-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent font-display text-xs text-background sm:h-10 sm:w-10 sm:text-sm">
                          {item.code}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] text-foreground sm:text-sm">{name}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-muted sm:text-xs sm:leading-relaxed">{t(`extras.${item.key}.note`)}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          {"startingAt" in item && item.startingAt && (
                            <span className="block text-[10px] text-muted sm:text-[11px]">{t("startingFrom")}</span>
                          )}
                          <p className="font-display text-base tracking-tight text-foreground sm:text-lg">{formatPrice(item.price, locale)}</p>
                          <a
                            href={createWhatsAppUrl(t("extrasWaMessage", { code: item.code, item: `${t(`extraGroups.${group.key}.title`)} · ${name}` }))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="no-print text-xs text-accent underline underline-offset-4 hover:opacity-80"
                          >
                            {t("orderLabel")}
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                {"sample" in group && (
                  <div className="mt-3 flex items-center gap-3 rounded-xl bg-background p-2.5 sm:mt-4 sm:gap-4 sm:p-3">
                    <video
                      src={group.sample.video}
                      poster={group.sample.poster}
                      controls
                      playsInline
                      preload="none"
                      className="no-print aspect-[9/16] w-24 shrink-0 rounded-lg bg-black object-cover sm:w-32"
                    />
                    <Image
                      src={group.sample.poster}
                      alt=""
                      width={128}
                      height={228}
                      className="print-only hidden aspect-[9/16] w-28 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-muted">{t("sampleLabel")}</p>
                      <p className="mt-1 text-sm leading-snug text-foreground">{t(`extraGroups.${group.key}.sampleTitle`)}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{t(`extraGroups.${group.key}.sampleNote`)}</p>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Terms, process, contact */}
      <section className="border-t border-border py-8 sm:py-16">
        <Container className="space-y-8 sm:space-y-14">
          <div>
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("termsTitle")}</h2>
            <ul className="print-cols-2 mt-3 grid grid-cols-1 gap-2 text-[13px] leading-relaxed text-muted sm:mt-5 sm:gap-3 sm:text-sm md:grid-cols-2">
              {notes.map((note) => (
                <li key={note} className="rounded-xl bg-surface px-4 py-2.5 sm:px-5 sm:py-4">{note}</li>
              ))}
            </ul>
          </div>

          {/* The cover card already carries these contacts in print. */}
          <div className="no-print">
            <h2 className="font-display text-2xl tracking-tight text-foreground md:text-3xl">{t("contactTitle")}</h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:mt-6 sm:grid-cols-3 sm:gap-3">
              <div className="rounded-xl bg-surface px-5 py-4">
                <dt className="text-muted">WhatsApp</dt>
                <dd className="mt-1"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4">{WHATSAPP_DISPLAY}</a></dd>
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
