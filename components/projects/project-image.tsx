import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { images } from "@/data/images";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type Images = typeof images;

type ProjectImageProps = {
  locale: Locale;
  name: keyof Images;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export async function ProjectImage({
  locale,
  name,
  sizes,
  className,
  preload,
}: ProjectImageProps) {
  const t = await getTranslations({ locale, namespace: "images" });
  const { night, ...image }: { night?: string } & Omit<Images[keyof Images], "night"> =
    images[name];
  const classes = cn("block w-full object-cover object-top", className);

  return (
    <>
      <Image
        {...image}
        alt={t(name)}
        sizes={sizes}
        preload={preload}
        className={cn(classes, night && "night:hidden")}
      />
      {night && (
        <Image
          {...image}
          src={night}
          alt={t(name)}
          sizes={sizes}
          className={cn(classes, "hidden night:block")}
        />
      )}
    </>
  );
}
