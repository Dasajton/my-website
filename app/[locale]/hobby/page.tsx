import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Hills, Sun } from "@/components/scene/landscape";
import { PainterScene, TrainingScene } from "@/components/scene/scenes";
import { Shell } from "@/components/site/shell";
import { artVisible, trainingVisible } from "@/data/hobby";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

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
  /** Ohne Adresse ist die Unterseite noch verborgen, die Karte bleibt reiner Text. */
  href?: string;
  scene: React.ReactNode;
  title: string;
  text: string;
};

function AreaCard({ href, scene, title, text }: AreaCardProps) {
  const content = (
    <>
      {scene}
      <div className="px-[clamp(24px,3vw,36px)] pt-7 pb-9">
        <h2 className="mb-2 text-4xl leading-[1.1] font-bold tracking-[-0.03em]">
          {title}
        </h2>
        <p className="max-w-[30em]">{text}</p>
      </div>
    </>
  );
  const className = "block min-w-0 overflow-hidden rounded-card bg-white";

  return href ? (
    <Link href={href} className={`lift ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}

export default async function HobbyPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby" });

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <section className="relative pb-[clamp(190px,27vw,350px)]">
        <Sun
          time="evening"
          className="top-9 left-1/2 w-[clamp(300px,42vw,540px)] -translate-x-1/2"
        />
        <Hills time="evening" className="h-[clamp(150px,22vw,290px)]" />
        <div className="wrap relative flex flex-col items-center gap-5 pt-[76px] text-center">
          <h1 className="heading-1 text-[clamp(52px,9.4vw,122px)]">{t("title")}</h1>
          <p className="max-w-[20em] text-[22px] leading-[1.45] font-medium text-balance">
            {t("text")}
          </p>
        </div>
      </section>

      <div className="bg-cream">
        <section
          aria-label={t("sectionsLabel")}
          className="wrap relative -top-10 grid items-start gap-6 pb-[72px] md:grid-cols-2"
        >
          <AreaCard
            href={artVisible ? `/${locale}/hobby/kunst` : undefined}
            scene={<PainterScene label={t("art.figureAlt")} />}
            title={t("art.title")}
            text={artVisible ? t("art.text") : t("art.soon")}
          />
          <AreaCard
            href={trainingVisible ? `/${locale}/hobby/calisthenics-yoga` : undefined}
            scene={<TrainingScene label={t("training.sceneAlt")} />}
            title={t("training.title")}
            text={trainingVisible ? t("training.text") : t("training.soon")}
          />
        </section>
      </div>
    </Shell>
  );
}
