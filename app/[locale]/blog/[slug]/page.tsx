import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/components/blog/mdx-components";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { routing } from "@/i18n/routing";
import { getPageLocale } from "@/lib/locale";
import { formatDate, getBlogPost, getBlogSlugs } from "@/lib/mdx";
import { pageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getBlogSlugs(locale).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const post = getBlogPost(locale, slug);
  if (!post) return {};
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const post = getBlogPost(locale, slug);

  if (!post) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "blog" });
  const { frontmatter, content } = post;

  return (
    <Shell locale={locale} path={`/blog/${slug}`} footerClassName="bg-white">
      <article>
        <PageHeader>
          <Link href={`/${locale}/blog`} className="text-link py-2">
            {t("back")}
          </Link>
          <h1 className="heading-1 max-w-[16em] text-[clamp(36px,5.4vw,68px)] leading-[1.05]">
            {frontmatter.title}
          </h1>
          <time dateTime={frontmatter.date}>
            {formatDate(frontmatter.date, locale)}
          </time>
        </PageHeader>
        <div className="bg-white">
          <div className="wrap pt-4 pb-24">
            <div className="max-w-[38em]">
              {frontmatter.image && (
                <Image
                  src={frontmatter.image}
                  alt=""
                  width={1200}
                  height={675}
                  sizes="(min-width: 780px) 722px, 92vw"
                  className="mb-10 h-auto w-full rounded-card"
                />
              )}
              <MDXRemote
                source={content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    rehypePlugins: [
                      [
                        rehypePrettyCode,
                        { theme: "github-light-high-contrast", keepBackground: false },
                      ],
                    ],
                  },
                }}
              />
            </div>
          </div>
        </div>
      </article>
    </Shell>
  );
}
