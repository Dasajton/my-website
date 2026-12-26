import type { Metadata } from "next";
import { Geist_Mono, National_Park } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { getLocale } from "next-intl/server";
import { MotionProvider } from "@/components/shared/motion-provider";
import Script from "next/script";
import "./globals.css";

const nationalPark = National_Park({
  variable: "--font-national-park",
  subsets: ["latin"],
  // Next has no metrics for this font, so name the fallback ourselves.
  adjustFontFallback: false,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davidsajitz.de"),
  title: {
    default: "David Sajitz, Fullstack-Entwickler",
    template: "%s | David Sajitz",
  },
  description:
    "Web-Apps, gebaut und betrieben von David Sajitz: von der Datenbank bis zum eigenen Server.",
  openGraph: {
    type: "website",
    siteName: "David Sajitz",
    locale: "de_DE",
  },
  twitter: {
    card: "summary",
  },
  authors: [{ name: "David Sajitz" }],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    // The font variables must sit on <html>: Tailwind sets the font there, and a
    // variable defined further down on <body> would not exist yet.
    <html
      lang={locale}
      className={`${nationalPark.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            async
            defer
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            src="https://analytics.davidsajitz.de/script.js"
          />
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
