import { cn } from "@/lib/utils";
import { Arm, Head, INK, Leg, Torso } from "./body";

/** Alle Figuren stehen mit den Händen oder Füßen auf y = 441 (300 Einheiten breit). */
const handstandUpperBody = (
  <>
    <Torso chest={[150, 282]} hip={[150, 212]} />
    <Head at={[150, 374]} />
    <Arm shoulder={[111, 290]} elbow={[98, 364]} hand={[91, 431]} />
    <Arm shoulder={[189, 290]} elbow={[202, 364]} hand={[209, 431]} />
  </>
);

const handstand = (
  <>
    <Leg hip={[135, 186]} knee={[136, 112]} foot={[137, 32]} />
    <Leg hip={[165, 186]} knee={[164, 112]} foot={[163, 32]} />
    {handstandUpperBody}
  </>
);

const wall = (
  <>
    <path d="M282 20 V441" stroke={INK} strokeWidth="20" strokeLinecap="butt" />
    <Leg hip={[166, 188]} knee={[200, 118]} foot={[236, 44]} />
    <Leg hip={[193, 200]} knee={[225, 132]} foot={[258, 62]} />
    <Torso chest={[138, 286]} hip={[166, 218]} />
    <Head at={[128, 376]} />
    <Arm shoulder={[100, 278]} elbow={[82, 356]} hand={[70, 431]} />
    <Arm shoulder={[170, 308]} elbow={[179, 370]} hand={[184, 431]} />
  </>
);

const tuck = (
  <>
    <Leg hip={[152, 188]} knee={[236, 232]} foot={[262, 142]} />
    {handstandUpperBody}
  </>
);

const tree = (
  <>
    <Leg hip={[150, 268]} knee={[150, 348]} foot={[150, 431]} />
    <Leg hip={[154, 270]} knee={[220, 312]} foot={[162, 350]} />
    <Torso chest={[150, 190]} hip={[150, 248]} size={0.92} />
    <Head at={[150, 116]} />
    <Arm shoulder={[115, 184]} elbow={[92, 106]} hand={[144, 36]} size={0.9} />
    <Arm shoulder={[185, 184]} elbow={[208, 106]} hand={[156, 36]} size={0.9} />
  </>
);

const painterBlank = (
  <>
    <path d="M330 430 L372 190 M470 430 L428 190" stroke={INK} strokeWidth="14" />
    <path d="M300 330 H500" stroke={INK} strokeWidth="14" />
    <rect x="306" y="112" width="188" height="212" rx="6" fill="var(--color-canvas)" />
    <Leg hip={[121, 284]} knee={[117, 356]} foot={[111, 431]} />
    <Leg hip={[152, 284]} knee={[161, 356]} foot={[171, 431]} />
    <Torso chest={[137, 188]} hip={[137, 262]} />
    <Head at={[137, 112]} r={27} />
    <path d="M288 168 L336 134" stroke={INK} strokeWidth="8" />
    <Arm shoulder={[176, 184]} elbow={[228, 224]} hand={[288, 168]} />
    <Arm shoulder={[98, 184]} elbow={[74, 240]} hand={[113, 266]} />
  </>
);

const painter = (
  <>
    {painterBlank}
    <path
      d="M340 268 C 366 196 392 214 402 250 S 440 270 462 188"
      stroke="var(--color-paint)"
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
