import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { routing } from "@/i18n/routing";
import { areaPaths, areas } from "@/data/hobby";
import { getPostSlugs, postPath } from "@/lib/posts";

const pages = [
  "",
  "/projects",
  "/projects/financepal",
  "/projects/kpi-dashboard",
  "/hobby",
  ...areas.map((area) => `/hobby/${areaPaths[area]}`),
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
    ...areas.flatMap((area) =>
      getPostSlugs(area).map((slug) => entry(locale, postPath(area, slug)))
    ),
  ]);
}
