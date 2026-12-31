// Closing banner: question mark, light bulb, handshake.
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

const SHAPES = [
  // Question mark: the challenge
  [["S", "M92 95C92 25 210 25 210 95C210 150 150 148 150 205", 40], ["F", dot(150, 265, 26)]],
  // Light bulb: the idea
  [["F", "M150 45C95 45 65 85 65 128C65 165 100 180 108 215H192C200 180 235 165 235 128C235 85 205 45 150 45Z"],
   ["F", "M112 227H188V245H112ZM118 255H182V273H118ZM133 282H167V295H133Z"],
   ["L", "M128 210V150L150 130 172 150V210", 10], ["S", "M150 5V22M40 45 55 58M260 45 245 58M15 128H38M262 128H285", 13]],
  // Handshake: working together
  [["F", "M0 85 45 70 80 180 32 198ZM300 85 255 70 220 180 268 198Z"],
   ["F", "M55 90 110 75 150 92 190 75 245 90 222 172 196 186C200 205 178 216 166 204C164 224 140 230 128 214C118 226 96 220 98 202C82 206 72 188 82 176Z"],
   ["L", "M150 92 112 128C100 145 122 162 140 148L165 126 222 172", 10],
   ["L", "M196 186 170 162M166 204 144 184M128 214 114 200", 8]],
];

export default function CtaMorph() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = SHAPES.map((ops) => ({ pts: Array.from({ length: COUNT }, solid(icon(ops))) }));
    const seed = Array.from({ length: COUNT }, () => [R(), R(), R(), Math.random()]);
    const colours = ["#ffffff", "#c8d9ff", "#8fb0ff", "#ff8095", "#ffb8c2"];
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

  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", minHeight: 360 }} />;
}
