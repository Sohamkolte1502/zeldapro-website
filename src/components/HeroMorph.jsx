// Dense 3D particle shapes that swirl from one into the next. Fills its parent.
import { useEffect, useRef } from "react";

const HOLD = 2.6, MORPH = 1.8, COUNT = 7000;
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
const word = (text, size) => (g) => {
  g.font = `900 ${size}px Arial, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 150, 155);
};
const shield = (g) => {
  g.fill(new Path2D("M150 12 270 58V142C270 214 220 268 150 292C80 268 30 214 30 142V58Z"));
  g.globalCompositeOperation = "destination-out";
  g.lineWidth = 26; g.lineCap = "round";
  g.stroke(new Path2D("M95 148l40 40 76-82"));
};

function makers() {
  const torus = () => {
    const u = Math.random() * TAU, v = Math.random() * TAU, r = 0.72 + 0.26 * Math.cos(v);
    return [r * Math.cos(u), r * Math.sin(u), 0.26 * Math.sin(v)];
  };
  const database = () => {
    const level = (Math.random() * 3) | 0, a = Math.random() * TAU, lid = Math.random() < 0.35;
    const r = lid ? 0.62 * Math.sqrt(Math.random()) : 0.62;
    const y = (level - 1) * 0.56 + (lid ? -0.2 : R() * 0.2);
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };
  const ribbon = () => {
    const x = R(), s = R() * 0.3, twist = x * 4.2;
    return [x * 1.25, Math.sin(x * 3.2) * 0.3 + s * Math.cos(twist), s * Math.sin(twist)];
  };
  const globe = () => {
    let a = Math.random() * TAU, y = R();
    if (Math.random() < 0.55) { // latitude and longitude bands
      if (Math.random() < 0.5) y = Math.round(y * 4) / 4.4;
      else a = (Math.round(a / (TAU / 12)) * TAU) / 12;
    }
    const r = Math.sqrt(1 - y * y);
    return [r * Math.cos(a) * 0.95, y * 0.95, r * Math.sin(a) * 0.95];
  };
  // [point maker, full spin?]
  return [
    [solid(word("AI", 190)), false],
    [database, false],
    [torus, true],
    [ribbon, false],
    [globe, true],
    [solid(shield), false],
    [solid(word("Z", 280)), false],
  ];
}

export default function HeroMorph() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = makers().map(([make, spin]) => ({ spin, pts: Array.from({ length: COUNT }, make) }));
    const seed = Array.from({ length: COUNT }, () => [R(), R(), R(), Math.random()]);
    const colours = ["#f4f7ff", "#9dbbff", "#5d8bff", "#ff5a73", "#ff9aa6"];
    const buckets = colours.map(() => []);
    let w = 0, h = 0, frame = 0, time = 0, last = 0, visible = true;

    const view = (shape, x, y, z) => {
      const a = shape.spin ? time * 0.7 : Math.sin(time * 0.8) * 0.45;
      const tilt = shape.spin ? 0.7 : 0.16;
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
