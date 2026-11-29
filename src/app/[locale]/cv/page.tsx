import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/container";
import { PrintButton } from "@/components/print-button";
import { WhatsAppIcon } from "@/components/contact-icons";
import { StackLogo } from "@/components/stack-logo";
import { getAllProjects } from "@/data/projects";
import { STACK_CATEGORIES, STACK_ITEMS } from "@/data/stack";
import { CV_EDUCATION, CV_GROUPS, CV_LANGUAGES, CV_PROJECT_SLUGS, type CvEntry } from "@/data/cv";
import { EMAIL_ADDRESS, WHATSAPP_DISPLAY, createWhatsAppUrl } from "@/lib/contact";

const CAPABILITY_KEYS = ["product", "engineering", "ai", "design"] as const;

type CvProject = ReturnType<typeof getAllProjects>[number];

/**
 * Splits projects into the CV_GROUPS kinds. Within a group the CV_PROJECT_SLUGS
 * picks come first, in that order, and get the full write-up; the rest follow.
 */
function groupProjects(projects: CvProject[]) {
  const featuredOrder = CV_PROJECT_SLUGS as readonly string[];
  const placed = new Set<string>(CV_GROUPS.flatMap((group) => group.slugs));
  const groups: { key: string; slugs: readonly string[] }[] = [
    ...CV_GROUPS,
    { key: "other", slugs: projects.map((p) => p.slug).filter((slug) => !placed.has(slug)) },
  ];
  return groups
    .map(({ key, slugs }) => {
      const items = slugs
        .map((slug) => projects.find((p) => p.slug === slug))
        .filter((p) => p !== undefined);
      const featured = items
        .filter((p) => featuredOrder.includes(p.slug))
        .sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug));
      return { key, featured, rest: items.filter((p) => !featuredOrder.includes(p.slug)) };
    })
    .filter((group) => group.featured.length + group.rest.length > 0);
}

/** Project copy uses " , " where a dash was dropped; read as a normal comma. */
function tidy(text: string) {
  return text.replace(/\s+,\s+/g, ", ").replace(/\s+,$/, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cvPage" });
  return { title: t("metaTitle"), description: t("role") };
}

function SideHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-border pb-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-2">
      {children}
    </h2>
  );
}

function MainHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-b border-border pb-3 font-display text-2xl tracking-tight text-foreground">
      {children}
    </h2>
  );
}

