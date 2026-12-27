import { cn } from "@/lib/utils";

/** Nur in der Entwicklung zu sehen, solange Bilder fehlen. */
export function Placeholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full break-inside-avoid items-center justify-center rounded-card bg-peach-soft",
        className
      )}
    >
      {label}
    </div>
  );
}
