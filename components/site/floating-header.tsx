"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Stimmt die Adresse schon, lässt Next die Seite stehen, etwa beim zweiten Klick auf
 * "Kontakt". In einem Menü, das immer da ist, soll jeder Klick ans Ziel führen.
 * Das aufgeklappte Menü auf dem Handy schließt sich dabei.
 */
function followLink(event: React.MouseEvent) {
  const link = (event.target as Element).closest("a");
  link?.closest<HTMLElement>("[popover]")?.hidePopover?.();
  const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (newTab || link?.href !== location.href) return;
  event.preventDefault();
  const id = decodeURIComponent(location.hash.slice(1));
  (document.getElementById(id) ?? document.documentElement).scrollIntoView();
}

/**
 * Beim Scrollen löst sich das Menü vom Seitenanfang und läuft als schmale Leiste mit.
 * Hier wird nur erkannt, wann: data-floating, sobald die Seite nicht mehr ganz oben
 * steht, und data-contact, solange kein Anfragebutton (data-cta) zu sehen ist.
 * Aussehen und Bewegung stehen in app/globals.css, Block "Mitlaufendes Menü".
 */
export function FloatingHeader({ className, ...props }: React.ComponentProps<"header">) {
  const top = useRef<HTMLSpanElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!top.current || !header.current) return;
    const start = top.current;
    const { dataset } = header.current;
    const visible = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target);
          else visible.delete(target);
        }
        const atTop = visible.has(start);
        dataset.floating = String(!atTop);
        dataset.contact = String(!atTop && visible.size === 0);
      },
      // Was unter der Leiste liegt, zählt nicht als sichtbar.
      { rootMargin: "-76px 0px 0px" }
    );

    observer.observe(start);
    document.querySelectorAll("[data-cta]").forEach((cta) => observer.observe(cta));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={top} aria-hidden="true" className="absolute top-[76px] left-0 h-6 w-px" />
      <header
        ref={header}
        className={cn("site-header", className)}
        onClickCapture={followLink}
        {...props}
      />
    </>
  );
}
