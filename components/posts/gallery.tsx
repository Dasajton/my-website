import Image, { getImageProps } from "next/image";
import type { Area } from "@/data/hobby";
import { getPhoto } from "@/lib/posts";

export type GalleryPhoto = { file: string; alt: string; caption?: string };

type Cell = { share: number; gaps: number };

/**
 * Verteilt Fotos so auf Zeilen, dass die Seitenverhältnisse jeder Zeile zusammen
 * möglichst nah an `target` liegen. So werden alle Zeilen ähnlich hoch.
 */
function layoutRows(ratios: number[], target: number, minimum: number): Cell[] {
  const best = [{ cost: 0, start: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    let sum = 0;
    best[end] = { cost: Infinity, start: 0 };
    for (let start = end - 1; start >= 0; start--) {
      sum += ratios[start];
      const cost = best[start].cost + (sum - target) ** 2;
      if (cost < best[end].cost) best[end] = { cost, start };
    }
  }

  const cells: Cell[] = [];
  for (let end = ratios.length; end > 0; end = best[end].start) {
    const row = ratios.slice(best[end].start, end);
    // Ein einzelnes Hochformat füllt nicht die ganze Breite, sonst würde es riesig.
    const total = Math.max(row.reduce((a, b) => a + b), minimum);
    cells.unshift(...row.map((ratio) => ({ share: ratio / total, gaps: row.length - 1 })));
  }
  return cells;
}

type GalleryProps = { area: Area; slug: string; photos: GalleryPhoto[] };

export async function Gallery({ area, slug, photos }: GalleryProps) {
  const items = await Promise.all(
    photos.map(async (photo) => ({ ...photo, image: await getPhoto(area, slug, photo.file) }))
  );
  const ratios = items.map(({ image }) => image.width / image.height);
  const wide = layoutRows(ratios, 2.9, 1.5);
  const narrow = layoutRows(ratios, 1.5, 0);

  return (
    <ul className="gallery my-10 list-none first:mt-0">
      {items.map(({ image, alt, caption }, i) => {
        const large = getImageProps({ ...image, alt, sizes: "100vw" }).props;
        const style = {
          "--wide": wide[i].share,
          "--wide-gaps": wide[i].gaps,
          "--narrow": narrow[i].share,
          "--narrow-gaps": narrow[i].gaps,
        } as React.CSSProperties;

        return (
          <li key={image.src} style={style}>
            <figure>
              {/* Öffnet die Großansicht (lightbox.tsx), ohne JavaScript das Bild selbst. */}
              <a
                href={large.src}
                data-photo={large.srcSet}
                className="block overflow-hidden rounded-[14px] bg-mist md:rounded-card"
              >
                <Image
                  {...image}
                  alt={alt}
                  sizes={`(min-width: 1240px) ${Math.round(wide[i].share * 1176)}px, (min-width: 768px) ${Math.round(wide[i].share * 95)}vw, ${Math.round(narrow[i].share * 92)}vw`}
                  className="h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:hover:scale-[1.02]"
                />
              </a>
              {caption && (
                <figcaption className="mt-2 text-base leading-snug">{caption}</figcaption>
              )}
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
