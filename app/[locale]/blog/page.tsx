import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Screens } from "@/components/blog/screens";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { localePath } from "@/i18n/paths";
import { formatDate, getArticles } from "@/lib/blog";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/blog";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "blog" });
  return pageMetadata({ locale, path, title: t("title"), description: t("metaDescription") });
}

export default async function BlogPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "blog" });

  return (
    <Shell locale={locale} path={path} active="blog" footerClassName="bg-page">
      <PageHeader>
        <h1 className="heading-1 text-[clamp(56px,9.4vw,122px)]">{t("title")}</h1>
        <p className="max-w-[24em] text-[22px] leading-[1.45]">{t("text")}</p>
      </PageHeader>
      <div className="bg-page">
        <ul className="wrap flex flex-col gap-20 pt-8 pb-28">
          {getArticles(locale).map((article) => (
            <li key={article.slug}>
              <Link
                href={localePath(locale, `${path}/${article.slug}`)}
                lang={article.contentLocale}
                className="reveal lift grid items-center gap-x-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
              >
                <Screens
                  slug={article.slug}
                  name={article.screens}
                  alt={article.screensAlt}
                  zoom={false}
                />
                <div>
                  <time dateTime={article.date} className="text-[17px]">
                    {formatDate(article.date, locale)}
                  </time>
                  <h2 className="mt-1 mb-3 text-[clamp(28px,3.4vw,42px)] leading-[1.12] font-bold tracking-[-0.03em] text-balance">
                    {article.title}
                  </h2>
                  <p>{article.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
