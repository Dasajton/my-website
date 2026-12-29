import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Hills, Sun } from "@/components/scene/landscape";
import { PainterScene, TrainingScene, TravelScene } from "@/components/scene/scenes";
import { Shell } from "@/components/site/shell";
import { areaPaths, areas, hasArt, hasTraining } from "@/data/hobby";
import { localePath } from "@/i18n/paths";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getPostSlugs } from "@/lib/posts";

type Props = { params: LocaleParams };

const path = "/hobby";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby" });
  return pageMetadata({
    locale,
    path,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

type AreaCardProps = {
  href: string;
  scene: React.ReactNode;
  title: string;
  text: string;
};

function AreaCard({ href, scene, title, text }: AreaCardProps) {
  return (
    <Link
      href={href}
      className="reveal lift zoom block min-w-0 overflow-hidden rounded-card bg-card md:max-lg:last:col-span-2"
    >
      {scene}
      <div className="px-[clamp(24px,3vw,36px)] pt-7 pb-9">
        <h2 className="mb-2 text-4xl leading-[1.1] lg:text-[30px] font-bold tracking-[-0.03em]">
          {title}
        </h2>
        <p className="max-w-[30em]">{text}</p>
      </div>
    </Link>
  );
}

export default async function HobbyPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby" });

  const scenes = {
    art: <PainterScene label={t("art.figureAlt")} />,
    training: <TrainingScene label={t("training.sceneAlt")} />,
    travel: <TravelScene label={t("travel.figureAlt")} />,
  };
  const filled = {
    art: hasArt || getPostSlugs("art").length > 0,
    training: hasTraining || getPostSlugs("training").length > 0,
    travel: getPostSlugs("travel").length > 0,
  };

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <section className="relative pb-[clamp(190px,27vw,350px)]">
        <div className="absolute inset-0 overflow-hidden">
          <Sun
            time="evening"
            className="sunset-top [--sun-to:34%] top-9 left-1/2 w-[clamp(300px,42vw,540px)] -translate-x-1/2"
          />
        </div>
        <Hills time="evening" className="h-[clamp(150px,22vw,290px)]" />
        <div className="intro wrap relative flex flex-col items-center gap-5 pt-[76px] text-center">
          <h1 className="heading-1 text-[clamp(52px,9.4vw,122px)]">{t("title")}</h1>
          <p className="max-w-[20em] text-[22px] leading-[1.45] font-medium text-balance">
            {t("text")}
          </p>
        </div>
      </section>

      <div className="bg-cream">
        <section
          aria-label={t("sectionsLabel")}
          className="wrap grid gap-6 pt-4 pb-[112px] md:grid-cols-2 lg:grid-cols-3"
        >
          {areas.map((area) => (
            <AreaCard
              key={area}
              href={localePath(locale, `/hobby/${areaPaths[area]}`)}
              scene={scenes[area]}
              title={t(`${area}.title`)}
              text={t(filled[area] ? `${area}.text` : `${area}.soon`)}
            />
          ))}
        </section>
      </div>
    </Shell>
  );
}
