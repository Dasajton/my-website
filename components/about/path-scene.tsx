import { figures } from "@/components/scene/figures";

/** Die Stationen liegen auf der Mitte der vier Spalten darunter. */
const stops = [
  { x: 28, y: 286 },
  { x: 346, y: 246 },
  { x: 664, y: 176 },
  { x: 982, y: 84 },
] as const;

const trail = "M28 286 C 150 286 220 262 346 246 S 540 214 664 176 S 860 96 982 84";

/** Ein Weg den Hang hinauf. Die Figur ist zwischen "2026" und dem Abschluss unterwegs. */
export function PathScene({ label }: { label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 1176 340"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="block h-auto w-full overflow-visible"
    >
      <circle cx="1010" cy="92" r="86" fill="var(--color-sun-path)" />
      {/* Unten rund wie die Karten der Seite */}
      <clipPath id="hang">
        <rect y="-40" width="1176" height="380" rx="24" />
      </clipPath>
      <g clipPath="url(#hang)">
        <path
          d={`${trail} S 1120 92 1182 106 V340 H-6 V286 Z`}
          fill="var(--color-hill-day-mid)"
        />
        <path
          d="M-6 340 V326 C 200 322 420 310 640 270 S 1000 204 1182 218 V340 Z"
          fill="var(--color-hill-day-back)"
        />
      </g>
      <path d={trail} stroke="var(--color-figure)" strokeWidth="4" strokeDasharray="0.1 13" />
      <path d="M982 84 V14" stroke="var(--color-figure)" strokeWidth="6" />
      <path d="M985 16 L1034 32 L985 48 Z" fill="var(--color-paint)" />
      {stops.map(({ x, y }) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="11"
          fill="var(--color-page)"
          stroke="var(--color-figure)"
          strokeWidth="6"
        />
      ))}
      <g transform="translate(700 -30) scale(.4)">{figures.hiker}</g>
    </svg>
  );
}
