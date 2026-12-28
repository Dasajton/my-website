import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { EmptyArea } from "@/components/hobby/empty-area";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { PostList } from "@/components/posts/post-list";
import { Figure } from "@/components/scene/figures";
import { Sentences } from "@/components/site/sentences";
import { Shell } from "@/components/site/shell";
import { artworks, hasArt } from "@/data/hobby";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getPosts, getPostSlugs } from "@/lib/posts";

type Props = { params: LocaleParams };

const path = "/hobby/kunst";
const titleClassName = "text-[clamp(64px,11vw,142px)]";
const figureClassName = "h-auto w-full max-w-[470px]";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.art" });
  return pageMetadata({
    locale,
    path,
    title: t("title"),
    description: hasArt || getPostSlugs("art").length > 0 ? t("text") : t("soon"),
  });
}

export default async function ArtPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.art" });

  const tPosts = await getTranslations({ locale, namespace: "hobby.posts" });
  const posts = getPosts(locale, "art");

  if (!hasArt && posts.length === 0) {
    return (
      <EmptyArea
        locale={locale}
        path={path}
        area="art"
        titleClassName={titleClassName}
      >
        <Figure
          pose="painterBlank"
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
        active="art"
        titleClassName={titleClassName}
        text={t("text")}
      >
        <Figure pose="painter" label={t("figureAlt")} className={figureClassName} />
      </HobbyHero>

      <div className="bg-cream">
        {hasArt && (
          <section
            aria-label={t("worksLabel")}
            className="wrap gap-6 pt-[72px] pb-[88px] sm:columns-2 lg:columns-3"
          >
            {artworks.map((work) => (
              <figure key={work.src} className="reveal mb-10 break-inside-avoid">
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
          </section>
        )}
        <PostList posts={posts} locale={locale} title={tPosts("title")} />
        <section className="reveal wrap pb-[120px]">
          <h2 className="heading-2 mb-5 max-w-[15em]">
            <Sentences text={t("motto.title")} />
          </h2>
          <p className="max-w-[32em] text-[21px]">{t("motto.text")}</p>
        </section>
      </div>
    </Shell>
  );
}
