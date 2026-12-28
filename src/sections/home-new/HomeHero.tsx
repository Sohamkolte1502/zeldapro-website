import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// Local ../../assets/hero/*.jpg not on disk yet — Unsplash stand-ins until files are added.
const heroPopImages = [
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=520&h=260&q=80",
  "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=520&h=260&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=520&h=260&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=520&h=260&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=520&h=260&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=520&h=260&q=80",
] as const;

// class, x and y offset from the centre (share of screen), tilt
const cards = [
  ["panel", -0.35, -0.23, 0],
  ["panel", 0.35, -0.23, 0],
  ["panel", -0.38, 0.04, 0],
  ["panel", 0.38, 0.04, 0],
  ["panel", -0.33, 0.3, 0],
  ["panel", 0.33, 0.3, 0],
] as const;

const cardCopy = [
  { icon: "✳", title: "AI Strategy", desc: "Readiness, use cases and governance", popUp: false },
  { icon: "⌘", title: "Agentic AI", desc: "Enterprise assistants and agents", popUp: false },
  { icon: "◉", title: "Data Engineering", desc: "Pipelines, platforms and analytics", popUp: true },
  { icon: "☁", title: "Cloud & DevOps", desc: "Cloud-native platforms and CI/CD", popUp: true },
  { icon: "⌁", title: "IoT Systems", desc: "Connected devices and edge solutions", popUp: true },
  { icon: "⬡", title: "Cybersecurity", desc: "Secure architecture and resilience", popUp: true },
] as const;

const hues = "150,190,255";

