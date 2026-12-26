/**
 * Draws the patch cable that hangs in a coil beside the headline and plugs into
 * whichever rack unit is open. Plain DOM code, so React never re-renders for it.
 *
 * Expected inside `root`:
 *   [data-cable]    the <svg> overlay (covers root, ignores the pointer)
 *   [data-coil]     empty box that reserves room for the coil
 *   [data-channel]  vertical strip beside the rack that the cable runs down
 *   details [data-port]  the socket on each unit
 */
type Point = { x: number; y: number };

const SVG = "http://www.w3.org/2000/svg";
const TURNS = 3;
const SAMPLES_PER_TURN = 120;
const PLUG_LENGTH = 34;
/** How far the turns drift apart, as a share of the coil radius. */
const SPREAD = 0.14;

export function initCable(root: HTMLElement): () => void {
  const svg = root.querySelector<SVGSVGElement>("[data-cable]");
  const coilBox = root.querySelector<HTMLElement>("[data-coil]");
  const channel = root.querySelector<HTMLElement>("[data-channel]");
  if (!svg || !coilBox || !channel) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  svg.replaceChildren();

  // One group per stretch of cable. Later groups paint over earlier ones, which
  // is what makes the turns of the coil look stacked.
  const stretches = Array.from({ length: TURNS + 2 }, () => {
    const group = document.createElementNS(SVG, "g");
    const paths = ["edge", "jacket", "seam"].map((part) => {
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("data-part", part);
      path.setAttribute("pathLength", "1");
      group.append(path);
      return path;
    });
    svg.append(group);
    return { group, paths };
  });

  const strap = document.createElementNS(SVG, "rect");
  strap.setAttribute("data-part", "strap");
  svg.append(strap);

  const plug = document.createElementNS(SVG, "g");
  plug.setAttribute("data-part", "plug");
  plug.innerHTML =
    '<rect data-part="boot" x="16" y="-6" width="18" height="12" rx="3"/>' +
    '<rect data-part="body" x="0" y="-10" width="18" height="20" rx="2"/>' +
    '<path data-part="body-line" d="M3 0H15"/>';
  svg.append(plug);

  const setPath = (index: number, d: string) =>
    stretches[index].paths.forEach((path) => path.setAttribute("d", d));

  const line = (points: Point[]) =>
    "M" + points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L");

  let coilEnd: Point = { x: 0, y: 0 };
  let channelX = 0;
  let looseY = 0;

  /** Everything that only depends on the layout, not on the open unit. */
  function layout() {
    const base = root.getBoundingClientRect();
    const box = coilBox!.getBoundingClientRect();
    const duct = channel!.getBoundingClientRect();
    svg!.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
    svg!.setAttribute("width", String(base.width));
    svg!.setAttribute("height", String(base.height));

    channelX = duct.left - base.left + duct.width / 2;
    looseY = duct.top - base.top + 48;

    const radius = Math.min(box.width, box.height) / 2 - 12;
    const cx = box.left - base.left + box.width / 2;
    const cy = box.top - base.top + box.height / 2;

    // Angles run counter-clockwise on screen. A wide layout has free space above
    // the coil, so the cable drops in on its left; on phones the headline is
    // there, so it comes in from the right edge instead.
    const fromTop = coilBox!.dataset.entry !== "side" && base.width >= 900;
    const start = fromTop ? Math.PI : Math.PI / 2;
    const end = Math.PI * 1.5 + Math.PI * 2 * (TURNS - (fromTop ? 0 : 1));
    const at = (angle: number): Point => {
      const wobble = 1 - SPREAD * (0.5 + 0.5 * Math.sin(angle * 0.43 + 0.6));
      return {
        x: cx + Math.cos(angle) * radius * wobble + 7 * Math.sin(angle * 0.31),
        y: cy - Math.sin(angle) * radius * wobble + 6 * Math.cos(angle * 0.37),
      };
    };

    const first = at(start);
    setPath(
      0,
      fromTop
        ? `M${first.x - 14} -40C${first.x - 14} ${first.y * 0.4} ${first.x} ${first.y * 0.6} ${first.x} ${first.y + 1}`
        : `M${base.width + 40} ${first.y - 18}C${base.width - 10} ${first.y - 18} ${first.x + radius * 0.8} ${first.y} ${first.x - 1} ${first.y}`
    );

    const total = Math.round(((end - start) / (Math.PI * 2)) * SAMPLES_PER_TURN);
    const points = Array.from({ length: total + 1 }, (_, i) =>
      at(start + ((end - start) * i) / total)
    );
    for (let turn = 0; turn < TURNS; turn++) {
      const from = Math.floor((turn * total) / TURNS);
      const to = Math.floor(((turn + 1) * total) / TURNS);
      setPath(turn + 1, line(points.slice(Math.max(0, from - 2), to + 1)));
    }
    coilEnd = points[total];

    strap.setAttribute("x", String(cx - radius - 18));
    strap.setAttribute("y", String(cy - 9));
    strap.setAttribute("width", String(radius * SPREAD + 38));
    strap.setAttribute("height", "18");
    strap.setAttribute("rx", "3");
  }

  /** Where the plug belongs right now. Without an open unit it hangs loose. */
  function goal() {
    const port = root.querySelector<HTMLElement>("details[open] [data-port]");
    if (!port) return { x: channelX, y: looseY + PLUG_LENGTH, angle: -90 };
    const base = root.getBoundingClientRect();
    const box = port.getBoundingClientRect();
    return {
      x: box.left - base.left + box.width * 0.45,
      y: box.top - base.top + box.height / 2,
      angle: 0,
    };
  }

  function drawTail(now: { x: number; y: number; angle: number }) {
    const rad = (now.angle * Math.PI) / 180;
    const out = { x: Math.cos(rad), y: Math.sin(rad) };
    const boot = {
      x: now.x + out.x * (PLUG_LENGTH - 2),
      y: now.y + out.y * (PLUG_LENGTH - 2),
    };
    const reach = channelX - coilEnd.x;
    const bend = Math.min(130, Math.max(24, boot.y - coilEnd.y) * 0.5);
    const drop = Math.min(bend, 44);
    const top = { x: channelX, y: Math.min(coilEnd.y + reach * 0.75, boot.y - drop) };
    const slack = Math.max(12, (channelX - boot.x) * 0.9);

    setPath(
      TURNS + 1,
      `M${coilEnd.x - 2} ${coilEnd.y}` +
        `C${coilEnd.x + reach * 0.62} ${coilEnd.y} ${top.x} ${coilEnd.y + (top.y - coilEnd.y) * 0.3} ${top.x} ${top.y}` +
        `L${channelX} ${boot.y - drop}` +
        `C${channelX} ${boot.y - drop * 0.25} ${boot.x + out.x * slack} ${boot.y + out.y * drop * 0.6} ${boot.x} ${boot.y}`
    );
    plug.setAttribute("transform", `translate(${now.x} ${now.y}) rotate(${now.angle})`);
  }

  layout();
  let now = goal();
  let frame = 0;
  drawTail(now);

  function step() {
    frame = 0;
    const to = goal();
    const far = Math.abs(to.y - now.y) > 6;
    // Pull the plug clear of the front panel before it travels.
    const x = far && to.angle === 0 ? to.x + 22 : to.x;
    const ease = still.matches ? 1 : 0.2;
    now = {
      x: now.x + (x - now.x) * ease,
      y: now.y + (to.y - now.y) * ease,
      angle: now.angle + (to.angle - now.angle) * ease,
    };
    const settled =
      Math.abs(to.x - now.x) < 0.3 &&
      Math.abs(to.y - now.y) < 0.3 &&
      Math.abs(to.angle - now.angle) < 0.3;
    if (settled) now = to;
    drawTail(now);
    if (!settled) frame = requestAnimationFrame(step);
  }
  const follow = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const resized = new ResizeObserver(() => {
    layout();
    drawTail(now);
    follow();
  });
  resized.observe(root);
  // "toggle" does not bubble, so listen while it is captured.
  root.addEventListener("toggle", follow, true);

  // The cable is pulled in once, on load.
  if (!still.matches) {
    let delay = 0;
    const share = [0.14, 0.12, 0.12, 0.12, 0.4];
    stretches.forEach(({ group }, i) => {
      group.style.setProperty("--delay", `${delay}s`);
      group.style.setProperty("--time", `${share[i] ?? 0.12}s`);
      delay += share[i] ?? 0.12;
    });
    svg.style.setProperty("--plug-delay", `${delay}s`);
    svg.dataset.state = "drawing";
  }
  const done = window.setTimeout(() => (svg.dataset.state = "ready"), 1200);

  return () => {
    window.clearTimeout(done);
    cancelAnimationFrame(frame);
    resized.disconnect();
    root.removeEventListener("toggle", follow, true);
    svg.replaceChildren();
  };
}
