import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { pathRedirects } from "./i18n/paths";

const nextConfig: NextConfig = {
  output: "standalone",
  // Fotos kommen über das Dockerfile ins Image, sonst lägen sie doppelt drin.
  outputFileTracingExcludes: { "/*": ["./public/**/*"] },
  // Alte Adressen und die der jeweils anderen Sprache
  async redirects() {
    return [
      {
        source: "/de/projects/physique-tracker",
        destination: "/de/projekte",
        permanent: true,
      },
      {
        source: "/en/projects/physique-tracker",
        destination: "/en/projects",
        permanent: true,
      },
      // Reisen liegen seit Dezember 2026 unter Hobby.
      {
        source: "/de/travel/:slug*",
        destination: "/de/hobby/reisen/:slug*",
        permanent: true,
      },
      {
        source: "/en/travel/:slug*",
        destination: "/en/hobby/travel/:slug*",
        permanent: true,
      },
      ...pathRedirects,
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
