import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { images } from "@/data/images";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type ProjectImageProps = {
  locale: Locale;
  name: keyof typeof images;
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

  return (
    <Image
      {...images[name]}
      alt={t(name)}
      sizes={sizes}
      preload={preload}
      className={cn("block w-full object-cover object-top", className)}
    />
  );
}
