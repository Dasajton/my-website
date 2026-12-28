import fs from "fs";
import path from "path";
import matter from "gray-matter";
import sharp from "sharp";
import { areaPaths, type Area } from "@/data/hobby";
import { routing, type Locale } from "@/i18n/routing";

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

export function getPostSlugs(area: Area): string[] {
  const directory = path.join(postsDirectory, areaPaths[area]);
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export function getPost(locale: Locale, area: Area, slug: string): Post | null {
  if (!getPostSlugs(area).includes(slug)) return null;

  const file = (l: Locale) =>
    path.join(postsDirectory, areaPaths[area], slug, `${l}.mdx`);
  const contentLocale = [locale, ...routing.locales].find((l) => fs.existsSync(file(l)));
  if (!contentLocale) return null;

  const { data, content } = matter(fs.readFileSync(file(contentLocale), "utf-8"));
  return {
    ...(data as Omit<Post, "area" | "slug" | "content" | "contentLocale">),
    area,
    slug,
    content,
    contentLocale,
  };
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
