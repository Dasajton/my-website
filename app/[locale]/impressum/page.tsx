import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/site/page-header";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: LocaleParams };

const path = "/impressum";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "nav" });
  return pageMetadata({ locale, path, title: t("impressum") });
}

export default async function ImpressumPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <Shell locale={locale} path={path} footerClassName="bg-white">
      <PageHeader>
        <h1 className="heading-1 text-[clamp(42px,7vw,88px)]">{t("impressum")}</h1>
      </PageHeader>
      <div className="bg-white">
        <div className="wrap pt-4 pb-24">
          <div className="max-w-[38em] space-y-10">
          <section>
            <h2 className="heading-3 mb-3">
              {locale === "de"
                ? "Angaben gemäß § 5 DDG"
                : "Information according to § 5 DDG"}
            </h2>
            <p>
              David Sajitz
              <br />
              Strücken 44
              <br />
              58579 Schalksmühle
              <br />
             {locale === "de" ? "Deutschland" : "Germany"}
            </p>
          </section>

          <section>
            <h2 className="heading-3 mb-3">
              {locale === "de" ? "Kontakt" : "Contact"}
            </h2>
            <p>
              E-Mail: davidsajitz@gmail.com
            </p>
          </section>

          <section>
            <h2 className="heading-3 mb-3">
              {locale === "de"
                ? "Verantwortlich für den Inhalt"
                : "Responsible for content"}
            </h2>
            <p>
              David Sajitz
              <br />
              Strücken 44
              <br />
              58579 Schalksmühle
            </p>
          </section>

          <section>
            <h2 className="heading-3 mb-3">
              {locale === "de" ? "Haftungsausschluss" : "Disclaimer"}
            </h2>

            <h3 className="mt-5 mb-1 font-bold">
              {locale === "de"
                ? "Haftung für Inhalte"
                : "Liability for content"}
            </h3>
            <p>
              {locale === "de"
                ? "Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden."
                : "The contents of these pages have been created with the greatest care. However, no guarantee can be given for the correctness, completeness and topicality of the contents."}
            </p>

            <h3 className="mt-5 mb-1 font-bold">
              {locale === "de"
                ? "Haftung für Links"
                : "Liability for links"}
            </h3>
            <p>
              {locale === "de"
                ? "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte kein Einfluss genommen werden kann. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich."
                : "This website contains links to external third-party websites over whose content we have no influence. The respective provider is always responsible for the content of the linked pages."}
            </p>
          </section>
          </div>
        </div>
      </div>
    </Shell>
  );
}
