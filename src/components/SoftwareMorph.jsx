// Software page: code, app window, platform layers, puzzle pieces and growing cubes.
import { useEffect, useRef } from "react";

const HOLD = 2.2, MORPH = 1.5, COUNT = 7000;
const R = () => Math.random() * 2 - 1;
const TAU = Math.PI * 2;

// Solid letters and icons: random dots inside a 2D path, given some depth
function solid(draw, depth = 0.16) {
  const c = document.createElement("canvas");
  c.width = c.height = 300;
  const g = c.getContext("2d", { willReadFrequently: true });
  draw(g);
  const data = g.getImageData(0, 0, 300, 300).data, inside = [];
  for (let i = 0; i < 90000; i++) if (data[i * 4 + 3] > 128) inside.push(i);
  return () => {
    const i = inside[(Math.random() * inside.length) | 0];
    return [((i % 300) + Math.random() - 150) / 150, (Math.floor(i / 300) + Math.random() - 150) / 150, R() * depth];
  };
}
// Icons on a 300 x 300 canvas. F = filled, S = thick stroke, H = cut a filled hole, L = cut a line
const icon = (ops) => (g) => {
  g.lineCap = "round"; g.lineJoin = "round";
  ops.forEach(([kind, d, width = 22]) => {
    g.globalCompositeOperation = kind === "H" || kind === "L" ? "destination-out" : "source-over";
    g.lineWidth = width;
    const path = new Path2D(d);
    if (kind === "F" || kind === "H") g.fill(path); else g.stroke(path);
  });
};
const dot = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

// 3D makers: stacked platform layers and three cubes of growing size
const layers = () => {
  const level = (Math.random() * 3) | 0, edge = Math.random() < 0.4;
  let u = R(), v = R();
  if (edge) { if (Math.random() < 0.5) u = Math.sign(u); else v = Math.sign(v); }
  const x = u * 0.6, z = v * 0.6, c = Math.cos(0.78), n = Math.sin(0.78);
  const X = x * c - z * n, Z = x * n + z * c;
  return [X, (level - 1) * 0.5 - Z * 0.36 + (edge ? Math.random() * 0.06 : 0), Z * 0.6];
};
const CUBES = [[-0.82, 0.16], [-0.28, 0.27], [0.55, 0.43]]; // centre x, half size
const cubes = () => {
  const roll = Math.random(), [cx, h] = CUBES[roll < 0.17 ? 0 : roll < 0.46 ? 1 : 2];
  const p = [R(), R(), R()], axis = (Math.random() * 3) | 0;
  p[axis] = Math.sign(p[axis]) || 1; // on a face
  if (Math.random() < 0.55) { const other = (axis + 1 + ((Math.random() * 2) | 0)) % 3; p[other] = Math.sign(p[other]) || 1; } // on an edge
  return [cx + p[0] * h, 0.55 - h + p[1] * h, p[2] * h];
};

const SHAPES = [
  // Custom software: code brackets
  () => solid(icon([["S", "M85 80 25 150l60 70M215 80l60 70-60 70M170 55 130 245", 28]])),
  // Modern applications: app window
  () => solid(icon([["F", "M25 35H275Q290 35 290 50V250Q290 265 275 265H25Q10 265 10 250V50Q10 35 25 35Z"],
    ["H", "M24 88H276V251H24Z" + dot(40, 62, 9) + dot(70, 62, 9) + dot(100, 62, 9)],
    ["F", "M40 104H105V235H40ZM122 104H260V160H122ZM122 176H183V235H122ZM199 176H260V235H199Z"]])),
  // Platforms: stacked layers
  () => layers,
  // Integration: two puzzle pieces joining
  () => solid(icon([["F", "M5 75H105V122C102 98 160 98 160 150C160 202 102 202 105 178V225H5Z"],
    ["F", "M180 75H295V225H180V178C177 202 235 202 235 150C235 98 177 98 180 122Z"]])),
  // Scale and adaptability: growing cubes
  () => cubes,
];

export default function SoftwareMorph() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = SHAPES.map((make) => ({ pts: Array.from({ length: COUNT }, make()) }));
    const seed = Array.from({ length: COUNT }, () => [R(), R(), R(), Math.random()]);
    const colours = ["#f4f7ff", "#9dbbff", "#5d8bff", "#ff5a73", "#ff9aa6"];
    const buckets = colours.map(() => []);
    let w = 0, h = 0, frame = 0, time = 0, last = 0, visible = true;

    const view = (shape, x, y, z) => {
      const a = Math.sin(time * 0.8) * 0.45;
      const tilt = 0.16;
      const X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a);
      return [X, y * Math.cos(tilt) - Z * Math.sin(tilt), y * Math.sin(tilt) + Z * Math.cos(tilt)];
    };

    const draw = (now) => {
      time += Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      const step = HOLD + MORPH;
      const k = still ? 0 : Math.floor(time / step) % shapes.length;
      const morph = still ? 0 : Math.max(0, ((time % step) - HOLD) / MORPH);
      const A = shapes[k], B = shapes[(k + 1) % shapes.length];
      const size = Math.min(w * 0.36, h * 0.42);
      buckets.forEach((b) => (b.length = 0));

      for (let i = 0; i < COUNT; i++) {
        const [sx, sy, sz, lag] = seed[i];
        const m = Math.min(1, Math.max(0, (morph - lag * 0.35) / 0.65));
        const e = m * m * (3 - 2 * m);
        const a = view(A, ...A.pts[i]), b = e > 0 ? view(B, ...B.pts[i]) : a;
        const burst = Math.sin(e * Math.PI), swirl = e * 7 + lag * TAU;
        const x = a[0] + (b[0] - a[0]) * e + burst * (sx * 0.22 + Math.cos(swirl) * 0.16);
        const y = a[1] + (b[1] - a[1]) * e + burst * (sy * 0.22 + Math.sin(swirl) * 0.16);
        const z = a[2] + (b[2] - a[2]) * e + burst * sz * 0.4;
        const p = 3 / (3 + z);
        // A band of colour sweeps across the shape
        const wave = Math.sin(x * 2.4 - time * 1.7 + y);
        const c = wave > 0.82 ? 3 : wave > 0.6 ? 4 : wave < -0.7 ? 2 : lag > 0.55 ? 1 : 0;
        buckets[c].push(w / 2 + x * size * p, h / 2 + y * size * p, (z < 0 ? 1.7 : 1.1) * p);
      }

      ctx.clearRect(0, 0, w, h);
      buckets.forEach((b, c) => {
        ctx.fillStyle = colours[c];
        ctx.globalAlpha = 0.85;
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
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", minHeight: 420 }} />;
}
