import Link from "next/link";
import { externalProps } from "@/lib/external-link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      {...externalProps(href)}
      data-cta=""
      className="inline-block rounded-full bg-button px-[30px] py-4 text-xl font-semibold whitespace-nowrap text-on-button transition-[background-color,transform] duration-200 hover:bg-button-hover active:scale-[.98] motion-reduce:transition-none"
    >
      {children}
    </Link>
  );
}
