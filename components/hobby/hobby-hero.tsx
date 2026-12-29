import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Hills, Mountains, Sun } from "@/components/scene/landscape";
import { areaPaths, areas, type Area } from "@/data/hobby";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type HobbyHeroProps = {
  locale: Locale;
  active: Area;
  titleClassName: string;
  text: React.ReactNode;
  /** Figur vor der Sonne */
  children: React.ReactNode;
};

const columns = "gap-x-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]";

export async function HobbyHero({
  locale,
  active,
  titleClassName,
  text,
  children,
}: HobbyHeroProps) {
  const t = await getTranslations({ locale, namespace: "hobby" });

  return (
    <section className="relative">
      {/* Sonne und Figur teilen sich dieselbe Spalte, die Hügel liegen dazwischen. */}
      <div className={cn("wrap absolute inset-0 grid overflow-hidden", columns)}>
        <div className="relative md:col-start-2">
          <Sun
            time="evening"
            className="sunset-top [--sun-to:20%] bottom-10 left-1/2 w-[clamp(260px,38vw,480px)] -translate-x-1/2"
          />
        </div>
      </div>
      {active === "travel" && (
        <div className="absolute inset-0 overflow-hidden">
          <Mountains className="h-[clamp(230px,34vw,440px)] max-md:w-[130%]" />
        </div>
      )}
      <Hills time="evening" className="h-[clamp(110px,16vw,210px)]" />
      <div className={cn("wrap relative grid items-end gap-y-4 pt-7", columns)}>
        <div className="intro flex flex-col items-start gap-[22px] pb-4 md:pb-[clamp(16px,17vw,230px)]">
          <nav aria-label={t("metaTitle")} className="flex flex-wrap gap-2.5">
            {areas.map((area) => (
              <Link
                key={area}
                href={localePath(locale, `/hobby/${areaPaths[area]}`)}
                aria-current={area === active ? "page" : undefined}
                className={cn(
                  "rounded-full px-[22px] py-3 font-semibold",
                  area === active
                    ? "bg-button text-on-button hover:bg-button-hover"
                    : "bg-pill hover:bg-pill-hover"
                )}
              >
                {t(`${area}.title`)}
              </Link>
            ))}
          </nav>
          <h1 className={cn("heading-1 mt-3", titleClassName)}>
            {t(`${active}.title`)}
          </h1>
          <div className="max-w-[23em] text-[22px] leading-[1.45] text-pretty">{text}</div>
        </div>
        <div className="enter flex justify-center pb-7 [--order:2]">{children}</div>
      </div>
    </section>
  );
}
