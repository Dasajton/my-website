import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { PathScene } from "@/components/about/path-scene";
import { Figure } from "@/components/scene/figures";
import { Hills, Sun } from "@/components/scene/landscape";
import { ContactSection } from "@/components/site/contact-section";
import { Shell } from "@/components/site/shell";
import { portrait } from "@/data/site";
import { localePath } from "@/i18n/paths";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/ueber-mich";
const stations = ["course", "training", "apps", "degree"] as const;
const tools = ["work", "private", "languages"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return pageMetadata({ locale, path, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function AboutPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const tHome = await getTranslations({ locale, namespace: "home.about" });

  return (
    <Shell locale={locale} path={path} active="about">
      <section className="relative">
        <Sun time="day" className="top-[30px] right-[9%] w-[clamp(170px,27vw,350px)] max-md:top-auto max-md:bottom-[90px]" />
        <Hills time="day" className="h-[clamp(120px,18vw,240px)]" />
        <div className="wrap relative grid items-end gap-x-12 gap-y-8 pt-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:pt-14">
          <div className="intro flex flex-col items-start gap-[22px] md:pb-[clamp(130px,19vw,250px)]">
            <h1 className="heading-1 text-[clamp(54px,8vw,104px)]">{t("title")}</h1>
            <p className="max-w-[24em] text-[22px] leading-[1.45]">{t("text")}</p>
          </div>
          <div className="enter flex justify-center pb-[clamp(16px,3vw,40px)] [--order:2]">
            {portrait ? (
              <Image
                src={portrait}
                alt={tHome("portraitAlt")}
                width={760}
                height={760}
                sizes="(min-width: 768px) 420px, 80vw"
                preload
                className="aspect-square w-full max-w-[420px] rounded-card object-cover"
              />
            ) : (
              <Figure pose="desk" label={tHome("sceneAlt")} className="h-auto w-full max-w-[430px] max-md:max-w-[300px]" />
            )}
          </div>
        </div>
      </section>

      <div className="bg-page">
        <section aria-labelledby="weg" className="wrap pt-[88px] pb-32">
          <h2 id="weg" className="reveal heading-2 mb-6">
            {t("path.title")}
          </h2>
          <div className="reveal max-lg:hidden">
            <PathScene label={t("path.sceneAlt")} />
          </div>
          <ol className="grid gap-x-8 gap-y-10 max-lg:mt-10 max-lg:border-l-4 max-lg:border-dotted max-lg:border-orbit max-lg:pl-8 lg:mt-9 lg:grid-cols-4">
            {stations.map((key) => (
              <li
                key={key}
                className="reveal relative before:absolute before:top-2 before:-left-[43px] before:size-[18px] before:rounded-full before:border-4 before:border-ink before:bg-page lg:before:hidden"
              >
                <p className="font-semibold">{t(`path.${key}.date`)}</p>
                <h3 className="heading-3 mt-1 mb-2">{t(`path.${key}.title`)}</h3>
                <p className="max-w-[30em]">{t(`path.${key}.text`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="tagsueber" className="wrap grid gap-x-20 gap-y-12 pb-32 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="reveal flex flex-col gap-5 text-xl">
            <h2 id="tagsueber" className="heading-2 mb-2">
              {t("day.title")}
            </h2>
            <p className="max-w-[34em]">{tHome("work")}</p>
            <p className="max-w-[34em]">{tHome("consulting")}</p>
          </div>
          <div className="reveal self-end rounded-card bg-mist p-[clamp(24px,3.4vw,40px)]">
            <h3 className="heading-3 mb-6">{t("tools.title")}</h3>
            <dl className="flex flex-col gap-5">
              {tools.map((key) => (
                <div key={key}>
                  <dt className="font-bold">{t(`tools.${key}.title`)}</dt>
                  <dd>{t(`tools.${key}.text`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-label={t("more.label")} className="wrap grid gap-6 pb-28 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)]">
          <div className="reveal flex flex-col items-start gap-4 rounded-card bg-panel p-[clamp(28px,4.4vw,56px)] text-white">
            <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
              {t("blog.title")}
            </h2>
            <p className="max-w-[32em]">{t("blog.text")}</p>
            <Link
              href={localePath(locale, "/blog")}
              className="mt-auto py-2 text-xl font-semibold underline underline-offset-[5px] hover:underline-offset-8 focus-visible:outline-white"
            >
              {t("blog.link")}
            </Link>
          </div>
          <div className="reveal relative isolate flex min-h-[360px] flex-col items-start gap-4 overflow-hidden rounded-card bg-peach p-[clamp(28px,4.4vw,56px)]">
            <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-bold tracking-[-0.03em]">
              {t("evening.title")}
            </h2>
            <p className="max-w-[18em]">{t("evening.text")}</p>
            <Link href={localePath(locale, "/hobby")} className="text-link mt-auto py-2 text-xl">
              {t("evening.link")}
            </Link>
            <span aria-hidden="true" className="absolute -right-10 -bottom-14 -z-1 size-[210px] rounded-full bg-sun-evening" />
            <Figure pose="tree" label={t("evening.figureAlt")} className="absolute right-5 bottom-0 -z-1 h-[205px] w-auto" />
          </div>
        </section>
      </div>

      <ContactSection locale={locale} title={t("contactTitle")} />
    </Shell>
  );
}
