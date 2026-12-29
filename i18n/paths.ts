/**
 * Adressen, die sich je Sprache unterscheiden. Links steht der Ordner unter app/[locale],
 * alles darunter zieht mit. Was hier fehlt, heißt in beiden Sprachen gleich.
 * Daraus entstehen Links, Sprachwechsel, Sitemap und Weiterleitungen.
 */
export const localizedPaths = {
  "/projects": { de: "/projekte", en: "/projects" },
  "/hobby/kunst": { de: "/hobby/kunst", en: "/hobby/art" },
  "/hobby/reisen": { de: "/hobby/reisen", en: "/hobby/travel" },
  "/ueber-mich": { de: "/ueber-mich", en: "/about" },
  "/kontakt": { de: "/kontakt", en: "/contact" },
  "/impressum": { de: "/impressum", en: "/legal-notice" },
  "/privacy": { de: "/datenschutz", en: "/privacy" },
} as const;

const entries = Object.entries(localizedPaths);

/** Adresse einer Seite in einer Sprache, zum Beispiel ("de", "/projects") → "/de/projekte". */
export function localePath(locale: "de" | "en", path: string) {
  const entry = entries.find(([key]) => path === key || path.startsWith(`${key}/`));
  return `/${locale}${entry ? entry[1][locale] + path.slice(entry[0].length) : path}`;
}

/** Für next-intl: jede Adresse einmal selbst und einmal mit allem darunter */
export const pathnames = Object.fromEntries(
  entries.flatMap(([key, { de, en }]) => [
    [key, { de, en }],
    [`${key}/[...rest]`, { de: `${de}/[...rest]`, en: `${en}/[...rest]` }],
  ])
) as Record<`/${string}`, { de: `/${string}`; en: `/${string}` }>;

/** Adressen der jeweils anderen Sprache und die alten von vor Januar 2027 */
export const pathRedirects = entries.flatMap(([, names]) =>
  (["de", "en"] as const).flatMap((locale) => {
    const wrong = names[locale === "de" ? "en" : "de"];
    return wrong === names[locale]
      ? []
      : [
          {
            source: `/${locale}${wrong}/:rest*`,
            destination: `/${locale}${names[locale]}/:rest*`,
            permanent: true,
          },
        ];
  })
);
