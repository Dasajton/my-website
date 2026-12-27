import fs from "fs";
import path from "path";
import matter from "gray-matter";
import sharp from "sharp";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Reisebeiträge: ein Ordner pro Reise mit de.mdx und en.mdx, die Fotos liegen in
 * public/images/travel/<Ordnername>/. Fehlt eine Sprache, erscheint die andere.
 */
const tripsDirectory = path.join(process.cwd(), "content", "travel");
const photosDirectory = path.join(process.cwd(), "public", "images", "travel");

export type Photo = { src: string; width: number; height: number };

export type Trip = {
  slug: string;
  title: string;
  description: string;
  place: string;
  date: string;
  /** Dateiname des Titelbilds */
  cover: string;
  coverAlt: string;
  content: string;
  /** Sprache, in der der Beitrag wirklich vorliegt */
  contentLocale: Locale;
};

export function getTripSlugs(): string[] {
  if (!fs.existsSync(tripsDirectory)) return [];
  return fs
    .readdirSync(tripsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export function getTrip(locale: Locale, slug: string): Trip | null {
  if (!getTripSlugs().includes(slug)) return null;

  const file = (l: Locale) => path.join(tripsDirectory, slug, `${l}.mdx`);
  const contentLocale = [locale, ...routing.locales].find((l) => fs.existsSync(file(l)));
  if (!contentLocale) return null;

  const { data, content } = matter(fs.readFileSync(file(contentLocale), "utf-8"));
  return { ...(data as Omit<Trip, "slug" | "content" | "contentLocale">), slug, content, contentLocale };
}

/** Alle Reisen, neueste zuerst */
export function getTrips(locale: Locale): Trip[] {
  return getTripSlugs()
    .map((slug) => getTrip(locale, slug))
    .filter((trip) => trip !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPhoto(slug: string, file: string): Promise<Photo> {
  const { autoOrient } = await sharp(path.join(photosDirectory, slug, file)).metadata();
  return { src: `/images/travel/${slug}/${file}`, ...autoOrient };
}

/** Bewusst nur Monat und Jahr */
export function formatMonth(date: string, locale: Locale): string {
  return new Date(date).toLocaleDateString(locale === "de" ? "de-DE" : "en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
