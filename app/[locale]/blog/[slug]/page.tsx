import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Screens } from "@/components/blog/screens";
import { Lightbox } from "@/components/posts/lightbox";
import { mdxComponents } from "@/components/site/mdx-components";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { localePath } from "@/i18n/paths";
import { routing } from "@/i18n/routing";
import { formatDate, getArticle, getArticleSlugs } from "@/lib/blog";
import { getPageLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getArticleSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const article = getArticle(locale, slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: article.title,
    description: article.description,
  });
}

export default async function ArticlePage({ params }: Props) {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const article = getArticle(locale, slug);

  if (!article) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "blog" });
  const tLightbox = await getTranslations({ locale, namespace: "hobby.posts.lightbox" });

  return (
    <Shell locale={locale} path={`/blog/${slug}`} active="blog" footerClassName="bg-page">
      <article>
        <PageHeader>
          <Link href={localePath(locale, "/blog")} className="text-link py-2">
            {t("back")}
          </Link>
          <h1
            lang={article.contentLocale}
            className="heading-1 max-w-[14em] text-[clamp(36px,5.8vw,76px)] leading-[1.04]"
          >
            {article.title}
          </h1>
          <time dateTime={article.date} className="text-[19px]">
            {formatDate(article.date, locale)}
          </time>
        </PageHeader>
        <div className="bg-page">
          <div
            lang={article.contentLocale}
            className="wrap pt-6 pb-24 [&>div>:is(h2,h3,p,ul,ol,blockquote)]:max-w-[34em]"
          >
            <Lightbox
              labels={{
                title: tLightbox("title"),
                close: tLightbox("close"),
                previous: tLightbox("previous"),
                next: tLightbox("next"),
              }}
            >
              <MDXRemote
                source={article.content}
                components={{
                  ...mdxComponents,
                  Screens: (props: { name: string; alt: string; caption?: string }) => (
                    <Screens slug={slug} {...props} />
                  ),
                }}
              />
            </Lightbox>
          </div>
        </div>
      </article>
    </Shell>
  );
}
