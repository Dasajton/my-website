"use client";

import { useEffect, useRef } from "react";

type PlayOnViewProps = React.ComponentProps<"div"> & {
  as?: "div" | "section" | "span";
  /** Verschiebt die Linie, ab der ein Element als sichtbar gilt. */
  margin?: string;
};

const thresholds = Array.from({ length: 11 }, (_, i) => i / 10);

/**
 * Startet eine Animation, sobald das Element gut zu sehen ist. Danach läuft sie in
 * ihrem eigenen Tempo, egal wie schnell jemand scrollt. Die Animationen selbst stehen
 * in app/globals.css und hängen an data-play="waiting" und data-play="running".
 */
export function PlayOnView({
  as = "div",
  margin = "0px 0px -18% 0px",
  ...props
}: PlayOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Beim Laden schon zu sehen, etwa nach einem Sprung zu #kontakt: fertiges Bild lassen.
    if (element.getBoundingClientRect().top < innerHeight) return;

    element.dataset.play = "waiting";
    const observer = new IntersectionObserver(
      (entries) => {
        const { intersectionRatio, intersectionRect, rootBounds } = entries[entries.length - 1];
        const half = (rootBounds?.height ?? innerHeight) / 2;
        if (intersectionRatio < 0.7 && intersectionRect.height < half) return;
        element.dataset.play = "running";
        observer.disconnect();
      },
      { rootMargin: margin, threshold: thresholds }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);

  const Tag = as as "div";
  return <Tag ref={ref} {...props} />;
}
