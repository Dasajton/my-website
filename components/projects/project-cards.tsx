import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { ProjectImage } from "./project-image";

type CardProps = {
  locale: Locale;
  /** h3 unter einer Abschnittsüberschrift, h2 direkt unter der Seitenüberschrift */
  heading?: "h2" | "h3";
};

const titleClass =
  "mb-2.5 text-[32px] leading-[1.1] font-bold tracking-[-0.025em]";

export async function FinancePalCard({ locale, heading: Heading = "h3" }: CardProps) {
  const t = await getTranslations({ locale, namespace: "projectCards.financepal" });

  return (
    <Link
      href={localePath(locale, "/projects/financepal")}
      className="reveal lift zoom flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-card bg-sky-soft px-[clamp(24px,3vw,40px)] pt-10"
    >
      <div>
        <Heading className={titleClass}>{t("title")}</Heading>
        <p>{t("text")}</p>
      </div>
      <ProjectImage
        locale={locale}
        name="financepalHints"
        sizes="(min-width: 960px) 400px, 80vw"
        className="mx-auto aspect-[780/760] w-[86%] rounded-t-card"
      />
    </Link>
  );
}

export async function KpiCard({ locale, heading: Heading = "h3" }: CardProps) {
  const t = await getTranslations({ locale, namespace: "projectCards.kpi" });

  return (
    <Link
      href={localePath(locale, "/projects/kpi-dashboard")}
      className="reveal lift zoom flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-card bg-panel pt-10 pl-[clamp(24px,3vw,40px)] text-white"
    >
      <div className="pr-10">
        <Heading className={titleClass}>{t("title")}</Heading>
        <p className="max-w-[32em]">{t("text")}</p>
      </div>
      <ProjectImage
        locale={locale}
        name="kpiOverview"
        sizes="(min-width: 960px) 1000px, 160vw"
        className="aspect-[1737/1130] rounded-tl-card origin-bottom-right object-left-top"
      />
    </Link>
  );
}
