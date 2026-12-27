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
| Projektbilder | `public/images/projects/` und `data/images.ts` |
| Blogartikel | `content/blog/de/` und `content/blog/en/`, gleicher Dateiname |
| Farben und Schriftgrößen | `app/globals.css` |

Die E-Mail-Adresse steht zusätzlich im Impressum und in der Datenschutzerklärung.

## Kunst und Calisthenics & Yoga freischalten

Beide Unterseiten sind fertig, aber online noch verborgen. Lokal sind sie mit
Platzhaltern zu sehen: `/de/hobby/kunst` und `/de/hobby/calisthenics-yoga`.

1. Bilder nach `public/images/hobby/` legen.
2. In `data/hobby.ts` eintragen.
3. Dort `published` auf `true` setzen.

## Veröffentlichen

Jeder Push auf `main` baut das Docker-Image und stellt es sofort online.
Änderungen deshalb zuerst auf einem Branch prüfen.
