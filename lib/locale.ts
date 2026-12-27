import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { isLocale, type Locale } from "@/i18n/routing";

export type LocaleParams = Promise<{ locale: string }>;

/** Prüft die Sprache aus der URL und erlaubt next-intl das statische Rendern. */
export async function getPageLocale(params: LocaleParams): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
