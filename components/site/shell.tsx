import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { contact } from "@/data/site";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type ShellProps = {
  locale: Locale;
  /** Pfad ohne Sprache, zum Beispiel "/projects". Startseite: "". */
  path: string;
  sky?: "day" | "evening";
  active?: "portfolio" | "hobby";
  footerClassName?: string;
  children: React.ReactNode;
};

export async function Shell({
  locale,
  path,
  sky = "day",
  active,
  footerClassName = "bg-sky",
  children,
}: ShellProps) {
  const t = await getTranslations({ locale, namespace: "nav" });
  const otherLocale = routing.locales.find((l) => l !== locale)!;

  const navItems = [
    { key: "portfolio", href: `/${locale}/projects` },
    { key: "hobby", href: `/${locale}/hobby` },
    { key: "about", href: `/${locale}#ueber-mich`, className: "max-md:hidden" },
    { key: "contact", href: `/${locale}#kontakt` },
  ] as const;

  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col overflow-x-clip",
        sky === "day" ? "sky-day" : "sky-evening"
      )}
    >
      <a
        href="#inhalt"
        className="fixed top-4 left-4 z-2 -translate-y-24 rounded-full bg-ink px-5 py-3 font-semibold text-white focus:translate-y-0"
      >
        {t("skip")}
      </a>

      <header className="relative z-1">
        <div className="wrap flex min-h-[76px] flex-wrap items-center justify-between gap-x-3">
          <Link
            href={`/${locale}`}
            className="py-2.5 text-lg font-bold min-[390px]:text-xl whitespace-nowrap hover:text-link-hover"
          >
            David Sajitz
          </Link>
          <nav
            aria-label={t("label")}
            className="flex gap-3 text-[15px] font-medium min-[390px]:gap-[18px] min-[390px]:text-base md:gap-9 md:text-lg"
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={item.key === active ? "page" : undefined}
                className={cn(
                  "py-3 decoration-2 underline-offset-8 hover:text-link-hover",
                  item.key === active && "underline",
                  "className" in item && item.className
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="inhalt" className="flex flex-1 flex-col *:last:grow">
        {children}
      </main>

      <footer className={cn("relative", footerClassName)}>
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 pt-7 pb-9 text-base [&_a]:py-1 [&_a]:underline [&_a]:underline-offset-[5px] [&_a:hover]:text-link-hover">
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <Link href={`/${locale}/blog`}>{t("blog")}</Link>
            <a href={contact.github}>GitHub</a>
            <a href={contact.linkedin}>LinkedIn</a>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <Link href={`/${locale}/impressum`}>{t("impressum")}</Link>
            <Link href={`/${locale}/privacy`}>{t("privacy")}</Link>
            <Link
              href={`/${otherLocale}${path}`}
              hrefLang={otherLocale}
              lang={otherLocale}
            >
              {t("otherLanguage")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
