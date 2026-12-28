"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

type LargePhoto = { src: string; srcSet?: string; alt: string; caption?: string | null };

type LightboxProps = {
  labels: { title: string; close: string; previous: string; next: string };
  children: React.ReactNode;
};

const button =
  "cursor-pointer rounded-full bg-white/12 px-5 py-2.5 text-[17px] font-semibold hover:bg-white/22 aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-white/12";

/**
 * Großansicht für alle Fotos (a[data-photo]) in `children`. Auf dem Handy wischt man
 * durch den Streifen, sonst helfen Knöpfe und Pfeiltasten.
 */
export function Lightbox({ labels, children }: LightboxProps) {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [photos, setPhotos] = useState<LargePhoto[]>([]);
  const [index, setIndex] = useState(0);

  function show(i: number, behavior: ScrollBehavior) {
    const { current } = strip;
    current?.scrollTo({ left: i * current.clientWidth, behavior });
  }

  function step(by: number) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = Math.min(Math.max(index + by, 0), photos.length - 1);
    show(target, calm ? "instant" : "smooth");
  }

  function open(event: React.MouseEvent) {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-photo]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    // Bilder für die andere Ansicht (Tag oder Nacht) sind ausgeblendet und zählen nicht mit.
    const links = [
      ...root.current!.querySelectorAll<HTMLAnchorElement>("a[data-photo]"),
    ].filter((a) => a.getClientRects().length > 0);
    const start = links.indexOf(link);
    flushSync(() => {
      setIndex(start);
      setPhotos(
        links.map((a) => ({
          src: a.href,
          srcSet: a.dataset.photo,
          alt: a.querySelector("img")?.alt ?? "",
          caption: a.dataset.caption ?? a.nextElementSibling?.textContent,
        }))
      );
    });
    dialog.current!.showModal();
    show(start, "instant");
  }

  return (
    <div ref={root} onClick={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label={labels.title}
        onClick={(event) => event.stopPropagation()}
        onClose={() => setPhotos([])}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }}
        className="lightbox h-dvh max-h-none w-screen max-w-none grid-rows-[auto_minmax(0,1fr)_auto] bg-[#081126] text-white open:grid [&_:focus-visible]:outline-white"
      >
        <div className="flex justify-end p-3 md:p-4">
          <button type="button" onClick={() => dialog.current?.close()} className={button}>
            {labels.close}
          </button>
        </div>
        <ul
          ref={strip}
          onScroll={({ currentTarget: { scrollLeft, clientWidth } }) =>
            setIndex(Math.round(scrollLeft / clientWidth))
          }
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none]"
        >
          {photos.map(({ src, srcSet, alt }) => (
            <li
              key={src}
              onClick={(event) => {
                if (event.target === event.currentTarget) dialog.current?.close();
              }}
              className="flex w-full shrink-0 snap-center snap-always items-center justify-center md:px-4"
            >
              {/* Größen und Formate liefert next/image schon über srcSet. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                srcSet={srcSet}
                sizes="100vw"
                alt={alt}
                loading="lazy"
                className="max-h-full max-w-full rounded-[14px] object-contain max-md:rounded-none"
              />
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 p-3 md:p-4">
          <button
            type="button"
            aria-disabled={index === 0}
            onClick={() => step(-1)}
            className={button}
          >
            {labels.previous}
          </button>
          <p aria-live="polite" className="text-center text-base leading-snug text-balance">
            {photos[index]?.caption}
          </p>
          <button
            type="button"
            aria-disabled={index === photos.length - 1}
            onClick={() => step(1)}
            className={button}
          >
            {labels.next}
          </button>
        </div>
      </dialog>
    </div>
  );
}
