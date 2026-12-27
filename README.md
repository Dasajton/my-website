# davidsajitz.de

Persönliche Website mit Next.js, Tailwind CSS und next-intl (Deutsch und Englisch).
Die Arbeit liegt unter dem Tageshimmel, das Hobby unter dem Sonnenuntergang.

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
| Mitlaufendes Menü | `components/site/floating-header.tsx`, Aussehen in `app/globals.css`, Block "Mitlaufendes Menü" |
| Bewegung (Sonne, Mond, Hügel) | `app/globals.css`, Block "Bewegung", gestartet von `components/scene/play-on-view.tsx` |
| Farben und Schriftgrößen | `app/globals.css`, Nachtfarben im Block `[data-theme="night"]` |

Die E-Mail-Adresse steht zusätzlich im Impressum und in der Datenschutzerklärung.

## Kunst und Calisthenics & Yoga füllen

Beide Seiten sind online. Solange sie leer sind, weisen sie darauf hin, dass bald
die ersten Inhalte kommen.

1. Bilder nach `public/images/hobby/` legen.
2. In `data/hobby.ts` eintragen.

Mit dem ersten Eintrag erscheint automatisch die Galerie oder die Trainingsseite.

## Veröffentlichen

Jeder Push auf `main` baut das Docker-Image und stellt es sofort online.
Änderungen deshalb zuerst auf einem Branch prüfen.
