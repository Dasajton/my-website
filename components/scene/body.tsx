/**
 * Baukasten für die Figuren: Strichmännchen mit athletischem Körperbau.
 * Eine Pose gibt nur Gelenkpunkte an, die Form entsteht hier.
 */
export const INK = "var(--color-figure)";
export const SHIRT = "var(--color-shirt)";

type Point = readonly [x: number, y: number];
/** Stelle auf der Achse (0 bis 1) und halbe Dicke auf beiden Seiten */
type Slice = readonly [at: number, left: number, right: number];

const round = (n: number) => Math.round(n * 10) / 10;
const format = (p: Point) => p.map(round).join(" ");

/** Punkt auf der Strecke a bis b, um `offset` zur Seite versetzt */
function between(a: Point, b: Point, t: number, offset = 0): Point {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const length = Math.hypot(dx, dy);
  return [
    a[0] + dx * t - (dy / length) * offset,
    a[1] + dy * t + (dx / length) * offset,
  ];
}

/** Weiche Kurve durch alle Punkte (Catmull-Rom) */
function curve(points: readonly Point[]) {
  const at = (i: number) => points[Math.min(Math.max(i, 0), points.length - 1)];
  return points
    .slice(1)
    .map((next, i) => {
      const [before, p, after] = [at(i - 1), at(i), at(i + 2)];
      return `C ${format([p[0] + (next[0] - before[0]) / 6, p[1] + (next[1] - before[1]) / 6])} ${format([next[0] - (after[0] - p[0]) / 6, next[1] - (after[1] - p[1]) / 6])} ${format(next)}`;
    })
    .join(" ");
}

type SegmentProps = {
  from: Point;
  to: Point;
  slices: readonly Slice[];
  size: number;
};

/** Glied mit weich verlaufender Dicke und runden Enden */
function Segment({ from, to, slices, size }: SegmentProps) {
  const left = slices.map(([t, l]) => between(from, to, t, l * size));
  const right = slices
    .map(([t, , r]) => between(from, to, t, -r * size))
    .reverse();
  const [start, end] = [slices[0][1], slices[slices.length - 1][1]];

  return (
    <>
      <path
        d={`M${format(left[0])} ${curve(left)} L${format(right[0])} ${curve(right)} Z`}
      />
      <circle cx={from[0]} cy={from[1]} r={round(start * size)} />
      <circle cx={to[0]} cy={to[1]} r={round(end * size)} />
    </>
  );
}

/* Links liegt der Bizeps, rechts der Trizeps. */
const upperArm: Slice[] = [
  [0, 22, 22],
  [0.24, 21.5, 21],
  [0.52, 24.5, 18.5],
  [0.8, 19, 15],
  [1, 13, 13],
];
const forearm: Slice[] = [
  [0, 13, 13],
  [0.32, 15.5, 15.5],
  [0.7, 11.5, 11.5],
  [1, 10, 10],
];
const thigh: Slice[] = [
  [0, 13.5, 13.5],
  [0.45, 13.2, 13.2],
  [1, 11.5, 11.5],
];
const calf: Slice[] = [
  [0, 11.5, 11.5],
  [0.35, 11.8, 11.8],
  [1, 9.5, 9.5],
];

type ArmProps = { shoulder: Point; elbow: Point; hand: Point; size?: number };

export function Arm({ shoulder, elbow, hand, size = 1 }: ArmProps) {
  // Der Bizeps wölbt sich zu der Seite, zu der sich der Arm beugt.
  const bend =
    (elbow[0] - shoulder[0]) * (hand[1] - elbow[1]) -
    (elbow[1] - shoulder[1]) * (hand[0] - elbow[0]);
  const slices =
    bend >= 0
      ? upperArm
      : upperArm.map(([t, left, right]): Slice => [t, right, left]);

  return (
    <g fill={INK}>
      <Segment from={shoulder} to={elbow} slices={slices} size={size} />
      <Segment from={elbow} to={hand} slices={forearm} size={size} />
    </g>
  );
}

type LegProps = { hip: Point; knee: Point; foot: Point; size?: number };

export function Leg({ hip, knee, foot, size = 1 }: LegProps) {
  return (
    <g fill={INK}>
      <Segment from={hip} to={knee} slices={thigh} size={size} />
      <Segment from={knee} to={foot} slices={calf} size={size} />
    </g>
  );
}

type TorsoProps = {
  /** Mitte zwischen den Schultern */
  chest: Point;
  /** Mitte der Hüfte */
  hip: Point;
  size?: number;
};

/** V-Form: breite Schultern, schmale Taille */
export function Torso({ chest, hip, size = 1 }: TorsoProps) {
  const corners = [
    between(chest, hip, 0, 26 * size),
    between(chest, hip, 1, 11 * size),
    between(chest, hip, 1, -11 * size),
    between(chest, hip, 0, -26 * size),
    between(chest, hip, -0.13),
  ];
  return (
    <path
      d={`M${corners.map(format).join(" L")} Z`}
      fill={SHIRT}
      stroke={SHIRT}
      strokeWidth={34 * size}
      strokeLinejoin="round"
    />
  );
}

export function Head({ at, r = 25 }: { at: Point; r?: number }) {
  return <circle cx={at[0]} cy={at[1]} r={r} fill={INK} />;
}
