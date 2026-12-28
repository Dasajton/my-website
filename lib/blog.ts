import fs from "fs";
import path from "path";
import sharp from "sharp";
import type { Locale } from "@/i18n/routing";
import { getSlugs, readMdx } from "@/lib/mdx";

/**
 * Artikel im Blog: ein Ordner pro Artikel unter content/blog/, die Bilder liegen in
 * public/images/blog/<Ordnername>/.
 */
const articlesDirectory = path.join(process.cwd(), "content", "blog");
const imagesDirectory = path.join(process.cwd(), "public", "images", "blog");

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Name der Screenshots für die Übersicht, siehe components/blog/screens.tsx */
  screens: string;
  screensAlt: string;
  content: string;
  /** Sprache, in der der Artikel wirklich vorliegt */
  contentLocale: Locale;
};

export const getArticleSlugs = () => getSlugs(articlesDirectory);

export function getArticle(locale: Locale, slug: string): Article | null {
  const file = readMdx(articlesDirectory, slug, locale);
  if (!file) return null;
  const { data, ...rest } = file;
  return { ...(data as Omit<Article, "slug" | keyof typeof rest>), ...rest, slug };
}

/** Alle Artikel, neueste zuerst */
export function getArticles(locale: Locale): Article[] {
  return getArticleSlugs()
    .map((slug) => getArticle(locale, slug))
    .filter((article) => article !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Bild eines Artikels oder null, wenn es die Datei nicht gibt */
export async function getArticleImage(slug: string, file: string) {
  if (!fs.existsSync(path.join(imagesDirectory, slug, file))) return null;
  const { width, height } = await sharp(path.join(imagesDirectory, slug, file)).metadata();
  return { src: `/images/blog/${slug}/${file}`, width, height };
}

export function formatDate(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(locale === "de" ? "de-DE" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
