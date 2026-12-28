import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { EmptyArea } from "@/components/hobby/empty-area";
import { HobbyHero } from "@/components/hobby/hobby-hero";
import { PostList } from "@/components/posts/post-list";
import { Figure } from "@/components/scene/figures";
import { Shell } from "@/components/site/shell";
import { getPageLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

type Props = { params: LocaleParams };

const path = "/hobby/reisen";
const titleClassName = "text-[clamp(64px,11vw,142px)]";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby.travel" });
  return pageMetadata({
    locale,
    path,
    title: t("title"),
    description: t("metaDescription"),
  });
}

export default async function TravelPage({ params }: Props) {
  const locale = await getPageLocale(params);
  const t = await getTranslations({ locale, namespace: "hobby" });
  const posts = getPosts(locale, "travel");

  const figure = (
    <Figure
      pose="hiker"
      label={t("travel.figureAlt")}
      className="h-[clamp(280px,33vw,420px)] w-auto"
    />
  );

  if (posts.length === 0) {
    return (
      <EmptyArea
        locale={locale}
        path={path}
        area="travel"
        titleClassName={titleClassName}
      >
        {figure}
      </EmptyArea>
    );
  }

  return (
    <Shell
      locale={locale}
      path={path}
      sky="evening"
      active="hobby"
      footerClassName="bg-cream"
    >
      <HobbyHero
        locale={locale}
        active="travel"
        titleClassName={titleClassName}
        text={t("travel.text")}
      >
        {figure}
      </HobbyHero>
      <div className="bg-cream">
        <PostList posts={posts} locale={locale} title={t("posts.title")} />
      </div>
    </Shell>
  );
}
