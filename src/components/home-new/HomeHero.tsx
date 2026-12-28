import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// icon, label, x and y offset from the centre (share of screen), tilt
const cards = [
  ["✳", "AI Strategy", -0.36, -0.29, -10],
  ["⌘", "Agentic AI", 0.35, -0.3, 9],
  ["◉", "Data Engineering", -0.39, 0.04, 6],
  ["☁", "Cloud & DevOps", 0.39, 0.06, -7],
  ["⌁", "IoT Systems", -0.28, 0.32, -5],
  ["⬡", "Cybersecurity", 0.29, 0.33, 8],
] as const;

const css = `
.sx { position: relative; height: 420vh; background: #fff; }
.sx-stage { position: sticky; top: 0; height: 100vh; overflow: hidden;
  background: radial-gradient(circle at 50% 50%, #fff 20%, #eef8f5 100%); }
.sx canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.sx-text { position: absolute; left: 50%; top: 50%; width: min(760px, 90%); text-align: center;
  color: #0b1f2e; opacity: 0; visibility: hidden;
  text-shadow: 0 0 18px #fff, 0 0 30px #fff, 0 0 40px #fff; }
.sx-text h1 { margin: 0; font-size: clamp(42px, 6vw, 92px); line-height: 1.02; letter-spacing: -.035em; }
.sx-text h1 span { color: #087f75; }
.sx-text h2 { margin: 0; font-size: clamp(24px, 2.6vw, 40px); line-height: 1.35; font-weight: 600; }
.sx-text small { display: block; margin-bottom: 18px; color: #087f75; font-size: 14px;
  font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.sx-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; margin-top: 30px; }
.sx-actions a { padding: 15px 26px; border-radius: 12px; border: 1px solid #087f75; background: #fff;
  color: #087f75; font-weight: 700; text-decoration: none; text-shadow: none; }
.sx-actions a:first-child { background: #087f75; color: #fff; }
.sx-card { position: absolute; left: 50%; top: 50%; width: 190px; padding: 18px; opacity: 0;
  border-radius: 18px; background: #fff; border: 1px solid #e3ecef; color: #0b1f2e; font-weight: 700;
  box-shadow: 0 24px 50px rgba(11,31,46,.12); }
.sx-card i { display: grid; place-items: center; width: 46px; height: 46px; margin-bottom: 34px;
  border-radius: 12px; background: #e6f6f2; color: #087f75; font-style: normal; font-size: 22px; }
@media (max-width: 700px) { .sx-card { width: 124px; padding: 10px; font-size: 12px; }
  .sx-card i { width: 32px; height: 32px; margin-bottom: 8px; font-size: 16px; } }
`;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const canvas = el.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    const texts = el.querySelectorAll<HTMLElement>(".sx-text");
    const boxes = el.querySelectorAll<HTMLElement>(".sx-card");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from({ length: 3600 }, () => {
      const y = Math.random() * 2 - 1, a = Math.random() * 6.283;
      const r = Math.sqrt(1 - y * y), d = 0.94 + Math.random() * 0.1;
      return [Math.cos(a) * r * d, y * d, Math.sin(a) * r * d, 1 + Math.random() * 3];
    });
    const start = performance.now();
    let frame = 0;

    const show = (node: HTMLElement, o: number) => {
      node.style.opacity = String(o);
      node.style.visibility = o > 0.01 ? "visible" : "hidden";
      node.style.transform = `translate(-50%, calc(-50% + ${(1 - o) * 30}px))`;
    };

    const draw = (now: number) => {
      const rect = el.getBoundingClientRect();
      const p = clamp(-rect.top / (rect.height - window.innerHeight));
      let t = (now - start) / 1000;
      if (still || p > 0.03) t = Math.max(t, 6); // skip the intro once scrolling
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = w * ratio;
        canvas.height = h * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const form = ease(0, 2, t);
      const R = Math.min(w * 0.42, h * 0.4) * (1 + p * 0.18);
      const spin = (still ? 0 : (now - start) / 9000) + p * 3;
      const cos = Math.cos(spin), sin = Math.sin(spin);
      for (const [x, y, z, far] of dots) {
        const spread = 1 + (1 - form) * far;
        const rx = x * cos - z * sin, depth = (x * sin + z * cos + 1) / 2;
        ctx.fillStyle = `rgba(${far > 3.5 ? "20,184,166" : "11,75,85"},${0.12 + depth * 0.68})`;
        const size = 0.8 + depth * 1.7;
        ctx.fillRect(w / 2 + rx * R * spread, h / 2 + y * R * spread, size, size);
      }

      show(texts[0], ease(0.2, 0.8, t) * (1 - ease(1.6, 2.1, t)));
      show(texts[1], ease(2.3, 3.1, t) * (1 - ease(0.14, 0.28, p)));
      show(texts[2], ease(0.3, 0.42, p) * (1 - ease(0.56, 0.66, p)));
      show(texts[3], ease(0.69, 0.82, p));

      // Cards burst out of the sphere, then drift outward as you scroll
      const out = ease(1.7, 3.2, t), small = w < 700;
      boxes.forEach((box, i) => {
        const [, , x, y, turn] = cards[i];
        const push = out * (1 + p * 0.12);
        const bob = still ? 0 : Math.sin(now / 1100 + i * 2) * 9;
        const px = x * (small ? 0.82 : 1) * w * push;
        const py = y * (small ? 1.18 : 1) * h * push + bob - p * 30 * (i % 3);
        box.style.opacity = String(out);
        box.style.transform = `translate(-50%, -50%) translate(${px}px, ${py}px) perspective(800px) ` +
          `rotateY(${-x * 45}deg) rotate(${turn * (1 - p)}deg) scale(${0.3 + out * 0.7})`;
      });
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="sx" ref={root}>
      <style>{css}</style>
      <div className="sx-stage">
        <canvas aria-hidden="true" />
        {cards.map(([icon, label]) => (
          <div className="sx-card" key={label}><i aria-hidden="true">{icon}</i>{label}</div>
        ))}
        <div className="sx-text"><h2>Welcome to the<br />intelligent enterprise</h2></div>
        <div className="sx-text">
          <h1>Engineering<br /><span>Intelligence</span></h1>
          <h2>for a smarter enterprise</h2>
        </div>
        <div className="sx-text">
          <small>AI that works for your business</small>
          <h2>We help enterprises harness AI, modern software engineering and connected technologies to transform operations.</h2>
        </div>
        <div className="sx-text">
          <h2>Unlock new possibilities and build lasting advantage, from first idea to ongoing support.</h2>
          <div className="sx-actions">
            <Link to="/contact">Talk to our experts ↗</Link>
            <Link to="/services">Explore our services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
