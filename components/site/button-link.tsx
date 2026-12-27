type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className="inline-block rounded-full bg-ink px-[30px] py-4 text-xl font-semibold whitespace-nowrap text-white transition-[background-color,transform] duration-200 hover:bg-ink-hover active:scale-[.98] motion-reduce:transition-none"
    >
      {children}
    </a>
  );
}
