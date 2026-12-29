import type { Metadata } from "next";
import { localePath } from "@/i18n/paths";
import { routing, type Locale } from "@/i18n/routing";

type PageMetadataOptions = {
  locale: Locale;
  /** Pfad ohne Sprache, zum Beispiel "/projects". Startseite: "". */
  path: string;
  title: Metadata["title"];
  description?: string;
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, localePath(l, path)])
      ),
    },
  };
}
