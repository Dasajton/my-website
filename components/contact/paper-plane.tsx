/** Papierflieger mit gepunkteter Flugbahn, fliegt beim Öffnen der Seite einmal los. */
export function PaperPlane({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 300"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path
        d="M6 262 C 120 286 206 240 214 178 S 142 104 124 164 S 236 262 410 128"
        stroke="var(--color-figure)"
        strokeWidth="4"
        strokeDasharray="0.1 13"
      />
      <g className="plane">
        <path d="M548 24 L402 92 L446 116 Z" fill="var(--color-canvas-plane)" />
        <path d="M548 24 L446 116 L462 172 Z" fill="var(--color-paint)" />
        <path d="M548 24 L462 172 L484 132 Z" fill="var(--color-figure)" />
        <path d="M548 24 L484 132 L524 152 Z" fill="var(--color-canvas-plane)" />
      </g>
    </svg>
  );
}
