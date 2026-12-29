# davidsajitz.de

Persönliche Website mit Next.js, Tailwind CSS und next-intl (Deutsch und Englisch).
Die Arbeit liegt unter dem Tageshimmel, das Hobby mit Kunst, Calisthenics & Yoga und
Reisen unter dem Sonnenuntergang.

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
| Adressen je Sprache (`/de/projekte`, `/en/projects`) | `i18n/paths.ts`, Links im Code immer mit `localePath` |
| Blogartikel | `content/blog/` und `public/images/blog/`, siehe unten |
| Beiträge unter Hobby | `content/hobby/` und `public/images/hobby/`, siehe unten |
| Mitlaufendes Menü | `components/site/floating-header.tsx`, Aussehen in `app/globals.css`, Block "Mitlaufendes Menü" |
| Scrollleiste | `app/globals.css`, Block "Scrollleiste" |
| Bewegung (Sonne, Mond, Hügel) | `app/globals.css`, Block "Bewegung", gestartet von `components/scene/play-on-view.tsx` |
| Einblenden | Klasse `intro` am Kopf einer Seite, Klasse `reveal` an allem, was beim Scrollen kommt (`components/site/reveal.tsx`) |
| Farben und Schriftgrößen | `app/globals.css`, Nachtfarben im Block `[data-theme="night"]` |

Die E-Mail-Adresse steht zusätzlich im Impressum und in der Datenschutzerklärung.

## Blogartikel schreiben

Jeder Artikel hat einen eigenen Ordner unter `content/blog/` mit `de.mdx` und `en.mdx`.
Als Vorlage dient `content/blog/ap2-trainer/`. Screenshots einer App liegen paarweise
unter `public/images/blog/<Ordnername>/` als `<name>-desktop.webp` und
`<name>-handy.webp`. Hat die App einen dunklen Modus, kommen `<name>-desktop-nacht.webp`
und `<name>-handy-nacht.webp` dazu, sie erscheinen in der Nachtansicht. Im Text zeigt diese Zeile beide zusammen, ein Klick vergrößert sie:

```mdx
<Screens name="heute" alt="Was ist zu sehen?" caption="Bildunterschrift" />
```

Bitte nur Beispieldaten zeigen, keine Zugänge und keine echten persönlichen Daten.

## Hobby füllen

Alle drei Bereiche sind online. Solange einer leer ist, weist er darauf hin, dass bald
die ersten Inhalte kommen. Es gibt zwei Wege, die sich mischen lassen:

- **Einzelne Bilder** für Kunst und Calisthenics & Yoga: Datei nach
  `public/images/hobby/` legen und in `data/hobby.ts` eintragen. Sie erscheinen in der
  Galerie oder unter "Früher und heute".
- **Beiträge** mit Text und Fotos, in allen drei Bereichen gleich:

## Beitrag anlegen

Jeder Beitrag hat einen eigenen Ordner in seinem Bereich: `kunst`, `calisthenics-yoga`
oder `reisen`. Der Ordnername steht später in der Adresse, also nur Kleinbuchstaben,
Zahlen und Bindestriche.

1. Fotos fertig machen:

   ```bash
   npm run fotos -- ~/Bilder/harz reisen/harz-2027
   ```

   Das verkleinert die Fotos, legt sie nach `public/images/hobby/reisen/harz-2027/` und
   entfernt den gespeicherten Standort. Danach stehen im Terminal fertige Zeilen für
   den Beitrag. Bitte nie Originale direkt in den Ordner kopieren: Das Repository ist
   öffentlich, und in Handyfotos steckt oft die genaue Position.

2. `content/hobby/reisen/harz-2027/de.mdx` anlegen, für Englisch zusätzlich `en.mdx`.
   Fehlt eine Sprache, erscheint der Beitrag in der anderen. `place` ist freiwillig.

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

Fotos direkt untereinander werden zu einer Galerie, bei Reisen zu einem Karussell zum
Durchwischen. Ein Klick zeigt das Foto im Vollbild. In den eckigen Klammern steht, was
zu sehen ist (für Vorleseprogramme), in Anführungszeichen eine Bildunterschrift, wenn du
eine möchtest. Vom Datum erscheinen nur Monat und Jahr, sortiert wird nach dem ganzen
Datum. Solange es keinen Beitrag gibt, zeigt die Seite einen Hinweis, dass bald etwas kommt.

## Veröffentlichen

Jeder Push auf `main` baut das Docker-Image und stellt es sofort online.
Änderungen deshalb zuerst auf einem Branch prüfen.
