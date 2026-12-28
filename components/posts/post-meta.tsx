import type { Locale } from "@/i18n/routing";
import { formatMonth, type Post } from "@/lib/posts";

/** Ort, falls es einen gibt, und Monat */
export function PostMeta({ post, locale }: { post: Post; locale: Locale }) {
  return (
    <>
      {post.place && `${post.place}, `}
      <time dateTime={post.date}>{formatMonth(post.date, locale)}</time>
    </>
  );
}
