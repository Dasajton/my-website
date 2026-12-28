import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BackToPortfolio } from "@/components/projects/back-to-portfolio";
import { ProjectImage } from "@/components/projects/project-image";
import { Hills, Sun } from "@/components/scene/landscape";
import { ButtonLink } from "@/components/site/button-link";
import { ContactSection } from "@/components/site/contact-section";
import { FactList } from "@/components/site/fact-list";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/projects/kpi-dashboard";
const demoUrl = "https://dashboard.davidsajitz.de/demo";

const questions = ["what", "good", "compared"] as const;
const status = ["done", "next"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "kpi" });
  return pageMetadata({ locale, path, title: t("title"), description: t("text") });
}

export default async function KpiDashboardPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "kpi" });

  return (
    <Shell locale={locale} path={path} active="portfolio">
      <section className="relative pb-10">
        <Sun time="day" className="top-[30px] right-[8%] w-[clamp(140px,20vw,260px)] max-md:-top-6" />
        <Hills time="day" className="h-[clamp(170px,26vw,340px)]" />
        <div className="intro wrap relative flex flex-col gap-5 pt-8">
          <BackToPortfolio locale={locale} />
          <h1 className="heading-1 text-[clamp(42px,7.6vw,98px)]">{t("title")}</h1>
          <p className="max-w-[25em] text-2xl leading-[1.4]">{t("text")}</p>
          <p>
            <ButtonLink href={demoUrl}>{t("demo")}</ButtonLink>
          </p>
          <ProjectImage
            locale={locale}
            name="kpiOverview"
            sizes="(min-width: 1240px) 1176px, 94vw"
            preload
            className="mt-7 rounded-card shadow-[0_40px_90px_var(--screen-shadow)] night:outline night:outline-frame max-sm:rounded-2xl"
          />
          <p className="text-[17px]">{t("note")}</p>
        </div>
      </section>

      <div className="bg-page">
        <section aria-labelledby="fragen" className="wrap pt-20 pb-[104px]">
          <h2 id="fragen" className="reveal heading-2 mb-11 max-w-[14em]">
            {t("questions.title")}
          </h2>
          <div className="grid items-center gap-x-[72px] gap-y-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="reveal rounded-card bg-sky-soft p-[clamp(24px,5vw,64px)]">
              <ProjectImage
                locale={locale}
                name="kpiTile"
                sizes="(min-width: 768px) 500px, 80vw"
                className="rounded-card"
              />
            </div>
            <ul className="reveal flex flex-col gap-[26px]">
              {questions.map((key) => (
                <li key={key}>
                  <h3 className="heading-3 mb-1">{t(`questions.${key}.title`)}</h3>
                  <p className="text-xl">{t(`questions.${key}.text`)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section aria-labelledby="stand" className="bg-mist">
        <div className="reveal wrap py-24">
          <h2 id="stand" className="heading-2 mb-10">
            {t("status.title")}
          </h2>
          <FactList
            facts={status.map((key) => ({
              title: t(`status.${key}.title`),
              text: t(`status.${key}.text`),
            }))}
          />
          <h2 className="heading-2 mt-[88px] mb-5">{t("ai.title")}</h2>
          <p className="max-w-[32em] text-[22px] leading-normal">{t("ai.text")}</p>
          <p className="mt-12 text-xl">{t.rich("stack", { b: (c) => <strong>{c}</strong> })}</p>
        </div>
      </section>

      <ContactSection locale={locale} title={t("contactTitle")} from="mist" />
    </Shell>
  );
}
