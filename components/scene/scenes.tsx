import { Arm, Head, INK, Leg, Torso } from "./body";
import { figures } from "./figures";

const svgProps = {
  role: "img",
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function PainterScene({ label }: { label: string }) {
  return (
    <svg
      {...svgProps}
      aria-label={label}
      viewBox="0 0 640 440"
      className="block h-auto w-full"
    >
      <rect width="640" height="440" fill="var(--color-peach)" />
      <circle cx="190" cy="230" r="120" fill="var(--color-sun-evening)" />
      <path
        d="M0 340 C 160 300 300 330 420 350 S 580 350 640 326 V440 H0 Z"
        fill="var(--color-hill-evening-mid)"
      />
      <path d="M0 392 C 180 366 420 376 640 396 V440 H0 Z" fill="var(--color-card)" />
      <g transform="translate(110 78) scale(.74)">{figures.painter}</g>
    </svg>
  );
}

export function TrainingScene({ label }: { label: string }) {
  return (
    <svg
      {...svgProps}
      aria-label={label}
      viewBox="0 0 640 440"
      className="block h-auto w-full"
    >
      <rect width="640" height="440" fill="var(--color-peach)" />
      <circle cx="410" cy="220" r="130" fill="var(--color-sun-evening)" />
      <path
        d="M0 330 C 160 350 300 320 420 334 S 580 360 640 340 V440 H0 Z"
        fill="var(--color-hill-evening-mid)"
      />
      <path d="M0 396 C 180 376 420 366 640 392 V440 H0 Z" fill="var(--color-card)" />
      <g transform="translate(300 62) scale(.74)">{figures.handstand}</g>
      <g transform="translate(90 112) scale(.64)">{figures.tree}</g>
    </svg>
  );
}

export function TravelScene({ label }: { label: string }) {
  return (
    <svg
      {...svgProps}
      aria-label={label}
      viewBox="0 0 640 440"
      className="block h-auto w-full"
    >
      <rect width="640" height="440" fill="var(--color-peach)" />
      <circle cx="220" cy="200" r="120" fill="var(--color-sun-evening)" />
      <g strokeWidth="10">
        <path
          d="M-20 380 L92 250 L170 316 L330 118 L436 262 L508 190 L670 380 Z"
          fill="var(--color-mountain)"
          stroke="var(--color-mountain)"
        />
        <path
          d="M330 118 L382 188 L352 208 L328 184 L300 212 L268 194 Z"
          fill="var(--color-snow)"
          stroke="var(--color-snow)"
        />
      </g>
      <path
        d="M0 340 C 160 310 300 336 420 346 S 580 350 640 330 V440 H0 Z"
        fill="var(--color-hill-evening-mid)"
      />
      <path d="M0 394 C 180 370 420 376 640 394 V440 H0 Z" fill="var(--color-card)" />
      <g transform="translate(392 86) scale(.7)">{figures.hiker}</g>
    </svg>
  );
}

/** Steht bei "Über mich", bis es ein Porträt gibt (siehe data/site.ts). */
export function DeskScene({ label }: { label: string }) {
  return (
    <svg
      {...svgProps}
      aria-label={label}
      viewBox="0 0 400 400"
      className="block h-auto w-full rounded-t-card"
    >
      <rect width="400" height="400" fill="var(--color-sky-soft)" />
      <circle cx="268" cy="124" r="78" fill="var(--color-sun-desk)" />
      <path
        d="M0 270 C 80 226 170 236 240 266 S 350 282 400 250 V400 H0 Z"
        fill="var(--color-hill-day-back)"
      />
      <path d="M0 346 C 120 330 270 332 400 350 V400 H0 Z" fill="var(--color-page)" />
      <path d="M212 248 H362" stroke={INK} strokeWidth="12" />
      <path d="M232 250 L224 346 M342 250 L350 346" stroke={INK} strokeWidth="10" />
      <path d="M262 236 H306 L326 184" stroke={INK} strokeWidth="9" />
      <path d="M92 292 H152 M122 292 V346" stroke={INK} strokeWidth="10" />
      <Leg hip={[126, 268]} knee={[190, 272]} foot={[187, 339]} size={0.8} />
      <path d="M187 340 H204" stroke={INK} strokeWidth="14" />
      <Torso chest={[132, 188]} hip={[124, 244]} size={0.66} />
      <Head at={[142, 122]} r={23} />
      <Arm shoulder={[134, 190]} elbow={[178, 234]} hand={[256, 226]} size={0.82} />
    </svg>
  );
}

const climbSteps = {
  wall: { left: 424, plateau: 410, right: 372 },
  tuck: { left: 372, plateau: 350, right: 322 },
  handstand: { left: 322, plateau: 290, right: 290 },
};

/** Drei Bilder, die nebeneinander einen ansteigenden Hang ergeben. */
export function ClimbScene({
  pose,
  label,
  className,
}: {
  pose: keyof typeof climbSteps;
  label: string;
  className?: string;
}) {
  const { left, plateau, right } = climbSteps[pose];
  const isGoal = pose === "handstand";

  return (
    <svg
      {...svgProps}
      aria-label={label}
      viewBox="0 0 400 440"
      className={className}
    >
      <rect width="400" height="441" fill="var(--color-peach)" />
      {isGoal && (
        <circle cx="200" cy="150" r="118" fill="var(--color-sun-evening)" />
      )}
      <path
        d={`M-1 ${left} C 60 ${left} 70 ${plateau} 110 ${plateau} L 300 ${plateau} C 340 ${plateau} 350 ${right} 401 ${right} V441 H-1 Z`}
        fill="var(--color-cream)"
      />
      <g transform={`translate(110 ${Math.round(plateau - 441 * 0.6 + 3)}) scale(.6)`}>
        <g className={isGoal ? "sway" : undefined}>{figures[pose]}</g>
      </g>
    </svg>
  );
}
