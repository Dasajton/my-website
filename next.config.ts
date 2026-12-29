import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: "standalone",
  // Fotos kommen über das Dockerfile ins Image, sonst lägen sie doppelt drin.
  outputFileTracingExcludes: { "/*": ["./public/**/*"] },
  // Alte Adressen aus der Zeit vor dem Relaunch
  async redirects() {
    return [
      {
        source: "/:locale(de|en)/about",
        destination: "/:locale/ueber-mich",
        permanent: true,
      },
      {
        source: "/:locale(de|en)/contact",
        destination: "/:locale/kontakt",
        permanent: true,
      },
      {
        source: "/:locale(de|en)/projects/physique-tracker",
        destination: "/:locale/projects",
        permanent: true,
      },
      // Reisen liegen seit Dezember 2026 unter Hobby.
      {
        source: "/:locale(de|en)/travel/:slug*",
        destination: "/:locale/hobby/reisen/:slug*",
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