export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale === "id" ? "id" : "en";
  const t = await getTranslations("cvPage");
  const tCapabilities = await getTranslations("capabilities");
  const tStack = await getTranslations("stack");
  const tStatus = await getTranslations("status");
  const tProfile = await getTranslations("profilePage");

  const projects = getAllProjects(locale);
  const startYear = Math.min(...projects.map((p) => Number(p.year)).filter(Boolean));
  const counts = {
    count: projects.length,
    live: projects.filter((p) => p.status === "production").length,
    delivered: projects.filter((p) => p.status === "client-delivery").length,
  };
  const jobPoints = (t.raw("jobPoints") as string[]).map((point) =>
    point
      .replace("{count}", String(counts.count))
      .replace("{live}", String(counts.live))
      .replace("{delivered}", String(counts.delivered))
  );
  const sectors = tProfile.raw("sectors") as string[];

  const contacts = [
    ["WhatsApp", WHATSAPP_DISPLAY],
    ["Email", EMAIL_ADDRESS],
    [t("websiteLabel"), "dardevs.vercel.app"],
    [t("locationLabel"), t("location")],
  ];

  const extraSections: [string, CvEntry[]][] = [
    [t("educationTitle"), CV_EDUCATION],
    [t("languagesTitle"), CV_LANGUAGES],
  ];

  const fill = (text: string) =>
    text
      .replace("{year}", String(startYear))
      .replace("{count}", String(counts.count))
      .replace("{live}", String(counts.live))
      .replace("{delivered}", String(counts.delivered));
  const aboutParagraphs = (t.raw("aboutParagraphs") as string[]).map(fill);

  // The PDF is always in English, since it is what gets sent with job applications.
  const en = await getTranslations({ locale: "en", namespace: "cvPage" });
  const enCapabilities = await getTranslations({ locale: "en", namespace: "capabilities" });
  const enStack = await getTranslations({ locale: "en", namespace: "stack" });
  const enStatus = await getTranslations({ locale: "en", namespace: "status" });
  const enProjects = getAllProjects("en");
  const enGroups = groupProjects(enProjects);
  const groups = groupProjects(projects);
  const atsAbout = (en.raw("aboutParagraphs") as string[]).map(fill);
  const atsPoints = (en.raw("atsJobPoints") as string[]).map(fill);
  const toolNames = STACK_ITEMS.map((item) => enStack(`items.${item.nameKey}`)).join(", ");
  const atsExtraSections: [string, CvEntry[]][] = [
    [en("educationTitle"), CV_EDUCATION],
    [en("languagesTitle"), CV_LANGUAGES],
  ];

  return (
    <>
      {/*
        ATS version, shown only when printing or saving as PDF: one column,
        plain system font, standard section names, no photo, icons, or chips,
        so applicant tracking systems read the text in the right order.
      */}
      <article className="cv-ats print-only hidden">
        <header>
          <h1>Daru</h1>
          <p className="cv-ats-role">{en("atsRole")}</p>
          <p>
            {en("location")} | +62 {WHATSAPP_DISPLAY.slice(1)} | {EMAIL_ADDRESS} | dardevs.vercel.app
          </p>
        </header>

        <section>
          <h2>{en("aboutTitle")}</h2>
          {atsAbout.map((paragraph) => (
            <p key={paragraph} className="cv-ats-para">
              {paragraph}
            </p>
          ))}
        </section>

        <section>
          <h2>{en("skillsTitle")}</h2>
          <ul>
            {CAPABILITY_KEYS.map((key) => (
              <li key={key}>
                <strong>{enCapabilities(`${key}.title`)}:</strong>{" "}
                {(enCapabilities.raw(`${key}.items`) as string[]).join(", ")}
              </li>
            ))}
            <li>
              <strong>{en("atsToolsLabel")}:</strong> {toolNames}
            </li>
          </ul>
        </section>

        <section>
          <h2>{en("atsExperienceTitle")}</h2>
          <h3>{en("atsJobTitle")}</h3>
          <p>
            {en("atsJobPlace")} | {startYear} – {en("present")}
          </p>
          <ul>
            {atsPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="cv-ats-projects">
          <h2>{en("atsProjectsTitle")}</h2>
          {enGroups.map((group) => (
            <div key={group.key} className="cv-ats-group">
              <h3>
                {en(`groups.${group.key}`)} ({group.featured.length + group.rest.length})
              </h3>
          {group.featured.map((project) => (
            <div key={project.slug} className="cv-ats-item cv-ats-project">
              <h4>
                {project.title} | {project.type} | {project.year} | {enStatus(project.status)}
              </h4>
              <p>{tidy(project.summary ?? project.shortDescription)}</p>
              {project.outcomes && project.outcomes.length > 0 && (
                <>
                  <p>
                    <strong>{en("atsKeyWorkLabel")}:</strong>
                  </p>
                  <ul>
                    {project.outcomes.map((outcome) => (
                      <li key={outcome}>{tidy(outcome)}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.technicalBuild && (
                <p>
                  <strong>{en("atsTechLabel")}:</strong> {tidy(project.technicalBuild)}
                </p>
              )}
              {project.role && (
                <p>
                  <strong>{en("atsRoleLabel")}:</strong> {project.role.join(", ")}
                </p>
              )}
            </div>
          ))}
              {group.rest.length > 0 && (
                <ul>
                  {group.rest.map((project) => (
                    <li key={project.slug}>
                      <strong>
                        {project.title} ({project.type}, {project.year}, {enStatus(project.status)}):
                      </strong>{" "}
                      {tidy(project.shortDescription)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p style={{ marginTop: "8pt" }}>{en("atsProjectsNote")}</p>
        </section>

        {atsExtraSections
          .filter(([, entries]) => entries.length > 0)
          .map(([title, entries]) => (
            <section key={title}>
              <h2>{title}</h2>
              {entries.map((entry) => (
                <div key={entry.title.en} className="cv-ats-item">
                  <h3>{entry.title.en}</h3>
                  <p>
                    {entry.place.en}
                    {entry.period && ` | ${entry.period}`}
                  </p>
                </div>
              ))}
            </section>
          ))}
      </article>

      <div className="no-print">
      {/* Header */}
      <section className="pt-8 pb-8 sm:pt-16 sm:pb-12">
        <Container className="print-cols-cv grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex items-start gap-4 sm:gap-6 lg:col-span-8">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-surface sm:h-28 sm:w-28">
              <Image
                src="/dar-dev.png"
                alt="Daru"
                fill
                sizes="112px"
                priority
                className="object-cover object-[56%_18%]"
              />
            </div>
            <div className="min-w-0">
              <p className="kicker">{t("eyebrow")}</p>
              <h1 className="mt-2 font-display text-4xl leading-none tracking-tight text-foreground sm:mt-3 sm:text-6xl">
                Daru
              </h1>
              <p className="mt-2 font-display text-lg tracking-tight text-accent sm:text-2xl">{t("role")}</p>
            </div>
          </div>

          <dl className="rounded-2xl bg-surface px-5 py-3 text-[0.8rem] sm:px-6 sm:py-4 sm:text-sm lg:col-span-4">
            {contacts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-1.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>

        <Container>
          <p className="mt-6 max-w-3xl text-pretty text-[0.95rem] leading-relaxed text-muted sm:mt-8 sm:text-lg">
            {t("summary", { year: startYear, count: counts.count })}
          </p>
          <div className="no-print mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
            <PrintButton
              label={t("savePdf")}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-4 py-3 text-sm text-background transition-colors hover:bg-accent sm:px-7 dark:bg-background dark:text-foreground dark:border dark:border-foreground/30 dark:hover:border-accent"
            />
            <a
              href={createWhatsAppUrl(t("waMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-foreground/30 px-4 py-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent sm:px-7"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              {t("contactMe")}
            </a>
          </div>
          <p className="mt-3 text-sm text-muted-2">{t("atsNote")}</p>
        </Container>
      </section>

      {/* Body */}
      <section className="border-t border-border py-8 sm:py-14">
        <Container className="print-cols-cv grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <MainHeading>{t("aboutTitle")}</MainHeading>
              <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-muted">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <MainHeading>{t("experienceTitle")}</MainHeading>
              <div className="print-block mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-foreground">{t("jobTitle")}</h3>
                  <p className="font-mono text-xs text-muted-2">
                    {startYear} – {t("present")}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted">{t("jobPlace")}</p>
                <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-muted">
                  {jobPoints.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <MainHeading>{t("projectsTitle")}</MainHeading>
              {groups.map((group) => (
                <div key={group.key} className="mt-6">
                  <h3 className="flex items-baseline gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    {t(`groups.${group.key}`)}
                    <span className="text-muted-2">{group.featured.length + group.rest.length}</span>
                  </h3>
              <ul className="divide-y divide-border">
                {group.featured.map((project) => (
                  <li key={project.slug} className="print-block py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-base font-medium text-foreground">
                        <Link href={`/work/${project.slug}`} className="hover:text-accent">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="font-mono text-xs text-muted-2">
                        {project.year} · {tStatus(project.status)}
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm text-accent">{project.type}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {tidy(project.summary ?? project.shortDescription)}
                    </p>
                    {project.role && (
                      <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-muted-2">
                        {project.role.join(" · ")}
                      </p>
                    )}
                  </li>
                ))}
                {group.rest.map((project) => (
                  <li key={project.slug} className="py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="text-sm text-foreground">
                        <Link href={`/work/${project.slug}`} className="font-medium hover:text-accent">
                          {project.title}
                        </Link>
                        <span className="text-muted"> · {project.type}</span>
                      </p>
                      <p className="font-mono text-xs text-muted-2">
                        {project.year} · {tStatus(project.status)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{tidy(project.shortDescription)}</p>
                  </li>
                ))}
              </ul>
                </div>
              ))}
              <p className="mt-4 text-sm text-muted-2">{t("atsProjectsNoteWeb")}</p>
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div>
              <SideHeading>{t("skillsTitle")}</SideHeading>
              <dl className="mt-4 space-y-4">
                {CAPABILITY_KEYS.map((key) => (
                  <div key={key} className="print-block">
                    <dt className="text-sm font-medium text-foreground">{tCapabilities(`${key}.title`)}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">
                      {(tCapabilities.raw(`${key}.items`) as string[]).join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <SideHeading>{t("toolsTitle")}</SideHeading>
              <dl className="mt-4 space-y-4">
                {STACK_CATEGORIES.map((cat) => (
                  <div key={cat.key} className="print-block">
                    <dt className="text-sm font-medium text-foreground">{tStack(cat.labelKey)}</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {STACK_ITEMS.filter((item) => item.category === cat.key).map((item) => (
                        <span
                          key={item.slug}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs text-foreground"
                        >
                          <StackLogo slug={item.slug} className="h-3 w-3 text-accent" />
                          {tStack(`items.${item.nameKey}`)}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="print-block">
              <SideHeading>{t("sectorsTitle")}</SideHeading>
              <ul className="mt-4 space-y-1.5 text-sm text-muted">
                {sectors.map((sector) => (
                  <li key={sector}>{sector}</li>
                ))}
              </ul>
            </div>

            {extraSections
              .filter(([, entries]) => entries.length > 0)
              .map(([title, entries]) => (
                <div key={title} className="print-block">
                  <SideHeading>{title}</SideHeading>
                  <ul className="mt-4 space-y-3">
                    {entries.map((entry) => (
                      <li key={entry.title[lang]}>
                        <p className="text-sm font-medium text-foreground">{entry.title[lang]}</p>
                        <p className="text-sm text-muted">{entry.place[lang]}</p>
                        {entry.period && <p className="font-mono text-xs text-muted-2">{entry.period}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </aside>
        </Container>
      </section>
      </div>
    </>
  );
}
