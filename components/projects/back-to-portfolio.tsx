import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export async function BackToPortfolio({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "portfolio" });

  return (
    <Link href={`/${locale}/projects`} className="text-link self-start py-2">
      {t("back")}
    </Link>
  );
}
