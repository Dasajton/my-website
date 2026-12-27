import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import Image from "next/image";
import Link from "next/link";

export const mdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-14 mb-4 text-[34px] leading-[1.12] font-bold tracking-[-0.03em] first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="heading-3 mt-10 mb-3">{children}</h3>,
  p: ({ children }) => <p className="mb-5">{children}</p>,
  a: ({ href, children }) => (
    <Link href={href ?? "#"} className="text-link">
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <ul className="mb-5 ml-6 list-disc space-y-1.5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-5 ml-6 list-decimal space-y-1.5">{children}</ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-5 rounded-card bg-mist px-7 py-5 [&>p]:mb-0">
      {children}
    </blockquote>
  ),
  code: (props: ComponentPropsWithoutRef<"code">) =>
    // rehype-pretty-code markiert fertig eingefärbte Blöcke mit data-theme
    "data-theme" in props ? (
      <code {...props} />
    ) : (
      <code className="rounded bg-mist px-1.5 py-0.5 text-[0.88em]">
        {props.children}
      </code>
    ),
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure className="mb-7" {...props} />
  ),
  img: ({ src, alt }) => (
    <Image
      src={src ?? ""}
      alt={alt ?? ""}
      width={800}
      height={450}
      className="mb-5 h-auto w-full rounded-card"
    />
  ),
};
