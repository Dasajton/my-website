"use client";

import { useState } from "react";

type CopyButtonProps = {
  getText: () => string;
  label: string;
  done: string;
  className?: string;
};

export function CopyButton({ getText, label, done, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ohne Zugriff auf die Zwischenablage bleibt die Adresse zum Markieren sichtbar.
    }
  }

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}

/** Kopiert einen festen Text, damit auch Serverseiten den Button nutzen können. */
export function CopyText({ text, ...props }: Omit<CopyButtonProps, "getText"> & { text: string }) {
  return <CopyButton {...props} getText={() => text} />;
}
