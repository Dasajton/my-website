import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { routing } from "@/i18n/routing";
import { getBlogPost, getBlogSlugs } from "@/lib/mdx";
import { getTripSlugs } from "@/lib/travel";

const pages = [
  "",
  "/projects",
  "/projects/financepal",
  "/projects/kpi-dashboard",
  "/hobby",
  "/hobby/kunst",
  "/hobby/calisthenics-yoga",
  "/travel",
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
    ...getTripSlugs().map((slug) => entry(locale, `/travel/${slug}`)),
    ...getBlogSlugs(locale).map((slug) => ({
      ...entry(locale, `/blog/${slug}`),
      lastModified: getBlogPost(locale, slug)?.frontmatter.date,
    })),
  ]);
}
