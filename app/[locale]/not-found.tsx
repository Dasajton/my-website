import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Hills, Sun } from "@/components/scene/landscape";
import { Shell } from "@/components/site/shell";
import type { Locale } from "@/i18n/routing";

export default async function NotFound() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("notFound");

  return (
    <Shell locale={locale} path="" footerClassName="bg-white">
      <section className="relative flex min-h-[70dvh] items-start">
        <Sun time="day" className="top-6 right-[12%] w-[clamp(130px,19vw,240px)]" />
        <Hills time="day" className="h-[clamp(120px,17vw,220px)]" />
        <div className="wrap relative flex flex-col items-start gap-5 pt-14 pb-56">
          <h1 className="heading-1 max-w-[11em] text-[clamp(40px,6.4vw,82px)]">
            {t("title")}
          </h1>
          <p className="max-w-[27em] text-[22px]">{t("text")}</p>
          <Link href={`/${locale}`} className="text-link py-2 text-xl">
            {t("link")}
          </Link>
        </div>
      </section>
    </Shell>
  );
}
