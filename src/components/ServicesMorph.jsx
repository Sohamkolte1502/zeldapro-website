// Services page: one 3D particle shape per service, in the same style as the home hero.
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

const robot = (g) => {
  g.fill(new Path2D("M75 90H225Q255 90 255 120V230Q255 262 225 262H75Q45 262 45 230V120Q45 90 75 90ZM22 145h14v70H22ZM264 145h14v70h-14ZM142 50h16v42h-16Z"));
  g.beginPath(); g.arc(150, 42, 20, 0, TAU); g.fill();
  g.globalCompositeOperation = "destination-out";
  g.beginPath(); g.arc(105, 155, 24, 0, TAU); g.arc(195, 155, 24, 0, TAU); g.fill();
  g.fillRect(100, 212, 100, 20);
};
const laptop = (g) => {
  g.fill(new Path2D("M55 55H245Q260 55 260 70V205H40V70Q40 55 55 55ZM8 218H292Q288 245 262 245H38Q12 245 8 218Z"));
  g.globalCompositeOperation = "destination-out";
  g.fillRect(58, 73, 184, 115);
  g.globalCompositeOperation = "source-over";
  for (const x of [72, 130, 188]) g.fillRect(x, 108, 40, 66);
  g.fillRect(72, 84, 156, 13);
};
const lock = (g) => {
  g.lineWidth = 30;
  g.stroke(new Path2D("M90 145V100C90 20 210 20 210 100V145"));
  g.fill(new Path2D("M70 135H230Q250 135 250 155V265Q250 285 230 285H70Q50 285 50 265V155Q50 135 70 135Z"));
  g.globalCompositeOperation = "destination-out";
  g.beginPath(); g.arc(150, 195, 22, 0, TAU); g.fill();
  g.fillRect(140, 200, 20, 52);
};

function makers() {
  // DNA: two twisting strands joined by rungs
  const dna = () => {
    const rung = Math.random() < 0.3;
    let y = R(), across = Math.random() < 0.5 ? 1 : -1;
    if (rung) { y = Math.round(y * 9) / 9; across = R(); }
    const turn = y * 4.4, thick = rung ? 0.012 : 0.05;
    return [Math.cos(turn) * 0.45 * across + R() * thick, y * 0.98 + R() * thick, Math.sin(turn) * 0.45 * across + R() * thick];
  };
  // Infinity loop: a thick 3D band, the usual DevOps symbol
  const loop = () => {
    const t = Math.random() * TAU, v = Math.random() * TAU, d = 1 + Math.sin(t) ** 2;
    return [(1.2 * Math.cos(t)) / d + 0.11 * Math.cos(v) * R(), (1.2 * Math.sin(t) * Math.cos(t)) / d + 0.13 * Math.sin(v),
      0.2 * Math.sin(t) + 0.11 * Math.cos(v)];
  };
  // [point maker, full spin?]
  return [
    [dna, true],            // AI Strategy & Consulting
    [solid(robot), false],  // Generative & Agentic AI
    [solid(laptop), false], // Application & Platform Development
    [loop, false],          // Cloud, DevOps & Platform
    [solid(lock), false],   // Cybersecurity & Trust
  ];
}

export default function ServicesMorph() {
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
      const tilt = shape.spin ? 0.2 : 0.16;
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
