import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Script from "next/script";
import { getTranslations } from "next-intl/server";
import { themeScript } from "@/components/site/theme-toggle";
import { siteUrl } from "@/data/site";
import { routing } from "@/i18n/routing";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import "../globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

type Props = {
  children: React.ReactNode;
  params: LocaleParams;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: LocaleParams;
}): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: "%s | David Sajitz" },
    description: t("description"),
    authors: [{ name: "David Sajitz" }],
    openGraph: {
      type: "website",
      siteName: "David Sajitz",
      locale: locale === "de" ? "de_DE" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const locale = await getPageLocale(params);

  return (
    <html lang={locale} className={figtree.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            async
            defer
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            src="https://analytics.davidsajitz.de/script.js"
          />
        )}
        {children}
      </body>
    </html>
  );
}
