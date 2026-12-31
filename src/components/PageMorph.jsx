// 3D particle shapes for inner pages: <PageMorph set="ai|industries|software|innovation" />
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

const SETS = {
  ai: [
    // Generative AI: chat bubble with a sparkle
    [["F", "M45 55H255Q285 55 285 85V195Q285 225 255 225H130L70 275V225H45Q15 225 15 195V85Q15 55 45 55Z"],
     ["H", "M150 80Q160 130 210 140Q160 150 150 200Q140 150 90 140Q140 130 150 80Z"]],
    // Agentic workflows: start, decision, two actions
    [["F", dot(150, 42, 36) + "M150 108 202 153 150 198 98 153ZM18 225H112V290H18ZM188 225H282V290H188Z"],
     ["S", "M150 78V108M98 153H65V225M202 153H235V225", 14]],
    // Predictive: rising chart with an arrow
    [["F", "M25 200H75V280H25ZM105 160H155V280H105ZM185 120H235V280H185Z"],
     ["S", "M30 140 110 85 160 105 260 30"], ["S", "M205 28H265V88"]],
    // Computer vision: eye in a scanning frame
    [["S", "M20 80V30H75M225 30H280V80M280 220V270H225M75 270H20V220"],
     ["F", "M45 150Q150 45 255 150Q150 255 45 150Z"], ["H", dot(150, 150, 44)], ["F", dot(150, 150, 22)]],
    // Industrial & IoT: robotic arm
    [["F", "M40 255H170V290H40Z" + dot(105, 225, 32) + dot(75, 110, 30) + dot(205, 70, 27)],
     ["S", "M105 225 75 110 205 70", 34], ["S", "M205 70 255 130", 26], ["S", "M255 130 225 165M255 130 285 168", 16]],
    // AI-enabled products: phone with an app screen
    [["F", "M90 10H210Q235 10 235 35V265Q235 290 210 290H90Q65 290 65 265V35Q65 10 90 10Z"],
     ["H", "M82 45H218V240H82Z"], ["F", "M98 62H202V122H98ZM98 138H142V182H98ZM158 138H202V182H158ZM98 198H202V222H98Z"],
     ["H", dot(150, 265, 11)]],
  ],
  industries: [
    // Healthcare: heart with a pulse line
    [["F", "M150 275C40 200 10 145 25 90C45 30 120 25 150 80C180 25 255 30 275 90C290 145 260 200 150 275Z"],
     ["L", "M20 150H95L120 100 160 205 188 135 205 150H285", 17]],
    // Banking: building with pillars
    [["F", "M150 15 285 90V110H15V90ZM40 125H75V225H40ZM101 125H136V225H101ZM164 125H199V225H164ZM225 125H260V225H225ZM25 238H275V260H25ZM10 268H290V290H10Z"],
     ["H", dot(150, 75, 16)]],
    // Manufacturing: factory with chimneys
    [["F", "M20 280V150L90 190V150L160 190V150L230 190V40H275V280Z"], ["F", dot(215, 22, 16) + dot(182, 45, 20) + dot(145, 55, 14)],
     ["H", "M50 215H85V245H50ZM120 215H155V245H120ZM190 215H225V245H190Z"]],
    // Logistics: delivery truck
    [["F", "M10 70H180V215H10ZM192 115H245L290 165V215H192Z"], ["H", "M208 130H238L265 162H208Z" + dot(70, 220, 40) + dot(230, 220, 40)],
     ["F", dot(70, 220, 30) + dot(230, 220, 30)], ["H", dot(70, 220, 11) + dot(230, 220, 11)]],
    // Retail: shopping cart
    [["S", "M15 40H55L95 200H235"], ["F", "M70 75H285L250 175H95Z"], ["F", dot(110, 255, 25) + dot(225, 255, 25)],
     ["L", "M135 85V165M180 85V165M225 85V165", 10]],
    // Energy: lightning bolt
    [["F", "M180 5 55 170H135L105 295 250 115H165L215 5Z"]],
    // Technology & Telecom: signal tower
    [["S", "M95 285 150 110 205 285M118 215H182M118 215 176 268M182 215 124 268", 15], ["F", dot(150, 90, 24)],
     ["S", "M95 135Q65 90 95 45M205 135Q235 90 205 45M58 165Q5 90 58 15M242 165Q295 90 242 15", 17]],
    // Public Sector & Education: graduation cap
    [["F", "M150 40 295 110 150 180 5 110Z"], ["F", "M65 160 150 200 235 160V230Q150 290 65 230Z"],
     ["S", "M270 125V220", 11], ["F", "M258 215H282L292 265H248Z"]],
  ],
  software: [
    // Code brackets </>
    [["S", "M105 68 L62 150 L105 232", 34],
     ["S", "M195 68 L238 150 L195 232", 34],
     ["S", "M184 62 L116 238", 28]],
    // Two meshing gears
    [["F", dot(106, 158, 48) + dot(194, 158, 48)],
     ["H", dot(106, 158, 20) + dot(194, 158, 20)],
     ["S", "M106 110v22M106 184v22M58 158h22M132 158h22M74 122l20 20M118 186l20 20M74 194l20-20M118 132l20-20", 20],
     ["S", "M194 110v22M194 184v22M146 158h22M220 158h22M162 122l20 20M206 186l20 20M162 194l20-20M206 132l20-20", 20]],
    // Cloud upload / releases
    [["F", "M52 172C52 128 88 108 125 112C138 78 178 68 210 88C252 92 272 128 268 168C268 208 228 232 158 234C88 236 52 210 52 172Z"],
     ["F", "M138 42H162V118H195L150 172L105 118H138Z"]],
    // Puzzle piece — integrations & APIs
    [["F", "M68 105H118V82C118 54 158 54 158 82V105H232V172C202 172 202 212 150 212C98 212 98 172 68 172Z"],
     ["F", "M118 82V56C118 38 138 38 138 56V82"]],
    // Git branch — version control
    [["S", "M150 32V268", 18],
     ["S", "M150 92H240", 18],
     ["S", "M150 182H60", 18],
     ["F", dot(150, 32, 26) + dot(240, 92, 26) + dot(60, 182, 26) + dot(150, 268, 22)]],
    // Stacked layers — architecture
    [["F", "M30 202L268 178L248 248L10 272Z"],
     ["F", "M42 148L280 124L260 194L22 218Z"],
     ["F", "M54 94L292 70L272 140L34 164Z"]],
  ],
  innovation: [
    // Light bulb
    [["F", "M150 16C86 16 44 68 44 128C44 170 68 202 98 222V244H202V222C232 202 256 170 256 128C256 68 214 16 150 16Z"],
     ["F", "M108 244H192V262H108ZM118 262H182V276H118ZM128 276H172V290H128Z"],
     ["L", "M150 72V158M118 96Q150 128 182 96", 14]],
    // Rocket
    [["F", "M150 10C190 52 212 112 212 172H88C88 112 110 52 150 10Z"],
     ["F", "M88 172H212V214H88Z"],
     ["F", "M88 172L42 236L88 214ZM212 172L258 236L212 214Z"],
     ["F", "M118 214L150 292L182 214Z"],
     ["H", dot(150, 118, 24)]],
    // Lab flask — research
    [["F", "M128 18H172V86L254 250Q266 284 232 284H68Q34 284 46 250L128 86Z"],
     ["H", "M140 30H160V90L236 248H64L140 90Z"],
     ["F", "M78 198H222L240 252H60Z"]],
    // Atom
    [["S", "M40 150C70 58 230 58 260 150C230 242 70 242 40 150", 22],
     ["S", "M150 38C242 68 242 232 150 262C58 232 58 68 150 38", 22],
     ["S", "M68 68C178 36 264 122 232 232C122 264 36 178 68 68", 22],
     ["S", "M232 68C264 178 178 264 68 232C36 122 122 36 232 68", 22],
     ["F", dot(150, 150, 28)]],
    // Compass — discovery
    [["F", dot(150, 150, 128)],
     ["H", dot(150, 150, 96)],
     ["S", "M150 24V50M150 250V276M24 150H50M250 150H276", 14],
     ["F", "M150 52L170 150L150 248L130 150Z"],
     ["F", "M52 150L150 130L248 150L150 170Z"],
     ["F", dot(150, 150, 14)]],
    // Telescope
    [["F", "M42 98L214 50L234 96L62 144Z"],
     ["F", "M214 42L274 26L294 74L234 90Z"],
     ["F", "M42 104L18 116L34 152L62 140Z"],
     ["S", "M148 132L112 272M148 132L184 272M148 132V272", 20],
     ["F", "M100 262H196V284H100Z"]],
  ],
};

export default function PageMorph({ set = "ai" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = SETS[set].map((ops) => ({ pts: Array.from({ length: COUNT }, solid(icon(ops))) }));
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
  }, [set]);

  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", minHeight: 420 }} />;
}
