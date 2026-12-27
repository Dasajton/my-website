"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { themeStorageKey } from "@/lib/theme-script";

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const isNight = () => document.documentElement.dataset.theme === "night";

/** Gilt, wenn der Browser das Speichern verbietet. */
let unsaved = false;
function wantsNight() {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    if (saved) return saved === "night";
  } catch {}
  return unsaved;
}

function setNight(night: boolean) {
  unsaved = night;
  if (night) document.documentElement.dataset.theme = "night";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem(themeStorageKey, night ? "night" : "day");
  } catch {
    // Dann gilt die Wahl nur bis zum nächsten Laden.
  }
  listeners.forEach((listener) => listener());
}

function toggle() {
  const change = () => flushSync(() => setNight(!isNight()));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) change();
  else document.startViewTransition(change);
}

/** Die Sonne im Menü. Ein Klick, und sie wird zum Mond. */
export function ThemeToggle({ label }: { label: string }) {
  const night = useSyncExternalStore(subscribe, isNight, () => false);

  // Sprachwechsel und Fehlerseite bauen <html> neu auf. Danach muss die Wahl wieder dran.
  useLayoutEffect(() => {
    if (wantsNight() !== isNight()) setNight(wantsNight());
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={night}
      aria-label={label}
      title={label}
      className="menu-toggle -mx-2.5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-pill"
    >
      <span
        aria-hidden="true"
        className="size-[22px] rounded-full bg-[#ffb545] night:bg-transparent night:shadow-[inset_-7px_-3px_0_0_var(--color-moon)]"
      />
    </button>
  );
}
