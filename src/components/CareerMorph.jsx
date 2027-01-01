// Careers page: seed, sprout, young tree, full tree, forest. Red, blue and white only.
import { useEffect, useRef } from "react";

const HOLD = 2.2, MORPH = 1.6, COUNT = 7000, GROUND = 0.92, TAU = Math.PI * 2;
const COLOURS = ["#f4f7ff", "#9dbbff", "#4f7dff", "#ff4d6a", "#ff9aa8"];
const R = () => Math.random() * 2 - 1;
const pick = (list) => list[(Math.random() * list.length) | 0];

// A shape is a list of parts: [share of dots, maker]. Each dot is [x, y, z, colour]
const line = (a, b, w, col) => () => {
  const t = Math.random(), j = () => R() * w * (1 - t * 0.5);
  return [a[0] + (b[0] - a[0]) * t + j(), a[1] + (b[1] - a[1]) * t + j(), (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t + j(), pick(col)];
};
const blob = (x, y, z, rx, ry, col) => () => {
  let a, b, c;
  do { a = R(); b = R(); c = R(); } while (a * a + b * b + c * c > 1);
  return [x + a * rx, y + b * ry, z + c * rx, pick(col)];
};
const leaf = (x, y, dir, len, col) => () => {
  const t = Math.random(), wide = Math.sin(t * Math.PI) * len * 0.3 * R();
  return [x + Math.cos(dir) * t * len - Math.sin(dir) * wide, y + Math.sin(dir) * t * len + Math.cos(dir) * wide, R() * 0.04, pick(col)];
};
const ground = (rx) => () => {
  const a = Math.random() * TAU, r = Math.sqrt(Math.random());
  return [Math.cos(a) * r * rx, GROUND + R() * 0.012, Math.sin(a) * r * 0.45, pick([2, 1])];
};
const WOOD = [0, 1], NEW = [3, 4], CROWN = [3, 3, 4, 2, 1];

function tree(x, s, z = 0) {
  const at = (dx, dy, dz = 0) => [x + dx * s, GROUND - dy * s, z + dz * s];
  const tips = [[-0.62, 1.05, 0.1], [0.62, 1.1, -0.1], [-0.3, 1.45, -0.2], [0.32, 1.5, 0.2], [0, 1.65, 0]];
  return [
    [14, line(at(0, 0), at(0, 0.85), 0.06 * s, WOOD)],
    ...tips.map((p, i) => [3, line(at(0, 0.45 + i * 0.09), at(...p), 0.028 * s, WOOD)]),
    ...tips.map((p) => [11, blob(...at(...p), 0.36 * s, 0.3 * s, CROWN)]),
    ...[-0.5, -0.2, 0.2, 0.5].map((r) => [1.5, line(at(0, 0.03), at(r, -0.08), 0.02 * s, WOOD)]),
  ];
}

const SHAPES = [
  // Seed with a first root
  [[60, blob(0, GROUND - 0.24, 0, 0.2, 0.26, [3, 3, 4, 0])],
   [8, line([0, GROUND], [-0.14, GROUND + 0.16], 0.015, WOOD)], [8, line([0, GROUND], [0.11, GROUND + 0.13], 0.012, WOOD)],
   [24, ground(0.75)]],
  // Sprout with two leaves
  [[16, line([0, GROUND], [0, 0.28], 0.035, WOOD)],
   [33, leaf(0, 0.3, Math.PI + 0.5, 0.62, NEW)], [33, leaf(0, 0.3, -0.5, 0.62, [2, 1])],
   [18, ground(0.8)]],
  // Young tree
  [[20, line([0, GROUND], [0, 0], 0.045, WOOD)],
   [5, line([0, 0.38], [-0.34, 0.08], 0.02, WOOD)], [5, line([0, 0.24], [0.34, -0.06], 0.02, WOOD)],
   [32, blob(0, -0.3, 0, 0.42, 0.4, CROWN)], [13, blob(-0.36, 0.03, 0, 0.24, 0.2, NEW)], [13, blob(0.37, -0.1, 0, 0.24, 0.2, [2, 1])],
   [12, ground(0.85)]],
  // Full tree
  [...tree(0, 1), [8, ground(1)]],
  // Forest of three
  [...tree(-0.95, 0.66, 0.15).map(([n, f]) => [n * 0.55, f]), ...tree(0, 0.95, -0.1), ...tree(0.95, 0.72, 0.1).map(([n, f]) => [n * 0.6, f]),
   [16, ground(1.45)]],
];

function points(parts) {
  const total = parts.reduce((sum, [n]) => sum + n, 0), out = [];
  parts.forEach(([n, make]) => { for (let i = Math.round((n / total) * COUNT); i > 0; i--) out.push(make()); });
  while (out.length < COUNT) out.push(parts[0][1]());
  // Lowest dots first, so each shape grows upward into the next
  return out.slice(0, COUNT).sort((a, b) => b[1] - a[1]);
}

/** @param {{ hold?: number; morph?: number }} props — seconds per shape hold and morph duration */
export default function CareerMorph({ hold = HOLD, morph = MORPH } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = SHAPES.map(points);
    const seed = Array.from({ length: COUNT }, () => [R(), R(), Math.random()]);
    const buckets = COLOURS.map(() => []);
    let w = 0, h = 0, frame = 0, time = 0, last = 0, visible = true;

    const draw = (now) => {
      time += Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      const step = hold + morph;
      const k = still ? 3 : Math.floor(time / step) % shapes.length;
      const morphT = still ? 0 : Math.max(0, ((time % step) - hold) / morph);
      const A = shapes[k], B = shapes[(k + 1) % shapes.length];
      const size = Math.min(w / 3.6, h / 2.7);
      const turn = Math.sin(time * 0.5) * 0.35, cos = Math.cos(turn), sin = Math.sin(turn);
      buckets.forEach((b) => (b.length = 0));

      for (let i = 0; i < COUNT; i++) {
        const [sx, sy, lag] = seed[i], a = A[i], b = B[i];
        const m = Math.min(1, Math.max(0, (morphT - (i / COUNT) * 0.3 - lag * 0.12) / 0.58));
        const e = m * m * (3 - 2 * m), burst = Math.sin(e * Math.PI);
        const x = a[0] + (b[0] - a[0]) * e + burst * sx * 0.16 + Math.sin(time * 1.4 + a[1] * 3) * 0.012 * (GROUND - a[1]);
        const y = a[1] + (b[1] - a[1]) * e + burst * sy * 0.12;
        const z = a[2] + (b[2] - a[2]) * e;
        const X = x * cos - z * sin, Z = x * sin + z * cos, p = 3 / (3 + Z);
        buckets[(e < 0.5 ? a : b)[3]].push(w / 2 + X * size * p, h / 2 + (y - 0.05 + Z * 0.12) * size * p, (Z < 0 ? 1.8 : 1.2) * p);
      }

      ctx.clearRect(0, 0, w, h);
      buckets.forEach((b, c) => {
        ctx.fillStyle = COLOURS[c];
        ctx.globalAlpha = 0.88;
        for (let i = 0; i < b.length; i += 3) ctx.fillRect(b[i], b[i + 1], b[i + 2], b[i + 2]);
      });
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const restart = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    });
    resize.observe(canvas);
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart(); });
    watch.observe(canvas);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect(); };
  }, [hold, morph]);

  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", minHeight: 420 }} />;
}
