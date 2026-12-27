import { cn } from "@/lib/utils";

const hillColors = {
  day: { back: "var(--color-hill-day-back)", mid: "var(--color-hill-day-mid)" },
  evening: {
    back: "var(--color-hill-evening-back)",
    mid: "var(--color-hill-evening-mid)",
  },
};

type HillsProps = {
  time: keyof typeof hillColors;
  className?: string;
};

/** Hügelkette am unteren Rand. Der vordere Hügel geht in den nächsten Abschnitt über. */
export function Hills({ time, className }: HillsProps) {
  const { back, mid } = hillColors[time];
  const front = time === "day" ? "#ffffff" : "var(--color-cream)";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className={cn("absolute -bottom-px left-0 block w-full", className)}
    >
      <path
        d="M0 120 C 180 30 340 40 520 120 S 900 210 1100 95 S 1480 60 1660 120 V300 H0 Z"
        fill={back}
      />
      <path
        d="M0 200 C 220 115 420 145 640 205 S 1040 245 1240 165 S 1520 140 1680 200 V300 H0 Z"
        fill={mid}
      />
      <path
        d="M0 268 C 260 212 520 240 760 276 S 1180 284 1440 232 V340 H0 Z"
        fill={front}
      />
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
        time === "day" ? "bg-white/75" : "bg-sun-evening",
        className
      )}
    />
  );
}
