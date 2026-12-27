import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Hills, Sun } from "@/components/scene/landscape";
import { artVisible, trainingVisible } from "@/data/hobby";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type HobbyHeroProps = {
  locale: Locale;
  active: "art" | "training";
  titleClassName: string;
  children: React.ReactNode;
};

const columns = "gap-x-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]";

export async function HobbyHero({
  locale,
  active,
  titleClassName,
  children,
}: HobbyHeroProps) {
  const t = await getTranslations({ locale, namespace: "hobby" });

  const areas = [
    { key: "art", href: `/${locale}/hobby/kunst`, visible: artVisible },
    {
      key: "training",
      href: `/${locale}/hobby/calisthenics-yoga`,
      visible: trainingVisible,
    },
  ] as const;

  return (
    <section className="relative">
      {/* Sonne und Figur teilen sich dieselbe Spalte, die Hügel liegen dazwischen. */}
      <div className={cn("wrap absolute inset-0 grid", columns)}>
        <div className="relative md:col-start-2">
          <Sun
            time="evening"
            className="bottom-10 left-1/2 w-[clamp(260px,38vw,480px)] -translate-x-1/2"
          />
        </div>
      </div>
      <Hills time="evening" className="h-[clamp(110px,16vw,210px)]" />
      <div className={cn("wrap relative grid items-end gap-y-4 pt-7", columns)}>
        <div className="flex flex-col items-start gap-[22px] pb-4 md:pb-[clamp(16px,17vw,230px)]">
          <nav aria-label={t("metaTitle")} className="flex flex-wrap gap-2.5">
            {areas
              .filter((area) => area.visible)
              .map((area) => (
                <Link
                  key={area.key}
                  href={area.href}
                  aria-current={area.key === active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-[22px] py-3 font-semibold",
                    area.key === active
                      ? "bg-ink text-white hover:bg-ink-hover"
                      : "bg-white/75 hover:bg-white"
                  )}
                >
                  {t(`${area.key}.title`)}
                </Link>
              ))}
          </nav>
          <h1 className={cn("heading-1 mt-3", titleClassName)}>
            {t(`${active}.title`)}
          </h1>
          <p className="max-w-[23em] text-[22px] leading-[1.45]">
            {t(`${active}.text`)}
          </p>
        </div>
        <div className="flex justify-center pb-7">{children}</div>
      </div>
    </section>
  );
}
