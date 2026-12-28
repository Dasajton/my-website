import { cn } from "@/lib/utils";

const hillColors = {
  day: { back: "var(--color-hill-day-back)", mid: "var(--color-hill-day-mid)" },
  evening: {
    back: "var(--color-hill-evening-back)",
    mid: "var(--color-hill-evening-mid)",
  },
};

const hillSvg = { viewBox: "0 0 1440 320", preserveAspectRatio: "none" } as const;

type HillsProps = {
  time: keyof typeof hillColors;
  className?: string;
};

/** Hügelkette am unteren Rand. Der vordere Hügel geht in den nächsten Abschnitt über. */
export function Hills({ time, className }: HillsProps) {
  const { back, mid } = hillColors[time];
  const front = time === "day" ? "var(--color-page)" : "var(--color-cream)";

  return (
    <div
      aria-hidden="true"
      className={cn("hills absolute inset-x-0 -bottom-px overflow-hidden", className)}
    >
      <svg {...hillSvg} className="hill-back absolute size-full">
        <path
          d="M0 120 C 180 30 340 40 520 120 S 900 210 1100 95 S 1480 60 1660 120 V320 H0 Z"
          fill={back}
        />
      </svg>
      <svg {...hillSvg} className="hill-mid absolute size-full">
        <path
          d="M0 200 C 220 115 420 145 640 205 S 1040 245 1240 165 S 1520 140 1680 200 V320 H0 Z"
          fill={mid}
        />
      </svg>
      <svg {...hillSvg} className="absolute size-full">
        <path
          d="M0 268 C 260 212 520 240 760 276 S 1180 284 1440 232 V340 H0 Z"
          fill={front}
        />
      </svg>
    </div>
  );
}

/** Bergkette für die Reisen, steht hinter den Hügeln. Links bleibt sie flach, dort liegt der Text. */
export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-480 0 2400 460"
      preserveAspectRatio="xMidYMax slice"
      strokeLinejoin="round"
      strokeWidth="10"
      className={cn("absolute inset-x-0 bottom-0 w-full", className)}
    >
      <g fill="var(--color-mountain)" stroke="var(--color-mountain)">
        <path d="M-520 460 L-300 330 L-120 430 L96 352 L210 420 L372 318 L500 420 L652 246 L860 460 Z" />
        <path d="M650 460 L934 66 L1130 300 L1262 176 L1430 350 L1580 226 L1810 460 Z" />
      </g>
      <g fill="var(--color-snow)" stroke="var(--color-snow)">
        <path d="M934 66 L1002 148 L966 176 L936 146 L900 180 L860 162 Z" />
      </g>
    </svg>
  );
}

type SunProps = {
  time: "day" | "evening";
  className?: string;
};

export function Sun({ time, className }: SunProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute aspect-square rounded-full",
        time === "day" ? "sun-rise bg-sun-day night:moon night:w-[clamp(46px,9vw,120px)] max-md:night:top-0" : "bg-sun-evening",
        className
      )}
    />
  );
}

/** x, y und Radius. In der Mitte stehen nur wenige, dort liegt der Text. */
const stars = [
  [64, 112, 1.6], [138, 262, 1.2], [222, 76, 1.1], [262, 176, 2], [318, 318, 1.2],
  [372, 96, 1.3], [438, 226, 1.1], [500, 44, 1.7], [548, 150, 1], [566, 300, 1.4],
  [640, 86, 1.1], [716, 96, 1.4], [806, 80, 1], [934, 118, 1.6], [902, 330, 1.1],
  [964, 206, 1.2], [1018, 82, 1.9], [1072, 288, 1.4], [1130, 150, 1.1], [1188, 362, 1.6],
  [1252, 244, 1.2], [1300, 92, 1.4], [1356, 318, 1.9], [1402, 178, 1.2],
] as const;

/** Sternenhimmel hinter der Seite, nur nachts */
export function Stars() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMin slice"
      fill="var(--color-moon)"
      className="absolute inset-x-0 top-0 -z-1 hidden h-[420px] w-full night:block"
    >
      {stars.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} opacity={r > 1.5 ? 0.95 : 0.6} />
      ))}
    </svg>
  );
}
