import type { MetadataRoute } from "next";
import { art, training } from "@/data/hobby";
import { siteUrl } from "@/data/site";
import { routing } from "@/i18n/routing";
import { getBlogPost, getBlogSlugs } from "@/lib/mdx";

const pages = [
  "",
  "/projects",
  "/projects/financepal",
  "/projects/kpi-dashboard",
  "/hobby",
  ...(art.published ? ["/hobby/kunst"] : []),
  ...(training.published ? ["/hobby/calisthenics-yoga"] : []),
  "/blog",
  "/impressum",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (locale: string, page: string) => ({
    url: `${siteUrl}/${locale}${page}`,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${siteUrl}/${l}${page}`])
      ),
    },
  });

  return routing.locales.flatMap((locale) => [
    ...pages.map((page) => entry(locale, page)),
    ...getBlogSlugs(locale).map((slug) => ({
      ...entry(locale, `/blog/${slug}`),
      lastModified: getBlogPost(locale, slug)?.frontmatter.date,
    })),
  ]);
}
