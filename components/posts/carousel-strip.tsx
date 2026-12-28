"use client";

import { useEffect, useRef, useState } from "react";

type CarouselStripProps = {
  labels: { title: string; previous: string; next: string };
  children: React.ReactNode;
};

const button =
  "cursor-pointer rounded-full bg-card px-5 py-2.5 text-[17px] font-semibold hover:bg-peach aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-card";

/** Der Streifen selbst scrollt von allein, hier kommen nur die beiden Knöpfe dazu. */
export function CarouselStrip({ labels, children }: CarouselStripProps) {
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function update() {
    const { scrollLeft, scrollWidth, clientWidth } = strip.current!;
    const start = scrollLeft < 2;
    const end = scrollLeft > scrollWidth - clientWidth - 2;
    setEdge((old) => (old.start === start && old.end === end ? old : { start, end }));
  }

  useEffect(() => {
    const observer = new ResizeObserver(update);
    observer.observe(strip.current!);
    return () => observer.disconnect();
  }, []);

  /** Zum nächsten Foto, das links noch nicht bündig steht */
  function step(direction: 1 | -1) {
    const list = strip.current!;
    const items = [...list.children] as HTMLElement[];
    const positions = items.map((item) => item.offsetLeft - items[0].offsetLeft);
    const left =
      direction === 1
        ? positions.find((x) => x > list.scrollLeft + 2)
        : positions.findLast((x) => x < list.scrollLeft - 2);
    if (left === undefined) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left, behavior: calm ? "instant" : "smooth" });
  }

  return (
    <section aria-label={labels.title} className="@container my-10 first:mt-0">
      <ul ref={strip} onScroll={update} className="carousel">
        {children}
      </ul>
      {/* Passen alle Fotos nebeneinander, braucht es keine Knöpfe. */}
      {!(edge.start && edge.end) && (
        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            aria-disabled={edge.start}
            onClick={() => step(-1)}
            className={button}
          >
            {labels.previous}
          </button>
          <button
            type="button"
            aria-disabled={edge.end}
            onClick={() => step(1)}
            className={button}
          >
            {labels.next}
          </button>
        </div>
      )}
    </section>
  );
}
