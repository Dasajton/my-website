import { defineRouting } from "next-intl/routing";
import { pathnames } from "./paths";

export const routing = defineRouting({
  locales: ["de", "en"],
  defaultLocale: "de",
  pathnames,
});

export type Locale = (typeof routing.locales)[number];

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}
