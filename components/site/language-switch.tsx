import Link from "next/link";
import { localePath } from "@/i18n/paths";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const names: Record<Locale, string> = { de: "Deutsch", en: "English" };

type LanguageSwitchProps = {
  locale: Locale;
  /** Pfad ohne Sprache, damit man auf derselben Seite bleibt */
  path: string;
  label: string;
};

export function LanguageSwitch({ locale, path, label }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center text-[15px] font-bold tracking-[0.05em]"
    >
      {routing.locales.map((l, i) => {
        const isCurrent = l === locale;
        const className = cn(
          "relative grid h-11 w-10 place-items-center rounded-full sm:w-11",
          isCurrent
            ? "after:absolute after:bottom-1.5 after:h-[3px] after:w-5 after:rounded-full after:bg-current"
            : "hover:bg-pill"
        );
        const text = (
          <span>
            {l.toUpperCase()}
            <span className="sr-only">, {names[l]}</span>
          </span>
        );

        return (
          <div key={l} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className="h-4 w-0.5 bg-current opacity-30" />}
            {isCurrent ? (
              <span lang={l} aria-current="true" className={className}>
                {text}
              </span>
            ) : (
              <Link
                href={localePath(l, path)}
                hrefLang={l}
                lang={l}
                scroll={false}
                className={className}
              >
                {text}
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
