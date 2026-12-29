import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { getPhoto, postPath, type Post } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { PostMeta } from "./post-meta";

type PostCardProps = {
  post: Post;
  locale: Locale;
  /** Über die ganze Breite: der neueste Beitrag und einer, der sonst allein stünde */
  wide: boolean;
};

async function PostCard({ post, locale, wide }: PostCardProps) {
  const cover = await getPhoto(post.area, post.slug, post.cover);

  return (
    <Link
      href={localePath(locale, postPath(post.area, post.slug))}
      lang={post.contentLocale}
      className={cn("reveal lift block min-w-0", wide && "md:col-span-2")}
    >
      <Image
        {...cover}
        alt={post.coverAlt}
        sizes={
          wide ? "(min-width: 1240px) 1176px, 95vw" : "(min-width: 1240px) 576px, (min-width: 768px) 47vw, 92vw"
        }
        className={cn(
          "w-full rounded-card bg-card object-cover",
          wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"
        )}
      />
      <h3
        className={cn(
          "mt-5 font-bold tracking-[-0.03em]",
          wide ? "text-[clamp(30px,4vw,50px)]" : "text-[clamp(28px,2.8vw,34px)]",
          "leading-[1.12]"
        )}
      >
        {post.title}
      </h3>
      <p className="mt-1.5">
        <PostMeta post={post} locale={locale} />
      </p>
    </Link>
  );
}

type PostListProps = { posts: Post[]; locale: Locale; title: string };

/** Beiträge eines Hobby-Bereichs. Ohne Beiträge erscheint nichts. */
export function PostList({ posts, locale, title }: PostListProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="beitraege" className="wrap pt-[72px] pb-[104px]">
      <h2 id="beitraege" className="reveal heading-2 mb-8">
        {title}
      </h2>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {posts.map((post, i) => (
          <PostCard
            key={post.slug}
            post={post}
            locale={locale}
            wide={i === 0 || (i === posts.length - 1 && i % 2 === 1)}
          />
        ))}
      </div>
    </section>
  );
}
