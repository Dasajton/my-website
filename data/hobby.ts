import type { Locale } from "@/i18n/routing";

/**
 * Kunst und Calisthenics & Yoga sind fertig gebaut, aber noch verborgen.
 * Zum Freischalten Bilder nach public/images/hobby/ legen, unten eintragen und
 * published auf true setzen. Mit `npm run dev` sind beide Seiten schon jetzt zu sehen.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

export type Artwork = Photo & {
  title: Record<Locale, string>;
  /** Material und Monat, zum Beispiel "Acryl, März 2027" */
  details: Record<Locale, string>;
};

export const art: { published: boolean; works: Artwork[] } = {
  published: false,
  works: [],
};

export const training: {
  published: boolean;
  firstTry: Photo | null;
  today: Photo | null;
} = {
  published: false,
  firstTry: null,
  today: null,
};

const showDrafts = process.env.NODE_ENV === "development";

export const artVisible = art.published || showDrafts;
export const trainingVisible = training.published || showDrafts;
