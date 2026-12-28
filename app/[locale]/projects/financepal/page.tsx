import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BackToPortfolio } from "@/components/projects/back-to-portfolio";
import { ProjectImage } from "@/components/projects/project-image";
import { Hills, Sun } from "@/components/scene/landscape";
import { ContactSection } from "@/components/site/contact-section";
import { FactList } from "@/components/site/fact-list";
import { Sentences } from "@/components/site/sentences";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

type Props = { params: LocaleParams };

const path = "/projects/financepal";

const features = [
  { key: "report", image: "financepalReport", ratio: "aspect-[78/118]" },
  { key: "hints", image: "financepalHints", ratio: "aspect-[78/84]" },
  { key: "calendar", image: "financepalCalendar", ratio: "aspect-[78/118]" },
] as const;

const details = ["offline", "bank", "server", "tests"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "financepal" });
  return pageMetadata({ locale, path, title: t("title"), description: t("text") });
}

export default async function FinancePalPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "financepal" });

  return (
    <Shell locale={locale} path={path} active="portfolio">
      <section className="relative">
        <Sun time="day" className="top-10 right-[10%] w-[clamp(160px,28vw,370px)] max-md:-top-6" />
        <Hills time="day" className="h-[clamp(110px,17vw,220px)]" />
        <div className="wrap relative grid items-end gap-x-16 gap-y-10 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
          <div className="intro flex flex-col gap-5 md:pb-[clamp(0px,15vw,200px)]">
            <BackToPortfolio locale={locale} />
            <h1 className="heading-1 text-[clamp(50px,7.6vw,98px)]">{t("title")}</h1>
            <p className="max-w-[21em] text-2xl leading-[1.4]">{t("text")}</p>
          </div>
          <ProjectImage
            locale={locale}
            name="financepalOverview"
            sizes="300px"
            preload
            className="enter mx-auto aspect-[780/1560] [--order:2] max-w-[300px] rounded-card border-[6px] border-frame shadow-[0_30px_70px_var(--screen-shadow)]"
          />
        </div>
      </section>

      <div className="bg-page">
        <section className="reveal wrap py-[104px]">
          <h2 className="heading-2 mb-6 max-w-[13em]">
            <Sentences text={t("problem.title")} />
          </h2>
          <p className="max-w-[32em] text-[22px] leading-normal">{t("problem.text")}</p>
        </section>

        <section aria-labelledby="funktionen" className="wrap pb-[104px]">
          <h2 id="funktionen" className="reveal heading-2 mb-10">
            {t("features.title")}
          </h2>
          <ul className="grid items-start gap-x-8 gap-y-12 md:grid-cols-3">
            {features.map(({ key, image, ratio }) => (
              <li key={key} className="reveal flex flex-col gap-[22px]">
                <ProjectImage
                  locale={locale}
                  name={image}
                  sizes="(min-width: 1240px) 380px, (min-width: 768px) 31vw, 92vw"
                  className={cn("rounded-card", ratio)}
                />
                <div>
                  <h3 className="heading-3 mb-2">{t(`features.${key}.title`)}</h3>
                  <p>{t(`features.${key}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[17px]">{t("features.note")}</p>
        </section>
      </div>

      <section aria-labelledby="details" className="bg-mist">
        <div className="reveal wrap py-24">
          <h2 id="details" className="heading-2 mb-10">
            {t("details.title")}
          </h2>
          <FactList
            facts={details.map((key) => ({
              title: t(`details.${key}.title`),
              text: t(`details.${key}.text`),
            }))}
          />
          <p className="mt-12 text-xl">{t.rich("stack", { b: (c) => <strong>{c}</strong> })}</p>
        </div>
      </section>

      <ContactSection locale={locale} title={t("contactTitle")} from="mist" />
    </Shell>
  );
}
