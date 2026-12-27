import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Stars } from "@/components/scene/landscape";
import { contact } from "@/data/site";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { FloatingHeader } from "./floating-header";
import { ThemeToggle } from "./theme-toggle";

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
        "relative isolate flex min-h-dvh flex-col overflow-x-clip",
        sky === "day" ? "sky-day" : "sky-evening"
      )}
    >
      <Stars />
      <a
        href="#inhalt"
        className="fixed top-4 left-4 z-2 -translate-y-24 rounded-full bg-button px-5 py-3 font-semibold text-on-button focus:translate-y-0"
      >
        {t("skip")}
      </a>

      <FloatingHeader className="z-1">
        <div
          className={cn(
            "menu-bar wrap flex min-h-[76px] flex-wrap items-center justify-between gap-x-2 min-[390px]:gap-x-3 md:gap-x-9",
            // Passt das Menü nicht neben den Namen, rutscht es in eine zweite Zeile.
            locale === "de" ? "max-[359px]:menu-two-lines" : "max-[389px]:menu-two-lines"
          )}
        >
          <span
            aria-hidden="true"
            className={cn("menu-surface", sky === "evening" && "night:bg-card")}
          />
          <Link
            href={`/${locale}`}
            className="menu-name py-2.5 text-[17px] font-bold min-[375px]:text-lg min-[430px]:text-xl whitespace-nowrap hover:text-link-hover"
          >
            David<span className="menu-surname"> Sajitz</span>
          </Link>
          <nav
            aria-label={t("label")}
            className="menu-links flex gap-3 text-[15px] font-medium max-[374px]:gap-2.5 max-[374px]:text-sm min-[430px]:gap-[18px] min-[430px]:text-base md:ml-auto md:gap-9 md:text-lg"
          >
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={item.key === active ? "page" : undefined}
                className={cn(
                  "py-3 decoration-2 underline-offset-8 hover:text-link-hover",
                  item.key === active && "underline",
                  item.key === "contact" && "menu-contact",
                  "className" in item && item.className
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <ThemeToggle label={t("night")} />
        </div>
      </FloatingHeader>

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
