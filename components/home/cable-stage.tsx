"use client";

import { useEffect, useRef } from "react";
import { initCable } from "@/lib/cable";
import { holdPanel } from "@/lib/hold-panel";
import styles from "./home.module.css";

/** Wraps the hero and the rack, and draws the cable that connects them. */
export function CableStage({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stage.current) return;
    const removeCable = initCable(stage.current);
    const releasePanel = holdPanel(stage.current);
    return () => {
      removeCable();
      releasePanel();
    };
  }, []);

  return (
    <div ref={stage} className={styles.stage}>
      {children}
      <svg data-cable aria-hidden="true" className={styles.cable} />
    </div>
  );
}
