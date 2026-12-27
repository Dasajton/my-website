import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { Placeholder } from "@/components/hobby/placeholder";
import { Figure } from "@/components/scene/figures";
import { Sentences } from "@/components/site/sentences";
import { Shell } from "@/components/site/shell";
import { art, artVisible } from "@/data/hobby";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/hobby/kunst";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.art" });
  return pageMetadata({ locale, path, title: t("title"), description: t("text") });
}

export default async function ArtPage({ params }: Props) {
  const locale = await getPageLocale(params);
  if (!artVisible) notFound();
  const t = await getTranslations({ locale, namespace: "hobby.art" });

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <HobbyHero locale={locale} active="art" titleClassName="text-[clamp(64px,11vw,142px)]">
        <Figure pose="painter" label={t("figureAlt")} className="h-auto w-full max-w-[470px]" />
      </HobbyHero>

      <div className="bg-cream">
        <section
          aria-label={t("worksLabel")}
          className="wrap gap-6 pt-[72px] pb-[88px] sm:columns-2 lg:columns-3"
        >
          {art.works.map((work) => (
            <figure key={work.src} className="mb-10 break-inside-avoid">
              <Image
                src={work.src}
                alt={work.alt[locale]}
                width={work.width}
                height={work.height}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
                className="h-auto w-full rounded-card"
              />
              <figcaption className="mt-3.5">
                <strong className="block text-[21px]">{work.title[locale]}</strong>
                {work.details[locale]}
              </figcaption>
            </figure>
          ))}
          {art.works.length === 0 && (
            <>
              <Placeholder label="Gemaltes" className="mb-10 aspect-4/5" />
              <Placeholder label="Gezeichnetes" className="mb-10 aspect-square" />
              <Placeholder label="Geformtes" className="mb-10 aspect-3/4" />
            </>
          )}
        </section>
        <section className="wrap pb-[120px]">
          <h2 className="heading-2 mb-5 max-w-[15em]">
            <Sentences text={t("motto.title")} />
          </h2>
          <p className="max-w-[32em] text-[21px]">{t("motto.text")}</p>
        </section>
      </div>
    </Shell>
  );
}
