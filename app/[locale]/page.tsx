import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FinancePalCard, KpiCard } from "@/components/projects/project-cards";
import { ProjectImage } from "@/components/projects/project-image";
import { Figure } from "@/components/scene/figures";
import { Hills, Sun } from "@/components/scene/landscape";
import { PlayOnView } from "@/components/scene/play-on-view";
import { DeskScene } from "@/components/scene/scenes";
import { ButtonLink } from "@/components/site/button-link";
import { ContactSection } from "@/components/site/contact-section";
import { Shell } from "@/components/site/shell";
import { contact, portrait, siteUrl } from "@/data/site";
import { localePath } from "@/i18n/paths";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "metadata" });
  return pageMetadata({
    locale,
    path: "",
    title: { absolute: t("title") },
    description: t("description"),
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "David Sajitz",
      url: siteUrl,
      jobTitle: "Fullstack Developer",
      sameAs: [contact.github, contact.linkedin],
    },
    {
      "@type": "WebSite",
      name: "David Sajitz",
      url: siteUrl,
      inLanguage: ["de", "en"],
    },
  ],
};

const services = ["websites", "webapps", "automation", "other"] as const;

/**
 * Der Ablauf folgt der Sonne: morgens blass, abends kräftig. Nachts wird der Mond voll.
 * Ist der Ablauf zu sehen, wandert sie von Schritt zu Schritt (app/globals.css, "Bewegung").
 */
const steps = [
  {
    key: "listen",
    disc: "bg-[#ffe9b0] night:bg-moon-shade night:shadow-[inset_-13px_0_0_0_var(--color-moon)]",
    offset: "lg:mt-[110px]",
  },
  {
    key: "plan",
    disc: "bg-[#ffd58f] night:bg-[linear-gradient(90deg,var(--color-moon-shade)_50%,var(--color-moon)_50%)]",
    offset: "lg:mt-5",
  },
  {
    key: "build",
    disc: "bg-[#ffb87f] night:bg-moon night:shadow-[inset_13px_0_0_0_var(--color-moon-shade)]",
    offset: "lg:mt-5",
  },
  { key: "handOver", disc: "bg-[#ff9a6b] night:bg-moon", offset: "lg:mt-[110px]" },
] as const;

const eveningColumn = "w-[260px] lg:mr-[clamp(0px,7vw,100px)] lg:w-[300px]";

