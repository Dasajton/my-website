import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Stars } from "@/components/scene/landscape";
import { contact } from "@/data/site";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { FloatingHeader } from "./floating-header";
import { Reveal } from "./reveal";
import { LanguageSwitch } from "./language-switch";
import { ThemeToggle } from "./theme-toggle";
import { externalProps } from "@/lib/external-link";

type ShellProps = {
  locale: Locale;
  /** Pfad ohne Sprache, zum Beispiel "/projects". Startseite: "". */
  path: string;
  sky?: "day" | "evening";
  active?: "portfolio" | "blog" | "hobby" | "about" | "contact";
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

  const navItems = [
    { key: "portfolio", href: localePath(locale, "/projects") },
    { key: "blog", href: localePath(locale, "/blog") },
    { key: "hobby", href: localePath(locale, "/hobby") },
    { key: "about", href: localePath(locale, "/ueber-mich") },
    { key: "contact", href: localePath(locale, "/kontakt") },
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

      <FloatingHeader
        className={cn("z-1", sky === "evening" && "night:[--color-bar:var(--color-card)]")}
      >
        <div className="menu-bar wrap flex min-h-[76px] items-center gap-x-3 lg:gap-x-8">
          <span aria-hidden="true" className="menu-surface" />
          <Link
            href={`/${locale}`}
            className="menu-name mr-auto py-2.5 text-lg font-bold whitespace-nowrap hover:text-link-hover min-[390px]:text-xl"
          >
            David Sajitz
          </Link>
          {/* Unter lg ist das Menü ein Popover, das der Burgerbutton öffnet. */}
          <nav id="menu" popover="auto" aria-label={t("label")} className="menu-links">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={item.key === active ? "page" : undefined}
                className={cn(
                  "menu-link",
                  item.key === active && "underline",
                  item.key === "contact" && "menu-contact"
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="menu-tools -mr-2.5 flex items-center">
            <LanguageSwitch locale={locale} path={path} label={t("language")} />
            <ThemeToggle label={t("night")} />
            <button
              type="button"
              popoverTarget="menu"
              aria-label={t("menu")}
              className="menu-burger grid size-11 shrink-0 cursor-pointer place-content-center gap-[5px] rounded-full hover:bg-pill lg:hidden"
            >
              {["top", "middle", "bottom"].map((line) => (
                <span key={line} className="h-[2.5px] w-[22px] rounded-full bg-current" />
              ))}
            </button>
          </div>
        </div>
      </FloatingHeader>

      <main id="inhalt" className="flex flex-1 flex-col *:last:grow">
        {children}
      </main>

      <Reveal />

      <footer className={cn("relative", footerClassName)}>
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-3 pt-7 pb-9 text-base [&_a]:py-1 [&_a]:underline [&_a]:underline-offset-[5px] [&_a:hover]:text-link-hover">
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <a href={contact.github} {...externalProps(contact.github)}>
              GitHub
            </a>
            <a href={contact.linkedin} {...externalProps(contact.linkedin)}>
              LinkedIn
            </a>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            <Link href={localePath(locale, "/impressum")}>{t("impressum")}</Link>
            <Link href={localePath(locale, "/privacy")}>{t("privacy")}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
