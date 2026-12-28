import type { Locale } from "@/i18n/routing";

/** Bereiche unter "Hobby" in der Reihenfolge der Karten, mit ihrem Teil der Adresse */
export const areaPaths = {
  art: "kunst",
  training: "calisthenics-yoga",
  travel: "reisen",
} as const;

export type Area = keyof typeof areaPaths;

export const areas = Object.keys(areaPaths) as Area[];

/**
 * Bilder für Kunst und Calisthenics & Yoga.
 * Dateien nach public/images/hobby/ legen und hier eintragen. Längere Beiträge mit
 * Text und Fotos liegen unter content/hobby/ (siehe lib/posts.ts). Solange es in einem
 * Bereich beides nicht gibt, zeigt seine Seite den Hinweis, dass bald etwas kommt.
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

export const artworks: Artwork[] = [];

/** Handstandfotos, ältestes zuerst: erster Versuch, aktueller Stand */
export const trainingPhotos: Photo[] = [];

export const hasArt = artworks.length > 0;
export const hasTraining = trainingPhotos.length > 0;
