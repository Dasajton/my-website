"use client";

import { useEffect } from "react";

/**
 * Blendet alles mit der Klasse "reveal" einmal ein, sobald es ins Bild kommt. Was beim
 * Laden schon zu sehen ist, gehört zum Auftakt der Seite, auch ohne JavaScript. Die
 * Animation steht in app/globals.css und hängt an data-reveal.
 */
export function Reveal() {
  useEffect(() => {
    const waiting = new Set(
      [...document.querySelectorAll<HTMLElement>("main .reveal")].filter(
        (element) => element.getBoundingClientRect().top >= innerHeight
      )
    );

    const show = (element: HTMLElement, order: number) => {
      element.style.setProperty("--order", String(order));
      element.dataset.reveal = "running";
      waiting.delete(element);
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // Kommen mehrere zugleich ins Bild, folgen sie kurz aufeinander.
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.forEach(({ target }, i) => show(target as HTMLElement, Math.min(i, 3)));
        if (visible.length === 0) return;
        // Nach einem Sprung, etwa zu #kontakt, ist auch alles darüber schon da.
        for (const element of waiting) {
          if (element.getBoundingClientRect().bottom < 0) show(element, 0);
        }
      },
      { rootMargin: "0px 0px -7% 0px" }
    );

    for (const element of waiting) {
      element.dataset.reveal = "waiting";
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of waiting) delete element.dataset.reveal;
    };
  }, []);

  return null;
}
