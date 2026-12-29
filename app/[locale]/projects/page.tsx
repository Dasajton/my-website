import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { KpiCard } from "@/components/projects/project-cards";
import { ProjectImage } from "@/components/projects/project-image";
import { Hills, Sun } from "@/components/scene/landscape";
import { ContactSection } from "@/components/site/contact-section";
import { Shell } from "@/components/site/shell";
import { localePath } from "@/i18n/paths";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { externalProps } from "@/lib/external-link";

type Props = { params: LocaleParams };

const path = "/projects";

const gameUrl = "https://a-simple-game-project.vercel.app";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "portfolio" });
  return pageMetadata({
    locale,
    path,
    title: t("title"),
    description: t("metaDescription"),
  });
}

export default async function PortfolioPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "portfolio" });

  return (
    <Shell locale={locale} path={path} active="portfolio">
      <section className="relative pb-[clamp(130px,17vw,220px)]">
        <Sun time="day" className="-top-[52px] right-[14%] w-[clamp(130px,19vw,240px)] md:top-6" />
        <Hills time="day" className="h-[clamp(120px,17vw,220px)]" />
        <div className="intro wrap relative flex flex-col gap-5 pt-14">
          <h1 className="heading-1 text-[clamp(56px,9.4vw,122px)]">{t("title")}</h1>
          <p className="max-w-[27em] text-[22px] leading-[1.45]">{t("text")}</p>
        </div>
      </section>

      <div className="bg-page">
        <section aria-label={t("listLabel")} className="wrap grid gap-6 pt-4 pb-24">
          <Link
            href={localePath(locale, "/projects/financepal")}
            className="reveal lift zoom grid items-center overflow-hidden rounded-card bg-sky-soft lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
          >
            <div className="flex flex-col gap-3.5 p-[clamp(28px,5vw,64px)]">
              <h2 className="heading-2">FinancePal</h2>
              <p className="text-[21px]">{t("financepalText")}</p>
              <p className="font-semibold">{t("financepalStatus")}</p>
            </div>
            <div className="grid grid-cols-2 items-end gap-6 px-[clamp(20px,4vw,56px)] pt-12 max-lg:pt-0">
              <ProjectImage
                locale={locale}
                name="financepalOverview"
                sizes="(min-width: 1024px) 260px, 42vw"
                preload
                className="aspect-[78/124] rounded-t-card"
              />
              <ProjectImage
                locale={locale}
                name="financepalReport"
                sizes="(min-width: 1024px) 260px, 42vw"
                preload
                className="aspect-[78/142] rounded-t-card"
              />
            </div>
          </Link>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.43fr)_minmax(0,1fr)]">
            <KpiCard locale={locale} heading="h2" />
            <a
              href={gameUrl}
              {...externalProps(gameUrl)}
              className="reveal lift zoom flex min-w-0 flex-col justify-between overflow-hidden rounded-card bg-mist"
            >
              <div className="px-[clamp(24px,3vw,40px)] pt-10 pb-8">
                <h2 className="mb-2.5 text-[32px] leading-[1.1] font-bold tracking-[-0.025em]">
                  {t("game.title")}
                </h2>
                <p className="mb-3">{t("game.text")}</p>
                <p className="font-semibold underline underline-offset-[5px]">
                  {t("game.link")}
                </p>
              </div>
              <ProjectImage
                locale={locale}
                name="game"
                sizes="(min-width: 1024px) 480px, 92vw"
                className="aspect-3/2 object-[46%_50%]"
              />
            </a>
          </div>
        </section>
      </div>

      <ContactSection locale={locale} title={t("contactTitle")} />
    </Shell>
  );
}
