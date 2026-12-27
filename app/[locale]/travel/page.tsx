import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Figure } from "@/components/scene/figures";
import { Hills, Mountains, Sun } from "@/components/scene/landscape";
import { Shell } from "@/components/site/shell";
import type { Locale } from "@/i18n/routing";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { formatMonth, getPhoto, getTrips, type Trip } from "@/lib/travel";
import { cn } from "@/lib/utils";

type Props = { params: LocaleParams };

const path = "/travel";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "travel" });
  return pageMetadata({
    locale,
    path,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

type TripCardProps = {
  trip: Trip;
  locale: Locale;
  /** Über die ganze Breite: die neueste Reise und eine, die sonst allein stünde */
  wide: boolean;
  preload: boolean;
};

async function TripCard({ trip, locale, wide, preload }: TripCardProps) {
  const cover = await getPhoto(trip.slug, trip.cover);

  return (
    <Link
      href={`/${locale}${path}/${trip.slug}`}
      lang={trip.contentLocale}
      className={cn("lift block min-w-0", wide && "md:col-span-2")}
    >
      <Image
        {...cover}
        alt={trip.coverAlt}
        preload={preload}
        sizes={
          wide ? "(min-width: 1240px) 1176px, 95vw" : "(min-width: 1240px) 576px, (min-width: 768px) 47vw, 92vw"
        }
        className={cn(
          "w-full rounded-card bg-mist object-cover",
          wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"
        )}
      />
      <h2
        className={cn(
          "mt-5 font-bold tracking-[-0.03em]",
          wide ? "text-[clamp(30px,4vw,50px)]" : "text-[clamp(28px,2.8vw,34px)]",
          "leading-[1.12]"
        )}
      >
        {trip.title}
      </h2>
      <p className="mt-1.5">
        {trip.place}, <time dateTime={trip.date}>{formatMonth(trip.date, locale)}</time>
      </p>
    </Link>
  );
}

export default async function TravelPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "travel" });
  const trips = getTrips(locale);

  return (
    <Shell locale={locale} path={path} active="travel" footerClassName="bg-page">
      <section className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <Sun
            time="day"
            className="top-10 left-[80%] w-[clamp(120px,14vw,190px)] max-md:top-[46%] max-md:left-[12%] max-md:night:top-[51%] md:night:left-[86%]"
          />
          <Mountains className="h-[clamp(230px,36vw,460px)] max-md:w-[130%]" />
        </div>
        <Hills time="day" className="h-[clamp(110px,15vw,200px)]" />
        <div className="wrap relative grid items-end gap-x-10 pt-12 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-5 self-start">
            <h1 className="heading-1 text-[clamp(52px,9.4vw,122px)]">{t("title")}</h1>
            <div className="max-w-[23em] text-[22px] leading-[1.45] text-pretty">
              {trips.length > 0 ? (
                t("text")
              ) : (
                <>
                  <p className="mb-1.5 font-bold">{t("empty.title")}</p>
                  <p>{t("empty.text")}</p>
                </>
              )}
            </div>
          </div>
          <Figure
            pose="hiker"
            label={t("figureAlt")}
            className="mt-6 mb-7 h-auto w-[clamp(180px,23vw,290px)] justify-self-center max-md:justify-self-end"
          />
        </div>
      </section>

      <div className="min-h-16 bg-page">
        {trips.length > 0 && (
          <section
            aria-label={t("listLabel")}
            className="wrap grid gap-x-6 gap-y-14 pt-10 pb-28 md:grid-cols-2"
          >
            {trips.map((trip, i) => (
              <TripCard
                key={trip.slug}
                trip={trip}
                locale={locale}
                wide={i === 0 || (i === trips.length - 1 && i % 2 === 1)}
                preload={i === 0}
              />
            ))}
          </section>
        )}
      </div>
    </Shell>
  );
}
