import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { EmptyArea } from "@/components/hobby/empty-area";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { PostList } from "@/components/posts/post-list";
import { Figure } from "@/components/scene/figures";
import { ClimbScene } from "@/components/scene/scenes";
import { Shell } from "@/components/site/shell";
import { hasTraining, trainingPhotos } from "@/data/hobby";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getPosts, getPostSlugs } from "@/lib/posts";

type Props = { params: LocaleParams };

const path = "/hobby/calisthenics-yoga";
const titleClassName = "text-[clamp(48px,7.4vw,96px)]";
const figureClassName = "h-[clamp(300px,36vw,460px)] w-auto";

const steps = ["wall", "tuck", "handstand"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.training" });
  return pageMetadata({
    locale,
    path,
    title: t("title"),
    description: hasTraining || getPostSlugs("training").length > 0 ? t("text") : t("soon"),
  });
}

export default async function TrainingPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.training" });

  const tPosts = await getTranslations({ locale, namespace: "hobby.posts" });
  const posts = getPosts(locale, "training");

  if (!hasTraining && posts.length === 0) {
    return (
      <EmptyArea
        locale={locale}
        path={path}
        area="training"
        titleClassName={titleClassName}
      >
        <Figure
          pose="wall"
          label={t("empty.figureAlt")}
          className={figureClassName}
        />
      </EmptyArea>
    );
  }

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
        titleClassName={titleClassName}
        text={t("text")}
      >
        <Figure
          pose="handstand"
          label={t("figureAlt")}
          sway
          className={figureClassName}
        />
      </HobbyHero>

      <div className="bg-cream">
        <section aria-labelledby="weg" className="wrap pt-[72px] pb-8">
          <h2 id="weg" className="reveal heading-2 mb-8">
            {t("path.title")}
          </h2>
          <ol className="reveal grid gap-y-8 md:grid-cols-3">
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

        {hasTraining && (
          <section aria-labelledby="fotos" className="wrap pt-[72px] pb-8">
            <h2 id="fotos" className="heading-2 mb-8">
              {t("photosTitle")}
            </h2>
            <div className="grid items-end gap-6 md:grid-cols-2">
              {trainingPhotos.map((photo) => (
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
            </div>
          </section>
        )}

        <PostList posts={posts} locale={locale} title={tPosts("title")} />

        <section className="reveal wrap pt-[72px] pb-[120px]">
          <h2 className="heading-2 mb-5">{t("yoga.title")}</h2>
          <p className="max-w-[32em] text-[21px]">{t("yoga.text")}</p>
        </section>
      </div>
    </Shell>
  );
}
