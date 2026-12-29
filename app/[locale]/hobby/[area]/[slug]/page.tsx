import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Hills } from "@/components/scene/landscape";
import { Lightbox } from "@/components/posts/lightbox";
import { postComponents } from "@/components/posts/post-components";
import { PostMeta } from "@/components/posts/post-meta";
import { Shell } from "@/components/site/shell";
import { areaPaths, areas } from "@/data/hobby";
import { localePath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import { getPageLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getPhoto, getPost, getPostSlugs, postPath } from "@/lib/posts";

type Props = {
  params: Promise<{ locale: string; area: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    areas.flatMap((area) =>
      getPostSlugs(area).map((slug) => ({ locale, area: areaPaths[area], slug }))
    )
  );
}

/** Beitrag zur Adresse. Unbekannte Bereiche und Ordner ergeben null. */
async function findPost(params: Props["params"]) {
  const locale = await getPageLocale(params);
  const { area: segment, slug } = await params;
  const area = areas.find((key) => areaPaths[key] === segment);
  return { locale, post: area ? getPost(locale, area, slug) : null };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, post } = await findPost(params);
  if (!post) return {};
  return pageMetadata({
    locale,
    path: postPath(post.area, post.slug),
    title: post.title,
    description: post.description,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, post } = await findPost(params);

  if (!post) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "hobby" });
  const cover = await getPhoto(post.area, post.slug, post.cover);

  return (
    <Shell
      locale={locale}
      path={postPath(post.area, post.slug)}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <article>
        {/* Das Titelbild steht halb im Himmel, halb auf der Seite. */}
        <header className="relative">
          <Hills time="evening" className="bottom-[16%] h-[clamp(90px,14vw,180px)]" />
          <div className="absolute inset-x-0 bottom-0 h-[16%] bg-cream" />
          <div className="intro wrap relative flex flex-col items-start gap-4 pt-10">
            <Link href={localePath(locale, `/hobby/${areaPaths[post.area]}`)} className="text-link py-2">
              {t(`${post.area}.back`)}
            </Link>
            <h1
              lang={post.contentLocale}
              className="heading-1 max-w-[14em] text-[clamp(40px,6.4vw,84px)] leading-[1.03]"
            >
              {post.title}
            </h1>
            <p className="text-[21px]">
              <PostMeta post={post} locale={locale} />
            </p>
            <Image
              {...cover}
              alt={post.coverAlt}
              preload
              sizes="(min-width: 1240px) 1176px, 95vw"
              className="mt-6 aspect-[4/3] w-full rounded-card bg-card object-cover md:aspect-[2/1]"
            />
          </div>
        </header>
        {/* Zitate, Code und Bildflächen in der Kartenfarbe, passend zum Abend */}
        <div className="bg-cream [--color-mist:var(--color-card)]">
          <div
            lang={post.contentLocale}
            className="wrap pt-12 pb-24 [&>div>:is(h2,h3,p,ul:not(.gallery),ol,blockquote)]:max-w-[34em]"
          >
            <Lightbox
              labels={{
                title: t("posts.lightbox.title"),
                close: t("posts.lightbox.close"),
                previous: t("posts.lightbox.previous"),
                next: t("posts.lightbox.next"),
              }}
            >
              <MDXRemote source={post.content} components={postComponents(post.area, post.slug)} />
            </Lightbox>
          </div>
        </div>
      </article>
    </Shell>
  );
}
