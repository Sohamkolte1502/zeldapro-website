import { useEffect, useRef } from "react";

// One slowly turning Mobius ribbon drawn with fine lines. Fills its parent.
export default function RibbonLoop() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const T = Math.PI * 2;
    let frame;

    const draw = (now) => {
      const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = w * ratio;
        canvas.height = h * ratio;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const time = still ? 4000 : now;
      const spin = time / 4200, tilt = 1.0 + Math.sin(time / 3100) * 0.15;
      const size = Math.min(w * 0.34, h * 0.46), float = Math.sin(time / 1700) * 6;

      const colours = ctx.createLinearGradient(w / 2 - size, 0, w / 2 + size, 0);
      colours.addColorStop(0, "#ff4d6a");
      colours.addColorStop(0.5, "#ffffff");
      colours.addColorStop(1, "#5d8bff");
      ctx.strokeStyle = colours;

      const point = (u, v) => {
        const a = u * T, half = a / 2 + time / 2600;
        const r = 1 + v * Math.cos(half);
        const x = r * Math.cos(a), y = r * Math.sin(a), z = v * Math.sin(half);
        const X = x * Math.cos(spin * 0.5) - y * Math.sin(spin * 0.5), Y = x * Math.sin(spin * 0.5) + y * Math.cos(spin * 0.5);
        const Yt = Y * Math.cos(tilt) - z * Math.sin(tilt), D = Y * Math.sin(tilt) + z * Math.cos(tilt);
        const q = (4 / (4 + D)) * size;
        return [w / 2 + X * q, h / 2 + Yt * q + float];
      };
      const line = (points) => {
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      };

      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.75;
      for (let s = 0; s <= 16; s++) {
        const v = (s / 16 - 0.5) * 0.8;
        line(Array.from({ length: 181 }, (_, i) => point(i / 180, v)));
      }
      ctx.globalAlpha = 0.35;
      for (let i = 0; i < 100; i++) line([point(i / 100, -0.4), point(i / 100, 0), point(i / 100, 0.4)]);
      ctx.globalAlpha = 1;
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", minHeight: 320 }} />;
}
