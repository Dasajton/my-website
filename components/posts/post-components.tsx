import { Children, isValidElement } from "react";
import type { MDXComponents } from "mdx/types";
import { mdxComponents } from "@/components/site/mdx-components";
import type { Area } from "@/data/hobby";
import { Carousel } from "./carousel";
import { Gallery, type GalleryPhoto } from "./gallery";

type ImageProps = { src?: string; alt?: string; title?: string };

/** Besteht ein Absatz nur aus Bildern, kommen hier die Fotos zurück. */
function photosIn(children: React.ReactNode): GalleryPhoto[] | null {
  const parts = Children.toArray(children).filter(
    (child) => typeof child !== "string" || child.trim() !== ""
  );
  const photos = parts.flatMap((child) => {
    if (!isValidElement<ImageProps>(child) || !child.props.src) return [];
    const { src, alt = "", title } = child.props;
    return [{ file: src, alt, caption: title }];
  });
  return photos.length > 0 && photos.length === parts.length ? photos : null;
}

/**
 * Die üblichen Textbausteine, nur werden aufeinanderfolgende Bilder zur Galerie, bei
 * Reisen zum Karussell. Ein einzelnes Bild steht auch dort für sich.
 */
export function postComponents(area: Area, slug: string): MDXComponents {
  return {
    ...mdxComponents,
    p: ({ children }) => {
      const photos = photosIn(children);
      if (!photos) return <p className="mb-5">{children}</p>;
      const Photos = area === "travel" && photos.length > 1 ? Carousel : Gallery;
      return <Photos area={area} slug={slug} photos={photos} />;
    },
  };
}
