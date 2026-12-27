import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { Placeholder } from "@/components/hobby/placeholder";
import { Figure } from "@/components/scene/figures";
import { ClimbScene } from "@/components/scene/scenes";
import { Shell } from "@/components/site/shell";
import { training, trainingVisible } from "@/data/hobby";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/hobby/calisthenics-yoga";

const steps = ["wall", "tuck", "handstand"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.training" });
  return pageMetadata({ locale, path, title: t("title"), description: t("text") });
}

export default async function TrainingPage({ params }: Props) {
  const locale = await getPageLocale(params);
  if (!trainingVisible) notFound();
  const t = await getTranslations({ locale, namespace: "hobby.training" });

  const photos = [training.firstTry, training.today].filter((p) => p !== null);
  const showPhotos = photos.length > 0 || !training.published;

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <HobbyHero
        locale={locale}
        active="training"
        titleClassName="text-[clamp(48px,7.4vw,96px)]"
      >
        <Figure
          pose="handstand"
          label={t("figureAlt")}
          sway
          className="h-[clamp(300px,36vw,460px)] w-auto"
        />
      </HobbyHero>

      <div className="bg-cream">
        <section aria-labelledby="weg" className="wrap pt-[72px] pb-[104px]">
          <h2 id="weg" className="heading-2 mb-8">
            {t("path.title")}
          </h2>
          <ol className="grid gap-y-8 md:grid-cols-3">
            {steps.map((pose) => (
              <li key={pose} className="group flex flex-col gap-4">
                <ClimbScene
                  pose={pose}
                  label={t(`path.${pose}.alt`)}
                  className="block h-auto w-full rounded-t-card md:w-[calc(100%+1px)] md:max-w-none md:rounded-none md:group-first:rounded-tl-card md:group-last:rounded-tr-card"
                />
                <h3 className="heading-3">{t(`path.${pose}.title`)}</h3>
              </li>
            ))}
          </ol>
        </section>

        {showPhotos && (
          <section aria-labelledby="fotos" className="wrap pb-[104px]">
            <h2 id="fotos" className="heading-2 mb-8">
              {t("photosTitle")}
            </h2>
            <div className="grid items-end gap-6 md:grid-cols-2">
              {photos.map((photo) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt[locale]}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 768px) 46vw, 92vw"
                  className="h-auto w-full rounded-card"
                />
              ))}
              {photos.length === 0 && (
                <>
                  <Placeholder label="Dein erster Versuch" className="aspect-square" />
                  <Placeholder label="Dein aktueller Stand" className="aspect-4/5" />
                </>
              )}
            </div>
          </section>
        )}

        <section className="wrap pb-[120px]">
          <h2 className="heading-2 mb-5">{t("yoga.title")}</h2>
          <p className="max-w-[32em] text-[21px]">{t("yoga.text")}</p>
        </section>
      </div>
    </Shell>
  );
}
