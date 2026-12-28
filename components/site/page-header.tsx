import { Hills, Sun } from "@/components/scene/landscape";

type PageHeaderProps = {
  children: React.ReactNode;
};

/** Niedriger Himmel für Seiten, auf denen der Text zählt: Blog, Impressum und Datenschutz. */
export function PageHeader({ children }: PageHeaderProps) {
  return (
    <section className="relative pb-[clamp(110px,13vw,170px)]">
      <Sun time="day" className="top-1 right-[8%] w-[clamp(110px,14vw,180px)]" />
      <Hills time="day" className="h-[clamp(90px,12vw,150px)]" />
      <div className="intro wrap relative flex flex-col items-start gap-4 pt-10">
        {children}
      </div>
    </section>
  );
}
