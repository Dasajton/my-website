import type { Locale } from "@/i18n/routing";

/**
 * Inhalte für Kunst und Calisthenics & Yoga.
 * Bilder nach public/images/hobby/ legen und hier eintragen. Solange ein Bereich
 * leer ist, zeigt seine Seite den Hinweis, dass bald die ersten Inhalte kommen.
 * Mit dem ersten Eintrag erscheint automatisch die richtige Seite.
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