export default async function HomePage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "home" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  return (
    <Shell locale={locale} path="" footerClassName="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative pb-24">
        <Sun time="day" className="top-[16px] right-[6%] w-[clamp(150px,24vw,310px)]" />
        <Hills time="day" className="h-[clamp(170px,26vw,340px)]" />
        <div className="intro wrap relative flex flex-col items-center gap-[22px] pt-[60px] text-center">
          <h1 className="heading-1 max-w-[9.5em] text-[clamp(44px,7.4vw,94px)]">
            {t("title")}
          </h1>
          <p className="max-w-[27em] text-[22px] leading-[1.45]">
            {t.rich("text", {
              nb: (chunks) => <span className="whitespace-nowrap">{chunks}</span>,
            })}
          </p>
          <ButtonLink href={localePath(locale, "/kontakt")}>{tContact("cta")}</ButtonLink>
          <div className="relative mt-8 w-full max-w-[1040px] pr-[clamp(0px,7vw,90px)]">
            <ProjectImage
              locale={locale}
              name="kpiOverview"
              sizes="(min-width: 1100px) 950px, 92vw"
              preload
              className="rounded-card shadow-[0_40px_90px_var(--screen-shadow)] night:outline night:outline-frame max-sm:rounded-2xl"
            />
            <ProjectImage
              locale={locale}
              name="financepalOverview"
              sizes="(min-width: 1100px) 220px, 21vw"
              preload
              className="absolute right-0 -bottom-12 aspect-[780/1620] w-[21%] rounded-card border-[6px] border-frame shadow-[0_30px_70px_var(--screen-shadow)] max-sm:rounded-2xl max-sm:border-[3px]"
            />
          </div>
        </div>
      </section>

      <div className="bg-page">
        <section aria-labelledby="angebot" className="wrap pt-[72px] pb-28">
          <h2 id="angebot" className="reveal heading-2 mb-11">
            {t("services.title")}
          </h2>
          <div className="grid gap-x-[72px] gap-y-10 md:grid-cols-2">
            {services.map((key) => (
              <div key={key} className="reveal">
                <h3 className="mb-2 text-[28px] leading-[1.15] font-bold tracking-[-0.025em]">
                  {t(`services.${key}.title`)}
                </h3>
                <p className="max-w-[28em]">{t(`services.${key}.text`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="arbeiten" className="wrap pb-[120px]">
          <div className="reveal mb-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <h2 id="arbeiten" className="heading-2">
              {t("work.title")}
            </h2>
            <Link href={localePath(locale, "/projects")} className="text-link py-2 text-xl">
              {t("work.all")}
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.32fr)]">
            <FinancePalCard locale={locale} />
            <KpiCard locale={locale} />
          </div>
        </section>

        <section aria-labelledby="ablauf" className="wrap pb-32">
          <h2 id="ablauf" className="reveal heading-2 mb-10">
            {t("process.title")}
          </h2>
          <PlayOnView className="walk relative">
            {/* Eine einzige Kurve von der Mitte der ersten bis zur Mitte der letzten Sonne. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 300 180"
              preserveAspectRatio="none"
              fill="none"
              className="absolute top-0 left-7 h-[180px] w-[calc((100%+32px)*0.75)] overflow-visible max-lg:hidden"
            >
              <path
                d="M0 138 Q 150 -64.5 300 138"
                stroke="var(--color-orbit)"
                strokeWidth="4"
                strokeDasharray="0.1 12"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ key, disc, offset }, index) => (
                <li key={key} className={cn("flex flex-col gap-3", offset)}>
                  <PlayOnView
                    as="span"
                    aria-hidden="true"
                    className="walk-stop size-14 rounded-full"
                  >
                    <span
                      className={cn("walk-light block size-full rounded-full", disc)}
                      style={{ "--step": index } as React.CSSProperties}
                    />
                  </PlayOnView>
                  <h3 className="heading-3 mt-1.5">{t(`process.${key}.title`)}</h3>
                  <p className="max-w-[30em]">{t(`process.${key}.text`)}</p>
                </li>
              ))}
            </ol>
            <span
              aria-hidden="true"
              className="walker absolute top-0 left-0 hidden size-14 rounded-full"
            />
          </PlayOnView>
        </section>

        <section id="ueber-mich" className="wrap scroll-mt-27 pb-28">
          <div className="grid items-center gap-x-16 gap-y-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
            <div className="reveal w-full max-w-[380px]">
              {portrait ? (
                <Image
                  src={portrait}
                  alt={t("about.portraitAlt")}
                  width={760}
                  height={760}
                  sizes="380px"
                  className="aspect-square w-full rounded-card object-cover"
                />
              ) : (
                <DeskScene label={t("about.sceneAlt")} />
              )}
            </div>
            <div className="reveal flex flex-col gap-4 text-xl">
              <h2 className="heading-2">{t("about.title")}</h2>
              <p className="max-w-[34em]">{t("about.work")}</p>
              <p className="max-w-[34em]">{t("about.training")}</p>
              <Link href={localePath(locale, "/ueber-mich")} className="text-link self-start py-2">
                {t("about.link")}
              </Link>
            </div>
          </div>
        </section>
      </div>

      <ContactSection locale={locale} id="kontakt" title={t("contactTitle")} />

      <PlayOnView as="section" margin="0px" aria-labelledby="feierabend" className="sky-dusk relative">
        {/* Sonne und Figur teilen sich dieselbe Spalte, die Hügel liegen dazwischen. */}
        <div className="wrap absolute inset-x-0 -top-44 bottom-0 flex justify-end overflow-hidden">
          <div className={cn("relative", eveningColumn)}>
            <Sun
              time="evening"
              className="sunset [--sun-from:-40%] [--sun-to:32%] bottom-[30px] left-1/2 w-[clamp(220px,30vw,390px)] -translate-x-1/2"
            />
          </div>
        </div>
        <Hills time="evening" className="h-[clamp(120px,17vw,220px)]" />
        <div className="wrap relative flex flex-col justify-between gap-x-12 gap-y-6 pt-24 md:flex-row md:items-end">
          <div className="reveal flex flex-col items-start gap-3.5 md:pb-[clamp(24px,14vw,190px)]">
            <h2 id="feierabend" className="heading-2">
              {t("evening.title")}
            </h2>
            <p className="max-w-[24em] text-[21px]">{t("evening.text")}</p>
            <Link href={localePath(locale, "/hobby")} className="text-link py-2 text-xl">
              {t("evening.link")}
            </Link>
          </div>
          <div className={cn("flex shrink-0 justify-center self-end pb-[26px]", eveningColumn)}>
            <Figure
              pose="handstand"
              label={t("evening.figureAlt")}
              sway
              className="h-[clamp(230px,25vw,320px)] w-auto"
            />
          </div>
        </div>
      </PlayOnView>
    </Shell>
  );
}
