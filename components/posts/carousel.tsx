import Image, { getImageProps } from "next/image";
import { getTranslations } from "next-intl/server";
import type { Area } from "@/data/hobby";
import { getPhoto } from "@/lib/posts";
import { CarouselStrip } from "./carousel-strip";
import type { GalleryPhoto } from "./gallery";

type CarouselProps = { area: Area; slug: string; photos: GalleryPhoto[] };

/**
 * Fotostreifen zum Durchwischen für Reisebeiträge. Alle Fotos sind gleich hoch, das
 * nächste schaut am Rand schon hervor. Ein Klick öffnet die Großansicht (lightbox.tsx),
 * ohne JavaScript das Bild selbst. Die Maße stehen in app/globals.css, Block "Karussell".
 */
export async function Carousel({ area, slug, photos }: CarouselProps) {
  const t = await getTranslations("hobby.posts");
  const items = await Promise.all(
    photos.map(async (photo) => ({ ...photo, image: await getPhoto(area, slug, photo.file) }))
  );

  return (
    <CarouselStrip
      labels={{
        title: t("carousel"),
        previous: t("lightbox.previous"),
        next: t("lightbox.next"),
      }}
    >
      {items.map(({ image, alt, caption }) => {
        const large = getImageProps({ ...image, alt, sizes: "100vw" }).props;
        const ratio = image.width / image.height;

        return (
          <li key={image.src} style={{ "--ratio": ratio } as React.CSSProperties}>
            <figure>
              <a
                href={large.src}
                data-photo={large.srcSet}
                className="block cursor-zoom-in overflow-hidden rounded-[14px] bg-mist md:rounded-card"
              >
                <Image
                  {...image}
                  alt={alt}
                  draggable={false}
                  sizes={`(min-width: 1300px) ${Math.round(ratio * 520)}px, (min-width: 768px) ${Math.round(ratio * 40)}vw, 86vw`}
                  className="size-full object-cover"
                />
              </a>
              {caption && (
                <figcaption className="mt-2 text-base leading-snug">{caption}</figcaption>
              )}
            </figure>
          </li>
        );
      })}
    </CarouselStrip>
  );
}