const css = `
.sx { position: relative; height: 600vh; background: #fff; }
.sx-stage { position: sticky; top: 0; height: 100vh; overflow: hidden;
  background: radial-gradient(circle at 50% 50%, #fff 20%, #eef1f7 100%); }
.sx canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.sx-text { position: absolute; left: 50%; top: 50%; width: min(760px, 90%); text-align: center;
  color: #0b1630; opacity: 0; visibility: hidden;
  text-shadow: 0 0 18px #fff, 0 0 30px #fff, 0 0 40px #fff; }
.sx-text h1 { margin: 0; font-size: clamp(36px, 5vw, 76px); line-height: 1.02; letter-spacing: -.035em; }
.sx-text h1 span { color: #a8172f; }
.sx-text h2 { margin: 0; font-size: clamp(24px, 2.6vw, 40px); line-height: 1.35; font-weight: 600; }
.sx-text small { display: block; margin-bottom: 18px; color: #a8172f; font-size: 14px;
  font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.sx-text p { max-width: 520px; margin: 18px auto 0; font-size: 18px; line-height: 1.6; color: #46536b; }
.sx-hint { display: block; margin-top: 26px; font-size: 13px; color: #6b778c; }
.sx-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; margin-top: 30px; }
.sx-actions a { padding: 15px 26px; border-radius: 12px; border: 1px solid #a8172f; background: #fff;
  color: #a8172f; font-weight: 700; text-decoration: none; text-shadow: none; }
.sx-actions a:first-child { background: #a8172f; color: #fff; }
.sx-card { position: absolute; left: 50%; top: 50%; opacity: 0; padding: 16px 18px; color: #0b1630;
  border-radius: 16px; background: rgba(255,255,255,.96); border: 1px solid #dfe4ee;
  box-shadow: 3px 4px 0 #d5dbe8, 0 30px 60px rgba(11,22,48,.16); }
.sx-card b, .sx-card small { display: block; }
.sx-card small { margin-top: 6px; font-size: 11px; letter-spacing: .05em; opacity: .65; }
.sx-title h1 { font-weight: 500; }
.sx, .sx .sx-stage { background: #060d22; }
.sx .sx-stage { background: radial-gradient(circle at 50% 50%, #132552, #060d22 70%); }
.sx .sx-text { color: #fff; text-shadow: 0 2px 24px #060d22; }
.sx .sx-text p, .sx .sx-title small { color: #e3e9f7; }
.sx .sx-text h1 span, .sx .sx-text > small { color: #ff5a6e; }
.sx .sx-card { border: 1px solid rgba(255,255,255,.25); box-shadow: 0 30px 70px rgba(0,0,0,.55); }
.sx .sx-card.panel { width: clamp(180px, 16vw, 250px); padding: 20px; border-radius: 14px; color: #fff; background: rgba(20,38,82,.82); border: 1px solid rgba(150,185,255,.22); box-shadow: 0 20px 45px rgba(0,0,0,.35); }
.sx .panel i { display: grid; place-items: center; width: 38px; height: 38px; margin-bottom: 16px; border-radius: 10px; background: rgba(255,255,255,.08); color: #ff6b7d; font-style: normal; }
.sx .panel b { font-size: 16px; }
.sx .panel small { font-size: 12px; line-height: 1.5; color: #b7c4e0; opacity: 1; }
.sx .sx-title h1, .sx .sx-title small { text-align: center; }
.sx .sx-title h1 span { padding-left: 0; }
@media (max-width: 700px) { .sx .sx-card.panel { width: 130px; padding: 10px; } .sx .panel small { display: none; } }
.sx, .sx .sx-stage { background: #f5f8ff; }
.sx .sx-stage { background: radial-gradient(ellipse 55% 60% at 10% 95%, rgba(224,40,75,.14), transparent 70%), radial-gradient(ellipse 55% 60% at 92% 5%, rgba(47,103,214,.18), transparent 70%), radial-gradient(circle at 50% 48%, #fff, #eef3fd 75%); }
.sx .sx-text { color: #0b1630; text-shadow: 0 0 24px #fff; }
.sx .sx-text p { color: #46536b; }
.sx .sx-text h1 span { display: block; width: fit-content; margin: 0 auto; padding: 0 .04em .12em; background: linear-gradient(90deg, #c0173a, #d8435f 45%, #2f67d6); -webkit-background-clip: text; background-clip: text; color: transparent; text-shadow: none; }
.sx .sx-actions a:last-child { background: #fff; border-color: #c9d4ea; color: #0b1630; }
.sx .sx-card.panel { display: flex; align-items: center; gap: 12px; width: auto; white-space: nowrap; padding: 10px 24px 10px 10px; border-radius: 99px; z-index: 3; cursor: pointer; color: #0b1630; background: rgba(255,255,255,.6); border: 1px solid #fff; backdrop-filter: blur(16px); box-shadow: 0 16px 36px rgba(30,60,120,.16); }
.sx .sx-card.panel:hover, .sx .sx-card.panel:focus { z-index: 5; background: #fff; outline: none; box-shadow: 0 22px 48px rgba(47,103,214,.3); }
.sx .sx-card i { display: grid; place-items: center; width: 44px; height: 44px; margin: 0; border-radius: 50%; font-style: normal; color: #fff; background: linear-gradient(135deg, #e0284b, #2f67d6); }
.sx .sx-card .pop { position: absolute; left: 50%; top: calc(100% + 12px); width: 260px; padding: 8px 8px 14px; border-radius: 16px; background: #fff; border-top: 3px solid #c0173a; box-shadow: 0 20px 44px rgba(30,60,120,.25); color: #46536b; font-size: 13px; font-weight: 500; line-height: 1.55; white-space: normal; text-align: left; opacity: 0; visibility: hidden; pointer-events: none; transform: translate(-50%, -6px); transition: .25s; }
.sx .sx-card .pop.up { top: auto; bottom: calc(100% + 12px); }
.sx .sx-card .pop img { display: block; width: 100%; height: 130px; object-fit: cover; border-radius: 10px; margin: 0 0 10px; }
.sx .sx-card:hover .pop, .sx .sx-card:focus .pop { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
@media (max-width: 700px) { .sx .sx-card.panel { padding: 6px 12px 6px 6px; font-size: 11px; } .sx .sx-card i { width: 28px; height: 28px; } .sx .sx-card .pop { width: 170px; } .sx .sx-card .pop img { height: 80px; } }
.sx .sx-text { color: #fff; text-shadow: 0 2px 20px rgba(7,16,42,.9); }
.sx .sx-text p { color: #dbe4fa; }
.sx .sx-text h1 span { background-image: linear-gradient(90deg, #ff4d66, #ff9aa8 45%, #8db4ff); text-shadow: none; }
.sx .sx-actions a:last-child { background: rgba(255,255,255,.12); border-color: rgba(255,255,255,.5); color: #fff; }
.sx .sx-stage { background: radial-gradient(circle at 50% 50%, #17306b, #0a1538 45%, #050b1e 80%); }
.sx .sx-card.panel { color: #fff; background: rgba(255,255,255,.08); border-color: rgba(150,185,255,.35); box-shadow: 0 0 30px rgba(70,120,255,.22); }
.sx .sx-card.panel:hover, .sx .sx-card.panel:focus { background: rgba(255,255,255,.18); }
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
    // Each card: when it starts forming (seconds), then its dust particles
    const begins = [2.8, 4, 5, 6, 6.8, 7.6];
    const dust = cards.map(() => Array.from({ length: 1400 }, () => ({
      u: Math.random(), v: Math.random(), a: Math.random() * 6.283,
      r: 0.55 + Math.random() * 0.45, bend: Math.random() - 0.5, lag: Math.random() * 0.25,
    })));
    let frame = 0, t = 0, p = 0, last = performance.now();

    const show = (node: HTMLElement, o: number, y: number) => {
      node.style.opacity = String(o);
      node.style.visibility = o > 0.01 ? "visible" : "hidden";
      node.style.transform = `translate(-50%, calc(-50% + ${y}px))`;
    };

    let hot = -1, mx = -999, my = -999;
    const push = dots.map(() => [0, 0]);
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    };
    window.addEventListener("pointermove", move);
    boxes.forEach((box, i) => {
      box.onpointerenter = box.onfocus = () => (hot = i);
      box.onpointerleave = box.onblur = () => (hot = -1);
    });

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const rect = el.getBoundingClientRect();
      const goal = clamp(-rect.top / (rect.height - window.innerHeight));
      p += (goal - p) * (1 - Math.exp(-dt * 4)); // smooth, weighted scrolling
      t += dt * (goal > 0.03 ? 3 : 1); // finish the intro sooner if the visitor scrolls
      if (still) t = 20;

      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = w * ratio;
        canvas.height = h * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const form = ease(0, 3, t);
      const R = Math.min(w * 0.42, h * 0.42) * (1 + p * 0.1);
      const spin = (still ? 0 : now / 2000) + p * 2;
      const cos = Math.cos(spin), sin = Math.sin(spin);
      let ax = 0, ay = 0;
      if (hot >= 0) {
        const c = boxes[hot].getBoundingClientRect(), o = canvas.getBoundingClientRect();
        const dx = c.left + c.width / 2 - o.left - w / 2, dy = c.top + c.height / 2 - o.top - h / 2;
        const len = Math.hypot(dx, dy) || 1;
        ax = dx / len; ay = dy / len;
      }
      for (let n = 0; n < dots.length; n++) {
        const [x, y, z, far] = dots[n];
        const spread = 1 + (1 - form) * far * 0.4;
        const rx = x * cos - z * sin, depth = (x * sin + z * cos + 1) / 2;
        let px = w / 2 + rx * R * spread, py = h / 2 + y * R * spread;
        const dx = px - mx, dy = py - my, dist = Math.hypot(dx, dy);
        const force = !still && dist < 120 ? (1 - dist / 120) * 46 : 0;
        push[n][0] += ((dist ? dx / dist : 0) * force - push[n][0]) * 0.08;
        push[n][1] += ((dist ? dy / dist : 0) * force - push[n][1]) * 0.08;
        px += push[n][0]; py += push[n][1];
        const lit = hot >= 0 && rx * ax + y * ay > 0.62;
        const alpha = (0.28 + depth * 0.72) * form * (hot >= 0 && !lit ? 0.3 : 1);
        ctx.fillStyle = lit ? `rgba(255,255,255,${0.5 + depth * 0.5})`
          : `rgba(${far > 3.5 ? "255,110,130" : "215,230,255"},${alpha})`;
        const size = (1.1 + depth * 1.9) * (lit ? 1.6 : 1);
        ctx.fillRect(px, py, size, size);
      }

      const small = w < 700;
      boxes.forEach((box, i) => {
        const [, x, y, turn] = cards[i];
        const k = clamp((t - begins[i]) / 3.6); // 0 to 1 over 3.6 seconds
        const bob = still ? 0 : Math.sin(now / 1800 + i * 2) * 7 * ease(0.8, 1, k);
        const cx = w / 2 + x * w * (small ? 0.82 : 1) * (1 + p * 0.05);
        const cy = h / 2 + y * h * (small ? 1.18 : 1) + bob;
        const bw = box.offsetWidth, bh = box.offsetHeight;

        const on = ease(0.7, 1, k);
        if (on > 0) {
          const angle = Math.atan2(cy - h / 2, cx - w / 2);
          const x0 = w / 2 + Math.cos(angle) * R * 0.95, y0 = h / 2 + Math.sin(angle) * R * 0.95;
          const edge = 1 - Math.min(bw / 2 / Math.abs(cx - x0 || 1), bh / 2 / Math.abs(cy - y0 || 1));
          const x1 = x0 + (cx - x0) * edge, y1 = y0 + (cy - y0) * edge;
          const a = (hot === i ? 1 : hot >= 0 ? 0.25 : 0.65) * on;
          const line = ctx.createLinearGradient(x0, y0, x1, y1);
          line.addColorStop(0, `rgba(255,90,115,${a})`);
          line.addColorStop(1, `rgba(120,170,255,${a})`);
          ctx.strokeStyle = line;
          ctx.lineWidth = hot === i ? 3 : 1.4;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
          const at = still ? 0.5 : (now / (hot === i ? 1100 : 2600) + i / 6) % 1;
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          ctx.beginPath();
          ctx.arc(x0 + (x1 - x0) * at, y0 + (y1 - y0) * at, hot === i ? 4.5 : 3, 0, 6.283);
          ctx.fill();
        }

        // Dust leaves the sphere, gathers in the card's shape, then fades
        if (k > 0 && k < 1) {
          for (const d of dust[i]) {
            const m = ease(d.lag, d.lag + 0.45, k);
            const fade = ease(d.lag, d.lag + 0.1, k) * (1 - ease(0.45 + d.u * 0.45, 0.6 + d.u * 0.4, k));
            const sx = w / 2 + Math.cos(d.a) * R * d.r, sy = h / 2 + Math.sin(d.a) * R * d.r;
            const tx = cx + (d.u - 0.5) * bw * 1.15, ty = cy + (d.v - 0.5) * bh * 1.15;
            const arc = Math.sin(m * Math.PI) * d.bend * 160;
            ctx.fillStyle = `rgba(${hues},${fade * 0.85})`;
            ctx.fillRect(sx + (tx - sx) * m + arc, sy + (ty - sy) * m - arc, 2.2, 2.2);
          }
        }

        // The card itself appears from left to right through the dust
        const reveal = ease(0.45, 1, k) * 130;
        const mask = reveal >= 130 ? "none"
          : `linear-gradient(100deg, #000 ${reveal - 30}%, transparent ${reveal}%)`;
        box.style.maskImage = mask;
        box.style.setProperty("-webkit-mask-image", mask);
        box.style.opacity = String(ease(0.42, 0.7, k));
        // Continuous 3D tumble once the card has formed
        const sway = still ? 0 : ease(0.75, 1, k), animAt = now / 1000 + i * 1.7;
        const driftX = Math.sin(animAt * 0.5) * 14 * sway;
        box.style.transform = `translate(-50%, -50%) translate(${cx - w / 2 + driftX}px, ${cy - h / 2}px) ` +
          `perspective(800px) rotateY(${-x * 40 + p * x * 40 + Math.sin(animAt * 0.8) * 6 * sway}deg) ` +
          `rotateX(${Math.cos(animAt * 0.65) * 4 * sway}deg) ` +
          `rotate(${turn * ease(0.7, 1, k) * (1 - p * 0.6) + Math.sin(animAt * 0.45) * 0 * sway}deg)`;
      });

      // Text travels upward with the scroll, like a page moving past the sphere
      show(texts[0], ease(0.6, 1.4, t) * (1 - ease(3.9, 4.4, t)), 0);
      show(texts[1], ease(4.6, 5.4, t) * (1 - ease(0.27, 0.29, p)), -ease(0.06, 0.28, p) * h * 0.85);
      show(texts[2], ease(0.2, 0.28, p) * (1 - ease(0.55, 0.62, p)), 0);
      show(texts[3], ease(0.64, 0.72, p), 0);
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section className="sx" ref={root}>
      <style>{css}</style>
      <div className="sx-stage">
        <canvas aria-hidden="true" />
        {cards.map(([kind], i) => {
          const { icon, title, desc, popUp } = cardCopy[i];
          return (
            <div className={`sx-card ${kind}`} key={i} tabIndex={0}>
              <i>{icon}</i>
              <b>{title}</b>
              <span className={popUp ? "pop up" : "pop"}>
                <img src={heroPopImages[i]} alt="" />
                {desc}
              </span>
            </div>
          );
        })}
        <div className="sx-text"><h2>Welcome to the<br />intelligent enterprise</h2></div>
        <div className="sx-text sx-title">
          <h1>Engineering<span>Intelligence</span></h1>
          <p>AI, software engineering and connected technologies for enterprise transformation.</p>
          <div className="sx-actions">
            <Link to="/contact">Talk to our experts ↗</Link>
            <Link to="/services">Explore our services</Link>
          </div>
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
