import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { formatDate, getBlogPosts } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/blog";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "blog" });
  return pageMetadata({ locale, path, title: t("title"), description: t("text") });
}

export default async function BlogPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = getBlogPosts(locale);

  return (
    <Shell locale={locale} path={path} footerClassName="bg-white">
      <PageHeader>
        <h1 className="heading-1 text-[clamp(56px,9.4vw,122px)]">{t("title")}</h1>
        <p className="text-[22px]">{t("text")}</p>
      </PageHeader>
      <div className="bg-white">
        <div className="wrap flex flex-col gap-14 pt-8 pb-28">
          {posts.length === 0 && <p>{t("empty")}</p>}
          {posts.map(({ slug, frontmatter }) => (
            <article key={slug} className="max-w-[44em]">
              <time dateTime={frontmatter.date} className="text-[17px]">
                {formatDate(frontmatter.date, locale)}
              </time>
              <h2 className="mt-1 mb-3 text-[clamp(28px,3.4vw,40px)] leading-[1.12] font-bold tracking-[-0.03em]">
                <Link
                  href={`/${locale}/blog/${slug}`}
                  className="underline decoration-2 underline-offset-[6px] hover:text-link-hover"
                >
                  {frontmatter.title}
                </Link>
              </h2>
              <p>{frontmatter.description}</p>
            </article>
          ))}
        </div>
      </div>
    </Shell>
  );
}
