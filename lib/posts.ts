import path from "path";
import sharp from "sharp";
import { areaPaths, type Area } from "@/data/hobby";
import type { Locale } from "@/i18n/routing";
import { getSlugs, readMdx } from "@/lib/mdx";

/**
 * Beiträge für alle Hobby-Bereiche: ein Ordner pro Beitrag mit de.mdx und en.mdx unter
 * content/hobby/<Bereich>/<Ordnername>/, die Fotos liegen genauso unter
 * public/images/hobby/. Fehlt eine Sprache, erscheint die andere.
 */
const postsDirectory = path.join(process.cwd(), "content", "hobby");
const photosDirectory = path.join(process.cwd(), "public", "images", "hobby");

export type Photo = { src: string; width: number; height: number };

export type Post = {
  area: Area;
  slug: string;
  title: string;
  description: string;
  /** Ort, vor allem bei Reisen */
  place?: string;
  date: string;
  /** Dateiname des Titelbilds */
  cover: string;
  coverAlt: string;
  content: string;
  /** Sprache, in der der Beitrag wirklich vorliegt */
  contentLocale: Locale;
};

export function postPath(area: Area, slug: string): string {
  return `/hobby/${areaPaths[area]}/${slug}`;
}

const areaDirectory = (area: Area) => path.join(postsDirectory, areaPaths[area]);

export const getPostSlugs = (area: Area) => getSlugs(areaDirectory(area));

export function getPost(locale: Locale, area: Area, slug: string): Post | null {
  const file = readMdx(areaDirectory(area), slug, locale);
  if (!file) return null;
  const { data, ...rest } = file;
  return { ...(data as Omit<Post, "area" | "slug" | keyof typeof rest>), ...rest, area, slug };
}

/** Alle Beiträge eines Bereichs, neueste zuerst */
export function getPosts(locale: Locale, area: Area): Post[] {
  return getPostSlugs(area)
    .map((slug) => getPost(locale, area, slug))
    .filter((post) => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPhoto(area: Area, slug: string, file: string): Promise<Photo> {
  const folder = path.join(areaPaths[area], slug);
  const { autoOrient } = await sharp(path.join(photosDirectory, folder, file)).metadata();
  return { src: `/images/hobby/${areaPaths[area]}/${slug}/${file}`, ...autoOrient };
}

/** Bewusst nur Monat und Jahr */
export function formatMonth(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(locale === "de" ? "de-DE" : "en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
