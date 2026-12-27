# davidsajitz.de

Persönliche Website mit Next.js, Tailwind CSS und next-intl (Deutsch und Englisch).
Arbeit und Reisen liegen unter dem Tageshimmel, das Hobby unter dem Sonnenuntergang.

## Lokal starten

```bash
npm install
npm run dev -- -H 127.0.0.1
```

`-H 127.0.0.1` ist wichtig, wenn das Projekt auf einem Server mit öffentlicher
Adresse liegt. Ohne die Angabe ist der Zwischenstand im Internet erreichbar.

## Inhalte ändern

| Was | Wo |
| --- | --- |
| Alle Texte | `messages/de.json` und `messages/en.json` |
| E-Mail-Adresse und Profile | `data/site.ts` |
| Porträt bei "Über mich" | Bild nach `public/images/`, dann `portrait` in `data/site.ts` |
| Projektbilder | `public/images/projects/` und `data/images.ts`, die dunkle Variante für nachts als `night` |
| Blogartikel | `content/blog/de/` und `content/blog/en/`, gleicher Dateiname |
| Reisebeiträge | `content/travel/` und `public/images/travel/`, siehe unten |
| Mitlaufendes Menü | `components/site/floating-header.tsx`, Aussehen in `app/globals.css`, Block "Mitlaufendes Menü" |
| Scrollleiste | `app/globals.css`, Block "Scrollleiste" |
| Bewegung (Sonne, Mond, Hügel) | `app/globals.css`, Block "Bewegung", gestartet von `components/scene/play-on-view.tsx` |
| Farben und Schriftgrößen | `app/globals.css`, Nachtfarben im Block `[data-theme="night"]` |

Die E-Mail-Adresse steht zusätzlich im Impressum und in der Datenschutzerklärung.

## Kunst und Calisthenics & Yoga füllen

Beide Seiten sind online. Solange sie leer sind, weisen sie darauf hin, dass bald
die ersten Inhalte kommen.

1. Bilder nach `public/images/hobby/` legen.
2. In `data/hobby.ts` eintragen.

Mit dem ersten Eintrag erscheint automatisch die Galerie oder die Trainingsseite.

## Reisebeitrag anlegen

Jede Reise hat einen eigenen Ordner. Der Ordnername steht später in der Adresse,
also nur Kleinbuchstaben, Zahlen und Bindestriche.

1. Fotos fertig machen:

   ```bash
   npm run reisefotos -- ~/Bilder/harz harz-2027
   ```

   Das verkleinert die Fotos, legt sie nach `public/images/travel/harz-2027/` und
   entfernt den gespeicherten Standort. Danach stehen im Terminal fertige Zeilen für
   den Beitrag. Bitte nie Originale direkt in den Ordner kopieren: Das Repository ist
   öffentlich, und in Handyfotos steckt oft die genaue Position.

2. `content/travel/harz-2027/de.mdx` anlegen, für Englisch zusätzlich `en.mdx`. Fehlt
   eine Sprache, erscheint der Beitrag in der anderen.

   ```mdx
   ---
   title: "Ein Wochenende im Harz"
   description: "Zwei Tage wandern rund um den Brocken."
   place: "Harz"
   date: "2027-05-15"
   cover: "gipfel.webp"
   coverAlt: "Blick vom Gipfel über den Wald"
   ---

   Hier kommt der Text hin.

   ![Weg durch den Wald](wald.webp "Morgens war noch Nebel")
   ![Aussicht vom Felsen](felsen.webp)
   ![Pause auf der Hütte](huette.webp)
   ```

Fotos direkt untereinander werden zu einer Galerie. In den eckigen Klammern steht, was
zu sehen ist (für Vorleseprogramme), in Anführungszeichen eine Bildunterschrift, wenn du
eine möchtest. Vom Datum erscheinen nur Monat und Jahr, sortiert wird nach dem ganzen
Datum. Solange es keinen Beitrag gibt, zeigt die Seite einen Hinweis, dass bald etwas kommt.

## Veröffentlichen

Jeder Push auf `main` baut das Docker-Image und stellt es sofort online.
Änderungen deshalb zuerst auf einem Branch prüfen.
