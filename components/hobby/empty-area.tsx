import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/site/shell";
import type { Area } from "@/data/hobby";
import type { Locale } from "@/i18n/routing";
import { HobbyHero } from "./hobby-hero";

type EmptyAreaProps = {
  locale: Locale;
  path: string;
  area: Area;
  titleClassName: string;
  /** Figur vor der Sonne */
  children: React.ReactNode;
};

/** Hinweisseite für einen Hobby-Bereich, der noch keine Inhalte hat. */
export async function EmptyArea({
  locale,
  path,
  area,
  titleClassName,
  children,
}: EmptyAreaProps) {
  const t = await getTranslations({ locale, namespace: `hobby.${area}.empty` });

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <HobbyHero
        locale={locale}
        active={area}
        titleClassName={titleClassName}
        text={
          <>
            <p className="mb-1.5 font-bold">{t("title")}</p>
            <p>{t("text")}</p>
          </>
        }
      >
        {children}
      </HobbyHero>
      <div className="min-h-16 bg-cream" />
    </Shell>
  );
}
