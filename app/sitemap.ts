import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { localePath } from "@/i18n/paths";
import { routing, type Locale } from "@/i18n/routing";
import { areaPaths, areas } from "@/data/hobby";
import { getArticleSlugs } from "@/lib/blog";
import { getPostSlugs, postPath } from "@/lib/posts";

const pages = [
  "",
  "/projects",
  "/projects/financepal",
  "/projects/kpi-dashboard",
  "/blog",
  "/hobby",
  ...areas.map((area) => `/hobby/${areaPaths[area]}`),
  "/ueber-mich",
  "/kontakt",
  "/impressum",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (locale: Locale, page: string) => ({
    url: siteUrl + localePath(locale, page),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, siteUrl + localePath(l, page)])
      ),
    },
  });

  return routing.locales.flatMap((locale) => [
    ...pages.map((page) => entry(locale, page)),
    ...getArticleSlugs().map((slug) => entry(locale, `/blog/${slug}`)),
    ...areas.flatMap((area) =>
      getPostSlugs(area).map((slug) => entry(locale, postPath(area, slug)))
    ),
  ]);
}
