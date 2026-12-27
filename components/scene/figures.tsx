import { cn } from "@/lib/utils";

const INK = "var(--color-ink)";
const SHIRT = "#ffffff";

/** Alle Figuren stehen mit den Händen oder Füßen auf y = 441 (300 Einheiten breit). */
const handstand = (
  <>
    <path d="M95 430 L128 292" stroke={INK} strokeWidth="22" />
    <path d="M205 430 L172 292" stroke={INK} strokeWidth="22" />
    <path d="M150 278 L150 200" stroke={SHIRT} strokeWidth="64" />
    <path d="M137 186 L137 34" stroke={INK} strokeWidth="22" />
    <path d="M163 186 L163 34" stroke={INK} strokeWidth="22" />
    <circle cx="150" cy="372" r="25" fill={INK} />
  </>
);

const wall = (
  <>
    <path d="M282 20 V441" stroke={INK} strokeWidth="20" strokeLinecap="butt" />
    <path d="M78 430 L120 296" stroke={INK} strokeWidth="22" />
    <path d="M176 430 L158 300" stroke={INK} strokeWidth="22" />
    <path d="M142 284 L170 208" stroke={SHIRT} strokeWidth="64" />
    <path d="M172 190 L240 46" stroke={INK} strokeWidth="22" />
    <path d="M194 200 L254 62" stroke={INK} strokeWidth="22" />
    <circle cx="128" cy="376" r="25" fill={INK} />
  </>
);

const tuck = (
  <>
    <path d="M95 430 L128 292" stroke={INK} strokeWidth="22" />
    <path d="M205 430 L172 292" stroke={INK} strokeWidth="22" />
    <path d="M150 278 L150 206" stroke={SHIRT} strokeWidth="64" />
    <path d="M150 184 L238 232 L262 142" stroke={INK} strokeWidth="22" />
    <circle cx="150" cy="372" r="25" fill={INK} />
  </>
);

const tree = (
  <>
    <path d="M150 430 L150 262" stroke={INK} strokeWidth="22" />
    <path d="M150 268 L218 312 L160 350" stroke={INK} strokeWidth="22" />
    <path d="M150 246 L150 186" stroke={SHIRT} strokeWidth="56" />
    <path d="M124 172 L100 104 L148 34" stroke={INK} strokeWidth="20" />
    <path d="M176 172 L200 104 L152 34" stroke={INK} strokeWidth="20" />
    <circle cx="150" cy="116" r="25" fill={INK} />
  </>
);

const painterBlank = (
  <>
    <path d="M330 430 L372 190 M470 430 L428 190" stroke={INK} strokeWidth="14" />
    <path d="M300 330 H500" stroke={INK} strokeWidth="14" />
    <rect x="306" y="112" width="188" height="212" rx="6" fill="#ffffff" />
    <path d="M112 430 L122 290" stroke={INK} strokeWidth="22" />
    <path d="M172 430 L152 290" stroke={INK} strokeWidth="22" />
    <path d="M137 270 L137 186" stroke={SHIRT} strokeWidth="64" />
    <path d="M160 176 L226 214 L288 168" stroke={INK} strokeWidth="20" />
    <path d="M288 168 L336 134" stroke={INK} strokeWidth="8" />
    <path d="M112 178 L86 244 L112 288" stroke={INK} strokeWidth="20" />
    <circle cx="137" cy="112" r="27" fill={INK} />
  </>
);

const painter = (
  <>
    {painterBlank}
    <path
      d="M340 268 C 366 196 392 214 402 250 S 440 270 462 188"
      stroke="#f2704a"
      strokeWidth="20"
    />
  </>
);

export const figures = { handstand, wall, tuck, tree, painter, painterBlank };

const viewBoxes: Record<keyof typeof figures, string> = {
  handstand: "0 0 300 441",
  wall: "0 0 300 441",
  tuck: "0 0 300 441",
  tree: "0 0 300 441",
  painter: "60 70 460 372",
  painterBlank: "60 70 460 372",
};

type FigureProps = {
  pose: keyof typeof figures;
  label: string;
  className?: string;
  sway?: boolean;
};

export function Figure({ pose, label, className, sway }: FigureProps) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={viewBoxes[pose]}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("block", className)}
    >
      <g className={sway ? "sway" : undefined}>{figures[pose]}</g>
    </svg>
  );
}
