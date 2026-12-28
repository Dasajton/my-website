/**
 * Macht Fotos fertig für einen Beitrag unter "Hobby":
 *   npm run fotos -- <Ordner mit Fotos> <Bereich>/<Ordnername des Beitrags>
 * Bereiche: kunst, calisthenics-yoga, reisen
 * Verkleinert sie, wandelt sie in WebP um und entfernt alle Metadaten, vor allem den
 * GPS-Standort. Die Originale bleiben unverändert.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [source, post] = process.argv.slice(2);
if (!source || !/^(kunst|calisthenics-yoga|reisen)\/[a-z0-9-]+$/.test(post ?? "")) {
  console.error("So geht es: npm run fotos -- <Ordner mit Fotos> <bereich>/<ordnername>");
  console.error("Bereiche: kunst, calisthenics-yoga, reisen");
  process.exit(1);
}

const target = path.join("public", "images", "hobby", post);
fs.mkdirSync(target, { recursive: true });

const all = fs.readdirSync(source).filter((file) => !file.startsWith("."));
const files = all.filter((file) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(file));
const skipped = all.filter((file) => !files.includes(file));
const lines = [];
for (const file of files.sort()) {
  const name = `${path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`;
  await sharp(path.join(source, file))
    .rotate()
    .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(target, name));
  lines.push(`![Was ist zu sehen?](${name} "Bildtext, kann auch weg")`);
}

console.log(`${lines.length} Fotos liegen jetzt in ${target}.\n\nFür den Beitrag:\n\n${lines.join("\n")}`);

if (skipped.length > 0) {
  console.log(`\nÜbersprungen: ${skipped.join(", ")}\nHEIC-Fotos vom iPhone bitte vorher als JPG exportieren.`);
}
