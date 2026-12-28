import Image, { getImageProps } from "next/image";
import { getArticleImage } from "@/lib/blog";
import { cn } from "@/lib/utils";

type ScreensProps = {
  slug: string;
  /**
   * Dateien: <name>-desktop.webp und <name>-handy.webp, für die Nachtansicht dieselben
   * mit -nacht am Ende. Fehlen sie, bleiben auch nachts die hellen Bilder stehen.
   */
  name: string;
  alt: string;
  caption?: string;
  /** Jedes Bild öffnet die Großansicht (lightbox.tsx). In Karten, die selbst Links sind, aus. */
  zoom?: boolean;
};

/** Dieselbe Ansicht einer App am Rechner und am Handy. Das Handy steht vor dem Rechner. */
export async function Screens({ slug, name, alt, caption, zoom = true }: ScreensProps) {
  const devices = [
    {
      file: `${name}-desktop`,
      alt: `${alt} (Desktop)`,
      sizes: "(min-width: 1000px) 820px, 86vw",
      className: "w-[90%] rounded-[10px] md:rounded-[18px]",
    },
    {
      file: `${name}-handy`,
      alt: `${alt} (Mobile)`,
      sizes: "(min-width: 1000px) 230px, 27vw",
      className:
        "absolute right-0 bottom-0 w-[25%] rounded-[12px] border-[3px] md:rounded-[26px] md:border-[6px]",
    },
  ];
  const views = (
    await Promise.all(
      devices.map(async ({ file, ...device }) => {
        const [day, night] = await Promise.all([
          getArticleImage(slug, `${file}.webp`),
          getArticleImage(slug, `${file}-nacht.webp`),
        ]);
        if (!day) throw new Error(`Screenshot fehlt: ${slug}/${file}.webp`);
        return [
          { ...device, image: day, mode: night ? "block night:hidden" : "block" },
          ...(night ? [{ ...device, image: night, mode: "hidden night:block" }] : []),
        ];
      })
    )
  ).flat();

  return (
    <figure className="my-10 max-w-[920px]">
      {/* Unten bleibt Platz, damit das Handy unter dem Rechner hervorschaut. */}
      <div className="relative pb-[8%]">
        {views.map((view) => {
          const large = getImageProps({ ...view.image, alt: view.alt, sizes: "100vw" }).props;
          const className = cn(
            "overflow-hidden border-2 border-frame bg-mist shadow-[0_18px_50px_var(--screen-shadow)]",
            view.className,
            view.mode
          );
          const image = (
            <Image {...view.image} alt={view.alt} sizes={view.sizes} className="h-auto w-full" />
          );
          return zoom ? (
            <a
              key={view.image.src}
              href={large.src}
              data-photo={large.srcSet}
              data-caption={caption}
              className={cn(className, "cursor-zoom-in")}
            >
              {image}
            </a>
          ) : (
            <span key={view.image.src} className={className}>
              {image}
            </span>
          );
        })}
      </div>
      {caption && <figcaption className="mt-4 text-base leading-snug">{caption}</figcaption>}
    </figure>
  );
}
