import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { routing, type Locale } from "@/i18n/routing";

/** Ordnernamen aller Beiträge. Jeder Beitrag ist ein Ordner mit de.mdx und en.mdx. */
export function getSlugs(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

/** Liest einen Beitrag. Fehlt die Sprache, kommt die andere. */
export function readMdx(directory: string, slug: string, locale: Locale) {
  if (!getSlugs(directory).includes(slug)) return null;

  const file = (l: Locale) => path.join(directory, slug, `${l}.mdx`);
  const contentLocale = [locale, ...routing.locales].find((l) => fs.existsSync(file(l)));
  if (!contentLocale) return null;

  const { data, content } = matter(fs.readFileSync(file(contentLocale), "utf-8"));
  return { data, content, contentLocale };
}
