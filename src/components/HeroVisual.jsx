import { useEffect, useRef } from "react";

export function HeroVisual({ className, style, coreOnly = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame;

    // Points spread evenly over a sphere, each linked to its near neighbours
    const N = 130;
    const nodes = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const links = [];
    nodes.forEach((a, i) =>
      nodes.forEach((b, j) => {
        if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 0.42)
          links.push([i, j]);
      })
    );

    const inputs = Array.from({ length: 90 }, () => ({
      t: Math.random(), y: Math.random() * 2 - 1, p: Math.random() * 6.28,
    }));

    const dot = (x, y, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.29);
      ctx.fill();
    };

    const draw = (ms = 0) => {
      const s = ms / 1000;
      const cx = w / 2, cy = h / 2;
      const R = coreOnly ? Math.min(w, h) * 0.42 : Math.min(w * 0.2, h * 0.34);
      const halo = Math.min(R * (coreOnly ? 1.18 : 1.6), h / 2);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, halo);
      glow.addColorStop(0, `rgba(70,140,255,${0.3 + 0.08 * Math.sin(s * 2)})`);
      glow.addColorStop(1, "rgba(70,140,255,0)");
      dot(cx, cy, halo, glow);

      // Incoming data: scattered and jittery, tightening toward the core
      if (!coreOnly) inputs.forEach((d) => {
        const t = (d.t + s * 0.09) % 1;
        const spread = (1 - t) ** 1.5;
        const x = t * (cx - R * 0.6);
        const y = cy + d.y * h * 0.45 * spread + Math.sin(s * 2 + d.p) * 14 * spread;
        dot(x, y, 1.8, `rgba(120,190,255,${Math.min(t * 2, 0.9)})`);
      });

      // Outgoing results: five smooth streams with travelling pulses
      for (let k = -2; !coreOnly && k <= 2; k++) {
        const x0 = cx + R * 0.8, y0 = cy + k * R * 0.12, y1 = cy + k * h * 0.14;
        const mx = (x0 + w) / 2;
        const line = ctx.createLinearGradient(x0, 0, w, 0);
        line.addColorStop(0, "rgba(180,220,255,0.45)");
        line.addColorStop(1, "rgba(180,220,255,0)");
        ctx.strokeStyle = line;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(mx, y0, mx, y1, w, y1);
        ctx.stroke();

        const head = (s * 0.28 + (k + 2) * 0.21) % 1;
        for (let n = 0; n < 14; n++) {
          const t = head - n * 0.012;
          if (t < 0) continue;
          const u = 1 - t;
          const x = u ** 3 * x0 + 3 * u * t * mx + t ** 3 * w;
          const y = (u ** 3 + 3 * u * u * t) * y0 + (3 * u * t * t + t ** 3) * y1;
          const color = k === 0 ? "255,90,100" : "220,240,255";
          dot(x, y, 2.8 * (1 - n / 16), `rgba(${color},${(1 - n / 14) * (1 - t)})`);
        }
      }

      // The core: a turning 3D network with signals firing along its links
      const spin = s * 0.25;
      const pts = nodes.map(([x, y, z]) => {
        const rx = x * Math.cos(spin) - z * Math.sin(spin);
        const rz = x * Math.sin(spin) + z * Math.cos(spin);
        const depth = (rz + 1) / 2;
        return [cx + rx * R, cy + y * R, depth];
      });
      links.forEach(([i, j], n) => {
        const a = pts[i], b = pts[j];
        const depth = (a[2] + b[2]) / 2;
        ctx.strokeStyle = `rgba(100,170,255,${0.08 + depth * 0.35})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
        if (n % 9 === 0) {
          const t = (s * 0.8 + n * 0.137) % 1;
          dot(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 2.2,
            `rgba(255,255,255,${depth})`);
        }
      });
      pts.forEach(([x, y, d]) => dot(x, y, 1 + d * 2, `rgba(170,215,255,${0.25 + d * 0.75})`));

      ctx.globalCompositeOperation = "source-over";
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      cancelAnimationFrame(frame);
      draw(performance.now());
    });
    resize.observe(canvas);

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [coreOnly]);

  return (
    <canvas
      ref={ref}
      className={className}
      style={{ display: "block", width: "100%", height: 500, ...style }}
      aria-hidden="true"
    />
  );
}
