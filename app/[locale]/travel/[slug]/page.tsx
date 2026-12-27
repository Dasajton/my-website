import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Hills } from "@/components/scene/landscape";
import { Shell } from "@/components/site/shell";
import { Lightbox } from "@/components/travel/lightbox";
import { tripComponents } from "@/components/travel/trip-components";
import { routing } from "@/i18n/routing";
import { getPageLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { formatMonth, getPhoto, getTrip, getTripSlugs } from "@/lib/travel";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getTripSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const trip = getTrip(locale, slug);
  if (!trip) return {};
  return pageMetadata({
    locale,
    path: `/travel/${slug}`,
    title: trip.title,
    description: trip.description,
  });
}

export default async function TripPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const { slug } = await params;
  const trip = getTrip(locale, slug);

  if (!trip) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "travel" });
  const cover = await getPhoto(slug, trip.cover);

  return (
    <Shell
      locale={locale}
      path={`/travel/${slug}`}
      active="travel"
      footerClassName="bg-page"
    >
      <article>
        {/* Das Titelbild steht halb im Himmel, halb auf der Seite. */}
        <header className="relative">
          <Hills time="day" className="bottom-[16%] h-[clamp(90px,14vw,180px)]" />
          <div className="absolute inset-x-0 bottom-0 h-[16%] bg-page" />
          <div className="wrap relative flex flex-col items-start gap-4 pt-10">
            <Link href={`/${locale}/travel`} className="text-link py-2">
              {t("back")}
            </Link>
            <h1
              lang={trip.contentLocale}
              className="heading-1 max-w-[14em] text-[clamp(40px,6.4vw,84px)] leading-[1.03]"
            >
              {trip.title}
            </h1>
            <p className="text-[21px]">
              {trip.place},{" "}
              <time dateTime={trip.date}>{formatMonth(trip.date, locale)}</time>
            </p>
            <Image
              {...cover}
              alt={trip.coverAlt}
              preload
              sizes="(min-width: 1240px) 1176px, 95vw"
              className="mt-6 aspect-[4/3] w-full rounded-card bg-mist object-cover md:aspect-[2/1]"
            />
          </div>
        </header>
        <div className="bg-page">
          <div
            lang={trip.contentLocale}
            className="wrap pt-12 pb-24 [&>div>:is(h2,h3,p,ul:not(.gallery),ol,blockquote)]:max-w-[34em]"
          >
            <Lightbox
              labels={{
                title: t("lightbox.title"),
                close: t("lightbox.close"),
                previous: t("lightbox.previous"),
                next: t("lightbox.next"),
              }}
            >
              <MDXRemote source={trip.content} components={tripComponents(slug)} />
            </Lightbox>
          </div>
        </div>
      </article>
    </Shell>
  );
}
